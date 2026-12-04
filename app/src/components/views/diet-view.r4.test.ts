import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { DietDemo, rotuloPorcaoUsual } from "@/components/landing/diet-demo";
import { EXEMPLO_REFEICOES, ItemLido, MSG_EXEMPLO_MONTADO, TEXTO_DIALOGO_EXEMPLO } from "@/components/views/diet-view";
import { itensComPorcaoUsual, parseDietText } from "@/lib/domain/nutrition";
import type { DietItem } from "@/lib/domain/types";

/**
 * Rodada 4, telas da trilha N: R4-08 (a) porção usual no item lido e na demonstração da landing; (c) "Trocar" e "Pesou
 * cru?" no item lido; (d) conversão e rodapé; decisão 2 nos textos do cardápio automático. O item lido é renderizado de
 * verdade; o que depende do estado do analisador é conferido no fonte.
 */

const fonte = (rel: string) => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8");
const dietView = fonte("./diet-view.tsx");
const texto = (h: string) =>
  h
    .replace(/<[^>]+>/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

function lido(t: string) {
  const l = parseDietText(t);
  const item = l.meals.flatMap((m) => m.items)[0]!;
  return { item, leitura: l.leitura[item.uid] };
}

const noop = () => {};
function render(item: DietItem, leitura: ReturnType<typeof lido>["leitura"], extra: { onTrocar?: () => void; onCru?: () => void } = {}) {
  return renderToStaticMarkup(createElement(ItemLido, { item, leitura, inputId: "q1", onGrams: noop, onRemove: noop, onConferido: noop, ...extra }));
}

describe("R4-08 (a): item lido sem quantidade", () => {
  it("diz qual porção usou, sem 'Confira' e sem total parcial", () => {
    const { item, leitura } = lido("arroz");
    const t = texto(render(item, leitura));
    expect(t).toContain("Sem quantidade: usei 3 colheres de servir (135 g). Ajuste se foi diferente.");
    expect(t).not.toContain("Confira");
  });

  it("com quantidade não aparece", () => {
    const { item, leitura } = lido("150g de arroz");
    expect(texto(render(item, leitura))).not.toContain("Sem quantidade");
  });
});

describe("R4-08 (d): conversão à vista no item lido", () => {
  it("'3 colheres de arroz' mostra a conta; '150g de arroz' não", () => {
    const a = lido("3 colheres de arroz");
    expect(texto(render(a.item, a.leitura))).toContain("3 colheres de servir ≈ 135 g (arroz branco cozido: 1 colher de servir = 45 g)");
    const b = lido("150g de arroz");
    expect(texto(render(b.item, b.leitura))).not.toContain("≈");
  });

  it("rodapé 'principalmente da Tabela TACO' no analisador, só na leitura do motor", () => {
    const analisador = dietView.slice(dietView.indexOf("function Analyzer("));
    expect(analisador).toContain('{res.leitura && recognized.length ? <p className="text-xs text-steel">{RODAPE_VALORES}</p> : null}');
  });
});

describe("R4-08 (c): Trocar e Pesou cru? no item lido", () => {
  it("'Trocar' com alvo de 44 px e o nome do alimento no nome acessível (começando pelo texto visível)", () => {
    const { item, leitura } = lido("150g de arroz");
    const h = render(item, leitura, { onTrocar: noop, onCru: noop });
    expect(h).toMatch(new RegExp(`<button type="button" aria-label="Trocar ${item.name}" class="[^"]*\\bmin-h-11\\b[^"]*">`));
    expect(texto(h)).toContain("Trocar");
  });

  it("'Pesou cru?' só quando há par cru na base, com 44 px", () => {
    const a = lido("150g de arroz");
    const h = render(a.item, a.leitura, { onTrocar: noop, onCru: noop });
    expect(texto(h)).toContain("Pesou cru? Usar arroz branco cru");
    expect(h).toMatch(/<button type="button" class="[^"]*\bmin-h-11\b[^"]*">Pesou cru\? Usar/);
    for (const t of ["3 colheres de arroz", "100 g de arroz cozido", "100 g de frango"]) {
      const b = lido(t);
      expect(texto(render(b.item, b.leitura, { onTrocar: noop, onCru: noop })), t).not.toContain("Pesou cru?");
    }
  });

  it("sem os callbacks (como na R3), nenhum botão novo", () => {
    const a = lido("150g de arroz");
    const t = texto(render(a.item, a.leitura));
    expect(t).not.toContain("Trocar");
    expect(t).not.toContain("Pesou cru?");
  });

  it("o analisador liga os dois: seletor com os mesmos gramas (até 3.000 g) e 'Pesou cru?' com o foco na quantidade", () => {
    const analisador = dietView.slice(dietView.indexOf("function Analyzer("), dietView.indexOf("export function ItemLido("));
    expect(analisador).toContain("onTrocar={() => setTrocando(i)}");
    expect(analisador).toContain("<FoodPicker open={Boolean(trocando)} swap={trocando ?? undefined} manterGramas maxG={3000} onClose={() => setTrocando(null)} onAdd={trocado} />");
    expect(analisador).toContain("revisar(trocarAlimento(res, trocando.uid, food, grams), `Trocado por ${food.name}.`);");
    expect(analisador).toMatch(/revisar\(trocarAlimento\(res, item\.uid, cru, item\.grams\)[^;]*;\s*focarDepois\(qtdId\(item\.uid\)\);/);
    const picker = dietView.slice(dietView.indexOf("function FoodPicker("), dietView.indexOf("function CreateFood("));
    expect(picker).toContain("if (swap && manterGramas) return setGrams(String(swap.grams));");
    expect(picker).toContain("disabled={g < 1 || g > maxG}");
  });

  it("nenhum evento novo nem chave nova: o analisador não chama track( na troca", () => {
    const trocas = dietView.slice(dietView.indexOf("function trocado("), dietView.indexOf("const recognized ="));
    expect(trocas).not.toMatch(/track\(/);
  });
});

describe("R4-08 (a): o exemplo do campo ensina a escrever com quantidade", () => {
  it("todas as linhas do exemplo são lidas sem porção usual e sem trecho desconhecido", () => {
    const l = parseDietText(EXEMPLO_REFEICOES.join("\n"));
    expect(l.unknown).toEqual([]);
    expect(itensComPorcaoUsual(l)).toEqual([]);
    expect(l.meals.flatMap((m) => m.items).length).toBeGreaterThanOrEqual(8);
  });

  it("o placeholder do aluno e do personal usam o exemplo (sem 'arroz, feijão' sem quantidade)", () => {
    expect(dietView).toContain('placeholder={coach ? `Cole aqui o que o aluno mandou no WhatsApp.\\n${EXEMPLO_REFEICOES[0]}\\n${EXEMPLO_REFEICOES[1]}` : EXEMPLO_REFEICOES.join("\\n")}');
    expect(dietView).not.toContain("Almoço: arroz, feijão, 150g de frango e salada");
  });
});

describe("R4-08 (a): demonstração da landing com a mesma regra", () => {
  const h = renderToStaticMarkup(createElement(DietDemo));
  const t = texto(h);

  it("o exemplo da landing ('café', 'salada' e 'iogurte natural' sem quantidade): 3 itens com porção usual, sem 'parcial'", () => {
    expect(t).toContain("3 itens com porção usual: escreva a quantidade se foi diferente.");
    expect(t).toContain("Sem quantidade: usei 1 prato (60 g). Ajuste se foi diferente.");
    expect(t).toContain("Sem quantidade: usei 1 pote (170 g). Ajuste se foi diferente.");
    expect(t).not.toContain("parcial");
    expect(h).toMatch(/<p role="status" class="sr-only"><\/p>/);
  });

  it("rodapé 'principalmente da Tabela TACO'; sem '(TACO)' sozinho", () => {
    expect(t).toContain("Valores aproximados, principalmente da Tabela TACO. No app, a dieta compara com as suas metas e mostra o que ajustar.");
    expect(fonte("../landing/diet-demo.tsx")).not.toContain("(TACO)");
  });

  it("rotuloPorcaoUsual: vazio sem porção usual", () => {
    expect(rotuloPorcaoUsual(0)).toBe("");
    expect(rotuloPorcaoUsual(1)).toBe("1 item com porção usual: escreva a quantidade se foi diferente.");
  });
});

describe("Decisão 2: textos do cardápio automático", () => {
  it("diálogo e mensagem depois de gerar", () => {
    expect(TEXTO_DIALOGO_EXEMPLO).toBe(
      "O app monta um exemplo com alimentos do dia a dia que fecha as metas de calorias e proteína. É um exemplo calculado pelo app, não um plano individual: troque alimentos e ajuste as porções.",
    );
    expect(MSG_EXEMPLO_MONTADO).toBe("Exemplo montado pelo app. Ajuste as porções e salve.");
  });

  it("estado vazio fala em exemplo calculado pelo app", () => {
    expect(dietView).toContain("Comece por um exemplo calculado pelo app, com alimentos do dia a dia que fecham as metas de calorias e proteína, ou monte refeição por refeição.");
    expect(dietView).not.toContain("Comece por um cardápio base");
  });
});
