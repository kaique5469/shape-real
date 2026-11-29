import type { Goal, Level } from "./types";

/**
 * Rótulos de objetivo e nível. M-B (integração, retomada): saíram de generator.ts para o cadastro do aluno, a lista de
 * alunos e o questionário do personal não levarem o gerador inteiro. generator.ts reexporta.
 */
export const GOAL_LABEL: Record<Goal, string> = {
  hipertrofia: "Hipertrofia",
  forca: "Força",
  emagrecimento: "Emagrecimento",
  condicionamento: "Condicionamento",
  saude: "Saúde e bem-estar",
};

export const LEVEL_LABEL: Record<Level, string> = {
  iniciante: "Iniciante",
  intermediario: "Intermediário",
  avancado: "Avançado",
};
