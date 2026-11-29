import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Integração da M-B (retomada, 2026-11-28): o /testar começa a baixar o exemplo quando o arquivo da página roda (junto
 * com a hidratação), pelo mesmo carregarExemplo do app-context (um só import() do exemplo no código, para a página e o
 * startTester pedirem o mesmo arquivo). A falha antecipada é engolida: quem mostra a mensagem honesta é o startTester.
 */
const SRC = path.resolve(__dirname, "..");
const fonte = (rel: string) => readFileSync(path.join(SRC, rel), "utf8");

describe("/testar: exemplo antecipado", () => {
  it("chama carregarExemplo no topo do arquivo, só no navegador, sem deixar a falha escapar", () => {
    const s = fonte("app/testar/page.tsx");
    expect(s).toMatch(/^if \(typeof window !== "undefined"\) void carregarExemplo\(\)\.catch\(\(\) => \{\}\);$/m);
    expect(s).toMatch(/import \{ TEXTO_EXEMPLO_RECARREGAR, carregarExemplo, useApp \} from "@\/lib\/app-context";/);
  });

  it("o exemplo tem um só import() no código (app-context)", () => {
    const sites = ["lib/app-context.tsx", "app/testar/page.tsx", "components/landing/demo-button.tsx"].filter((f) => /import\("@\/lib\/data\/demo"\)/.test(fonte(f)));
    expect(sites).toEqual(["lib/app-context.tsx"]);
  });
});
