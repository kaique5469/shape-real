/**
 * Rodada 4 (R4-06 c): o SHA curto do build, sem nenhum import. Saiu de versao.ts (que reexporta sem mudança), porque
 * versao.ts importa transfer.ts e export.ts (zod e a tabela de exercícios): posthog-init.ts e app-context.tsx levam o
 * build em todo evento e erro (`app_build`) sem trazer esse peso para todas as telas (grafo.b1.test.ts).
 * Nada sensível: só o SHA público do commit, como já aparece no rodapé da Conta e em `GET /api/versao`.
 */

/** Sem commit conhecido (build local, `next dev`, variável ausente ou fora do formato). */
export const SHA_LOCAL = "local";

const SHA_CURTO = /^[0-9a-f]{7}$/;

/** O SHA como foi gravado no build: 7 caracteres hexadecimais minúsculos, senão "local" (nunca outro texto). */
export function shaDoBuild(v: string | null | undefined): string {
  return typeof v === "string" && SHA_CURTO.test(v) ? v : SHA_LOCAL;
}
