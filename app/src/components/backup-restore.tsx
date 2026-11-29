"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Upload } from "lucide-react";
import { Alert, Button, Dialog, cx } from "@/components/ui";
import { reportError, track } from "@/lib/analytics";
import { useApp } from "@/lib/app-context";
import { DataError } from "@/lib/data/repository";
import { backupSummary, type Backup } from "@/lib/domain/export";
import type { Profile } from "@/lib/domain/types";
import { carregarRestauracao } from "@/lib/precarga";
import { TEXTO_RECARREGAR, semRedeAgora } from "@/lib/falha-de-carga";
import { BotaoRecarregar } from "@/components/recarregar";

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Sem rede e sem os arquivos da restauração no aparelho. É verdade por causa da pré-carga (precarga.ts). */
export const TEXTO_RESTAURAR_SEM_REDE = "Para restaurar sem internet, abra esta tela uma vez com internet.";

type ModulosDaRestauracao = Awaited<ReturnType<typeof carregarRestauracao>>;

/**
 * Conferência do arquivo, plano e gravação, baixados no toque (M-B, RM-11a): /entrar e o Hoje mostram o botão, e a
 * restauração (com o esquema dos links) não pesa essas telas. A pré-carga guarda os arquivos na primeira visita com rede;
 * sem eles e sem rede, o DataError com o texto acima; com a rede ligada (sinal que caiu, ou o app foi atualizado), o
 * texto de recarregar (falha-de-carga.ts). `carregar` só muda nos testes.
 */
export async function modulosDaRestauracao(carregar: () => Promise<ModulosDaRestauracao> = carregarRestauracao): Promise<ModulosDaRestauracao> {
  try {
    return await carregar();
  } catch {
    throw new DataError(semRedeAgora() ? TEXTO_RESTAURAR_SEM_REDE : TEXTO_RECARREGAR, "network");
  }
}

/** Os arquivos da restauração não chegaram (sem rede, ou com rede e falha): nada foi gravado, não é falha da restauração. */
const semModulos = (e: unknown) => e instanceof DataError && (e.message === TEXTO_RESTAURAR_SEM_REDE || e.message === TEXTO_RECARREGAR);

/**
 * "Restaurar cópia": escolhe o arquivo, confirma e restaura neste aparelho (modo sem conta), abre o perfil
 * restaurado e leva para Hoje (aluno) ou Alunos (personal).
 *  - origin "conta": botão secundário (o texto de apoio fica no painel de Conta);
 *  - origin "entrar": linha "Já usava o Shape Real? Restaurar cópia" já com o texto de apoio embaixo
 *    (quem coloca o componente em /entrar não precisa repetir a explicação).
 * Rodada 3 (R3-6 A e R3-13): o arquivo é conferido antes de qualquer gravação (cópia de versão mais nova pede para
 * atualizar); o diálogo mostra o plano (o que fica deste aparelho e o que entra) antes de confirmar; depois de
 * restaurar, avisa quando respostas de saúde apagadas aqui não voltaram.
 */
export function RestoreBackupButton({ origin, className }: { origin: "entrar" | "conta"; className?: string }) {
  const { mode, enterLocalProfile } = useApp();
  const router = useRouter();
  const [pending, setPending] = useState<Backup | null>(null);
  /** As linhas do plano (`textoDoPlano`), calculadas com o módulo da restauração já carregado. */
  const [plano, setPlano] = useState<string[] | null>(null);
  /**
   * Depois de restaurar com respostas que não voltaram: o aviso, o perfil a abrir e para onde ir ao continuar. O perfil só
   * é aberto em "Continuar": em /entrar, abrir o perfil já leva para Hoje ou Alunos, e o aviso sumiria sem ser lido.
   */
  const [depois, setDepois] = useState<{ linhas: string[]; destino: string; profile: Profile } | null>(null);
  const seguiu = useRef(false);
  const [busy, setBusy] = useState(false);
  /** Arquivo que não serve (lido antes de abrir o diálogo): aparece junto do botão de escolher o arquivo. */
  const [err, setErr] = useState<string | null>(null);
  /** A restauração falhou com o diálogo aberto: o aviso fica no diálogo, junto de "Tentar de novo" e "Cancelar". */
  const [falha, setFalha] = useState<string | null>(null);
  const hintId = useId();
  const planoId = useId();
  const erroRef = useRef<HTMLDivElement>(null);
  // O erro do arquivo aparece onde a pessoa está olhando ao voltar do seletor (correção da revisão: em /entrar a 360 px
  // ele ficava abaixo da dobra, e só o leitor de tela anunciava). Sem animação: o salto respeita reduced-motion.
  useEffect(() => {
    if (err) erroRef.current?.scrollIntoView?.({ block: "nearest" });
  }, [err]);

  // Restaurar grava no aparelho: com conta na nuvem os dados já estão lá.
  if (mode === "supabase") return null;

  async function pick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setErr(null);
    const text = await file.text().catch(() => "");
    let m: ModulosDaRestauracao;
    try {
      m = await modulosDaRestauracao();
    } catch (e) {
      return setErr(semModulos(e) ? (e as DataError).message : TEXTO_RESTAURAR_SEM_REDE);
    }
    const lida = text ? m.cliente.lerCopia(text) : ({ problema: "invalido" } as const);
    if ("problema" in lida) return setErr(m.restauracao.TEXTO_PROBLEMA_DA_COPIA[lida.problema]);
    setFalha(null);
    setPlano(m.restauracao.textoDoPlano(m.cliente.planejarRestauracao(lida.copia)));
    setPending(lida.copia);
  }

  function fechar() {
    setPending(null);
    setPlano(null);
    setFalha(null);
  }

  async function confirm() {
    if (!pending) return;
    setBusy(true);
    setFalha(null);
    let m: ModulosDaRestauracao | null = null;
    try {
      m = await modulosDaRestauracao();
      const r = await m.cliente.restoreBackup(pending);
      track("backup_restored", { origem: origin, role: r.profile.role, students: r.students, v: pending.v ?? 1 });
      fechar();
      const destino = !r.profile.onboarded ? "/onboarding" : r.profile.role === "coach" ? "/alunos" : "/hoje";
      if (r.rodadasOmitidas.length) {
        seguiu.current = false;
        setDepois({ linhas: r.rodadasOmitidas.map(m.restauracao.textoRodadasOmitidas), destino, profile: r.profile });
      } else {
        enterLocalProfile(r.profile);
        router.push(destino);
      }
    } catch (e) {
      // Sem os arquivos e sem rede não é falha da restauração: nada foi gravado, e o texto diz o que fazer.
      if (!semModulos(e)) reportError(e, `${origin}:restaurar`);
      // Nunca sucesso: cota → TEXTO_COTA_LOCAL ("Acabou o espaço do app no navegador… Nada foi alterado…"); volta que
      // falhou → "A restauração ficou incompleta. Restaure de novo o mesmo arquivo." O diálogo fica aberto (tentar de novo
      // é restaurar o mesmo arquivo), com o plano relido do aparelho como ficou.
      setFalha(e instanceof Error && e.message ? e.message : "Não foi possível restaurar. Tente de novo.");
      if (m) setPlano(m.restauracao.textoDoPlano(m.cliente.planejarRestauracao(pending)));
    } finally {
      setBusy(false);
    }
  }

  /** "Continuar" (ou fechar) o aviso de depois da restauração: abre o perfil restaurado e segue. Uma vez só. */
  function continuar() {
    if (!depois || seguiu.current) return;
    seguiu.current = true;
    enterLocalProfile(depois.profile);
    router.push(depois.destino);
  }

  const input = <input type="file" accept="application/json,.json" className="sr-only" onChange={pick} aria-describedby={origin === "entrar" ? hintId : undefined} />;
  const summary = pending ? backupSummary(pending) : null;
  const erro = err ? (
    <div ref={erroRef} className={cx("w-full basis-full", origin === "entrar" ? "mt-2" : "mt-3")}>
      <Alert tone="error">
        {err}
        {err === TEXTO_RECARREGAR ? (
          <div>
            <BotaoRecarregar />
          </div>
        ) : null}
      </Alert>
    </div>
  ) : null;

  return (
    <>
      {origin === "conta" ? (
        <label className={cx("inline-flex h-11 cursor-pointer items-center gap-2 rounded-[var(--radius-ficha)] border border-rule-strong bg-paper px-4 text-[0.9375rem] font-semibold text-iron hover:border-iron focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-plate-blue", className)}>
          <Upload className="size-4" aria-hidden /> Restaurar cópia
          {input}
        </label>
      ) : (
        <div className={className}>
          <label className="inline-flex min-h-11 cursor-pointer flex-wrap items-center gap-x-1.5 rounded-[var(--radius-ficha)] text-[0.9375rem] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-plate-blue">
            <span className="text-steel">Já usava o Shape Real?</span>
            <span className="font-semibold text-plate-blue-ink underline underline-offset-2">Restaurar cópia</span>
            {input}
          </label>
          {/* Em /entrar, logo abaixo do "Restaurar cópia" (antes do texto de apoio): fica na primeira tela. */}
          {erro}
          <p id={hintId} className="text-[0.8125rem] text-steel">
            Salve o arquivo no celular (no iPhone, em Arquivos) e toque em Restaurar. Fotos não entram na cópia.
          </p>
        </div>
      )}
      {origin === "conta" ? erro : null}

      <Dialog open={Boolean(pending)} onClose={() => (busy ? undefined : fechar())} title="Restaurar esta cópia?">
        {pending && summary ? (
          <div className="space-y-4">
            <p className="text-[0.9375rem] text-steel">
              Cópia de <strong className="text-iron">{pending.profile.name}</strong>
              {pending.exportedAt ? `, de ${new Date(pending.exportedAt).toLocaleDateString("pt-BR")}` : ""}: {plural(summary.programs, "ficha", "fichas")}, {plural(summary.sessions, "treino", "treinos")}
              {summary.students ? ` e ${plural(summary.students, "aluno", "alunos")}` : ""}. Fotos não entram na cópia.
            </p>
            {/* Plano (R3-6 A.4): o que fica deste aparelho e o que entra, antes de confirmar. */}
            {plano ? (
              <div id={planoId} className="space-y-2">
                {plano.map((linha) => (
                  <p key={linha} className="text-[0.9375rem] text-steel">
                    {linha}
                  </p>
                ))}
              </div>
            ) : null}
            {summary.students ? <p className="text-[0.9375rem] text-steel">Restaurar mantém as respostas de questionário mais novas de cada aluno.</p> : null}
            {falha ? (
              <Alert tone="error">
                {falha}
                {falha === TEXTO_RECARREGAR ? (
                  <div>
                    <BotaoRecarregar />
                  </div>
                ) : null}
              </Alert>
            ) : null}
            <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button variant="secondary" onClick={fechar} disabled={busy}>
                Cancelar
              </Button>
              <Button loading={busy} onClick={confirm} aria-describedby={plano ? planoId : undefined}>
                {falha ? "Tentar de novo" : "Restaurar"}
              </Button>
            </div>
          </div>
        ) : null}
      </Dialog>

      <Dialog open={Boolean(depois)} onClose={continuar} title="Cópia restaurada">
        {depois ? (
          <div className="space-y-4">
            {depois.linhas.map((linha) => (
              <p key={linha} className="text-[0.9375rem] text-steel">
                {linha}
              </p>
            ))}
            <div className="flex justify-end">
              <Button onClick={continuar}>Continuar</Button>
            </div>
          </div>
        ) : null}
      </Dialog>
    </>
  );
}
