import type { Recado } from "./types";
import { firstName, fmtDayMonth } from "./format";

/**
 * Rodada 4 (decisão 1 do dono): o recado do personal para o aluno, que vai no pacote da ficha (opcional; links antigos
 * abrem). Puro: só `import type` e format.ts (que não importa nada), para /abrir e /receber não ganharem peso.
 * Texto digitado: nunca vai para a medição de uso. Não é "revisão aprovada" nem promete revisão.
 */

/** Tamanho máximo do recado, em caracteres (o mesmo limite do campo, do esquema do link e da gravação no aluno). */
export const RECADO_MAX = 280;

/**
 * Recado como o app guarda e manda: sem espaços sobrando (quebras de linha e espaços repetidos viram um espaço; a linha
 * do recado é uma só no Hoje). Vazio → null (não há recado). Não corta: acima de RECADO_MAX quem chama recusa.
 */
export function limparRecado(texto: string | null | undefined): string | null {
  if (typeof texto !== "string") return null;
  const t = texto.replace(/\s+/g, " ").trim();
  return t ? t : null;
}

/**
 * A linha do aluno (Hoje e /abrir): "Recado de {primeiro} ({dd/mm}): {texto}"; sem o nome do personal, "Recado do seu
 * personal ({dd/mm}): …". Data ilegível: sem o "(dd/mm)", nunca "NaN/NaN".
 */
export function textoDoRecado(recado: Recado, nomeDoPersonal?: string | null): string {
  const nome = nomeDoPersonal?.trim();
  const quem = nome ? `Recado de ${firstName(nome)}` : "Recado do seu personal";
  const legivel = typeof recado.at === "string" && recado.at !== "" && !Number.isNaN(new Date(recado.at.length === 10 ? recado.at + "T12:00:00" : recado.at).getTime());
  return `${quem}${legivel ? ` (${fmtDayMonth(recado.at)})` : ""}: ${recado.texto}`;
}
