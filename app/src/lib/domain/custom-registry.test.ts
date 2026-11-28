import { afterEach, describe, expect, it } from "vitest";
import * as registro from "./custom-registry";
import { customExercises, getExercise, registerCustomExercises, searchExercises, unitOf } from "./exercises";
import { allFoods, customFoods, foodsVersion, FOODS, getFood, registerCustomFoods, type Food } from "./foods";
import type { Exercise } from "./types";

/**
 * M-B (RM-10.5): exercícios e alimentos próprios num registro fora das tabelas. O app-context registra direto no
 * registro (sem trazer as tabelas para todas as telas); exercises.ts e foods.ts leem dele e reexportam as mesmas funções.
 */

const ponte: Exercise = { id: "custom_ponte", name: "Ponte com elástico", group: "gluteos", implement: "elastico", pattern: "quadril", compound: false, unit: "seg" };
const remada: Exercise = { id: "custom_remada", name: "Remada articulada", group: "costas", implement: "maquina", pattern: "puxar_h", compound: true };
const iogurte: Food = { id: "custom_iogurte", name: "Iogurte proteico da casa", aliases: ["iogurte da casa"], kcal: 60, p: 9.4, c: 4.5, f: 0.5, category: "laticinio" };

afterEach(() => {
  registro.registerCustomExercises([]);
  registro.registerCustomFoods([]);
});

describe("registro de exercícios próprios", () => {
  it("registrar pelo registro aparece para getExercise, unitOf e a busca (com `custom: true`)", () => {
    registro.registerCustomExercises([ponte]);
    expect(getExercise("custom_ponte")).toEqual({ ...ponte, custom: true });
    expect(unitOf("custom_ponte")).toBe("seg");
    expect(searchExercises("ponte elastico")[0]?.id).toBe("custom_ponte");
    expect(customExercises()).toEqual([{ ...ponte, custom: true }]);
    expect(registro.customExerciseById("custom_ponte")?.custom).toBe(true);
  });

  it("registrar de novo troca a lista inteira (sair, trocar de perfil)", () => {
    registro.registerCustomExercises([ponte]);
    registro.registerCustomExercises([remada]);
    expect(getExercise("custom_ponte")).toBeUndefined();
    expect(getExercise("custom_remada")?.name).toBe("Remada articulada");
    registro.registerCustomExercises([]);
    expect(getExercise("custom_remada")).toBeUndefined();
    expect(customExercises()).toEqual([]);
  });

  it("exercises.ts reexporta as mesmas funções (o estado é um só)", () => {
    expect(registerCustomExercises).toBe(registro.registerCustomExercises);
    expect(customExercises).toBe(registro.customExercises);
    registerCustomExercises([remada]);
    expect(registro.customExercises().map((e) => e.id)).toEqual(["custom_remada"]);
  });

  it("um id da tabela nunca é trocado por um próprio com o mesmo id", () => {
    registro.registerCustomExercises([{ ...remada, id: "supino_reto_barra", name: "Outro nome" }]);
    expect(getExercise("supino_reto_barra")?.name).not.toBe("Outro nome");
  });
});

describe("registro de alimentos próprios", () => {
  it("registrar aparece em getFood e allFoods (próprios primeiro), e a versão muda a cada registro", () => {
    const antes = foodsVersion();
    registro.registerCustomFoods([iogurte]);
    expect(foodsVersion()).toBe(antes + 1);
    expect(getFood("custom_iogurte")).toEqual(iogurte);
    expect(allFoods()[0]).toEqual(iogurte);
    expect(allFoods()).toHaveLength(FOODS.length + 1);
    expect(customFoods()).toEqual([iogurte]);
    registro.registerCustomFoods([]);
    expect(foodsVersion()).toBe(antes + 2);
    expect(getFood("custom_iogurte")).toBeUndefined();
    expect(allFoods()).toHaveLength(FOODS.length);
  });

  it("foods.ts reexporta as mesmas funções", () => {
    expect(registerCustomFoods).toBe(registro.registerCustomFoods);
    expect(customFoods).toBe(registro.customFoods);
    registerCustomFoods([iogurte]);
    expect(registro.customFoodById("custom_iogurte")).toEqual(iogurte);
    expect(registro.customFoodsVersion()).toBe(foodsVersion());
  });
});
