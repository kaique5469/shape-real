import type { Food } from "./foods";
import type { Exercise } from "./types";

/**
 * Exercícios e alimentos criados pelo usuário (personal ou aluno, e o personal do aluno), num registro em memória
 * carregado do repositório ao entrar (app-context, `refreshCustom`). `exercises.ts` e `foods.ts` consultam daqui.
 *
 * M-B (RM-10.5): o registro mora fora das tabelas para o app-context, que entra no pacote de todas as telas, registrar
 * sem importar a tabela de exercícios nem a de alimentos. Sem import de valor (há teste).
 */

let exercicios: Exercise[] = [];
let exerciciosPorId = new Map<string, Exercise>();

let alimentos: Food[] = [];
let alimentosPorId = new Map<string, Food>();
/** Muda a cada registro de alimentos (para quem guarda índices derivados, como o leitor da dieta). */
let versaoDosAlimentos = 0;

/** Troca a lista inteira (entrar, sair, trocar de perfil). Cada exercício ganha `custom: true`. */
export function registerCustomExercises(list: Exercise[]): void {
  exercicios = list.map((e) => ({ ...e, custom: true }));
  exerciciosPorId = new Map(exercicios.map((e) => [e.id, e]));
}

export function customExercises(): Exercise[] {
  return exercicios;
}

export function customExerciseById(id: string): Exercise | undefined {
  return exerciciosPorId.get(id);
}

/** Troca a lista inteira de alimentos próprios. */
export function registerCustomFoods(list: Food[]): void {
  alimentos = list;
  alimentosPorId = new Map(list.map((f) => [f.id, f]));
  versaoDosAlimentos++;
}

export function customFoods(): Food[] {
  return alimentos;
}

export function customFoodById(id: string): Food | undefined {
  return alimentosPorId.get(id);
}

export function customFoodsVersion(): number {
  return versaoDosAlimentos;
}
