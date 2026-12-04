import { describe, expect, it } from "vitest";
import { faixaDeDias } from "./faixas";

/** Rodada 4, F0 (R4-06 e): faixa de dias por dias de calendário no fuso do aparelho. Datas montadas no fuso local. */
const em = (a: number, m: number, d: number, h = 12, min = 0) => new Date(a, m - 1, d, h, min);
const iso = (dt: Date) => dt.toISOString();

describe("faixaDeDias", () => {
  it("bordas: 0, 1, 2, 3, 4, 7 e 8 dias", () => {
    const agora = em(2026, 12, 20, 9);
    const casos: Array<[number, string]> = [[0, "0"], [1, "1"], [2, "2-3"], [3, "2-3"], [4, "4-7"], [7, "4-7"], [8, ">7"], [40, ">7"]];
    for (const [dias, faixa] of casos) expect(faixaDeDias(iso(em(2026, 12, 20 - dias, 18)), agora), `${dias} dias`).toBe(faixa);
  });

  it("conta dias de calendário, não 24 h: 23h de um dia e 0h10 do seguinte = 1; 0h10 e 23h50 do mesmo dia = 0", () => {
    expect(faixaDeDias(iso(em(2026, 12, 3, 23, 0)), em(2026, 12, 4, 0, 10))).toBe("1");
    expect(faixaDeDias(iso(em(2026, 12, 4, 0, 10)), em(2026, 12, 4, 23, 50))).toBe("0");
  });

  it("virada de mês e de ano", () => {
    expect(faixaDeDias(iso(em(2026, 11, 30, 20)), em(2026, 12, 1, 8))).toBe("1");
    expect(faixaDeDias(iso(em(2026, 11, 28, 20)), em(2026, 12, 2, 8))).toBe("4-7");
    expect(faixaDeDias(iso(em(2026, 12, 31, 22)), em(2027, 1, 2, 8))).toBe("2-3");
    expect(faixaDeDias(iso(em(2026, 2, 27, 10)), em(2026, 3, 1, 10))).toBe("2-3");
  });

  it("data só com o dia (AAAA-MM-DD) vale como aquele dia no aparelho", () => {
    expect(faixaDeDias("2026-12-01", em(2026, 12, 4, 7))).toBe("2-3");
    expect(faixaDeDias("2026-12-04", em(2026, 12, 4, 23, 59))).toBe("0");
  });

  it("treino 'no futuro' (relógios diferentes) conta 0", () => {
    expect(faixaDeDias(iso(em(2026, 12, 6, 10)), em(2026, 12, 4, 10))).toBe("0");
  });

  it("data ilegível ou ausente → null (a chave fica fora do evento)", () => {
    for (const ruim of ["", "ontem", "2026-13-45", "NaN", null, undefined]) expect(faixaDeDias(ruim as string, em(2026, 12, 4))).toBeNull();
    expect(faixaDeDias(iso(em(2026, 12, 4)), new Date(Number.NaN))).toBeNull();
  });

  it("sem `agora`, usa a hora do aparelho", () => {
    expect(faixaDeDias(new Date().toISOString())).toBe("0");
  });
});
