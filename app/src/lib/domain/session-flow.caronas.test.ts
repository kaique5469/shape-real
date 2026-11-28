import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { completude } from "./completude";
import { PAIN_SUGGESTION_TEXT, painSuggestion, recordFlags, suggestNext, type LoadSuggestion } from "./progression";
import { linhaDaSugestao, marcarDor, PAIN_MARKED_NOTE, PAIN_NOW_SUGGESTION_TEXT, summaryHeadline, summaryTitle } from "./session-flow";
import { ultimoTreinoParcial } from "@/lib/hooks";
import { buildDraft, marcarDorNoRascunho, suggestionEdit, type WorkoutDraft } from "@/lib/workout-draft";
import type { ExerciseLog, Program, Session, SetLog } from "./types";

/**
 * Caronas do estudo 3 na tela do treino (trilha A-sessao):
 *  - C1 (R4-01 a): com "Senti dor" marcado AGORA, a linha da sugestão não mostra texto de carga;
 *  - C3 (R4-05): o resumo de um treino parcial não diz "concluído".
 * Dados fictícios.
 */

const fonte = readFileSync(path.resolve(__dirname, "../../app/(painel)/sessao/page.tsx"), "utf8");

const feita = (loadKg: number | null, reps: number): SetLog => ({ loadKg, reps, done: true });
const aberta = (loadKg: number | null): SetLog => ({ loadKg, reps: null, done: false });

// ───────────────────────── C1: dor marcada agora suspende o texto de carga ─────────────────────────

describe("linhaDaSugestao (C1, R4-01 a): 'Senti dor' marcado agora", () => {
  const plano = { sets: 3, repsMin: 8, repsMax: 12 };
  const aumentar = suggestNext({ uid: "a", exerciseId: "supino_reto_barra", name: "Supino", sets: [feita(40, 12), feita(40, 12), feita(40, 12)] }, plano, "supino_reto_barra");
  const manter = suggestNext({ uid: "a", exerciseId: "supino_reto_barra", name: "Supino", sets: [feita(40, 10), feita(40, 10), feita(40, 9)] }, plano, "supino_reto_barra");
  const reduzir = suggestNext({ uid: "a", exerciseId: "supino_reto_barra", name: "Supino", sets: [feita(40, 5), feita(40, 5), feita(40, 4)] }, plano, "supino_reto_barra");
  const retorno = suggestNext({ uid: "a", exerciseId: "supino_reto_barra", name: "Supino", sets: [feita(40, 10), feita(40, 10), feita(40, 10)] }, plano, "supino_reto_barra", {
    lastAt: "2026-09-01T10:00:00Z",
    now: new Date("2026-11-27T12:00:00Z"),
  });
  const faixa = suggestNext(
    { uid: "a", exerciseId: "supino_reto_barra", name: "Supino", sets: [feita(40, 12), feita(40, 12), feita(40, 12)], planned: { sets: 3, repsMin: 3, repsMax: 5 } },
    plano,
    "supino_reto_barra",
  );
  const primeira = suggestNext(null, plano, "supino_reto_barra");
  const deCarga: LoadSuggestion[] = [aumentar, manter, reduzir, retorno, faixa, primeira];

  it("os casos do teste são os tipos de texto de carga (aumentar, manter, reduzir, retorno, faixa, primeira vez)", () => {
    expect(deCarga.map((s) => s.kind)).toEqual(["aumentar", "manter", "reduzir", "retorno", "primeira", "primeira"]);
    expect(aumentar.text).toMatch(/^Subir para 42,5 kg/);
    expect(faixa.text).toMatch(/^A faixa de repetições mudou/);
  });

  it("sem dor marcada: o texto de hoje, com a seta só no aumento", () => {
    expect(linhaDaSugestao(aumentar, { dorAgora: false, unit: "reps" })).toEqual({ texto: aumentar.text, icone: "alta" });
    for (const s of [manter, reduzir, retorno, faixa, primeira]) expect(linhaDaSugestao(s, { dorAgora: false, unit: "reps" })).toEqual({ texto: s.text, icone: null });
  });

  it("aceite: dor marcada agora com 'aumentar' → texto de dor, sem 'Subir' nem carga", () => {
    const l = linhaDaSugestao(aumentar, { dorAgora: true, unit: "reps" });
    expect(l).toEqual({ texto: PAIN_NOW_SUGGESTION_TEXT, icone: "dor" });
    expect(l?.texto).not.toMatch(/Subir/);
    expect(l?.texto).not.toMatch(/\d/);
  });

  it("dor marcada agora: nenhum texto de carga em nenhum tipo (aumentar, manter, reduzir, retorno, faixa, primeira vez)", () => {
    for (const s of deCarga) {
      const l = linhaDaSugestao(s, { dorAgora: true, unit: "reps" });
      expect(l?.texto).toBe(PAIN_NOW_SUGGESTION_TEXT);
      expect(l?.texto).not.toMatch(/subir|manter|mantenha|reduz|aument|volte|comece|faixa|\bkg\b|\d/i);
    }
  });

  it("desmarcar volta ao texto anterior (a sugestão do rascunho não muda)", () => {
    const antes = linhaDaSugestao(aumentar, { dorAgora: false, unit: "reps" });
    linhaDaSugestao(aumentar, { dorAgora: true, unit: "reps" });
    expect(linhaDaSugestao(aumentar, { dorAgora: false, unit: "reps" })).toEqual(antes);
    expect(aumentar.text).toMatch(/^Subir para 42,5 kg/);
  });

  it("dor da última vez (R3-7) continua com o texto de antes, marcada ou não agora, em qualquer unidade", () => {
    for (const dorAgora of [false, true])
      for (const unit of ["reps", "seg", "min"] as const) expect(linhaDaSugestao(painSuggestion(), { dorAgora, unit })).toEqual({ texto: PAIN_SUGGESTION_TEXT, icone: "dor" });
  });

  it("sem sugestão ou sugestão de carga fora de repetições: nenhuma linha, como antes (o aviso de dor fica embaixo)", () => {
    for (const dorAgora of [false, true]) {
      expect(linhaDaSugestao(undefined, { dorAgora, unit: "reps" })).toBeNull();
      expect(linhaDaSugestao(null, { dorAgora, unit: "seg" })).toBeNull();
      expect(linhaDaSugestao(manter, { dorAgora, unit: "seg" })).toBeNull();
      expect(linhaDaSugestao(manter, { dorAgora, unit: "min" })).toBeNull();
    }
  });

  it("texto curto e prudente, coerente com os de dor: sem carga, sem culpa, sem diagnóstico, sem mandar continuar", () => {
    expect(PAIN_NOW_SUGGESTION_TEXT).toBe("Sem sugestão de carga hoje: você marcou dor neste exercício.");
    expect(PAIN_SUGGESTION_TEXT.startsWith(PAIN_NOW_SUGGESTION_TEXT.slice(0, -1))).toBe(true);
    expect(PAIN_NOW_SUGGESTION_TEXT).toMatch(/sem sugestão de carga/i);
    expect(PAIN_NOW_SUGGESTION_TEXT).not.toMatch(/última vez|continu|deveria|culpa|grave|médic|lesão|inflama/i);
    // O aviso que já existia continua igual (R3-7).
    expect(PAIN_MARKED_NOTE).toBe("Dor marcada neste exercício. Na próxima vez, ele começa sem sugestão de carga.");
  });

  it("marcarDor sozinho (também usado no resumo, com o treino salvo) nunca toca nas séries", () => {
    const log: ExerciseLog = { uid: "a", exerciseId: "supino_reto_barra", name: "Supino", sets: [feita(40, 12), aberta(42.5), aberta(45)] };
    const s = { exercises: [log] };
    const marcada = marcarDor(s, "a", true);
    expect(marcada.exercises[0]!.sets).toBe(log.sets);
    expect(marcarDor(marcada, "a", false).exercises[0]!.sets).toEqual([feita(40, 12), aberta(42.5), aberta(45)]);
  });

  it("a tela usa a função com a dor marcada agora, e o 'Senti dor' do treino passa por marcarDorNoRascunho (marca + séries)", () => {
    expect(fonte).toContain("const linha = linhaDaSugestao(suggestion, { dorAgora: pain, unit });");
    expect(fonte).not.toMatch(/suggestion && isPainSuggestion\(suggestion\) \?/);
    expect(fonte).not.toMatch(/suggestion && unit === "reps" \?/);
    expect(fonte).toContain("onPain={(on) => setDraft((d) => (d ? marcarDorNoRascunho(d, log.uid, on) : d))}");
    expect(fonte).not.toContain("session: marcarDor(d.session, log.uid, on)");
    // O aviso de dor de baixo continua na região viva.
    expect(fonte).toContain('<div role="status">{pain ? <p className="text-sm text-steel">{PAIN_MARKED_NOTE}</p> : null}</div>');
  });
});

// ───────── C1, complemento da revisão: com dor marcada agora, as séries não feitas perdem a carga pré-preenchida ─────────

describe("marcarDorNoRascunho (C1 + revisão das caronas): a tela não diz 'sem sugestão' ao lado da carga sugerida", () => {
  const DIA = 86_400_000;
  const ha = (dias: number) => new Date(Date.now() - dias * DIA).toISOString();
  const plano = (exerciseId: string, loadKg: number | null = null) => ({ exerciseId, name: exerciseId, sets: 4, repsMin: 8, repsMax: 12, restSec: 90, loadKg });
  const ficha = (exercises: ReturnType<typeof plano>[]) =>
    ({ id: "p1", userId: "u", name: "Ficha", createdBy: "u", active: true, daysPerWeek: 3, durationWeeks: 8, createdAt: ha(30), updatedAt: ha(30), days: [{ key: "A", title: "Peito", exercises }] }) as unknown as Program;
  /** Último Treino A há 3 dias: supino 4×12 com 40 kg (fecha o topo da faixa: aumento para 42,5). */
  const anterior = (exercises: ExerciseLog[]): Session => ({ id: "s0", userId: "u", programId: "p1", dayKey: "A", startedAt: ha(3), finishedAt: ha(3), exercises, volumeKg: 0, prs: [] });
  const supinoFeito = (pain?: boolean): ExerciseLog => ({ uid: "x", exerciseId: "supino_reto_barra", name: "Supino", unit: "reps", sets: [feita(40, 12), feita(40, 12), feita(40, 12), feita(40, 12)], ...(pain ? { pain } : {}) });
  const rascunho = (hist: Session[] = [anterior([supinoFeito()])], ex = [plano("supino_reto_barra", 40)]) => buildDraft("u", ficha(ex), "A", hist);
  /** Série 1 feita com a carga sugerida e série 3 com carga digitada (45), como no treino em andamento. */
  const emAndamento = (d: WorkoutDraft): WorkoutDraft => {
    const e = d.session.exercises[0]!;
    const sets = e.sets.map((s, i) => (i === 0 ? { ...s, reps: 10, done: true } : i === 2 ? { ...s, loadKg: 45 } : s));
    return { ...d, session: { ...d.session, exercises: [{ ...e, sets }, ...d.session.exercises.slice(1)] } };
  };
  const cargas = (d: WorkoutDraft) => d.session.exercises[0]!.sets.map((s) => s.loadKg);

  it("o cenário da revisão: 'Subir para 42,5 kg' e as séries começam com 42,5", () => {
    const d = rascunho();
    const e = d.session.exercises[0]!;
    expect(d.suggestions[e.uid]?.kind).toBe("aumentar");
    expect(d.suggestions[e.uid]?.text).toMatch(/^Subir para 42,5 kg/);
    expect(cargas(d)).toEqual([42.5, 42.5, 42.5, 42.5]);
  });

  it("marcar: as não feitas com 42,5 ficam vazias; a feita e a digitada (45) não mudam; a sugestão do rascunho também não", () => {
    const d = emAndamento(rascunho());
    const uidSup = d.session.exercises[0]!.uid;
    const m = marcarDorNoRascunho(d, uidSup, true);
    expect(m.session.exercises[0]!.pain).toBe(true);
    expect(cargas(m)).toEqual([42.5, null, 45, null]);
    expect(m.session.exercises[0]!.sets[0]).toBe(d.session.exercises[0]!.sets[0]);
    expect(m.suggestions).toBe(d.suggestions);
    // Linha e séries dizem a mesma coisa: nenhum texto de carga e nenhuma carga sugerida nas séries não feitas.
    expect(linhaDaSugestao(m.suggestions[uidSup], { dorAgora: true, unit: "reps" })?.texto).toBe(PAIN_NOW_SUGGESTION_TEXT);
    expect(m.session.exercises[0]!.sets.filter((s) => !s.done).some((s) => s.loadKg === 42.5)).toBe(false);
  });

  it("desmarcar: as não feitas que continuam vazias voltam a 42,5; a digitada continua 45; a marca sai do registro", () => {
    const d = emAndamento(rascunho());
    const uidSup = d.session.exercises[0]!.uid;
    const volta = marcarDorNoRascunho(marcarDorNoRascunho(d, uidSup, true), uidSup, false);
    expect(cargas(volta)).toEqual(cargas(d));
    expect("pain" in volta.session.exercises[0]!).toBe(false);
    expect(linhaDaSugestao(volta.suggestions[uidSup], { dorAgora: false, unit: "reps" })?.texto).toMatch(/^Subir para 42,5 kg/);
  });

  it("carga digitada depois da marca fica como está ao desmarcar", () => {
    const d = rascunho();
    const uidSup = d.session.exercises[0]!.uid;
    const m = marcarDorNoRascunho(d, uidSup, true);
    const digitada: WorkoutDraft = { ...m, session: { ...m.session, exercises: [{ ...m.session.exercises[0]!, sets: m.session.exercises[0]!.sets.map((s, i) => (i === 1 ? { ...s, loadKg: 37.5 } : s)) }] } };
    expect(cargas(marcarDorNoRascunho(digitada, uidSup, false))).toEqual([42.5, 37.5, 42.5, 42.5]);
  });

  it("todas as séries feitas: nada muda nas séries (só a marca)", () => {
    const d = rascunho();
    const e = d.session.exercises[0]!;
    const feitas: WorkoutDraft = { ...d, session: { ...d.session, exercises: [{ ...e, sets: e.sets.map((s) => ({ ...s, reps: 10, done: true })) }] } };
    const m = marcarDorNoRascunho(feitas, e.uid, true);
    expect(m.session.exercises[0]!.pain).toBe(true);
    expect(m.session.exercises[0]!.sets).toBe(feitas.session.exercises[0]!.sets);
  });

  it("marcar de novo (ou uid inexistente): o mesmo rascunho", () => {
    const d = rascunho();
    const uidSup = d.session.exercises[0]!.uid;
    const m = marcarDorNoRascunho(d, uidSup, true);
    expect(marcarDorNoRascunho(m, uidSup, true)).toBe(m);
    expect(marcarDorNoRascunho(d, "nao-existe", true)).toBe(d);
    expect(marcarDorNoRascunho(d, uidSup, false)).toBe(d);
  });

  it("dor da última vez (R3-7): as séries já começam vazias e marcar agora não inventa carga, nem ao desmarcar", () => {
    const d = rascunho([anterior([supinoFeito(true)])]);
    const uidSup = d.session.exercises[0]!.uid;
    expect(d.suggestions[uidSup]?.kind).toBe("dor");
    expect(cargas(d)).toEqual([null, null, null, null]);
    const m = marcarDorNoRascunho(d, uidSup, true);
    expect(cargas(m)).toEqual([null, null, null, null]);
    expect(cargas(marcarDorNoRascunho(m, uidSup, false))).toEqual([null, null, null, null]);
  });

  it("primeira vez com carga na ficha (20 kg): a carga da ficha também sai com a dor (sem 'manter' automático) e volta ao desmarcar", () => {
    const d = rascunho([], [plano("supino_reto_barra", 20)]);
    const uidSup = d.session.exercises[0]!.uid;
    expect(d.suggestions[uidSup]?.kind).toBe("primeira");
    expect(cargas(d)).toEqual([20, 20, 20, 20]);
    const m = marcarDorNoRascunho(d, uidSup, true);
    expect(cargas(m)).toEqual([null, null, null, null]);
    expect(cargas(marcarDorNoRascunho(m, uidSup, false))).toEqual([20, 20, 20, 20]);
  });

  it("exercício por tempo (prancha): sem linha de carga, só a marca", () => {
    const d = rascunho([], [plano("prancha", 10)]);
    const e = d.session.exercises[0]!;
    expect(e.unit).toBe("seg");
    const m = marcarDorNoRascunho(d, e.uid, true);
    expect(m.session.exercises[0]!.pain).toBe(true);
    expect(m.session.exercises[0]!.sets).toBe(e.sets);
  });

  it("só o exercício marcado muda", () => {
    const d = rascunho([anterior([supinoFeito()])], [plano("supino_reto_barra", 40), plano("remada_curvada", 30)]);
    const [sup, rem] = d.session.exercises;
    const m = marcarDorNoRascunho(d, sup!.uid, true);
    expect(m.session.exercises[1]).toBe(rem);
  });

  it("série feita depois da marca, com a carga vazia: nenhum recorde comemorado no exercício com dor", () => {
    const d = rascunho();
    const uidSup = d.session.exercises[0]!.uid;
    const m = marcarDorNoRascunho(d, uidSup, true);
    const e = m.session.exercises[0]!;
    const feitaComDor: ExerciseLog = { ...e, sets: e.sets.map((s, i) => (i === 0 ? { ...s, reps: 8, done: true } : s)) };
    expect(recordFlags(feitaComDor, supinoFeito().sets)).toEqual([false, false, false, false]);
  });

  it("medição: com 'Senti dor' marcado, carga_sugerida_editada não é calculada (como a dor da última vez); sem dor, igual a antes", () => {
    const d = rascunho();
    const uidSup = d.session.exercises[0]!.uid;
    const sug = d.suggestions[uidSup];
    const e = d.session.exercises[0]!;
    const feitas: ExerciseLog = { ...e, sets: e.sets.map((s) => ({ ...s, reps: 10, done: true })) };
    expect(suggestionEdit(feitas, sug)).toEqual({ tipo: "aumentar", editada: false });
    const comDor = marcarDorNoRascunho({ ...d, session: { ...d.session, exercises: [feitas] } }, uidSup, true).session.exercises[0]!;
    expect(suggestionEdit(comDor, sug)).toBeNull();
    const vaziasComDor = marcarDorNoRascunho(d, uidSup, true).session.exercises[0]!;
    expect(suggestionEdit({ ...vaziasComDor, sets: vaziasComDor.sets.map((s) => ({ ...s, reps: 10, done: true })) }, sug)).toBeNull();
  });
});

// ───────────────────────── C3: resumo parcial não diz "concluído" ─────────────────────────

const log = (exerciseId: string, sets: SetLog[]): ExerciseLog => ({ uid: `${exerciseId}-${sets.length}`, exerciseId, name: exerciseId, sets });
const NOW = new Date(2026, 10, 19, 12);
const ontem = new Date(2026, 10, 18, 10).toISOString();
const sessao = (exercises: ExerciseLog[], plannedSets?: number): Session => ({
  id: "s1",
  userId: "u1",
  dayKey: "A",
  startedAt: ontem,
  finishedAt: ontem,
  exercises,
  volumeKg: 0,
  prs: [],
  ...(plannedSets === undefined ? {} : { plannedSets }),
});
/** 6 exercícios × 4 séries no rascunho; `feitas` séries concluídas (as outras saíram no "Finalizar"). */
const deVinteQuatro = (feitas: number) => sessao([log("supino_reto_barra", Array.from({ length: feitas }, () => feita(40, 10)))], 24);

const local = { mode: "local" as const, hasCoach: false, viewingAsStudent: false };

describe("summaryHeadline e summaryTitle com treino parcial (C3, R4-05)", () => {
  it("1 de 24: 'Treino registrado (parcial)', título 'Parte do treino na conta.', como o Hoje ('ficou parcial')", () => {
    const s = deVinteQuatro(1);
    const parcial = completude(s).parcial;
    expect(parcial).toBe(true);
    expect(ultimoTreinoParcial([s], null, NOW)).toBe("Treino A ficou parcial (1 de 24).");
    expect(summaryHeadline({ ...local, parcial })).toBe("Treino registrado (parcial) · salvo neste aparelho");
    expect(summaryHeadline({ ...local, hasCoach: true, parcial })).toBe("Treino registrado (parcial) · salvo neste celular");
    expect(summaryTitle({ recorde: false, parcial })).toBe("Parte do treino na conta.");
  });

  it("12 de 24 não é parcial pela regra do Hoje (limiar da R3-4): textos de hoje", () => {
    const s = deVinteQuatro(12);
    const parcial = completude(s).parcial;
    expect(parcial).toBe(false);
    expect(ultimoTreinoParcial([s], null, NOW)).toBeNull();
    expect(summaryHeadline({ ...local, parcial })).toBe("Treino concluído · salvo neste aparelho");
    expect(summaryTitle({ recorde: false, parcial })).toBe("Treino na conta.");
  });

  it("11 de 24 é parcial (abaixo da metade)", () => {
    expect(completude(deVinteQuatro(11)).parcial).toBe(true);
    expect(summaryHeadline({ ...local, parcial: completude(deVinteQuatro(11)).parcial })).toBe("Treino registrado (parcial) · salvo neste aparelho");
  });

  it("sessão antiga, sem plannedSets: nunca parcial (1 série feita continua 'concluído')", () => {
    const s = sessao([log("supino_reto_barra", [feita(40, 10)])]);
    const parcial = completude(s).parcial;
    expect(parcial).toBe(false);
    expect(ultimoTreinoParcial([s], null, NOW)).toBeNull();
    expect(summaryHeadline({ ...local, parcial })).toBe("Treino concluído · salvo neste aparelho");
    expect(summaryTitle({ recorde: false, parcial })).toBe("Treino na conta.");
  });

  it("nuvem e 'Ver como aluno': sem 'salvo neste', e sem 'concluído' quando parcial", () => {
    expect(summaryHeadline({ mode: "supabase", hasCoach: true, viewingAsStudent: false, parcial: true })).toBe("Treino registrado (parcial)");
    expect(summaryHeadline({ mode: "local", hasCoach: false, viewingAsStudent: true, parcial: true })).toBe("Treino registrado (parcial)");
    expect(summaryHeadline({ mode: "supabase", hasCoach: false, viewingAsStudent: false, parcial: false })).toBe("Treino concluído");
    expect(summaryHeadline({ mode: "local", hasCoach: true, viewingAsStudent: true, parcial: false })).toBe("Treino concluído");
  });

  it("parcial nunca diz 'concluído'; nenhum texto afirma envio", () => {
    for (const mode of ["local", "supabase"] as const)
      for (const hasCoach of [true, false])
        for (const viewingAsStudent of [true, false]) {
          expect(summaryHeadline({ mode, hasCoach, viewingAsStudent, parcial: true })).not.toMatch(/conclu/i);
          for (const parcial of [true, false]) expect(summaryHeadline({ mode, hasCoach, viewingAsStudent, parcial })).not.toMatch(/enviad|aberto|chegou|recebid|conferid/i);
        }
  });

  it("'Dia de recorde.' vence, parcial ou não", () => {
    expect(summaryTitle({ recorde: true, parcial: true })).toBe("Dia de recorde.");
    expect(summaryTitle({ recorde: true, parcial: false })).toBe("Dia de recorde.");
  });

  it("a tela passa o 'parcial' da completude do resumo (a mesma regra do Hoje) e nenhum botão 'Continuar'", () => {
    expect(fonte).toContain("const comp = completude(cur);");
    expect(fonte).toContain("summaryHeadline({ mode, hasCoach: Boolean(coach), viewingAsStudent: Boolean(returnTo), parcial: comp.parcial })");
    expect(fonte).toContain("summaryTitle({ recorde: session.prs.length > 0, parcial: comp.parcial })");
    expect(fonte).not.toContain('"Treino na conta."');
    expect(fonte).not.toMatch(/>\s*Continuar( o)? treino\s*</i);
  });
});
