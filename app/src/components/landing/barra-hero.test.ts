import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { EXEMPLO } from "@/components/landing/barra-hero";
import { platesFor } from "@/lib/domain/plates";
import { loadIncrement } from "@/lib/domain/progression";

/**
 * A barra da primeira dobra (redesenho de 05/12) mostra uma conta do app, não um desenho: o exemplo tem de ser o que o
 * app faria. Supino reto com barra, 4 × 8 com 100 kg em todas as séries → +2,5 kg; anilhas por lado 25 + 15 → 25 + 15 + 1,25.
 */
describe("BarraHero: o exemplo é a conta do app", () => {
  it("o passo do exemplo é o loadIncrement do supino reto com barra a 100 kg", () => {
    expect(loadIncrement("supino_reto_barra", EXEMPLO.antes)).toBe(EXEMPLO.passo);
    expect(EXEMPLO.depois).toBe(EXEMPLO.antes + EXEMPLO.passo);
  });

  it("anilhas por lado: 100 kg = 25 + 15; 102,5 kg = 25 + 15 + 1,25 (barra de 20, sem sobra)", () => {
    const antes = platesFor(EXEMPLO.antes, EXEMPLO.barra);
    const depois = platesFor(EXEMPLO.depois, EXEMPLO.barra);
    expect(antes.perSide.map((p) => p.kg)).toEqual([25, 15]);
    expect(depois.perSide.map((p) => p.kg)).toEqual([25, 15, 1.25]);
    expect(antes.remainder).toBe(0);
    expect(depois.remainder).toBe(0);
  });

  it("o HTML do servidor já traz a frase com a próxima carga (sem JavaScript, a página continua certa)", () => {
    const fonte = readFileSync(fileURLToPath(new URL("./barra-hero.tsx", import.meta.url)), "utf8");
    expect(fonte).toContain("o app sobe para {kg(EXEMPLO.depois)} kg no próximo treino.");
    expect(fonte).toContain('window.matchMedia("(prefers-reduced-motion: reduce)")');
  });
});
