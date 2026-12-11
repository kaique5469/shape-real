"use client";

import { LetraDoTreino } from "@/components/treino-visual";
import { corDaSessao } from "@/lib/ui/cor-do-treino";
import { useMemo, useState } from "react";
import { ChevronDown, Download, Info, Trash2 } from "lucide-react";
import { DeliveryLine, StatusRegion } from "@/components/delivery-status";
import { RecordMark } from "@/components/record-mark";
import { SendToCoach } from "@/components/send-to-coach";
import { Alert, Button, Dialog, Empty, LinkButton, Skeleton, cx } from "@/components/ui";
import { useApp } from "@/lib/app-context";
import { fmtNum, useLoad } from "@/lib/hooks";
import { completedSets, volumeDaSessao, weekStart } from "@/lib/domain/progression";
import { ehPorLado } from "@/lib/domain/format-scheme";
import { nomeComTroca } from "@/lib/domain/format";
import { completudeLinha, duracaoDoTreino, duracaoTexto } from "@/lib/domain/session-time";
import { sessionDeliveryText, type SessionDelivery } from "@/lib/domain/delivery";
import { downloadText } from "@/lib/domain/export";
import { sessionsToCsv } from "@/lib/domain/export-csv";
import { track } from "@/lib/analytics";
import type { Session } from "@/lib/domain/types";

const FEELING = ["", "Péssimo", "Ruim", "Ok", "Bom", "Ótimo"];

/**
 * Estado de envio por treino (U2 §3.2), só no aparelho do aluno com personal remoto no modo local (quem chama
 * decide; sem a prop, nada de envio aparece: personal, "Ver como aluno", aluno sozinho, nuvem).
 */
export interface HistoryDelivery {
  stateOf(id: string): SessionDelivery | null;
  /** Primeiro nome do personal ("Enviar de novo para Rafael"). */
  coachFirst: string;
  /** Depois de um toque de envio numa linha: quem chama relê o aparelho (estados e pendentes). */
  onResent(): void;
}

/**
 * Aluno sem treino no aparelho do personal (carona C2, R4-04 a). No modo local, o aparelho do personal só sabe o que
 * chegou por link (e o que ele mesmo registrou em "Ver como aluno"): não dá para afirmar que o aluno não treinou. A dica
 * de "Ver como aluno" só para o aluno de exemplo (`ehExemplo`): treino de teste no histórico de um aluno real contaria
 * como recebido. Na nuvem, os treinos registrados no app aparecem aqui, então o texto de antes vale.
 * Revisão das caronas: os treinos não aparecem sozinhos no modo local; entram quando o personal abre o link que o aluno
 * mandou (por WhatsApp ou qualquer app), por isso o texto diz isso em vez de "Quando {primeiro} mandar pelo WhatsApp".
 */
export function textoSemTreinoDoAluno({ mode, primeiro, exemplo }: { mode: "local" | "supabase"; primeiro: string; exemplo: boolean }): string {
  if (mode !== "local") return `${primeiro} ainda não registrou treino. Os treinos aparecem aqui assim que forem registrados no app.`;
  if (exemplo) return `Nenhum treino de ${primeiro} ainda. Toque em “Ver como aluno” para registrar um e ver como fica.`;
  return `Nenhum treino recebido de ${primeiro} ainda. Os treinos aparecem aqui quando você abrir o link que ${primeiro} mandar.`;
}

/**
 * Histórico vazio do aluno visto pelo personal (`editable` falso), pela mesma regra de `textoSemTreinoDoAluno`: aluno de
 * exemplo nunca manda treino, então sem "recebido".
 */
export function textoHistoricoVazioDoAluno(mode: "local" | "supabase", exemplo = false): string {
  if (mode !== "local") return "Este aluno ainda não registrou treinos.";
  return exemplo ? "Nenhum treino deste aluno ainda." : "Nenhum treino recebido deste aluno ainda.";
}

export function HistoryView({
  userId,
  editable,
  canExport,
  delivery,
  onDeleted,
  exemplo = false,
}: {
  userId: string;
  editable: boolean;
  canExport: boolean;
  delivery?: HistoryDelivery;
  /** Depois de excluir um treino (quem chama atualiza o que depende da lista, ex.: os pendentes de envio). */
  onDeleted?: () => void;
  /** Aluno de exemplo (`ehExemplo`) no aparelho do personal: o histórico vazio não fala em "recebido". */
  exemplo?: boolean;
}) {
  const { repo, mode } = useApp();
  const { data, loading, error, reload } = useLoad(() => repo.listSessions(userId), [userId, repo]);
  const [open, setOpen] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<Session | null>(null);

  const weeks = useMemo(() => {
    const map = new Map<string, Session[]>();
    for (const s of data ?? []) {
      const w = weekStart(s.startedAt);
      map.set(w, [...(map.get(w) ?? []), s]);
    }
    return [...map.entries()];
  }, [data]);

  if (loading) return <Skeleton className="h-64" />;
  if (error) return <Alert tone="error">{error}</Alert>;
  if (!data?.length)
    return (
      <Empty
        title="Nenhum treino registrado"
        body={editable ? "Quando você finalizar um treino, ele aparece aqui com cada série, carga e repetição." : textoHistoricoVazioDoAluno(mode, exemplo)}
        action={editable ? <LinkButton href="/hoje">Ir para o treino de hoje</LinkButton> : undefined}
      />
    );

  return (
    <div className="space-y-6">
      {canExport ? (
        <div className="flex justify-end">
          <Button
            variant="secondary"
            size="sm"
            icon={<Download className="size-4" />}
            onClick={() => {
              downloadText("historico-shape-real.csv", sessionsToCsv(data));
              track("export_downloaded", { kind: "sessions" });
            }}
          >
            Exportar planilha
          </Button>
        </div>
      ) : null}
      {weeks.map(([week, sessions]) => (
        <section key={week}>
          <h2 className="col-head mb-2 text-steel">
            Semana de {new Date(week + "T12:00:00").toLocaleDateString("pt-BR", { day: "2-digit", month: "long" })} · {sessions.length} treino{sessions.length > 1 ? "s" : ""}
          </h2>
          <ul className="space-y-2">
            {sessions.map((s) => {
              const isOpen = open === s.id;
              // Minutos, completude e volume pelas regras únicas (R3-4, R3-6 B), nunca fim − início, `sets.length` nem o
              // `volumeKg` gravado: "42 min ativos", "55 min (início ao fim)" (sessão antiga) e "1 de 24 séries (parcial)".
              const minutes = duracaoTexto(duracaoDoTreino(s));
              const series = completudeLinha(s);
              const pains = s.exercises.filter((e) => e.pain === true).length;
              const state = delivery?.stateOf(s.id) ?? null;
              const text = state && delivery ? sessionDeliveryText(state, delivery.coachFirst) : null;
              return (
                <li key={s.id} className="overflow-hidden rounded-[10px] folha">
                  {/* R4-17: a linha toda fora da captura automática, com ou sem dor. Dentro do botão, a linha "Dor marcada…"
                      muda a forma do que é tocado (um toque nela ou no ícone dela só existe quando houve dor). */}
                  <button onClick={() => setOpen(isOpen ? null : s.id)} aria-expanded={isOpen} className="ph-no-capture flex w-full items-center gap-3 px-4 py-3 text-left">
                    <LetraDoTreino cor={corDaSessao(s, null)} letra={s.dayKey ?? "L"} tamanho="sm" className="h-10 min-w-9 text-[1.375rem]" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-bold leading-snug text-pretty">{s.dayTitle?.trim() || (s.dayKey ? `Treino ${s.dayKey}` : "Treino livre")}</span>
                      <span className="num block text-xs text-steel">
                        {new Date(s.startedAt).toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "short" })}
                        {minutes ? ` · ${minutes}` : ""}
                        {series ? ` · ${series}` : ""} · {fmtNum(volumeDaSessao(s), 0)} kg
                        {s.feeling ? ` · ${FEELING[s.feeling]}` : ""}
                        {/* Recorde na linha de baixo (revisão final de 11/12): o título fica com a largura toda e quebra em vez de cortar. */}
                        {s.prs.length ? <RecordMark count={s.prs.length} compact className="ml-1.5 align-[-0.2em]" /> : null}
                      </span>
                      {/* Dor marcada (R3-7): texto com ícone, dentro do botão (entra no nome acessível da linha). */}
                      {pains ? (
                        <span className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-iron">
                          <span className="sr-only">, </span>
                          <Info className="size-3.5 shrink-0 text-info-ink" aria-hidden />
                          {pains === 1 ? "Dor marcada em 1 exercício" : `Dor marcada em ${pains} exercícios`}
                        </span>
                      ) : null}
                      {/* Linha curta do envio: dentro do botão, entra no nome acessível ("…, Envio iniciado · 23/11"). */}
                      {text?.short ? (
                        <DeliveryLine icon={text.icon} className="mt-0.5 text-xs">
                          <span className="sr-only">, </span>
                          {text.short}
                        </DeliveryLine>
                      ) : null}
                    </span>
                    <ChevronDown className={cx("size-5 shrink-0 text-steel transition-transform", isOpen && "rotate-180")} aria-hidden />
                  </button>
                  {isOpen ? (
                    <div className="border-t border-rule">
                      <table className="num w-full text-sm">
                        <tbody className="ruled">
                          {s.exercises.map((e) => (
                            <tr key={e.uid} className="border-t border-rule first:border-0">
                              <td className="px-4 py-2 font-semibold">
                                {/* R4-10: exercício trocado no treino diz o da ficha ("Leg press 45° (no lugar de Agachamento livre)"). */}
                                {nomeComTroca(e)}
                                {s.prs.includes(e.exerciseId) ? <RecordMark variant="icon" className="ml-1.5 align-[-0.125em]" /> : null}
                                {e.pain === true ? (
                                  <span className="mt-0.5 flex items-center gap-1 text-xs text-iron">
                                    <Info className="size-3.5 shrink-0 text-info-ink" aria-hidden />
                                    Dor marcada
                                  </span>
                                ) : null}
                                {e.notes ? <span className="block text-xs font-normal text-steel">{e.notes}</span> : null}
                              </td>
                              <td className="px-4 py-2 text-right text-steel">
                                {/* Exercício que ficou só pela dor (parou antes da 1ª série): diz isso, nunca uma célula vazia. */}
                                {completedSets(e).length ? (
                                  <>
                                    {completedSets(e)
                                      .map((x) => (x.loadKg ? `${fmtNum(x.loadKg)}×${x.reps}` : `${x.reps}`))
                                      .join(" · ")}
                                    {e.unit === "seg" ? " seg" : e.unit === "min" ? " min" : ""}
                                    {/* R4-11 b: unilateral, as repetições (ou segundos) são de cada lado. */}
                                    {ehPorLado(e.exerciseId, e.unit) ? " (por lado)" : ""}
                                  </>
                                ) : (
                                  "Sem série feita"
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {s.note ? <p className="border-t border-rule px-4 py-2 text-sm text-steel">“{s.note}”</p> : null}
                      {text || editable ? (
                        <div className="border-t border-rule px-4 py-3">
                          {/* Texto longo do envio: região viva, para o novo estado ser anunciado depois do toque. */}
                          {text ? <StatusRegion text={text.long} icon={text.icon} /> : null}
                          {/* Reenvio à esquerda; "Excluir treino" (destrutivo) do lado oposto, mesmo quando a linha quebra. */}
                          <div className={cx("flex flex-wrap items-center gap-2", text && "mt-3")}>
                            {text && delivery ? (
                              <SendToCoach sessions={[s]} where="historico_item" variant="secondary" size="md" label={text.actionLabel} onSent={() => delivery.onResent()} />
                            ) : null}
                            {editable ? (
                              <Button
                                size="md"
                                variant="ghost"
                                // `!`: no CSS do Tailwind o text-iron do ghost viria depois do text-danger (ordem alfabética).
                                className="ml-auto text-danger! hover:bg-danger-surface"
                                icon={<Trash2 className="size-4" aria-hidden />}
                                onClick={() => setConfirm(s)}
                              >
                                Excluir treino
                              </Button>
                            ) : null}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <Dialog open={Boolean(confirm)} onClose={() => setConfirm(null)} title="Excluir treino?">
        <p className="text-[0.9375rem] text-steel">As séries deste treino saem do histórico e dos gráficos. Não dá para desfazer.</p>
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setConfirm(null)}>
            Cancelar
          </Button>
          <Button
            variant="danger"
            onClick={async () => {
              if (confirm) await repo.deleteSession(confirm.id);
              setConfirm(null);
              void reload();
              onDeleted?.();
            }}
          >
            Excluir
          </Button>
        </div>
      </Dialog>
    </div>
  );
}
