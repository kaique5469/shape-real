import { describe, expect, it } from "vitest";
import { recordKind, recordSetOf, setRecord, suggestFromHistory, suggestNext, textoTipoRecorde, PAIN_SUGGESTION_TEXT } from "./progression";
import type { ExerciseLog, Session, SetLog } from "./types";

/** Rodada 4, trilha S: R4-07 a (retorno com faixa nova) e R4-11 c (tipo do recorde). Dados fictícios. */
const feita = (loadKg: number | null, reps: number): SetLog => ({ loadKg, reps, done: true });
const log = (sets: SetLog[], exerciseId = "supino_reto_barra", planned?: ExerciseLog["planned"]): ExerciseLog => ({ uid: "l", exerciseId, name: "Supino", sets, ...(planned ? { planned } : {}) });
const now = new Date("2026-12-04T12:00:00Z");
const ago = (d: number) => new Date(now.getTime() - d * 86_400_000).toISOString();

describe("R4-07 a: volta de pausa com faixa nova", () => {
  const antiga = { sets: 3, repsMin: 10, repsMax: 12 };
  const nova = { sets: 3, repsMin: 4, repsMax: 6 };
  const ultimo = log([feita(40, 12), feita(40, 12), feita(40, 12)], "supino_reto_barra", antiga);

  it("aceite: 30 dias parado + 40×12 + faixa nova 4-6 → no máximo 37,5 kg, com os dois motivos no texto", () => {
    const s = suggestNext(ultimo, nova, "supino_reto_barra", { lastAt: ago(30), now });
    expect(s.loadKg!).toBeLessThanOrEqual(37.5);
    expect(s).toEqual({ kind: "primeira", loadKg: 37.5, text: "Faz 30 dias e a faixa mudou: comece com cerca de 37,5 kg e ajuste." });
  });

  it("sem pausa: o resultado de antes da rodada 4 (fixado: 42,5 kg e o texto da faixa)", () => {
    expect(suggestNext(ultimo, nova, "supino_reto_barra", { lastAt: ago(3), now })).toEqual({ kind: "primeira", loadKg: 42.5, text: "A faixa de repetições mudou: comece com cerca de 42,5 kg e ajuste." });
    expect(suggestNext(ultimo, nova, "supino_reto_barra")).toEqual({ kind: "primeira", loadKg: 42.5, text: "A faixa de repetições mudou: comece com cerca de 42,5 kg e ajuste." });
    // 13 dias ainda não é retorno (RETURN_AFTER_DAYS = 14).
    expect(suggestNext(ultimo, nova, "supino_reto_barra", { lastAt: ago(13), now }).loadKg).toBe(42.5);
  });

  it("borda: 14 dias já conta como retorno", () => {
    expect(suggestNext(ultimo, nova, "supino_reto_barra", { lastAt: ago(14), now }).text).toBe("Faz 14 dias e a faixa mudou: comece com cerca de 37,5 kg e ajuste.");
  });

  it("pausa sem faixa nova: o retorno de sempre (nada muda)", () => {
    const s = suggestNext(log([feita(40, 10), feita(40, 10), feita(40, 10)], "supino_reto_barra", antiga), antiga, "supino_reto_barra", { lastAt: ago(30), now });
    expect(s).toEqual({ kind: "retorno", loadKg: 35, text: "Faz 30 dias sem este exercício: volte com 35 kg e reencontre o ritmo." });
  });

  it("dor marcada continua vencendo (sem carga)", () => {
    const comDor: ExerciseLog = { ...ultimo, pain: true };
    expect(suggestNext(comDor, nova, "supino_reto_barra", { lastAt: ago(30), now })).toEqual({ kind: "dor", loadKg: null, text: PAIN_SUGGESTION_TEXT });
    const hist: Session[] = [{ id: "s", userId: "u", startedAt: ago(30), exercises: [comDor], volumeKg: 0, prs: [] }];
    expect(suggestFromHistory(hist, nova, "supino_reto_barra", now).kind).toBe("dor");
  });

  it("o texto cabe no padrão curto (2 linhas a 360 px): no máximo o tamanho do texto do retorno com 120 dias", () => {
    const longo = suggestNext(log([feita(100, 12), feita(100, 12), feita(100, 12)], "agachamento_livre", antiga), nova, "agachamento_livre", { lastAt: ago(120), now }).text;
    expect(longo).toMatch(/^Faz 120 dias e a faixa mudou: comece com cerca de [\d,]+ kg e ajuste\.$/);
    expect(longo.length).toBeLessThanOrEqual("Faz 120 dias sem este exercício: volte com 67,5 kg de peso extra e reencontre o ritmo.".length);
  });
});

describe("R4-11 c: por que a série é recorde", () => {
  const prior = [feita(100, 5), feita(100, 5)];
  const alvo = { exerciseId: "supino_reto_barra" };

  it("aceite: 90×10 depois de 100×5 → força estimada; 105×5 → mais carga", () => {
    expect(recordKind(feita(90, 10), alvo, prior)).toBe("estimada");
    expect(textoTipoRecorde("estimada", feita(90, 10), "supino_reto_barra")).toBe("força estimada");
    expect(recordKind(feita(105, 5), alvo, prior)).toBe("carga");
    expect(textoTipoRecorde("carga", feita(105, 5), "supino_reto_barra")).toBe("mais carga");
  });

  it("mais reps com a carga máxima: 'mais reps com 100 kg'", () => {
    expect(recordKind(feita(100, 6), alvo, prior)).toBe("reps");
    expect(textoTipoRecorde("reps", feita(100, 6), "supino_reto_barra")).toBe("mais reps com 100 kg");
  });

  it("nunca discorda de setRecord: sem recorde → null", () => {
    for (const s of [feita(90, 5), feita(100, 5), feita(50, 12), feita(250, 5)]) {
      expect(setRecord(s, alvo, prior)).toBe(false);
      expect(recordKind(s, alvo, prior)).toBeNull();
    }
    for (const s of [feita(90, 10), feita(105, 5), feita(100, 6), feita(102.5, 1)]) expect(recordKind(s, alvo, prior) !== null).toBe(setRecord(s, alvo, prior));
  });

  it("peso corporal, por tempo e graviton", () => {
    expect(recordKind(feita(null, 12), { exerciseId: "barra_fixa" }, [feita(null, 10)])).toBe("reps");
    expect(textoTipoRecorde("reps", feita(null, 12), "barra_fixa")).toBe("mais reps");
    expect(recordKind(feita(null, 60), { exerciseId: "prancha", unit: "seg" }, [feita(null, 45)])).toBe("reps");
    expect(textoTipoRecorde("reps", feita(null, 60), "prancha", "seg")).toBe("mais tempo");
    const grav = "barra_fixa_assistida";
    expect(recordKind(feita(20, 8), { exerciseId: grav, planned: { sets: 3, repsMin: 8, repsMax: 12 } }, [feita(30, 8)])).toBe("carga");
    expect(textoTipoRecorde("carga", feita(20, 8), grav)).toBe("menos ajuda");
  });

  it("recordSetOf: a última série recorde (a melhor do dia) com o tipo, contra as feitas antes dela", () => {
    const hist: Session[] = [{ id: "h", userId: "u", startedAt: "2026-11-20T10:00:00Z", exercises: [log(prior)], volumeKg: 0, prs: [] }];
    const hoje = { id: "s", startedAt: "2026-12-01T10:00:00Z", exercises: [log([feita(105, 5), feita(105, 6), feita(80, 5)])] };
    const hit = recordSetOf(hoje, hist, "supino_reto_barra");
    expect(hit?.set).toEqual(feita(105, 6));
    expect(hit?.kind).toBe("reps");
    expect(recordSetOf({ ...hoje, exercises: [log([feita(90, 10)])] }, hist, "supino_reto_barra")?.kind).toBe("estimada");
    expect(recordSetOf({ ...hoje, exercises: [log([feita(80, 5)])] }, hist, "supino_reto_barra")).toBeNull();
  });
});

describe("Verificação final da rodada 4: halter só em cargas que existem", () => {
  const cincoPorCinco = { sets: 5, repsMin: 5, repsMax: 5 };
  const fechou = (kg: number, id: string) => log(Array.from({ length: 5 }, () => feita(kg, 5)), id, cincoPorCinco);
  it.each([
    [20, 22],
    [8, 10],
    [12, 14],
    [24, 26],
    [10, 12],
    [7, 9],
  ])("5×5 de agachar com halter: %s kg → %s kg (antes saíam 21,5, 10,5, 14,5…)", (de, para) => {
    for (const id of ["agachamento_goblet", "afundo"]) {
      const s = suggestNext(fechou(de, id), cincoPorCinco, id);
      expect(s.kind).toBe("aumentar");
      expect(s.loadKg, `${id} ${de}`).toBe(para);
      expect(Number.isInteger(s.loadKg!) && (s.loadKg! <= 10 || s.loadKg! % 2 === 0)).toBe(true);
    }
  });
  it("faixa de repetições com halter: os degraus de sempre (11 → 12, 14 → 16, 6 → 7)", () => {
    const faixa = { sets: 3, repsMin: 8, repsMax: 12 };
    const topo = (kg: number) => log([feita(kg, 12), feita(kg, 12), feita(kg, 12)], "supino_reto_halter", faixa);
    expect(suggestNext(topo(11), faixa, "supino_reto_halter").loadKg).toBe(12);
    expect(suggestNext(topo(14), faixa, "supino_reto_halter").loadKg).toBe(16);
    expect(suggestNext(topo(6), faixa, "supino_reto_halter").loadKg).toBe(7);
  });
  it("barra no 5×5 continua com +2,5 kg", () => {
    const s = suggestNext(log(Array.from({ length: 5 }, () => feita(60, 5)), "agachamento_livre", { sets: 5, repsMin: 5, repsMax: 5 }), { sets: 5, repsMin: 5, repsMax: 5 }, "agachamento_livre");
    expect(s.loadKg).toBe(62.5);
  });
});
