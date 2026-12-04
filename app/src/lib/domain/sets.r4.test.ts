import { describe, expect, it } from "vitest";
import * as progression from "./progression";
import { cargaDeTrabalho, cargaParaEspelhar, ESPELHO_TETO_ABSOLUTO_KG } from "./espelho-carga";
import { completedSets, loadOf, median, splitTypos } from "./sets";
import type { SetLog } from "./types";

/** Rodada 4, F0 (R4-07 b): a carga de trabalho e o espelho, os mesmos no fim do treino e no link. */
const s = (loadKg: number | null, reps: number | null = 10, done = true): SetLog => ({ loadKg, reps, done });
const log = (...sets: SetLog[]) => ({ sets });

describe("helpers movidos do progression (reexportados sem mudança)", () => {
  it("progression.splitTypos é o mesmo de sets.ts", () => {
    expect(progression.splitTypos).toBe(splitTypos);
    expect(progression.completedSets).toBe(completedSets);
  });

  it("median, loadOf e splitTypos como antes", () => {
    expect(median([3, 1, 2])).toBe(2);
    expect(median([4, 1, 3, 2])).toBe(2.5);
    expect(loadOf({ loadKg: null })).toBe(0);
    expect(loadOf({ loadKg: 42.5 })).toBe(42.5);
    expect(splitTypos([s(14), s(140), s(14)]).kept.map(loadOf)).toEqual([14, 14]);
    expect(splitTypos([s(50), s(55), s(60)]).ignored).toEqual([]);
    expect(splitTypos([s(4), s(40), s(40)]).ignored).toEqual([]);
  });
});

describe("cargaDeTrabalho", () => {
  it("40/400/40 → 40 (a série digitada errado não vale)", () => {
    expect(cargaDeTrabalho(log(s(40), s(400), s(40)), { assistida: false })).toBe(40);
  });

  it("pirâmide: a maior carga feita", () => {
    expect(cargaDeTrabalho(log(s(50), s(55), s(60)), { assistida: false })).toBe(60);
  });

  it("máquina assistida: a menor ajuda acima de 0 (30/25/20 → 20)", () => {
    expect(cargaDeTrabalho(log(s(30), s(25), s(20)), { assistida: true })).toBe(20);
    expect(cargaDeTrabalho(log(s(0), s(25)), { assistida: true })).toBe(25);
  });

  it("só séries feitas e com repetições contam", () => {
    expect(cargaDeTrabalho(log(s(40), s(80, 10, false), s(90, 0)), { assistida: false })).toBe(40);
  });

  it("sem carga (peso corporal, nada marcado) → null", () => {
    expect(cargaDeTrabalho(log(s(null), s(0)), { assistida: false })).toBeNull();
    expect(cargaDeTrabalho(log(s(50, 10, false)), { assistida: false })).toBeNull();
    expect(cargaDeTrabalho(log(), { assistida: true })).toBeNull();
  });
});

describe("cargaParaEspelhar", () => {
  it("carga nova vai para a ficha; igual → null", () => {
    expect(cargaParaEspelhar(40, 42.5)).toBe(42.5);
    expect(cargaParaEspelhar(40, 35)).toBe(35);
    expect(cargaParaEspelhar(40, 40)).toBeNull();
  });

  it("ficha com mais de 20 kg: acima do dobro não espelha; o dobro exato espelha", () => {
    expect(ESPELHO_TETO_ABSOLUTO_KG).toBe(20);
    expect(cargaParaEspelhar(30, 70)).toBeNull();
    expect(cargaParaEspelhar(30, 60)).toBe(60);
    expect(cargaParaEspelhar(20, 50)).toBe(50);
    expect(cargaParaEspelhar(10, 80)).toBe(80);
  });

  it("ficha sem carga recebe a nova; nova sem carga nunca apaga a da ficha", () => {
    expect(cargaParaEspelhar(null, 30)).toBe(30);
    expect(cargaParaEspelhar(undefined, 30)).toBe(30);
    expect(cargaParaEspelhar(0, 300)).toBe(300);
    expect(cargaParaEspelhar(40, 0)).toBeNull();
    expect(cargaParaEspelhar(40, -5)).toBeNull();
    expect(cargaParaEspelhar(40, Number.NaN)).toBeNull();
  });
});
