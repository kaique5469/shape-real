"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Alert, Button, type ButtonProps } from "@/components/ui";
import { useApp } from "@/lib/app-context";
import { DataError } from "@/lib/data/repository";
import type { Role } from "@/lib/domain/types";

/** Erro que não veio com texto para a pessoa (armazenamento bloqueado, por exemplo). */
export const TEXTO_DEMONSTRACAO_FALHOU = "Não foi possível abrir o exemplo neste navegador. Tente de novo.";

/** Texto da linha de erro: o do DataError (ex.: "O exemplo precisa de internet na primeira vez…") ou o genérico. */
export function textoDoErroDaDemonstracao(e: unknown): string {
  return e instanceof DataError && e.message ? e.message : TEXTO_DEMONSTRACAO_FALHOU;
}

/**
 * Abre a demonstração completa (dados sintéticos no aparelho), sem cadastro. O exemplo é baixado no toque (M-B, RM-10.5):
 * sem rede na primeira vez, a linha de erro aparece logo abaixo do botão e o próximo toque tenta de novo.
 * Numa linha de botões com `flex-wrap`, a linha de erro ocupa a largura inteira (`basis-full`) e fica embaixo.
 */
export function DemoButton({ role, children, ...rest }: { role: Role } & ButtonProps) {
  const { startDemo } = useApp();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  return (
    <>
      <Button
        {...rest}
        loading={loading}
        onClick={async () => {
          setErro(null);
          setLoading(true);
          try {
            await startDemo(role);
            router.push(role === "coach" ? "/alunos" : "/hoje");
          } catch (e) {
            setErro(textoDoErroDaDemonstracao(e));
          } finally {
            setLoading(false);
          }
        }}
      >
        {children}
      </Button>
      {erro ? (
        <Alert tone="error" className="w-full basis-full text-left">
          {erro}
        </Alert>
      ) : null}
    </>
  );
}
