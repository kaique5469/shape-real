"use client";

import { ProgramEditor } from "@/components/program/program-editor";
import { useApp } from "@/lib/app-context";

/**
 * Ficha própria aberta para editar: a do aluno (Treinos → ficha ativa, Hoje → "ver a ficha") ou o modelo do personal.
 * Era o corpo de `treinos/[id]/page.tsx`; mora aqui desde a M-B (RM-13) para a casca (/treinos/ver?id=) e a rota
 * antiga renderizarem a mesma tela.
 */
export function FichaPropria({ pid }: { pid: string }) {
  const { user } = useApp();
  return <ProgramEditor programId={pid} back={{ href: "/treinos", label: user?.role === "coach" ? "Modelos" : "Fichas" }} />;
}
