import { describe, expect, it } from "vitest";
import { nomeComTroca } from "./format";

/** Rodada 4, F0 (R4-10): o nome com a troca feita no treino. */
describe("nomeComTroca", () => {
  it("com troca: 'X (no lugar de Y)'", () => {
    expect(nomeComTroca({ name: "Leg press 45°", trocadoDe: { exerciseId: "agachamento_livre", name: "Agachamento livre" } })).toBe("Leg press 45° (no lugar de Agachamento livre)");
  });

  it("sem troca, troca nula ou de volta ao mesmo nome: só o nome", () => {
    expect(nomeComTroca({ name: "Supino reto" })).toBe("Supino reto");
    expect(nomeComTroca({ name: "Supino reto", trocadoDe: null })).toBe("Supino reto");
    expect(nomeComTroca({ name: "Supino reto", trocadoDe: { exerciseId: "supino_reto", name: "Supino reto" } })).toBe("Supino reto");
    expect(nomeComTroca({ name: "Supino reto", trocadoDe: { exerciseId: "x", name: "  " } })).toBe("Supino reto");
  });
});
