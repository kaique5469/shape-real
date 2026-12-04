import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { PostHog } from "posthog-js";
import type { InicioDaPagina } from "./analytics";
import { filtrarProps } from "./analytics-props";

/**
 * Rodada 4, trilha P, com o posthog mockado e a medição de verdade (analytics.ts + a lista da R3-19):
 *  - R4-02 (3): duas aberturas no mesmo dia geram 1 `storage_band`, e o corpo só leva a faixa;
 *  - R4-06 (e): `treinos_link_received` leva `dias_desde_treino` só como faixa;
 *  - R4-12 (b): `student_contacted` com o motivo de dor sai sem `reason`.
 * Dados fictícios.
 */

class MemStorage {
  m = new Map<string, string>();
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
    this.m.set(k, String(v));
  }
  removeItem(k: string) {
    this.m.delete(k);
  }
  clear() {
    this.m.clear();
  }
}

vi.mock("@/lib/app-context", () => ({ localRepo: {} }));

type Registro = { metodo: string; args: unknown[] };
function phFalso() {
  const log: Registro[] = [];
  const anota =
    (metodo: string) =>
    (...args: unknown[]) => {
      log.push({ metodo, args });
    };
  const p = { capture: anota("capture"), identify: anota("identify"), reset: anota("reset"), register: anota("register"), unregister: anota("unregister"), captureException: anota("captureException") };
  return { p: p as unknown as PostHog, log };
}
const inicio: InicioDaPagina = { url: "https://app.test/alunos", pathname: "/alunos", referrer: "", em: new Date("2026-12-04T12:00:00.000Z") };
const deProduto = (r: Registro) => Object.fromEntries(Object.entries((r.args[1] ?? {}) as Record<string, unknown>).filter(([k]) => !k.startsWith("$")));
const capturas = (log: Registro[], nome: string) => log.filter((r) => r.metodo === "capture" && r.args[0] === nome).map(deProduto);

async function carregar() {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN", "phc_teste");
  vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "");
  const a = await import("./analytics");
  const L = await import("./espaco-client");
  const { contatoParaMedicao } = await import("./domain/attention");
  const { p, log } = phFalso();
  a.anexarPosthog(p, inicio, [], filtrarProps);
  return { a, L, contatoParaMedicao, log };
}

const storage = new MemStorage();
beforeEach(() => {
  storage.clear();
  vi.stubGlobal("window", { location: new URL("https://app.test/alunos") });
  vi.stubGlobal("localStorage", storage);
  vi.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("medição da rodada 4 no aparelho do personal (posthog mockado)", () => {
  it("storage_band: duas aberturas no mesmo dia → 1 evento, só com a faixa", async () => {
    const { L, log } = await carregar();
    L.registrarFaixaDoEspaco(72.4, "2026-12-04");
    L.registrarFaixaDoEspaco(73.1, "2026-12-04");
    expect(capturas(log, "storage_band")).toEqual([{ faixa: "70-90" }]);
    const corpo = JSON.stringify(log.filter((r) => r.args[0] === "storage_band"));
    expect(corpo).not.toMatch(/72|73|2026-12-04/);
  });

  it("treinos_link_received: dias_desde_treino só como faixa; chave estranha não passa", async () => {
    const { a, log } = await carregar();
    a.track("treinos_link_received", { sessions: 3, added: 3, updated: 0, same: 0, ficha_versao: "atual", via_paste: false, ios_browser: false, dias_desde_treino: "2-3", startedAt: "2026-12-01T10:00:00.000Z" } as never);
    const [ev] = capturas(log, "treinos_link_received");
    expect(ev).toMatchObject({ dias_desde_treino: "2-3" });
    expect(ev).not.toHaveProperty("startedAt");
  });

  it("student_contacted: com o motivo de dor, nenhum evento; com outro motivo, o reason de sempre", async () => {
    const { a, contatoParaMedicao, log } = await carregar();
    for (const reason of ["dor_marcada", "sem_noticias"] as const) {
      // O mesmo caminho do "Chamar" da fila (alunos/page.tsx).
      const props = contatoParaMedicao(reason);
      if (props) a.track("student_contacted", props);
    }
    // Correção da revisão: o evento sem reason (só com dor) também revelava a dor. Agora só o de "sem_noticias".
    expect(capturas(log, "student_contacted")).toEqual([{ where: "alerta_parados", reason: "sem_noticias" }]);
    expect(JSON.stringify(log)).not.toMatch(/dor/i);
  });
});
