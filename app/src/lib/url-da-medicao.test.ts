import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { caminhoDaMedicao, enderecoDoErroDoServidor, urlDaMedicao } from "./url-da-medicao";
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

  it("caminho sem a barra inicial, busca ou # soltos: sai tudo do '?' ou do '#' em diante (como antes saíam o ?k= e o #)", () => {
    expect(urlDaMedicao("testar?k=segredo", O)).toBe("testar");
    expect(urlDaMedicao("questionario#d=1.X", O)).toBe("questionario");
    expect(urlDaMedicao("./sessao?p=p-91", O)).toBe("./sessao");
    expect(urlDaMedicao("?k=segredo", O)).toBe("");
    expect(urlDaMedicao("#d=1.X", O)).toBe("");
  });

  it("barras repetidas no começo do caminho não deixam o id escapar", () => {
    expect(urlDaMedicao("//alunos/id-7f3a", O)).toBe("/alunos/:id");
    expect(urlDaMedicao(`${O}//alunos/id-7f3a/ficha/p-91`, O)).toBe(`${O}/alunos/:id/ficha/:pid`);
    expect(caminhoDaMedicao("/treinos//p-91")).toBe("/treinos/:id");
  });

  it("endereço que o URL não entende (porta inválida): sem busca, sem #, sem usuário e sem ids", () => {
    expect(urlDaMedicao("https://u:s@app.test:99999/alunos/id-7f3a/ficha/p-91?id=x#d=1", O)).toBe("https://app.test:99999/alunos/:id/ficha/:pid");
  });
});

describe("erros do servidor (instrumentation.ts)", () => {
  it("o endereço do pedido sai como no navegador; o resto das propriedades não é tocado", () => {
    expect(
      enderecoDoErroDoServidor({
        $pathname: "/alunos/id-7f3a/ficha/p-91",
        $request_path: "/convite/AB12CD34",
        $current_url: "https://app.test/treinos/p-91?id=x",
        $exception_source: "nextjs.render",
        $user_agent: "x",
      }),
    ).toEqual({ $pathname: "/alunos/:id/ficha/:pid", $request_path: "/convite/:codigo", $current_url: "https://app.test/treinos/:id" });
    expect(enderecoDoErroDoServidor({})).toEqual({});
  });
  it("instrumentation.ts passa a limpeza no beforeCapture do @posthog/next", () => {
    const f = readFileSync(path.resolve(__dirname, "../instrumentation.ts"), "utf8");
    expect(f).toContain("beforeCapture: ({ properties }) => enderecoDoErroDoServidor(properties),");
  });
});

describe("Referer só com a origem (next.config.ts)", () => {
  it("Referrer-Policy strict-origin: o envio do fim da página e o script de erros não levam o endereço inteiro", () => {
    const f = readFileSync(path.resolve(__dirname, "../../next.config.ts"), "utf8");
    expect(f).toContain('{ key: "Referrer-Policy", value: "strict-origin" },');
    expect(f).not.toContain("strict-origin-when-cross-origin\" }");
  });
});

describe("'Chamar' da fila do painel fora da captura automática (todos os motivos)", () => {
  it("o link tem ph-no-capture sempre; o student_contacted continua só fora da dor", () => {
    const f = readFileSync(path.resolve(__dirname, "../app/(painel)/alunos/page.tsx"), "utf8");
    expect(f).toMatch(/className="ph-no-capture inline-flex h-11 w-full[^"]*"\s*>\s*<MessageCircle[^>]*\/>\s*<span className="truncate">Chamar \{name\}<\/span>/);
    expect(f).toContain("const props = contatoParaMedicao(reason);");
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
  it("ids de clique mascarados pelo SDK e termo buscado fora (props, $set e $set_once)", () => {
    expect(f).toContain("mask_personal_data_properties: true,");
    expect(f).toContain("const CHAVE_TERMO_DE_BUSCA = /^(\\$initial_|\\$session_entry_)?ph_keyword$/;");
    for (const alvo of ["props", "event.$set", "event.$set_once"]) expect(f).toContain(`semTermoDeBusca(${alvo});`);
  });
});

describe("cliques sem a posição dos elementos (verificação final da rodada 4)", () => {
  it("posthog-init tira nth_child e nth_of_type de todo clique, no before_send", () => {
    const f = readFileSync(path.resolve(__dirname, "posthog-init.ts"), "utf8");
    expect(f).toContain('const POSICAO_NA_CADEIA = /(nth-child|nth-of-type)="\\d+"/g;');
    expect(f).toMatch(/stripLinkTargets\(props\);\s*semPosicaoDosElementos\(props\);/);
  });
  it("a linha do Histórico fica fora da captura automática, com ou sem dor", () => {
    const f = readFileSync(path.resolve(__dirname, "../components/views/history-view.tsx"), "utf8");
    expect(f).toContain('aria-expanded={isOpen} className="ph-no-capture flex w-full items-center gap-3 px-4 py-3 text-left"');
  });
});
