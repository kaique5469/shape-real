import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { caminhoDaMedicao, urlDaMedicao } from "./url-da-medicao";
import { hrefAlunoNoModo, hrefFichaAlunoNoModo, hrefTreinoNoModo } from "./rotas";
import { sessionHref } from "./entry-points";

/**
 * R4-17: a medição nunca leva ids do aparelho nem a busca do endereço (só utm_*). Antes saíam só o ?k= e o #, e o
 * $current_url levava /alunos/ver?id=<aluno>, /alunos/ver/ficha?id=…&pid=… e /sessao?p=<ficha> (achado pré-existente).
 */
const O = "https://app.test";

describe("urlDaMedicao", () => {
  it.each([
    ["/alunos/ver?id=id-7f3a", "/alunos/ver"],
    ["/alunos/ver/ficha?id=id-7f3a&pid=p-91#d=1.X", "/alunos/ver/ficha"],
    ["/treinos/ver?id=p-91", "/treinos/ver"],
    ["/sessao?p=p-91&d=A&k=segredo", "/sessao"],
    [`${O}/testar?k=segredo#d=1.Y`, `${O}/testar`],
    [`${O}/questionario#d=1.X`, `${O}/questionario`],
    [`${O}/hoje`, `${O}/hoje`],
    ["/", "/"],
  ])("%s → %s", (entrada, saida) => {
    expect(urlDaMedicao(entrada, O)).toBe(saida);
  });

  it("os parâmetros de campanha ficam, na ordem; o resto sai", () => {
    expect(urlDaMedicao(`${O}/?utm_source=blog&id=x&utm_medium=post&utm_campaign=c&utm_content=a&utm_term=t&ref=z`, O)).toBe(
      `${O}/?utm_source=blog&utm_medium=post&utm_campaign=c&utm_content=a&utm_term=t`,
    );
    expect(urlDaMedicao("/entrar?utm_source=wa&k=1", O)).toBe("/entrar?utm_source=wa");
    expect(urlDaMedicao("/entrar?UTM_SOURCE=wa", O)).toBe("/entrar");
  });

  it("caminhos antigos com id e o convite viram marcadores; segmentos fixos ficam", () => {
    expect(urlDaMedicao("/alunos/id-7f3a", O)).toBe("/alunos/:id");
    expect(urlDaMedicao(`${O}/alunos/id-7f3a/ficha/p-91?x=1`, O)).toBe(`${O}/alunos/:id/ficha/:pid`);
    expect(urlDaMedicao("/alunos/id-7f3a/ficha/nova", O)).toBe("/alunos/:id/ficha/nova");
    expect(urlDaMedicao("/treinos/p-91", O)).toBe("/treinos/:id");
    expect(urlDaMedicao("/treinos/novo", O)).toBe("/treinos/novo");
    expect(urlDaMedicao("/convite/AB12CD34", O)).toBe("/convite/:codigo");
    for (const fixo of ["/alunos", "/alunos/", "/alunos/ver", "/alunos/ver/ficha", "/treinos", "/treinos/ver", "/conta"]) {
      expect(caminhoDaMedicao(fixo)).toBe(fixo);
    }
  });

  it("os endereços que o app monta saem sem id", () => {
    const hrefs = [sessionHref("p-91", "A")];
    for (const modo of ["casca", "caminho"] as const) {
      hrefs.push(
        hrefAlunoNoModo(modo, "id-7f3a", { aba: "ficha" }, "#d=1.X"),
        hrefFichaAlunoNoModo(modo, "id-7f3a", "p-91"),
        hrefFichaAlunoNoModo(modo, "id-7f3a", "nova"),
        hrefTreinoNoModo(modo, "p-91"),
      );
    }
    for (const href of hrefs) {
      const limpo = urlDaMedicao(href, O);
      expect(limpo, href).not.toMatch(/id-7f3a|p-91|\?/);
    }
  });

  it("referência externa: só origem e caminho (a busca de um buscador pode ter o que a pessoa digitou)", () => {
    expect(urlDaMedicao("https://www.google.com/search?q=dor+no+joelho", O)).toBe("https://www.google.com/search");
    expect(urlDaMedicao("https://usuario:senha@exemplo.com/a?b=1#c", O)).toBe("https://exemplo.com/a");
  });

  it("texto que não é endereço passa como está ($direct, vazio)", () => {
    for (const v of ["$direct", "", "ver", "javascript:void(0)"]) expect(urlDaMedicao(v, O)).toBe(v);
  });
});

describe("posthog-init usa a limpeza em todas as chaves de endereço", () => {
  const f = readFileSync(path.resolve(__dirname, "posthog-init.ts"), "utf8");
  it("cleanUrl chama urlDaMedicao e a chave inclui pathname", () => {
    expect(f).toContain('import { urlDaMedicao } from "@/lib/url-da-medicao";');
    expect(f).toContain('return typeof value === "string" ? urlDaMedicao(value, window.location.origin) : value;');
    expect(f).toContain("const CHAVE_DE_URL = /url|referrer|href|pathname/i;");
  });
  it("sem o pedido de feature flags, que não passa pelo before_send", () => {
    expect(f).toContain("advanced_disable_flags: true,");
  });
});
