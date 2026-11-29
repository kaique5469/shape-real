"use client";

import { RefreshCw } from "lucide-react";
import { Button, cx } from "@/components/ui";

/**
 * "Recarregar" dentro do aviso de falha com rede (falha-de-carga.ts). O app instalado não tem o botão de recarregar do
 * navegador, e tocar de novo na ação não resolve quando o app foi atualizado.
 */
export function BotaoRecarregar({ className }: { className?: string }) {
  return (
    <Button type="button" size="sm" variant="secondary" className={cx("mt-2", className)} icon={<RefreshCw className="size-4" aria-hidden />} onClick={() => window.location.reload()}>
      Recarregar
    </Button>
  );
}
