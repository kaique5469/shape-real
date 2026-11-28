/**
 * Endereços por id (aluno, ficha do aluno, ficha própria) num lugar só. Puro, sem React: entra em telas, em
 * componentes e em módulos de domínio (next-steps.ts, student-form-state.ts).
 *
 * Dois modos, um só ativo (MODO_DAS_ROTAS):
 * - "casca" (M-B, RM-13, o de agora): telas estáticas que leem o id no aparelho. "/alunos/ver?id=<id>",
 *   "/alunos/ver/ficha?id=<id>&pid=<pid>" (sem pid = ficha nova) e "/treinos/ver?id=<pid>". O service worker guarda uma
 *   cópia de cada caminho (CORE), e ela serve qualquer aluno ou ficha: abre sem sinal, mesmo o aluno nunca aberto.
 * - "caminho" (até o cb53a90): "/alunos/<id>", "/alunos/<id>/ficha/<pid>|nova", "/treinos/<pid>". As rotas [id]
 *   continuam no app (invólucros finos dos mesmos componentes), então links, histórico e cópias antigas abrem sempre.
 *   Regra de corte do RM-13: voltar MODO_DAS_ROTAS para "caminho" desfaz a troca sem mexer em mais nada.
 * Nenhuma tela monta "/alunos/" + id à mão.
 *
 * Regras:
 * - o id e o pid sempre passam por encodeURIComponent (os ids do app, como UUID, "id-…", "demo-…" e "teste-…", não mudam);
 * - na busca, `null`, `undefined` e `false` ficam de fora, `true` vira "1", e chave e valor passam por encodeURIComponent,
 *   na ordem em que vieram;
 * - uma busca já montada (URLSearchParams) vai como está, para limpar o endereço sem mudar o que sobrou;
 * - no modo casca, `id` e `pid` vêm sempre primeiro e saem da busca recebida (a busca atual da casca, passada para
 *   limpar o endereço, já traz os dois e não pode duplicá-los);
 * - o hash vai sem codificar (é o id de um elemento da página), com ou sem o "#" na frente.
 */

export type Busca = Record<string, string | number | boolean | null | undefined> | URLSearchParams;
export type ModoDasRotas = "casca" | "caminho";

/** O modo que o app usa. "caminho" é a regra de corte do RM-13 (ver acima). */
export const MODO_DAS_ROTAS: ModoDasRotas = "casca";

/** "aba=resumo&questionario=novo" (sem o "?"); "" quando não sobra nada. `fora`: chaves que não entram. */
export function textoDaBusca(busca?: Busca, fora: readonly string[] = []): string {
  if (!busca) return "";
  if (busca instanceof URLSearchParams) {
    if (!fora.some((k) => busca.has(k))) return busca.toString();
    const q = new URLSearchParams(busca.toString());
    for (const k of fora) q.delete(k);
    return q.toString();
  }
  const partes: string[] = [];
  for (const [chave, valor] of Object.entries(busca)) {
    if (valor === null || valor === undefined || valor === false || fora.includes(chave)) continue;
    partes.push(`${encodeURIComponent(chave)}=${encodeURIComponent(valor === true ? "1" : String(valor))}`);
  }
  return partes.join("&");
}

function comBusca(caminho: string, busca?: Busca, hash?: string): string {
  const q = textoDaBusca(busca);
  const h = hash ? hash.replace(/^#/, "") : "";
  return `${caminho}${q ? `?${q}` : ""}${h ? `#${h}` : ""}`;
}

/** Casca: os ids na frente, depois o resto da busca (sem repetir os ids). */
function naCasca(caminho: string, ids: [string, string][], busca?: Busca, hash?: string): string {
  const q = [ids.map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&"), textoDaBusca(busca, ["id", "pid"])].filter(Boolean).join("&");
  const h = hash ? hash.replace(/^#/, "") : "";
  return `${caminho}?${q}${h ? `#${h}` : ""}`;
}

/** Página do aluno (personal) no modo pedido. Para trocar a aba ou limpar o endereço sem mudar de rota. */
export function hrefAlunoNoModo(modo: ModoDasRotas, id: string, busca?: Busca, hash?: string): string {
  if (modo === "casca") return naCasca("/alunos/ver", [["id", id]], busca, hash);
  return comBusca(`/alunos/${encodeURIComponent(id)}`, busca, hash);
}

/** Ficha de um aluno (personal) no modo pedido. */
export function hrefFichaAlunoNoModo(modo: ModoDasRotas, id: string, pid: string | "nova", busca?: Busca): string {
  if (modo === "casca") return naCasca("/alunos/ver/ficha", pid === "nova" ? [["id", id]] : [["id", id], ["pid", pid]], busca);
  return comBusca(`/alunos/${encodeURIComponent(id)}/ficha/${pid === "nova" ? "nova" : encodeURIComponent(pid)}`, busca);
}

/** Ficha própria no modo pedido. */
export function hrefTreinoNoModo(modo: ModoDasRotas, pid: string, busca?: Busca): string {
  if (modo === "casca") return naCasca("/treinos/ver", [["id", pid]], busca);
  return comBusca(`/treinos/${encodeURIComponent(pid)}`, busca);
}

/** Página do aluno (personal): "/alunos/ver?id=<id>", "/alunos/ver?id=<id>&aba=resumo", "…#resumo-aluno". */
export function hrefAluno(id: string, busca?: Busca, hash?: string): string {
  return hrefAlunoNoModo(MODO_DAS_ROTAS, id, busca, hash);
}

/** Ficha de um aluno (personal): "/alunos/ver/ficha?id=<id>&auto=1" (nova) ou "/alunos/ver/ficha?id=<id>&pid=<pid>&enviada=1". */
export function hrefFichaAluno(id: string, pid: string | "nova", busca?: Busca): string {
  return hrefFichaAlunoNoModo(MODO_DAS_ROTAS, id, pid, busca);
}

/** Ficha própria (aluno sem personal ou o modelo do personal): "/treinos/ver?id=<pid>", "/treinos/ver?id=<pid>&salva=1". */
export function hrefTreino(pid: string, busca?: Busca): string {
  return hrefTreinoNoModo(MODO_DAS_ROTAS, pid, busca);
}

/**
 * Ids que a casca lê da busca. Sem `id`, null. `pid` ausente ou vazio = ficha nova (na casca da ficha do aluno).
 * Puro, para o teste e para as três cascas lerem igual.
 */
export function idsDaCasca(busca: { get(nome: string): string | null }): { id: string; pid: string | null } | null {
  const id = busca.get("id");
  if (!id) return null;
  const pid = busca.get("pid");
  return { id, pid: pid ? pid : null };
}
