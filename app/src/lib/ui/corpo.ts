import type { MuscleGroup, Sex } from "@/lib/domain/types";

/**
 * Corpo do treino (redesenho "Chão de academia", 13/12): a "placa de máquina" com os músculos acesos. O desenho mora em
 * public/corpo/{fem,mas}-v1.svg (react-muscle-highlighter, MIT), um <symbol> por vista; cada parte pinta com a variável
 * CSS `--m-<parte>`. Aqui fica só o mapa dos grupos do app para as partes do desenho e a escolha da vista.
 */

/** Partes do desenho que acendem (as outras, como cabeça e mãos, ficam na cor da pele). */
export type ParteDoCorpo =
  | "chest"
  | "upper-back"
  | "trapezius"
  | "deltoids"
  | "biceps"
  | "triceps"
  | "quadriceps"
  | "hamstring"
  | "gluteal"
  | "calves"
  | "abs"
  | "obliques"
  | "forearm"
  | "adductors"
  | "lower-back";

export type SexoDoCorpo = "fem" | "mas";
export type LadoDoCorpo = "frente" | "costas";

/** Grupo do app → partes do desenho. Cardio não acende nada (é o corpo todo, e o desenho mentiria). */
export const PARTES_DO_GRUPO: Record<MuscleGroup, readonly ParteDoCorpo[]> = {
  peito: ["chest"],
  costas: ["upper-back", "trapezius"],
  ombros: ["deltoids"],
  biceps: ["biceps"],
  triceps: ["triceps"],
  quadriceps: ["quadriceps"],
  posteriores: ["hamstring"],
  gluteos: ["gluteal"],
  panturrilhas: ["calves"],
  abdomen: ["abs", "obliques"],
  antebraco: ["forearm"],
  adutores: ["adductors"],
  lombar: ["lower-back"],
  cardio: [],
};

/** Em que vista cada parte aparece (medido no desenho; teste confere com os arquivos). */
export const PARTES_DA_VISTA: Record<LadoDoCorpo, readonly ParteDoCorpo[]> = {
  frente: ["chest", "trapezius", "deltoids", "biceps", "triceps", "quadriceps", "calves", "abs", "obliques", "forearm", "adductors"],
  costas: ["upper-back", "trapezius", "deltoids", "triceps", "hamstring", "gluteal", "calves", "forearm", "adductors", "lower-back"],
};

/** Caixa de cada vista no desenho de origem (viewBox do <symbol>). */
export const CAIXA_DO_CORPO: Record<SexoDoCorpo, Record<LadoDoCorpo, string>> = {
  fem: { frente: "-50 -40 734 1538", costas: "756 0 774 1448" },
  mas: { frente: "0 0 724 1448", costas: "724 0 724 1448" },
};

export type Intensidade = "principal" | "secundario";

/**
 * Partes acesas por um conjunto de exercícios: o grupo principal de cada um acende inteiro; os secundários, meio tom.
 * Uma parte que é principal em algum exercício fica principal.
 */
export function partesAcesas(exercicios: readonly { group: MuscleGroup; secondary?: readonly MuscleGroup[] }[]): Map<ParteDoCorpo, Intensidade> {
  const out = new Map<ParteDoCorpo, Intensidade>();
  for (const ex of exercicios) {
    for (const p of PARTES_DO_GRUPO[ex.group] ?? []) out.set(p, "principal");
    for (const g of ex.secondary ?? []) for (const p of PARTES_DO_GRUPO[g] ?? []) if (!out.has(p)) out.set(p, "secundario");
  }
  return out;
}

/** Partes que só aparecem numa vista: decidem qual vista mostra mais do treino. */
const SO_FRENTE = new Set<ParteDoCorpo>(["chest", "biceps", "quadriceps", "abs", "obliques"]);
const SO_COSTAS = new Set<ParteDoCorpo>(["upper-back", "hamstring", "gluteal", "lower-back", "triceps"]);

/**
 * A vista que mostra mais do treino: cada exercício vota pela vista do seu grupo principal, se ele só aparece de frente
 * (peito, bíceps, quadríceps, abdômen) ou de costas (costas, posteriores, glúteos, lombar e tríceps, que de costas
 * aparece inteiro). Empate, ou nenhum voto: frente.
 */
export function vistaDoTreino(exercicios: readonly { group: MuscleGroup }[]): LadoDoCorpo {
  let frente = 0;
  let costas = 0;
  for (const ex of exercicios) {
    const partes = PARTES_DO_GRUPO[ex.group] ?? [];
    if (partes.some((p) => SO_FRENTE.has(p))) frente++;
    else if (partes.some((p) => SO_COSTAS.has(p))) costas++;
  }
  return costas > frente ? "costas" : "frente";
}

/** Sexo do desenho pelo perfil. Sem informação: o feminino (é o das maquetes; a base de personal é majoritariamente feminina). */
export function sexoDoCorpo(sex: Sex | null | undefined): SexoDoCorpo {
  return sex === "M" ? "mas" : "fem";
}

/** Mistura duas cores hex (t = peso da primeira). Para o meio tom dos secundários, sem depender de color-mix(). */
export function misturar(a: string, b: string, t: number): string {
  const ca = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const cb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `#${ca.map((v, i) => Math.round(v * t + cb[i]! * (1 - t)).toString(16).padStart(2, "0")).join("")}`;
}

/** Pele do corpo no piso escuro e o meio tom dos secundários (45% da cor do treino sobre a pele). */
export const PELE_NO_PISO = "#2a2e34";

/** Variáveis CSS do desenho: cada parte acesa na cor do treino; secundárias em meio tom sobre a pele. */
export function coresDoCorpo(acesas: ReadonlyMap<ParteDoCorpo, Intensidade>, cor: string, pele: string = PELE_NO_PISO): Record<string, string> {
  const meio = misturar(cor, pele, 0.45);
  const out: Record<string, string> = {};
  for (const [p, i] of acesas) out[`--m-${p}`] = i === "principal" ? cor : meio;
  return out;
}
