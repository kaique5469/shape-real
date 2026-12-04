/**
 * Rodada 4 (R4-02): espaço do app no navegador deste aparelho. Só contas puras, sem import de valor: a leitura do
 * aparelho, o "1 vez por dia" da medição e o momento de medir (em ocioso, fora da primeira tela) ficam com quem mostra
 * (link-client.ts). Nenhuma outra tela calcula espaço.
 */

/**
 * Teto do armazenamento local (localStorage) por origem, em CARACTERES (a cota do navegador conta caracteres UTF-16 de
 * chaves + valores; "ç" conta 1).
 *  - `padrao` (Chrome, Firefox, Edge, Samsung Internet): 5 M. O Chromium do computador mede 5.242.880 (MEDIDO na M-B);
 *    5 M é o número redondo abaixo dele.
 *  - `webkit` (todo navegador do iPhone e do iPad, e o Safari do Mac): 2,5 M, conservador (HIPÓTESE: o WebKit pode
 *    contar a cota em bytes UTF-16, metade dos caracteres).
 *
 * PROVISÓRIO até o M3-2 (o dono mede no iPhone e no Android): trocar AQUI pelo menor dos números medidos e registrar no
 * DECISIONS ("Depois do roteiro do dono"). Uma constante só; nenhum outro lugar repete estes números.
 */
export const TETO_ESPACO = { padrao: 5_000_000, webkit: 2_500_000 } as const;

/** Faixa do espaço usado, a única coisa do espaço que vai para a medição de uso (`storage_band.faixa`). */
export type FaixaEspaco = "<50" | "50-70" | "70-90" | ">90";

/** Nível do aviso em /alunos e /receber: "atencao" a partir de 70%, "forte" a partir de 90%. */
export type AvisoDoEspaco = "atencao" | "forte";

/** O que a soma lê do armazenamento (o `localStorage` cabe aqui; nos testes, um objeto simulado). */
export interface ArmazenamentoLegivel {
  readonly length: number;
  key(index: number): string | null;
  getItem(key: string): string | null;
}

/**
 * Caracteres em uso na origem: Σ (tamanho da chave + tamanho do valor) de TODAS as chaves, inclusive as que não são do
 * app (`ph_*` da medição, o rascunho do treino, `sr:sent:*`): todas gastam a mesma cota. Custa o tamanho do que está
 * guardado (lê todos os valores): chame fora do render e da primeira tela.
 */
export function usoDoArmazenamento(ls: ArmazenamentoLegivel): number {
  let total = 0;
  const n = ls.length;
  for (let i = 0; i < n; i++) {
    const k = ls.key(i);
    if (k === null) continue;
    total += k.length + (ls.getItem(k)?.length ?? 0);
  }
  return total;
}

/**
 * O navegador usa o motor WebKit (teto `TETO_ESPACO.webkit`)? Todo navegador do iPhone, iPad e iPod (Safari, Chrome
 * "CriOS", Firefox "FxiOS", Edge "EdgiOS": a Apple obriga o WebKit); o iPad com iPadOS, que se apresenta como Mac
 * ("Macintosh") mas tem toque (`maxTouchPoints` > 1); e o Safari do Mac (e outro navegador WebKit de computador que se
 * apresente como "Safari" sem Chrome). Chrome, Edge, Opera e Firefox do computador e do Android, e o Samsung Internet,
 * não. Sem certeza, cai no teto padrão.
 */
export function ehWebKit(ua: string, maxTouchPoints = 0): boolean {
  if (/iPhone|iPad|iPod/.test(ua)) return true;
  if (/Macintosh/.test(ua) && maxTouchPoints > 1) return true;
  return /Safari\//.test(ua) && !/Chrome|Chromium|CriOS|FxiOS|EdgiOS|Edg\/|OPR\/|Firefox|Android|SamsungBrowser/.test(ua);
}

/**
 * Percentual do teto em uso (sem arredondar; pode passar de 100 se o teto conservador for menor que o real). Teto ou uso
 * ilegível → 0, nunca NaN. Quem mostra arredonda para baixo e nunca escreve "100%" antes de encher.
 */
export function percentualDoEspaco(uso: number, teto: number): number {
  if (!Number.isFinite(uso) || !Number.isFinite(teto) || teto <= 0 || uso <= 0) return 0;
  return (uso / teto) * 100;
}

/** Faixa para a medição: "<50" (abaixo de 50), "50-70" (50 a 69,9…), "70-90" (70 a 89,9…), ">90" (90 ou mais). */
export function faixaDoEspaco(pct: number): FaixaEspaco {
  if (pct >= 90) return ">90";
  if (pct >= 70) return "70-90";
  if (pct >= 50) return "50-70";
  return "<50";
}

/** Aviso nas telas do personal: null abaixo de 70%; "atencao" a partir de 70%; "forte" a partir de 90%. */
export function avisoDoEspaco(pct: number): AvisoDoEspaco | null {
  if (pct >= 90) return "forte";
  if (pct >= 70) return "atencao";
  return null;
}
