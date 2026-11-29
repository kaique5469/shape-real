import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

/**
 * M-B (RM-11a): "Restaurar cópia" baixa a conferência do arquivo, o plano e a gravação no toque (`carregarRestauracao`,
 * o mesmo carregador da pré-carga). Sem rede e sem os arquivos guardados: o DataError com o texto honesto, nunca um
 * erro mudo. As props não mudam (o /entrar e o Hoje usam).
 */

vi.mock("@/lib/app-context", () => ({ useApp: () => ({ mode: "local", enterLocalProfile: vi.fn() }) }));
vi.mock("@/lib/analytics", () => ({ reportError: vi.fn(), track: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

const { RestoreBackupButton, TEXTO_RESTAURAR_SEM_REDE, modulosDaRestauracao } = await import("./backup-restore");
const { DataError } = await import("@/lib/data/repository");
const { TEXTO_RECARREGAR } = await import("@/lib/falha-de-carga");

describe("modulosDaRestauracao", () => {
  it("import que falha sem rede → DataError de rede com o texto honesto (e o próximo toque tenta de novo)", async () => {
    expect(TEXTO_RESTAURAR_SEM_REDE).toBe("Para restaurar sem internet, abra esta tela uma vez com internet.");
    vi.stubGlobal("navigator", { onLine: false });
    let vezes = 0;
    const modulos = { cliente: {}, restauracao: {} } as Awaited<ReturnType<typeof modulosDaRestauracao>>;
    const carregar = vi.fn(async () => {
      vezes++;
      if (vezes === 1) throw new TypeError("Failed to fetch dynamically imported module");
      return modulos;
    });
    const erro = await modulosDaRestauracao(carregar).catch((e: unknown) => e);
    expect(erro).toBeInstanceOf(DataError);
    expect((erro as InstanceType<typeof DataError>).message).toBe(TEXTO_RESTAURAR_SEM_REDE);
    expect((erro as InstanceType<typeof DataError>).code).toBe("network");
    await expect(modulosDaRestauracao(carregar)).resolves.toBe(modulos);
    vi.unstubAllGlobals();
  });

  it("revisão da M-B: com a rede ligada, o texto pede para recarregar (não diz 'sem internet')", async () => {
    vi.stubGlobal("navigator", { onLine: true });
    const erro = await modulosDaRestauracao(async () => {
      throw new TypeError("Failed to fetch dynamically imported module");
    }).catch((e: unknown) => e);
    vi.unstubAllGlobals();
    expect((erro as InstanceType<typeof DataError>).message).toBe(TEXTO_RECARREGAR);
    expect(TEXTO_RECARREGAR).toBe("Não deu para carregar esta parte do app. Toque em Recarregar e tente de novo.");
  });

  it("com rede, carrega os módulos de verdade (lerCopia, planejarRestauracao, restoreBackup, textos do plano)", async () => {
    const m = await modulosDaRestauracao();
    expect(typeof m.cliente.lerCopia).toBe("function");
    expect(typeof m.cliente.planejarRestauracao).toBe("function");
    expect(typeof m.cliente.restoreBackup).toBe("function");
    expect(typeof m.restauracao.textoDoPlano).toBe("function");
    expect(typeof m.restauracao.textoRodadasOmitidas).toBe("function");
    expect(m.restauracao.TEXTO_PROBLEMA_DA_COPIA.invalido).toMatch(/Esse arquivo não é uma cópia do Shape Real/);
  });
});

describe("RestoreBackupButton (mesmas props, sem baixar nada para aparecer)", () => {
  it("em /entrar: a linha 'Já usava o Shape Real? Restaurar cópia' com o texto de apoio", () => {
    const html = renderToStaticMarkup(createElement(RestoreBackupButton, { origin: "entrar" }));
    expect(html).toContain("Já usava o Shape Real?");
    expect(html).toContain("Restaurar cópia");
    expect(html).toContain("Salve o arquivo no celular");
    expect(html).toContain('type="file"');
  });

  it("em Conta: o botão secundário", () => {
    const html = renderToStaticMarkup(createElement(RestoreBackupButton, { origin: "conta" }));
    expect(html).toContain("Restaurar cópia");
    expect(html).not.toContain("Já usava o Shape Real?");
  });
});
