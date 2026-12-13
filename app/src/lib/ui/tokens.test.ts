import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

/**
 * Tokens semânticos de cor (U7 §3.1, §5.2): existem, batem com os primitivos e passam no contraste WCAG 2.x
 * (texto ≥ 4,5:1; borda, ícone e anel de foco ≥ 3:1). As regras de foco no escuro ficam fora de @layer.
 */
const css = readFileSync(fileURLToPath(new URL("../../app/globals.css", import.meta.url)), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

interface Block {
  header: string;
  parents: string[];
  body: string;
}

/** Blocos `{ … }` com o cabeçalho e os cabeçalhos dos blocos em volta (para saber se está dentro de @layer). */
function blocks(src: string): Block[] {
  const out: Block[] = [];
  const stack: { header: string; start: number }[] = [];
  let buf = "";
  for (let i = 0; i < src.length; i++) {
    const c = src[i]!;
    if (c === "{") {
      stack.push({ header: buf.trim().replace(/\s+/g, " "), start: i + 1 });
      buf = "";
    } else if (c === "}") {
      const top = stack.pop();
      if (top) out.push({ header: top.header, parents: stack.map((s) => s.header), body: src.slice(top.start, i) });
      buf = "";
    } else if (c === ";") {
      buf = "";
    } else {
      buf += c;
    }
  }
  return out;
}

const all = blocks(css);
const theme = all.find((b) => b.header === "@theme" && b.parents.length === 0);
const tokens: Record<string, string> = {};
for (const m of (theme?.body ?? "").matchAll(/--color-([\w-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g)) tokens[m[1]!] = m[2]!.toLowerCase();

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}
function contrast(a: string, b: string): number {
  const [x, y] = [luminance(tokens[a]!), luminance(tokens[b]!)].sort((p, q) => q - p);
  return (x! + 0.05) / (y! + 0.05);
}

const SEMANTIC = ["brand", "record", "on-record", "danger", "danger-surface", "danger-line", "warn-ink", "warn-surface", "warn-line", "warn-fill", "done", "done-ink", "done-surface", "info-ink", "info-surface", "field"];

describe("tokens semânticos", () => {
  it("os 16 tokens existem no @theme, em hex", () => {
    expect(theme).toBeDefined();
    for (const t of SEMANTIC) expect(tokens[t], t).toMatch(/^#[0-9a-f]{6}$/);
    expect(SEMANTIC).toHaveLength(16);
  });

  it("igualdades com os primitivos (record fica de fora: pode mudar sozinho)", () => {
    expect(tokens.brand).toBe(tokens["plate-red"]);
    expect(tokens.danger).toBe(tokens["plate-red-ink"]);
    // Fase 2 do redesenho (11/12): "feito" saiu do verde da anilha de 10 (o treino D) e virou iron; cor de anilha diz
    // qual treino, nunca se algo está bom ou ruim (A Regra da Cor que Não Julga, DESIGN.md).
    expect(tokens.done).toBe(tokens.iron);
    expect(tokens["done-ink"]).toBe(tokens.iron);
    expect(tokens["info-ink"]).toBe(tokens["plate-blue-ink"]);
    expect(tokens["warn-fill"]).toBe(tokens["plate-yellow"]);
    expect(tokens.field).toBe(tokens.pencil);
  });

  const TEXT: [string, string][] = [
    ["on-record", "record"],
    ["danger", "paper"],
    ["danger", "chalk"],
    ["danger", "danger-surface"],
    ["iron", "warn-surface"],
    ["warn-ink", "paper"],
    ["warn-ink", "warn-surface"],
    ["warn-ink", "chalk"],
    ["iron", "warn-fill"],
    ["done-ink", "paper"],
    ["done-ink", "done-surface"],
    ["paper", "done"],
    ["info-ink", "paper"],
    ["info-ink", "info-surface"],
    ["suggest", "paper"],
  ];
  it.each(TEXT)("texto %s sobre %s ≥ 4,5:1", (fg, bg) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });

  const NON_TEXT: [string, string][] = [
    ["record", "paper"],
    ["record", "chalk"],
    ["danger-line", "paper"],
    ["done", "paper"],
    ["field", "paper"],
    ["field", "chalk"],
    ["chalk", "iron"],
    ["plate-blue", "paper"],
  ];
  it.each(NON_TEXT)("não-texto %s sobre %s ≥ 3:1", (fg, bg) => {
    expect(contrast(fg, bg)).toBeGreaterThanOrEqual(3);
  });

  it("valores medidos na U7 (conferência da função de contraste)", () => {
    // Recorde em borracha desde 11/12 (o vermelho é o treino A): branco sobre borracha. Nunca fica sobre o escuro.
    expect(contrast("on-record", "record")).toBeCloseTo(18.1, 1);
    expect(contrast("danger", "paper")).toBeCloseTo(7.54, 1);
    expect(contrast("field", "chalk")).toBeCloseTo(3.02, 1);
    expect(contrast("plate-blue", "iron")).toBeLessThan(3); // por isso o foco no escuro é chalk
  });
});

describe("regras de foco", () => {
  const DARK = '[data-surface="dark"] :focus-visible';
  const DIALOG = '[data-surface="dark"] [data-surface="light"] :focus-visible';

  it.each([
    [DARK, "var(--color-chalk)"],
    [DIALOG, "var(--color-plate-blue)"],
  ])("%s existe fora de qualquer @layer", (selector, color) => {
    const rule = all.find((b) => b.header === selector);
    expect(rule, selector).toBeDefined();
    expect(rule!.parents.some((p) => p.startsWith("@layer"))).toBe(false);
    expect(rule!.body.replace(/\s+/g, " ")).toContain(`outline-color: ${color}`);
  });

  it("o :focus-visible global continua sem camada (por isso as regras acima também ficam sem)", () => {
    const base = all.find((b) => b.header === ":focus-visible");
    expect(base?.parents).toEqual([]);
  });

  it("bottom-nav-safe soma o menu de baixo e a área segura", () => {
    const u = all.find((b) => b.header === "@utility bottom-nav-safe");
    expect(u?.body.replace(/\s+/g, " ")).toContain("bottom: calc(5rem + env(safe-area-inset-bottom))");
  });

  it("toque sem atraso nos controles (touch-action: manipulation)", () => {
    const rule = all.find((b) => /\bbutton\b/.test(b.header) && b.body.includes("touch-action: manipulation"));
    expect(rule).toBeDefined();
    for (const sel of ["a", "button", "input", "select", "textarea", "summary", "label", '[role="button"]', '[role="radio"]', '[role="checkbox"]', '[role="tab"]']) {
      expect(rule!.header.split(",").map((s) => s.trim())).toContain(sel);
    }
  });
});

/**
 * Tema "Chão de academia" (13/12): o bloco [data-tema="chao"] muda o VALOR dos tokens de papel; os contrastes do piso
 * escuro valem com esses valores. Os blocos que devolvem o mundo claro (bloco escuro e placa clara) repetem os valores
 * do @theme: o teste garante que continuam iguais (fonte única: o @theme).
 */
describe("tema Chão de academia", () => {
  const screen = all.filter((b) => b.parents.includes("@media screen"));
  const decl = (body: string) => {
    const out: Record<string, string> = {};
    for (const m of body.matchAll(/--color-([\w-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g)) out[m[1]!] = m[2]!.toLowerCase();
    return out;
  };
  const piso = screen.find((b) => b.header.includes(':root:has([data-tema="chao"])'));
  const escuroBloco = screen.find((b) => b.header === '[data-tema="chao"] [data-surface="dark"]');
  const placaClara = screen.find((b) => b.header.includes('[data-tema="chao"] [data-surface="clara"]'));
  const chao = { ...tokens, ...decl(piso?.body ?? "") };
  const c = (a: string, b: string) => {
    const [x, y] = [luminance(chao[a]!), luminance(chao[b]!)].sort((p, q) => q - p);
    return (x! + 0.05) / (y! + 0.05);
  };

  it("o piso fica só na tela, leva o <html> junto e o diálogo volta ao piso", () => {
    expect(piso, "bloco do piso").toBeDefined();
    const sel = piso!.header.split(",").map((s) => s.trim());
    expect(sel).toEqual([':root:has([data-tema="chao"])', '[data-tema="chao"]', '[data-tema="chao"] [data-surface="light"]']);
    expect(piso!.body).toContain("color-scheme: dark");
  });

  it("as cores das anilhas são as mesmas nos dois mundos (só as tintas mudam)", () => {
    for (const t of ["plate-red", "plate-blue", "plate-yellow", "plate-green", "plate-chrome", "plate-green-ink", "brand", "warn-fill", "carvao", "giz"]) {
      expect(decl(piso!.body)[t], t).toBeUndefined();
    }
  });

  it("igualdades com os primitivos continuam no piso", () => {
    expect(chao.danger).toBe(chao["plate-red-ink"]);
    expect(chao["info-ink"]).toBe(chao["plate-blue-ink"]);
    expect(chao.done).toBe(chao.iron);
    expect(chao["done-ink"]).toBe(chao.iron);
    expect(chao.field).toBe(chao.pencil);
    expect(tokens.anel).toBe(tokens["plate-blue"]);
    expect(chao.anel).toBe(chao.giz);
  });

  const TEXTO: [string, string][] = [
    ["iron", "chalk"],
    ["iron", "paper"],
    ["iron", "chalk-2"],
    ["steel", "chalk"],
    ["steel", "paper"],
    ["steel", "chalk-2"],
    ["pencil", "paper"],
    ["suggest", "paper"],
    ["chalk", "iron"],
    ["paper", "iron"],
    ["paper", "done"],
    ["on-record", "record"],
    ["danger", "paper"],
    ["danger", "chalk"],
    ["danger", "danger-surface"],
    ["warn-ink", "paper"],
    ["warn-ink", "warn-surface"],
    ["iron", "warn-surface"],
    ["done-ink", "done-surface"],
    ["info-ink", "paper"],
    ["info-ink", "info-surface"],
    ["carvao", "warn-fill"],
    ["giz", "borracha"],
  ];
  it.each(TEXTO)("texto %s sobre %s ≥ 4,5:1 no piso", (fg, bg) => {
    expect(c(fg, bg)).toBeGreaterThanOrEqual(4.5);
  });

  const NAO_TEXTO: [string, string][] = [
    ["field", "paper"],
    ["field", "chalk"],
    ["danger-line", "paper"],
    ["record", "paper"],
    ["done", "paper"],
    ["giz", "chalk"],
    ["giz", "paper"],
    ["anel", "paper"],
    ["anel", "chalk"],
    ["anel", "chalk-2"],
  ];
  it.each(NAO_TEXTO)("não-texto %s sobre %s ≥ 3:1 no piso", (fg, bg) => {
    expect(c(fg, bg)).toBeGreaterThanOrEqual(3);
  });

  it("bloco escuro e placa clara devolvem exatamente os valores do papel", () => {
    expect(escuroBloco, "bloco escuro").toBeDefined();
    expect(placaClara, "placa clara").toBeDefined();
    for (const [t, v] of [...Object.entries(decl(escuroBloco!.body)), ...Object.entries(decl(placaClara!.body))]) {
      expect(v, t).toBe(tokens[t]);
    }
    expect(Object.keys(decl(escuroBloco!.body)).sort()).toEqual(["chalk", "chalk-2", "iron", "iron-2", "paper"]);
    expect(placaClara!.header).toContain('[data-tema="chao"] [data-surface="amarelo"]');
  });

  it("anel de foco no piso: giz em qualquer superfície; azul na placa clara e carvão no amarelo", () => {
    const rule = (h: string) => screen.find((b) => b.header === h)?.body.replace(/\s+/g, " ") ?? "";
    expect(rule('[data-tema="chao"] :focus-visible, [data-tema="chao"] [data-surface] :focus-visible')).toContain("outline-color: var(--color-giz)");
    expect(rule('[data-tema="chao"] [data-surface="clara"] :focus-visible')).toContain("outline-color: var(--color-plate-blue)");
    expect(rule('[data-tema="chao"] [data-surface="amarelo"] :focus-visible')).toContain("outline-color: var(--color-carvao)");
    expect(c("giz", "chalk")).toBeGreaterThan(15);
  });
});
