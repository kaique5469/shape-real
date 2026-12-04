"use client";

import { useEffect, useId, useRef, useState } from "react";
import { MessageCircle, MessageSquareText, Smartphone } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { DeliveryLine, StatusRegion } from "@/components/delivery-status";
import { Alert, Button, Dialog, Skeleton, Textarea } from "@/components/ui";
import { reportError, type FichaLinkWhere } from "@/lib/analytics";
import { useApp } from "@/lib/app-context";
import { fichaDeliveryLines, prepStatusText, TEXTO_REGISTRO_FICHA_FALHOU, type PrepVia } from "@/lib/domain/delivery";
import { firstName, fmtDayMonth, waLink } from "@/lib/domain/format";
import { limparRecado, RECADO_MAX } from "@/lib/domain/recado";
import type { Profile } from "@/lib/domain/types";
import { useFichaDelivery, useFichaLink, type FichaLinkEstado, type FichaLinkToque } from "@/lib/use-ficha-link";

/** Envio da ficha por link e a situação do envio (U2b; hooks em @/lib/use-ficha-link). */
export { useFichaDelivery, useFichaLink };

/**
 * Aluno → personal (pendência, estado de cada treino e o envio): em send-to-coach.tsx desde a rodada 3 (Fundação).
 * Reexportados aqui para nenhum importador mudar.
 */
export { SendToCoach, usePendingWorkouts, useSessionDelivery, type EnvioVia, type PendingWorkouts, type TreinoPreparado } from "@/components/send-to-coach";

/**
 * Texto do `role="status"` depois do toque no envio da ficha: o que o aparelho viu ("Envio iniciado às …", "Mensagem
 * copiada às …") ou, se o registro não gravou (R4-03 3), TEXTO_REGISTRO_FICHA_FALHOU. null antes do toque.
 */
export function textoDoToqueDaFicha(toque: FichaLinkToque | null, alunoFirst: string): string | null {
  if (!toque) return null;
  return toque.registrado ? prepStatusText(toque.via, toque.at, alunoFirst, "personal") : TEXTO_REGISTRO_FICHA_FALHOU;
}

/** Ícone da linha de estado do toque: o do canal; com o registro falhando, o de "pendente" (nada foi registrado). */
export function iconeDoToqueDaFicha(toque: FichaLinkToque | null): "copia" | "whatsapp" | "pendente" {
  if (toque && !toque.registrado) return "pendente";
  return toque?.via === "copy" ? "copia" : "whatsapp";
}

/**
 * Personal → celular do aluno. Monta um link com a ficha ativa e a dieta (`useFichaLink`); o aluno abre e passa a
 * treinar pelo app no próprio celular, sem cadastro. O toque grava o registro único do envio
 * (`sr:sent:{aluno}:ficha`, com as versões que foram) e o diálogo mostra o que o aparelho viu: "Envio iniciado",
 * "Mensagem copiada", nunca que a mensagem saiu ou chegou (U2 §3.5 personal 1–2).
 * `showLines="page"`: uma linha de situação sob o botão (M da U2 §3.3), ligada a ele por `aria-describedby`.
 * `open`/`onOpenChange` + `hideTrigger`: o diálogo aberto por outra tela (passo "Enviar a ficha" dos próximos passos).
 * Decisão 1 (rodada 4), modo local: "Escrever um recado (opcional)". O recado fica no registro do aluno neste aparelho
 * (`recadoParaAluno`) e vai em todo envio (aqui, na barra do editor e na Dieta) até o personal tirar. `onProfileChange`
 * recebe o registro salvo: quem chama troca o aluno que tem em memória (senão uma gravação seguinte, feita a partir do
 * registro de antes, apagaria o recado).
 */
export function SendToStudent({
  student,
  where,
  showLines = "none",
  disabled,
  className,
  variant = "secondary",
  version = 0,
  onSent,
  open: openProp,
  onOpenChange,
  hideTrigger = false,
  onProfileChange,
}: {
  student: Profile;
  /** Medição (`ficha_link_sent.where`). */
  where: FichaLinkWhere;
  showLines?: "page" | "none";
  disabled?: boolean;
  className?: string;
  variant?: "primary" | "secondary";
  /** Contador que sobe quando a ficha ou a dieta podem ter mudado fora daqui (relê a linha de situação). */
  version?: number;
  /** Depois do toque: canal e a hora gravada no registro. */
  onSent?: (via: PrepVia, at: string) => void;
  /** Diálogo controlado por quem chama (com `onOpenChange`). Sem a prop, o próprio botão abre. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Só o diálogo, sem o botão (quem chama tem o próprio gatilho). */
  hideTrigger?: boolean;
  /** O registro do aluno depois de salvar ou tirar o recado. */
  onProfileChange?: (p: Profile) => void;
}) {
  const { mode } = useApp();
  const [openState, setOpenState] = useState(false);
  const open = openProp ?? openState;
  const setOpen = (o: boolean) => {
    if (openProp === undefined) setOpenState(o);
    onOpenChange?.(o);
  };
  const [tick, setTick] = useState(0);
  /** Sobe a cada recado salvo ou tirado: o link é montado de novo com o registro atual. */
  const [recadoVersion, setRecadoVersion] = useState(0);
  const first = firstName(student.name);
  const { estado, erro, entrega, toque, aoEnviar } = useFichaLink(student, open, { where, version: recadoVersion });
  // `version` (contador de quem chama) e `tick` (toques aqui) só sobem: a soma muda sempre que um dos dois muda.
  const delivery = useFichaDelivery(student, version + tick);
  const lineId = useId();
  const pageLine = showLines === "page" && delivery ? fichaDeliveryLines(delivery, first) : null;
  const dialogLines = entrega ? fichaDeliveryLines(entrega, first) : null;
  // Enquanto o link é refeito depois de salvar ou tirar o recado, a lista e o recado continuam na tela (sem piscar e sem
  // perder o foco); só os botões de envio esperam o link novo. Ao fechar o diálogo, nada fica guardado.
  const [ultimo, setUltimo] = useState<FichaLinkEstado | null>(null);
  useEffect(() => {
    if (!open) setUltimo(null);
    else if (estado) setUltimo(estado);
  }, [open, estado]);
  const visivel = estado ?? (recadoVersion > 0 && !erro ? ultimo : null);
  const empty = visivel && !visivel.programa && !visivel.dieta;

  function sent(via: PrepVia) {
    const t = aoEnviar(via);
    // Registro que não gravou (R4-03 3): nada mudou no aparelho; quem chama não ouve "enviado".
    if (!t || !t.registrado) return;
    setTick((n) => n + 1);
    onSent?.(t.via, t.at);
  }

  return (
    <>
      {hideTrigger ? null : (
        <Button variant={variant} className={className} disabled={disabled} icon={<Smartphone className="size-4" />} onClick={() => setOpen(true)} aria-describedby={pageLine?.page ? lineId : undefined}>
          Enviar para o celular de {first}
        </Button>
      )}
      {!hideTrigger && pageLine?.page ? (
        <p className="mt-1.5 text-sm">
          <DeliveryLine id={lineId} icon={pageLine.pageIcon ?? "pendente"}>
            {pageLine.page}
          </DeliveryLine>
        </p>
      ) : null}
      <Dialog open={open} onClose={() => setOpen(false)} title={`Enviar para o celular de ${first}`}>
        <div className="space-y-4">
          <p className="text-[0.9375rem] text-steel">
            {first} abre o link no celular {student.sex === "F" ? "dela" : "dele"} e passa a treinar pelo app, sem cadastro. Depois de cada treino, {student.sex === "F" ? "ela" : "ele"} manda o resultado de volta e você registra no painel com um toque.
          </p>
          {erro ? <Alert tone="error">{erro}</Alert> : null}
          {!visivel && !erro ? <Skeleton className="h-24" /> : null}
          {visivel ? (
            <>
              <ul className="ruled rounded-[var(--radius-ficha)] border border-rule bg-chalk text-[0.9375rem]">
                <li className="flex justify-between gap-3 px-3 py-2">
                  <span className="text-steel">Ficha</span>
                  <span className="min-w-0 truncate text-right font-semibold">{visivel.programa?.name ?? "nenhuma ativa"}</span>
                </li>
                <li className="flex justify-between gap-3 px-3 py-2">
                  <span className="text-steel">Dieta</span>
                  <span className="min-w-0 truncate text-right font-semibold">{visivel.dieta?.name ?? "não enviada"}</span>
                </li>
              </ul>
              {empty ? (
                <Alert tone="warn">Monte a ficha ou a dieta de {first} antes de enviar.</Alert>
              ) : (
                <>
                  {mode === "local" ? (
                    <RecadoDoEnvio
                      student={student}
                      recado={visivel.recado}
                      first={first}
                      onSalvo={(p) => {
                        setRecadoVersion((n) => n + 1);
                        onProfileChange?.(p);
                      }}
                    />
                  ) : null}
                  {/* Situação de antes do toque: manchete (com ícone) e detalhe, no máximo duas linhas. Depois do toque
                      sai de cena: "ainda não foi para o app" ao lado de "Envio iniciado" se contradizia. */}
                  {!toque && dialogLines?.dialog.length ? (
                    <div className="space-y-1 text-sm">
                      <DeliveryLine icon={dialogLines.dialogIcon ?? "pendente"}>{dialogLines.dialog[0]}</DeliveryLine>
                      {/* Alinhado ao texto da manchete (ícone de 1,05em + o vão da DeliveryLine). */}
                      {dialogLines.dialog[1] ? <p className="pl-[calc(1.05em+0.375rem)] text-steel">{dialogLines.dialog[1]}</p> : null}
                    </div>
                  ) : null}
                  {/* Link refeito depois de salvar ou tirar o recado: os botões esperam o link novo (o de antes levaria o
                      recado de antes). */}
                  {estado ? (
                    <>
                      <div>
                        <div className="flex flex-wrap gap-2">
                          <a
                            href={waLink(estado.texto, student.phone)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => sent("whatsapp")}
                            className="inline-flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[6px] bg-plate-green px-4 font-semibold text-white hover:bg-plate-green-ink"
                          >
                            <MessageCircle className="size-4" aria-hidden /> Enviar no WhatsApp
                          </a>
                          <CopyButton text={estado.texto} onCopied={() => sent("copy")} />
                        </div>
                        {/* Montada junto com os botões, antes de qualquer toque; só o texto muda. */}
                        <StatusRegion className="mt-2" text={textoDoToqueDaFicha(toque, first)} icon={iconeDoToqueDaFicha(toque)} />
                      </div>
                      {/* R3-17: o que vai no link e quem consegue ler (com o recado, "e o seu recado"). */}
                      <p className="text-sm text-steel">{estado.aviso}</p>
                    </>
                  ) : (
                    <Skeleton className="h-11" />
                  )}
                  <p className="text-sm text-steel">Mudou a ficha ou a dieta? Envie de novo: o celular de {first} atualiza, e os treinos já registrados continuam lá.</p>
                </>
              )}
            </>
          ) : null}
        </div>
      </Dialog>
    </>
  );
}

/**
 * Recado do personal no envio (decisão 1, rodada 4). Fechado: "Escrever um recado (opcional)" ou o recado guardado com
 * "Editar recado" e "Tirar recado". Aberto: campo de até RECADO_MAX caracteres com contador. Salvar grava no registro do
 * aluno neste aparelho (`recadoParaAluno`, com a data de agora) e o link é refeito; o recado não entra na mensagem do
 * WhatsApp (só no pacote). Texto digitado: `ph-no-capture` no campo e no texto mostrado, e nada disso vai para a medição.
 * Nunca chama o recado de revisão ou aprovação: é só um recado.
 */
export function RecadoDoEnvio({ student, recado: doLink, first, onSalvo }: { student: Profile; recado: { at: string; texto: string } | null; first: string; onSalvo: (p: Profile) => void }) {
  const { repo } = useApp();
  // O que está guardado: o que foi no link montado e, logo depois de salvar ou tirar, o que acabou de ser gravado (o link
  // novo chega em seguida com o mesmo recado).
  const [recado, setRecado] = useState(doLink);
  useEffect(() => setRecado(doLink), [doLink]);
  const [editando, setEditando] = useState(false);
  const [texto, setTexto] = useState("");
  const [busy, setBusy] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const campoId = useId();
  const contadorId = useId();
  const acao = useRef<HTMLButtonElement>(null);
  /** Depois de abrir o campo: foco nele; depois de salvar, tirar ou cancelar: foco no botão que fica. */
  const [foco, setFoco] = useState<"campo" | "acao" | null>(null);
  useEffect(() => {
    if (foco === "campo") document.getElementById(campoId)?.focus();
    if (foco === "acao") acao.current?.focus();
    if (foco) setFoco(null);
  }, [foco, campoId]);

  const limpo = limparRecado(texto);

  async function gravar(novo: { at: string; texto: string } | null) {
    setBusy(true);
    setErro(null);
    try {
      // Do aparelho, não do `student` de quem chama: outra tela pode ter mudado o registro desde que este abriu.
      const atual = (await repo.getProfile(student.id).catch(() => null)) ?? student;
      const { recadoParaAluno: _antes, ...sem } = atual;
      void _antes;
      const salvo = await repo.saveProfile(novo ? { ...sem, recadoParaAluno: novo } : sem);
      setRecado(novo);
      setEditando(false);
      setStatus(novo ? `Recado salvo. Ele vai junto no link para ${first}.` : "Recado tirado. O próximo envio vai sem recado.");
      setFoco("acao");
      onSalvo(salvo);
    } catch (e) {
      // Só o tipo do erro: o recado (texto digitado) nunca sai daqui.
      reportError(new Error(e instanceof Error ? e.name : "Error"), "envio:recado");
      setErro("Não deu para salvar o recado neste aparelho. Tente de novo.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="ph-no-capture space-y-2">
      {editando ? (
        <div className="space-y-2">
          <label htmlFor={campoId} className="block text-sm font-semibold text-iron">
            Recado para {first}
          </label>
          <Textarea
            id={campoId}
            value={texto}
            maxLength={RECADO_MAX}
            rows={3}
            className="min-h-24"
            aria-describedby={contadorId}
            onChange={(e) => setTexto(e.target.value.slice(0, RECADO_MAX))}
          />
          <p id={contadorId} className="num text-xs text-steel">
            {texto.length} de {RECADO_MAX} caracteres
          </p>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" className="flex-1" loading={busy} disabled={!limpo} onClick={() => limpo && void gravar({ at: new Date().toISOString(), texto: limpo })}>
              Salvar recado
            </Button>
            <Button
              variant="ghost"
              className="flex-1"
              disabled={busy}
              onClick={() => {
                setEditando(false);
                setErro(null);
                setFoco("acao");
              }}
            >
              Cancelar
            </Button>
          </div>
        </div>
      ) : recado ? (
        <div className="space-y-2 rounded-[var(--radius-ficha)] border border-rule bg-paper px-3 py-2">
          <p className="text-sm">
            <span className="font-semibold">Seu recado ({fmtDayMonth(recado.at)}), vai junto no link:</span> <span className="break-words">{recado.texto}</span>
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              ref={acao}
              variant="secondary"
              className="flex-1 whitespace-nowrap"
              disabled={busy}
              onClick={() => {
                setTexto(recado.texto);
                setStatus(null);
                setEditando(true);
                setFoco("campo");
              }}
            >
              Editar recado
            </Button>
            <Button variant="ghost" className="flex-1 whitespace-nowrap" loading={busy} onClick={() => void gravar(null)}>
              Tirar recado
            </Button>
          </div>
        </div>
      ) : (
        <Button
          ref={acao}
          variant="ghost"
          className="w-full justify-start px-3"
          icon={<MessageSquareText className="size-4 shrink-0" aria-hidden />}
          onClick={() => {
            setTexto("");
            setStatus(null);
            setEditando(true);
            setFoco("campo");
          }}
        >
          Escrever um recado (opcional)
        </Button>
      )}
      {erro ? <Alert tone="error">{erro}</Alert> : null}
      <div role="status" className="text-sm text-steel empty:hidden">
        {status}
      </div>
    </div>
  );
}
