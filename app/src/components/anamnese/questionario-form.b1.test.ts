import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";

/**
 * M-B (RM-12): o modo "junto" (do personal) carrega no toque em salvar o que o aluno do link nunca usa: aplicar ao
 * cadastro, comparar, "Conferir antes de salvar" e o resumo do fim. Sem rede e sem os módulos guardados (a pré-carga
 * não rodou ou o trim do SW apagou), o rascunho fica como está e o aviso diz o que fazer.
 */

vi.mock("@/lib/app-context", () => ({ useApp: () => ({ repo: {} }) }));
vi.mock("@/lib/analytics", () => ({ reportError: vi.fn(), track: vi.fn() }));

const { TEXTO_JUNTO_RECARREGAR, TEXTO_JUNTO_SEM_REDE, erroDoJunto, modulosDoJunto } = await import("./questionario-form");
const { DataError } = await import("@/lib/data/repository");

const fonte = readFileSync(path.resolve(__dirname, "questionario-form.tsx"), "utf8");
/** Corpo de uma função `const nome = async (...) => { ... };` do componente (até a próxima `const ` no mesmo recuo). */
function corpo(nome: string): string {
  const inicio = fonte.indexOf(`  const ${nome} = async`);
  expect(inicio, nome).toBeGreaterThan(0);
  const fim = fonte.indexOf("\n  const ", inicio + 10);
  return fonte.slice(inicio, fim);
}

describe("modo junto sem os módulos (sem rede)", () => {
  it("modulosDoJunto: import que falha sem rede → DataError de rede com o texto; o próximo toque tenta de novo", async () => {
    // Revisão da M-B: o texto anterior ("abra Alunos uma vez com internet") não se cumpria.
    expect(TEXTO_JUNTO_SEM_REDE).toBe("Suas respostas estão guardadas neste rascunho. Toque em salvar de novo quando a internet voltar.");
    vi.stubGlobal("navigator", { onLine: false });
    let vezes = 0;
    const modulos = { ficha: {}, receber: {}, conferir: {} } as Awaited<ReturnType<typeof modulosDoJunto>>;
    const carregar = vi.fn(async () => {
      vezes++;
      if (vezes === 1) throw new TypeError("Failed to fetch dynamically imported module");
      return modulos;
    });
    const erro = await modulosDoJunto(carregar).catch((e: unknown) => e);
    expect(erro).toBeInstanceOf(DataError);
    expect((erro as InstanceType<typeof DataError>).message).toBe(TEXTO_JUNTO_SEM_REDE);
    expect(erroDoJunto(erro)).toBe("semRede");
    await expect(modulosDoJunto(carregar)).resolves.toBe(modulos);
    vi.unstubAllGlobals();
  });

  it("revisão da M-B: com a rede ligada (sinal que caiu, app atualizado), o texto não diz 'sem internet' e pede para recarregar", async () => {
    vi.stubGlobal("navigator", { onLine: true });
    const erro = await modulosDoJunto(async () => {
      throw new TypeError("Failed to fetch dynamically imported module");
    }).catch((e: unknown) => e);
    vi.unstubAllGlobals();
    expect((erro as InstanceType<typeof DataError>).message).toBe(TEXTO_JUNTO_RECARREGAR);
    expect(TEXTO_JUNTO_RECARREGAR).toBe("Suas respostas estão guardadas neste rascunho. Toque em Recarregar e salve de novo.");
    expect(erroDoJunto(erro)).toBe("recarregar");
    // O aviso com "Recarregar" (o app instalado não tem o botão do navegador).
    expect(fonte).toMatch(/function AvisoDoJunto[\s\S]*?erro === "recarregar" \? \(\s*<div>\s*<BotaoRecarregar \/>/);
  });

  it("revisão da M-B: no junto, os módulos de salvar começam a baixar ao abrir, com rede, em ocioso (pelos carregadores da pré-carga)", () => {
    expect(fonte).toMatch(/if \(modo !== "junto" \|\| semRedeAgora\(\)\) return;[\s\S]*?void carregarJunto\(\)\.catch\(\(\) => \{\}\);\s*void carregarResumoDoJunto\(\)\.catch\(\(\) => \{\}\);[\s\S]*?requestIdleCallback\(pedir/);
  });

  it("erroDoJunto: a gravação que falhou (cota, por exemplo) continua 'Não deu para salvar'", () => {
    expect(erroDoJunto(new DataError("Acabou o espaço do app no navegador.", "limit"))).toBe("salvar");
    expect(erroDoJunto(new Error("qualquer"))).toBe("salvar");
    expect(erroDoJunto(undefined)).toBe("salvar");
  });

  it("salvarJunto carrega os módulos antes de qualquer gravação, e o erro de rede não apaga o rascunho nem vira relatório de erro", () => {
    const salvar = corpo("salvarJunto");
    const carrega = salvar.indexOf("await modulosDoJunto()");
    expect(carrega).toBeGreaterThan(0);
    for (const gravacao of ["repo.getProfile", "gravarJunto(", "setConferencia("]) expect(salvar.indexOf(gravacao), gravacao).toBeGreaterThan(carrega);
    expect(salvar).not.toContain("apagarRascunho");
    expect(salvar).toMatch(/if \(erro === "salvar"\) reportError\(/);
    // O rascunho só sai depois de gravar no perfil (gravarJunto) ou no "Sim, enviei" do link.
    const gravar = corpo("gravarJunto");
    expect(gravar.indexOf("apagarRascunho(chave)")).toBeGreaterThan(gravar.indexOf("repo.saveProfile("));
  });

  it("os avisos das duas telas do junto mostram o texto de rede quando é o caso", () => {
    expect(fonte).toMatch(/erro === "semRede" \? TEXTO_JUNTO_SEM_REDE : erro === "recarregar" \? TEXTO_JUNTO_RECARREGAR : QTEXTO\.erroSalvar/);
    expect(fonte.match(/<AvisoDoJunto erro=\{erroSalvar\}/g)).toHaveLength(2);
  });

  it("nenhum import estático do que é só do personal (o aluno do link não baixa)", () => {
    const imports = [...fonte.matchAll(/^import\s+(?!type\b)[^;]*?from\s+"([^"]+)"/gm)].map((m) => m[1]);
    for (const so of ["@/components/anamnese/conferir-diferencas", "@/components/anamnese/resumo-aluno", "@/lib/domain/anamnese-ficha", "@/lib/questionario-receber", "@/lib/hooks"]) expect(imports, so).not.toContain(so);
    expect(imports).toContain("@/lib/precarga");
  });
});
