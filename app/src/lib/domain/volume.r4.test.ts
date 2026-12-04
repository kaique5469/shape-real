import { readFileSync } from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import type { Profile, Session, SetLog } from "./types";

/**
 * Rodada 4, R4-11 (d): o volume diz o que fica de fora, na Evolução (aba Volume) e no relatório, com a mesma frase
 * (TEXTO_VOLUME em volume.ts, ao lado da regra `volumeElegivel`).
 */

const estado = vi.hoisted(() => ({ data: null as unknown }));
vi.mock("@/lib/app-context", () => ({ useApp: () => ({ repo: { mode: "local" }, user: estado.data ? { id: "a1", role: "athlete", name: "Aluna Fictícia" } : null, mode: "local" }) }));
vi.mock("@/lib/hooks", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/hooks")>()),
  useLoad: () => ({ data: estado.data, loading: false, error: null, reload: () => undefined, setData: () => undefined }),
}));
vi.mock("@/lib/analytics", () => ({ track: () => undefined, reportError: () => undefined }));

const { TEXTO_VOLUME, volumeElegivel } = await import("./volume");
const { ReportView } = await import("@/components/views/report-view");

const SRC = path.resolve(__dirname, "../..");
const fonte = (f: string) => readFileSync(path.join(SRC, f), "utf8");
const NOW = new Date(2026, 11, 4, 10);
const feita = (loadKg: number, reps: number): SetLog => ({ loadKg, reps, done: true });
const sessao = (id: string, dia: number, sets: SetLog[], exerciseId = "supino_reto_barra"): Session => {
  const at = new Date(2026, 10, dia, 10).toISOString();
  return { id, userId: "a1", programId: null, startedAt: at, finishedAt: at, exercises: [{ uid: id, exerciseId, name: exerciseId, sets }], volumeKg: 0, prs: [] } as unknown as Session;
};
const aluna = { id: "a1", role: "athlete", name: "Aluna Fictícia", createdAt: new Date(2026, 9, 1).toISOString(), onboarded: true } as unknown as Profile;
const relatorio = (sessions: Session[]) => {
  estado.data = { sessions, metrics: [], photos: [], perWeek: null };
  return renderToStaticMarkup(createElement(ReportView, { subject: aluna, byCoach: false }));
};

beforeAll(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(NOW);
});
afterAll(() => vi.useRealTimers());

describe("TEXTO_VOLUME", () => {
  it("a frase exata, e a regra que ela descreve (tempo e assistida não entram)", () => {
    expect(TEXTO_VOLUME).toBe("Volume: carga × repetições das séries feitas; séries por tempo e máquina assistida não entram.");
    expect(volumeElegivel({ exerciseId: "supino_reto_barra" }, feita(40, 10))).toBe(400);
    expect(volumeElegivel({ exerciseId: "supino_reto_barra" }, { loadKg: 40, reps: 10, done: false })).toBe(0);
    expect(volumeElegivel({ exerciseId: "barra_fixa_assistida" }, feita(30, 8))).toBe(0);
    expect(volumeElegivel({ exerciseId: "prancha", unit: "seg" }, feita(10, 60))).toBe(0);
  });
});

describe("onde a frase aparece", () => {
  it("relatório com carga levantada: a frase logo depois do resumo; sem volume, não", () => {
    const com = relatorio([sessao("s1", 30, [feita(40, 10), feita(40, 8)])]);
    expect(com).toContain("Carga total levantada");
    expect(com).toContain(`<p class="mt-1 text-xs text-steel">${TEXTO_VOLUME}</p>`);
    const sem = relatorio([sessao("s2", 30, [feita(0, 12)], "flexao")]);
    expect(sem).not.toContain("Carga total levantada");
    expect(sem).not.toContain(TEXTO_VOLUME);
  });

  it("Evolução, aba Volume: a frase dentro do painel 'Volume semanal', depois do gráfico (mesma constante)", () => {
    const ev = fonte("components/views/evolution-view.tsx");
    expect(ev).toMatch(/import \{ TEXTO_VOLUME \} from "@\/lib\/domain\/volume";/);
    const painel = ev.match(/<Panel title="Volume semanal \(toneladas levantadas\)">([\s\S]*?)<\/Panel>/)![1]!;
    expect(painel).toMatch(/<BarChart[\s\S]*\/>\s*\{\/\*[^]*?\*\/\}\s*<p className="mt-3 text-xs text-steel">\{TEXTO_VOLUME\}<\/p>/);
    expect(fonte("components/views/report-view.tsx")).toMatch(/import \{ TEXTO_VOLUME \} from "@\/lib\/domain\/volume";/);
  });
});
