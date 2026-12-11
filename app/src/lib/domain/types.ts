/**
 * Tipos de domínio do Shape Real. Puros (sem React, sem Supabase): o mesmo
 * modelo serve o modo local, o Supabase e as rotas de IA.
 */
import type { Anamnese, AnamnesePedido, Liberacao, StepId, WorkStyle } from "./anamnese-types";

export type Role = "athlete" | "coach";
export type Goal = "hipertrofia" | "forca" | "emagrecimento" | "condicionamento" | "saude";
export type Level = "iniciante" | "intermediario" | "avancado";
export type Equipment = "academia" | "home" | "peso_corporal";
export type Sex = "M" | "F";
export type ActivityLevel = "sedentario" | "leve" | "moderado" | "alto" | "atleta";
export type PlanId = "free" | "pro" | "coach";

export type Unit = "reps" | "seg" | "min";

/**
 * Quem registrou a autorização de dados de saúde (LGPD):
 *  - "personal": o personal marcou "O aluno autorizou registrar estes dados de saúde" no cadastro;
 *  - "aluno_link": o aluno tocou em "Salvar no meu celular" ao abrir a ficha enviada pelo personal;
 *  - "aluno": a própria pessoa marcou a autorização (Dieta ou Conta);
 *  - "aluno_questionario": o aluno marcou a autorização do questionário inicial pelo link (texto `CONSENT_TEXT_ID`).
 *    No preenchimento junto, a origem é "personal".
 */
export type ConsentSource = "personal" | "aluno_link" | "aluno" | "aluno_questionario";

export type SystemId =
  | "livre"
  | "fullbody"
  | "ab"
  | "abc"
  | "abcd"
  | "abcde"
  | "upper_lower"
  | "ppl"
  | "ppl6"
  | "forca_5x5"
  | "abc_inferiores"
  | "abcd_inferiores";

export type MuscleGroup =
  | "peito"
  | "costas"
  | "ombros"
  | "biceps"
  | "triceps"
  | "quadriceps"
  | "posteriores"
  | "gluteos"
  | "panturrilhas"
  | "abdomen"
  | "antebraco"
  | "adutores"
  | "lombar"
  | "cardio";

export type Technique =
  | "normal"
  | "drop_set"
  | "bi_set"
  | "tri_set"
  | "super_serie"
  | "rest_pause"
  | "piramide"
  | "piramide_dec"
  | "cluster"
  | "falha"
  | "parciais"
  | "negativa"
  | "isometria";

export type Implement =
  | "barra"
  | "halter"
  | "maquina"
  | "cabo"
  | "peso_corporal"
  | "kettlebell"
  | "elastico"
  | "smith"
  | "caneleira"
  | "acessorio";

export type Pattern =
  | "empurrar_h"
  | "empurrar_v"
  | "puxar_h"
  | "puxar_v"
  | "agachar"
  | "quadril"
  | "isolado"
  | "core"
  | "cardio"
  | "mobilidade";

export interface Exercise {
  id: string;
  name: string;
  group: MuscleGroup;
  secondary?: MuscleGroup[];
  implement: Implement;
  pattern: Pattern;
  compound: boolean;
  /** Pode ser feito em casa com halteres/elástico/peso corporal. */
  home?: boolean;
  /** Dica de execução curta, exibida na sessão. */
  cue?: string;
  /** Exercício "principal" de força (agachamento, supino, terra, desenvolvimento, remada). */
  main?: boolean;
  /** Como a série é contada: repetições (padrão), segundos (isometria) ou minutos (cardio). */
  unit?: Unit;
  /** Criado pelo usuário (não faz parte da biblioteca padrão). */
  custom?: boolean;
  /** Nível mínimo para o motor escolher este exercício sozinho (o personal pode prescrever sempre). */
  minLevel?: "intermediario" | "avancado";
  /** Prioridade de escolha pelo motor: 2 = básico de quase toda ficha, 1 = muito comum. */
  pri?: 1 | 2;
  /** Executado um lado por vez (as repetições são por lado). */
  unilateral?: boolean;
}

export interface Profile {
  id: string;
  name: string;
  role: Role;
  email?: string;
  sex?: Sex;
  birthYear?: number;
  heightCm?: number;
  weightKg?: number;
  activity?: ActivityLevel;
  goal?: Goal;
  level?: Level;
  daysPerWeek?: number;
  sessionMinutes?: number;
  equipment?: Equipment;
  preferredSystem?: SystemId;
  limitations?: string;
  /** WhatsApp do aluno (só dígitos, com DDD) — usado pelo personal para enviar ficha e dieta. */
  phone?: string;
  /** Aluno cadastrado pelo próprio personal (sem conta): id do personal responsável. */
  managedBy?: string;
  /** Anotações do personal sobre o aluno (anamnese, rotina, observações). */
  coachNotes?: string;
  /** Perfil de exemplo criado pelo modo teste (pode ser removido pelo personal). */
  sample?: boolean;
  /**
   * Aluno que recebeu a ficha por link, no próprio celular: quem é o personal e qual é o id deste
   * aluno no aparelho dele (os treinos voltam para esse cadastro).
   * `recebido`: o `updatedAt` (no relógio do personal) da ficha e da dieta que chegaram pelo último link desse
   * personal, gravado antes de o app sobrescrever o `updatedAt` local. Volta ao personal com os treinos, para ele
   * saber qual versão o aluno tem (eco por conteúdo, nunca pelo horário do envio). Recomeça se o personal mudar.
   */
  remoteCoach?: { id: string; name: string; phone?: string; cref?: string; studentRef: string; recebido?: { programAt?: string; dietAt?: string }; recado?: Recado };
  /**
   * Rodada 4 (decisão 1 do dono), só no aparelho do personal, no registro do aluno: o recado que vai em TODO envio da
   * ficha para este aluno (diálogo, barra do editor, Dieta), até que o personal o tire. No aparelho do aluno o recado
   * que chegou fica em `remoteCoach.recado` (um link sem recado o tira). Texto digitado: nunca vai para a medição de uso.
   * Entra na cópia de segurança e sai com "Remover aluno" (está no perfil).
   */
  recadoParaAluno?: Recado;
  /** CREF do personal, como ele informou (ex.: "012345-G/SP"). Opcional e não conferido pelo app. */
  cref?: string;
  /** Plano que vale agora (inclui o período de teste e o personal pagante). */
  plan: PlanId;
  /** Plano contratado de fato; só existe em contas na nuvem. */
  paidPlan?: PlanId;
  /** Fim do período de teste com tudo liberado (contas na nuvem). */
  trialUntil?: string;
  onboarded: boolean;
  createdAt: string;
  /**
   * LGPD: dados de saúde são sensíveis — consentimento explícito e datado. Só é gravado por uma ação de
   * alguém (checkbox ou o toque em "Salvar no meu celular"), nunca sozinho.
   */
  consentHealthAt?: string;
  /** Quem registrou `consentHealthAt`. Perfis antigos podem ter a data sem a origem. */
  consentSource?: ConsentSource;
  // ---- Questionário inicial (anamnese). Leitura das respostas só por `readAnamnese` (questionario-link.ts). ----
  /** Jeito de trabalhar (só no perfil do personal). */
  workStyle?: WorkStyle;
  /** Respostas atuais do questionário (aluno no aparelho do personal). */
  anamnese?: Anamnese;
  /** Rodada anterior (vai para cá quando chega uma nova). */
  anamnesePrev?: Anamnese;
  /** Pedido pendente pelo WhatsApp ("Questionário pedido em DD/MM"). */
  anamnesePedido?: AnamnesePedido;
  /** Liberações registradas pelo personal (médico, obstetra, fisioterapeuta). */
  liberacoes?: Liberacao[];
  /** Foco escolhido pelo aluno (até 3 grupos), passado ao gerador. */
  emphasis?: MuscleGroup[];
  /** Passos informativos marcados como feitos: id → ISO. */
  passosFeitos?: Partial<Record<StepId, string>>;
  /** Termos que o app acrescentou a `limitations` a partir do questionário (nunca os do personal). */
  limitacoesDoQuestionario?: string[];
  /**
   * Última revogação da autorização de saúde (`revogarSaude`) e último "Apagar respostas" (`apagarRespostas`), só a
   * data. Restaurar uma cópia de segurança de antes disso não traz de volta a autorização, as liberações, as medidas
   * nem as respostas (`mesclarRestauracao`).
   */
  saudeRevogadaEm?: string;
  respostasApagadasEm?: string;
}

/**
 * Recado do personal para o aluno (rodada 4, decisão 1): `at` = quando o personal salvou (ISO), `texto` = até
 * RECADO_MAX caracteres (lib/domain/recado.ts, `limparRecado`). Não é revisão da ficha e não promete revisão.
 */
export interface Recado {
  at: string;
  texto: string;
}

export interface PlannedExercise {
  uid: string;
  exerciseId: string;
  name: string;
  sets: number;
  repsMin: number;
  repsMax: number;
  restSec: number;
  loadKg?: number | null;
  technique: Technique;
  notes?: string;
  /** Unidade da série (padrão: a do exercício, ou "reps"). */
  unit?: Unit;
}

export interface WorkoutDay {
  key: string;
  title: string;
  focus: MuscleGroup[];
  exercises: PlannedExercise[];
}

export type ProgramSource = "ia" | "manual" | "modelo" | "personal";

export interface Program {
  id: string;
  ownerId: string;
  createdBy: string;
  name: string;
  system: SystemId;
  goal: Goal;
  level: Level;
  daysPerWeek: number;
  notes?: string;
  /** Validade planejada da ficha, em semanas (o personal é avisado quando vence). */
  durationWeeks?: number;
  days: WorkoutDay[];
  active: boolean;
  source: ProgramSource;
  createdAt: string;
  /** Última edição de CONTEÚDO (finalizar treino, copiar carga e enviar não mudam; gravam com keepUpdatedAt). */
  updatedAt: string;
  /**
   * Só no aparelho do aluno: quando ele ajustou a ficha recebida do personal (o conteúdo deixa de ser o do
   * personal: texto e impressão saem sem nome e CREF dele). Não viaja no link (o esquema do pacote descarta).
   */
  adjustedAt?: string;
  /**
   * O que o gerador pré-preencheu a partir do questionário e do jeito de trabalhar. O padrão aprendido (Entrega 2)
   * só conta as escolhas do personal. Não existe `sharedAt`: o envio fica no registro único `sr:sent:{aluno}:ficha`.
   */
  sugerido?: { system?: SystemId; durationWeeks?: number };
}

export interface SetLog {
  reps: number | null;
  loadKg: number | null;
  rpe?: number | null;
  done: boolean;
}

export interface ExerciseLog {
  uid: string;
  exerciseId: string;
  name: string;
  /** Cópia do que a ficha pedia quando o treino começou (inclui técnica e observação do personal). */
  planned?: { sets: number; repsMin: number; repsMax: number; loadKg?: number | null; restSec?: number; technique?: Technique; notes?: string };
  sets: SetLog[];
  notes?: string;
  unit?: Unit;
  /**
   * Rodada 3 (R3-7): a pessoa tocou em "Senti dor" neste exercício. Explícito, nunca inferido do texto das notas.
   * Com dor na última vez, a sugestão de carga seguinte é `kind: "dor"` (sem carga). Nunca vai para o analytics.
   * Opcional: treinos antigos e links antigos não têm.
   */
  pain?: boolean;
  /**
   * Rodada 4 (R4-10): o exercício da ficha que a pessoa trocou por este no treino (`exerciseId` e `name` passam a ser os
   * do substituto). Duas trocas guardam o original da ficha; voltar ao original apaga. Opcional: treinos, cópias e links
   * antigos não têm, e um app antigo descarta o campo. Nome de exercício: nunca vai para a medição de uso.
   */
  trocadoDe?: { exerciseId: string; name: string };
}

export interface Session {
  id: string;
  userId: string;
  programId?: string | null;
  programName?: string;
  dayKey?: string;
  dayTitle?: string;
  startedAt: string;
  finishedAt?: string | null;
  exercises: ExerciseLog[];
  note?: string;
  feeling?: 1 | 2 | 3 | 4 | 5;
  /** Cache do volume na hora de salvar. Leitura sempre por `volumeDaSessao` (progression.ts), nunca por este campo. */
  volumeKg: number;
  /** exerciseIds com recorde nesta sessão */
  prs: string[];
  // ---- Rodada 3 (R3-4). Todos opcionais: sessões antigas, cópias antigas e links antigos não têm. ----
  /** Minutos ativos gravados no fim do treino (pausas longas fora). Leitura só por `activeMinutes` (session-time.ts). */
  activeMin?: number;
  /** `activeMin` corrigido pela pessoa no resumo final, antes de salvar ("ajustado"). */
  activeEdited?: boolean;
  /**
   * Séries planejadas do treino, gravadas em `finish` ANTES de tirar os exercícios sem série feita (soma de
   * `sets.length` do rascunho). Sem este campo não há "parcial" (nunca derivar de `sets.length` da sessão salva, que
   * subconta). Leitura por `sessionCompleteness` (session-time.ts).
   */
  plannedSets?: number;
}

export interface BodyMetric {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  weightKg?: number | null;
  bodyFatPct?: number | null;
  waistCm?: number | null;
  hipCm?: number | null;
  chestCm?: number | null;
  armCm?: number | null;
  thighCm?: number | null;
  note?: string;
}

export type PhotoPose = "frente" | "lado" | "costas";

export interface ProgressPhoto {
  id: string;
  userId: string;
  date: string;
  pose: PhotoPose;
  /** URL exibível (data URL no modo local, URL assinada no Supabase) */
  url: string;
  path?: string;
}

export interface MacroTargets {
  kcal: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
}

export interface DietItem {
  uid: string;
  foodId?: string;
  name: string;
  grams: number;
  kcal: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
}

export interface Meal {
  uid: string;
  name: string;
  time?: string;
  items: DietItem[];
}

export interface DietPlan {
  id: string;
  ownerId: string;
  createdBy: string;
  name: string;
  targets: MacroTargets;
  meals: Meal[];
  notes?: string;
  /** Última edição de CONTEÚDO (restaurar a cópia grava com keepUpdatedAt). */
  updatedAt: string;
  /**
   * Só no aparelho do aluno: quando ele ajustou o cardápio recebido do personal (só as refeições mudam).
   * Não viaja no link (o esquema do pacote descarta).
   */
  adjustedAt?: string;
  /**
   * Rodada 4 (decisão 2 do dono): o cardápio foi montado pelo app (motor ou IA) e é um exemplo calculado, não um plano
   * individual ("Exemplo calculado pelo app" na origem). Ausente ao montar à mão ou pelo texto analisado. Não viaja no
   * link (o esquema do pacote descarta); vai na cópia de segurança.
   */
  exemploDoApp?: boolean;
}

/** Dados que o personal informa ao cadastrar um aluno sem conta. */
export type StudentDraft = Pick<Profile, "name"> &
  Partial<Pick<Profile, "phone" | "sex" | "birthYear" | "heightCm" | "weightKg" | "activity" | "goal" | "level" | "daysPerWeek" | "sessionMinutes" | "equipment" | "preferredSystem" | "limitations" | "coachNotes" | "consentHealthAt" | "consentSource">>;

export interface Invite {
  code: string;
  coachId: string;
  createdAt: string;
  expiresAt: string;
  usedBy?: string | null;
  /** Convite de um cadastro específico: quem aceita assume aquele aluno. */
  studentId?: string;
}

export interface StudentSummary {
  profile: Profile;
  linkedAt: string;
  lastSessionAt: string | null;
  sessions7d: number;
  sessions28d: number;
  activeProgramName: string | null;
  /** Ficha ativa do aluno (para avisar validade e abrir direto). */
  activeProgram: { id: string; name: string; createdAt: string; updatedAt: string; durationWeeks?: number; days: number } | null;
  latestWeightKg: number | null;
  weightDelta28d: number | null;
  /** Treinos na semana corrente (segunda a domingo): o "N de M na semana" de /alunos, igual ao Hoje do aluno. */
  sessionsWeek: number;
  /**
   * Fase 2 do redesenho: os treinos da semana corrente, do mais antigo ao mais novo, com a letra e a posição do dia na
   * ficha ativa (null quando o treino não é dela). Opcional: quem monta o resumo sem o campo não mostra as letras.
   */
  treinosSemana?: { dayKey: string | null; posicao: number | null }[];
  /** Meta de treinos por semana (dias da ficha ativa, senão os do cadastro); null sem meta. */
  weeklyGoal: number | null;
  /** Treinos parciais da semana corrente (R3-4: abaixo de metade das séries planejadas, só com `plannedSets`). */
  partialWeek: number;
  /**
   * Rodada 4 (R4-12 a): o último treino, quando foi parcial (séries feitas e planejadas); null quando não foi. Desempate
   * em /alunos, nunca motivo de "Chamar". Opcional: quem monta o resumo sem o campo mantém o resultado de antes.
   */
  ultimoParcial?: { feitas: number; planejadas: number } | null;
  /**
   * Rodada 4 (R4-12 b): dor marcada ("Senti dor") num treino recente: o exercício e a data do treino; null sem dor na
   * janela (`dorRecente` em attention.ts). Dado de saúde: só na tela do personal, nunca na medição de uso.
   */
  dorRecente?: { exercicio: string; at: string } | null;
}
