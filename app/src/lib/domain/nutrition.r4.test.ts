import { describe, expect, it } from "vitest";
import { FOODS, getFood } from "./foods";
import {
  RODAPE_VALORES,
  analisarLeitura,
  analyzeDiet,
  analyzeDietText,
  contaPorcaoUsual,
  editarItem,
  itensComPorcaoUsual,
  parseDietText,
  revisarAnalise,
  textoPorcaoUsual,
  trocarAlimento,
} from "./nutrition";

/**
 * Rodada 4, R4-08: alimentação revisável. (a) porção usual marcada; (d) conversão de medida caseira e de contagem à
 * vista e o rodapé "principalmente da Tabela TACO"; (c) "Trocar" e "Pesou cru?" mantendo os gramas (Q31), só com pares
 * cru/cozido que já estão na base. Nenhum valor nutricional novo.
 */
const METAS = { kcal: 2300, proteinG: 160, carbsG: 260, fatG: 70 };

const lidos = (text: string) => {
  const l = parseDietText(text);
  return l.meals.flatMap((m) => m.items).map((item) => ({ item, leitura: l.leitura[item.uid]! }));
};
const um = (text: string) => {
  const r = lidos(text);
  expect(r, text).toHaveLength(1);
  return r[0]!;
};

describe("R4-08 (a): porção usual quando o texto não tem quantidade", () => {
  it("'arroz e feijão' → 2 itens com porção usual, com o rótulo e os gramas usados", () => {
    const r = lidos("arroz e feijão");
    expect(r.map((x) => `${x.item.foodId}:${x.item.grams}`)).toEqual(["arroz_branco:135", "feijao_carioca:86"]);
    expect(r[0]!.leitura.porcaoUsual).toEqual({ rotulo: "3 colheres de servir", grams: 135 });
    expect(r[1]!.leitura.porcaoUsual).toEqual({ rotulo: "1 concha", grams: 86 });
  });

  it("'150g de arroz', '2 ovos', '1 concha de feijão' e '150 frango' não são porção usual", () => {
    for (const t of ["150g de arroz", "2 ovos", "1 concha de feijão", "150 frango", "1 pacote de bolacha 100g", "200 ml de leite"]) expect(um(t).leitura.porcaoUsual, t).toBeUndefined();
  });

  it("rótulos: plural da medida ('2 pegadores'), medida da base ('1 pote'), e sem medida caseira 'a porção usual'", () => {
    expect(um("macarrão").leitura.porcaoUsual).toEqual({ rotulo: "2 pegadores", grams: 220 });
    expect(um("iogurte natural").leitura.porcaoUsual).toEqual({ rotulo: "1 pote", grams: 170 });
    const semMedida = FOODS.find((f) => !f.unit && f.aliases.length);
    if (semMedida) {
      const l = um(semMedida.aliases[0]!);
      if (l.item.foodId === semMedida.id) expect(l.leitura.porcaoUsual).toEqual({ rotulo: "a porção usual", grams: 100 });
    }
  });

  it("texto do item lido e da demonstração", () => {
    expect(textoPorcaoUsual({ rotulo: "3 colheres de servir", grams: 135 })).toBe("Sem quantidade: usei 3 colheres de servir (135 g). Ajuste se foi diferente.");
    expect(textoPorcaoUsual({ rotulo: "a porção usual", grams: 100 })).toBe("Sem quantidade: usei a porção usual (100 g). Ajuste se foi diferente.");
    expect(textoPorcaoUsual({ rotulo: "1 filé", grams: 1200 })).toBe("Sem quantidade: usei 1 filé (1.200 g). Ajuste se foi diferente.");
    expect(contaPorcaoUsual(1)).toBe("1 item com porção usual");
    expect(contaPorcaoUsual(3)).toBe("3 itens com porção usual");
  });

  it("resumo '· N itens com porção usual', e o total NÃO vira parcial", () => {
    const a = analyzeDietText("Almoço: arroz e feijão, 150g de frango", METAS, 80);
    expect(a.parcial).toBe(false);
    expect(a.conferir).toBe(0);
    expect(a.summary).toMatch(/^3 alimentos lidos em 1 refeição: [\d.]+ kcal e \d+ g de proteína \(valores aproximados\) · 2 itens com porção usual\.$/);
    expect(itensComPorcaoUsual(a)).toHaveLength(2);
  });

  it("com pendência, a porção usual vem antes e o parcial continua no fim", () => {
    const a = analyzeDietText("arroz, 2 ovos, jabuticabaçu", METAS, 80);
    expect(a.summary).toMatch(/\(valores aproximados\) · 1 item com porção usual · 1 item não reconhecido: total parcial\.$/);
  });

  it("conselhos que comparam com a meta levam a ressalva; os outros não", () => {
    const a = analyzeDietText("Almoço: arroz e feijão, 150g de frango", METAS, 80);
    const faltam = a.adjustments.find((t) => t.startsWith("Faltam cerca de"));
    expect(faltam).toMatch(/^Faltam cerca de \d+ g de proteína \(com porção usual em 2 itens\)\. Equivale a/);
    expect(a.adjustments.find((t) => t.startsWith("Calorias"))).toMatch(/^Calorias \d+% abaixo da meta \([\d.]+ de 2\.300 kcal, com porção usual em 2 itens\)\./);
    expect(a.adjustments.find((t) => t.startsWith("Não encontrei salada"))).toBe("Não encontrei salada nem legumes. Inclua no almoço e no jantar: dão fibra e saciedade.");
    // "dentro da faixa", "proteína em dia" e "acima da meta" (direto no analyzeDiet, com refeições fixas).
    const muito = analyzeDiet(parseDietText("1 kg de frango, 1 kg de arroz").meals, METAS, 80, { porcaoUsual: 1 });
    expect(muito.highlights.find((t) => t.startsWith("Proteína em dia"))).toMatch(/^Proteína em dia: \d+ g de 160 g, com porção usual em 1 item\.$/);
    expect(muito.adjustments.find((t) => t.startsWith("Calorias"))).toMatch(/acima da meta \([\d.]+ de 2\.300 kcal, com porção usual em 1 item\)\. Reduza/);
    const meals = parseDietText("200g de frango, 300g de arroz, 2 colheres de azeite, 2 bananas, 3 pães franceses, 1 copo de leite").meals;
    const dentro = analyzeDiet(meals, { ...METAS, kcal: Math.round(analyzeDiet(meals, METAS).totals.kcal) }, 80, { porcaoUsual: 2 });
    expect(dentro.highlights.find((t) => t.startsWith("Calorias dentro"))).toMatch(/^Calorias dentro da faixa: [\d.]+ de [\d.]+ kcal, com porção usual em 2 itens\.$/);
  });

  it("sem porção usual, os conselhos ficam iguais aos de antes (mesma chamada sem a opção)", () => {
    const t = "Café: 2 ovos, 1 pão francês\nAlmoço: 150g de arroz, 1 concha de feijão, 130g de frango\nJantar: 200g de batata doce e 120g de patinho";
    const a = analyzeDietText(t, METAS, 80);
    const antes = analyzeDiet(parseDietText(t).meals, METAS, 80);
    expect(a.highlights).toEqual(antes.highlights);
    expect(a.adjustments).toEqual(antes.adjustments);
    expect(a.summary).not.toContain("porção usual");
  });

  it("editar a quantidade tira a marca (vira editado) e a ressalva some da conta", () => {
    const a = analyzeDietText("arroz", METAS, 80);
    const uid = a.meals[0]!.items[0]!.uid;
    const e = editarItem(a, uid, 200);
    expect(e.leitura[uid]).toEqual({ entrada: "arroz", editado: true });
    const r = revisarAnalise(e, METAS, 80, false);
    expect(r.summary).not.toContain("porção usual");
    expect([...r.highlights, ...r.adjustments].join(" ")).not.toContain("porção usual");
  });
});

describe("R4-08 (d): conversão de medida caseira e de contagem à vista", () => {
  it("'3 colheres de arroz' → ≈ 135 g com a medida da base", () => {
    expect(um("3 colheres de arroz").leitura.conversao).toBe("3 colheres de servir ≈ 135 g (arroz branco cozido: 1 colher de servir = 45 g)");
  });

  it("'150g de arroz' e '200 ml de leite' sem conversão de medida (a de ml continua a mesma)", () => {
    expect(um("150g de arroz").leitura.conversao).toBeUndefined();
    expect(um("200 ml de leite").leitura.conversao).toBe("200 ml ≈ 200 g (leite integral: 1 ml ≈ 1 g)");
  });

  it("contagem: '2 ovos' com '(… 1 unidade = 50 g)'; uma medida só, sem repetir a conta", () => {
    expect(um("2 ovos").leitura.conversao).toBe("2 unidades ≈ 100 g (ovo cozido: 1 unidade = 50 g)");
    expect(um("1 concha de feijão").leitura.conversao).toBe("1 concha ≈ 86 g (feijão carioca cozido)");
    expect(um("pão de forma 2 fatias").leitura.conversao).toBe("2 fatias ≈ 50 g (pão de forma tradicional: 1 fatia = 25 g)");
  });

  it("medida genérica (não é a da base para esse alimento): '(medida usual: …)'", () => {
    expect(um("2 fatias de frango").leitura.conversao).toBe("2 fatias ≈ 60 g (medida usual: 1 fatia = 30 g)");
    expect(um("2 colheres de chá de açúcar").leitura.conversao).toBe("2 colheres de chá ≈ 10 g (medida usual: 1 colher de chá = 5 g)");
  });

  it("os gramas lidos não mudaram (a conversão só mostra a conta que já era feita)", () => {
    const g = (t: string) => um(t).item.grams;
    expect([g("1,5 colher de sopa de azeite"), g("1/2 xícara de aveia"), g("1 concha de feijão"), g("1 scoop de whey"), g("2 colheres de sopa de arroz")]).toEqual([18, 40, 86, 30, 46]);
  });

  it("rodapé: 'principalmente da Tabela TACO' (a base também tem USDA e rótulos)", () => {
    expect(RODAPE_VALORES).toBe("Valores aproximados, principalmente da Tabela TACO.");
  });
});

describe("R4-08 (c): trocar o alimento mantém os gramas (Q31) e 'Pesou cru?' só com par na base", () => {
  it("trocar arroz cozido por cru: mesmos 100 g, macros do cru, editado, sem fator de rendimento", () => {
    const a = analyzeDietText("100 g de arroz", METAS, 80);
    const item = a.meals[0]!.items[0]!;
    const cru = getFood("arroz_cru")!;
    const t = trocarAlimento(a, item.uid, cru);
    const novo = t.meals[0]!.items[0]!;
    expect(novo).toMatchObject({ uid: item.uid, foodId: "arroz_cru", name: cru.name, grams: 100, kcal: cru.kcal });
    expect(novo.kcal).not.toBe(item.kcal);
    expect(t.leitura[item.uid]).toEqual({ entrada: "100 g de arroz", editado: true });
    // A leitura original não muda.
    expect(a.meals[0]!.items[0]!.foodId).toBe("arroz_branco");
  });

  it("trocar com gramas confirmados no seletor; item que pedia Confira deixa de pedir", () => {
    const a = analyzeDietText("100 g de feijão preto cru, 2 ovos", METAS, 80);
    expect(a.conferir).toBe(1);
    const feijao = a.meals[0]!.items[0]!;
    const t = trocarAlimento(a, feijao.uid, getFood("feijao_cru")!, 120);
    expect(t.meals[0]!.items[0]).toMatchObject({ foodId: "feijao_cru", grams: 120 });
    const r = revisarAnalise(t, METAS, 80, false);
    expect(r.conferir).toBe(0);
    expect(r.parcial).toBe(false);
  });

  it("uid desconhecido: nada muda", () => {
    const a = analyzeDietText("100 g de arroz", METAS, 80);
    const t = trocarAlimento(a, "nao-existe", getFood("arroz_cru")!);
    expect(t.meals).toEqual(a.meals);
  });

  it("'Pesou cru?' aparece em g/kg sem preparo escrito, com o par na base", () => {
    expect(um("150g de arroz").leitura.parCru).toEqual({ foodId: "arroz_cru", nome: "arroz branco cru" });
    expect(um("1 kg de arroz").leitura.parCru?.foodId).toBe("arroz_cru");
    expect(um("100g de macarrão").leitura.parCru).toEqual({ foodId: "macarrao_cru", nome: "macarrão cru" });
    expect(um("200 g de feijão").leitura.parCru).toEqual({ foodId: "feijao_cru", nome: "feijão carioca cru" });
    expect(um("1 pacote de macarrão 500g").leitura.parCru?.foodId).toBe("macarrao_cru");
  });

  it("não aparece: medida caseira, sem quantidade, preparo escrito, cru escrito, sem par na base", () => {
    for (const t of ["3 colheres de arroz", "arroz", "100 g de arroz cozido", "100 g de arroz cru", "100 g de arroz integral", "100 g de frango", "150 g de batata doce"])
      expect(um(t).leitura.parCru, t).toBeUndefined();
  });

  it("'ovo cru' continua com Confira (nenhuma entrada crua nova)", () => {
    const o = um("ovo cru");
    expect(o.leitura.confira).toBe("Você escreveu “cru” e a base só tem ovo cozido. Confira.");
    expect(o.leitura.parCru).toBeUndefined();
    expect(getFood("ovo_cru")).toBeUndefined();
  });

  it("os pares usados existem na base (nenhum valor novo)", () => {
    for (const [cozido, cru] of [["arroz_branco", "arroz_cru"], ["macarrao", "macarrao_cru"], ["feijao_carioca", "feijao_cru"]]) {
      expect(getFood(cozido!), cozido).toBeDefined();
      expect(getFood(cru!), cru).toBeDefined();
    }
  });

  it("analisarLeitura depois de 'Pesou cru?' refaz o total com o cru", () => {
    const a = analyzeDietText("100 g de arroz", METAS, 80);
    const uid = a.meals[0]!.items[0]!.uid;
    const r = analisarLeitura(trocarAlimento(a, uid, getFood("arroz_cru")!), METAS, 80);
    expect(r.totals.kcal).toBe(getFood("arroz_cru")!.kcal);
  });
});
