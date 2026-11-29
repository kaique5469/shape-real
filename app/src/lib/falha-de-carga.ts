/**
 * Um `import()` sob demanda falhou (exemplo, restaurar cópia, modo junto do questionário). Sem rede (o navegador sabe que
 * está desligado): o arquivo não estava no aparelho, e o texto de cada tela diz o que fazer. Com rede: o sinal caiu no
 * meio, ou o app foi atualizado e o arquivo da versão aberta (a cópia guardada da tela) saiu do servidor, e só recarregar
 * resolve. Correção da revisão da M-B: com rede, dizer "precisa de internet" era falso, e tocar de novo falhava igual.
 *
 * Sem import: entra no pacote de todas as telas pelo app-context.
 */

/** O navegador diz que está sem rede? (`navigator.onLine === false`; sem a informação, conta como com rede.) */
export function semRedeAgora(): boolean {
  return typeof navigator !== "undefined" && navigator.onLine === false;
}

/** Falha com rede: o texto geral, com o botão "Recarregar" junto. */
export const TEXTO_RECARREGAR = "Não deu para carregar esta parte do app. Toque em Recarregar e tente de novo.";
