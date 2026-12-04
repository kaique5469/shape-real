import { describe, expect, it } from "vitest";
import { programToCsv, sessionsToCsv, SESSIONS_HEAD } from "./export-csv";
import type { ExerciseLog, Program, Session } from "./types";

/** Rodada 4, trilha S: R4-11 b na planilha (coluna "Unidade" com "(por lado)"). Dados fictícios. */
describe("planilhas: a unidade diz '(por lado)'", () => {
  const linhas = (csv: string) => csv.replace(/^﻿/, "").split("\r\n");
  const log = (exerciseId: string, name: string, unit?: ExerciseLog["unit"]): ExerciseLog => ({ uid: exerciseId, exerciseId, name, sets: [{ loadKg: 20, reps: 10, done: true }], ...(unit ? { unit } : {}) });
  const sessao: Session = {
    id: "s",
    userId: "u",
    dayKey: "A",
    startedAt: "2026-11-20T13:00:00Z",
    exercises: [log("agachamento_bulgaro", "Agachamento búlgaro"), log("supino_reto_barra", "Supino reto com barra")],
    volumeKg: 0,
    prs: [],
  };

  it("treinos: o cabeçalho não muda; a coluna 'Unidade' do unilateral é 'reps (por lado)'", () => {
    const [head, bulgaro, supino] = linhas(sessionsToCsv([sessao]));
    expect(head).toBe(SESSIONS_HEAD.join(";"));
    expect(bulgaro).toBe("20/11/2026;A;Agachamento búlgaro;1;20;10;reps (por lado);;200");
    expect(supino).toBe("20/11/2026;A;Supino reto com barra;1;20;10;reps;;200");
  });

  it("ficha: 'repetições (por lado)' só no unilateral", () => {
    const program: Program = {
      id: "p",
      ownerId: "u",
      createdBy: "u",
      name: "Ficha",
      system: "ab",
      goal: "hipertrofia",
      level: "iniciante",
      daysPerWeek: 2,
      active: true,
      source: "manual",
      createdAt: "2026-11-01T00:00:00Z",
      updatedAt: "2026-11-01T00:00:00Z",
      days: [
        {
          key: "A",
          title: "",
          focus: [],
          exercises: [
            { uid: "1", exerciseId: "agachamento_bulgaro", name: "Agachamento búlgaro", sets: 3, repsMin: 10, repsMax: 10, restSec: 60, technique: "normal" },
            { uid: "2", exerciseId: "supino_reto_barra", name: "Supino reto com barra", sets: 3, repsMin: 8, repsMax: 12, restSec: 90, technique: "normal" },
          ],
        },
      ],
    };
    const [, bulgaro, supino] = linhas(programToCsv(program));
    expect(bulgaro?.split(";")[7]).toBe("repetições (por lado)");
    expect(supino?.split(";")[7]).toBe("repetições");
  });
});
