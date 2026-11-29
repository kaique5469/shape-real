import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/**
 * M-B (RM-10.5): o exemplo (demonstração e modo teste) chega por `import()` no toque. Sem rede e sem o arquivo no
 * aparelho, `startDemo` e `startTester` dão o DataError com texto honesto, que o /testar e o botão da demonstração mostram.
 * A promessa nunca fica guardada: o próximo toque tenta de novo.
 */

class MemStorage {
  private m = new Map<string, string>();
  get length() {
    return this.m.size;
  }
  key(i: number) {
    return [...this.m.keys()][i] ?? null;
  }
  getItem(k: string) {
    return this.m.get(k) ?? null;
  }
  setItem(k: string, v: string) {
    this.m.set(k, String(v));
  }
  removeItem(k: string) {
    this.m.delete(k);
  }
}

vi.mock("@/lib/analytics", () => ({ track: vi.fn(), identify: vi.fn(), resetIdentity: vi.fn(), setContext: vi.fn(), reportError: vi.fn() }));

const TEXTO = "O exemplo precisa de internet na primeira vez. Conecte e tente de novo.";

beforeEach(() => {
  // data/local.ts só grava com `window` (no navegador); aqui o armazenamento é o simulado.
  vi.stubGlobal("window", globalThis);
  vi.stubGlobal("localStorage", new MemStorage());
  vi.stubGlobal("sessionStorage", new MemStorage());
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "");
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.doUnmock("@/lib/data/demo");
  vi.resetModules();
});

describe("carregarExemplo", () => {
  it("import que falha sem rede → DataError de rede com o texto; o próximo pedido tenta de novo (nada guardado)", async () => {
    vi.resetModules();
    vi.stubGlobal("navigator", { onLine: false });
    const { carregarExemplo, TEXTO_EXEMPLO_SEM_REDE } = await import("./app-context");
    const { DataError } = await import("./data/repository");
    expect(TEXTO_EXEMPLO_SEM_REDE).toBe(TEXTO);
    let vezes = 0;
    const falsoModulo = { seedDemo: vi.fn(), seedTester: vi.fn() } as unknown as typeof import("@/lib/data/demo");
    const importar = vi.fn(async () => {
      vezes++;
      if (vezes === 1) throw new TypeError("Failed to fetch dynamically imported module");
      return falsoModulo;
    });
    const erro = await carregarExemplo(importar).catch((e: unknown) => e);
    expect(erro).toBeInstanceOf(DataError);
    expect((erro as InstanceType<typeof DataError>).message).toBe(TEXTO);
    expect((erro as InstanceType<typeof DataError>).code).toBe("network");
    await expect(carregarExemplo(importar)).resolves.toBe(falsoModulo);
    expect(importar).toHaveBeenCalledTimes(2);
  });

  it("revisão da M-B: com a rede ligada (sinal que caiu, ou o app atualizado e o arquivo antigo fora do servidor), não diz 'precisa de internet'", async () => {
    vi.resetModules();
    vi.stubGlobal("navigator", { onLine: true });
    const { carregarExemplo, TEXTO_EXEMPLO_RECARREGAR } = await import("./app-context");
    expect(TEXTO_EXEMPLO_RECARREGAR).toBe("Não deu para baixar o exemplo. Toque em Recarregar e tente de novo.");
    const erro = await carregarExemplo(async () => {
      throw new TypeError("Failed to fetch dynamically imported module");
    }).catch((e: unknown) => e);
    expect((erro as Error).message).toBe(TEXTO_EXEMPLO_RECARREGAR);
  });
});

/** Monta o AppProvider no servidor e devolve o valor do contexto (as funções do useCallback já existem no render). */
async function contexto() {
  const mod = await import("./app-context");
  let valor: ReturnType<typeof mod.useApp> | null = null;
  const Sonda = () => {
    valor = mod.useApp();
    return null;
  };
  renderToStaticMarkup(createElement(mod.AppProvider, null, createElement(Sonda)));
  return valor as unknown as ReturnType<typeof mod.useApp>;
}

describe("startDemo e startTester sem o exemplo no aparelho", () => {
  it("o import de data/demo falha sem rede → DataError com o texto, e nada é gravado no aparelho", async () => {
    vi.resetModules();
    vi.stubGlobal("navigator", { onLine: false });
    vi.doMock("@/lib/data/demo", () => {
      throw new TypeError("Failed to fetch dynamically imported module");
    });
    const app = await contexto();
    const { DataError } = await import("./data/repository");
    for (const iniciar of [() => app.startDemo("coach"), () => app.startDemo("athlete"), () => app.startTester()]) {
      const erro = await iniciar().catch((e: unknown) => e);
      expect(erro).toBeInstanceOf(DataError);
      expect((erro as InstanceType<typeof DataError>).message).toBe(TEXTO);
    }
    // Nem perfil, nem sessão, nem a marca do modo teste.
    expect(localStorage.getItem("sr:session")).toBeNull();
    expect(localStorage.getItem("sr:tester")).toBeNull();
    expect(localStorage.getItem("sr:v1:profiles")).toBeNull();
  });

  it("com o exemplo disponível, startTester grava o ambiente de teste (o caminho de sempre continua)", async () => {
    vi.resetModules();
    const app = await contexto();
    const p = await app.startTester();
    expect(p.id).toBe("teste-personal");
    expect(localStorage.getItem("sr:tester")).toBe("1");
    expect(localStorage.getItem("sr:session")).toBe("teste-personal");
  });
});
