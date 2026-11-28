import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import type { Profile } from "@/lib/domain/types";

/**
 * M-B, RM-07 (2026-11-28): "Gerar ficha" numa barra fixa acima do menu (antes ficava no fim do formulário, a 3,6–6,3
 * telas de rolagem, MEDIDO), com o erro DENTRO da barra, acima do botão (aceite novo do estudo 2: com o botão fixo, um
 * aviso no fim da página ficaria fora da tela). "Montar do zero" e a frase continuam no fluxo, depois da barra.
 * O gerador é renderizado de verdade (HTML do servidor); o erro aparece só depois de um toque, então a barra com erro é
 * renderizada direto e a ligação `error` → barra é conferida no fonte (sem jsdom no projeto).
 */

vi.mock("@/lib/app-context", () => ({
  useApp: () => ({
    user: { id: "u1", role: "athlete", name: "Ana Teste", createdAt: "2026-11-01T12:00:00.000Z", onboarded: true, plan: "free", goal: "hipertrofia", level: "iniciante", daysPerWeek: 3, sessionMinutes: 60, equipment: "academia" },
    repo: { mode: "local", listPrograms: async () => [], saveProgram: async (p: unknown) => p, saveProfile: async (p: unknown) => p },
    mode: "local",
    accessToken: async () => null,
  }),
}));
vi.mock("@/lib/ai/client", () => ({
  OfflineError: class OfflineError extends Error {},
  aiAvailable: async () => false,
  aiProgram: async () => {
    throw new Error("sem IA no teste");
  },
  useAI: () => ({ enabled: false, loading: false }),
}));
vi.mock("@/lib/analytics", () => ({ track: () => undefined, reportError: () => undefined }));

const { BarraFixa, ProgramGenerator } = await import("@/components/program/program-generator");
const { Button } = await import("@/components/ui");

/** HTML do elemento que começa em `inicio` (abre num `<div`), equilibrando as divs. */
function elemento(html: string, inicio: number): string {
  const re = /<div\b|<\/div>/g;
  re.lastIndex = inicio;
  let nivel = 0;
  for (let m = re.exec(html); m; m = re.exec(html)) {
    nivel += m[0] === "</div>" ? -1 : 1;
    if (nivel === 0) return html.slice(inicio, m.index + 6);
  }
  throw new Error("div sem fechamento");
}
const barraEm = (html: string) => {
  const i = html.lastIndexOf("<div", html.indexOf("data-barra-fixa"));
  expect(i).toBeGreaterThanOrEqual(0);
  return elemento(html, i);
};

const owner: Profile = { id: "u1", role: "athlete", name: "Ana Teste", plan: "free", onboarded: true, createdAt: "2026-11-01T12:00:00.000Z", goal: "hipertrofia", level: "iniciante", daysPerWeek: 3, sessionMinutes: 60, equipment: "academia" };

describe("RM-07 · barra fixa do gerador", () => {
  const html = renderToStaticMarkup(createElement(ProgramGenerator, { owner, onSaved: () => undefined }));
  const barra = barraEm(html);

  it("o botão principal mora na barra 'sticky bottom-nav-safe', com fundo opaco no celular", () => {
    expect(barra).toMatch(/class="[^"]*\bsticky bottom-nav-safe z-10\b[^"]*"/);
    expect(barra).toMatch(/class="[^"]*\bbg-chalk\b[^"]*"/);
    expect(barra).toContain(">Gerar ficha</button>");
  });

  it("'Montar do zero' e a frase ficam fora da barra, logo depois dela", () => {
    expect(barra).not.toContain("Montar do zero");
    const fim = html.indexOf(barra) + barra.length;
    expect(html.indexOf(">Montar do zero</button>")).toBeGreaterThan(fim);
    expect(html.indexOf("“Gerar ficha” monta uma base completa")).toBeGreaterThan(fim);
  });

  it("sem erro, nenhum aviso de erro na tela", () => {
    expect(html).not.toContain('role="alert"');
  });
});

describe("RM-07 · erro dentro da barra (aceite novo do estudo 2)", () => {
  const msg = "Não foi possível gerar a ficha. Tente de novo.";
  const html = renderToStaticMarkup(createElement(BarraFixa, { erro: msg, fundo: true, children: createElement(Button, { size: "lg" }, "Gerar ficha") }));
  const barra = barraEm(html);

  it("o erro sai com role='alert' dentro da barra, ACIMA do botão", () => {
    expect(barra).toContain('role="alert"');
    expect(barra).toContain(msg);
    expect(barra.indexOf('role="alert"')).toBeLessThan(barra.indexOf("Gerar ficha"));
  });

  it("sem erro, só o botão", () => {
    const sem = renderToStaticMarkup(createElement(BarraFixa, { erro: null, children: createElement(Button, null, "Salvar") }));
    expect(sem).not.toContain('role="alert"');
    expect(sem).toContain(">Salvar</button>");
  });

  it("no fonte: os erros do formulário (generate, Montar do zero, Seguir mesmo assim) e da prévia vão para a barra, nunca para o fim da página", () => {
    const fonte = readFileSync(fileURLToPath(new URL("./program-generator.tsx", import.meta.url)), "utf8");
    expect(fonte.match(/<BarraFixa erro=\{error\}/g)).toHaveLength(2);
    expect(fonte).not.toContain('{error ? <Alert tone="error">{error}</Alert> : null}');
    // A barra desconta a si mesma e o menu do scroll-padding: o foco do teclado nunca para atrás dela.
    expect(fonte).toMatch(/function BarraFixa[\s\S]*?useStickyBarScrollPadding\(ref, true\)/);
  });
});
