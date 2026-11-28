import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

/**
 * M-B (RM-10.5): a demonstração baixa o exemplo no toque. Sem rede, a linha de erro (role=alert) aparece abaixo do botão
 * com o texto do DataError; antes, o erro sumia (só try/finally). As props não mudam (página inicial e /entrar).
 */

vi.mock("@/lib/app-context", () => ({ useApp: () => ({ startDemo: vi.fn() }) }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

const { DemoButton, TEXTO_DEMONSTRACAO_FALHOU, textoDoErroDaDemonstracao } = await import("./demo-button");
const { DataError } = await import("@/lib/data/repository");

describe("DemoButton", () => {
  it("o texto do DataError vai para a linha de erro; outro erro, o genérico", () => {
    const semRede = new DataError("O exemplo precisa de internet na primeira vez. Conecte e tente de novo.", "network");
    expect(textoDoErroDaDemonstracao(semRede)).toBe("O exemplo precisa de internet na primeira vez. Conecte e tente de novo.");
    expect(textoDoErroDaDemonstracao(new DataError("Acabou o espaço do app no navegador.", "limit"))).toBe("Acabou o espaço do app no navegador.");
    expect(textoDoErroDaDemonstracao(new TypeError("x is undefined"))).toBe(TEXTO_DEMONSTRACAO_FALHOU);
    expect(textoDoErroDaDemonstracao(undefined)).toBe(TEXTO_DEMONSTRACAO_FALHOU);
  });

  it("antes do toque: só o botão (sem linha de erro), com as props de sempre", () => {
    const html = renderToStaticMarkup(createElement(DemoButton, { role: "coach", variant: "secondary", size: "sm", children: "Demonstração do personal" }));
    expect(html).toContain("Demonstração do personal");
    expect(html).toContain("<button");
    expect(html).not.toContain('role="alert"');
  });
});
