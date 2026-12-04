import { describe, expect, it } from "vitest";
import { falarComNaDor, programWithFinishedLoads, textoResumoNaoCoube, textoUltimaVez } from "./session-flow";
import type { ExerciseLog, Program, SetLog } from "./types";

/** Rodada 4, trilha S: R4-07 b (carga espelhada na ficha), R4-11 a ("Última vez"), R4-01 b e R4-03 (2). Dados fictícios. */
const feita = (loadKg: number | null, reps: number): SetLog => ({ loadKg, reps, done: true });
const ex = (exerciseId: string, sets: SetLog[], extra: Partial<ExerciseLog> = {}): ExerciseLog => ({ uid: `u-${exerciseId}`, exerciseId, name: exerciseId, sets, ...extra });
const ficha = (cargas: Record<string, number | null>): Program => ({
  id: "p1",
  ownerId: "a1",
  createdBy: "c1",
  name: "Ficha fictícia",
  system: "ab",
  goal: "hipertrofia",
  level: "iniciante",
  daysPerWeek: 2,
  active: true,
  source: "personal",
  createdAt: "2026-11-01T00:00:00Z",
  updatedAt: "2026-11-02T00:00:00Z",
  days: [
    {
      key: "A",
      title: "Treino A",
      focus: [],
      exercises: Object.entries(cargas).map(([exerciseId, loadKg], i) => ({ uid: `p${i}`, exerciseId, name: exerciseId, sets: 3, repsMin: 8, repsMax: 12, restSec: 90, technique: "normal" as const, loadKg })),
    },
  ],
});
const cargaNaFicha = (p: Program | null, id: string) => p?.days[0]!.exercises.find((e) => e.exerciseId === id)?.loadKg;

describe("R4-07 b: programWithFinishedLoads usa a carga de trabalho confiável", () => {
  it("aceite: 40/400/40 → a ficha fica com 40 (a série digitada errada não vai para a ficha)", () => {
    const out = programWithFinishedLoads(ficha({ supino_reto_barra: 35 }), [ex("supino_reto_barra", [feita(40, 10), feita(400, 10), feita(40, 10)])]);
    expect(cargaNaFicha(out, "supino_reto_barra")).toBe(40);
  });

  it("aceite: graviton 30/25/20 → a menor ajuda (20), nunca a maior", () => {
    const out = programWithFinishedLoads(ficha({ barra_fixa_assistida: 30 }), [ex("barra_fixa_assistida", [feita(30, 8), feita(25, 8), feita(20, 8)])]);
    expect(cargaNaFicha(out, "barra_fixa_assistida")).toBe(20);
  });

  it("aceite: mais de 2× a carga da ficha (acima de 20 kg) não é espelhada; até 20 kg, é", () => {
    expect(programWithFinishedLoads(ficha({ supino_reto_barra: 30 }), [ex("supino_reto_barra", [feita(70, 10), feita(70, 10)])])).toBeNull();
    expect(cargaNaFicha(programWithFinishedLoads(ficha({ supino_reto_barra: 30 }), [ex("supino_reto_barra", [feita(60, 10)])]), "supino_reto_barra")).toBe(60);
    expect(cargaNaFicha(programWithFinishedLoads(ficha({ elevacao_lateral: 8 }), [ex("elevacao_lateral", [feita(20, 10)])]), "elevacao_lateral")).toBe(20);
    // Ficha sem carga: a primeira carga feita vai.
    expect(cargaNaFicha(programWithFinishedLoads(ficha({ supino_reto_barra: null }), [ex("supino_reto_barra", [feita(70, 10)])]), "supino_reto_barra")).toBe(70);
  });

  it("aceite: nada muda → null (não regrava); updatedAt nunca muda", () => {
    expect(programWithFinishedLoads(ficha({ supino_reto_barra: 40 }), [ex("supino_reto_barra", [feita(40, 10), feita(40, 9)])])).toBeNull();
    expect(programWithFinishedLoads(ficha({ supino_reto_barra: 40 }), [ex("supino_reto_barra", [feita(null, 10)])])).toBeNull();
    const out = programWithFinishedLoads(ficha({ supino_reto_barra: 40 }), [ex("supino_reto_barra", [feita(42.5, 10)])]);
    expect(out?.updatedAt).toBe("2026-11-02T00:00:00Z");
  });

  it("o mesmo exercício duas vezes no treino: a maior carga de trabalho das duas", () => {
    const out = programWithFinishedLoads(ficha({ supino_reto_barra: 40 }), [ex("supino_reto_barra", [feita(42.5, 10)]), { ...ex("supino_reto_barra", [feita(45, 8)]), uid: "outro" }]);
    expect(cargaNaFicha(out, "supino_reto_barra")).toBe(45);
  });

  it("R4-10: o substituto nunca leva a carga dele para o exercício da ficha que saiu", () => {
    const trocado = ex("leg_press", [feita(180, 10)], { trocadoDe: { exerciseId: "agachamento_livre", name: "Agachamento livre" } });
    expect(programWithFinishedLoads(ficha({ agachamento_livre: 60 }), [trocado])).toBeNull();
  });
});

describe("R4-11 a: a linha 'Última vez' com data e unidade", () => {
  const em = (log: ExerciseLog) => ({ log, startedAt: "2026-11-12T13:00:00Z" });

  it("aceite: data em pt-BR e kg; séries seguidas com a mesma carga dividem a carga", () => {
    expect(textoUltimaVez(em(ex("supino_reto_barra", [feita(80, 8), feita(80, 8)])), { exerciseId: "supino_reto_barra", unit: "reps" })).toBe("Última vez (12/11): 80 kg × 8, 8");
    expect(textoUltimaVez(em(ex("supino_reto_barra", [feita(50, 12), feita(55, 10), feita(55, 9)])), { exerciseId: "supino_reto_barra", unit: "reps" })).toBe("Última vez (12/11): 50 kg × 12 · 55 kg × 10, 9");
  });

  it("4 séries de 102,5 kg × 10 ficam curtas (cabe em 2 linhas a 320 px: ~37 caracteres por linha)", () => {
    const t = textoUltimaVez(em(ex("supino_reto_barra", Array.from({ length: 4 }, () => feita(102.5, 10)))), { exerciseId: "supino_reto_barra", unit: "reps" });
    expect(t).toBe("Última vez (12/11): 102,5 kg × 10, 10, 10, 10");
    expect(t.length).toBeLessThanOrEqual(2 * 36);
  });

  it("peso corporal sem '0 kg'; graviton com 'de ajuda'; por tempo e cardio com a unidade", () => {
    expect(textoUltimaVez(em(ex("barra_fixa", [feita(null, 8), feita(0, 6)])), { exerciseId: "barra_fixa", unit: "reps" })).toBe("Última vez (12/11): 8, 6 reps");
    expect(textoUltimaVez(em(ex("barra_fixa", [feita(null, 1)])), { exerciseId: "barra_fixa", unit: "reps" })).toBe("Última vez (12/11): 1 rep");
    expect(textoUltimaVez(em(ex("barra_fixa_assistida", [feita(30, 8), feita(30, 8)])), { exerciseId: "barra_fixa_assistida", unit: "reps" })).toBe("Última vez (12/11): 30 kg de ajuda × 8, 8");
    expect(textoUltimaVez(em(ex("prancha", [feita(null, 60), feita(10, 45)], { unit: "seg" })), { exerciseId: "prancha", unit: "seg" })).toBe("Última vez (12/11): 60 s · 10 kg · 45 s");
    expect(textoUltimaVez(em(ex("esteira_caminhada", [feita(null, 20)], { unit: "min" })), { exerciseId: "esteira_caminhada", unit: "min" })).toBe("Última vez (12/11): 20 min");
    expect(textoUltimaVez(em(ex("supino_reto_barra", [feita(80, 8)])), { exerciseId: "supino_reto_barra", unit: "reps" })).not.toMatch(/\d×/);
  });

  it("primeira vez como sempre; outra unidade → 'sem registro comparável'; data ilegível sem data", () => {
    expect(textoUltimaVez(null, { exerciseId: "supino_reto_barra", unit: "reps" })).toBe("Última vez: primeiro registro");
    expect(textoUltimaVez(em(ex("supino_reto_barra", [{ loadKg: 40, reps: null, done: false }])), { exerciseId: "supino_reto_barra", unit: "reps" })).toBe("Última vez: primeiro registro");
    expect(textoUltimaVez(em(ex("custom_x", [feita(null, 12)], { unit: "reps" })), { exerciseId: "custom_x", unit: "seg" })).toBe("Última vez: sem registro comparável");
    expect(textoUltimaVez({ log: ex("supino_reto_barra", [feita(80, 8)]), startedAt: "ilegível" }, { exerciseId: "supino_reto_barra", unit: "reps" })).toBe("Última vez: 80 kg × 8");
  });
});

describe("R4-01 b: 'Falar com {primeiro}' junto da dor", () => {
  const contato = { href: "https://wa.me/5511900000000?text=Oi%2C%20Rafa!", cta: "Falar com Rafa" };

  it("com dor (agora ou da última vez) e telefone: o link", () => {
    expect(falarComNaDor({ dorAgora: true, dorDaUltimaVez: false, contato })).toEqual({ href: contato.href, texto: "Falar com Rafa" });
    expect(falarComNaDor({ dorAgora: false, dorDaUltimaVez: true, contato })).toEqual({ href: contato.href, texto: "Falar com Rafa" });
  });

  it("sem dor, sem telefone, sem personal ou em 'Ver como aluno' (contato null): nada; desmarcar tira", () => {
    expect(falarComNaDor({ dorAgora: false, dorDaUltimaVez: false, contato })).toBeNull();
    expect(falarComNaDor({ dorAgora: true, dorDaUltimaVez: true, contato: { href: null, cta: "Falar com Rafa" } })).toBeNull();
    expect(falarComNaDor({ dorAgora: true, dorDaUltimaVez: false, contato: null })).toBeNull();
  });
});

describe("R4-03 (2): o resumo diz o que não foi salvo", () => {
  it("cada parte com a concordância certa; na nuvem, sem 'neste aparelho'", () => {
    expect(textoResumoNaoCoube("sentimento")).toBe("Não coube neste aparelho: o sentimento não foi salvo.");
    expect(textoResumoNaoCoube("anotacao")).toBe("Não coube neste aparelho: a anotação não foi salva.");
    expect(textoResumoNaoCoube("minutos")).toBe("Não coube neste aparelho: os minutos não foram salvos.");
    expect(textoResumoNaoCoube("dor")).toBe("Não coube neste aparelho: a marca de dor não foi salva.");
    expect(textoResumoNaoCoube("anotacao", "supabase")).toBe("Não deu para salvar agora: a anotação não foi salva.");
  });

  it("correção da revisão: várias partes que falharam aparecem juntas, na ordem da tela e com a concordância do plural", () => {
    // Uma parte em lista dá o mesmo texto de antes.
    expect(textoResumoNaoCoube(["dor"])).toBe("Não coube neste aparelho: a marca de dor não foi salva.");
    // A dor marcada antes não some quando a anotação também falha.
    expect(textoResumoNaoCoube(["dor", "anotacao"])).toBe("Não coube neste aparelho: a anotação e a marca de dor não foram salvas.");
    expect(textoResumoNaoCoube(["dor", "sentimento"])).toBe("Não coube neste aparelho: o sentimento e a marca de dor não foram salvos.");
    expect(textoResumoNaoCoube(["dor", "minutos", "anotacao", "sentimento"])).toBe(
      "Não coube neste aparelho: o sentimento, a anotação, os minutos e a marca de dor não foram salvos.",
    );
    expect(textoResumoNaoCoube(["anotacao", "dor"], "supabase")).toBe("Não deu para salvar agora: a anotação e a marca de dor não foram salvas.");
  });
});
