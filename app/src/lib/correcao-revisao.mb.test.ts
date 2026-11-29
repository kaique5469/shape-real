import { readFileSync } from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

/**
 * Correção da revisão adversarial da M-B: o que não tem teste próprio em outro arquivo. Leitura do código
 * onde o comportamento é de tela (sem jsdom no projeto) e execução onde é função.
 */

const SRC = path.resolve(__dirname, "..");
const fonte = (rel: string) => readFileSync(path.join(SRC, rel), "utf8");

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("telaAbreAgora (cadastro e junto sem rede, com as cascas do RM-13)", () => {
  it("com rede: abre (sem olhar o cache)", async () => {
    const { telaAbreAgora } = await import("./tela-abre-agora");
    vi.stubGlobal("navigator", { onLine: true });
    vi.stubGlobal("caches", { match: () => Promise.reject(new Error("não devia olhar")) });
    expect(await telaAbreAgora("/alunos/ver?id=a1")).toBe(true);
  });

  it("sem rede: abre só com a cópia do caminho no cache do SW (sem a busca)", async () => {
    const { telaAbreAgora } = await import("./tela-abre-agora");
    const pedidos: string[] = [];
    vi.stubGlobal("navigator", { onLine: false });
    vi.stubGlobal("window", { location: { href: "https://app.test/alunos" } });
    vi.stubGlobal("caches", { match: async (u: string) => (pedidos.push(u), u === "/alunos/ver" ? new Response("casca") : undefined) });
    expect(await telaAbreAgora("/alunos/ver?id=a1&aba=resumo")).toBe(true);
    expect(await telaAbreAgora("/alunos/a1")).toBe(false);
    expect(pedidos).toEqual(["/alunos/ver", "/alunos/a1"]);
  });

  it("sem rede e sem Cache API (ou bloqueada): não abre", async () => {
    const { telaAbreAgora } = await import("./tela-abre-agora");
    vi.stubGlobal("navigator", { onLine: false });
    vi.stubGlobal("window", { location: { href: "https://app.test/alunos" } });
    vi.stubGlobal("caches", undefined);
    expect(await telaAbreAgora("/alunos/ver?id=a1")).toBe(false);
    vi.stubGlobal("caches", { match: () => Promise.reject(new DOMException("bloqueado", "SecurityError")) });
    expect(await telaAbreAgora("/alunos/ver?id=a1")).toBe(false);
  });

  it("o cadastro (/alunos) e o junto decidem pela cópia, não pelo navigator.onLine", () => {
    const alunos = fonte("app/(painel)/alunos/page.tsx");
    expect(alunos).toMatch(/const abre = await telaAbreAgora\(hrefAluno\(p\.id\)\);\s*const destino = rotaDepoisDoCadastro\(p, modo \?\? "completo", abre\);/);
    const q = fonte("components/anamnese/questionario-form.tsx");
    expect(q).toMatch(/if \(await telaAbreAgora\(resumo\)\) \{\s*recolherHistorico\(resumo\);/);
    expect(q).toMatch(/router\.push\(pagina && \(await telaAbreAgora\(pagina\)\) \? pagina : "\/alunos"\);/);
    expect(importsDeValor("lib/tela-abre-agora.ts")).toEqual([]);
  });
});

describe("troca de exercício na sessão sem teclado (regressão do RM-15)", () => {
  it("a sessão abre o seletor sem focar a busca; no editor, a busca continua com o foco", () => {
    expect(fonte("app/(painel)/sessao/page.tsx")).toMatch(/<ExercisePicker[\s\S]{0,300}?focarBusca=\{false\}/);
    const picker = fonte("components/exercise-picker.tsx");
    expect(picker).toContain("focarBusca = true }: Props)");
    expect(picker).toContain("<Input autoFocus={focarBusca} data-autofocus={focarBusca}");
    expect(fonte("components/program/program-editor.tsx")).not.toContain("focarBusca");
  });

  it("filtros de grupo com 44 px no toque (eram 36)", () => {
    expect(fonte("components/exercise-picker.tsx")).toContain('"h-9 shrink-0 rounded-full border px-3 text-sm font-semibold pointer-coarse:h-11"');
  });
});

describe("foco depois da falha sem rede", () => {
  it("DemoButton devolve o foco ao botão quando ele reabilita (o foco caía no body)", () => {
    const f = fonte("components/landing/demo-button.tsx");
    expect(f).toMatch(/const comFoco = document\.activeElement === ev\.currentTarget;/);
    expect(f).toMatch(/devolverFoco\.current = comFoco;/);
    expect(f).toMatch(/if \(loading \|\| !erro \|\| !devolverFoco\.current\) return;[\s\S]*?if \(!ativo \|\| ativo === document\.body\) botao\.current\?\.focus\(\);/);
    expect(f).toContain("ref={botao}");
  });
});

describe("colar link: a validação pelo carregador da pré-carga", () => {
  it("colar-link usa carregarValidacaoDoColado (mesmos arquivos que a pré-carga guarda)", () => {
    const f = fonte("components/colar-link.tsx");
    expect(f).toContain("ficha: carregarValidacaoDoColado,");
    expect(f).not.toContain('() => import("@/lib/domain/transfer")');
    expect(fonte("lib/precarga.ts")).toContain('export const carregarValidacaoDoColado = () => import("@/lib/domain/transfer");');
  });
});

describe("falha de carga com rede", () => {
  it("falha-de-carga.ts não importa nada (entra na raiz pelo app-context)", () => {
    expect(importsDeValor("lib/falha-de-carga.ts")).toEqual([]);
  });

  it("semRedeAgora: só navigator.onLine === false conta como sem rede", async () => {
    const { semRedeAgora } = await import("./falha-de-carga");
    vi.stubGlobal("navigator", { onLine: false });
    expect(semRedeAgora()).toBe(true);
    vi.stubGlobal("navigator", { onLine: true });
    expect(semRedeAgora()).toBe(false);
    vi.stubGlobal("navigator", {});
    expect(semRedeAgora()).toBe(false);
  });
});

function importsDeValor(rel: string): string[] {
  const f = fonte(rel).replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
  const out: string[] = [];
  for (const m of f.matchAll(/^(import|export)\s+(type\s+)?([^;]*?)\s*from\s+"([^"]+)";?/gm)) if (!m[2]) out.push(m[4]!);
  return out;
}
