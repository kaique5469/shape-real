"use client";

import { use } from "react";
import { FichaPropria } from "@/components/aluno/ficha-propria";

/** Endereço antigo (/treinos/<id>). A tela é a mesma da casca /treinos/ver?id= (M-B, RM-13). */
export default function EditarFichaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <FichaPropria pid={id} />;
}
