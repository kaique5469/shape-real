"use client";

import { useEffect } from "react";
import { useApp } from "@/lib/app-context";
import { destinoInicial } from "@/lib/destino-inicial";

/**
 * /inicio: onde o app instalado abre (start_url, M-B RM-09). Não é uma tela para a pessoa: espera o app saber quem
 * está no aparelho e troca o endereço pelo destino (personal → /alunos, aluno → /hoje, sem perfil → /entrar ou /testar,
 * sem onboarding → /onboarding). `location.replace` é navegação completa: o service worker serve a tela da cópia
 * guardada (também sem sinal), sem baixar antes o pacote do painel, e o /inicio não fica no histórico (o voltar do
 * Android fecha o app em vez de voltar para cá). Enquanto isso, só o esqueleto: nenhum texto pisca.
 */
export default function Inicio() {
  const { ready, user, isTester } = useApp();
  useEffect(() => {
    if (ready) window.location.replace(destinoInicial({ user, isTester }));
  }, [ready, user, isTester]);
  return (
    <main className="mx-auto min-h-dvh max-w-5xl space-y-4 px-safe py-10" aria-busy="true" aria-label="Abrindo o Shape Real">
      <div className="h-10 w-56 animate-pulse rounded-[var(--radius-ficha)] bg-chalk-2" aria-hidden />
      <div className="h-40 w-full animate-pulse rounded-[var(--radius-ficha)] bg-chalk-2" aria-hidden />
      <div className="h-64 w-full animate-pulse rounded-[var(--radius-ficha)] bg-chalk-2" aria-hidden />
    </main>
  );
}
