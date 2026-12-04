import { describe, expect, it } from "vitest";
import { colunaDasReps, ehPorLado, fmtScheme, fmtSchemePartes } from "./format-scheme";

/** Rodada 4, trilha S: R4-11 b, exercício unilateral diz "por lado" (esquema, coluna da sessão e planilha). */
describe("fmtScheme e a coluna da sessão: 'por lado'", () => {
  it("aceite: unilateral da biblioteca → '3 × 10 por lado' e 'Reps (cada lado)'", () => {
    expect(fmtScheme({ sets: 3, repsMin: 10, repsMax: 10, exerciseId: "agachamento_bulgaro" })).toBe("3 × 10 por lado");
    expect(fmtScheme({ sets: 3, repsMin: 8, repsMax: 12, exerciseId: "remada_unilateral_halter" })).toBe("3 × 8–12 por lado");
    expect(colunaDasReps("agachamento_bulgaro", "reps")).toBe("Reps (cada lado)");
  });

  it("por tempo também (prancha lateral); cardio em minutos nunca", () => {
    expect(fmtScheme({ sets: 3, repsMin: 30, repsMax: 45, exerciseId: "prancha_lateral" })).toBe("3 × 30–45 s por lado");
    expect(colunaDasReps("prancha_lateral", "seg")).toBe("Segundos (cada lado)");
    expect(ehPorLado("prancha_lateral", "min")).toBe(false);
  });

  it("negativo: bilateral, exercício próprio sem a marca e sem exerciseId ficam como sempre", () => {
    expect(fmtScheme({ sets: 3, repsMin: 8, repsMax: 12, exerciseId: "supino_reto_barra" })).toBe("3 × 8–12");
    expect(fmtScheme({ sets: 3, repsMin: 30, repsMax: 45, exerciseId: "prancha" })).toBe("3 × 30–45 s");
    expect(fmtScheme({ sets: 4, repsMin: 10, repsMax: 10, exerciseId: "custom_nao_existe" })).toBe("4 × 10");
    expect(fmtScheme({ sets: 4, repsMin: 10, repsMax: 10 })).toBe("4 × 10");
    expect(colunaDasReps("supino_reto_barra", "reps")).toBe("Reps");
    expect(ehPorLado(undefined)).toBe(false);
  });

  it("fmtSchemePartes: as mesmas partes de fmtScheme (a ficha estreita põe o 'por lado' embaixo)", () => {
    expect(fmtSchemePartes({ sets: 3, repsMin: 10, repsMax: 10, exerciseId: "agachamento_bulgaro" })).toEqual({ esquema: "3 × 10", porLado: true });
    expect(fmtSchemePartes({ sets: 3, repsMin: 30, repsMax: 45, exerciseId: "prancha" })).toEqual({ esquema: "3 × 30–45 s", porLado: false });
  });
});
