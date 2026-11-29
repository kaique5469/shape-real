import { normalize } from "./texto";
import type { MuscleGroup } from "./types";

/**
 * Leitura do texto livre de limitações (regras, pisos de repetição e observações por exercício). M-B (integração,
 * retomada): saiu de generator.ts sem mudar uma linha da regra, para o questionário do personal (anamnese-ficha.ts, que o
 * /alunos e o /receber carregam) não levar o gerador inteiro. generator.ts importa daqui e reexporta.
 */

interface LimitationRule {
  label: string;
  /** Rótulo pelo que foi escrito, quando a regra junta condições diferentes: nunca nomear o que o aluno não marcou. */
  labelOf?: (t: string) => string;
  match: RegExp;
  unless?: RegExp;
  avoid: string[];
  /** Piso de repetições (sem séries pesadas) nos grupos abaixo; sem `groups`, vale para o corpo todo. */
  minReps?: number;
  groups?: MuscleGroup[];
  /** Condição geral (idade, gestação, pressão): pede um programa conservador por inteiro. */
  population?: boolean;
  notes?: Record<string, string>;
}

export const LEGS: MuscleGroup[] = ["quadriceps", "posteriores", "gluteos"];
const IMPACT = ["agachamento_salto", "burpee", "pular_corda", "polichinelo", "esteira_corrida", "corrida_rua", "hiit_esteira"];
const KNEE_NOTE = "Amplitude sem dor (até ~90°), descida controlada.";
const BACK_NOTE = "Amplitude sem tirar a lombar do encosto.";
const SHOULDER_AVOID = [
  "desenvolvimento_barra", "desenvolvimento_smith", "desenvolvimento_arnold", "remada_alta", "remada_alta_cabo", "paralelas_peito", "paralelas_triceps",
  "mergulho_banco", "supino_inclinado_barra", "crucifixo_halter", "crucifixo_inclinado_halter", "pullover_halter", "barra_fixa", "barra_fixa_supinada",
  "suspensao_barra", "elevacao_pernas_barra", "abdominal_infra_paralela", "triceps_frances", "triceps_frances_cabo", "elevacao_frontal",
  "elevacao_frontal_anilha", "flexao_pike",
];
const SHOULDER_NOTES = { supino_reto_barra: "Pegada um pouco mais fechada, cotovelos a ~45°, sem dor." };
const TRUNK_FLEXION = [
  "abdominal_supra", "abdominal_infra", "abdominal_polia", "abdominal_maquina", "abdominal_declinado", "abdominal_canivete", "abdominal_remador",
  "abdominal_obliquo", "abdominal_bicicleta", "abdominal_infra_paralela", "abdominal_roda", "elevacao_pernas_barra", "russian_twist", "rotacao_tronco_polia",
];

/** Restrições comuns → exercícios evitados pelo motor determinístico (testadas sobre o texto sem acento). */
const LIMITATION_RULES: LimitationRule[] = [
  {
    label: "joelho",
    match: /joelho|menisc|patel|condromalac|\blc[ap]\b|ligamento cruzado|cruzado (anterior|posterior)|gonartrose/,
    avoid: [
      "agachamento_livre", "agachamento_frontal", "agachamento_smith", "hack", "afundo", "afundo_smith", "passada", "recuo_halter", "agachamento_bulgaro",
      "step_up", "agachamento_pistol_assistido", "agachamento_sumo", "leg_press_unilateral", "escada_simulador", ...IMPACT,
    ],
    minReps: 8,
    groups: LEGS,
    notes: { leg_press: KNEE_NOTE, leg_press_horizontal: KNEE_NOTE, agachamento_goblet: KNEE_NOTE, agachamento_livre_corporal: KNEE_NOTE, agachamento_banco: KNEE_NOTE },
  },
  { label: "joelho", match: /patel|condromalac/, avoid: ["cadeira_extensora", "cadeira_extensora_unilateral"] },
  {
    label: "lombar",
    match: /lombar|lombalgia|coluna|hernia|protr?usao|disc(o|al)\b|ciatic|escoliose|espondilo|estenose|bico de papagaio|(dor|doi|doem|doendo|travad\w*)[^.,;]{0,15}costas|costas[^.,;]{0,15}(dor|doi|doem|doendo|travad)/,
    avoid: [
      "levantamento_terra", "levantamento_terra_sumo", "stiff", "stiff_smith", "stiff_unilateral", "terra_romeno_halter", "good_morning", "kettlebell_swing",
      "hiperextensao_lombar", "superman", "remada_curvada_barra", "remada_curvada_supinada", "remada_curvada_halter", "remada_cavalinho", "agachamento_livre",
      "agachamento_frontal", "agachamento_smith", "desenvolvimento_barra", "remo_ergometro", ...TRUNK_FLEXION, ...IMPACT,
    ],
    minReps: 8,
    groups: [...LEGS, "costas"],
    notes: { leg_press: BACK_NOTE, leg_press_horizontal: BACK_NOTE, hack: BACK_NOTE },
  },
  { label: "ombro", match: /ombro|manguito|supra-?espin|subacromial/, avoid: SHOULDER_AVOID, minReps: 8, groups: ["peito", "ombros"], notes: SHOULDER_NOTES },
  { label: "ombro", match: /bursite/, unless: /quadril|trocant|joelho|cotovelo|calcan/, avoid: SHOULDER_AVOID, minReps: 8, groups: ["peito", "ombros"], notes: SHOULDER_NOTES },
  {
    label: "punho",
    match: /punho|\bpulso\b|carpo|quervain/,
    avoid: [
      "flexao", "flexao_diamante", "flexao_joelhos", "flexao_inclinada", "flexao_pike", "prancha_toque_ombro", "mountain_climber", "burpee", "mergulho_banco",
      "rosca_punho", "rosca_punho_inversa", "rosca_punho_halter", "rosca_inversa", "rosca_direta_barra", "remada_alta", "triceps_testa", "agachamento_frontal",
    ],
  },
  {
    label: "cotovelo",
    match: /cotovelo|epicondil|tenista|golfista/,
    avoid: [
      "triceps_testa", "triceps_testa_halter", "triceps_frances", "triceps_frances_cabo", "rosca_scott", "rosca_scott_maquina", "supino_fechado",
      "rosca_direta_barra", "mergulho_banco", "paralelas_peito", "paralelas_triceps", "barra_fixa_supinada", "flexao_diamante",
    ],
  },
  {
    label: "quadril",
    match: /quadril|trocant|femoroacetabular|coxartrose|pubalgia|virilha/,
    avoid: [
      "agachamento_livre", "agachamento_frontal", "agachamento_bulgaro", "afundo", "afundo_smith", "passada", "recuo_halter", "step_up", "hack",
      "agachamento_sumo", "agachamento_pistol_assistido", "levantamento_terra", "levantamento_terra_sumo", "good_morning", "kettlebell_swing",
      "cadeira_abdutora", "abducao_elastico", "abducao_polia", "abducao_caneleira", "passada_lateral_elastico", "cadeira_adutora", "aducao_polia",
      "aducao_caneleira", ...IMPACT,
    ],
    minReps: 8,
    groups: LEGS,
  },
  {
    label: "cervical",
    match: /cervical|pescoco|torcicolo/,
    avoid: ["desenvolvimento_barra", "remada_alta", "remada_alta_cabo", "encolhimento", "encolhimento_barra", "abdominal_supra", "abdominal_declinado", "agachamento_livre", "good_morning"],
  },
  { label: "tornozelo ou pé", match: /tornozelo|calcanh|fascite|aquiles|canelite/, avoid: ["panturrilha_unilateral", "escada_simulador", "passada", ...IMPACT] },
  {
    label: "idade ou artrose",
    labelOf: (t) => {
      const partes: string[] = [];
      if (/\bidos[oa]s?\b|terceira idade/.test(t)) partes.push("idade");
      if (/artrose/.test(t)) partes.push("artrose");
      if (/artrite/.test(t)) partes.push("artrite");
      if (/osteopo/.test(t)) partes.push("osteoporose");
      else if (/osteopen/.test(t)) partes.push("osteopenia");
      if (/protese/.test(t)) partes.push("prótese");
      return partes.length ? partes.join(" e ") : "idade ou artrose";
    },
    match: /\bidos[oa]s?\b|terceira idade|artrose|artrite|osteopo|osteopen|protese/,
    avoid: [
      "agachamento_livre", "agachamento_frontal", "levantamento_terra", "levantamento_terra_sumo", "good_morning", "stiff", "remada_curvada_barra",
      "remada_curvada_supinada", "desenvolvimento_barra", "remada_alta", "barra_fixa", "barra_fixa_supinada", "paralelas_peito", "paralelas_triceps",
      "mergulho_banco", "abdominal_roda", "elevacao_pernas_barra", "kettlebell_swing", "passada", "agachamento_bulgaro", "agachamento_pistol_assistido",
      "flexao_nordica", "hiit_bike", ...IMPACT,
    ],
    minReps: 10,
    population: true,
  },
  {
    label: "pressão ou coração",
    match: /hipertens|pressao alta|cardiac|cardiopat|arritmia|infarto|marca-?passo/,
    avoid: ["supino_declinado_barra", "supino_declinado_maquina", "abdominal_declinado", "hiit_esteira", "hiit_bike", "burpee"],
    minReps: 10,
    population: true,
  },
  {
    label: "gestação",
    match: /gestante|gestacao|gravid|diastase/,
    avoid: [
      "mesa_flexora", "superman", "hiperextensao_lombar", "prancha", "prancha_toque_ombro", "mountain_climber", "supino_declinado_barra",
      "supino_declinado_maquina", "kettlebell_swing", "levantamento_terra", "levantamento_terra_sumo", "good_morning", "flexao_nordica", "hiit_bike",
      ...TRUNK_FLEXION, ...IMPACT,
    ],
    minReps: 10,
    population: true,
  },
  // Pós-parto recente ou sinal de assoalho pélvico (token "pós-parto" do questionário, spec §8.3): sem impacto nem flexão de tronco.
  { label: "pós-parto", match: /pos-?parto|puerper/, avoid: [...IMPACT, ...TRUNK_FLEXION], minReps: 10, population: true },
];

/** "Sem dor no joelho", "não tenho lesão": a frase negada não aciona regra. */
const NEGATED = /\b(?:sem|nao tenho|nao sinto|nenhum|nenhuma)\s+(?:dor(?:es)?|lesao|lesoes|problemas?|limitac\w*|restric\w*|queixas?|incomodos?)\b[^.,;]*/g;

export interface LimitationPlan {
  /** Ids que o motor (e o saneamento da IA) não usam. */
  avoid: Set<string>;
  /** Regiões/condições reconhecidas no texto, sem repetição. */
  labels: string[];
  /** O aluno informou algo que nenhuma regra reconheceu. */
  unrecognized: boolean;
  /** Condição geral que pede um programa conservador por inteiro. */
  population: boolean;
  /** Piso de repetições para o grupo (0 = sem piso). */
  minRepsFor(group: MuscleGroup): number;
  /** Observação de execução para um exercício mantido na ficha. */
  noteFor(exerciseId: string): string | undefined;
}

/** Lê o texto livre de limitações e devolve o que o motor faz com ele. */
export function analyzeLimitations(text?: string): LimitationPlan {
  const avoid = new Set<string>();
  const labels: string[] = [];
  const notes = new Map<string, string>();
  const floors = new Map<MuscleGroup | "*", number>();
  let population = false;
  const raw = normalize(text ?? "");
  const t = raw.replace(NEGATED, " ");
  const negated = t !== raw;
  for (const rule of LIMITATION_RULES) {
    if (!rule.match.test(t) || (rule.unless && rule.unless.test(t))) continue;
    const label = rule.labelOf ? rule.labelOf(t) : rule.label;
    if (!labels.includes(label)) labels.push(label);
    rule.avoid.forEach((id) => avoid.add(id));
    if (rule.population) population = true;
    if (rule.minReps) for (const g of rule.groups ?? (["*"] as const)) floors.set(g, Math.max(floors.get(g) ?? 0, rule.minReps));
    for (const [id, note] of Object.entries(rule.notes ?? {})) if (!notes.has(id)) notes.set(id, note);
  }
  const declared = t.replace(/\b(?:nao|nada|nenhuma?|sem|tenho|ok)\b/g, "").replace(/[^a-z0-9]/g, "").length > 0;
  return {
    avoid,
    labels,
    // "Sem dor no joelho, liberado pelo fisio": a negação explica o texto; não é uma limitação desconhecida.
    unrecognized: declared && labels.length === 0 && !negated,
    population,
    minRepsFor: (group) => Math.max(floors.get("*") ?? 0, floors.get(group) ?? 0),
    noteFor: (id) => notes.get(id),
  };
}

export function avoidedByLimitations(text?: string): Set<string> {
  return analyzeLimitations(text).avoid;
}
