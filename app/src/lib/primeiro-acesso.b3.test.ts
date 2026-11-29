import { readFileSync } from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/**
 * M-B, trilha B3: primeiro acesso.
 *  - RM-08: /entrar com esqueleto no HTML do servidor (sem nenhum campo) e /testar sem useSearchParams, com o
 *    "Preparando seu ambiente de teste…" já no HTML; erro do exemplo sem rede (DataError da B1) com o texto do erro.
 *  - RM-17 (/entrar): "Voltar ao início" com 44 px de altura.
 *  - RM-16: /abrir sempre do topo, esqueleto com a estrutura do conteúdo.
 * As páginas são renderizadas de verdade no servidor; só o que depende do navegador é trocado. O useSearchParams do
 * /entrar "suspende", como no prerender do Next (que desenha o fallback do Suspense mais próximo).
 */

const estado = vi.hoisted(() => ({
  suspenderBusca: true,
  busca: new URLSearchParams(),
  app: {} as Record<string, unknown>,
  replace: [] as string[],
}));

vi.mock("next/navigation", () => ({
  useSearchParams: () => {
    if (estado.suspenderBusca) throw new Promise(() => undefined);
    return estado.busca;
  },
  useRouter: () => ({ push: () => undefined, replace: (u: string) => estado.replace.push(u) }),
}));
vi.mock("@/lib/app-context", () => ({
  TEXTO_EXEMPLO_RECARREGAR: "Não deu para baixar o exemplo. Toque em Recarregar e tente de novo.",
  carregarExemplo: async () => ({}),
  useApp: () => estado.app,
  localRepo: { listLocalProfiles: () => [], getProfile: async () => null, getDiet: async () => null, getProgram: async () => null },
}));
vi.mock("@/lib/analytics", () => ({ track: () => undefined, reportError: () => undefined }));
vi.mock("@/lib/ai/client", () => ({ saveTesterPass: () => undefined }));
vi.mock("@/components/pwa", () => ({ isIosBrowser: () => false }));
vi.mock("@/lib/link-client", () => ({ importFicha: async () => null, perfisNesteAparelho: async () => [] }));
vi.mock("@/lib/perfis-neste-aparelho", () => ({ perfisNesteAparelho: async () => [] }));
vi.mock("@/components/colar-link", () => ({ ColarLink: () => null, ColarNoAppCard: () => null }));
vi.mock("@/components/backup-restore", () => ({ RestoreBackupButton: () => null }));
vi.mock("@/components/landing/demo-button", async () => {
  const { createElement: h } = await import("react");
  return { DemoButton: ({ children }: { children: unknown }) => h("button", { type: "button" }, children as string) };
});

const { default: EntrarPage } = await import("@/app/entrar/page");
const { default: TestarPage } = await import("@/app/testar/page");
const { default: AbrirPage } = await import("@/app/abrir/page");
const { DataError } = await import("@/lib/data/repository");

const fonte = (rel: string) => readFileSync(path.resolve(__dirname, "..", rel), "utf8");
const texto = (h: string) =>
  h
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
/** O trecho do esqueleto (da tag que o marca até o fim do <main>, onde ele termina). */
function esqueleto(h: string, nome: string): string {
  const i = h.indexOf(`data-esqueleto="${nome}"`);
  expect(i, `esqueleto ${nome}`).toBeGreaterThan(0);
  return h.slice(h.lastIndexOf("<", i), h.indexOf("</main>", i));
}
const CONTROLES = /<(input|textarea|select|button|a)\b/;

const appBase = { ready: false, user: null, isTester: false, mode: "local", cloudAvailable: false, returnTo: null };

beforeEach(() => {
  estado.suspenderBusca = true;
  estado.busca = new URLSearchParams();
  estado.app = { ...appBase };
  estado.replace = [];
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("RM-08: /entrar com HTML útil", () => {
  it("o fallback do Suspense sai no HTML: o aviso do beta, sem nenhum campo nem botão, e sem afirmar um título", () => {
    const h = renderToStaticMarkup(createElement(EntrarPage));
    const e = esqueleto(h, "entrar");
    expect(e).not.toMatch(CONTROLES);
    // Revisão da M-B: "Comece agora" é errado para quem volta depois de "Sair" (perfis neste aparelho) e para quem tem
    // sessão aberta: título e texto de apoio em esqueleto.
    expect(texto(e)).not.toContain("Comece agora");
    expect(texto(e)).not.toContain("Sem cadastro: seus dados ficam neste celular.");
    expect(e).not.toMatch(/<h1\b/);
    // O aviso do beta (o maior texto da tela) igual ao do formulário.
    expect(texto(e)).toContain("Seus dados ficam salvos neste aparelho.");
    expect(texto(e)).toContain("Quer só dar uma olhada?");
    expect(e).toContain('aria-busy="true"');
    // Texto visível > 0 no HTML (o que o html.js mede).
    expect(texto(h).length).toBeGreaterThan(80);
  });

  it("a moldura fica fora do Suspense: um <main> só, com o logo de 44 px antes dele (RM-17)", () => {
    const h = renderToStaticMarkup(createElement(EntrarPage));
    expect(h.match(/<main\b/g)).toHaveLength(1);
    expect(h).toMatch(/<a [^>]*aria-label="Voltar ao início"[^>]*class="[^"]*\binline-flex\b[^"]*\bmin-h-11\b[^"]*\bitems-center\b/);
    expect(h.indexOf('aria-label="Voltar ao início"')).toBeLessThan(h.indexOf("<main"));
  });

  it("com a nuvem configurada, o título depende do modo: fica em esqueleto (sem afirmar 'Comece agora')", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://exemplo.invalid");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "chave-ficticia");
    const e = esqueleto(renderToStaticMarkup(createElement(EntrarPage)), "entrar");
    expect(e).not.toMatch(CONTROLES);
    expect(texto(e)).not.toContain("Comece agora");
    expect(texto(e)).not.toContain("Seus dados ficam salvos neste aparelho.");
  });

  it("revisão da M-B: no beta local, montado com a busca, o formulário ainda espera os perfis lidos (o esqueleto fica)", () => {
    estado.suspenderBusca = false;
    estado.busca = new URLSearchParams("modo=criar&perfil=personal");
    estado.app = { ...appBase, ready: true };
    // No servidor os efeitos não rodam: os "Perfis neste aparelho" não foram lidos, então nada de formulário ainda (ele
    // aparecia sem a lista e ela entrava por cima, empurrando o formulário: CLS 0,27 a 320 px, MEDIDO).
    const h = renderToStaticMarkup(createElement(EntrarPage));
    expect(h).toContain('data-esqueleto="entrar"');
    expect(h).not.toMatch(/<input\b/);
    expect(fonte("app/entrar/page.tsx")).toMatch(/if \(local && \(!ready \|\| user \|\| perfis === null\)\) return <EsqueletoEntrar \/>;/);
  });

  it("com a nuvem (sem perfis locais para ler), montado, o formulário substitui o esqueleto", () => {
    estado.suspenderBusca = false;
    estado.busca = new URLSearchParams("modo=criar&perfil=personal");
    estado.app = { ...appBase, ready: true, cloudAvailable: true, mode: "supabase" };
    const h = renderToStaticMarkup(createElement(EntrarPage));
    expect(h).not.toContain('data-esqueleto="entrar"');
    expect(h).toMatch(/<input\b/);
    expect(texto(h)).toContain("Crie sua conta");
  });

  it("revisão da M-B: o <main> do /entrar começa do topo no celular e só centraliza a partir de sm", () => {
    const h = renderToStaticMarkup(createElement(EntrarPage));
    const main = h.match(/<main\b[^>]*class="([^"]*)"/)![1]!;
    expect(main).toContain("justify-start");
    expect(main).toContain("sm:justify-center");
    expect(main.split(/\s+/)).not.toContain("justify-center");
  });

  it("o redirecionamento depois de entrar usa a regra única (destinoInicial), com o convite pendente antes", () => {
    const f = fonte("app/entrar/page.tsx");
    expect(f).toMatch(/if \(pending && user\.onboarded && user\.role === "athlete"\) router\.replace\(`\/convite\/\$\{pending\}`\);\s*else router\.replace\(destinoInicial\(\{ user, isTester \}\)\);/);
  });
});

describe("RM-08: /testar com HTML útil", () => {
  it("'Preparando seu ambiente de teste…' no HTML do servidor, sem marca de bailout do Suspense", () => {
    const h = renderToStaticMarkup(createElement(TestarPage));
    expect(texto(h)).toContain("Preparando seu ambiente de teste…");
    expect(h).toContain('role="status"');
    expect(h).not.toContain("<!--$!-->");
  });

  it("sem useSearchParams: o k é lido de window.location.search dentro do efeito", () => {
    const f = fonte("app/testar/page.tsx");
    expect(f).toContain('import { useRouter } from "next/navigation";');
    expect(f).not.toMatch(/useSearchParams\(/);
    expect(f).not.toMatch(/<Suspense|import \{[^}]*Suspense/);
    const efeito = f.slice(f.indexOf("useEffect(() => {"), f.indexOf("}, [ready, startTester, router, tentativa]);"));
    expect(efeito.length).toBeGreaterThan(100);
    expect(efeito).toContain('new URLSearchParams(window.location.search).get("k")');
  });

  it("contrato com a B1: DataError mostra e.message; outra falha, o texto de sempre", () => {
    const f = fonte("app/testar/page.tsx");
    expect(f).toContain('.catch((e: unknown) => setError(e instanceof DataError && e.message ? e.message : ERRO_DO_NAVEGADOR));');
    expect(f).toContain("<Alert tone=\"error\">{error}</Alert>");
    // "Tentar de novo" tenta de novo na própria tela (sem recarregar: sem rede, o recarregar cairia na página offline).
    // Revisão da M-B: com a rede ligada (o texto de recarregar), o botão vira "Recarregar" e recarrega; e o foco volta a
    // ele quando o erro reaparece depois de uma tentativa.
    expect(f).toMatch(/onClick=\{\(\) => \{\s*if \(recarregar\) return window\.location\.reload\(\);\s*started\.current = false;\s*setError\(null\);\s*setTentativa\(\(t\) => t \+ 1\);/);
    expect(f).toContain("const recarregar = error === TEXTO_EXEMPLO_RECARREGAR;");
    expect(f).toMatch(/if \(error && tentativa > 0\) botao\.current\?\.focus\(\);/);
    expect(f).toMatch(/const ERRO_DO_NAVEGADOR =\s*"Não foi possível preparar o teste neste navegador\. Isso acontece em aba anônima ou quando o armazenamento do site está bloqueado\./);
    // O DataError da B1 é uma classe exportada (instanceof funciona) e o texto do exemplo sem rede é a mensagem dele.
    const e = new DataError("O exemplo precisa de internet na primeira vez. Conecte e tente de novo.", "network");
    expect(e instanceof DataError && e.message).toBe("O exemplo precisa de internet na primeira vez. Conecte e tente de novo.");
  });
});

describe("RM-16: /abrir sempre do topo", () => {
  it("o <main> não centraliza (nenhum justify-center), em nenhum estado", () => {
    const h = renderToStaticMarkup(createElement(AbrirPage));
    const main = h.match(/<main\b[^>]*class="([^"]*)"/)![1]!;
    expect(main).toContain("justify-start");
    expect(main).not.toContain("justify-center");
    expect(fonte("app/abrir/page.tsx")).not.toContain("justify-center");
  });

  it("o esqueleto tem a estrutura do conteúdo: 'Enviado por', título em 2 linhas, lista de 3 itens e o botão", () => {
    const e = esqueleto(renderToStaticMarkup(createElement(AbrirPage)), "abrir");
    expect(e).toContain('aria-busy="true"');
    expect(e).not.toMatch(CONTROLES);
    // 3 linhas da lista, cada uma com ícone e duas linhas de texto.
    expect(e.match(/flex items-start gap-3 px-4 py-3/g)).toHaveLength(3);
    // Botão grande (h-14), como o "Salvar no meu celular".
    expect(e).toContain("h-14");
  });

  it("integração: esqueleto e conteúdo com `key` diferentes (sem reaproveitar nós, que o navegador conta como deslocamento)", () => {
    const f = fonte("app/abrir/page.tsx");
    expect(f).toMatch(/<div key="esqueleto" className="space-y-5" aria-busy="true"/);
    expect(f).toMatch(/<div key="conteudo" className="space-y-5">/);
  });
});
