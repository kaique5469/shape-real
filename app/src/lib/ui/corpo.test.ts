import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { EXERCISES } from "@/lib/domain/exercises";
import { GROUP_LABEL } from "@/lib/domain/grupos";
import type { MuscleGroup } from "@/lib/domain/types";
import {
  CAIXA_DO_CORPO,
  coresDoCorpo,
  corpoDaSemana,
  corpoNoCampo,
  misturar,
  PARTES_DA_VISTA,
  PARTES_DO_GRUPO,
  partesAcesas,
  rotuloDoCorpo,
  sexoDoCorpo,
  vistaDoTreino,
  type LadoDoCorpo,
  type SexoDoCorpo,
} from "./corpo";

const svg = (sexo: SexoDoCorpo) => readFileSync(fileURLToPath(new URL(`../../../public/corpo/${sexo}-v1.svg`, import.meta.url)), "utf8");
function simbolo(sexo: SexoDoCorpo, lado: LadoDoCorpo): { viewBox: string; partes: Set<string> } {
  const m = new RegExp(`<symbol id="${lado}" viewBox="([^"]+)">([\\s\\S]*?)</symbol>`).exec(svg(sexo));
  if (!m) throw new Error(`sem símbolo ${sexo}#${lado}`);
  return { viewBox: m[1]!, partes: new Set([...m[2]!.matchAll(/var\(--m-([\w-]+),/g)].map((x) => x[1]!)) };
}

describe("corpo do treino", () => {
  it("todo grupo do app tem entrada; só o cardio não acende nada", () => {
    for (const g of Object.keys(GROUP_LABEL) as MuscleGroup[]) {
      expect(PARTES_DO_GRUPO[g], g).toBeDefined();
      if (g === "cardio") expect(PARTES_DO_GRUPO[g]).toEqual([]);
      else expect(PARTES_DO_GRUPO[g].length, g).toBeGreaterThan(0);
    }
  });

  it.each([
    ["fem", "frente"],
    ["fem", "costas"],
    ["mas", "frente"],
    ["mas", "costas"],
  ] as const)("o desenho %s#%s tem exatamente as partes da vista e a caixa certa", (sexo, lado) => {
    const s = simbolo(sexo, lado);
    expect([...s.partes].sort()).toEqual([...PARTES_DA_VISTA[lado]].sort());
    expect(s.viewBox).toBe(CAIXA_DO_CORPO[sexo][lado]);
  });

  it("toda parte que um grupo acende aparece em alguma vista", () => {
    const visiveis = new Set([...PARTES_DA_VISTA.frente, ...PARTES_DA_VISTA.costas]);
    for (const partes of Object.values(PARTES_DO_GRUPO)) for (const p of partes) expect(visiveis.has(p), p).toBe(true);
  });

  it("todo exercício da biblioteca que não é cardio acende alguma parte", () => {
    const apagados = EXERCISES.filter((e) => e.group !== "cardio" && partesAcesas([e]).size === 0).map((e) => e.id);
    expect(apagados).toEqual([]);
  });

  it("principal vence secundário; secundário só acende o que ninguém acendeu inteiro", () => {
    const a = partesAcesas([
      { group: "costas", secondary: ["biceps"] },
      { group: "biceps" },
      { group: "peito", secondary: ["triceps", "ombros"] },
    ]);
    expect(a.get("upper-back")).toBe("principal");
    expect(a.get("trapezius")).toBe("principal");
    expect(a.get("biceps")).toBe("principal");
    expect(a.get("triceps")).toBe("secundario");
    expect(a.get("deltoids")).toBe("secundario");
    expect(a.has("quadriceps")).toBe(false);
  });

  it("vista: costas e bíceps de costas (maquete do treino B); peito de frente; pernas de costas; nada aceso de frente", () => {
    expect(vistaDoTreino([{ group: "costas" }, { group: "costas" }, { group: "biceps" }])).toBe("costas");
    expect(vistaDoTreino([{ group: "peito" }, { group: "peito" }, { group: "ombros" }, { group: "triceps" }])).toBe("frente");
    expect(vistaDoTreino([{ group: "quadriceps" }, { group: "posteriores" }, { group: "gluteos" }])).toBe("costas");
    expect(vistaDoTreino([{ group: "ombros" }, { group: "cardio" }])).toBe("frente");
    expect(vistaDoTreino([])).toBe("frente");
  });

  it("sexo do desenho: M = masculino; F e sem informação = feminino", () => {
    expect(sexoDoCorpo("M")).toBe("mas");
    expect(sexoDoCorpo("F")).toBe("fem");
    expect(sexoDoCorpo(undefined)).toBe("fem");
  });

  it("cores: principal na cor do treino, secundário em meio tom sobre a pele", () => {
    expect(misturar("#ffffff", "#000000", 0.5)).toBe("#808080");
    const c = coresDoCorpo(new Map([["chest", "principal"], ["triceps", "secundario"]]), "#1e4fd0", "#000000");
    expect(c["--m-chest"]).toBe("#1e4fd0");
    expect(c["--m-triceps"]).toBe(misturar("#1e4fd0", "#000000", 0.45));
    expect(Object.keys(c)).toHaveLength(2);
  });

  it("corpo sobre o campo do dia: pele entre a face e o aro, músculos na tinta do campo", () => {
    const acesas = new Map([["upper-back", "principal"], ["biceps", "secundario"]] as const);
    const azul = corpoNoCampo(acesas, { hex: "#1e4fd0", aro: "#0d2a7d", tinta: "white" });
    expect(azul.pele).toBe(misturar("#1e4fd0", "#0d2a7d", 0.55));
    expect(azul.cores["--m-upper-back"]).toBe("#ffffff");
    expect(azul.cores["--m-biceps"]).toBe(misturar("#ffffff", azul.pele, 0.45));
    const amarelo = corpoNoCampo(acesas, { hex: "#f3b905", aro: "#9a6f00", tinta: "iron" });
    expect(amarelo.cores["--m-upper-back"]).toBe("#12151a");
    expect(amarelo.contorno).toBe(misturar("#9a6f00", "#000000", 0.7));
  });

  it("rótulo da figura: grupos principais na ordem, sem repetir e sem cardio; só cardio, nenhum", () => {
    const ex = (group: "costas" | "biceps" | "abdomen" | "cardio") => ({ group });
    expect(rotuloDoCorpo("B", [ex("costas"), ex("costas"), ex("biceps"), ex("cardio"), ex("abdomen")])).toBe("Músculos do treino B: costas, bíceps e abdômen");
    expect(rotuloDoCorpo("A", [ex("biceps")])).toBe("Músculos do treino A: bíceps");
    expect(rotuloDoCorpo("C", [ex("cardio")])).toBeNull();
    expect(rotuloDoCorpo("C", [])).toBeNull();
  });

  it("corpo da semana: cada parte na cor do treino que a trabalhou; principal vence secundário; empate, o mais recente", () => {
    const A = { cor: "#d3241c", exercicios: [{ group: "peito" as const, secondary: ["triceps" as const, "ombros" as const] }] };
    const B = { cor: "#1e4fd0", exercicios: [{ group: "costas" as const, secondary: ["biceps" as const] }, { group: "triceps" as const }] };
    const c = corpoDaSemana([A, B], "#000000");
    expect(c["--m-chest"]).toBe("#d3241c");
    expect(c["--m-deltoids"]).toBe(misturar("#d3241c", "#000000", 0.45));
    // Tríceps: secundário no A, principal no B → azul cheio.
    expect(c["--m-triceps"]).toBe("#1e4fd0");
    expect(c["--m-upper-back"]).toBe("#1e4fd0");
    // Principal depois não perde para secundário que vem depois.
    const c2 = corpoDaSemana([B, A], "#000000");
    expect(c2["--m-triceps"]).toBe("#1e4fd0");
    // Dois principais: o mais recente.
    expect(corpoDaSemana([A, { cor: "#12843f", exercicios: [{ group: "peito" }] }], "#000000")["--m-chest"]).toBe("#12843f");
    expect(corpoDaSemana([])).toEqual({});
  });

  it("o arquivo do desenho leva a licença MIT de origem", () => {
    for (const s of ["fem", "mas"] as const) {
      expect(svg(s)).toContain("react-muscle-highlighter");
      expect(svg(s)).toContain("MIT License");
      expect(svg(s)).toContain("Permission is hereby granted");
    }
  });

  // Um "--" dentro de comentário torna o XML inválido e o navegador descarta o arquivo inteiro: o <use> não desenha
  // nada e nenhum erro aparece no console (aconteceu na primeira versão, com "--m-<parte>" no comentário).
  it("o arquivo do desenho é XML bem formado: comentários sem '--', um <svg> com namespace, símbolos fechados", () => {
    for (const s of ["fem", "mas"] as const) {
      const t = svg(s);
      for (const c of t.matchAll(/<!--([\s\S]*?)-->/g)) expect(c[1]).not.toContain("--");
      expect(t.startsWith('<svg xmlns="http://www.w3.org/2000/svg">')).toBe(true);
      expect(t.match(/<symbol /g)?.length).toBe(2);
      expect(t.match(/<\/symbol>/g)?.length).toBe(2);
      expect(t.trimEnd().endsWith("</svg>")).toBe(true);
      // Cada parte junta vários trechos num <path>: trecho aberto com "m" relativo contaria do fim do anterior e
      // deslocaria a figura (aconteceu no desenho feminino). O gerador escreve "M" absoluto no começo de cada trecho.
      for (const d of t.matchAll(/ d="([^"]+)"/g)) expect(d[1]!.startsWith("M ")).toBe(true);
    }
  });
});
