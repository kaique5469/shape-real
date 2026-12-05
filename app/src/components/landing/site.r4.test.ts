import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

/**
 * Rodada 4: decisão 3 (frase da dieta na página inicial) e R4-14 (a) (títulos que prometiam mais do que o app entrega).
 * A página inicial tem demonstração interativa, então é lida no fonte (como em site.r3-9.test.ts).
 */

const SRC = fileURLToPath(new URL("../../", import.meta.url));
const ler = (rel: string) => readFileSync(join(SRC, rel), "utf8");

function arquivos(dir: string): string[] {
  const out: string[] = [];
  for (const nome of readdirSync(dir)) {
    const full = join(dir, nome);
    if (statSync(full).isDirectory()) out.push(...arquivos(full));
    else if (/\.(tsx?|md)$/.test(nome) && !nome.includes(".test.")) out.push(full);
  }
  return out;
}

/** Texto de um h2 da página (o primeiro cujo conteúdo começa com `inicio`). */
function h2(landing: string, inicio: string): string | null {
  const re = /<h2[^>]*>([^<]*)<\/h2>/g;
  for (const m of landing.matchAll(re)) if (m[1]!.startsWith(inicio)) return m[1]!;
  return null;
}

describe("Decisão 3: a dieta na página inicial não promete 'entender porções'", () => {
  const landing = ler("app/(site)/page.tsx");

  it("h2 'Escreva o que comeu como no WhatsApp.' e o parágrafo começa com 'O app estima e mostra o que conferir.'", () => {
    expect(h2(landing, "Escreva")).toBe("Escreva o que comeu como no WhatsApp.");
    const depois = landing.slice(landing.indexOf("Escreva o que comeu como no WhatsApp.</h2>"));
    const p = /<p[^>]*>\s*([^<]*?)\s*<\/p>/.exec(depois)?.[1] ?? "";
    expect(p).toBe("O app estima e mostra o que conferir. As metas de calorias e proteína também são calculadas pelo app. Teste aqui:");
  });

  it("as frases antigas sumiram de src/app/(site)", () => {
    for (const f of arquivos(join(SRC, "app/(site)"))) {
      const t = readFileSync(f, "utf8");
      expect(t, f).not.toMatch(/planilha de nutricionista|entende porções/);
    }
  });
});

describe("R4-14 (a): títulos honestos na página inicial", () => {
  const landing = ler("app/(site)/page.tsx");

  it("FAQ 'Quem vê meus dados de saúde?' com a resposta de antes", () => {
    expect(landing).toContain('q: "Quem vê meus dados de saúde?",');
    expect(landing).toContain(
      "Medidas, fotos e dieta são dados sensíveis pela LGPD. No beta, tudo fica guardado no seu próprio celular, sem cadastro: só circula o que você mesmo envia pelo WhatsApp (e, no teste com IA por convite, o pedido feito à IA).",
    );
  });

  it("'Personal: todos os alunos num painel só.' e 'O próximo treino já começa com a carga da última vez.'", () => {
    expect(h2(landing, "Personal")).toBe("Personal: todos os alunos num painel só.");
    expect(h2(landing, "O próximo treino")).toBe("O próximo treino já começa com a carga da última vez.");
  });

  it("grep 'viva|seguros?|carga certa' em src/app/(site) vazio", () => {
    for (const f of arquivos(join(SRC, "app/(site)"))) expect(readFileSync(f, "utf8"), f).not.toMatch(/viva|seguros?|carga certa/);
  });

  it("o título final cabe em 3 linhas a 360 px: fonte de placa a 2,25rem no celular (redesenho de 05/12; MEDIDO: a linha mais longa tem 302 px dos 328)", () => {
    expect(landing).toContain('<h2 className="display-type mx-auto max-w-4xl text-[2.25rem] text-balance [--display-leading:0.98] sm:text-[4rem] lg:text-[5rem]">O próximo treino já começa com a carga da última vez.</h2>');
  });

  it("a nota do RM-17 (resumo do FAQ com 44 px) continua", () => {
    expect(landing).toMatch(/<details key=\{f\.q\} className="group py-2">\s*<summary className="flex min-h-11 /);
  });
});
