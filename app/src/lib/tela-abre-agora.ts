/**
 * A tela de `href` abre agora? Com rede, sim. Sem rede, só se o service worker tem a cópia do caminho (sr-pages, pelo
 * caminho, sem a busca). Correção da revisão da M-B: com as cascas do RM-13 (/alunos/ver?id=), a página de um aluno abre
 * sem sinal, mesmo nunca aberto, e os textos e caminhos sem rede do cadastro e do questionário junto ainda diziam que ela
 * só abria quando o sinal voltasse. Sem Cache API, ou com ela bloqueada: false (sem rede, sem garantia).
 *
 * Sem import: o cadastro (/alunos) e o questionário junto usam.
 */
export async function telaAbreAgora(href: string): Promise<boolean> {
  if (typeof navigator === "undefined" || navigator.onLine !== false) return true;
  try {
    if (typeof caches === "undefined" || typeof window === "undefined") return false;
    const caminho = new URL(href, window.location.href).pathname;
    return Boolean(await caches.match(caminho));
  } catch {
    return false;
  }
}
