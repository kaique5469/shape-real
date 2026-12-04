import { defineConfig } from "vitest/config";
import path from "node:path";

// Fuso fixo (rodada 4, correção da revisão): datas de fixtures como "12/11" ou o recado de 03/12 dependiam do fuso da
// máquina (falhavam em UTC+14). O app é usado no Brasil; os testes rodam no fuso de São Paulo em qualquer máquina.
// Definido aqui, antes de os processos dos testes nascerem (eles herdam o ambiente).
process.env.TZ = "America/Sao_Paulo";

export default defineConfig({
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  test: { include: ["src/**/*.test.ts"], environment: "node" },
});
