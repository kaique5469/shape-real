"use client";

import { Suspense } from "react";
import { Skeleton } from "@/components/ui";
import { FichaPropria } from "@/components/aluno/ficha-propria";
import { useIdsDaCasca } from "@/components/aluno/casca";

/**
 * Casca estática da ficha própria: /treinos/ver?id=<pid> (M-B, RM-13). Mesma tela da rota /treinos/<id>; a aluna sem
 * sinal toca na ficha ativa em Treinos e ela abre da cópia guardada (offline2, caso B).
 */
export default function FichaVerPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96" />}>
      <FichaDaBusca />
    </Suspense>
  );
}

function FichaDaBusca() {
  const pid = useIdsDaCasca()?.id ?? "";
  return <FichaPropria key={pid} pid={pid} />;
}
