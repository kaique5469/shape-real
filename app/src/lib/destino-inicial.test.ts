import { readFileSync } from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { ESPERA_TROCA_DE_VISAO_MS, SO_DO_ALUNO, SO_DO_PERSONAL, desvioDoPainel, destinoInicial, papelErrado, sob } from "@/lib/destino-inicial";

const estado = vi.hoisted(() => ({ ready: false }));
vi.mock("@/lib/app-context", () => ({ useApp: () => ({ ready: estado.ready, user: null, isTester: false }) }));

const SRC = path.resolve(__dirname, "..");
const fonte = (rel: string) => readFileSync(path.join(SRC, rel), "utf8");
/** Código sem comentários: o que importa é o que roda, não a explicação. */
const codigo = (rel: string) =>
  fonte(rel)
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/^\s*\/\/.*$/gm, "");

/** M-B (Fundação): a regra do destino inicial, que a B4 usa no /inicio e no layout do painel (RM-09). */
describe("destinoInicial", () => {
  it("sem usuário: /testar para quem entrou pelo link de teste, /entrar para os outros", () => {
    expect(destinoInicial({ user: null, isTester: true })).toBe("/testar");
    expect(destinoInicial({ user: null, isTester: false })).toBe("/entrar");
  });

  it("sem onboarding: /onboarding, qualquer papel, tester ou não", () => {
    for (const role of ["coach", "athlete"] as const) {
      for (const isTester of [false, true]) {
        expect(destinoInicial({ user: { role, onboarded: false }, isTester })).toBe("/onboarding");
        expect(destinoInicial({ user: { role }, isTester })).toBe("/onboarding");
      }
    }
  });

  it("personal: /alunos; aluno: /hoje (tester ou não)", () => {
    for (const isTester of [false, true]) {
      expect(destinoInicial({ user: { role: "coach", onboarded: true }, isTester })).toBe("/alunos");
      expect(destinoInicial({ user: { role: "athlete", onboarded: true }, isTester })).toBe("/hoje");
    }
  });

  it("puro: só import de tipo", () => {
    const fonte = readFileSync(path.resolve(__dirname, "destino-inicial.ts"), "utf8");
    const imports = fonte.split("\n").filter((l) => /^import /.test(l));
    for (const l of imports) expect(l).toMatch(/^import type /);
  });
});

/** M-B (B4, RM-09): telas de um papel só, com as cascas por id do RM-13 dentro de /alunos. */
describe("papelErrado", () => {
  const personal = { role: "coach" as const };
  const aluno = { role: "athlete" as const };

  it("as listas de sempre (as do layout até o cb53a90)", () => {
    expect([...SO_DO_ALUNO]).toEqual(["/hoje", "/sessao", "/historico", "/evolucao", "/dieta"]);
    expect([...SO_DO_PERSONAL]).toEqual(["/alunos"]);
  });

  it("personal nas telas do aluno; aluno (também o 'ver como') nas do personal, cascas incluídas", () => {
    for (const p of ["/hoje", "/sessao", "/historico", "/evolucao", "/dieta", "/sessao/x"]) expect(papelErrado(personal, p), p).toBe(true);
    for (const p of ["/alunos", "/alunos/abc", "/alunos/ver", "/alunos/ver/ficha", "/alunos/abc/ficha/nova"]) expect(papelErrado(aluno, p), p).toBe(true);
  });

  it("telas dos dois papéis e quem não tem perfil: nunca", () => {
    for (const p of ["/treinos", "/treinos/ver", "/treinos/novo", "/treinos/abc", "/conta"]) {
      expect(papelErrado(personal, p), p).toBe(false);
      expect(papelErrado(aluno, p), p).toBe(false);
    }
    expect(papelErrado(personal, "/alunos/ver")).toBe(false);
    expect(papelErrado(aluno, "/hoje")).toBe(false);
    expect(papelErrado(null, "/alunos")).toBe(false);
  });

  it("sob: o caminho ou abaixo dele, nunca um prefixo solto", () => {
    expect(sob("/alunos", ["/alunos"])).toBe(true);
    expect(sob("/alunos/ver", ["/alunos"])).toBe(true);
    expect(sob("/alunosx", ["/alunos"])).toBe(false);
    expect(sob("/hojeque", ["/hoje"])).toBe(false);
  });
});

/** M-B (B4, RM-09): a regra da primeira renderização do layout do painel. */
describe("desvioDoPainel", () => {
  const coach = { role: "coach" as const, onboarded: true };
  const atleta = { role: "athlete" as const, onboarded: true };
  const base = { isTester: false, telaDoOutroPapel: false };

  it("no lugar certo: nenhum desvio, primeira vez ou não", () => {
    for (const primeiraDoCarregamento of [true, false]) {
      expect(desvioDoPainel({ ...base, user: coach, primeiraDoCarregamento })).toEqual({ como: "nenhum" });
      expect(desvioDoPainel({ ...base, user: atleta, primeiraDoCarregamento })).toEqual({ como: "nenhum" });
    }
  });

  it("primeira decisão depois de um carregamento completo: navegação completa para o destino, sem os 900 ms", () => {
    // Instalação antiga do iPhone (start_url /hoje) aberta pelo personal.
    expect(desvioDoPainel({ ...base, user: coach, telaDoOutroPapel: true, primeiraDoCarregamento: true })).toEqual({ como: "carregamento", destino: "/alunos" });
    expect(desvioDoPainel({ ...base, user: atleta, telaDoOutroPapel: true, primeiraDoCarregamento: true })).toEqual({ como: "carregamento", destino: "/hoje" });
    // /hoje sem perfil (o load.js da spec: até o /entrar).
    expect(desvioDoPainel({ ...base, user: null, primeiraDoCarregamento: true })).toEqual({ como: "carregamento", destino: "/entrar" });
    expect(desvioDoPainel({ ...base, isTester: true, user: null, primeiraDoCarregamento: true })).toEqual({ como: "carregamento", destino: "/testar" });
    expect(desvioDoPainel({ ...base, user: { role: "coach", onboarded: false }, primeiraDoCarregamento: true })).toEqual({ como: "carregamento", destino: "/onboarding" });
  });

  it("depois, dentro do app: roteador; sem perfil ou sem onboarding na hora, papel errado com a espera da troca de visão", () => {
    expect(ESPERA_TROCA_DE_VISAO_MS).toBe(900);
    expect(desvioDoPainel({ ...base, user: null, primeiraDoCarregamento: false })).toEqual({ como: "roteador", destino: "/entrar", esperaMs: 0 });
    expect(desvioDoPainel({ ...base, isTester: true, user: null, primeiraDoCarregamento: false })).toEqual({ como: "roteador", destino: "/testar", esperaMs: 0 });
    expect(desvioDoPainel({ ...base, user: { role: "athlete" }, primeiraDoCarregamento: false })).toEqual({ como: "roteador", destino: "/onboarding", esperaMs: 0 });
    // "Ver como aluno" e "Voltar ao painel": a navegação da troca chega antes dos 900 ms e o desvio é cancelado.
    expect(desvioDoPainel({ ...base, user: atleta, telaDoOutroPapel: true, primeiraDoCarregamento: false })).toEqual({ como: "roteador", destino: "/hoje", esperaMs: 900 });
    expect(desvioDoPainel({ ...base, user: coach, telaDoOutroPapel: true, primeiraDoCarregamento: false })).toEqual({ como: "roteador", destino: "/alunos", esperaMs: 900 });
  });

  it("sem onboarding vence o papel errado (vai para o /onboarding, nunca para a tela do papel)", () => {
    expect(desvioDoPainel({ ...base, user: { role: "coach", onboarded: false }, telaDoOutroPapel: true, primeiraDoCarregamento: false })).toEqual({ como: "roteador", destino: "/onboarding", esperaMs: 0 });
  });
});

/** As peças que usam a regra: o layout do painel, o /inicio e o manifesto. */
describe("RM-09 nas telas", () => {
  it("layout do painel: flag de módulo consumida na primeira decisão; carregamento → location.replace; depois router.replace", () => {
    const layout = codigo("app/(painel)/layout.tsx");
    expect(layout).toMatch(/^let primeiraDoCarregamento = true;$/m);
    expect(layout).toContain("const primeira = primeiraDoCarregamento;\n    primeiraDoCarregamento = false;");
    expect(layout).toContain("desvioDoPainel({");
    expect(layout).toContain("window.location.replace(desvio.destino)");
    expect(layout).toContain("setTimeout(() => router.replace(desvio.destino), desvio.esperaMs)");
    // A regra é uma só: o layout não tem mais as listas nem o destino escritos à mão.
    expect(layout).not.toMatch(/ATHLETE_ONLY|COACH_ONLY|router\.replace\(isTester|setTimeout\(\(\) => router\.replace\(home\), 900\)/);
  });

  it("/inicio: espera o ready e troca o endereço pelo destino, com location.replace", () => {
    const inicio = codigo("app/inicio/page.tsx");
    expect(inicio).toContain('"use client"');
    expect(inicio).toContain("if (ready) window.location.replace(destinoInicial({ user, isTester }));");
    expect(fonte("app/inicio/layout.tsx")).toContain("robots: { index: false, follow: false }");
  });

  it("/inicio enquanto espera: só o esqueleto, nenhum texto visível", async () => {
    estado.ready = false;
    const { default: Inicio } = await import("@/app/inicio/page");
    const html = renderToStaticMarkup(createElement(Inicio));
    expect(html).toContain('aria-busy="true"');
    expect(html.replace(/<[^>]+>/g, "").trim()).toBe("");
  });

  it("manifesto: start_url /inicio; o id continua '/' (outro id criaria outro app instalado); sem orientação nova", async () => {
    const { default: manifest } = await import("@/app/manifest");
    const m = manifest();
    expect(m.start_url).toBe("/inicio");
    expect(m.id).toBe("/");
    expect(m.scope).toBe("/");
    expect(m.orientation).toBe("portrait");
  });
});
