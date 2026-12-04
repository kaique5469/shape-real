import { describe, expect, it } from "vitest";
import { limparRecado, RECADO_MAX, textoDoRecado } from "./recado";

/** Rodada 4, F0 (decisão 1 do dono): o recado do personal, puro. */
const at = new Date(2026, 10, 20, 15, 30).toISOString();

describe("recado", () => {
  it("limite de 280 caracteres", () => {
    expect(RECADO_MAX).toBe(280);
  });

  it("limparRecado: sem espaços sobrando; quebra de linha vira espaço; vazio → null; não corta", () => {
    expect(limparRecado("  Foco na   técnica\n\nesta semana.  ")).toBe("Foco na técnica esta semana.");
    expect(limparRecado("   \n\t ")).toBeNull();
    expect(limparRecado("")).toBeNull();
    expect(limparRecado(null)).toBeNull();
    expect(limparRecado(undefined)).toBeNull();
    expect(limparRecado(123 as unknown as string)).toBeNull();
    expect(limparRecado("a".repeat(RECADO_MAX + 5))).toHaveLength(RECADO_MAX + 5);
  });

  it("textoDoRecado: 'Recado de {primeiro} ({dd/mm}): …'", () => {
    expect(textoDoRecado({ at, texto: "Capricha no aquecimento." }, "Carla Mendes")).toBe("Recado de Carla (20/11): Capricha no aquecimento.");
  });

  it("sem o nome do personal: 'Recado do seu personal ({dd/mm}): …'", () => {
    expect(textoDoRecado({ at, texto: "Bom treino!" })).toBe("Recado do seu personal (20/11): Bom treino!");
    expect(textoDoRecado({ at, texto: "Bom treino!" }, "   ")).toBe("Recado do seu personal (20/11): Bom treino!");
    expect(textoDoRecado({ at, texto: "Bom treino!" }, null)).toBe("Recado do seu personal (20/11): Bom treino!");
  });

  it("data ilegível: sem '(dd/mm)', nunca 'NaN/NaN'; data só com o dia vale como aquele dia", () => {
    expect(textoDoRecado({ at: "ontem", texto: "Oi" }, "Carla")).toBe("Recado de Carla: Oi");
    expect(textoDoRecado({ at: "", texto: "Oi" }, "Carla")).toBe("Recado de Carla: Oi");
    expect(textoDoRecado({ at: "2026-11-20", texto: "Oi" }, "Carla")).toBe("Recado de Carla (20/11): Oi");
  });

  it("nunca diz 'revisado', 'conferido' ou 'aprovado' (não é revisão)", () => {
    expect(textoDoRecado({ at, texto: "x" }, "Carla")).not.toMatch(/revis|confer|aprov/i);
  });
});
