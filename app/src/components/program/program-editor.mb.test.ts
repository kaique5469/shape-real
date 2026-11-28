import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { GRADE_DO_EXERCICIO } from "./program-editor";

/**
 * M-B, RM-22 (2026-11-28): no editor de ficha, a grade dos campos do exercício reflui (no máximo 3 colunas, cada uma com
 * pelo menos 5rem; cai para 2 com letra a 130% ou em 277 px) e os selects são densos de verdade (prop `dense`: o
 * className="px-2" de antes perdia para o px-3 do componente). MEDIDO antes (e2-grade/e2-alt2 na base): 2 cortes em 320
 * e 4 a 130% e em 277.
 */

const fonte = readFileSync(fileURLToPath(new URL("./program-editor.tsx", import.meta.url)), "utf8");

describe("RM-22 · grade do exercício", () => {
  it("auto-fill com coluna mínima de max(5rem, um terço do espaço): no máximo 3 colunas, 2 quando falta espaço", () => {
    expect(GRADE_DO_EXERCICIO.split(" ")).toEqual(["grid", "grid-cols-[repeat(auto-fill,minmax(max(5rem,calc((100%-1rem)/3)),1fr))]", "gap-2"]);
    expect(GRADE_DO_EXERCICIO).not.toContain("6.5rem");
  });

  it("a grade do exercício usa a constante; 'Técnica' ocupa a linha com col-span-full (col-span-3 criaria coluna implícita com 2 colunas)", () => {
    expect(fonte).toContain("<div className={GRADE_DO_EXERCICIO}>");
    expect(fonte).not.toMatch(/"col-span-3"|"col-span-3 /);
    expect(fonte).toContain('unit === "min" ? "col-span-full" : "col-span-full sm:col-span-1"');
  });

  it("a grade de Trocar, Duplicar e Remover continua com 3 colunas fixas", () => {
    expect(fonte).toMatch(/<div className="grid grid-cols-3 gap-2">\s*<Button variant="secondary" className="px-1!" onClick=\{\(\) => setPicker\(\{ replace: e\.uid \}\)\}>/);
  });
});

describe("RM-22 · selects densos", () => {
  it("os 6 selects das grades (Objetivo, Nível, Validade, Descanso, Contagem, Técnica) usam dense; nenhum className com px-2", () => {
    expect(fonte.match(/<Select\b/g) ?? []).toHaveLength(6);
    // 5 numa linha só (`… dense>`) e o da Contagem, com o onChange em várias linhas (`dense` sozinho na linha).
    expect(fonte.match(/\bdense>/g) ?? []).toHaveLength(5);
    expect(fonte.match(/^\s*dense\s*$/gm) ?? []).toHaveLength(1);
    expect(fonte).not.toMatch(/className="(h-11 )?px-2"/);
  });
});
