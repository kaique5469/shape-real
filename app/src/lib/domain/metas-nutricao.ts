import type { ActivityLevel, DietItem, DietPlan, Goal, MacroTargets, Profile, Sex } from "./types";

/**
 * Metas de nutrição (TMB, gasto do dia, macros) e totais da dieta, sem a tabela de alimentos. M-B (integração): saiu de
 * nutrition-base.ts para o Hoje (meta do dia), a Conta e o cadastro do aluno (rótulo do nível de atividade) e a leitura
 * da dieta (totais) não levarem os alimentos. nutrition-base.ts (e por ele nutrition.ts) reexporta tudo.
 */

export const ACTIVITY_FACTOR: Record<ActivityLevel, number> = {
  sedentario: 1.2,
  leve: 1.375,
  moderado: 1.55,
  alto: 1.725,
  atleta: 1.9,
};

export const ACTIVITY_LABEL: Record<ActivityLevel, string> = {
  sedentario: "Sedentário (trabalho sentado, sem treino)",
  leve: "Leve (treina 1–3x/semana)",
  moderado: "Moderado (treina 3–5x/semana)",
  alto: "Alto (treina 6–7x ou trabalho físico)",
  atleta: "Atleta (2 treinos/dia)",
};

/** Taxa metabólica basal — Mifflin-St Jeor. */
export function bmr(sex: Sex, weightKg: number, heightCm: number, age: number): number {
  const base = 10 * weightKg + 6.25 * heightCm - 5 * age;
  return Math.round(sex === "M" ? base + 5 : base - 161);
}

export function tdee(sex: Sex, weightKg: number, heightCm: number, age: number, activity: ActivityLevel): number {
  return Math.round(bmr(sex, weightKg, heightCm, age) * ACTIVITY_FACTOR[activity]);
}

/**
 * Metas de macros: déficit ou superávit moderado, proteína por kg e gordura mínima.
 * Para quem está com IMC acima de 30, proteína e gordura usam o peso equivalente a IMC 30
 * (senão a conta por kg de peso total dá números que ninguém come).
 */
export function macroTargets(input: {
  sex: Sex;
  weightKg: number;
  heightCm: number;
  age: number;
  activity: ActivityLevel;
  goal: Goal;
}): MacroTargets & { tdee: number } {
  const maintenance = tdee(input.sex, input.weightKg, input.heightCm, input.age, input.activity);
  const floor = input.sex === "M" ? 1500 : 1200;
  let kcal = maintenance;
  if (input.goal === "emagrecimento") kcal = maintenance * 0.8;
  if (input.goal === "hipertrofia") kcal = maintenance * 1.1;
  if (input.goal === "forca") kcal = maintenance * 1.05;
  kcal = Math.round(Math.max(kcal, floor) / 10) * 10;

  const h = input.heightCm / 100;
  const refKg = Math.min(input.weightKg, 30 * h * h);
  const proteinPerKg = input.goal === "emagrecimento" || input.goal === "hipertrofia" ? 2.0 : input.goal === "forca" ? 1.8 : 1.6;
  // Proteína nunca passa de 35% das calorias; gordura fica entre 0,8 g/kg e 30% das calorias.
  let proteinG = Math.round(Math.min(refKg * proteinPerKg, (kcal * 0.35) / 4));
  let fatG = Math.round(Math.min(Math.max(refKg * (input.goal === "emagrecimento" ? 0.8 : 0.9), (kcal * 0.2) / 9), (kcal * 0.3) / 9));
  let carbsG = Math.round((kcal - proteinG * 4 - fatG * 9) / 4);
  // Piso de carboidrato (treino sem carboidrato rende mal): tira primeiro da gordura, depois da proteína.
  const minCarbs = 100;
  if (carbsG < minCarbs) {
    const minFat = Math.round((kcal * 0.2) / 9);
    fatG = Math.max(minFat, Math.round((kcal - proteinG * 4 - minCarbs * 4) / 9));
    carbsG = Math.round((kcal - proteinG * 4 - fatG * 9) / 4);
    if (carbsG < minCarbs) {
      proteinG = Math.max(Math.round(refKg * 1.4), Math.round((kcal - fatG * 9 - minCarbs * 4) / 4));
      carbsG = Math.max(0, Math.round((kcal - proteinG * 4 - fatG * 9) / 4));
    }
  }
  return { kcal, proteinG, carbsG, fatG, tdee: maintenance };
}

export function targetsForProfile(p: Profile, now = new Date()): (MacroTargets & { tdee: number }) | null {
  if (!p.sex || !p.weightKg || !p.heightCm || !p.birthYear) return null;
  return macroTargets({
    sex: p.sex,
    weightKg: p.weightKg,
    heightCm: p.heightCm,
    age: now.getFullYear() - p.birthYear,
    activity: p.activity ?? "moderado",
    goal: p.goal ?? "saude",
  });
}

export function round1(v: number) {
  return Math.round(v * 10) / 10;
}

export function sumItems(items: DietItem[]): MacroTargets {
  const t = items.reduce(
    (a, i) => ({ kcal: a.kcal + i.kcal, proteinG: a.proteinG + i.proteinG, carbsG: a.carbsG + i.carbsG, fatG: a.fatG + i.fatG }),
    { kcal: 0, proteinG: 0, carbsG: 0, fatG: 0 },
  );
  return { kcal: Math.round(t.kcal), proteinG: round1(t.proteinG), carbsG: round1(t.carbsG), fatG: round1(t.fatG) };
}

export function dietTotals(diet: Pick<DietPlan, "meals">): MacroTargets {
  return sumItems(diet.meals.flatMap((m) => m.items));
}
