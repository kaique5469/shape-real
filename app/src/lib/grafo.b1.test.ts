import { existsSync, readdirSync, readFileSync, type Dirent } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * M-B, trilha B1 (RM-10.5, RM-11a, RM-12, RM-11b): o que sai do pacote antes do load, conferido nos imports do código
 * (o build mede com mb-markers.js; aqui fica a regra para ninguém trazer de volta). Mesmo leitor do grafo.mb.test.ts:
 * imports de valor e reexportações contam; `import type` e `import()` não.
 */

const SRC = path.resolve(__dirname, "..");

function importsDeValor(arquivo: string): string[] {
  const fonte = readFileSync(arquivo, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
  const out: string[] = [];
  for (const m of fonte.matchAll(/^(import|export)\s+(type\s+)?([^;]*?)\s*from\s+"([^"]+)";?/gm)) if (!m[2]) out.push(m[4]!);
  for (const m of fonte.matchAll(/^import\s+"([^"]+)";?/gm)) out.push(m[1]!);
  return out;
}

function resolver(de: string, alvo: string): string | null {
  let base: string;
  if (alvo.startsWith("@/")) base = path.join(SRC, alvo.slice(2));
  else if (alvo.startsWith(".")) base = path.resolve(path.dirname(de), alvo);
  else return null;
  for (const ext of [".ts", ".tsx", "/index.ts", "/index.tsx"]) if (existsSync(base + ext)) return base + ext;
  return existsSync(base) ? base : null;
}

function fecho(inicio: string): { arquivos: Set<string>; pacotes: Set<string> } {
  const arquivos = new Set<string>();
  const pacotes = new Set<string>();
  const fila = [path.join(SRC, inicio)];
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

const rel = (s: Set<string>) => [...s].map((f) => path.relative(SRC, f)).sort();
const tem = (f: { arquivos: Set<string> }, alvo: string) => f.arquivos.has(path.join(SRC, alvo));

describe("B1: raiz de todas as telas", () => {
  it("app-context, pwa.tsx e precarga.ts não levam tabelas, gerador, exemplo, restauração nem zod (RM-10.5)", () => {
    for (const f of ["lib/app-context.tsx", "components/pwa.tsx", "lib/precarga.ts"]) {
      const g = fecho(f);
      for (const alvo of ["lib/domain/exercises.ts", "lib/domain/foods.ts", "lib/domain/generator.ts", "lib/domain/progression.ts", "lib/data/demo.ts", "lib/domain/restauracao.ts", "lib/domain/transfer.ts"])
        expect(tem(g, alvo), `${f} → ${alvo} (fecho: ${rel(g.arquivos).join(", ")})`).toBe(false);
      expect([...g.pacotes].filter((p) => /zod|posthog|supabase/.test(p)), f).toEqual([]);
    }
  });

  it("custom-registry.ts é puro (só tipos)", () => {
    expect(importsDeValor(path.join(SRC, "lib/domain/custom-registry.ts"))).toEqual([]);
  });
});

describe("B1: telas de entrada", () => {
  it("o botão da demonstração (página inicial, /entrar) não leva o exemplo nem as tabelas", () => {
    const g = fecho("components/landing/demo-button.tsx");
    for (const alvo of ["lib/data/demo.ts", "lib/domain/exercises.ts", "lib/domain/foods.ts", "lib/domain/generator.ts"]) expect(tem(g, alvo), alvo).toBe(false);
  });

  it("'Colar aqui' e 'Restaurar cópia' (/entrar, Hoje) sem a validação dos links, a restauração e o zod (RM-11a)", () => {
    for (const f of ["components/colar-link.tsx", "components/backup-restore.tsx"]) {
      const g = fecho(f);
      for (const alvo of ["lib/domain/transfer.ts", "lib/transfer-client.ts", "lib/domain/restauracao.ts", "lib/domain/exercises.ts"]) expect(tem(g, alvo), `${f} → ${alvo}`).toBe(false);
      expect([...g.pacotes].filter((p) => p.startsWith("zod")), f).toEqual([]);
    }
  });

  it("/entrar inteiro sem o transfer.ts, o zod, as tabelas e a restauração (costura do RM-11a: perfis-neste-aparelho.ts)", () => {
    const g = fecho("app/entrar/page.tsx");
    for (const alvo of ["lib/link-client.ts", "lib/domain/transfer.ts", "lib/transfer-client.ts", "lib/domain/restauracao.ts", "lib/domain/exercises.ts", "lib/domain/progression.ts", "lib/domain/generator.ts", "lib/domain/foods.ts", "lib/data/demo.ts"])
      expect(tem(g, alvo), `${alvo} (fecho: ${rel(g.arquivos).join(", ")})`).toBe(false);
    expect([...g.pacotes].filter((p) => /zod|posthog|supabase/.test(p))).toEqual([]);
  });

  it("questionário do aluno sem o lado do personal, o motor e as tabelas; o zod é o mini (RM-12, RM-11b)", () => {
    const g = fecho("components/anamnese/questionario-form.tsx");
    for (const alvo of ["lib/domain/anamnese-ficha.ts", "lib/domain/anamnese-perfil.ts", "lib/questionario-receber.ts", "components/anamnese/conferir-diferencas.tsx", "components/anamnese/resumo-aluno.tsx", "lib/domain/exercises.ts", "lib/domain/generator.ts", "lib/domain/progression.ts", "lib/hooks.ts"])
      expect(tem(g, alvo), `${alvo} (fecho: ${rel(g.arquivos).join(", ")})`).toBe(false);
    expect([...g.pacotes].filter((p) => p.startsWith("zod"))).toEqual(["zod/mini"]);
  });
});

describe("B1: zod/mini (RM-11b)", () => {
  it("transfer.ts e questionario-link.ts importam só zod/mini", () => {
    for (const f of ["lib/domain/transfer.ts", "lib/domain/questionario-link.ts"]) {
      const zods = importsDeValor(path.join(SRC, f)).filter((i) => i.startsWith("zod"));
      expect(zods, f).toEqual(["zod/mini"]);
    }
  });

  it("nenhum arquivo do app fora das rotas de IA no servidor importa o zod clássico", () => {
    const arquivos: string[] = [];
    const andar = (d: string) => {
      for (const e of readdirSync(d, { withFileTypes: true }) as Dirent[]) {
        const p = path.join(d, e.name);
        if (e.isDirectory()) andar(p);
        else if (/\.tsx?$/.test(e.name) && !/\.test\.ts$/.test(e.name)) arquivos.push(p);
      }
    };
    andar(SRC);
    const classico = arquivos.filter((f) => importsDeValor(f).includes("zod")).map((f) => path.relative(SRC, f));
    expect(classico.sort()).toEqual(["app/api/ai/diet/route.ts", "app/api/ai/program/route.ts", "lib/ai/program.ts"]);
  });
});

describe("integração da M-B: links do aluno sem o progression inteiro", () => {
  it("transfer.ts (e por ele /abrir e /receber) leva volume.ts e sets.ts, não o progression", () => {
    const g = fecho("lib/domain/transfer.ts");
    expect(tem(g, "lib/domain/progression.ts"), rel(g.arquivos).join(", ")).toBe(false);
    expect(tem(g, "lib/domain/volume.ts")).toBe(true);
    for (const f of ["app/abrir/page.tsx", "app/receber/page.tsx"]) expect(tem(fecho(f), "lib/domain/progression.ts"), f).toBe(false);
  });

  it("volume.ts só importa a unidade do exercício (exercises.ts)", () => {
    expect(importsDeValor(path.join(SRC, "lib/domain/volume.ts"))).toEqual(["./exercises"]);
  });
});

describe("integração da M-B: o Hoje e a sessão sem o gerador (o toque em \"Salvar no meu celular\" não baixa o gerador)", () => {
  it("/hoje e /sessao não levam generator.ts; /hoje não leva nutrition-base.ts direto", () => {
    for (const f of ["app/(painel)/hoje/page.tsx", "app/(painel)/sessao/page.tsx", "components/ficha.tsx", "lib/domain/program-share.ts"]) expect(tem(fecho(f), "lib/domain/generator.ts"), f).toBe(false);
    expect(importsDeValor(path.join(SRC, "app/(painel)/hoje/page.tsx"))).not.toContain("@/lib/domain/nutrition-base");
  });

  it("duracao.ts, tecnicas.ts e metas-nutricao.ts são leves", () => {
    expect(importsDeValor(path.join(SRC, "lib/domain/duracao.ts"))).toEqual(["./exercises"]);
    expect(importsDeValor(path.join(SRC, "lib/domain/tecnicas.ts"))).toEqual([]);
    expect(importsDeValor(path.join(SRC, "lib/domain/metas-nutricao.ts"))).toEqual([]);
  });
});

