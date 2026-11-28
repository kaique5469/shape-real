"use client";

import { use } from "react";
import { EditarFichaAluno } from "@/components/aluno/editar-ficha-aluno";

/** Endereço antigo (/alunos/<id>/ficha/<pid>). A tela é a mesma da casca /alunos/ver/ficha?id=&pid= (M-B, RM-13). */
export default function EditarFichaAlunoPage({ params }: { params: Promise<{ id: string; pid: string }> }) {
  const { id, pid } = use(params);
  return <EditarFichaAluno id={id} pid={pid} />;
}
