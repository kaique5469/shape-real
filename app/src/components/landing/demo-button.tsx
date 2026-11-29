"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BotaoRecarregar } from "@/components/recarregar";
import { Alert, Button, type ButtonProps } from "@/components/ui";
import { TEXTO_EXEMPLO_RECARREGAR, useApp } from "@/lib/app-context";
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
 * sem rede na primeira vez, a linha de erro aparece logo abaixo do botão e o próximo toque tenta de novo; com rede (sinal
 * que caiu, ou o app foi atualizado), a linha vem com "Recarregar". Numa linha de botões com `flex-wrap`, a linha de
 * erro ocupa a largura inteira (`basis-full`) e fica embaixo. O foco volta ao botão depois da falha (correção da revisão
 * da M-B: o botão fica desabilitado durante a carga e o foco caía no body; o leitor de tela voltava ao começo da tela).
 */
export function DemoButton({ role, children, ...rest }: { role: Role } & ButtonProps) {
  const { startDemo } = useApp();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const botao = useRef<HTMLButtonElement>(null);
  /** O toque que falhou partiu do botão com o foco: ele recebe o foco de volta quando reabilita. */
  const devolverFoco = useRef(false);
  useEffect(() => {
    if (loading || !erro || !devolverFoco.current) return;
    devolverFoco.current = false;
    const ativo = document.activeElement;
    if (!ativo || ativo === document.body) botao.current?.focus();
  }, [loading, erro]);
  return (
    <>
      <Button
        {...rest}
        ref={botao}
        loading={loading}
        onClick={async (ev) => {
          const comFoco = document.activeElement === ev.currentTarget;
          setErro(null);
          setLoading(true);
          try {
            await startDemo(role);
            router.push(role === "coach" ? "/alunos" : "/hoje");
          } catch (e) {
            devolverFoco.current = comFoco;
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
          {erro === TEXTO_EXEMPLO_RECARREGAR ? (
            <div>
              <BotaoRecarregar />
            </div>
          ) : null}
        </Alert>
      ) : null}
    </>
  );
}
