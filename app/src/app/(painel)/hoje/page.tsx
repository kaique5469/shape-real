"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CalendarClock, CalendarX, Check, ChevronDown, CircleCheck, MessageCircle, Play, Plus } from "lucide-react";
import { BackupReminder } from "@/components/backup-reminder";
import { ColarLink } from "@/components/colar-link";
import { FichaDay } from "@/components/ficha";
import { InstallCard } from "@/components/pwa";
import { RecordMark } from "@/components/record-mark";
import { DeliveryLine } from "@/components/delivery-status";
import { SendToCoach, usePendingWorkouts } from "@/components/send-to-coach";
import { TargetsList } from "@/components/views/diet-read";
import { estimateDayMinutes } from "@/lib/domain/duracao";
import { Alert, Button, Empty, LinkButton, Panel, Skeleton, cx } from "@/components/ui";
import { BarraDaSemana, CampoDoTreino, LetraDoTreino, SeletorDeDia } from "@/components/treino-visual";
import { Anilha } from "@/components/pecas/anilha";
import { Corpo } from "@/components/pecas/corpo";
import { corDaSessao, corDoDia, type CorDoTreino } from "@/lib/ui/cor-do-treino";
import { corpoNoCampo, partesAcesas, rotuloDoCorpo, sexoDoCorpo, vistaDoTreino } from "@/lib/ui/corpo";
import { getExercise } from "@/lib/domain/exercises";
import { track } from "@/lib/analytics";
import { useApp } from "@/lib/app-context";
import {
  acaoDoConvite,
  avisoDePausa,
  coachContact,
  dispensarRetomar,
  fmtDate,
  fmtNum,
  linhaDoRecado,
  mostraRetomar,
  mostraSemanasSeguidas,
  nextDayKey,
  recentRecords,
  relativeDay,
  retomarDispensadoPara,
  TEXTO_RETOMAR,
  treinoDeHoje,
  ultimoTreinoId,
  ultimoTreinoParcial,
  useLoad,
  volumeDaSemana,
  weekGoal,
} from "@/lib/hooks";
import { lembreteDeCopia, type DeliveryIcon } from "@/lib/domain/delivery";
import { weekStart, weekStreak } from "@/lib/domain/progression";
import { parciaisNaSemana, textoParciais } from "@/lib/domain/session-time";
import { targetsForProfile } from "@/lib/domain/metas-nutricao";
import { firstName, programValidity } from "@/lib/domain/format";
import { useAI } from "@/lib/ai/client";
import { validityIcon, validityTone } from "@/lib/ui/tone";
import { draftProgressText, readDraftInfo, type DraftInfo } from "@/lib/workout-draft";
import { hrefTreino } from "@/lib/rotas";

const WEEK = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

export default function HojePage() {
  return (
    <Suspense>
      <Hoje />
    </Suspense>
  );
}

function Hoje() {
  const { user, repo, mode, returnTo } = useApp();
  const ai = useAI(mode === "supabase");
  const params = useSearchParams();
  const { data, loading, error } = useLoad(async () => {
    const [programs, sessions, coach, diet] = await Promise.all([repo.listPrograms(user!.id), repo.listSessions(user!.id), repo.getCoach(user!.id), repo.getDiet(user!.id)]);
    // O vínculo só traz id e nome; telefone e CREF vêm do cadastro do personal guardado neste aparelho.
    const coachProfile = coach && repo.mode === "local" ? await repo.getProfile(coach.id).catch(() => null) : null;
    return { program: programs.find((p) => p.active) ?? null, sessions, coach, coachProfile, diet };
  }, [user?.id, repo]);
  const [chosen, setChosen] = useState<string | null>(null);
  const [sentTick, setSentTick] = useState(0);
  // sentTick faz reler o que já foi enviado depois de um envio.
  const { toSend: pending, prepared, declareSent, dismiss } = usePendingWorkouts(data?.sessions, sentTick);
  // Depois de um toque, o envio continua montado mesmo sem pendentes: a cópia deixa o diálogo aberto com
  // "Mensagem copiada às …", e a faixa sumir no meio fecharia o diálogo junto (mesma regra do Histórico).
  const [sentNow, setSentNow] = useState(false);
  // Resultado de "Já enviei" e "Dispensar" na linha dos copiados (R3-3): a linha some, a região de status fica.
  const [envioStatus, setEnvioStatus] = useState<{ text: string; icon?: DeliveryIcon } | null>(null);
  const envioRef = useRef<HTMLDivElement>(null);
  // Convite de retomar (7 a 13 dias) dispensado para a pausa atual (id do último treino), lido deste aparelho.
  const [retomarDispensado, setRetomarDispensado] = useState<string | null>(() => (user ? retomarDispensadoPara(user.id) : null));
  const proximoRef = useRef<HTMLElement>(null);
  // Treino começado e ainda não finalizado (fica guardado no aparelho).
  const [ongoing, setOngoing] = useState<DraftInfo | null>(null);
  useEffect(() => {
    if (user) setOngoing(readDraftInfo(user.id));
  }, [user]);

  const stats = useMemo(() => {
    if (!data) return null;
    const now = new Date();
    const thisWeek = weekStart(now.toISOString());
    const weekSessions = data.sessions.filter((s) => weekStart(s.startedAt) === thisWeek).sort((a, b) => a.startedAt.localeCompare(b.startedAt));
    const doneDays = new Set(weekSessions.map((s) => (new Date(s.startedAt).getDay() + 6) % 7));
    // Fase 2 do redesenho (11/12): cada treino da semana entra na barra como a anilha do dia treinado.
    const semanaCores = weekSessions.map((s) => corDaSessao(s, data.program));
    const diaDaSemana = new Map<number, { cor: CorDoTreino; letra: string }>();
    for (const s of weekSessions) diaDaSemana.set((new Date(s.startedAt).getDay() + 6) % 7, { cor: corDaSessao(s, data.program), letra: s.dayKey ? s.dayKey.slice(0, 2) : "L" });
    const ultima = weekSessions[weekSessions.length - 1];
    const novaHoje = Boolean(ultima && new Date(ultima.startedAt).toDateString() === now.toDateString());
    const month = data.sessions.filter((s) => now.getTime() - new Date(s.startedAt).getTime() < 30 * 86_400_000).length;
    // Cada recorde com a série que bateu a marca (a mesma do resumo do treino).
    const prs = recentRecords(data.sessions, 5);
    // R3-8: pausa (7 a 13 dias = convite de retomar; 14 ou mais = aviso de volta de sempre), treino já registrado hoje
    // e último treino parcial. Tudo no fuso do aparelho.
    const pausa = avisoDePausa(data.sessions, now);
    return {
      doneDays,
      semanaCores,
      diaDaSemana,
      novaHoje,
      streak: weekStreak(data.sessions),
      month,
      // Volume pela convenção única (volumeDaSessao): o volumeKg gravado é só cache (R3-6 B).
      weekVolume: volumeDaSemana(data.sessions, now),
      prs,
      pausa,
      back: pausa?.tipo === "volta" ? pausa.texto : null,
      ultimoId: ultimoTreinoId(data.sessions),
      hojeReg: treinoDeHoje(data.sessions, data.program, now),
      parcial: ultimoTreinoParcial(data.sessions, data.program, now),
      // "2 de 4 · 1 parcial" em "Sua semana" (R3-4 item 2): só com plannedSets e menos da metade das séries.
      parciaisSemana: textoParciais(parciaisNaSemana(data.sessions, now)),
    };
  }, [data]);

  if (loading) return <LoadingHoje />;
  if (error || !data || !stats) return <Alert tone="error">{error ?? "Erro ao carregar."}</Alert>;

  const first = user!.name.split(" ")[0];
  const hour = new Date().getHours();
  const hello = hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite";
  // Metas da dieta salva (inclusive a enviada pelo personal) têm prioridade sobre o cálculo automático.
  const targets = data.diet?.targets ?? targetsForProfile(user!);
  const program = data.program;
  const dayKey = program ? (chosen ?? nextDayKey(program, data.sessions)) : null;
  const day = program?.days.find((d) => d.key === dayKey) ?? program?.days[0];
  const today = (new Date().getDay() + 6) % 7;
  const coachName = data.coach?.name && data.coach.name !== "Personal" ? data.coach.name : null;
  const coachFirst = coachName?.split(" ")[0] ?? null;
  const fromCoach = program && program.createdBy !== user!.id ? (coachName ? `ficha de ${coachName}` : "ficha do seu personal") : null;
  const validity = program ? programValidity(program.createdAt, program.durationWeeks) : null;
  const corDia = program && day ? corDoDia(program.days, day.key) : null;
  // R3 do "Chão de academia": o corpo do dia, com os músculos do treino acesos na tinta do campo (exercícios da
  // biblioteca; os criados pela pessoa sem grupo conhecido ficam de fora). Sem músculo que acenda (só cardio, dia
  // vazio): sem figura, e a letra moldada volta ao fundo do campo.
  const exerciciosDoDia = day ? day.exercises.map((e) => getExercise(e.exerciseId)).filter((e) => e !== undefined) : [];
  const acesasDoDia = partesAcesas(exerciciosDoDia);
  const rotuloCorpo = day ? rotuloDoCorpo(day.key, exerciciosDoDia) : null;
  const corpoDia =
    corDia && day && acesasDoDia.size && rotuloCorpo
      ? { lado: vistaDoTreino(exerciciosDoDia), ...corpoNoCampo(acesasDoDia, corDia), rotulo: rotuloCorpo }
      : null;
  const veuDoCampo = corDia?.tinta === "white" ? "bg-black/20" : "bg-black/[0.07]";
  const vIcon = validityIcon(validity);
  const VIcon = vIcon === "CalendarX" ? CalendarX : vIcon === "CalendarClock" ? CalendarClock : null;
  // Meta da semana: a mesma conta de /alunos (segunda a domingo ÷ dias da ficha ativa ou do perfil).
  const week = weekGoal(data.sessions, program?.daysPerWeek, user!.daysPerWeek);
  // Personal que acompanha: o do link (nome, telefone e CREF do pacote) ou o vinculado neste aparelho.
  const contact = coachContact(user!.remoteCoach, data.coachProfile ?? (data.coach ? { id: data.coach.id, name: data.coach.name } : null));
  // Aviso de volta depois de pausa: junto do "Começar treino" quando há treino montado; senão, no card da semana.
  const backInCard = Boolean(program && day && day.exercises.length);
  // R3-8: convite de retomar (7 a 13 dias), sem culpa e dispensável. Fica no mesmo lugar do aviso de volta.
  const retomar = mostraRetomar(stats.pausa, stats.ultimoId, retomarDispensado);
  const hojeReg = stats.hojeReg;
  // R3-3: linha discreta só para os treinos COPIADOS, sem "Já enviei" e sem dispensa depois da cópia. O envio iniciado
  // no WhatsApp não cobra aqui (o Histórico mostra o estado de cada treino). Dispensar nunca vira confirmação.
  const lembrete = lembreteDeCopia(prepared.map((p) => ({ id: p.session.id, via: p.via, at: p.at })));
  const copiados = lembrete ? prepared.filter((p) => lembrete.ids.includes(p.session.id)).map((p) => p.session) : [];
  const coachFirstEnvio = user!.remoteCoach ? firstName(user!.remoteCoach.name) : "seu personal";

  function dispensarConvite() {
    if (stats?.ultimoId) dispensarRetomar(user!.id, stats.ultimoId);
    setRetomarDispensado(stats?.ultimoId ?? null);
    // O botão some: o foco vai para o card que mostrava o convite (nunca para o fim da página).
    proximoRef.current?.focus();
  }

  /** "Já enviei" (declaração da pessoa, nunca "recebido") e "Dispensar": a linha some e o resultado fica na região de status. */
  function responderLembrete(acao: "enviei" | "dispensar") {
    if (!lembrete) return;
    const n = lembrete.ids.length;
    const ok = acao === "enviei" ? declareSent(lembrete.ids) : dismiss(lembrete.ids);
    if (!ok) {
      setEnvioStatus({ text: "Não deu para registrar neste aparelho. Tente de novo.", icon: "pendente" });
      return;
    }
    // Rodada 4 (R4-06 d): só depois de gravar, nunca em "Ver como aluno". "Dispensar" nunca vira "ja_enviei". Só a
    // resposta, o lugar e quantos treinos: nada do treino, do personal ou da data.
    if (!returnTo) track("treinos_send_confirmed", { resposta: acao === "enviei" ? "ja_enviei" : "dispensar", where: "hoje", n });
    setEnvioStatus(
      acao === "enviei"
        ? { text: `Você marcou: já enviei. Se ${coachFirstEnvio} não recebeu, envie de novo pelo Histórico.`, icon: "whatsapp" }
        : { text: `Lembrete dispensado. ${n === 1 ? "O treino continua" : "Os treinos continuam"} no Histórico.` },
    );
    envioRef.current?.focus();
  }

  // R4-13: "ajustar a rotina?" com caminho. Com personal e telefone, a conversa com ele; sozinho, a própria ficha. Sem evento.
  const acaoConvite = retomar ? acaoDoConvite(contact, program?.id ?? null, Boolean(returnTo)) : null;
  const linkConvite = "inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-semibold text-plate-blue-ink underline-offset-2 hover:underline";
  const convite = retomar ? (
    <div className="space-y-1">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm leading-snug text-pretty text-iron">{TEXTO_RETOMAR}</p>
        <Button variant="ghost" size="sm" className="-my-1 shrink-0" aria-label="Dispensar o convite para retomar" onClick={dispensarConvite}>
          Dispensar
        </Button>
      </div>
      {acaoConvite?.tipo === "whatsapp" ? (
        <a href={acaoConvite.href} target="_blank" rel="noopener noreferrer" data-convite="whatsapp" className={linkConvite}>
          <MessageCircle className="size-4 shrink-0" aria-hidden />
          {acaoConvite.rotulo}
        </a>
      ) : acaoConvite?.tipo === "ficha" ? (
        <Link href={acaoConvite.href} data-convite="ficha" className={linkConvite}>
          {acaoConvite.rotulo}
          <ArrowRight className="size-4 shrink-0" aria-hidden />
        </Link>
      ) : null}
    </div>
  ) : null;
  // Decisão 1 do dono: o recado do personal, no cartão dele (abaixo do próximo treino: o "Começar treino" vem antes).
  const recado = linhaDoRecado(user!.remoteCoach, contact?.name ?? null);

  return (
    <div className="space-y-6">
      {/* Sem sobretítulo: o título primeiro, a data embaixo (revisão final de 11/12). */}
      {/* R3: saudação numa linha só, com a data ao lado: o topo é do campo do treino (o "Começar treino" continua acima
          da dobra nos celulares baixos, RM-06). */}
      <header className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
        <h1 className="plate-type text-[1.875rem] leading-none text-balance sm:text-[2.75rem]">
          {hello}, {first}.
        </h1>
        <p className="text-sm font-semibold text-steel first-letter:uppercase">
          {new Date().toLocaleDateString("pt-BR", { weekday: "long" })}, {new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" })}
        </p>
      </header>

      {/* Computador (fase 2, 11/12): duas colunas. À esquerda, o treino e logo embaixo a semana (a barra que recebe a anilha
          do treino de hoje); à direita, recordes, dieta e o último treino. A ordem do HTML é a do celular. */}
      <div className="space-y-6 lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-start lg:gap-6 lg:space-y-0">
      <div className="min-w-0 space-y-6">

      {/* Os avisos de ?nova e ?ficha ficam logo DEPOIS do cartão principal (M-B, RM-06): antes dele, empurravam o
          "Começar treino" para trás do menu na primeira chegada (320×568, 360×612, 375×548). ?dieta e ?personal ficam aqui. */}
      {params.get("dieta") ? (
        <Alert tone="done">
          <strong>Dieta salva neste celular.</strong>{" "}
          <Link href="/dieta" className="font-semibold underline">
            Ver a dieta
          </Link>
        </Alert>
      ) : null}
      {params.get("personal") ? (
        <Alert tone="done">
          Você agora é aluno de <strong>{params.get("personal")}</strong>. Quando a ficha e a dieta forem enviadas, elas aparecem aqui.
        </Alert>
      ) : null}

      {ongoing ? (
        <section aria-label="Treino em andamento" className="flex flex-col gap-3 rounded-[8px] border-2 border-iron bg-paper p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="col-head text-iron">Treino em andamento</p>
            <p className="mt-1 truncate font-bold">{ongoing.dayKey ? `Treino ${ongoing.dayKey}${ongoing.dayTitle ? ` — ${ongoing.dayTitle}` : ""}` : "Treino livre"}</p>
            <p className="num text-sm text-steel">
              {draftProgressText(ongoing)} · iniciado {relativeDay(ongoing.startedAt)}. Ainda não está no histórico.
            </p>
          </div>
          <LinkButton href={ongoing.href} icon={<Play className="size-4" />} className="shrink-0">
            Continuar treino
          </LinkButton>
        </section>
      ) : null}

      {/* R3-8: treino já registrado hoje. O dia está fechado: o próximo aparece só como secundário (recolhido), sem
          empurrar outro treino e sem "Continuar" (a sessão já está salva; abrir /sessao de novo criaria outra). */}
      {hojeReg ? (
        <section aria-labelledby="treino-hoje" data-hoje="registrado" className="space-y-3 rounded-[8px] folha p-4">
          <div>
            {/* "Treino B registrado hoje · 1 de 24 séries" (a completude só com plannedSets, R3-4). */}
            <h2 id="treino-hoje" className="flex items-start gap-2 text-[1.0625rem] font-bold leading-snug">
              <CircleCheck className="mt-0.5 size-5 shrink-0 text-done-ink" aria-hidden />
              <span className="min-w-0">{hojeReg.linha}</span>
            </h2>
            {hojeReg.proximo ? <p className="mt-1 text-sm text-steel">{hojeReg.proximo}</p> : null}
            {/* O nome da ficha também aqui (correção da revisão): quem acabou de atualizar a ficha confirma no Hoje. */}
            {program ? (
              <p className="mt-1 text-sm text-steel">
                {program.name}
                {fromCoach ? ` · ${fromCoach}` : ""}
              </p>
            ) : null}
          </div>
          {program && day && day.exercises.length ? (
            <details className="group rounded-[6px] border border-rule">
              <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-2 px-3 text-[0.9375rem] font-semibold">
                Ver o próximo treino
                <ChevronDown className="size-4 text-steel transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <div className="space-y-3 border-t border-rule p-2">
                <FichaDay day={day} />
                <LinkButton href={`/sessao?p=${program.id}&d=${encodeURIComponent(day.key)}`} variant="secondary" className="w-full" icon={<Play className="size-4" />}>
                  Começar o treino {day.key} agora
                </LinkButton>
              </div>
            </details>
          ) : null}
        </section>
      ) : null}

      {/* Próximo treino: a ação principal do app fica no topo, sem rolar. Fase 2 do redesenho (11/12): o cartão é um campo
          inteiro na cor da anilha do dia (A 25 vermelho, B 20 azul, C 15 amarelo, D 10 verde, E 5 branco), com a letra
          moldada ao fundo. Textos de aviso e listas vão em folhas de papel sobre o campo. */}
      {hojeReg && program && day ? null : program && day ? (
        <CampoDoTreino
          cor={corDia!}
          molde={corpoDia ? undefined : day.key.slice(0, 3)}
          ref={backInCard ? proximoRef : undefined}
          tabIndex={backInCard ? -1 : undefined}
          aria-labelledby="proximo"
          className="-mx-4 space-y-4 px-4 pb-5 pt-4 sm:mx-0 sm:rounded-[10px] sm:px-5"
        >
          {/* R3 do "Chão de academia" (13/12, maquete al-t01): a anilha do dia, o nome do treino grande e, à direita, o
              corpo com os músculos do treino acesos na tinta do campo. O título continua "Próximo treino: Treino B — Costas…"
              para o leitor de tela (o mesmo da sessão). O seletor de dia desce para logo depois do botão: o próximo treino
              da ficha vem primeiro e trocar de dia continua a um toque. */}
          {/* O corpo ocupa a coluna da direita na altura do texto (posição absoluta): nunca empurra o botão para baixo nos
              celulares baixos; nos altos (700 px ou mais de tela), a figura ganha altura mínima. */}
          <div className={cx("grid gap-x-1", corpoDia && "grid-cols-[minmax(0,1fr)_5.5rem] min-[360px]:grid-cols-[minmax(0,1fr)_6.5rem] sm:grid-cols-[minmax(0,1fr)_8.5rem] [@media(min-height:700px)]:min-h-[13.5rem]")}>
            <div className="min-w-0">
              {/* A anilha ao lado da letra e da ficha; o nome do treino, grande, logo embaixo. */}
              <div className="flex items-center gap-3">
                <Anilha cor={corDia!} letra={day.key} className="size-16 drop-shadow-[0_6px_10px_rgb(0_0_0/0.3)] sm:size-20 [@media(min-height:700px)]:size-20" />
                <div className="min-w-0">
                  <h2 id="proximo" className="text-balance">
                    <span className="sr-only">Próximo treino: </span>
                    <span className={day.title ? "block text-[0.9375rem] font-extrabold uppercase tracking-[0.08em]" : "plate-type block text-[2.5rem] leading-[0.95] sm:text-[2.75rem]"}>
                      Treino {day.key}
                    </span>
                    {day.title ? (
                      <>
                        <span className="sr-only"> — </span>
                        <span className="sr-only">{day.title}</span>
                      </>
                    ) : null}
                  </h2>
                  <p className="text-sm font-semibold leading-snug opacity-90">
                    {program.name}
                    {fromCoach ? <span className="block">{fromCoach}</span> : null}
                  </p>
                </div>
              </div>
              {/* O nome do treino em tamanho de placa; o mesmo texto já está no título acima, para o leitor de tela. */}
              {day.title ? (
                <p aria-hidden className="plate-type mt-2.5 text-[2rem] leading-[0.95] text-balance [overflow-wrap:anywhere] min-[360px]:text-[2.25rem] sm:text-[2.75rem] min-[360px]:[@media(min-height:700px)]:text-[2.625rem]">
                  {day.title}
                </p>
              ) : null}
              {day.exercises.length || (validity && validity.state !== "ok") ? (
                <p className="mt-2 text-[0.9375rem] font-medium opacity-90">
                  {day.exercises.length ? (
                    <span className="num">
                      {day.exercises.length} {day.exercises.length === 1 ? "exercício" : "exercícios"} ·{" "}
                      <span className="whitespace-nowrap">cerca de {estimateDayMinutes(day)} min</span>
                    </span>
                  ) : null}
                  {validity && validity.state !== "ok" ? (
                    <>
                      {day.exercises.length ? " · " : null}
                      {/* Sobre o campo, o ícone vai na tinta do campo (o âmbar some no amarelo e no vermelho). */}
                      <span className="whitespace-nowrap font-semibold">
                        {VIcon ? <VIcon className="mr-1 inline-block size-4 align-[-0.1875rem]" aria-hidden /> : null}
                        {validity.label}
                      </span>
                    </>
                  ) : null}
                </p>
              ) : null}
            </div>
            {corpoDia ? (
              <div className="relative -mr-2 sm:mr-0">
                <Corpo
                  sexo={sexoDoCorpo(user!.sex)}
                  lado={corpoDia.lado}
                  cores={corpoDia.cores}
                  pele={corpoDia.pele}
                  contorno={corpoDia.contorno}
                  rotulo={corpoDia.rotulo}
                  alinhar="xMidYMax meet"
                  className="absolute inset-0 size-full"
                />
              </div>
            ) : null}
          </div>
          {day.exercises.length ? (
            <>
              <LinkButton
                href={`/sessao?p=${program.id}&d=${encodeURIComponent(day.key)}`}
                size="lg"
                variant={corDia!.superficie === "clara" ? "primary" : "inverse"}
                className="w-full text-[1.0625rem] font-bold"
                icon={<Play className="size-4 fill-current" />}
              >
                Começar treino {day.key}
              </LinkButton>
              {program.days.length > 1 ? (
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span aria-hidden className="text-sm font-semibold opacity-90">
                    Escolher dia
                  </span>
                  <SeletorDeDia dias={program.days} valor={day.key} onChange={setChosen} tinta={corDia!} />
                </div>
              ) : null}
              {stats.parcial || stats.back || convite ? (
                <div className="space-y-2 rounded-[6px] bg-paper px-3 py-3 text-iron">
                  {/* R3-8: último treino parcial (menos da metade das séries planejadas). "Escolher dia" já permite repetir. */}
                  {stats.parcial ? <p className="text-sm leading-snug text-pretty">{stats.parcial}</p> : null}
                  {stats.back ? <p className="text-sm leading-snug">{stats.back}</p> : null}
                  {convite}
                </div>
              ) : null}
              {/* Fechados, véus no tom do campo (as duas folhas brancas pesavam mais que o botão); abertos, folha de papel. */}
              <div className="space-y-2">
                <details className={cx("group overflow-hidden rounded-[8px] open:bg-paper open:text-iron", veuDoCampo)}>
                  <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-2 px-3 text-[0.9375rem] font-semibold">
                    Ver os exercícios
                    <ChevronDown className="size-4 opacity-75 transition-transform group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="border-t border-rule p-2">
                    <FichaDay day={day} />
                  </div>
                </details>
                {program.notes?.trim() ? (
                  <details className={cx("group rounded-[8px] px-3 text-[0.9375rem] open:bg-paper open:text-iron", veuDoCampo)}>
                    <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-2 font-semibold">
                      Orientações da ficha
                      <ChevronDown className="size-4 opacity-75 transition-transform group-open:rotate-180" aria-hidden />
                    </summary>
                    <p className="whitespace-pre-wrap pb-3 text-steel">{program.notes}</p>
                  </details>
                ) : null}
              </div>
              <div className="flex justify-center">
                <Link href="/sessao" className="inline-flex min-h-11 items-center rounded-[6px] px-3 text-sm font-semibold underline decoration-current/50 underline-offset-4 transition-colors duration-150 hover:decoration-current">
                  Prefiro um treino livre
                </Link>
              </div>
            </>
          ) : (
            <>
              {program.days.length > 1 ? <SeletorDeDia dias={program.days} valor={day.key} onChange={setChosen} tinta={corDia!} /> : null}
              <Alert tone="info">
              O treino {day.key} ainda não tem exercícios.{" "}
              {fromCoach ? "Seu personal ainda está montando esta parte da ficha." : (
                <Link href={hrefTreino(program.id)} className="font-semibold underline">
                  Adicionar exercícios
                </Link>
              )}
              </Alert>
            </>
          )}
        </CampoDoTreino>
      ) : (
        <Empty
          title={
            // Sem servidor, o app só sabe o que está neste aparelho: nunca afirma o que o personal fez ou deixou de fazer.
            data.coach
              ? mode === "local"
                ? `Nenhuma ficha ${coachFirst ? `de ${coachFirst}` : "do seu personal"} neste celular ainda`
                : "Seu personal ainda não enviou a ficha"
              : "Você ainda não tem ficha ativa"
          }
          body={
            data.coach
              ? mode === "local"
                ? `Quando a ficha ${coachFirst ? `de ${coachFirst}` : "do seu personal"} chegar pelo link, ela aparece aqui. Enquanto isso, você pode registrar um treino livre.`
                : `Quando ${coachName ?? "seu personal"} enviar a ficha, ela aparece aqui. Enquanto isso, você pode registrar um treino livre.`
              : ai.enabled
                ? "Monte uma ficha com IA em segundos, no sistema que você preferir, ou registre um treino livre."
                : "Monte sua ficha em um minuto, no sistema que você preferir, ou registre um treino livre."
          }
          action={
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2">
                {!data.coach ? (
                  <LinkButton href="/treinos/novo" icon={<Plus className="size-4" />}>
                    {ai.enabled ? "Montar ficha com IA" : "Montar ficha"}
                  </LinkButton>
                ) : null}
                <LinkButton href="/sessao" variant="secondary">
                  Treino livre
                </LinkButton>
              </div>
              {/* Ficha que chegou pelo WhatsApp e abriu fora do app (no iPhone, o Safari não divide os dados com o app). */}
              <ColarLink />
            </div>
          }
        />
      )}

      {/* Logo depois do cartão principal (Próximo treino, o de "registrado hoje" ou o estado sem ficha): o botão de
          começar fica acima da dobra e o aviso continua à vista, na sequência (RM-06). */}
      {params.get("nova") ? (
        <Alert tone="done">
          <strong>Sua ficha está pronta.</strong> No primeiro treino, escolha cargas em que sobrem 2 repetições — a partir daí o app sugere quando subir.
        </Alert>
      ) : null}
      {params.get("ficha") ? (
        <Alert tone="done">
          {/* Com o treino de hoje já registrado (R3-8), "Começar treino" fica recolhido no card: o aviso diz onde está
              (correção da revisão). */}
          <strong>Ficha salva neste celular.</strong>{" "}
          {hojeReg && program && day?.exercises.length ? "O próximo treino já é desta ficha: veja em “Ver o próximo treino”." : "Toque em “Começar treino” quando chegar na academia."} No fim,
          o app monta a mensagem para você mandar o treino a {user!.remoteCoach?.name.split(" ")[0] ?? "seu personal"}.
        </Alert>
      ) : null}

      {pending.length || sentNow ? (
        // Sem pendentes (logo depois do envio), a faixa some mas o mesmo nó continua montado ("contents", sem caixa
        // nem nome de região), para o diálogo do envio não fechar sozinho.
        // R3-3: banner forte só para "para enviar" (nenhum toque). Copiado ou envio iniciado não entra aqui.
        <section aria-label={pending.length ? "Treinos para enviar" : undefined} className={pending.length ? "flex flex-col gap-3 rounded-[8px] folha p-4 sm:flex-row sm:items-center sm:justify-between" : "contents"}>
          {pending.length ? (
            <div className="min-w-0">
              <h2 className="text-[0.9375rem] font-bold">{pending.length === 1 ? "1 treino ainda não enviado" : `${pending.length} treinos ainda não enviados`}</h2>
              <p className="text-sm text-steel">Mande para {coachFirstEnvio} acompanhar suas cargas e ajustar a ficha.</p>
            </div>
          ) : null}
          <SendToCoach
            sessions={pending}
            where="hoje"
            className="shrink-0"
            onSent={() => {
              setSentNow(true);
              setEnvioStatus(null);
              setSentTick((t) => t + 1);
            }}
          />
        </section>
      ) : null}

      {/* R3-3: copiados sem "Já enviei". Linha discreta, nunca cobrança: a pessoa declara, copia de novo ou dispensa. */}
      {lembrete ? (
        <section aria-label="Treinos copiados" className="space-y-2 rounded-[8px] folha px-4 py-3">
          <DeliveryLine icon="copia" className="text-[0.9375rem]">
            {lembrete.texto}
          </DeliveryLine>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={() => responderLembrete("enviei")}>
              Já enviei
            </Button>
            <SendToCoach
              sessions={copiados}
              where="hoje"
              // "Enviar de novo" (correção da revisão; a spec dizia "Copiar de novo"): o toque abre o diálogo de envio, com o
              // ícone de envio, e só lá a pessoa escolhe copiar ou WhatsApp. O rótulo diz o que o toque faz.
              label="Enviar de novo"
              variant="ghost"
              size="sm"
              onSent={() => {
                setEnvioStatus(null);
                setSentTick((t) => t + 1);
              }}
            />
            <Button variant="ghost" size="sm" aria-label="Dispensar o lembrete" onClick={() => responderLembrete("dispensar")}>
              Dispensar
            </Button>
          </div>
        </section>
      ) : null}
      {/* Sempre montada (o leitor de tela anuncia a mudança); vazia, fora do fluxo (sem abrir espaço entre os cards).
          Recebe o foco quando a linha some depois de "Já enviei" ou "Dispensar". */}
      <div ref={envioRef} tabIndex={-1} role="status" className={envioStatus ? "rounded-[6px]" : "sr-only"}>
        {envioStatus ? (
          envioStatus.icon ? (
            <DeliveryLine icon={envioStatus.icon} className="text-sm">
              {envioStatus.text}
            </DeliveryLine>
          ) : (
            <p className="text-sm text-steel">{envioStatus.text}</p>
          )
        ) : null}
      </div>

      {/* Quem acompanha: nome, CREF e o WhatsApp do personal. Fica abaixo do próximo treino, que segue sem rolar. */}
      {contact ? (
        <section aria-label="Seu personal" className={cx("flex flex-col gap-3 rounded-[8px] folha p-4 sm:flex-row sm:items-center sm:justify-between", recado && "sm:flex-wrap")}>
          <p className={cx("min-w-0 text-[0.9375rem] leading-snug", recado && "sm:flex-1")}>
            {contact.name ? (
              <>
                Acompanhamento de <strong className="font-semibold">{contact.name}</strong>
              </>
            ) : (
              "Com acompanhamento do seu personal"
            )}
            {/* No celular o CREF desce inteiro para a linha de baixo, em vez de quebrar depois do "·". */}
            {contact.credential ? (
              <span className="num block text-sm text-steel sm:inline sm:text-[0.9375rem]">
                <span className="hidden sm:inline"> · </span>
                <span className="sr-only sm:hidden"> · </span>
                {contact.credential}
              </span>
            ) : null}
          </p>
          {/* Decisão 1: texto digitado pelo personal. `ph-no-capture`: nada dele vai para a medição de uso. No celular, entre
              o nome e o botão (a ordem da leitura); a partir de 640 px, a linha inteira embaixo (order-last, basis-full).
              Palavra longa quebra sem empurrar a página para os lados. Nunca "revisado" nem promessa de revisão. */}
          {recado ? (
            <p data-recado className="ph-no-capture min-w-0 text-[0.9375rem] leading-snug text-pretty [overflow-wrap:anywhere] sm:order-last sm:basis-full">
              {recado}
            </p>
          ) : null}
          {contact.href ? (
            <a
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                if (!returnTo) track("student_coach_whatsapp_clicked", { where: "hoje", has_cref: Boolean(contact.credential) });
              }}
              className="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-[var(--radius-ficha)] border border-rule-strong bg-paper px-4 text-[0.9375rem] font-semibold hover:border-iron sm:w-auto"
            >
              <MessageCircle className="size-4 shrink-0" aria-hidden />
              <span className="truncate">{contact.cta}</span>
            </a>
          ) : null}
        </section>
      ) : (
        // Sem personal, o histórico só existe neste celular: a linha decide sozinha se aparece (14+ dias sem cópia).
        <BackupReminder where="hoje" />
      )}
      {/* Ficha nova reenviada pelo personal: no iPhone o link abre no Safari, então quem usa o app da tela de início
          cola aqui (com ficha ainda não recebida, o "Colar aqui" já está no estado vazio, lá em cima). */}
      {program && user!.remoteCoach && !returnTo ? <ColarLink className="-mt-3" /> : null}

      {/* Semana: com meta, "N de M" no lugar do volume; sem meta, o card de sempre. Nunca vermelho, nunca cobrança. */}
      <section
        ref={backInCard ? undefined : proximoRef}
        tabIndex={backInCard ? undefined : -1}
        aria-label={week.goal ? undefined : "Sua semana"}
        aria-labelledby={week.goal ? "sua-semana" : undefined}
        className="rounded-[10px] folha p-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          {week.goal ? (
            <h2 id="sua-semana" className="plate-type text-[1.375rem] leading-none">
              Sua semana
            </h2>
          ) : (
            <p aria-hidden className="plate-type text-[1.375rem] leading-none">
              Sua semana
            </p>
          )}
          {week.met ? (
            <p className="flex items-center gap-1.5 text-sm font-semibold text-iron">
              <Check className="size-4 shrink-0 text-done" aria-hidden />
              Meta da semana batida
            </p>
          ) : null}
        </div>
        {/* A semana é uma barra: cada treino entra como a anilha do dia treinado; com meta, as vagas tracejadas. */}
        <BarraDaSemana
          className="mt-2"
          feitos={stats.semanaCores}
          meta={week.goal}
          novaHoje={stats.novaHoje}
          rotulo={week.goal ? `${week.done} de ${week.goal} treinos na semana` : `${stats.semanaCores.length} ${stats.semanaCores.length === 1 ? "treino" : "treinos"} na semana`}
        />
        <ol className="mt-2 grid grid-cols-7 gap-1.5">
          {WEEK.map((w, i) => {
            const feito = stats.diaDaSemana.get(i);
            return (
              <li key={w} className="text-center">
                {/* R3: a coluna de hoje diz "Hoje" (maquete al-t01); o dia da semana fica para o leitor de tela. */}
                <span className={cx("block text-[0.6875rem] font-bold uppercase", i === today ? "text-iron" : "text-steel")}>
                  {i === today ? (
                    <>
                      Hoje<span className="sr-only">, {w}</span>
                    </>
                  ) : (
                    w
                  )}
                </span>
                {feito ? (
                  <LetraDoTreino cor={feito.cor} letra={feito.letra} tamanho="sm" className="mt-1.5 h-12 w-full rounded-[6px] text-[1.5rem]" />
                ) : (
                  <span className={cx("mt-1.5 grid h-12 place-items-center rounded-[6px] bg-chalk", i === today && "ring-2 ring-inset ring-iron")} />
                )}
                {/* R3-20 (correção da revisão): o estado em texto para o leitor de tela (aria-label num <span> sem papel
                    não é lido de forma confiável); o dia já está escrito logo acima. */}
                <span className="sr-only">{feito ? `treinou${feito.letra !== "L" ? `, treino ${feito.letra}` : ", treino livre"}` : "sem treino"}</span>
              </li>
            );
          })}
        </ol>
        {stats.back && !backInCard ? <p className="mt-3 text-sm leading-snug text-iron">{stats.back}</p> : null}
        {convite && !backInCard ? <div className="mt-3">{convite}</div> : null}
        {/* R4-13: "Semanas seguidas" só com 2 ou mais (0 e 1 não são sequência); sem ele, a grade fica com 2 colunas. */}
        <dl className={cx("mt-4 grid divide-x divide-rule border-t border-rule pt-3 text-center", mostraSemanasSeguidas(stats.streak) ? "grid-cols-3" : "grid-cols-2")}>
          {mostraSemanasSeguidas(stats.streak) ? (
            <div>
              <dt className="text-xs text-steel">Semanas seguidas</dt>
              <dd className="num plate-type text-[2rem] leading-none mt-1">{stats.streak}</dd>
            </div>
          ) : null}
          <div>
            <dt className="text-xs text-steel">Treinos em 30 dias</dt>
            <dd className="num plate-type text-[2rem] leading-none mt-1">{stats.month}</dd>
          </div>
          {week.goal ? (
            <div>
              <dt className="text-xs text-steel">Treinos na semana</dt>
              <dd className="num plate-type text-[2rem] leading-none mt-1">
                {week.done}
                <span className="unidade text-sm"> de </span>
                {week.goal}
              </dd>
              {stats.parciaisSemana ? <dd className="num text-xs text-steel">{stats.parciaisSemana}</dd> : null}
            </div>
          ) : (
            <div>
              <dt className="text-xs text-steel">Volume na semana</dt>
              <dd className="num plate-type text-[2rem] leading-none mt-1">
                {fmtNum(stats.weekVolume / 1000, 1)}
                <span className="unidade text-sm"> t</span>
              </dd>
            </div>
          )}
        </dl>
      </section>

      </div>
      <div className="min-w-0 space-y-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-1">
        <Panel
          title="Recordes recentes"
          action={
            <Link href="/evolucao" className="-my-2 inline-flex min-h-10 items-center text-sm font-semibold text-plate-blue-ink hover:underline pointer-coarse:min-h-11">
              Evolução
            </Link>
          }
          pad={false}
        >
          {stats.prs.length ? (
            <ul className="ruled">
              {stats.prs.map((p, i) => (
                <li key={i} className="flex items-center gap-3 px-4 py-2.5">
                  <RecordMark variant="icon" label={false} />
                  <span className="min-w-0 flex-1 text-[0.9375rem] font-semibold leading-snug">{p.name}</span>
                  <span className="num shrink-0 text-sm font-bold">{p.mark ?? ""}</span>
                  <span className="w-14 text-right text-xs text-steel">{fmtDate(p.date)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-4 py-4 text-sm text-steel">Seus recordes aparecem aqui quando você superar uma marca anterior.</p>
          )}
        </Panel>

        <Panel
          title="Dieta"
          action={
            <Link href="/dieta" className="-my-2 inline-flex min-h-11 items-center text-sm font-semibold text-plate-blue-ink hover:underline">
              Abrir dieta
            </Link>
          }
        >
          {targets ? (
            // Só as metas do dia (U3 §3.4): nada aqui diz o que a pessoa comeu.
            <TargetsList targets={targets} compact />
          ) : (
            <p className="text-sm text-steel">
              {/* Mesmo caminho (e mesma autorização) do formulário de /dieta: um só lugar para os dados de saúde. */}
              Informe sexo, idade, peso e altura na{" "}
              <Link href="/dieta" className="font-semibold text-iron underline">
                Dieta
              </Link>{" "}
              para calcular suas metas.
            </p>
          )}
        </Panel>
      </div>

      {data.sessions.length ? (
        <Link href="/historico" className="flex items-center gap-3 rounded-[10px] folha px-4 py-3 text-[0.9375rem] font-semibold transition-colors duration-150 hover:border-iron">
          <LetraDoTreino cor={corDaSessao(data.sessions[0]!, program)} letra={data.sessions[0]!.dayKey ?? "L"} tamanho="sm" />
          <span className="min-w-0 flex-1">
            Último treino: {data.sessions[0]!.dayKey ? `Treino ${data.sessions[0]!.dayKey}` : "treino livre"} · {relativeDay(data.sessions[0]!.startedAt)}
          </span>
          <span className="flex shrink-0 items-center gap-1 text-plate-blue-ink">
            Histórico <ArrowRight className="size-4" />
          </span>
        </Link>
      ) : null}

      <InstallCard variant="banner" where="hoje" />
      </div>
      </div>
    </div>
  );
}

function LoadingHoje() {
  return (
    <div className="space-y-5" aria-busy="true">
      <Skeleton className="h-12 w-64" />
      <Skeleton className="h-36" />
      <Skeleton className="h-72" />
    </div>
  );
}
