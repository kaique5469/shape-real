import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Profile, Session } from "@/lib/domain/types";

/**
 * Carona C5 (R4-02 parte 2): o texto da cota do modo local. A cota é o espaço que o navegador dá ao app neste aparelho:
 * liberar a memória do celular não a aumenta. O texto diz isso, diz que nada foi alterado e aponta só uma saída que
 * existe hoje: apagar no app o que não usa mais. Conferido aqui que apagar libera esse espaço (excluir treino, no
 * Histórico de quem treina; remover aluno, no aparelho do personal) e que essas ações existem nas telas.
 * As fotos ficam no IndexedDB, fora desta cota: o texto não manda apagar fotos.
 */

class CotaExcedida extends Error {
  constructor() {
    super("The quota has been exceeded.");
    this.name = "QuotaExceededError";
  }
}

/** Armazenamento em memória com teto em caracteres, como a cota do navegador para a origem. */
class MemStorage {
  m = new Map<string, string>();
  teto = Infinity;
  get length() {
    return this.m.size;
  }
  key(i: number) {
    return [...this.m.keys()][i] ?? null;
  }
  getItem(k: string) {
    return this.m.has(k) ? this.m.get(k)! : null;
  }
  setItem(k: string, v: string) {
    const valor = String(v);
    const uso = [...this.m.entries()].reduce((n, [kk, vv]) => n + (kk === k ? 0 : kk.length + vv.length), 0) + k.length + valor.length;
    if (uso > this.teto) throw new CotaExcedida();
    this.m.set(k, valor);
  }
  removeItem(k: string) {
    this.m.delete(k);
  }
  clear() {
    this.m.clear();
  }
  uso() {
    return [...this.m.entries()].reduce((n, [k, v]) => n + k.length + v.length, 0);
  }
}

const storage = new MemStorage();
vi.stubGlobal("localStorage", storage);
vi.stubGlobal("window", globalThis);

const { LocalRepository, TEXTO_COTA_LOCAL } = await import("./local");
const { DataError } = await import("./repository");
const repo = new LocalRepository();

const SRC = fileURLToPath(new URL("../../", import.meta.url));
const fonte = (rel: string) => readFileSync(join(SRC, rel), "utf8");
function arquivos(dir: string): string[] {
  const out: string[] = [];
  for (const nome of readdirSync(dir)) {
    const full = join(dir, nome);
    if (statSync(full).isDirectory()) out.push(...arquivos(full));
    else if (/\.(tsx?|md|json)$/.test(nome)) out.push(full);
  }
  return out;
}

const coach: Profile = { id: "c1", name: "Rafael Nunes", role: "coach", plan: "coach", onboarded: true, createdAt: "2026-01-01T00:00:00Z" };
const aluno = (id: string): Profile => ({ id, name: `Aluno ${id}`, role: "athlete", plan: "free", onboarded: true, createdAt: "2026-01-01T00:00:00Z", managedBy: "c1" });
const treino = (id: string, userId: string, dia: number): Session => ({
  id,
  userId,
  startedAt: `2026-10-${String(dia).padStart(2, "0")}T10:00:00.000Z`,
  finishedAt: `2026-10-${String(dia).padStart(2, "0")}T11:00:00.000Z`,
  exercises: [{ exerciseId: "supino", name: "Supino reto", sets: Array.from({ length: 4 }, () => ({ loadKg: 40, reps: 10, done: true })) }],
  prs: [],
  note: "x".repeat(400),
} as unknown as Session);

beforeEach(() => {
  storage.clear();
  storage.teto = Infinity;
});

describe("C5: texto da cota no modo local", () => {
  it("o texto exato: espaço do navegador para o app, sem contar fotos nem a memória do celular; nada foi alterado; a saída que existe", () => {
    expect(TEXTO_COTA_LOCAL).toBe("Acabou o espaço do app no navegador (fotos e memória do celular não contam). Nada foi alterado. Apague o que não usa mais.");
  });

  it("não manda liberar espaço do celular, não aponta tela que não existe e não leva a apagar foto (fora desta cota e da cópia)", () => {
    expect(TEXTO_COTA_LOCAL).not.toMatch(/[Ll]ibere|tente de novo|Conta → |nuvem/);
    expect(TEXTO_COTA_LOCAL).not.toMatch(/(apague|exclua|remova)\s+(as\s+)?fotos?/i);
    expect(TEXTO_COTA_LOCAL).toContain("(fotos e memória do celular não contam)");
    expect(TEXTO_COTA_LOCAL).toContain("Nada foi alterado.");
  });

  it("o texto de antes não sobrou em nenhum arquivo de src", () => {
    const antigo = ["Libere", "espaço"].join(" ");
    const com = arquivos(SRC).filter((f) => readFileSync(f, "utf8").includes(antigo));
    expect(com).toEqual([]);
  });
});

describe("C5: 'Apague o que não usa mais' é uma saída de verdade", () => {
  /** Enche o armazenamento até o próximo treino não caber. */
  async function cheio() {
    await repo.saveProfile(coach);
    await repo.saveProfile(aluno("s1"));
    await repo.saveProfile(aluno("s2"));
    for (let d = 1; d <= 6; d++) await repo.saveSession(treino(`t${d}`, "s1", d));
    for (let d = 1; d <= 6; d++) await repo.saveSession(treino(`u${d}`, "s2", d));
    storage.teto = storage.uso() + 50;
    const erro = await repo.saveSession(treino("novo", "s1", 20)).catch((e: unknown) => e);
    expect(erro).toBeInstanceOf(DataError);
    expect((erro as Error).message).toBe(TEXTO_COTA_LOCAL);
    expect((await repo.listSessions("s1")).map((s) => s.id)).not.toContain("novo");
  }

  it("quem treina: excluir um treino antigo libera o espaço e o próximo cabe", async () => {
    await cheio();
    await repo.deleteSession("t1");
    await repo.saveSession(treino("novo", "s1", 20));
    expect((await repo.listSessions("s1")).map((s) => s.id)).toContain("novo");
  });

  it("personal: remover um aluno que não acompanha mais libera o espaço", async () => {
    await cheio();
    await repo.deleteAccount("s2");
    await repo.saveSession(treino("novo", "s1", 20));
    expect((await repo.listSessions("s1")).map((s) => s.id)).toContain("novo");
  });

  it("as ações existem nas telas: Excluir treino (Histórico de quem treina), Remover aluno, Excluir ficha", () => {
    expect(fonte("components/views/history-view.tsx")).toContain("Excluir treino");
    expect(fonte("app/(painel)/historico/page.tsx")).toMatch(/<HistoryView[\s\S]*?editable/);
    expect(fonte("components/aluno/aluno-pagina.tsx")).toContain('"Remover aluno"');
    expect(fonte("components/program/program-list.tsx")).toContain('"Excluir ficha"');
  });
});
