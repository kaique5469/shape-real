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

const { TEXTO_JUNTO_SEM_REDE, erroDoJunto, modulosDoJunto } = await import("./questionario-form");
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
  it("modulosDoJunto: import que falha → DataError de rede com o texto; o próximo toque tenta de novo", async () => {
    expect(TEXTO_JUNTO_SEM_REDE).toBe("Suas respostas estão guardadas neste rascunho. Para concluir sem internet, abra Alunos uma vez com internet.");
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
    expect(fonte.match(/erroSalvar === "semRede" \? TEXTO_JUNTO_SEM_REDE : QTEXTO\.erroSalvar/g)).toHaveLength(2);
  });

  it("nenhum import estático do que é só do personal (o aluno do link não baixa)", () => {
    const imports = [...fonte.matchAll(/^import\s+(?!type\b)[^;]*?from\s+"([^"]+)"/gm)].map((m) => m[1]);
    for (const so of ["@/components/anamnese/conferir-diferencas", "@/components/anamnese/resumo-aluno", "@/lib/domain/anamnese-ficha", "@/lib/questionario-receber", "@/lib/hooks"]) expect(imports, so).not.toContain(so);
    expect(imports).toContain("@/lib/precarga");
  });
});
