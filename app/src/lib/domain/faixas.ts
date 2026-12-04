/**
 * Rodada 4 (R4-06 e): faixa de dias para a medição de uso, nunca a data. `dias_pendente` (send-to-coach: do treino mais
 * antigo do envio até o toque) e `dias_desde_treino` (/receber: do treino mais recente do pacote até a abertura).
 * Puro, sem import: entra no /receber sem peso.
 */
export type FaixaDias = "0" | "1" | "2-3" | "4-7" | ">7";

const DIA_MS = 86_400_000;

/**
 * Dias de CALENDÁRIO (no fuso do aparelho) entre a data do treino (`iso`, com hora ou "AAAA-MM-DD") e `agora`, em faixa:
 * "0" (mesmo dia), "1", "2-3", "4-7", ">7". Um treino às 23h e a abertura à 0h10 do dia seguinte contam 1 dia; o
 * horário de verão não muda a conta (arredonda a diferença entre as meias-noites). Treino "no futuro" (relógios dos
 * dois aparelhos diferentes) conta "0". Data ilegível → null: quem chama deixa a chave fora do evento.
 */
export function faixaDeDias(iso: string | null | undefined, agora: Date = new Date()): FaixaDias | null {
  if (typeof iso !== "string" || !iso) return null;
  const d = new Date(iso.length === 10 ? iso + "T12:00:00" : iso);
  if (Number.isNaN(d.getTime()) || Number.isNaN(agora.getTime())) return null;
  const de = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const ate = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate()).getTime();
  const n = Math.max(0, Math.round((ate - de) / DIA_MS));
  if (n === 0) return "0";
  if (n === 1) return "1";
  if (n <= 3) return "2-3";
  if (n <= 7) return "4-7";
  return ">7";
}
