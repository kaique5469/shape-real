/**
 * Texto para busca, sem dependência (M-B, RM-10.4b). `normalize` morava em exercises.ts; a dieta (nutrition-base.ts,
 * nutrition.ts, diet-view.tsx) e o formulário do aluno só precisavam dele e levavam a tabela inteira de exercícios
 * junto, inclusive para a demonstração da dieta na página inicial. exercises.ts reexporta: nenhum importador antigo muda.
 */

/** Busca tolerante a acentos e caixa. */
export function normalize(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}
