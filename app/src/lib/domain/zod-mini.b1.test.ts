import { describe, expect, it } from "vitest";
import { alunoBase, anamneseBase, personalBase } from "./anamnese-fixtures";
import { buildPedido, buildRespostas, parsePedido, parseRespostas, readAnamnese } from "./questionario-link";
import { buildFichaPacket, buildTreinosPacket, parsePacket, TRANSFER_VERSION, type FichaPacket, type TreinosPacket } from "./transfer";
import type { Anamnese } from "./anamnese-types";
import type { Profile, Program, Session } from "./types";

/**
 * M-B (RM-11b): transfer.ts e questionario-link.ts com zod/mini. As formas que mudam de nome no mini, cada uma com o
 * comportamento de antes: `looseObject` (era `.passthrough()`), `z.object` que descarta chave desconhecida, `z.catch` dos
 * campos acessórios (era `.optional().catch(undefined)`), `z.pipe` + `z.transform` (era `.transform`), `z.superRefine` no
 * `.check` e `z.int`. A equivalência com o zod clássico, em ~85 mil variações, foi medida fora do app (relatório da B1).
 */

const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v));
const coach: Profile = { id: "c1", name: "Rafael Fictício", role: "coach", plan: "coach", onboarded: true, createdAt: "2026-01-01T00:00:00Z" };
const aluna: Profile = { id: "s1", name: "Marina Fictícia", role: "athlete", plan: "free", onboarded: true, createdAt: "2026-01-02T00:00:00Z", sex: "F", weightKg: 62 };
const program: Program = {
  id: "p1",
  ownerId: "s1",
  createdBy: "c1",
  name: "ABC",
  system: "abc",
  goal: "hipertrofia",
  level: "intermediario",
  daysPerWeek: 3,
  days: [{ key: "A", title: "Peito", focus: ["peito"], exercises: [{ uid: "u1", exerciseId: "custom_supino", name: "Supino", sets: 3, repsMin: 12, repsMax: 8, restSec: 90, technique: "normal" }] }],
  active: true,
  source: "personal",
  createdAt: "2026-11-01T10:00:00Z",
  updatedAt: "2026-11-01T10:00:00Z",
};
const ficha = (): FichaPacket =>
  clone(buildFichaPacket({ coach, student: aluna, program, diet: null, customExercises: [{ id: "custom_supino", name: "Supino da casa", group: "peito", implement: "maquina", pattern: "empurrar_h", compound: true }], customFoods: [] }));
const sessao: Session = {
  id: "t1",
  userId: "s1",
  startedAt: "2026-11-20T10:00:00.000Z",
  finishedAt: "2026-11-20T10:50:00.000Z",
  exercises: [{ uid: "e1", exerciseId: "supino_reto_barra", name: "Supino", sets: [{ loadKg: 40, reps: 10, done: true }] }],
  volumeKg: 400,
  prs: [],
};
const treinos = (): TreinosPacket => clone(buildTreinosPacket({ student: aluna, coachId: "c1", studentRef: "s1", sessions: [sessao] }));

describe("transfer.ts com zod/mini", () => {
  it("looseObject: chave desconhecida fica no aluno e nos exercícios próprios (versões novas do app); z.object a descarta no resto", () => {
    const p = ficha() as unknown as Record<string, any>;
    p.student.campoNovo = "x";
    p.exercises[0].unit = "seg";
    p.exercises[0].campoNovo = 1;
    p.coach.campoNovo = "y";
    p.program.days[0].campoNovo = 2;
    p.campoNovo = 3;
    const v = parsePacket(p) as FichaPacket & Record<string, any>;
    expect(v.student).toMatchObject({ campoNovo: "x" });
    expect(v.exercises[0]).toMatchObject({ unit: "seg", campoNovo: 1 });
    expect(v.coach).not.toHaveProperty("campoNovo");
    expect(v.program!.days[0]).not.toHaveProperty("campoNovo");
    expect(v).not.toHaveProperty("campoNovo");
  });

  it("z.pipe + z.transform: a faixa 12–8 abre como 8–12", () => {
    const v = parsePacket(ficha()) as FichaPacket;
    expect(v.program!.days[0]!.exercises[0]).toMatchObject({ repsMin: 8, repsMax: 12 });
  });

  it("z.catch: campo acessório malformado some e o link abre; z.int recusa 1,5 em séries planejadas (vira ausente)", () => {
    const t = treinos() as unknown as Record<string, any>;
    t.sessions[0].plannedSets = 1.5;
    t.sessions[0].activeMin = "40";
    t.sessions[0].exercises[0].pain = "sim";
    t.ficha = { programAt: 5 };
    const v = parsePacket(t) as TreinosPacket;
    expect(v).not.toBeNull();
    expect(v.sessions[0]).not.toHaveProperty("plannedSets");
    expect(v.sessions[0]).not.toHaveProperty("activeMin");
    expect(v.sessions[0]!.exercises[0]).not.toHaveProperty("pain");
    expect(v).not.toHaveProperty("ficha");
    t.sessions[0].plannedSets = 12;
    expect((parsePacket(t) as TreinosPacket).sessions[0]!.plannedSets).toBe(12);
  });

  it("campo obrigatório fora da faixa ou do tipo ainda recusa o pacote; versão 1 continua", () => {
    expect(TRANSFER_VERSION).toBe(1);
    const fora = ficha() as unknown as Record<string, any>;
    fora.program.days[0].exercises[0].sets = 21;
    expect(parsePacket(fora)).toBeNull();
    const tipo = treinos() as unknown as Record<string, any>;
    tipo.sessions[0].volumeKg = "400";
    expect(parsePacket(tipo)).toBeNull();
    expect(parsePacket({ ...ficha(), v: 2 })).toBeNull();
    const vazio = ficha() as unknown as Record<string, any>;
    vazio.student.name = "";
    expect(parsePacket(vazio)).toBeNull();
  });
});

describe("questionario-link.ts com zod/mini", () => {
  const pedido = () => clone(buildPedido({ coach: personalBase(), student: alunoBase(), modulos: [], id: "pedido-1", agora: "2026-11-23T10:00:00-03:00" }));

  it("pedido: abre, descarta chave desconhecida, recusa nome vazio e catálogo fora da faixa", () => {
    const p = pedido() as unknown as Record<string, any>;
    p.campoNovo = 1;
    expect(parsePedido(p)).not.toHaveProperty("campoNovo");
    expect(parsePedido({ ...pedido(), student: { ref: "s1", name: "" } })).toBeNull();
    expect(parsePedido({ ...pedido(), catalogV: 0 })).toBeNull();
  });

  it("z.superRefine no .check: saúde sem autorização recusa o pacote de respostas", () => {
    const ok = clone(buildRespostas({ pedido: pedido(), anamnese: anamneseBase({}, { id: "pedido-1" }), agora: "2026-11-23T10:00:00-03:00" })) as unknown as Record<string, any>;
    expect(parseRespostas(ok)).not.toBeNull();
    delete ok.anamnese.consent;
    expect(parseRespostas(ok)).toBeNull();
  });

  it("perfil (tolerante): z.pipe + z.transform filtram alertas e chaves desconhecidos, sem recusar a leitura", () => {
    const an = {
      ...anamneseBase(),
      overrides: [{ at: "2026-11-24T10:00:00-03:00", alertas: ["A-PEITO", "A-NAO-EXISTE"] }],
      conversei: { at: "2026-11-24T10:00:00-03:00", alertas: ["A-70", "A-INVENTADO"] },
      herdado: { de: "an-0", answeredAt: "2026-10-01T10:00:00-03:00", chaves: ["peso", "chaveInventada"] },
    } as unknown as Anamnese;
    const lida = readAnamnese({ ...aluna, anamnese: clone(an) } as Profile);
    expect(typeof lida).toBe("object");
    const a = lida as Anamnese;
    expect(a.overrides?.[0]?.alertas).toEqual(["A-PEITO"]);
    expect(a.conversei?.alertas).toEqual(["A-70"]);
    expect(a.herdado?.chaves).toEqual(["peso"]);
  });

  it("perfil: PAR-Q pela metade (z.nullish) abre; ano com casa decimal (z.int) não", () => {
    const meio = { ...anamneseBase(), a: { ...anamneseBase().a, parq: [0, null, 1, null, 0, 0, null] } } as unknown as Anamnese;
    expect(typeof readAnamnese({ ...aluna, anamnese: clone(meio) } as Profile)).toBe("object");
    const ano = { ...anamneseBase(), a: { ...anamneseBase().a, ano: 1990.5 } } as unknown as Anamnese;
    expect(readAnamnese({ ...aluna, anamnese: clone(ano) } as Profile)).toBe("invalida");
  });
});
