"use client";

import { use } from "react";
import { NovaFichaAluno } from "@/components/aluno/nova-ficha-aluno";

/** Endereço antigo (/alunos/<id>/ficha/nova). A tela é a mesma da casca /alunos/ver/ficha?id= (M-B, RM-13). */
export default function NovaFichaAlunoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <NovaFichaAluno id={id} modo="caminho" />;
}
