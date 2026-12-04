"use client";

import { useEffect, useState } from "react";
import { track } from "@/lib/analytics";
import { todayISO } from "@/lib/domain/ids";
import { ehWebKit, faixaDoEspaco, percentualDoEspaco, TETO_ESPACO, usoDoArmazenamento } from "@/lib/espaco";

/**
 * Espaço do app neste aparelho (rodada 4, R4-02). As contas são as de lib/espaco.ts (puras, testadas); aqui só a leitura
 * do aparelho, o "1 vez por dia" da medição e o momento de medir. Quem mostra: Conta (o número), /alunos e /receber (os
 * avisos a partir de 70%). Módulo próprio (saiu de link-client.ts na integração): o /abrir, que importa link-client.ts,
 * não leva este código no primeiro carregamento. Único lugar que emite `storage_band`.
 */

/** Dia (AAAA-MM-DD) do último `storage_band` deste aparelho. `sr:v1:`: sai com "Apagar dados deste aparelho". */
export const ESPACO_MEDIDO_KEY = "sr:v1:espaco-medido-em";

/**
 * Quanto do espaço do app no navegador está em uso, em % do teto deste navegador (`TETO_ESPACO`, provisório até o
 * M3-2). Lê todas as chaves da origem (custa o tamanho do que está guardado): chame fora do caminho da primeira tela
 * (`useEspacoDoApp`). null sem acesso ao armazenamento.
 */
export function medirEspacoDoApp(): number | null {
  try {
    const webkit = ehWebKit(navigator.userAgent, navigator.maxTouchPoints ?? 0);
    return percentualDoEspaco(usoDoArmazenamento(localStorage), webkit ? TETO_ESPACO.webkit : TETO_ESPACO.padrao);
  } catch {
    return null;
  }
}

/**
 * Medição (R4-02 3): `storage_band` só com a faixa ("<50" … ">90"), no máximo 1 vez por dia por aparelho. Sem conseguir
 * gravar o dia (armazenamento bloqueado ou cheio), não envia: "1 por dia" vale mais que o dado de hoje. true = enviou.
 */
export function registrarFaixaDoEspaco(pct: number, hoje: string = todayISO()): boolean {
  try {
    if (localStorage.getItem(ESPACO_MEDIDO_KEY) === hoje) return false;
    localStorage.setItem(ESPACO_MEDIDO_KEY, hoje);
  } catch {
    return false;
  }
  track("storage_band", { faixa: faixaDoEspaco(pct) });
  return true;
}

/** Espera a página terminar de carregar e o navegador ficar ocioso (Safari, sem `requestIdleCallback`: 1,5 s). */
function depoisDaPrimeiraTela(fn: () => void): () => void {
  let ocioso: number | undefined;
  let timer: number | undefined;
  const agendar = () => {
    if (typeof window.requestIdleCallback === "function") ocioso = window.requestIdleCallback(() => fn(), { timeout: 3_000 });
    else timer = window.setTimeout(fn, 1_500);
  };
  const aoCarregar = () => agendar();
  if (document.readyState === "complete") agendar();
  else window.addEventListener("load", aoCarregar, { once: true });
  return () => {
    window.removeEventListener("load", aoCarregar);
    if (ocioso !== undefined) window.cancelIdleCallback?.(ocioso);
    window.clearTimeout(timer);
  };
}

/**
 * Percentual do espaço do app (R4-02), medido uma vez por montagem, depois do carregamento e em momento ocioso: nunca
 * no render nem antes da primeira tela (/receber tem meta de LCP). `ligado`: só no modo local. `registrar`: também
 * manda o `storage_band` (1 vez por dia; /alunos e Conta). null enquanto não mediu, desligado ou sem armazenamento.
 */
export function useEspacoDoApp(ligado: boolean, opts: { registrar?: boolean } = {}): number | null {
  const [pct, setPct] = useState<number | null>(null);
  const registrar = Boolean(opts.registrar);
  useEffect(() => {
    if (!ligado) return;
    let vivo = true;
    const cancelar = depoisDaPrimeiraTela(() => {
      if (!vivo) return;
      const p = medirEspacoDoApp();
      setPct(p);
      if (p !== null && registrar) registrarFaixaDoEspaco(p);
    });
    return () => {
      vivo = false;
      cancelar();
    };
  }, [ligado, registrar]);
  return ligado ? pct : null;
}

/**
 * Aviso de /alunos e /receber (R4-02 1): nada abaixo de 70%; "atencao" a partir de 70%; "forte" a partir de 90%
 * (`avisoDoEspaco`). O número vai arredondado para baixo (nunca "100%" antes de encher de verdade).
 */
export function textoDoAvisoDeEspaco(pct: number, nivel: "atencao" | "forte"): string {
  const n = Math.min(99, Math.max(0, Math.floor(pct)));
  if (nivel === "forte") return `O espaço do app neste aparelho está quase cheio (${n}%). Faça uma cópia de segurança agora: quando encher, o app para de registrar treinos recebidos e alunos novos.`;
  return `Espaço do app neste aparelho: ${n}%. Faça uma cópia de segurança. Perto de 100%, o app para de registrar treinos recebidos.`;
}

/** Linha da Conta (modo local): "Espaço do app neste aparelho: 62%", arredondado para baixo e no máximo 99%. */
export function textoDoEspacoNaConta(pct: number): string {
  return `Espaço do app neste aparelho: ${Math.min(99, Math.max(0, Math.floor(pct)))}%`;
}
