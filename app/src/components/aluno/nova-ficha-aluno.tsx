"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProgramGenerator } from "@/components/program/program-generator";
import { Alert, LinkButton, PageHeader, Skeleton } from "@/components/ui";
import { firstName } from "@/lib/domain/format";
import { readAnamnese } from "@/lib/domain/questionario-link";
import { limparEndereco } from "@/lib/share-link";
import { hrefAluno, hrefFichaAluno, hrefFichaAlunoNoModo, type ModoDasRotas } from "@/lib/rotas";
import { useStudent } from "./use-student";

/**
 * Nova ficha para um aluno (personal). Era o corpo de `alunos/[id]/ficha/nova/page.tsx`; mora aqui desde a M-B
 * (RM-13) para a casca (/alunos/ver/ficha?id=, sem pid) e a rota antiga renderizarem a mesma tela. `modo`: o formato
 * do endereço da rota aberta, para tirar o `?auto=1` sem mudar de rota.
 */
export function NovaFichaAluno({ id, modo }: { id: string; modo: ModoDasRotas }) {
  return (
    <Suspense fallback={<Skeleton className="h-96" />}>
      <NovaFicha id={id} modo={modo} />
    </Suspense>
  );
}

/**
 * `?auto=1` (passo "Gerar ficha com estas respostas" e resumo do aluno): a prévia já abre gerada quando não há trava
 * nem porta; com elas, abre o diálogo. O parâmetro vale uma vez: sai da barra para a recarga não gerar de novo.
 */
function NovaFicha({ id, modo }: { id: string; modo: ModoDasRotas }) {
  const router = useRouter();
  const search = useSearchParams();
  const [auto] = useState(() => search.get("auto") === "1");
  const { data: student, loading, setData } = useStudent(id);
  useEffect(() => {
    // O endereço desta tela sem a busca (na casca, com o id: só o caminho perderia o aluno).
    if (auto) limparEndereco(hrefFichaAlunoNoModo(modo, id, "nova"));
  }, [auto, id, modo]);
  if (loading) return <Skeleton className="h-96" />;
  if (!student)
    return (
      <div className="space-y-4">
        <Alert tone="error">Aluno não encontrado.</Alert>
        <LinkButton href="/alunos" variant="secondary">
          Voltar para alunos
        </LinkButton>
      </div>
    );
  const first = firstName(student.name);
  const comRespostas = readAnamnese(student) !== null;
  return (
    <>
      <Link href={hrefAluno(id, { aba: "ficha" })} className="mb-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-steel hover:text-iron">
        <ArrowLeft className="size-4" /> {student.name}
      </Link>
      <PageHeader
        title={`Nova ficha para ${first}`}
        sub={
          comRespostas
            ? `As escolhas vêm do questionário e do cadastro de ${first}. Ajuste o que quiser, gere uma base e revise antes de salvar.`
            : "As respostas vêm do cadastro do aluno. Ajuste o que quiser, gere uma base e revise antes de salvar."
        }
      />
      <ProgramGenerator owner={student} forName={student.name} auto={auto} onOwnerChange={setData} onSaved={(p) => router.push(hrefFichaAluno(id, p.id, { enviada: 1 }))} />
    </>
  );
}
