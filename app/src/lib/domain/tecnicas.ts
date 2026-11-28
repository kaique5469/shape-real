import type { Technique } from "./types";

/**
 * Rótulo de cada técnica da ficha. M-B (integração): saiu de generator.ts para a sessão e o texto da ficha
 * (program-share.ts, que o Hoje usa pela ficha) não levarem o gerador inteiro. generator.ts reexporta.
 */
export const TECHNIQUE_LABEL: Record<Technique, string> = {
  normal: "Normal",
  drop_set: "Drop-set na última série",
  bi_set: "Bi-set com o próximo",
  tri_set: "Tri-set com os próximos",
  super_serie: "Supersérie (antagonista)",
  rest_pause: "Rest-pause",
  piramide: "Pirâmide crescente",
  piramide_dec: "Pirâmide decrescente",
  cluster: "Cluster",
  falha: "Até a falha",
  parciais: "Repetições parciais no fim",
  negativa: "Negativa lenta",
  isometria: "Isometria",
};
