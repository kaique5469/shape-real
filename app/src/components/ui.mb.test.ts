import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Dialog, SELECT_ESPACO, Select, alvoDoFocoInicial, devolverFoco, enterVaiPara } from "@/components/ui";

/**
 * M-B, trilha B2 (2026-11-28): o diálogo do app (RM-15: rolagem contida, dvh, foco no primeiro campo e foco de volta), o
 * Enter que não envia (RM-18) e o select denso do editor (RM-22). O jsdom não está no projeto (e não tem showModal):
 * as regras de foco são funções puras testadas com elementos de mentira; o resto, pelo HTML renderizado.
 */

/** Elemento de mentira: só o que as funções usam. */
function el(nome: string, o: { disabled?: boolean; desenhado?: boolean; conectado?: boolean } = {}) {
  const e = {
    nome,
    disabled: o.disabled ?? false,
    isConnected: o.conectado ?? true,
    focos: [] as (FocusOptions | undefined)[],
    getClientRects: () => (o.desenhado === false ? [] : [{}]),
    focus(op?: FocusOptions) {
      e.focos.push(op);
    },
  };
  return e;
}
type Falso = ReturnType<typeof el>;
const container = (lista: Falso[], seletores: string[] = []) => ({
  querySelectorAll: (sel: string) => {
    seletores.push(sel);
    return lista as unknown as NodeListOf<HTMLElement>;
  },
});

describe("RM-15 · alvoDoFocoInicial (o campo marcado com data-autofocus recebe o foco ao abrir)", () => {
  it("devolve o primeiro marcado e procura só por data-autofocus (sem o atributo valendo 'false')", () => {
    const nome = el("nome");
    const sels: string[] = [];
    expect(alvoDoFocoInicial(container([nome, el("outro")], sels))).toBe(nome);
    expect(sels).toEqual(['[data-autofocus]:not([data-autofocus="false"])']);
  });

  it("pula o desabilitado e o que não está desenhado (display: none); nenhum: null (o navegador decide)", () => {
    const busca = el("busca");
    expect(alvoDoFocoInicial(container([el("off", { disabled: true }), el("oculto", { desenhado: false }), busca]))).toBe(busca);
    expect(alvoDoFocoInicial(container([]))).toBeNull();
    expect(alvoDoFocoInicial(null)).toBeNull();
  });
});

describe("RM-15 · devolverFoco (no Esc, no 'Fechar' e no fundo, o foco volta a quem abriu)", () => {
  const body = el("body");
  const dentro = el("fechar");
  const dialogo = { contains: (n: unknown) => n === dentro };
  const doc = (ativo: Falso | null) => ({ activeElement: ativo, body }) as unknown as Pick<Document, "activeElement" | "body">;
  const abriu = () => el("Adicionar aluno") as unknown as Element & Falso;

  it("foco perdido no body: volta para quem abriu, sem rolar a página", () => {
    const quem = abriu();
    expect(devolverFoco(quem, dialogo, doc(body))).toBe(true);
    expect(quem.focos).toEqual([{ preventScroll: true }]);
  });

  it("foco ainda dentro do diálogo fechado, ou em nada: também volta", () => {
    const a = abriu();
    expect(devolverFoco(a, dialogo, doc(dentro))).toBe(true);
    const b = abriu();
    expect(devolverFoco(b, dialogo, doc(null))).toBe(true);
  });

  it("negativos: outra coisa já tem o foco (outro diálogo, campo da página), quem abriu saiu da página, era o body ou nada", () => {
    const quem = abriu();
    expect(devolverFoco(quem, dialogo, doc(el("campo da página")))).toBe(false);
    expect(devolverFoco(el("sumiu", { conectado: false }) as unknown as Element, dialogo, doc(body))).toBe(false);
    expect(devolverFoco(body as unknown as Element, dialogo, doc(body))).toBe(false);
    expect(devolverFoco(null, dialogo, doc(body))).toBe(false);
    expect(quem.focos).toEqual([]);
  });

  it("revisão da M-B: quem abriu e saiu da tela enquanto o diálogo estava aberto volta à vista (rola só o necessário)", () => {
    const quem = Object.assign(abriu(), { rolagens: [] as (ScrollIntoViewOptions | undefined)[] });
    (quem as unknown as { scrollIntoView: (o?: ScrollIntoViewOptions) => void }).scrollIntoView = (op) => void quem.rolagens.push(op);
    expect(devolverFoco(quem, dialogo, doc(body))).toBe(true);
    expect(quem.focos).toEqual([{ preventScroll: true }]);
    expect(quem.rolagens).toEqual([{ block: "nearest" }]);
  });

  it("o navegador já devolveu (o foco está em quem abriu): não mexe de novo", () => {
    const quem = abriu();
    expect(devolverFoco(quem, dialogo, doc(quem))).toBe(false);
    expect(quem.focos).toEqual([]);
  });
});

describe("RM-15 · corpo do diálogo", () => {
  it("rola sozinho sem arrastar a página de trás, com altura em dvh", () => {
    const h = renderToStaticMarkup(createElement(Dialog, { open: false, onClose: () => undefined, title: "Adicionar aluno", children: createElement("p", null, "x") }));
    // Revisão da M-B: o corpo ocupa o que sobra numa coluna com teto (cabeçalho + corpo nunca passam da janela; só o
    // corpo rola), e no computador o teto continua ~75dvh + o cabeçalho.
    expect(h).toContain('class="relative min-h-0 flex-1 overflow-y-auto overscroll-contain p-5"');
    expect(h).toMatch(/<dialog[^>]*class="[^"]*\bmax-h-\[min\(calc\(100dvh-1\.5rem\),calc\(75dvh\+4\.5rem\)\)\][^"]*\bflex-col\b[^"]*\bopen:flex\b/);
    // Nunca `flex` fixo: a folha do navegador (dialog:not([open]) { display: none }) perderia e o diálogo fechado apareceria.
    expect(h).not.toMatch(/<dialog[^>]*class="(?:[^"]*\s)?flex(?:\s[^"]*)?"/);
    expect(h).toContain('class="flex shrink-0 items-center justify-between gap-3 border-b border-rule px-5 py-3"');
    expect(h).not.toContain("75vh");
  });
});

describe("RM-18 · enterVaiPara (Enter no Nome leva ao WhatsApp em vez de enviar)", () => {
  const tecla = (key: string, isComposing = false) => {
    const e = { key, nativeEvent: { isComposing }, prevenido: 0, preventDefault: () => void e.prevenido++ };
    return e;
  };

  it("Enter: não envia (preventDefault) e põe o foco no próximo campo", () => {
    const e = tecla("Enter");
    const tel = el("whatsapp");
    expect(enterVaiPara(e, tel)).toBe(true);
    expect(e.prevenido).toBe(1);
    expect(tel.focos).toHaveLength(1);
  });

  it("composição aberta (acento, sugestão do teclado): o Enter é do teclado e passa", () => {
    const e = tecla("Enter", true);
    const tel = el("whatsapp");
    expect(enterVaiPara(e, tel)).toBe(false);
    expect(e.prevenido).toBe(0);
    expect(tel.focos).toHaveLength(0);
  });

  it("outras teclas passam; sem o próximo campo o Enter continua sem enviar", () => {
    const a = tecla("a");
    expect(enterVaiPara(a, el("whatsapp"))).toBe(false);
    expect(a.prevenido).toBe(0);
    const e = tecla("Enter");
    expect(enterVaiPara(e, null)).toBe(true);
    expect(e.prevenido).toBe(1);
  });
});

describe("RM-22 · Select denso", () => {
  const classe = (dense?: boolean) => /class="([^"]+)"/.exec(renderToStaticMarkup(createElement(Select, { dense, defaultValue: "a" }, createElement("option", { value: "a" }, "Sem validade"))))![1]!.split(" ");

  it("dense: 8 px à esquerda, 28 px à direita e a seta a 8 px da borda; sem o px-3 que vencia o className='px-2'", () => {
    const c = classe(true);
    expect(c).toEqual(expect.arrayContaining(["pl-2", "pr-7", "bg-[right_8px_center]", "h-11"]));
    expect(c).not.toContain("px-3");
    expect(c).not.toContain("pr-9");
    expect(SELECT_ESPACO.dense).toBe("pl-2 pr-7 bg-[right_8px_center]");
  });

  it("normal: os mesmos 12 px e 36 px de antes", () => {
    const c = classe();
    expect(c).toEqual(expect.arrayContaining(["pl-3", "pr-9", "bg-[right_12px_center]"]));
    expect(c).not.toContain("pl-2");
    expect(c).not.toContain("px-3");
  });
});
