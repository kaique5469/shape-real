"use client";

import { ProgramEditor } from "@/components/program/program-editor";
import { Skeleton } from "@/components/ui";
import { hrefAluno } from "@/lib/rotas";
import { useStudent } from "./use-student";

/**
 * Ficha de um aluno (personal), aberta para editar. Era o corpo de `alunos/[id]/ficha/[pid]/page.tsx`; mora aqui desde
 * a M-B (RM-13) para a casca (/alunos/ver/ficha?id=&pid=) e a rota antiga renderizarem a mesma tela.
 */
export function EditarFichaAluno({ id, pid }: { id: string; pid: string }) {
  const { data: student, loading } = useStudent(id);
  if (loading) return <Skeleton className="h-96" />;
  return <ProgramEditor programId={pid} student={student} back={{ href: hrefAluno(id, { aba: "ficha" }), label: student?.name ?? "Voltar ao aluno" }} />;
}
