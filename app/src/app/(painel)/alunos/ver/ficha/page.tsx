"use client";

import { Suspense } from "react";
import { Skeleton } from "@/components/ui";
import { EditarFichaAluno } from "@/components/aluno/editar-ficha-aluno";
import { NovaFichaAluno } from "@/components/aluno/nova-ficha-aluno";
import { useIdsDaCasca } from "@/components/aluno/casca";

/**
 * Casca estática da ficha do aluno: /alunos/ver/ficha?id=<id>&pid=<pid>, sem pid = ficha nova (M-B, RM-13). Mesmas
 * telas das rotas /alunos/<id>/ficha/<pid>|nova, num endereço que o service worker guarda uma vez para todos.
 */
export default function FichaAlunoVerPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96" />}>
      <FichaDaBusca />
    </Suspense>
  );
}

function FichaDaBusca() {
  const ids = useIdsDaCasca();
  const id = ids?.id ?? "";
  // Gerar e salvar leva da ficha nova à ficha salva no mesmo caminho: a chave troca a tela inteira, como a rota fazia.
  if (!ids?.pid) return <NovaFichaAluno key={`${id}:nova`} id={id} modo="casca" />;
  return <EditarFichaAluno key={`${id}:${ids.pid}`} id={id} pid={ids.pid} />;
}
