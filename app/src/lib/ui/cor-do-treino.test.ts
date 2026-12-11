import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { COR_SEM_DIA, CORES_DOS_TREINOS, corDaSessao, corDoDia, corPorPosicao } from "./cor-do-treino";

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}
function contrast(a: string, b: string): number {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x! + 0.05) / (y! + 0.05);
}
const IRON = "#12151a";
const WHITE = "#ffffff";
const css = readFileSync(fileURLToPath(new URL("../../app/globals.css", import.meta.url)), "utf8");

describe("código de cor dos treinos", () => {
  it("segue a ordem da carga: A 25, B 20, C 15, D 10, E 5, F 1,25", () => {
    expect(CORES_DOS_TREINOS.map((c) => c.kg)).toEqual([25, 20, 15, 10, 5, 1.25]);
  });

  it("a tinta de cada anilha passa em 4,5:1 (texto normal)", () => {
    for (const c of CORES_DOS_TREINOS) {
      const ink = c.tinta === "white" ? WHITE : IRON;
      expect(contrast(c.hex, ink), `${c.rotulo} com tinta ${c.tinta}`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("o número moldado fica abaixo do fundo e a tinta sobre ele não piora", () => {
    for (const c of CORES_DOS_TREINOS) {
      const ink = c.tinta === "white" ? WHITE : IRON;
      expect(luminance(c.molde), c.rotulo).toBeLessThan(luminance(c.hex));
      // Onde o número passa por baixo do texto, o contraste continua acima de 4,5:1.
      expect(contrast(c.molde, ink), `${c.rotulo} sobre o molde`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("o fundo usa as variáveis das anilhas, que existem no :root com o mesmo hex", () => {
    for (const c of CORES_DOS_TREINOS) {
      const v = c.fundo.match(/^var\((--plate-[\w-]+)\)$/)?.[1];
      expect(v, c.rotulo).toBeTruthy();
      expect(css).toContain(`${v}:`);
    }
  });

  it("a superfície acompanha a tinta: escura só com branco, amarelo e claro com iron", () => {
    for (const c of CORES_DOS_TREINOS) {
      if (c.superficie === "dark") expect(c.tinta).toBe("white");
      else expect(c.tinta).toBe("iron");
    }
  });

  it("posição e chave", () => {
    expect(corPorPosicao(0).kg).toBe(25);
    expect(corPorPosicao(6).kg).toBe(25);
    expect(corPorPosicao(-1)).toBe(COR_SEM_DIA);
    expect(corPorPosicao(null)).toBe(COR_SEM_DIA);
    const dias = [{ key: "A" }, { key: "B" }, { key: "C" }];
    expect(corDoDia(dias, "C").kg).toBe(15);
    expect(corDoDia(dias, "Z")).toBe(COR_SEM_DIA);
    expect(corDoDia(null, "A")).toBe(COR_SEM_DIA);
  });

  it("treino registrado: pela ficha ativa, senão pela letra, senão cromo", () => {
    const ficha = { id: "p1", days: [{ key: "Push" }, { key: "Pull" }] };
    expect(corDaSessao({ programId: "p1", dayKey: "Pull" }, ficha).kg).toBe(20);
    expect(corDaSessao({ programId: "velha", dayKey: "c" }, ficha).kg).toBe(15);
    expect(corDaSessao({ programId: "velha", dayKey: "Legs" }, ficha)).toBe(COR_SEM_DIA);
    expect(corDaSessao({ programId: "p1" }, ficha)).toBe(COR_SEM_DIA);
  });
});
