import type { MuscleGroup } from "./types";

/**
 * Nome de cada grupo muscular, sem dependência (M-B, Fundação). Morava em exercises.ts; a página inicial (seletor de
 * sistemas) só precisava dele e levava a tabela inteira de exercícios junto: o Turbopack não poda exportação dentro do
 * módulo (DECISIONS 27/11, integração da rodada 3). exercises.ts reexporta: nenhum importador antigo muda.
 */
export const GROUP_LABEL: Record<MuscleGroup, string> = {
  peito: "Peito",
  costas: "Costas",
  ombros: "Ombros",
  biceps: "Bíceps",
  triceps: "Tríceps",
  quadriceps: "Quadríceps",
  posteriores: "Posteriores",
  gluteos: "Glúteos",
  panturrilhas: "Panturrilhas",
  abdomen: "Abdômen",
  antebraco: "Antebraço",
  adutores: "Adutores",
  lombar: "Lombar",
  cardio: "Cardio",
};
