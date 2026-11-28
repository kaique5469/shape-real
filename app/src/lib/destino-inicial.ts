import type { Role } from "@/lib/domain/types";

/**
 * Para onde o app manda quem abre sem destino (ícone instalado, /hoje sem perfil, depois de entrar). Puro: a regra
 * que hoje está espalhada no layout do painel (sem perfil → /testar ou /entrar; sem onboarding → /onboarding) e no
 * /entrar (personal → /alunos, aluno → /hoje) num lugar só. Usado pela B4 no /inicio e no layout (M-B, RM-09).
 */
export type Destino = "/testar" | "/entrar" | "/onboarding" | "/alunos" | "/hoje";

export function destinoInicial(a: { user: { role: Role; onboarded?: boolean } | null; isTester: boolean }): Destino {
  // Quem entrou pelo link de teste volta para o ambiente de teste, nunca para a tela de entrar.
  if (!a.user) return a.isTester ? "/testar" : "/entrar";
  if (!a.user.onboarded) return "/onboarding";
  return a.user.role === "coach" ? "/alunos" : "/hoje";
}

/** Telas que só fazem sentido para um dos papéis (evita cair nelas pelo botão voltar ao trocar de visão). */
export const SO_DO_ALUNO = ["/hoje", "/sessao", "/historico", "/evolucao", "/dieta"] as const;
export const SO_DO_PERSONAL = ["/alunos"] as const;

/** O caminho é a tela ou uma tela abaixo dela ("/alunos" cobre "/alunos/ver" e "/alunos/<id>", não "/alunosx"). */
export function sob(pathname: string, telas: readonly string[]): boolean {
  return telas.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

/** Tela do outro papel: personal numa tela só do aluno, ou aluno (inclusive o "ver como") numa tela só do personal. */
export function papelErrado(user: { role: Role } | null, pathname: string): boolean {
  if (!user) return false;
  return user.role === "coach" ? sob(pathname, SO_DO_ALUNO) : sob(pathname, SO_DO_PERSONAL);
}

/**
 * Espera antes de tirar alguém da tela do outro papel DENTRO do app: a troca de visão ("ver como aluno", "voltar ao
 * painel") já vem acompanhada de uma navegação, e o desvio não pode atropelar essa navegação.
 */
export const ESPERA_TROCA_DE_VISAO_MS = 900;

/**
 * O que o layout do painel faz com quem está na tela errada (M-B, RM-09):
 * - `nenhum`: fica;
 * - `carregamento`: `location.replace(destino)`, navegação completa que o service worker serve da cópia guardada. Só na
 *   primeira decisão depois de um carregamento completo (ícone instalado que ainda abre em /hoje, como o iPhone, que
 *   nunca relê o manifesto; endereço digitado; recarga). Ali não há troca de visão em andamento para esperar, e a
 *   navegação interna do Next levaria o pacote do painel inteiro antes de mostrar a tela certa;
 * - `roteador`: `router.replace(destino)` depois de `esperaMs`, como sempre: sem perfil ou sem onboarding, na hora;
 *   papel errado, depois da espera da troca de visão.
 */
export type DesvioDoPainel = { como: "nenhum" } | { como: "carregamento"; destino: Destino } | { como: "roteador"; destino: Destino; esperaMs: number };

export function desvioDoPainel(a: {
  user: { role: Role; onboarded?: boolean } | null;
  isTester: boolean;
  /** Está numa tela do outro papel (`papelErrado(user, pathname)`). */
  telaDoOutroPapel: boolean;
  /** É a primeira decisão desde o carregamento completo da página (flag de módulo no layout). */
  primeiraDoCarregamento: boolean;
}): DesvioDoPainel {
  const semPerfil = !a.user || !a.user.onboarded;
  if (!semPerfil && !a.telaDoOutroPapel) return { como: "nenhum" };
  const destino = destinoInicial(a);
  if (a.primeiraDoCarregamento) return { como: "carregamento", destino };
  return { como: "roteador", destino, esperaMs: semPerfil ? 0 : ESPERA_TROCA_DE_VISAO_MS };
}
