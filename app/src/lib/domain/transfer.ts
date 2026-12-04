// zod/mini (M-B, RM-11b): o mesmo núcleo do zod 4 com a API funcional, que o empacotador corta. As regras são as de
// antes, uma a uma (há teste de equivalência com os links e cópias antigos); o app só usa `.success`, nunca as mensagens.
import * as z from "zod/mini";
import { isIsoDate } from "./delivery";
import { dietForLink } from "./diet-plan";
import type { Food } from "./foods";
import { nomeComTroca } from "./format";
import { limparRecado, RECADO_MAX } from "./recado";
import { cargaParaEspelhar, cargasDoTreino } from "./espelho-carga";
import { completedSets } from "./sets";
import { isAssisted, volumeDaSessao } from "./volume";
import { completudeLinha, duracaoDoTreino, duracaoTexto } from "./session-time";
import type { BodyMetric, ConsentSource, DietPlan, Exercise, Profile, Program, Recado, Session } from "./types";

/**
 * Troca entre o celular do personal e o do aluno sem servidor: tudo viaja dentro de um link.
 *  - "ficha": o personal manda ficha, dieta e o cadastro para o celular do aluno;
 *  - "treinos": o aluno devolve os treinos feitos para o painel do personal.
 * O conteúdo vem de outra pessoa: tudo é validado antes de entrar no aparelho.
 */

export const TRANSFER_VERSION = 1;

/**
 * Link de tipo desconhecido ou de versão mais nova (spec §10.2): pede para atualizar, nunca diz "link cortado". O texto
 * e os tipos são os de questionario-link.ts (`PROBLEMA_TEXTO`, `KINDS_CONHECIDOS`; há teste), copiados para /abrir e o
 * "Colar aqui" não carregarem o esquema do questionário.
 */
export const LINK_VERSAO_NOVA_TEXTO = "Este link é de uma versão mais nova do Shape Real. Atualize a página (puxe para baixo) e abra o link de novo.";
export const KINDS_DO_APP = ["ficha", "treinos", "pedido_anamnese", "anamnese"] as const;
export function ehLinkDeVersaoNova(raw: unknown): boolean {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return false;
  const { kind, v } = raw as { kind?: unknown; v?: unknown };
  return (typeof kind === "string" && !(KINDS_DO_APP as readonly string[]).includes(kind)) || (typeof v === "number" && v > TRANSFER_VERSION);
}
export const MAX_SESSIONS_PER_LINK = 20;

const STUDENT_FIELDS = ["name", "sex", "birthYear", "heightCm", "weightKg", "activity", "goal", "level", "daysPerWeek", "sessionMinutes", "equipment", "limitations"] as const;
type StudentFields = Pick<Profile, (typeof STUDENT_FIELDS)[number]>;

export interface FichaPacket {
  v: number;
  kind: "ficha";
  sentAt: string;
  /** `cref` é opcional (links antigos não têm; apps antigos ignoram o campo). */
  coach: { id: string; name: string; phone?: string; cref?: string };
  /** `ref` é o id do aluno no aparelho do personal: os treinos voltam para ele. */
  student: StudentFields & { ref: string };
  program: Program | null;
  diet: DietPlan | null;
  exercises: Exercise[];
  foods: Food[];
  /**
   * Rodada 4 (decisão 1 do dono): recado do personal para o aluno, até RECADO_MAX caracteres, com a data em que foi
   * escrito. Opcional: links antigos não têm; um app antigo descarta (o esquema dele é `z.object`); malformado ou longo
   * demais, o link abre sem ele. Vem de `Profile.recadoParaAluno` (o registro do aluno no aparelho do personal), para todo
   * envio levar o mesmo recado. Nunca vai para a medição de uso nem para a mensagem do WhatsApp.
   */
  recado?: Recado;
}

/**
 * Versão da ficha e da dieta que o aparelho do aluno tem (U2c, eco por conteúdo): os `updatedAt` do personal que
 * vieram no último link da ficha. Volta com os treinos; o personal compara com a versão atual dele.
 */
export interface FichaEcho {
  programAt?: string;
  dietAt?: string;
}

export interface TreinosPacket {
  v: number;
  kind: "treinos";
  sentAt: string;
  studentRef: string;
  studentName: string;
  coachId: string;
  sessions: Session[];
  metrics: BodyMetric[];
  /** Opcional: links antigos não têm; apps antigos descartam o campo (o esquema ignora chaves desconhecidas). */
  ficha?: FichaEcho;
}

export type Packet = FichaPacket | TreinosPacket;

// ---- validação ----------------------------------------------------------------
const id = z.string().check(z.minLength(1), z.maxLength(80));
const text = (max: number) => z.string().check(z.maxLength(max));
const opt = <T extends z.ZodMiniType>(t: T) => z.nullable(z.optional(t));
/** `z.number()` do zod 4 já recusa Infinity e NaN (o `.finite()` de antes não fazia nada). */
const num = (min: number, max: number) => z.number().check(z.gte(min), z.lte(max));
/**
 * Campo novo e acessório (rodada 3): ausente em links antigos; malformado (versão alterada à mão, bug) vira undefined e
 * o link abre do mesmo jeito. Nunca motivo para recusar o pacote.
 */
const extra = <T extends z.ZodMiniType>(t: T) => z.catch(z.optional(t), undefined);

/**
 * Faixa de repetições invertida (Mín 12 / Máx 8, salva assim por um editor antigo): o link troca na hora em vez de
 * recusar (R3-6). A ordem certa não muda nada.
 */
export function faixaEmOrdem<T extends { repsMin: number; repsMax: number }>(p: T): T {
  return p.repsMin > p.repsMax ? { ...p, repsMin: p.repsMax, repsMax: p.repsMin } : p;
}

const planned = z.pipe(
  z.object({
    uid: id,
    exerciseId: id,
    name: text(120),
    sets: num(1, 20),
    repsMin: num(0, 999),
    repsMax: num(0, 999),
    restSec: num(0, 3600),
    loadKg: opt(num(0, 1000)),
    technique: text(40),
    notes: opt(text(500)),
    unit: opt(z.enum(["reps", "seg", "min"])),
  }),
  z.transform(faixaEmOrdem),
);

const program = z.object({
  id,
  ownerId: text(80),
  createdBy: text(80),
  name: text(120),
  system: text(40),
  goal: text(40),
  level: text(40),
  daysPerWeek: num(1, 7),
  notes: opt(text(2000)),
  durationWeeks: opt(num(1, 52)),
  days: z
    .array(z.object({ key: text(12), title: text(120), focus: z.array(text(40)).check(z.maxLength(20)), exercises: z.array(planned).check(z.maxLength(40)) }))
    .check(z.minLength(1), z.maxLength(10)),
  active: z.boolean(),
  source: text(20),
  createdAt: text(40),
  updatedAt: text(40),
});

const dietItem = z.object({ uid: id, foodId: opt(text(80)), name: text(120), grams: num(0, 5000), kcal: num(0, 20000), proteinG: num(0, 2000), carbsG: num(0, 2000), fatG: num(0, 2000) });
const diet = z.object({
  id,
  ownerId: text(80),
  createdBy: text(80),
  name: text(120),
  targets: z.object({ kcal: num(0, 20000), proteinG: num(0, 2000), carbsG: num(0, 2000), fatG: num(0, 2000) }),
  meals: z.array(z.object({ uid: id, name: text(80), time: opt(text(10)), items: z.array(dietItem).check(z.maxLength(60)) })).check(z.maxLength(15)),
  notes: opt(text(2000)),
  updatedAt: text(40),
});

const exercise = z.looseObject({ id: z.string().check(z.regex(/^custom_[\w-]{1,60}$/)), name: text(120), group: text(40), implement: text(40), pattern: text(40), compound: z.boolean() });
const food = z.looseObject({ id: z.string().check(z.regex(/^custom_[\w-]{1,60}$/)), name: text(120), aliases: z.array(text(120)).check(z.maxLength(20)), kcal: num(0, 2000), p: num(0, 200), c: num(0, 200), f: num(0, 200), category: text(20) });

const setLog = z.object({ reps: opt(num(0, 9999)), loadKg: opt(num(0, 1000)), rpe: opt(num(0, 10)), done: z.boolean() });
const session = z.object({
  id,
  userId: text(80),
  programId: opt(text(80)),
  programName: opt(text(120)),
  dayKey: opt(text(12)),
  dayTitle: opt(text(120)),
  startedAt: text(40),
  finishedAt: opt(text(40)),
  exercises: z
    .array(
      z.object({
        uid: id,
        exerciseId: id,
        name: text(120),
        planned: z.optional(z.any()),
        sets: z.array(setLog).check(z.maxLength(30)),
        notes: opt(text(500)),
        unit: opt(z.enum(["reps", "seg", "min"])),
        // R3-7: "Senti dor". Só `true` vale; o texto do envio mostra "Dor marcada: …" (nada escondido no link).
        pain: extra(z.boolean()),
        // R4-10: exercício da ficha que este substituiu no treino ("Leg press (no lugar de Agachamento)"). Opcional;
        // malformado vira undefined; um app antigo descarta (z.object).
        trocadoDe: extra(z.object({ exerciseId: id, name: text(120) })),
      }),
    )
    .check(z.maxLength(40)),
  note: opt(text(1000)),
  feeling: opt(num(1, 5)),
  volumeKg: num(0, 1_000_000),
  prs: z.array(text(80)).check(z.maxLength(40)),
  // R3-4: minutos ativos, correção da pessoa e séries planejadas.
  activeMin: extra(num(0, 1440)),
  activeEdited: extra(z.boolean()),
  plannedSets: extra(z.int().check(z.gte(1), z.lte(40 * 30))),
});

const metric = z.object({
  id,
  userId: text(80),
  date: z.string().check(z.regex(/^\d{4}-\d{2}-\d{2}$/)),
  weightKg: opt(num(0, 500)),
  bodyFatPct: opt(num(0, 100)),
  waistCm: opt(num(0, 400)),
  hipCm: opt(num(0, 400)),
  chestCm: opt(num(0, 400)),
  armCm: opt(num(0, 200)),
  thighCm: opt(num(0, 200)),
  note: opt(text(500)),
});

const fichaSchema = z.object({
  v: z.literal(TRANSFER_VERSION),
  kind: z.literal("ficha"),
  sentAt: text(40),
  coach: z.object({ id, name: text(120), phone: opt(text(20)), cref: opt(text(30)) }),
  student: z.looseObject({
    ref: id,
    name: z.string().check(z.minLength(1), z.maxLength(120)),
    sex: opt(z.enum(["M", "F"])),
    birthYear: opt(num(1900, 2100)),
    heightCm: opt(num(50, 260)),
    weightKg: opt(num(20, 400)),
    activity: opt(text(20)),
    goal: opt(text(20)),
    level: opt(text(20)),
    daysPerWeek: opt(num(1, 7)),
    sessionMinutes: opt(num(10, 300)),
    equipment: opt(text(20)),
    limitations: opt(text(1000)),
  }),
  program: z.nullable(program),
  diet: z.nullable(diet),
  exercises: z.array(exercise).check(z.maxLength(200)),
  foods: z.array(food).check(z.maxLength(200)),
  // Decisão 1 (rodada 4): acessório. Mais de RECADO_MAX caracteres, vazio ou com outra forma → undefined, e o link abre.
  recado: extra(z.object({ at: text(40), texto: z.string().check(z.minLength(1), z.maxLength(RECADO_MAX)) })),
});

const treinosSchema = z.object({
  v: z.literal(TRANSFER_VERSION),
  kind: z.literal("treinos"),
  sentAt: text(40),
  studentRef: id,
  studentName: text(120),
  coachId: text(80),
  sessions: z.array(session).check(z.maxLength(60)),
  metrics: z.array(metric).check(z.maxLength(60)),
  // Acessório: um bloco malformado é ignorado (vira undefined) e o link abre do mesmo jeito.
  ficha: z.catch(z.optional(z.object({ programAt: z.optional(text(40)), dietAt: z.optional(text(40)) })), undefined),
});

/**
 * Confere o pacote recebido; null quando não é um link do Shape Real (ou veio corrompido). Nos treinos, o `volumeKg` do
 * remetente (cache, talvez de outra convenção) é recalculado aqui pela convenção única (R3-6 B): o painel nunca guarda
 * o número de outro aparelho como verdade.
 */
export function parsePacket(value: unknown): Packet | null {
  const kind = (value as { kind?: unknown } | null)?.kind;
  const res = kind === "ficha" ? fichaSchema.safeParse(value) : kind === "treinos" ? treinosSchema.safeParse(value) : null;
  if (!res?.success) return null;
  const strip = <T>(v: T): T => JSON.parse(JSON.stringify(v, (_k, x) => (x === null ? undefined : x)));
  const packet = strip(res.data) as unknown as Packet;
  if (packet.kind === "treinos") for (const s of packet.sessions) s.volumeKg = volumeDaSessao(s);
  if (packet.kind === "ficha") {
    const recado = recadoValido(packet.recado);
    if (recado) packet.recado = recado;
    else delete packet.recado;
  }
  return packet;
}

/**
 * Recado que pode ir no link ou entrar no aparelho (decisão 1): texto limpo (`limparRecado`: sem espaços sobrando; vazio
 * não vale) de até RECADO_MAX caracteres e data legível. Qualquer outra coisa → null (o link abre sem recado).
 */
export function recadoValido(r: unknown): Recado | null {
  if (!r || typeof r !== "object") return null;
  const { at, texto } = r as { at?: unknown; texto?: unknown };
  if (!isIsoDate(at) || typeof texto !== "string") return null;
  const limpo = limparRecado(texto);
  return limpo && limpo.length <= RECADO_MAX ? { at, texto: limpo } : null;
}

// ---- montagem -----------------------------------------------------------------
function pickStudent(p: Partial<Profile>): StudentFields {
  const out: Record<string, unknown> = {};
  for (const k of STUDENT_FIELDS) if (p[k] !== undefined && p[k] !== null && p[k] !== "") out[k] = p[k];
  return out as StudentFields;
}

/**
 * Só os campos de cadastro que o link pode trazer. O esquema aceita campos extras (versões novas do app),
 * mas nada de fora desta lista entra no perfil do aluno: nem consentimento, nem papel, nem vínculo.
 */
export function studentFieldsOf(student: FichaPacket["student"]): StudentFields {
  return pickStudent(student as Partial<Profile>);
}

/**
 * O que vai no link da ficha: a ficha ativa e a dieta salva com itens, orientações ou metas (U3c: uma dieta só com
 * metas e orientações também vai; no aluno, abre em `leitura_metas`). É também o que o registro de envio compara
 * (U2b: as versões gravadas no toque são os `updatedAt` destes dois). Um lugar só, para o link e o registro nunca
 * discordarem sobre o que "a dieta" é.
 */
export function fichaLinkItems(programs: readonly Program[], diet: DietPlan | null): { program: Program | null; diet: DietPlan | null } {
  return { program: programs.find((p) => p.active) ?? null, diet: dietForLink(diet) };
}

/** Pacote que o personal manda ao aluno: ficha ativa, dieta e os exercícios/alimentos próprios usados nelas. */
function semSugerido(p: Program): Program {
  if (!("sugerido" in p)) return p;
  const { sugerido: _sugerido, ...resto } = p;
  return resto;
}

/**
 * Decisão 2 (rodada 4): a marca "Exemplo calculado pelo app" (`exemploDoApp`) é de quem gerou o cardápio, neste aparelho;
 * não viaja no link (o esquema do aluno também a descartaria, mas o link nem a leva).
 */
function semMarcaDeExemplo(d: DietPlan): DietPlan {
  if (!("exemploDoApp" in d)) return d;
  const { exemploDoApp: _exemplo, ...resto } = d;
  return resto;
}

/**
 * `recado` (decisão 1): o que está guardado no registro do aluno neste aparelho (`student.recadoParaAluno`); quem
 * chama pode passar outro (null = sem recado). Inválido não vai.
 */
export function buildFichaPacket(input: {
  coach: Profile;
  student: Profile;
  program: Program | null;
  diet: DietPlan | null;
  customExercises: Exercise[];
  customFoods: Food[];
  recado?: Recado | null;
  now?: Date;
}): FichaPacket {
  const usedEx = new Set(input.program?.days.flatMap((d) => d.exercises.map((e) => e.exerciseId)) ?? []);
  const usedFood = new Set(input.diet?.meals.flatMap((m) => m.items.map((i) => i.foodId).filter(Boolean)) ?? []);
  const recado = recadoValido(input.recado === undefined ? input.student.recadoParaAluno : input.recado);
  return {
    v: TRANSFER_VERSION,
    kind: "ficha",
    sentAt: (input.now ?? new Date()).toISOString(),
    coach: { id: input.coach.id, name: input.coach.name, ...(input.coach.phone ? { phone: input.coach.phone } : {}), ...(input.coach.cref?.trim() ? { cref: input.coach.cref.trim() } : {}) },
    student: { ref: input.student.id, ...pickStudent(input.student) },
    // `sugerido` (o que o gerador pré-preencheu, para o padrão aprendido da Entrega 2) fica no aparelho do personal.
    program: input.program ? semSugerido(input.program) : null,
    diet: input.diet ? semMarcaDeExemplo(input.diet) : null,
    exercises: input.customExercises.filter((e) => usedEx.has(e.id)),
    foods: input.customFoods.filter((f) => usedFood.has(f.id)),
    ...(recado ? { recado } : {}),
  };
}

/** Só as versões informadas; null quando nenhuma veio (o campo não vai no link). */
function cleanEcho(e: FichaEcho | null | undefined): FichaEcho | null {
  if (!e) return null;
  const out: FichaEcho = {};
  if (typeof e.programAt === "string" && e.programAt) out.programAt = e.programAt;
  if (typeof e.dietAt === "string" && e.dietAt) out.dietAt = e.dietAt;
  return out.programAt || out.dietAt ? out : null;
}

/**
 * Eco que este aparelho manda com os treinos (U2c): só o que continua igual ao que chegou do personal. A ficha entra
 * quando a ativa é dele (`createdBy`) e não foi ajustada aqui (`adjustedAt`, U5a); a dieta, nas mesmas condições
 * (U3b). O eco prova a versão recebida, não o conteúdo em uso: sem este filtro, o personal leria "está com a ficha
 * atual" enquanto o celular do aluno diz "ajustado por você". O que fica de fora não confirma nada lá.
 */
export function echoFor(
  recebido: FichaEcho | null | undefined,
  coachId: string,
  activeProgram: Pick<Program, "createdBy" | "adjustedAt"> | null | undefined,
  diet: Pick<DietPlan, "createdBy" | "adjustedAt"> | null | undefined,
): FichaEcho | null {
  const unchanged = (item: { createdBy: string; adjustedAt?: string } | null | undefined) => Boolean(item && item.createdBy === coachId && !item.adjustedAt);
  return cleanEcho({
    ...(recebido?.programAt && unchanged(activeProgram) ? { programAt: recebido.programAt } : {}),
    ...(recebido?.dietAt && unchanged(diet) ? { dietAt: recebido.dietAt } : {}),
  });
}

/**
 * Pacote que o aluno devolve: treinos (os mais recentes primeiro, até o limite) e medidas. `ficha` (U2c) = a versão
 * da ficha e da dieta que este aparelho recebeu (`remoteCoach.recebido`); só entra no pacote quando informada.
 */
export function buildTreinosPacket(input: { student: Profile; coachId: string; studentRef: string; sessions: Session[]; metrics?: BodyMetric[]; ficha?: FichaEcho | null; now?: Date }): TreinosPacket {
  const sessions = [...input.sessions].sort((a, b) => b.startedAt.localeCompare(a.startedAt)).slice(0, MAX_SESSIONS_PER_LINK);
  const ficha = cleanEcho(input.ficha);
  return {
    v: TRANSFER_VERSION,
    kind: "treinos",
    sentAt: (input.now ?? new Date()).toISOString(),
    studentRef: input.studentRef,
    studentName: input.student.name,
    coachId: input.coachId,
    sessions,
    metrics: input.metrics ?? [],
    ...(ficha ? { ficha } : {}),
  };
}

/**
 * Versão da ficha e da dieta que este aparelho passa a ter (U2c), lida do PACOTE (o `updatedAt` do personal), antes
 * de a ficha ser gravada aqui com o horário local. Item que não veio no link mantém a versão anterior quando o
 * personal é o mesmo (a ficha ou a dieta de antes continua no aparelho); outro personal recomeça do zero.
 * Data ilegível não vira versão. null = nenhuma versão conhecida.
 */
export function receivedVersions(packet: Pick<FichaPacket, "coach" | "program" | "diet">, previous: Profile["remoteCoach"] | undefined): FichaEcho | null {
  const prev = previous?.id === packet.coach.id ? previous.recebido : undefined;
  const pick = (item: { updatedAt: string } | null, old: string | undefined) => (item ? (isIsoDate(item.updatedAt) ? item.updatedAt : undefined) : old);
  const programAt = pick(packet.program, prev?.programAt);
  const dietAt = pick(packet.diet, prev?.dietAt);
  if (!programAt && !dietAt) return null;
  return { ...(programAt ? { programAt } : {}), ...(dietAt ? { dietAt } : {}) };
}

// ---- recebimento: carga atual e medidas ------------------------------------------
/**
 * Carga de trabalho de cada exercício num treino, pela mesma regra do fim do treino em /sessao (R4-07 b,
 * `cargaDeTrabalho` de sets.ts): a maior das séries feitas sem as que parecem digitadas errado (40/400/40 → 40); na
 * máquina assistida, a menor ajuda. O mesmo exercício duas vezes no treino: a maior carga (assistida: a menor ajuda).
 * Exercício sem carga (só repetições ou tempo) fica de fora.
 */
export function topLoads(session: Session): Map<string, number> {
  return cargasDoTreino(session.exercises, isAssisted);
}

/**
 * A ficha passa a mostrar a carga atual de cada exercício, como acontece no celular de quem treinou.
 * Só contam treinos desta ficha começados depois da última alteração dela (`updatedAt`): uma redução que o
 * personal fez depois do treino não é desfeita. Treinos em ordem: vale o mais recente, como no aparelho do aluno.
 * Devolve null quando nada muda. Não mexe em `updatedAt` (copiar a carga não é uma edição da ficha).
 * R4-07 b: carga acima do dobro da ficha (com mais de 20 kg na ficha) não é copiada (`cargaParaEspelhar`): é mais
 * provável erro de digitação que progressão, e a ficha do personal não deve mudar sozinha por isso.
 * Correção da revisão da rodada 4: os treinos são aplicados UM A UM, na ordem, como o celular do aluno faz no fim de
 * cada treino (`programWithFinishedLoads`), com a mesma confirmação do salto pelo treino anterior. Antes, só a carga do
 * último treino do lote era comparada com a ficha de antes do lote (25 → 40 → 55 ficava em 25 aqui e 55 no aluno, e
 * o reenvio da ficha fazia o aluno voltar a 25). `historico`: os outros treinos conhecidos desse aluno (de antes da
 * alteração da ficha, de outra ficha), que só servem para achar a carga do treino anterior de cada exercício.
 */
export function mirrorLoads(program: Program, sessions: readonly Session[], historico: readonly Session[] = []): Program | null {
  const since = Date.parse(program.updatedAt);
  if (!Number.isFinite(since)) return null;
  const relevantes = new Set(sessions.filter((s) => s.programId === program.id && Date.parse(s.startedAt) > since).map((s) => s.id));
  if (!relevantes.size) return null;
  // Todos os treinos conhecidos, sem repetir id (o que chegou agora vale), na ordem em que foram feitos.
  const porId = new Map<string, Session>();
  for (const s of [...historico, ...sessions]) porId.set(s.id, s);
  const todos = [...porId.values()].filter((s) => Number.isFinite(Date.parse(s.startedAt))).sort((a, b) => Date.parse(a.startedAt) - Date.parse(b.startedAt));
  // Para cada exercício, a carga de cada treino relevante e a do treino anterior a ele (qualquer ficha).
  const passos = new Map<string, Array<{ kg: number; anterior: number | undefined }>>();
  const ultima = new Map<string, number>();
  for (const s of todos) {
    for (const [id, kg] of topLoads(s)) {
      if (relevantes.has(s.id)) passos.set(id, [...(passos.get(id) ?? []), { kg, anterior: ultima.get(id) }]);
      ultima.set(id, kg);
    }
  }
  let changed = false;
  const days = program.days.map((d) => ({
    ...d,
    exercises: d.exercises.map((p) => {
      const lista = passos.get(p.exerciseId);
      if (!lista) return p;
      let atual = p.loadKg;
      for (const { kg, anterior } of lista) atual = cargaParaEspelhar(atual ?? 0, kg, anterior) ?? atual;
      if (atual === p.loadKg) return p;
      changed = true;
      return { ...p, loadKg: atual };
    }),
  }));
  return changed ? { ...program, days } : null;
}

const METRIC_FIELDS = ["weightKg", "bodyFatPct", "waistCm", "hipCm", "chestCm", "armCm", "thighCm", "note"] as const;
const filled = (v: unknown) => v !== undefined && v !== null && v !== "";

/**
 * Medida que chega do aluno numa data em que o personal já tem registro.
 *  - registro do personal (outro id): nada do personal é apagado nem trocado; o aluno só preenche campos vazios;
 *  - o mesmo registro do aluno chegando de novo (mesmo id): os valores novos do aluno valem, mas um campo
 *    que não veio nunca apaga o que já estava.
 * Mantém id e dono do registro existente.
 */
export function mergeMetric(existing: BodyMetric | null | undefined, incoming: BodyMetric): BodyMetric {
  if (!existing) return incoming;
  const sameRecord = existing.id === incoming.id;
  const out: BodyMetric = { ...existing };
  const target = out as unknown as Record<string, unknown>;
  const from = incoming as unknown as Record<string, unknown>;
  for (const k of METRIC_FIELDS) {
    if (!filled(from[k])) continue;
    if (sameRecord || !filled(target[k])) target[k] = from[k];
  }
  return out;
}

// ---- autorização de dados de saúde (LGPD) ----------------------------------------
type ConsentFields = Pick<Profile, "consentHealthAt" | "consentSource">;

/**
 * Limitação, peso, altura ou respostas de saúde do questionário (as que não foram omitidas): dados de saúde que só
 * são guardados com a autorização registrada.
 */
export function hasHealthData(p: Partial<Pick<Profile, "limitations" | "weightKg" | "heightCm" | "anamnese">>): boolean {
  return (
    Boolean(p.limitations?.trim()) ||
    (typeof p.weightKg === "number" && p.weightKg > 0) ||
    (typeof p.heightCm === "number" && p.heightCm > 0) ||
    Boolean(p.anamnese && !p.anamnese.healthOmitted)
  );
}

type ConsentOwner = Partial<ConsentFields & Pick<Profile, "managedBy" | "remoteCoach">>;

/**
 * A autorização de dados de saúde vale? Versões anteriores carimbavam `consentHealthAt` sozinhas em todo aluno
 * cadastrado pelo personal (managedBy) e em toda ficha recebida por link (remoteCoach), sem ninguém marcar nada.
 * Nesses perfis, a data sem origem (`consentSource`) não conta: o personal ou o aluno confirma de novo. No perfil próprio
 * (solo ou aluno da nuvem), a data sem origem continua valendo: ela só era gravada pelo checkbox do onboarding ou de Conta.
 */
export function consentConfirmed(p: ConsentOwner | null | undefined): boolean {
  if (!p?.consentHealthAt) return false;
  if (p.consentSource) return true;
  return !p.managedBy && !p.remoteCoach;
}

/**
 * O que o checkbox de autorização grava. Marcado: mantém a autorização que já valia (data e origem originais)
 * ou registra uma nova, com a data de agora e quem marcou. Desmarcado: retira a autorização.
 */
export function consentFromCheckbox(prev: ConsentOwner | null | undefined, checked: boolean, source: ConsentSource, now: string): ConsentFields {
  if (!checked) return { consentHealthAt: undefined, consentSource: undefined };
  if (prev?.consentHealthAt && consentConfirmed(prev)) return { consentHealthAt: prev.consentHealthAt, consentSource: prev.consentSource };
  return { consentHealthAt: now, consentSource: source };
}

/** Propriedade "consent" dos eventos de cadastro de aluno: só a situação, nunca o dado de saúde. */
export function consentMetric(draft: Partial<Pick<Profile, "limitations" | "weightKg" | "heightCm">>, consented: boolean): "sim" | "nao" | "sem_dados_saude" {
  if (consented) return "sim";
  return hasHealthData(draft) ? "nao" : "sem_dados_saude";
}

// ---- texto para o WhatsApp -------------------------------------------------------
const kg = (v: number) => v.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
const br = (iso: string) => new Date(iso).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" });
const FEELING = ["", "Péssimo", "Ruim", "Ok", "Bom", "Ótimo"];

/** O "1 de 24 séries (parcial)" mora em session-time.ts (a tela importa de lá, sem o zod deste arquivo). */
export { completudeLinha };

/**
 * Uma linha por exercício: "Supino reto com barra: 40×10 · 40×10 · 42,5×8". No título, os minutos pela regra única
 * (`duracaoDoTreino`: ativos, ajustados ou a duração registrada até 180 min) e o "{feitas} de {planejadas} séries".
 * Exercício trocado no treino (R4-10): "Leg press 45° (no lugar de Agachamento livre): …" (`nomeComTroca`).
 */
export function sessionToText(s: Session): string {
  const head = [s.dayKey ? `Treino ${s.dayKey}${s.dayTitle ? ` — ${s.dayTitle}` : ""}` : "Treino livre", br(s.startedAt), duracaoTexto(duracaoDoTreino(s)), completudeLinha(s)].filter(Boolean).join(" · ");
  const out = [`*${head}*`];
  for (const e of s.exercises) {
    const sets = completedSets(e);
    if (!sets.length) continue;
    const unit = e.unit === "seg" ? " s" : e.unit === "min" ? " min" : "";
    const parts = sets.map((x) => (x.loadKg ? `${kg(x.loadKg)}×${x.reps}` : `${x.reps}${unit}`));
    out.push(`• ${nomeComTroca(e)}: ${parts.join(" · ")}${unit && sets.some((x) => x.loadKg) ? unit : ""}`);
  }
  if (s.prs.length) {
    const names = s.prs.map((id) => s.exercises.find((e) => e.exerciseId === id)?.name ?? id);
    out.push(`Recorde: ${names.join(", ")}`);
  }
  if (s.feeling) out.push(`Como foi: ${FEELING[s.feeling]}`);
  if (s.note?.trim()) out.push(`Anotação: ${s.note.trim()}`);
  return out.join("\n");
}

/** Mensagem com os treinos e o link que leva tudo para o painel do personal. */
/**
 * Mensagem do envio da ficha e da dieta por link (spec da anamnese §8.6): o link leva o conteúdo; o texto da ficha não
 * vai na mensagem. `coachSignature` = assinatura única do personal ("Nome · CREF …"); vazia vira "seu personal".
 */
export function fichaLinkMessage(i: { studentFirstName: string; coachSignature?: string; hasProgram: boolean; hasDiet: boolean; link: string }): string {
  const what = i.hasProgram && i.hasDiet ? "sua ficha e sua dieta" : i.hasProgram ? "sua ficha" : "sua dieta";
  const verbo = i.hasProgram && i.hasDiet ? "estão" : "está";
  const para = i.hasProgram ? "treinar, registrar as cargas e me mandar cada treino" : "guardar e consultar quando quiser";
  return `Oi, ${i.studentFirstName}! ${what[0]!.toUpperCase()}${what.slice(1)} ${verbo} no Shape Real. Abra este link no seu celular para ${para} (não precisa cadastro):\n${i.link}\n\n— ${i.coachSignature?.trim() || "seu personal"}`;
}

/**
 * "Dor marcada: Supino reto com barra (20/11)", uma linha por exercício com "Senti dor", na ordem dos treinos (R3-7).
 * A dor só vai no pacote porque a mensagem visível diz isto: nada escondido no link.
 */
export function painLines(sessions: readonly Session[]): string[] {
  const out: string[] = [];
  for (const s of [...sessions].sort((a, b) => a.startedAt.localeCompare(b.startedAt))) for (const e of s.exercises) if (e.pain === true) out.push(`Dor marcada: ${e.name} (${br(s.startedAt)})`);
  return out;
}

export function treinosMessage(sessions: Session[], link: string, coachFirstName?: string): string {
  const ordered = [...sessions].sort((a, b) => a.startedAt.localeCompare(b.startedAt));
  const intro = ordered.length === 1 ? `${coachFirstName ? `${coachFirstName}, ` : ""}treino feito:` : `${coachFirstName ? `${coachFirstName}, ` : ""}${ordered.length} treinos feitos:`;
  // Texto curto para até 3 treinos; acima disso, só o resumo (o detalhe vai pelo link).
  const body = ordered.length <= 3 ? ordered.map(sessionToText).join("\n\n") : ordered.map((s) => `• ${s.dayKey ? `Treino ${s.dayKey}` : "Treino livre"} · ${br(s.startedAt)}`).join("\n");
  // A dor aparece nos dois formatos (também no resumo de mais de 3 treinos).
  const pain = painLines(ordered);
  return `${intro}\n\n${body}${pain.length ? `\n\n${pain.join("\n")}` : ""}\n\nPara registrar no seu painel do Shape Real, abra: ${link}`;
}
