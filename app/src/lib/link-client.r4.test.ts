import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Profile, Program } from "@/lib/domain/types";

/**
 * Rodada 4, trilha P, no aparelho (localStorage em memória):
 *  - decisão 1: o /abrir grava `remoteCoach.recado` com o que veio no link, troca pelo novo e tira quando o link vem
 *    sem recado;
 *  - R4-03 (3): `markFichaPrepared` diz se gravou;
 *  - R4-02: a medição do espaço manda só a faixa, no máximo 1 vez por dia, e os textos dos avisos.
 * Dados fictícios.
 */

class MemStorage {
  m = new Map<string, string>();
  quebrado = false;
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
    if (this.quebrado) throw new DOMException("cota", "QuotaExceededError");
    this.m.set(k, String(v));
  }
  removeItem(k: string) {
    this.m.delete(k);
  }
  clear() {
    this.m.clear();
  }
}
const storage = new MemStorage();
vi.stubGlobal("localStorage", storage);
vi.stubGlobal("window", globalThis);
const eventos = vi.hoisted(() => [] as { nome: string; props: unknown }[]);
vi.mock("@/lib/app-context", async () => {
  const { LocalRepository } = await import("@/lib/data/local");
  return { localRepo: new LocalRepository() };
});
vi.mock("@/lib/analytics", () => ({ track: (nome: string, props: unknown) => void eventos.push({ nome, props }), reportError: () => {} }));

const { buildFichaPacket } = await import("@/lib/domain/transfer");
const L = await import("./link-client");
// Integração da rodada 4: o espaço do app saiu de link-client.ts para espaco-client.ts (peso do /abrir).
const E = await import("./espaco-client");

const coach: Profile = { id: "c1", name: "Rafael Fictício", role: "coach", plan: "coach", onboarded: true, createdAt: "2026-10-01T10:00:00Z", phone: "11900000000" };
const aluna: Profile = { id: "s1", name: "Marina Fictícia", role: "athlete", plan: "free", onboarded: true, createdAt: "2026-11-01T10:00:00Z", managedBy: "c1" };
const ficha: Program = {
  id: "p1",
  ownerId: "s1",
  createdBy: "c1",
  name: "ABC",
  system: "abc",
  goal: "hipertrofia",
  level: "intermediario",
  daysPerWeek: 3,
  days: [{ key: "A", title: "A", focus: ["peito"], exercises: [{ uid: "u1", exerciseId: "supino_reto_barra", name: "Supino", sets: 3, repsMin: 8, repsMax: 10, restSec: 90, loadKg: 40, technique: "normal" }] }],
  active: true,
  source: "personal",
  createdAt: "2026-11-01T10:00:00Z",
  updatedAt: "2026-11-01T10:00:00Z",
};
const pacote = (recado?: { at: string; texto: string }) => buildFichaPacket({ coach, student: { ...aluna, ...(recado ? { recadoParaAluno: recado } : {}) }, program: ficha, diet: null, customExercises: [], customFoods: [] });
const r1 = { at: "2026-12-01T12:00:00.000Z", texto: "Bem-vinda! Qualquer dúvida na execução, me chama." };
const r2 = { at: "2026-12-03T12:00:00.000Z", texto: "Semana leve: segura a carga." };

beforeEach(() => {
  storage.clear();
  storage.quebrado = false;
  eventos.length = 0;
});

describe("decisão 1: o celular do aluno guarda o recado que veio no link", () => {
  it("grava, troca pelo novo e tira quando o link vem sem recado", async () => {
    const p1 = await L.importFicha(pacote(r1), null);
    expect(p1.remoteCoach?.recado).toEqual(r1);
    const p2 = await L.importFicha(pacote(r2), p1);
    expect(p2.id).toBe(p1.id);
    expect(p2.remoteCoach?.recado).toEqual(r2);
    const p3 = await L.importFicha(pacote(), p2);
    expect(p3.remoteCoach).toBeDefined();
    expect(p3.remoteCoach).not.toHaveProperty("recado");
    // O que ficou gravado no aparelho, não só o que a função devolveu.
    const { localRepo } = await import("@/lib/app-context");
    expect((await localRepo.getProfile(p1.id))?.remoteCoach).not.toHaveProperty("recado");
  });

  it("o recado não vira evento de medição", async () => {
    await L.importFicha(pacote(r1), null);
    expect(JSON.stringify(eventos)).not.toContain(r1.texto);
  });
});

describe("R4-03 (3): markFichaPrepared diz se o toque ficou registrado", () => {
  const rec = { at: "2026-12-04T10:00:00.000Z", via: "copy" as const, programAt: "2026-11-01T10:00:00Z", dietAt: null };

  it("com espaço: true e o registro gravado", () => {
    expect(L.markFichaPrepared("s1", rec)).toBe(true);
    expect(L.fichaSendRecord("s1")).toEqual(rec);
  });

  it("armazenamento cheio ou bloqueado: false e nenhum registro (a ficha continua 'não enviada')", () => {
    storage.quebrado = true;
    expect(L.markFichaPrepared("s1", rec)).toBe(false);
    expect(L.fichaSendRecord("s1")).toBeNull();
  });
});

describe("R4-02: espaço do app neste aparelho", () => {
  it("storage_band: duas aberturas no mesmo dia → 1 evento, só com a faixa; no dia seguinte, outro", () => {
    expect(E.registrarFaixaDoEspaco(75, "2026-12-04")).toBe(true);
    expect(E.registrarFaixaDoEspaco(76, "2026-12-04")).toBe(false);
    expect(eventos).toEqual([{ nome: "storage_band", props: { faixa: "70-90" } }]);
    expect(storage.getItem(E.ESPACO_MEDIDO_KEY)).toBe("2026-12-04");
    expect(E.ESPACO_MEDIDO_KEY.startsWith("sr:v1:")).toBe(true);
    expect(E.registrarFaixaDoEspaco(92, "2026-12-05")).toBe(true);
    expect(eventos.map((e) => e.props)).toEqual([{ faixa: "70-90" }, { faixa: ">90" }]);
  });

  it("sem conseguir gravar o dia, não manda (1 por dia vale mais que o dado)", () => {
    storage.quebrado = true;
    expect(E.registrarFaixaDoEspaco(95, "2026-12-04")).toBe(false);
    expect(eventos).toEqual([]);
  });

  it("medirEspacoDoApp: chaves e valores somados contra o teto do navegador (WebKit menor)", () => {
    storage.setItem("sr:v1:x", "a".repeat(1_249_993)); // 7 + 1.249.993 = 1.250.000 caracteres
    vi.stubGlobal("navigator", { userAgent: "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36", maxTouchPoints: 5 });
    expect(E.medirEspacoDoApp()).toBeCloseTo(25, 5);
    vi.stubGlobal("navigator", { userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1", maxTouchPoints: 5 });
    expect(E.medirEspacoDoApp()).toBeCloseTo(50, 5);
  });

  it("textos: Conta com o número para baixo; avisos de 70% e de 90% (nunca '100%')", () => {
    expect(E.textoDoEspacoNaConta(62.9)).toBe("Espaço do app neste aparelho: 62%");
    expect(E.textoDoEspacoNaConta(104)).toBe("Espaço do app neste aparelho: 99%");
    expect(E.textoDoAvisoDeEspaco(70, "atencao")).toBe("Espaço do app neste aparelho: 70%. Faça uma cópia de segurança. Perto de 100%, o app para de registrar treinos recebidos.");
    expect(E.textoDoAvisoDeEspaco(93.7, "forte")).toBe(
      "O espaço do app neste aparelho está quase cheio (93%). Faça uma cópia de segurança agora: quando encher, o app para de registrar treinos recebidos e alunos novos.",
    );
    expect(E.textoDoAvisoDeEspaco(100.5, "forte")).toContain("(99%)");
  });
});
