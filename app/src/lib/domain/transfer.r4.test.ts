import { describe, expect, it } from "vitest";
import { packData, unpackData } from "../share-link";
import { avisoComRecado } from "./delivery";
import { RECADO_MAX } from "./recado";
import { buildFichaPacket, buildTreinosPacket, mirrorLoads, parsePacket, recadoValido, sessionToText, topLoads, TRANSFER_VERSION, type FichaPacket, type TreinosPacket } from "./transfer";
import type { DietPlan, ExerciseLog, Profile, Program, Session } from "./types";

/**
 * Rodada 4, trilha P: recado do personal no pacote da ficha (decisão 1), troca registrada no pacote de treinos (R4-10) e
 * a carga copiada para a ficha do personal sem erro de digitação (R4-07 b). Dados fictícios.
 */

const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v));
const coach: Profile = { id: "c1", name: "Rafael Fictício", role: "coach", plan: "coach", onboarded: true, createdAt: "2026-01-01T00:00:00Z", phone: "11900000000" };
const aluna: Profile = { id: "s1", name: "Marina Fictícia", role: "athlete", plan: "free", onboarded: true, createdAt: "2026-01-02T00:00:00Z", sex: "F", managedBy: "c1" };
const recado = { at: "2026-12-03T14:00:00.000Z", texto: "Semana de deload: segura a carga e capricha na técnica. Qualquer coisa me chama." };
const program: Program = {
  id: "p1",
  ownerId: "s1",
  createdBy: "c1",
  name: "ABC",
  system: "abc",
  goal: "hipertrofia",
  level: "intermediario",
  daysPerWeek: 3,
  days: [
    {
      key: "A",
      title: "Peito",
      focus: ["peito"],
      exercises: [
        { uid: "u1", exerciseId: "supino_reto_barra", name: "Supino reto com barra", sets: 3, repsMin: 8, repsMax: 10, restSec: 90, loadKg: 30, technique: "normal" },
        { uid: "u2", exerciseId: "barra_fixa_assistida", name: "Barra fixa assistida", sets: 3, repsMin: 8, repsMax: 10, restSec: 90, loadKg: 35, technique: "normal" },
        { uid: "u3", exerciseId: "rosca_direta_barra", name: "Rosca direta", sets: 3, repsMin: 8, repsMax: 10, restSec: 60, loadKg: 15, technique: "normal" },
      ],
    },
  ],
  active: true,
  source: "personal",
  createdAt: "2026-11-01T10:00:00Z",
  updatedAt: "2026-11-01T10:00:00Z",
};
const ficha = (student: Profile = aluna, extra: { recado?: { at: string; texto: string } | null } = {}): FichaPacket =>
  clone(buildFichaPacket({ coach, student, program, diet: null, customExercises: [], customFoods: [], ...extra }));
const viaLink = async (p: unknown) => parsePacket(await unpackData(await packData(p)));

const feita = (loadKg: number | null, reps = 10) => ({ loadKg, reps, done: true });
const log = (exerciseId: string, name: string, sets: ExerciseLog["sets"], extra: Partial<ExerciseLog> = {}): ExerciseLog => ({ uid: `u-${exerciseId}`, exerciseId, name, sets, ...extra });
const treino = (id: string, iso: string, exercises: ExerciseLog[]): Session => ({ id, userId: "s1", programId: "p1", dayKey: "A", startedAt: iso, finishedAt: iso, exercises, volumeKg: 0, prs: [] });

describe("decisão 1: recado do personal no pacote da ficha", () => {
  it("o recado guardado no registro do aluno vai no pacote e volta igual pelo link", async () => {
    const p = ficha({ ...aluna, recadoParaAluno: recado });
    expect(p.recado).toEqual(recado);
    expect(p.v).toBe(TRANSFER_VERSION);
    expect(TRANSFER_VERSION).toBe(1);
    const lido = (await viaLink(p)) as FichaPacket;
    expect(lido.kind).toBe("ficha");
    expect(lido.recado).toEqual(recado);
  });

  it("sem recado: o pacote é o de antes (nenhuma chave nova) e o link abre", async () => {
    const p = ficha();
    expect(p).not.toHaveProperty("recado");
    const lido = (await viaLink(p)) as FichaPacket;
    expect(lido).not.toBeNull();
    expect(lido).not.toHaveProperty("recado");
  });

  it(`recado com ${RECADO_MAX + 1} caracteres: o link abre sem o recado (e com ${RECADO_MAX}, com ele)`, async () => {
    expect(RECADO_MAX).toBe(280);
    const longo = { ...ficha(), recado: { at: recado.at, texto: "a".repeat(RECADO_MAX + 1) } };
    const lidoLongo = (await viaLink(longo)) as FichaPacket;
    expect(lidoLongo).not.toBeNull();
    expect(lidoLongo.program?.id).toBe("p1");
    expect(lidoLongo).not.toHaveProperty("recado");
    const noLimite = { ...ficha(), recado: { at: recado.at, texto: "b".repeat(RECADO_MAX) } };
    expect(((await viaLink(noLimite)) as FichaPacket).recado?.texto).toHaveLength(RECADO_MAX);
  });

  it("recado malformado (texto que não é texto, vazio, data ilegível, sem data, lista): o link abre sem o recado", async () => {
    const ruins: unknown[] = [{ at: recado.at, texto: 42 }, { at: recado.at, texto: "   " }, { at: "ontem", texto: "oi" }, { texto: "oi" }, ["oi"], "oi", null];
    for (const r of ruins) {
      const lido = parsePacket({ ...ficha(), recado: r }) as FichaPacket | null;
      expect(lido, JSON.stringify(r)).not.toBeNull();
      expect(lido!.program?.id).toBe("p1");
      expect(lido, JSON.stringify(r)).not.toHaveProperty("recado");
    }
  });

  it("app antigo: chave desconhecida no topo do pacote é descartada pelo esquema (z.object), e é assim que ele trata o recado", () => {
    const lido = parsePacket({ ...ficha(), recadoDeUmaVersaoNova: { at: recado.at, texto: "x" } }) as FichaPacket & Record<string, unknown>;
    expect(lido).not.toBeNull();
    expect(lido).not.toHaveProperty("recadoDeUmaVersaoNova");
  });

  it("espaços sobrando saem; quem chama pode mandar sem o recado guardado (null)", () => {
    expect(recadoValido({ at: recado.at, texto: "  Bora   treinar!  " })).toEqual({ at: recado.at, texto: "Bora treinar!" });
    expect(ficha({ ...aluna, recadoParaAluno: recado }, { recado: null })).not.toHaveProperty("recado");
    expect(ficha(aluna, { recado })).toHaveProperty("recado", recado);
  });

  it("o recado não entra na mensagem do WhatsApp nem no pacote de treinos", async () => {
    const t = buildTreinosPacket({ student: { ...aluna, recadoParaAluno: recado }, coachId: "c1", studentRef: "s1", sessions: [] });
    expect(JSON.stringify(t)).not.toContain(recado.texto);
  });

  it("aviso do link (R3-17) com o recado: '… e o seu recado.'; sem recado, igual", () => {
    const aviso = "O link leva a ficha e a dieta de Marina. Quem tiver o link consegue ler: mande só para Marina.";
    expect(avisoComRecado(aviso, false)).toBe(aviso);
    expect(avisoComRecado(aviso, true)).toBe("O link leva a ficha e a dieta de Marina e o seu recado. Quem tiver o link consegue ler: mande só para Marina.");
    expect(avisoComRecado("Quem tiver o link consegue ler: não encaminhe.", true)).toBe("O link leva o seu recado. Quem tiver o link consegue ler: não encaminhe.");
  });
});

describe("decisão 2: a marca 'Exemplo calculado pelo app' não viaja no link", () => {
  const dieta: DietPlan = {
    id: "d1",
    ownerId: "s1",
    createdBy: "c1",
    name: "Plano alimentar de Marina",
    targets: { kcal: 2000, proteinG: 130, carbsG: 220, fatG: 60 },
    meals: [{ uid: "m1", name: "Café da manhã", time: "07:00", items: [{ uid: "i1", foodId: "ovo", name: "Ovo", grams: 100, kcal: 143, proteinG: 13, carbsG: 1, fatG: 10 }] }],
    updatedAt: "2026-11-01T10:00:00Z",
  };
  const montar = (diet: DietPlan) => buildFichaPacket({ coach, student: aluna, program, diet, customExercises: [], customFoods: [] });

  it("o pacote da ficha não leva exemploDoApp; o resto da dieta vai igual e a dieta do aparelho não muda", async () => {
    const gerada = { ...dieta, exemploDoApp: true };
    const p = montar(gerada);
    expect(p.diet).not.toHaveProperty("exemploDoApp");
    expect(p.diet).toEqual(dieta);
    expect(gerada.exemploDoApp).toBe(true);
    const lido = (await viaLink(clone(p))) as FichaPacket;
    expect(lido.diet).not.toHaveProperty("exemploDoApp");
    expect(lido.diet?.updatedAt).toBe(dieta.updatedAt);
  });

  it("dieta sem a marca: o mesmo objeto de antes (nada é copiado à toa)", () => {
    expect(montar(dieta).diet).toBe(dieta);
  });

  it("um link montado à mão com a marca: o esquema do aluno descarta", async () => {
    const p = clone(montar(dieta));
    (p.diet as DietPlan).exemploDoApp = true;
    const lido = (await viaLink(p)) as FichaPacket;
    expect(lido.diet).not.toHaveProperty("exemploDoApp");
  });
});

describe("R4-10: troca de exercício no pacote de treinos", () => {
  const trocado = log("leg_press", "Leg press 45°", [feita(120), feita(120)], { trocadoDe: { exerciseId: "agachamento_livre", name: "Agachamento livre" } });

  it("o campo viaja no link e o texto do envio diz 'X (no lugar de Y)'", async () => {
    const s = treino("t1", "2026-12-02T10:00:00.000Z", [trocado]);
    const lido = (await viaLink(buildTreinosPacket({ student: aluna, coachId: "c1", studentRef: "s1", sessions: [s] }))) as TreinosPacket;
    expect(lido.sessions[0]!.exercises[0]!.trocadoDe).toEqual({ exerciseId: "agachamento_livre", name: "Agachamento livre" });
    expect(sessionToText(lido.sessions[0]!)).toContain("• Leg press 45° (no lugar de Agachamento livre): 120×10 · 120×10");
  });

  it("link antigo (sem o campo) abre igual; campo malformado vira nada e o treino abre", () => {
    const s = treino("t2", "2026-12-02T10:00:00.000Z", [log("supino_reto_barra", "Supino reto com barra", [feita(40)])]);
    const antigo = parsePacket(clone(buildTreinosPacket({ student: aluna, coachId: "c1", studentRef: "s1", sessions: [s] }))) as TreinosPacket;
    expect(antigo.sessions[0]!.exercises[0]).not.toHaveProperty("trocadoDe");
    expect(sessionToText(antigo.sessions[0]!)).toContain("• Supino reto com barra: 40×10");
    const raw = clone(buildTreinosPacket({ student: aluna, coachId: "c1", studentRef: "s1", sessions: [s] })) as unknown as { sessions: { exercises: Record<string, unknown>[] }[] };
    raw.sessions[0]!.exercises[0]!.trocadoDe = { exerciseId: "", name: 5 };
    const malformado = parsePacket(raw) as TreinosPacket;
    expect(malformado).not.toBeNull();
    expect(malformado.sessions[0]!.exercises[0]).not.toHaveProperty("trocadoDe");
  });
});

describe("R4-07 b: a ficha do personal copia a carga de trabalho, não o erro de digitação", () => {
  it("40/400/40: a carga é 40 (topLoads e mirrorLoads)", () => {
    const s = treino("a", "2026-11-05T18:00:00Z", [log("supino_reto_barra", "Supino reto com barra", [feita(40), feita(400), feita(40)])]);
    expect(topLoads(s).get("supino_reto_barra")).toBe(40);
    expect(mirrorLoads(program, [s])?.days[0]!.exercises[0]!.loadKg).toBe(40);
  });

  it("máquina assistida 30/25/20: a carga é a menor ajuda (20)", () => {
    const s = treino("b", "2026-11-05T18:00:00Z", [log("barra_fixa_assistida", "Barra fixa assistida", [feita(30), feita(25), feita(20)])]);
    expect(topLoads(s).get("barra_fixa_assistida")).toBe(20);
    expect(mirrorLoads(program, [s])?.days[0]!.exercises[1]!.loadKg).toBe(20);
  });

  it("ficha com 30 kg e treino com 70 (mais que o dobro): a ficha fica como está", () => {
    const s = treino("c", "2026-11-05T18:00:00Z", [log("supino_reto_barra", "Supino reto com barra", [feita(70), feita(70)])]);
    expect(mirrorLoads(program, [s])).toBeNull();
  });

  it("ficha com até 20 kg: subir mais que o dobro ainda é copiado (15 → 32,5)", () => {
    const s = treino("d", "2026-11-05T18:00:00Z", [log("rosca_direta_barra", "Rosca direta", [feita(32.5), feita(32.5)])]);
    expect(mirrorLoads(program, [s])?.days[0]!.exercises[2]!.loadKg).toBe(32.5);
  });

  it("nada muda (mesma carga da ficha): null", () => {
    const s = treino("e", "2026-11-05T18:00:00Z", [log("supino_reto_barra", "Supino reto com barra", [feita(30), feita(30)])]);
    expect(mirrorLoads(program, [s])).toBeNull();
  });

  it("exercício trocado no treino não leva a carga do substituto para o original da ficha", () => {
    const s = treino("f", "2026-11-05T18:00:00Z", [log("supino_inclinado_halter", "Supino inclinado com halteres", [feita(24), feita(24)], { trocadoDe: { exerciseId: "supino_reto_barra", name: "Supino reto com barra" } })]);
    expect(mirrorLoads(program, [s])).toBeNull();
  });
});
