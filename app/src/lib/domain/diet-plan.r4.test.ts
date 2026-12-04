import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { ORIGEM_EXEMPLO_DO_APP, dietOrigin, editorOriginLine, originLine, type DietOrigin } from "./diet-plan";
import type { DietPlan } from "./types";

/**
 * Rodada 4, decisão 2 do dono: o cardápio automático fica, com o rótulo "Exemplo calculado pelo app" onde ele aparece e
 * na origem do plano. A marca (`DietPlan.exemploDoApp`) é gravada ao gerar (motor ou IA) e não existe no que a pessoa
 * monta à mão ou pelo texto analisado. diet-plan.test.ts continua travando "Montado por você" sem a marca.
 */

const day = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
const plan = (extra: Partial<DietPlan> = {}): Pick<DietPlan, "createdBy" | "adjustedAt" | "exemploDoApp"> => ({ createdBy: "aluna", ...extra });
const rafael = { id: "rafa", name: "Rafael Nunes", recebido: { at: "2026-11-10T12:00:00Z", dietAt: "2026-11-10T12:00:00Z" } } as const;

describe("dietOrigin e originLine com a marca do exemplo", () => {
  it("próprio montado pelo app → 'Exemplo calculado pelo app' (leitura)", () => {
    const o = dietOrigin(plan({ exemploDoApp: true }), "aluna");
    expect(o).toEqual({ kind: "proprio", exemploDoApp: true });
    expect(originLine(o, day)).toBe("Exemplo calculado pelo app");
    expect(ORIGEM_EXEMPLO_DO_APP).toBe("Exemplo calculado pelo app");
  });

  it("próprio sem a marca (à mão, pelo texto, ou plano antigo) → 'Montado por você', sem chave a mais", () => {
    for (const p of [plan(), plan({ exemploDoApp: false }), plan({ createdBy: "" })]) {
      const o = dietOrigin(p, "aluna");
      expect(o).toStrictEqual({ kind: "proprio" });
      expect(originLine(o, day)).toBe("Montado por você");
    }
  });

  it("plano do personal nunca vira 'exemplo' (a marca não viaja no link; em 'Ver como aluno' o aluno não a veria)", () => {
    const o = dietOrigin(plan({ createdBy: "rafa", exemploDoApp: true }), "aluna", { remoteCoach: rafael });
    expect(o.kind).toBe("personal");
    expect(originLine(o, day)).toBe("Cardápio de Rafael · versão de 10/11");
    const visto = dietOrigin(plan({ createdBy: "rafa", exemploDoApp: true }), "aluna", { returnTo: { id: "rafa", name: "Rafael Nunes" } });
    expect(originLine(visto, day)).toBe("Cardápio de Rafael");
  });
});

describe("editorOriginLine (linha de origem no editor do cardápio)", () => {
  it("cardápio do personal no aparelho do aluno: a mesma linha da leitura", () => {
    const o = dietOrigin(plan({ createdBy: "rafa", adjustedAt: "2026-11-24T15:00:00Z" }), "aluna", { remoteCoach: rafael });
    expect(editorOriginLine(o, undefined, day)).toBe("Cardápio de Rafael · ajustado por você em 24/11");
  });

  it("próprio montado pelo app: 'Exemplo calculado pelo app'; montado à mão: nenhuma linha", () => {
    const comMarca = dietOrigin(plan({ exemploDoApp: true }), "aluna");
    expect(editorOriginLine(comMarca, true, day)).toBe("Exemplo calculado pelo app");
    const semMarca: DietOrigin = { kind: "proprio" };
    expect(editorOriginLine(semMarca, undefined, day)).toBeNull();
    expect(editorOriginLine(semMarca, false, day)).toBeNull();
  });

  it("personal no próprio aparelho (origem null): o cardápio que o app montou para o aluno também diz que é exemplo", () => {
    expect(editorOriginLine(null, true, day)).toBe("Exemplo calculado pelo app");
    expect(editorOriginLine(null, undefined, day)).toBeNull();
  });
});

describe("diet-view: a marca nasce só ao gerar, e os textos do exemplo (lidos no fonte)", () => {
  const fonte = readFileSync(fileURLToPath(new URL("../../components/views/diet-view.tsx", import.meta.url)), "utf8");
  const corpo = (nome: string) => {
    const i = fonte.indexOf(nome);
    const fim = fonte.indexOf("\n  }\n", i);
    return fonte.slice(i, fim);
  };

  it("generateLocal e generate gravam exemploDoApp: true; a mensagem diz que é exemplo", () => {
    for (const fn of ["function generateLocal(", "async function generate("]) {
      const c = corpo(fn);
      expect(c, fn).toContain("exemploDoApp: true");
      expect(c, fn).toContain("MSG_EXEMPLO_MONTADO");
      expect(c, fn).not.toContain("Cardápio montado. Ajuste as porções e salve.");
    }
    expect(fonte).toContain('export const MSG_EXEMPLO_MONTADO = "Exemplo montado pelo app. Ajuste as porções e salve.";');
  });

  it("montar do zero e usar o texto analisado não gravam a marca (blankDiet monta um plano novo, sem copiar a marca)", () => {
    const blank = corpo("function blankDiet(");
    expect(blank).not.toContain("exemploDoApp");
    expect(blank).not.toContain("...diet");
    expect(corpo("function usePlan(")).toContain("setDiet(blankDiet(targets, fresh))");
    // Só dois lugares gravam a marca: os dois de gerar.
    expect(fonte.match(/exemploDoApp: true/g)?.length).toBe(2);
  });

  it("o diálogo diz que é exemplo e não plano individual (com e sem IA)", () => {
    expect(fonte).toContain(
      'const TEXTO_EXEMPLO_NAO_INDIVIDUAL = "É um exemplo calculado pelo app, não um plano individual: troque alimentos e ajuste as porções.";',
    );
    expect(fonte).toContain(
      "export const TEXTO_DIALOGO_EXEMPLO = `O app monta um exemplo com alimentos do dia a dia que fecha as metas de calorias e proteína. ${TEXTO_EXEMPLO_NAO_INDIVIDUAL}`;",
    );
    const dialogo = fonte.slice(fonte.indexOf("<Dialog open={genOpen}"), fonte.indexOf("</Dialog>", fonte.indexOf("<Dialog open={genOpen}")));
    expect(dialogo).toContain("{TEXTO_EXEMPLO_NAO_INDIVIDUAL}");
    expect(dialogo).toContain("{TEXTO_DIALOGO_EXEMPLO}");
    expect(fonte).not.toContain("O app monta um cardápio base");
  });

  it("o editor mostra a origem pelo editorOriginLine (não só para o plano do personal)", () => {
    expect(fonte).toContain("const editorLine = diet ? editorOriginLine(origin, diet.exemploDoApp, fmtDayMonth) : null;");
    expect(fonte).toContain('{editorLine ? <p className="text-sm text-steel">{editorLine}</p> : null}');
    expect(fonte).not.toContain('origin && origin.kind === "personal" ? <p className="text-sm text-steel">{originLine(origin, fmtDayMonth)}</p>');
  });
});
