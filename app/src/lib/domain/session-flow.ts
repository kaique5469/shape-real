/**
 * Fluxo da sessão de treino (U1 e U8). Puro: sem React e sem DOM. Um arquivo só para as regras que a tela da
 * sessão consulta. A fundação (UX0) entrega o contrato de rolagem; as demais regras entram pelos itens:
 *  - U1d: `assignLinks`, `linkGroups`, `isLinkDissolved`, `linkLabel`, `dissolvedNote` (grupo de bi-set fixado no rascunho);
 *  - U1b: `afterDonePlan` e `nextPendingIndex` (avanço depois de marcar a série e alvo da rolagem);
 *  - U1c: `swapOrigin`, `swapCopy`, `canSwap`, `lastSetHint`, `removeSetConfirm`, `exerciseWork`,
 *    `removeExerciseConfirm`, `removeExerciseHint` (ações do exercício);
 *  - U8a: `KEYBOARD_MIN_SHRINK`, `revealAfterResize`, `acceptTyped`, `ABOVE_MAX_NOTE` (teclado e limite de 999);
 *  - U2a e U5a (fim do treino): `summaryHeadline` (linha "salvo neste …" do resumo) e `programWithFinishedLoads`
 *    (carga feita copiada para a ficha sem virar edição);
 *  - rodada 3 (R3-4, R3-7): `sessaoParaSalvar` (o que vai para o histórico no "Finalizar": séries planejadas antes do
 *    filtro, minutos ativos, volume pela convenção única), `ficaNoTreino` e `resumoParaGuardar` (o que fica no treino
 *    salvo), `marcarDor` ("Senti dor" num exercício) e os textos `PAIN_MARKED_NOTE` e `painSummaryNote`;
 *  - caronas do estudo 3: `linhaDaSugestao` (C1: "Senti dor" marcado agora tira o texto de carga) e o "parcial" de
 *    `summaryHeadline` e `summaryTitle` (C3: resumo parcial não diz "concluído").
 */

import { unitOf } from "./exercises";
import { fmtDayMonth } from "./format";
import { completedSets, fmtKg, fmtMark, isAssisted, isPainSuggestion, volumeDaSessao, type DatedPerformance, type LoadSuggestion } from "./progression";
import { shouldStartRest, type SetRef } from "./rest";
import { cargaParaEspelhar, cargasDoTreino } from "./espelho-carga";
import { setRowState } from "./session-checks";
import { minutosAtivosAoFinalizar, type TempoAtivo } from "./session-time";
import type { ExerciseLog, Program, Session, SetLog, Technique, Unit } from "./types";

/** Faixa vertical em px no referencial da viewport (o `top`/`bottom` de `getBoundingClientRect()`). */
export interface VerticalBand {
  top: number;
  bottom: number;
}

/**
 * Quanto rolar (px; positivo = descer, negativo = subir) para `target` caber inteiro em `area` (a área livre
 * entre o cabeçalho fixo e o rodapé fixo, já com as folgas de 8 px). 0 quando já cabe (nunca rola à toa).
 * Alvo maior que a área: alinha o topo do alvo ao topo da área.
 * Contrato único da rolagem depois do ✓ (U1 §3.5) e da revelação da linha com o teclado aberto (U8 §3.2b).
 */
export function scrollDeltaToReveal(target: VerticalBand, area: VerticalBand): number {
  const tall = target.bottom - target.top > area.bottom - area.top;
  if (tall) return target.top - area.top;
  if (target.top < area.top) return target.top - area.top;
  if (target.bottom > area.bottom) return target.bottom - area.bottom;
  return 0;
}

// ───────────────────────── U1d: bi-set, tri-set e supersérie fixados no início do treino ─────────────────────────

/** Técnicas feitas em sequência com o(s) exercício(s) seguinte(s). */
export const LINKED_TECHNIQUES: readonly Technique[] = ["bi_set", "tri_set", "super_serie"];

/** Grupo de um registro: uids dos membros na ordem do treino e a posição deste registro. */
export interface LinkInfo {
  members: string[];
  pos: number;
}

type LinkLike = Pick<ExerciseLog, "uid" | "planned">;

/**
 * Heurística de sempre (antes da U1d os grupos eram recalculados assim a cada render): exercícios seguidos com a
 * mesma técnica formam o grupo (até 2, ou 3 no tri-set); se só o 1º foi marcado, ele se junta ao(s) seguinte(s).
 * Devolve os grupos com 2 ou mais membros e o índice do 1º membro.
 */
function heuristicGroups(exercises: ReadonlyArray<LinkLike>): Array<{ start: number; members: string[] }> {
  const out: Array<{ start: number; members: string[] }> = [];
  let i = 0;
  while (i < exercises.length) {
    const t = exercises[i]!.planned?.technique;
    if (!t || !LINKED_TECHNIQUES.includes(t)) {
      i++;
      continue;
    }
    const size = t === "tri_set" ? 3 : 2;
    let j = i;
    while (j + 1 < exercises.length && j - i + 1 < size && exercises[j + 1]!.planned?.technique === t) j++;
    if (j === i && i + 1 < exercises.length) j = Math.min(exercises.length - 1, i + size - 1);
    const members = exercises.slice(i, j + 1).map((e) => e.uid);
    if (members.length > 1) out.push({ start: i, members });
    i = j + 1;
  }
  return out;
}

/**
 * Grupos do treino, calculados uma vez no início (buildDraft) e gravados no rascunho: uid do registro → id do grupo
 * ("<dia>:<índice do 1º membro>"). Só registros com grupo entram no mapa.
 */
export function assignLinks(dayKey: string, logs: ReadonlyArray<LinkLike>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const g of heuristicGroups(logs)) for (const u of g.members) out[u] = `${dayKey}:${g.start}`;
  return out;
}

/**
 * Grupos em vigor. Com `links` (rascunho novo): agrupa por id entre os registros presentes, na ordem atual; grupo
 * que ficou com 1 membro está desfeito e não entra (descanso normal, sem "Faça em sequência"); exercício adicionado
 * na hora não tem id. Sem `links` (rascunho de antes da U1d): a heurística de sempre.
 */
export function linkGroups(exercises: ReadonlyArray<LinkLike>, links?: Record<string, string>): Record<string, LinkInfo> {
  const out: Record<string, LinkInfo> = {};
  if (!links) {
    for (const g of heuristicGroups(exercises)) g.members.forEach((u, pos) => (out[u] = { members: g.members, pos }));
    return out;
  }
  const byId = new Map<string, string[]>();
  for (const e of exercises) {
    const id = links[e.uid];
    if (id === undefined) continue;
    const members = byId.get(id);
    if (members) members.push(e.uid);
    else byId.set(id, [e.uid]);
  }
  for (const members of byId.values()) if (members.length > 1) members.forEach((u, pos) => (out[u] = { members, pos }));
  return out;
}

/** O registro era de um grupo e os outros membros saíram deste treino. Rascunho antigo (sem `links`): nunca. */
export function isLinkDissolved(uid: string, exercises: ReadonlyArray<Pick<ExerciseLog, "uid">>, links?: Record<string, string>): boolean {
  const id = links?.[uid];
  if (id === undefined || !exercises.some((e) => e.uid === uid)) return false;
  return exercises.filter((e) => links![e.uid] === id).length < 2;
}

/** Rótulo da técnica de um membro de grupo desfeito; null quando não está desfeito (o rótulo de sempre continua). */
export function linkLabel(technique: Technique | undefined, dissolved: boolean): string | null {
  if (!dissolved) return null;
  if (technique === "bi_set") return "Bi-set desfeito neste treino";
  if (technique === "tri_set") return "Tri-set desfeito neste treino";
  if (technique === "super_serie") return "Supersérie desfeita neste treino";
  return null;
}

/**
 * Caixa do membro de grupo desfeito. Conta os membros pelo rascunho (que guarda o grupo do início do treino, mesmo
 * dos que saíram): 1 que saiu → "O outro exercício…"; 2 ou mais → "Os outros exercícios…".
 */
export function dissolvedNote(uid: string, links: Record<string, string>): string {
  const id = links[uid];
  const gone = id === undefined ? 1 : Object.values(links).filter((v) => v === id).length - 1;
  return `${gone > 1 ? "Os outros exercícios saíram deste treino." : "O outro exercício saiu deste treino."} Descanse entre as séries normalmente.`;
}

// ───────────────────────── U1b: avanço depois de marcar a série ─────────────────────────

export interface AfterDonePlan {
  /** Exercício a abrir (uid); null = fica onde está. */
  open: string | null;
  /** Inicia o descanso (com `from` = a série marcada). false = sem descanso (e a barra de fim some). */
  startRest: boolean;
}

/**
 * O que acontece depois de uma série marcada (✓ ou cronômetro), nesta ordem (U1 §3.4):
 * 1. membro de grupo que não é o último → abre o próximo membro, sem descanso;
 * 2. senão → descanso se `shouldStartRest` (descanso configurado e alguma série ainda por fazer no treino);
 * 3. último membro do grupo e o 1º membro ainda com série pendente → abre o 1º membro;
 * 4. o exercício atual sem nenhuma série pendente → abre o 1º exercício com série pendente, fora do grupo;
 * 5. senão → fica onde está (marcar a última série com outras pendentes não fecha o exercício).
 * `mark` é a série recém-marcada: o estado ainda não aplicou, então ela conta como feita aqui. `links` são os grupos em
 * vigor (`linkGroups`): um grupo desfeito não aparece e segue o fluxo normal.
 */
export function afterDonePlan(input: {
  exercises: ReadonlyArray<Pick<ExerciseLog, "uid" | "sets">>;
  links: Record<string, LinkInfo>;
  mark: SetRef;
  restSec: number;
}): AfterDonePlan {
  const { exercises, links, mark, restSec } = input;
  const link = links[mark.logUid];
  if (link && link.pos < link.members.length - 1) return { open: link.members[link.pos + 1] ?? null, startRest: false };
  const rest = shouldStartRest(exercises, mark, restSec);
  const pending = (e: Pick<ExerciseLog, "uid" | "sets">) => e.sets.some((s, j) => !s.done && !(e.uid === mark.logUid && j === mark.index));
  if (link) {
    const first = exercises.find((e) => e.uid === link.members[0]);
    if (first && first.uid !== mark.logUid && pending(first)) return { open: first.uid, startRest: rest };
  }
  const current = exercises.find((e) => e.uid === mark.logUid);
  if (current && pending(current)) return { open: null, startRest: rest };
  const next = exercises.find((e) => e.uid !== mark.logUid && !link?.members.includes(e.uid) && pending(e));
  return { open: next?.uid ?? null, startRest: rest };
}

/** Próxima série por fazer do registro, sem contar a série `except` (a recém-marcada); -1 se não houver. */
export function nextPendingIndex(log: Pick<ExerciseLog, "sets">, except = -1): number {
  return log.sets.findIndex((s, j) => !s.done && j !== except);
}

// ───────────────────────── U1c: ações do exercício ─────────────────────────

/** De onde veio o treino: ficha do personal, ficha própria ou treino livre (sem ficha). */
export type SwapOrigin = "personal" | "propria" | "livre";

/** Mesma regra do Hoje: ficha criada por outra pessoa é do personal; sem ficha, treino livre. */
export function swapOrigin(program: Pick<Program, "createdBy"> | null | undefined, userId: string): SwapOrigin {
  if (!program) return "livre";
  return program.createdBy === userId ? "propria" : "personal";
}

/** Rótulo do botão de troca (= título do seletor) e a dica do seletor. */
export function swapCopy(origin: SwapOrigin): { label: string; hint: string | null } {
  if (origin === "personal") return { label: "Trocar só neste treino", hint: "A ficha do seu personal não muda." };
  if (origin === "propria") return { label: "Trocar só neste treino", hint: "A ficha não muda. Para trocar de vez, edite a ficha em Treinos." };
  return { label: "Trocar exercício", hint: null };
}

/** Nota do botão de troca bloqueado, mostrada ao tocar nele. */
export const SWAP_BLOCKED_NOTE = "Este exercício já tem série feita. Para fazer outro, use “Adicionar exercício”.";

/** A troca só vale antes da 1ª série feita (o registro não mistura dois exercícios). */
export function canSwap(log: Pick<ExerciseLog, "sets">): boolean {
  return !log.sets.some((s) => s.done);
}

/** Dica de "Remover a última série" pelo estado dela; com 1 série a ação fica desabilitada. */
export function lastSetHint(log: Pick<ExerciseLog, "sets">): { text: string; disabled: boolean } {
  const n = log.sets.length;
  if (n <= 1) return { text: "O exercício precisa de pelo menos 1 série.", disabled: true };
  const state = setRowState(log.sets[n - 1]!);
  const what = state === "concluida" ? "feita" : state === "preenchida" ? "preenchida, sem ✓" : "vazia";
  return { text: `Série ${n} · ${what}`, disabled: false };
}

/** Diálogo antes de remover a última série; null = remove direto (vazia, ou só 1 série: nada a remover). */
export function removeSetConfirm(log: Pick<ExerciseLog, "sets">): { title: string; body: string } | null {
  const n = log.sets.length;
  if (n <= 1) return null;
  const state = setRowState(log.sets[n - 1]!);
  if (state === "pendente") return null;
  return {
    title: `Remover a série ${n}?`,
    body: state === "concluida" ? `A série ${n} já está marcada como feita e sai deste treino.` : `A série ${n} tem valores digitados, que serão descartados.`,
  };
}

/** Contagem do que se perde ao remover o exercício: séries feitas e preenchidas sem ✓. */
export function exerciseWork(log: Pick<ExerciseLog, "sets">): { feitas: number; preenchidas: number } {
  let feitas = 0;
  let preenchidas = 0;
  for (const s of log.sets) {
    const state = setRowState(s);
    if (state === "concluida") feitas++;
    else if (state === "preenchida") preenchidas++;
  }
  return { feitas, preenchidas };
}

/**
 * Diálogo antes de "Remover do treino"; null = remove direto (nada feito nem preenchido). "A ficha não muda." só
 * quando o treino veio de uma ficha (`fromProgram`).
 */
export function removeExerciseConfirm(log: Pick<ExerciseLog, "name" | "sets">, fromProgram: boolean): { body: string } | null {
  const { feitas, preenchidas } = exerciseWork(log);
  const tail = fromProgram ? " A ficha não muda." : "";
  if (feitas) return { body: `${log.name} sai deste treino e ${feitas === 1 ? "a série já feita é descartada" : `as ${feitas} séries já feitas são descartadas`}.${tail}` };
  if (preenchidas) return { body: `${log.name} sai deste treino e os valores digitados são descartados.${tail}` };
  return null;
}

/** Dica de "Remover do treino" na folha de ações. */
export function removeExerciseHint(fromProgram: boolean): string {
  return fromProgram ? "A ficha não muda." : "Sai deste treino.";
}

// ───────────────────────── U8a: teclado aberto e valor acima do limite ─────────────────────────

/**
 * Quanto a viewport precisa encolher desde o foco para contar como teclado abrindo (px). A barra de endereço do
 * Chrome (cerca de 56 px) fica abaixo disso e não dispara a revelação.
 */
export const KEYBOARD_MIN_SHRINK = 100;

/**
 * Revela a linha em foco só se a viewport encolheu (teclado) pelo menos KEYBOARD_MIN_SHRINK desde o foco, com um
 * campo ainda em foco e sem a pessoa ter arrastado a tela (nunca briga com quem está rolando). Onde a viewport de
 * layout não muda com o teclado (Safari do iPhone, Chrome com `resizes-visual`), não há `resize` e nada acontece.
 */
export function revealAfterResize(s: { heightAtFocus: number; height: number; fieldFocused: boolean; dragged: boolean }): boolean {
  return s.fieldFocused && !s.dragged && s.heightAtFocus - s.height >= KEYBOARD_MIN_SHRINK;
}

/** Aviso do valor digitado acima do limite (o campo volta ao valor de antes; nunca grava o limite no lugar). */
export const ABOVE_MAX_NOTE = "Acima de 999 não é aceito.";

/**
 * Valor digitado num campo de carga ou reps. Acima de `max` não é aceito: fica o valor de antes (`prev`) e
 * `rejected` avisa a tela. Nunca grava `max` no lugar de um número que a pessoa não digitou ("30" + "35" com a
 * seleção falhando vira "3035", e antes virava 999 calado). Não número: fica o de antes, sem aviso.
 */
export function acceptTyped(prev: number | null, typed: number | null, max: number): { value: number | null; rejected: boolean } {
  if (typed === null) return { value: null, rejected: false };
  if (!Number.isFinite(typed)) return { value: prev, rejected: false };
  if (typed > max) return { value: prev, rejected: true };
  return { value: typed, rejected: false };
}

// ───────────────────────── U2a e U5a: fim do treino ─────────────────────────

/**
 * Linha de cima do resumo do treino (U2 §3.1 e §3.5 aluno-1). "Salvo" tem evidência: o resumo só abre depois que
 * `saveSession` terminou. Só no modo local (na nuvem não é "neste aparelho"). Aluno com personal de link:
 * "celular", o vocabulário de /abrir e do Hoje; sem personal: "aparelho". "Ver como aluno" fica como era (U2 §3.7).
 * `parcial` (C3, R4-05) = `completude(sessão).parcial`, a mesma regra do Hoje ("ficou parcial"): abaixo da metade das
 * séries planejadas, e nunca sem `plannedSets`. Parcial diz "registrado (parcial)", nunca "concluído", em todos os modos.
 */
export function summaryHeadline(ctx: { mode: "local" | "supabase"; hasCoach: boolean; viewingAsStudent: boolean; parcial: boolean }): string {
  const head = ctx.parcial ? "Treino registrado (parcial)" : "Treino concluído";
  if (ctx.mode !== "local" || ctx.viewingAsStudent) return head;
  return `${head} · salvo neste ${ctx.hasCoach ? "celular" : "aparelho"}`;
}

/** O que o resumo final grava de novo depois do treino salvo (R4-03 2): cada um tem o seu texto de falha. */
export type ParteDoResumo = "sentimento" | "anotacao" | "minutos" | "dor";

/** Nome de cada parte, na ordem em que o aviso as lista; `fem` e `plural` para a concordância de "não foi salvo". */
const PARTE_DO_RESUMO: Record<ParteDoResumo, { nome: string; fem: boolean; plural: boolean }> = {
  sentimento: { nome: "o sentimento", fem: false, plural: false },
  anotacao: { nome: "a anotação", fem: true, plural: false },
  minutos: { nome: "os minutos", fem: false, plural: true },
  dor: { nome: "a marca de dor", fem: true, plural: false },
};
const ORDEM_DO_RESUMO = Object.keys(PARTE_DO_RESUMO) as ParteDoResumo[];

/**
 * Aviso do resumo final quando a gravação do que mudou ali falha (R4-03 2): o treino em si já está salvo (o resumo só
 * abre depois de `saveSession`), então diz só o que ficou de fora. Concordância de pt-BR ("a anotação não foi salva",
 * "o sentimento e a marca de dor não foram salvos"). Correção da revisão: o aviso lista TODAS as partes que falharam
 * desde a última gravação que deu certo (antes, a última falha apagava a anterior, e uma dor não salva sumia do aviso).
 * No modo local a falha é o espaço do navegador (DataError da cota, local.ts); na nuvem não é "neste aparelho".
 */
export function textoResumoNaoCoube(partes: ParteDoResumo | readonly ParteDoResumo[], mode: "local" | "supabase" = "local"): string {
  const lista = ORDEM_DO_RESUMO.filter((p) => (typeof partes === "string" ? partes === p : partes.includes(p)));
  const nomes = lista.map((p) => PARTE_DO_RESUMO[p].nome);
  const juntos = nomes.length > 1 ? `${nomes.slice(0, -1).join(", ")} e ${nomes[nomes.length - 1]}` : (nomes[0] ?? "");
  const plural = lista.length > 1 || lista.some((p) => PARTE_DO_RESUMO[p].plural);
  const fem = lista.length > 0 && lista.every((p) => PARTE_DO_RESUMO[p].fem);
  const verbo = `não ${plural ? "foram" : "foi"} ${fem ? "salva" : "salvo"}${plural ? "s" : ""}`;
  return `${mode === "local" ? "Não coube neste aparelho" : "Não deu para salvar agora"}: ${juntos} ${verbo}.`;
}

/** Título do resumo: "Dia de recorde." vence; parcial (a mesma regra de `summaryHeadline`) é "Parte do treino na conta.". */
export function summaryTitle(ctx: { recorde: boolean; parcial: boolean }): string {
  if (ctx.recorde) return "Dia de recorde.";
  return ctx.parcial ? "Parte do treino na conta." : "Treino na conta.";
}

/**
 * A carga de trabalho do treino mais recente de cada exercício entre `sessions` (o último, por `startedAt`, em que ele teve
 * carga): o `anterior` de `cargaParaEspelhar` no fim do treino. Quem chama passa só os treinos de antes do atual.
 * Mora aqui (e não em espelho-carga.ts) porque só o fim do treino usa: o espelho do link acha o anterior na própria
 * ordem dos treinos (`mirrorLoads`), e /abrir e /receber não levam isto.
 */
export function cargasAnteriores(sessions: readonly Pick<Session, "startedAt" | "exercises">[], ehAssistida: (exerciseId: string) => boolean = isAssisted): Map<string, number> {
  const ultima = new Map<string, { t: number; kg: number }>();
  for (const s of sessions) {
    const t = Date.parse(s.startedAt);
    if (!Number.isFinite(t)) continue;
    for (const [id, kg] of cargasDoTreino(s.exercises, ehAssistida)) {
      const antes = ultima.get(id);
      if (!antes || t >= antes.t) ultima.set(id, { t, kg });
    }
  }
  return new Map([...ultima].map(([id, v]) => [id, v.kg] as const));
}

/**
 * A ficha com a carga de trabalho feita no treino, ou null quando nenhuma carga muda (não regrava à toa). Carga 0 ou
 * sem carga não substitui a da ficha. `updatedAt` e o resto ficam iguais: copiar a carga não é edição da ficha (U5 I2),
 * e quem grava usa `keepUpdatedAt` (U5 A4). Sem isso, terminar um treino faria a ficha parecer "mudou depois do último
 * envio" no aparelho do personal.
 * Rodada 4 (R4-07 b): a carga sai de `cargaDeTrabalho` (sets.ts), a mesma do espelho do link (transfer.ts): sem a série
 * que parece digitada errada (40/400/40 → 40) e, no graviton, a menor ajuda (30/25/20 → 20). `cargaParaEspelhar` não
 * copia um salto acima de 2× a carga da ficha quando esta passa de 20 kg (provável erro de digitação), a não ser que o
 * treino anterior desse exercício já estivesse no patamar novo (`anteriores`: os treinos de ANTES deste; correção da
 * revisão: sem isso a ficha ficava presa depois de um salto real). O exercício trocado no treino (R4-10) grava pelo
 * substituto: a carga dele nunca vai para o exercício da ficha que saiu.
 */
export function programWithFinishedLoads(program: Program, exercises: readonly ExerciseLog[], anteriores: readonly Session[] = []): Program | null {
  // O mesmo exercício duas vezes no treino (adicionado de novo): vale a maior carga das duas (no graviton, a menor ajuda).
  const top = cargasDoTreino(exercises, isAssisted);
  const antes = cargasAnteriores(anteriores, isAssisted);
  let changed = false;
  const days = program.days.map((d) => ({
    ...d,
    exercises: d.exercises.map((p) => {
      const nova = top.get(p.exerciseId);
      if (!nova) return p;
      const load = cargaParaEspelhar(p.loadKg ?? 0, nova, antes.get(p.exerciseId));
      if (load === null || load === p.loadKg) return p;
      changed = true;
      return { ...p, loadKg: load };
    }),
  }));
  return changed ? { ...program, days } : null;
}

/**
 * A sessão que o "Finalizar" grava, ou null quando nenhuma série foi feita (a tela pede para marcar uma). Nesta ordem:
 *  1. `plannedSets` = soma das séries do treino ANTES de tirar os exercícios sem série feita (de 6×4 com 1 série feita,
 *     24 planejadas; depois do filtro só daria para derivar 4). Treino sem nenhuma série: o campo não vai;
 *  2. ficam os exercícios com série feita e os com "Senti dor" marcado (quem parou por causa da dor não fez série, e a
 *     dor precisa chegar à próxima sugestão de carga e ao personal);
 *  3. `activeMin` pelo relógio do rascunho (`tempo`); rascunho antigo, sem relógio, não grava minutos (vale a duração
 *     registrada, `activeMinutes`);
 *  4. `volumeKg` (cache) pela convenção única (`volumeDaSessao`).
 * Os recordes (`prs`) dependem do histórico e ficam com quem chama.
 */
export function sessaoParaSalvar(src: Session, opts: { agora: Date; tempo?: TempoAtivo }): Session | null {
  const plannedSets = src.exercises.reduce((n, e) => n + e.sets.length, 0);
  const exercises = src.exercises.filter(ficaNoTreino);
  if (!exercises.some((e) => completedSets(e).length > 0)) return null;
  const nowMs = opts.agora.getTime();
  const s: Session = { ...src, exercises, finishedAt: opts.agora.toISOString() };
  if (plannedSets > 0) s.plannedSets = plannedSets;
  else delete s.plannedSets;
  delete s.activeMin;
  delete s.activeEdited;
  if (opts.tempo && Number.isFinite(nowMs)) s.activeMin = minutosAtivosAoFinalizar(opts.tempo, nowMs);
  s.volumeKg = volumeDaSessao(s);
  return s;
}

/** Fica no treino salvo: exercício com série feita ou com "Senti dor" marcado (no "Finalizar" e no resumo final). */
export function ficaNoTreino(e: Pick<ExerciseLog, "sets" | "pain">): boolean {
  return completedSets(e).length > 0 || e.pain === true;
}

/**
 * A sessão do resumo final como vai para o histórico e para o envio: sem o exercício que ficou só pela dor e teve a dor
 * desmarcada no resumo (sem série feita e sem dor, ele não tem o que mostrar). A tela continua com ele para a pessoa
 * poder marcar de novo.
 */
export function resumoParaGuardar<S extends Pick<Session, "exercises">>(s: S): S {
  return s.exercises.every(ficaNoTreino) ? s : { ...s, exercises: s.exercises.filter(ficaNoTreino) };
}

/**
 * Depois de tocar "Senti dor" na sessão: o que muda na próxima vez, sem culpa nem orientação nova. O treino de agora
 * fica com a linha de cima sem texto de carga (`linhaDaSugestao`, C1).
 */
export const PAIN_MARKED_NOTE = "Dor marcada neste exercício. Na próxima vez, ele começa sem sugestão de carga.";

/**
 * No lugar da sugestão de carga, com "Senti dor" marcado AGORA (C1, R4-01 a). É o começo do `PAIN_SUGGESTION_TEXT`
 * sem "da última vez" (seria falso) e sem orientação nova, como o `PAIN_MARKED_NOTE`, que continua embaixo.
 */
export const PAIN_NOW_SUGGESTION_TEXT = "Sem sugestão de carga hoje: você marcou dor neste exercício.";

/** A linha acima das séries: o texto e o ícone ("dor" = informação, "alta" = seta do aumento). */
export interface LinhaDaSugestao {
  texto: string;
  icone: "dor" | "alta" | null;
}

/**
 * A linha da sugestão no bloco do exercício (sessao/page.tsx), ou null quando não há linha:
 *  - dor da última vez (R3-7): o texto dela, em qualquer unidade, marcada ou não agora (continua verdadeiro);
 *  - sugestão de carga fora de exercício por repetições: nenhuma linha (como sempre);
 *  - "Senti dor" marcado agora (`dorAgora`): nenhum texto de carga (aumentar, manter, reduzir, retorno, faixa nova,
 *    primeira vez), só `PAIN_NOW_SUGGESTION_TEXT`. A sugestão do rascunho não muda: desmarcar volta ao texto de antes.
 *    As séries não feitas com a carga pré-preenchida ficam vazias junto (`marcarDorNoRascunho`, workout-draft.ts), para
 *    a tela não dizer "sem sugestão" ao lado da carga sugerida; carga digitada e série feita não mudam;
 *  - senão: o texto da sugestão, com a seta só no aumento.
 */
export function linhaDaSugestao(sug: LoadSuggestion | null | undefined, ctx: { dorAgora: boolean; unit: Unit }): LinhaDaSugestao | null {
  if (!sug) return null;
  if (isPainSuggestion(sug)) return { texto: sug.text, icone: "dor" };
  if (ctx.unit !== "reps") return null;
  if (ctx.dorAgora) return { texto: PAIN_NOW_SUGGESTION_TEXT, icone: "dor" };
  return { texto: sug.text, icone: sug.kind === "aumentar" ? "alta" : null };
}

/**
 * "Falar com {primeiro}" abaixo da linha da dor (R4-01 b): com "Senti dor" marcado agora ou da última vez, e só com o
 * WhatsApp do personal (`contato.href`, de `coachContact`, que só existe com telefone). Quem chama passa `contato` null
 * sem personal e em "Ver como aluno". O link não gera evento (a tela marca `ph-no-capture` e não chama track).
 */
export function falarComNaDor(ctx: { dorAgora: boolean; dorDaUltimaVez: boolean; contato: { href: string | null; cta: string } | null }): { href: string; texto: string } | null {
  if (!ctx.dorAgora && !ctx.dorDaUltimaVez) return null;
  const href = ctx.contato?.href;
  return href ? { href, texto: ctx.contato!.cta } : null;
}

/**
 * A linha "Última vez" do exercício na sessão (R4-11 a), com a data e a unidade: "Última vez (12/11): 80 kg × 8, 8, 7".
 * Séries seguidas com a mesma carga dividem a carga ("102,5 kg × 10, 10, 10, 10": 4 séries cabem em 2 linhas a 320 px;
 * repetir "102,5 kg ×" em cada uma daria 3); cargas diferentes se separam por " · " ("50 kg × 12 · 55 kg × 10"). Peso
 * corporal sem carga: "12, 10 reps" (nunca "0 kg"); graviton: "30 kg de ajuda × 8"; por tempo e cardio: "60 s · 45 s",
 * "10 kg · 60 s", "20 min". Registro em outra unidade (o exercício passou de repetições para segundos): "sem registro
 * comparável". Sem registro: "Última vez: primeiro registro" (como sempre).
 */
export function textoUltimaVez(last: DatedPerformance | null, atual: { exerciseId: string; unit: Unit }): string {
  const sets = last ? completedSets(last.log) : [];
  if (!last || !sets.length) return "Última vez: primeiro registro";
  if (unitOf(last.log.exerciseId, last.log.unit) !== atual.unit) return "Última vez: sem registro comparável";
  const data = last.startedAt ? fmtDayMonth(last.startedAt) : "";
  const quando = /^\d{2}\/\d{2}$/.test(data) ? `Última vez (${data})` : "Última vez";
  return `${quando}: ${seriesDaUltimaVez(sets, atual.exerciseId, atual.unit)}`;
}

function seriesDaUltimaVez(sets: SetLog[], exerciseId: string, unit: Unit): string {
  if (unit !== "reps") return sets.map((s) => fmtMark(s, exerciseId, unit)).join(" · ");
  const grupos: Array<{ kg: number; reps: number[] }> = [];
  for (const s of sets) {
    const kg = s.loadKg ?? 0;
    const g = grupos[grupos.length - 1];
    if (g && g.kg === kg) g.reps.push(s.reps ?? 0);
    else grupos.push({ kg, reps: [s.reps ?? 0] });
  }
  const ajuda = isAssisted(exerciseId) ? " de ajuda" : "";
  return grupos
    .map((g) => {
      const reps = g.reps.join(", ");
      if (g.kg > 0) return `${fmtKg(g.kg)}${ajuda} × ${reps}`;
      return `${reps} ${g.reps.length === 1 && g.reps[0] === 1 ? "rep" : "reps"}`;
    })
    .join(" · ");
}

/**
 * O mesmo no resumo final, para os exercícios marcados e, com personal, a linha "Dor marcada" que vai na mensagem de
 * envio (nada escondido no link). `coachFirst` null = sem personal (ou "Ver como aluno").
 */
export function painSummaryNote(names: readonly string[], coachFirst: string | null): string {
  const head =
    names.length === 1
      ? `Dor marcada em ${names[0]}. Na próxima vez, ele começa sem sugestão de carga.`
      : `Dor marcada em ${names.length} exercícios. Na próxima vez, eles começam sem sugestão de carga.`;
  return coachFirst ? `${head} A marca aparece na mensagem para ${coachFirst}.` : head;
}

/**
 * "Senti dor" num exercício (por uid), na sessão em andamento ou no resumo final. Explícito, nunca inferido das notas;
 * desmarcar tira o campo (o registro volta a ser igual ao de quem nunca marcou). Uid inexistente: a mesma sessão.
 */
export function marcarDor<S extends Pick<Session, "exercises">>(session: S, logUid: string, pain: boolean): S {
  const cur = session.exercises.find((e) => e.uid === logUid);
  if (!cur || (cur.pain === true) === pain) return session;
  return {
    ...session,
    exercises: session.exercises.map((e) => {
      if (e.uid !== logUid) return e;
      if (pain) return { ...e, pain: true };
      const { pain: _pain, ...rest } = e;
      return rest;
    }),
  };
}
