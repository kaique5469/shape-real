import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * M-B (Fundação, RM-10.1 a RM-10.4b): os módulos que chegam à raiz de todas as rotas (pelo app-context, pwa.tsx,
 * local.ts e repository.ts) não podem puxar o motor. Lê os imports do código (como o teste de pureza de
 * link-identity), seguindo os imports de valor dentro de src; `import type` e `export type` não entram no bundle.
 * Uma reexportação (`export { x } from "./y"`) conta como import: o Turbopack não a descarta (DECISIONS 28/11).
 */

const SRC = path.resolve(__dirname, "../..");
const DOMAIN = __dirname;

/** Imports de valor (e reexportações) de um arquivo, como escritos. */
function importsDeValor(arquivo: string): string[] {
  const fonte = readFileSync(arquivo, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
  const out: string[] = [];
  for (const m of fonte.matchAll(/^(import|export)\s+(type\s+)?([^;]*?)\s*from\s+"([^"]+)";?/gm)) {
    if (m[2]) continue;
    out.push(m[4]!);
  }
  for (const m of fonte.matchAll(/^import\s+"([^"]+)";?/gm)) out.push(m[1]!);
  return out;
}

function resolver(de: string, alvo: string): string | null {
  let base: string;
  if (alvo.startsWith("@/")) base = path.join(SRC, alvo.slice(2));
  else if (alvo.startsWith(".")) base = path.resolve(path.dirname(de), alvo);
  else return null; // pacote
  for (const ext of [".ts", ".tsx", "/index.ts", "/index.tsx"]) if (existsSync(base + ext)) return base + ext;
  return existsSync(base) ? base : null;
}

/** Todos os arquivos de src (e pacotes) que entram a partir de `inicio`, seguindo só imports de valor. */
function fecho(inicio: string): { arquivos: Set<string>; pacotes: Set<string> } {
  const arquivos = new Set<string>();
  const pacotes = new Set<string>();
  const fila = [path.isAbsolute(inicio) ? inicio : path.join(DOMAIN, inicio)];
  while (fila.length) {
    const a = fila.pop()!;
    if (arquivos.has(a)) continue;
    arquivos.add(a);
    for (const imp of importsDeValor(a)) {
      const r = resolver(a, imp);
      if (r) fila.push(r);
      else if (!imp.startsWith(".") && !imp.startsWith("@/")) pacotes.add(imp);
      else throw new Error(`${a}: import não resolvido ${imp}`);
    }
  }
  return { arquivos, pacotes };
}

const MOTOR = ["exercises.ts", "generator.ts", "progression.ts"].map((f) => path.join(DOMAIN, f));
const rel = (s: Set<string>) => [...s].map((f) => path.relative(SRC, f)).sort();

describe("grafo da M-B: módulos da raiz sem o motor", () => {
  it.each(["format.ts", "completude.ts", "attention.ts", "nutrition-base.ts", "export.ts"])("%s não leva exercises, generator nem progression", (f) => {
    const { arquivos, pacotes } = fecho(f);
    for (const m of MOTOR) expect(arquivos.has(m), `${f} → ${path.basename(m)} (fecho: ${rel(arquivos).join(", ")})`).toBe(false);
    expect([...pacotes], f).toEqual([]);
  });

  it("os imports diretos também (a regra pedida, sem depender do fecho)", () => {
    for (const f of ["format.ts", "completude.ts", "attention.ts", "nutrition-base.ts", "export.ts"]) {
      const imps = importsDeValor(path.join(DOMAIN, f));
      expect(imps.filter((i) => /(^|\/)(exercises|generator|progression)$/.test(i)), f).toEqual([]);
    }
  });

  it("format.ts só com imports de tipo (RM-10.1); export.ts sem reexportar o CSV (RM-10.3)", () => {
    expect(importsDeValor(path.join(DOMAIN, "format.ts"))).toEqual([]);
    expect(importsDeValor(path.join(DOMAIN, "export.ts"))).toEqual([]);
    expect(readFileSync(path.join(DOMAIN, "export.ts"), "utf8")).not.toMatch(/from "\.\/export-csv"/);
  });

  it("os módulos novos são puros: texto.ts, grupos.ts, sets.ts, ids.ts, rotas.ts e destino-inicial.ts sem import de valor", () => {
    for (const f of ["texto.ts", "grupos.ts", "sets.ts", "ids.ts", "../rotas.ts", "../destino-inicial.ts"]) expect(importsDeValor(path.join(DOMAIN, f)), f).toEqual([]);
  });

  it("rodada 4 (F0): espaco.ts, faixas.ts, recado.ts e sets.ts sem import de valor de fora de format.ts (e format.ts sem nenhum)", () => {
    const formato = path.join(DOMAIN, "format.ts");
    for (const f of ["../espaco.ts", "faixas.ts", "recado.ts", "sets.ts"]) {
      const arquivo = path.join(DOMAIN, f);
      const fora = importsDeValor(arquivo).filter((i) => resolver(arquivo, i) !== formato);
      expect(fora, f).toEqual([]);
      const { arquivos, pacotes } = fecho(arquivo);
      expect(rel(arquivos).filter((a) => a !== path.relative(SRC, arquivo) && a !== path.relative(SRC, formato)), f).toEqual([]);
      expect([...pacotes], f).toEqual([]);
    }
    expect(importsDeValor(path.join(DOMAIN, "recado.ts"))).toEqual(["./format"]);
  });

  it("rodada 4 (integração, peso): a raiz não leva os textos do painel (attention.ts) e o /abrir não leva o medidor do espaço", () => {
    // data/local.ts está na raiz de todas as telas (app-context): o resumo do aluno usa attention-base.ts, nunca attention.ts.
    const raiz = fecho(path.join(SRC, "lib/data/local.ts")).arquivos;
    expect(raiz.has(path.join(DOMAIN, "attention.ts")), rel(raiz).join(", ")).toBe(false);
    expect(raiz.has(path.join(DOMAIN, "attention-base.ts"))).toBe(true);
    expect(importsDeValor(path.join(DOMAIN, "attention-base.ts"))).toEqual(["./ids"]);
    // link-client.ts vai no /abrir: o medidor do espaço (e o teto) só em espaco-client.ts (/alunos, /receber, Conta).
    const abrir = fecho(path.join(SRC, "lib/link-client.ts")).arquivos;
    for (const f of ["lib/espaco-client.ts", "lib/espaco.ts"]) expect(abrir.has(path.join(SRC, f)), f).toBe(false);
  });

  it("rodada 4 (correção, peso): o espelho da carga mora em espelho-carga.ts, fora da raiz; só importa sets.ts", () => {
    // sets.ts está na raiz (completude.ts → repository.ts → local.ts); as contas do espelho só servem à sessão e aos links.
    const raiz = fecho(path.join(SRC, "lib/data/local.ts")).arquivos;
    expect(raiz.has(path.join(DOMAIN, "sets.ts"))).toBe(true);
    expect(raiz.has(path.join(DOMAIN, "espelho-carga.ts")), rel(raiz).join(", ")).toBe(false);
    expect(importsDeValor(path.join(DOMAIN, "espelho-carga.ts"))).toEqual(["./sets"]);
    const { arquivos, pacotes } = fecho(path.join(DOMAIN, "espelho-carga.ts"));
    expect(rel(arquivos).sort()).toEqual(["lib/domain/espelho-carga.ts", "lib/domain/sets.ts"]);
    expect([...pacotes]).toEqual([]);
    // Os dois caminhos usam o mesmo módulo.
    for (const f of ["session-flow.ts", "transfer.ts"]) expect(importsDeValor(path.join(DOMAIN, f)), f).toContain("./espelho-carga");
  });

  it("página inicial: o seletor de sistemas e a demonstração da dieta não levam o motor (RM-10.4b; o resto da raiz é da B1)", () => {
    for (const f of ["components/landing/system-picker.tsx", "components/landing/diet-demo.tsx"]) {
      const { arquivos } = fecho(path.join(SRC, f));
      for (const m of MOTOR) expect(arquivos.has(m), `${f} → ${path.basename(m)} (fecho: ${rel(arquivos).join(", ")})`).toBe(false);
    }
  });

  it("o leitor de imports pega import de valor, reexportação e import multilinha, e ignora import type", () => {
    // Sanidade do próprio teste: progression.ts importa ids, exercises e sets; format-scheme.ts importa exercises.
    expect(importsDeValor(path.join(DOMAIN, "progression.ts"))).toEqual(expect.arrayContaining(["./ids", "./exercises", "./sets"]));
    expect(importsDeValor(path.join(DOMAIN, "format-scheme.ts"))).toEqual(["./exercises"]);
    expect(fecho("format-scheme.ts").arquivos.has(path.join(DOMAIN, "exercises.ts"))).toBe(true);
    expect(importsDeValor(path.join(DOMAIN, "sets.ts"))).toEqual([]);
  });
});
