import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

/**
 * Rodada 4, R4-17: o prompt de sistema da IA de dieta não se apresenta como nutricionista (título regulamentado).
 * O `SYSTEM` não é exportado (route.ts só exporta o que o Next aceita numa rota), então o teste lê o fonte.
 */

const fonte = readFileSync(fileURLToPath(new URL("../../app/api/ai/diet/route.ts", import.meta.url)), "utf8");
const SYSTEM = /const SYSTEM = `([\s\S]*?)`;/.exec(fonte)?.[1] ?? "";

describe("R4-17: SYSTEM da IA de dieta", () => {
  it("foi encontrado no fonte", () => {
    expect(SYSTEM.length).toBeGreaterThan(100);
  });

  it("começa com o assistente de alimentação que não é nutricionista", () => {
    expect(
      SYSTEM.startsWith(
        "Você é o assistente de alimentação do Shape Real. Você não é nutricionista e nunca se apresenta como tal; dá estimativas e orientações gerais.",
      ),
    ).toBe(true);
    expect(SYSTEM).toContain("não é nutricionista");
  });

  it("não casa /nutricionista virtual/ em lugar nenhum do arquivo", () => {
    expect(SYSTEM).not.toMatch(/nutricionista virtual/i);
    expect(fonte).not.toMatch(/nutricionista virtual/i);
  });

  it("o resto das regras ficou (condição clínica → acompanhamento com nutricionista; gramas do alimento pronto)", () => {
    expect(SYSTEM).toContain("recomende acompanhamento com nutricionista");
    expect(SYSTEM).toContain("Gramas sempre do alimento pronto para consumo.");
  });
});
