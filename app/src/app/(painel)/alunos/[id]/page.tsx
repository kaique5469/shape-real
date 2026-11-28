"use client";

import { use } from "react";
import { AlunoPagina } from "@/components/aluno/aluno-pagina";

/**
 * Endereço antigo da página do aluno (/alunos/<id>): links, histórico e cópias de antes da M-B continuam abrindo. A tela
 * é a mesma da casca estática /alunos/ver?id= (RM-13), para onde os links do app levam agora (rotas.ts).
 */
export default function AlunoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <AlunoPagina id={id} modo="caminho" />;
}
