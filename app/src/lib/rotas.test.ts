import { describe, expect, it } from "vitest";
import {
  MODO_DAS_ROTAS,
  hrefAluno,
  hrefAlunoNoModo,
  hrefFichaAluno,
  hrefFichaAlunoNoModo,
  hrefTreino,
  hrefTreinoNoModo,
  idsDaCasca,
  textoDaBusca,
  type Busca,
} from "@/lib/rotas";

/**
 * rotas.ts nos dois modos.
 * - "caminho" (Fundação da M-B): exatamente as URLs que as telas montavam à mão até o cb53a90. Cada linha abaixo é um
 *   endereço que existia no código (arquivo:linha do cb53a90 no comentário), comparado com o texto literal. As rotas
 *   [id] continuam respondendo por elas (links e histórico antigos), e é o modo da regra de corte do RM-13.
 * - "casca" (B4, RM-13, o modo do app): as mesmas telas em endereços estáticos que o service worker guarda uma vez.
 */

const ID = "a1";
const PID = "p1";
const alunoC = (id: string, busca?: Busca, hash?: string) => hrefAlunoNoModo("caminho", id, busca, hash);
const fichaC = (id: string, pid: string, busca?: Busca) => hrefFichaAlunoNoModo("caminho", id, pid, busca);
const treinoC = (pid: string, busca?: Busca) => hrefTreinoNoModo("caminho", pid, busca);
// Casca com o modo explícito: a regra de corte (MODO_DAS_ROTAS = "caminho") só muda a linha que fixa o modo do app.
const aluno = (id: string, busca?: Busca, hash?: string) => hrefAlunoNoModo("casca", id, busca, hash);
const ficha = (id: string, pid: string, busca?: Busca) => hrefFichaAlunoNoModo("casca", id, pid, busca);
const treino = (pid: string, busca?: Busca) => hrefTreinoNoModo("casca", pid, busca);

describe("modo do app", () => {
  it("casca (RM-13); as funções sem modo seguem o MODO_DAS_ROTAS", () => {
    expect(MODO_DAS_ROTAS).toBe("casca");
    expect(hrefAluno(ID, { aba: "ficha" })).toBe(hrefAlunoNoModo(MODO_DAS_ROTAS, ID, { aba: "ficha" }));
    expect(hrefFichaAluno(ID, PID, { enviada: 1 })).toBe(hrefFichaAlunoNoModo(MODO_DAS_ROTAS, ID, PID, { enviada: 1 }));
    expect(hrefTreino(PID, { salva: 1 })).toBe(hrefTreinoNoModo(MODO_DAS_ROTAS, PID, { salva: 1 }));
  });
});

describe("caminho · hrefAluno: as URLs do cb53a90", () => {
  it("sem busca e sem hash", () => {
    // tester.tsx:123, questionario-form.tsx:704, alunos/page.tsx:606, alunos/[id]/page.tsx:164 (aba resumo)
    expect(alunoC(ID)).toBe("/alunos/a1");
    expect(alunoC(ID, undefined)).toBe("/alunos/a1");
    expect(alunoC(ID, {})).toBe("/alunos/a1");
  });

  it("com busca, na ordem em que veio", () => {
    // receber/page.tsx:258, :299, :383
    expect(alunoC(ID, { aba: "resumo" })).toBe("/alunos/a1?aba=resumo");
    // questionario-form.tsx:631, :905
    expect(alunoC(ID, { aba: "resumo", questionario: "novo" })).toBe("/alunos/a1?aba=resumo&questionario=novo");
    // receber/page.tsx:277
    expect(alunoC(ID, { aba: "resumo", questionario: "novo", recebido: 1 })).toBe("/alunos/a1?aba=resumo&questionario=novo&recebido=1");
    // receber/page.tsx:746
    expect(alunoC(ID, { aba: "historico" })).toBe("/alunos/a1?aba=historico");
    // alunos/[id]/ficha/nova/page.tsx:49, alunos/[id]/ficha/[pid]/page.tsx:12, alunos/[id]/page.tsx:164
    expect(alunoC(ID, { aba: "ficha" })).toBe("/alunos/a1?aba=ficha");
    for (const aba of ["dieta", "evolucao", "historico", "relatorio"]) expect(alunoC(ID, { aba })).toBe(`/alunos/a1?aba=${aba}`);
    // student-form-state.ts:198
    expect(alunoC(ID, { novo: 1, pedir: 1 })).toBe("/alunos/a1?novo=1&pedir=1");
    expect(alunoC(ID, { novo: 1 })).toBe("/alunos/a1?novo=1");
  });

  it("com hash (program-editor.tsx:473), com ou sem o '#'", () => {
    expect(alunoC(ID, undefined, "resumo-aluno")).toBe("/alunos/a1#resumo-aluno");
    expect(alunoC(ID, undefined, "#resumo-aluno")).toBe("/alunos/a1#resumo-aluno");
    expect(alunoC(ID, { aba: "resumo" }, "resumo-aluno")).toBe("/alunos/a1?aba=resumo#resumo-aluno");
    expect(alunoC(ID, undefined, "")).toBe("/alunos/a1");
  });

  it("busca já montada (alunos/[id]/page.tsx:68, limpar o endereço): vai como está, e vazia não deixa '?'", () => {
    const q = new URLSearchParams("aba=ficha&novo=1&pedir=1");
    q.delete("novo");
    expect(alunoC(ID, q)).toBe("/alunos/a1?aba=ficha&pedir=1");
    expect(alunoC(ID, q)).toBe("/alunos/" + ID + (q.toString() ? "?" + q.toString() : ""));
    expect(alunoC(ID, new URLSearchParams(""))).toBe("/alunos/a1");
  });
});

describe("caminho · hrefFichaAluno: as URLs do cb53a90", () => {
  it("ficha nova", () => {
    // resumo-aluno.tsx:292, alunos/[id]/page.tsx:285, :289 (newHref), :641, next-steps.ts:148, :164
    expect(fichaC(ID, "nova")).toBe("/alunos/a1/ficha/nova");
    // resumo-aluno.tsx:298, next-steps.ts:156
    expect(fichaC(ID, "nova", { auto: 1 })).toBe("/alunos/a1/ficha/nova?auto=1");
  });

  it("ficha existente", () => {
    // program-list.tsx:111, :210, :237 (basePath "/alunos/<id>/ficha"), alunos/[id]/page.tsx:613
    expect(fichaC(ID, PID)).toBe("/alunos/a1/ficha/p1");
    // alunos/[id]/ficha/nova/page.tsx:60
    expect(fichaC(ID, PID, { enviada: 1 })).toBe("/alunos/a1/ficha/p1?enviada=1");
    // program-list.tsx:145
    expect(fichaC(ID, PID, { imprimir: 1 })).toBe("/alunos/a1/ficha/p1?imprimir=1");
  });
});

describe("caminho · hrefTreino: as URLs do cb53a90", () => {
  it("ficha própria", () => {
    // hoje/page.tsx:341, program-list.tsx:210, :237 (basePath "/treinos")
    expect(treinoC(PID)).toBe("/treinos/p1");
    // treinos/novo/page.tsx:23
    expect(treinoC(PID, { salva: 1 })).toBe("/treinos/p1?salva=1");
    // program-list.tsx:145
    expect(treinoC(PID, { imprimir: 1 })).toBe("/treinos/p1?imprimir=1");
  });
});

describe("casca (RM-13): os mesmos endereços, com o id na busca", () => {
  it("página do aluno: id primeiro, depois a busca na ordem em que veio, depois o hash", () => {
    expect(aluno(ID)).toBe("/alunos/ver?id=a1");
    expect(aluno(ID, {})).toBe("/alunos/ver?id=a1");
    expect(aluno(ID, { aba: "resumo" })).toBe("/alunos/ver?id=a1&aba=resumo");
    expect(aluno(ID, { aba: "resumo", questionario: "novo", recebido: 1 })).toBe("/alunos/ver?id=a1&aba=resumo&questionario=novo&recebido=1");
    expect(aluno(ID, { novo: 1, pedir: 1 })).toBe("/alunos/ver?id=a1&novo=1&pedir=1");
    expect(aluno(ID, undefined, "resumo-aluno")).toBe("/alunos/ver?id=a1#resumo-aluno");
    expect(aluno(ID, undefined, "#resumo-aluno")).toBe("/alunos/ver?id=a1#resumo-aluno");
    expect(aluno(ID, { aba: "resumo" }, "resumo-aluno")).toBe("/alunos/ver?id=a1&aba=resumo#resumo-aluno");
  });

  it("limpar o endereço com a busca atual da casca (que já traz o id): o id não se repete", () => {
    // semParametro (aluno-pagina.tsx): cópia de useSearchParams() sem os parâmetros que saem.
    const q = new URLSearchParams("id=a1&aba=ficha&novo=1&pedir=1");
    q.delete("pedir");
    expect(aluno(ID, q)).toBe("/alunos/ver?id=a1&aba=ficha&novo=1");
    expect(aluno(ID, new URLSearchParams("id=a1"))).toBe("/alunos/ver?id=a1");
    expect(aluno(ID, new URLSearchParams(""))).toBe("/alunos/ver?id=a1");
    // Um id velho na busca nunca vence o id pedido.
    expect(aluno("b2", new URLSearchParams("id=a1&aba=dieta"))).toBe("/alunos/ver?id=b2&aba=dieta");
    expect(aluno(ID, { id: "x", aba: "dieta" })).toBe("/alunos/ver?id=a1&aba=dieta");
  });

  it("ficha do aluno: sem pid é a ficha nova; com pid, id e pid na frente", () => {
    expect(ficha(ID, "nova")).toBe("/alunos/ver/ficha?id=a1");
    expect(ficha(ID, "nova", { auto: 1 })).toBe("/alunos/ver/ficha?id=a1&auto=1");
    expect(ficha(ID, PID)).toBe("/alunos/ver/ficha?id=a1&pid=p1");
    expect(ficha(ID, PID, { enviada: 1 })).toBe("/alunos/ver/ficha?id=a1&pid=p1&enviada=1");
    expect(ficha(ID, PID, { imprimir: 1 })).toBe("/alunos/ver/ficha?id=a1&pid=p1&imprimir=1");
    expect(ficha(ID, PID, new URLSearchParams("id=zz&pid=yy&enviada=1"))).toBe("/alunos/ver/ficha?id=a1&pid=p1&enviada=1");
  });

  it("ficha própria", () => {
    expect(treino(PID)).toBe("/treinos/ver?id=p1");
    expect(treino(PID, { salva: 1 })).toBe("/treinos/ver?id=p1&salva=1");
    expect(treino(PID, { imprimir: 1 })).toBe("/treinos/ver?id=p1&imprimir=1");
  });

  it("idsDaCasca lê de volta o que o rotas.ts escreve (id e pid, ficha nova sem pid)", () => {
    const ler = (href: string) => idsDaCasca(new URL(href, "https://app.test").searchParams);
    expect(ler(aluno(ID, { aba: "ficha" }))).toEqual({ id: ID, pid: null });
    expect(ler(ficha(ID, "nova", { auto: 1 }))).toEqual({ id: ID, pid: null });
    expect(ler(ficha(ID, PID, { enviada: 1 }))).toEqual({ id: ID, pid: PID });
    expect(ler(treino(PID, { salva: 1 }))).toEqual({ id: PID, pid: null });
    expect(ler("/alunos/ver")).toBeNull();
    expect(ler("/alunos/ver?id=")).toBeNull();
    expect(ler("/alunos/ver/ficha?id=a1&pid=")).toEqual({ id: "a1", pid: null });
  });
});

describe("encodeURIComponent sempre, nos dois modos", () => {
  // Ids que o app gera ou semeia: UUID (uid()), "id-…" (uid() sem crypto), exemplos do demo e do modo teste.
  const IDS_DO_APP = [
    "3f2b9c1e-8a4d-4f6b-9c2e-1d7a5b3e9f01",
    "id-k3x9q2m1lp0",
    "demo-atleta",
    "demo-personal",
    "demo-aluna-1",
    "demo-aluno-2",
    "demo-aluna-3",
    "teste-personal",
    "teste-solo",
    "teste-ex-1",
    "teste-ex-2",
    "teste-ex-3",
  ];

  it("caminho: os ids do app não mudam com o encode (a URL é a mesma de antes, que não codificava)", () => {
    for (const id of IDS_DO_APP) {
      expect(alunoC(id)).toBe("/alunos/" + id);
      expect(alunoC(id, { aba: "resumo" })).toBe("/alunos/" + id + "?aba=resumo");
      expect(fichaC(id, "nova")).toBe("/alunos/" + id + "/ficha/nova");
      expect(fichaC(id, id, { enviada: 1 })).toBe("/alunos/" + id + "/ficha/" + id + "?enviada=1");
      expect(treinoC(id)).toBe("/treinos/" + id);
    }
  });

  it("casca: os ids do app vão como estão e voltam iguais", () => {
    for (const id of IDS_DO_APP) {
      expect(aluno(id)).toBe("/alunos/ver?id=" + id);
      expect(ficha(id, id, { enviada: 1 })).toBe("/alunos/ver/ficha?id=" + id + "&pid=" + id + "&enviada=1");
      expect(treino(id)).toBe("/treinos/ver?id=" + id);
      expect(idsDaCasca(new URL(ficha(id, id), "https://app.test").searchParams)).toEqual({ id, pid: id });
    }
  });

  it("um id com caractere reservado sai codificado (igual aos links que já codificavam: receber e questionário)", () => {
    const id = "a b/c?d#e&f=g";
    expect(alunoC(id, { aba: "resumo" })).toBe("/alunos/" + encodeURIComponent(id) + "?aba=resumo");
    expect(alunoC("a b/c?d#e")).toBe("/alunos/a%20b%2Fc%3Fd%23e");
    expect(fichaC("a b/c?d#e", "a b/c?d#e")).toBe("/alunos/a%20b%2Fc%3Fd%23e/ficha/a%20b%2Fc%3Fd%23e");
    expect(treinoC("a b/c?d#e")).toBe("/treinos/a%20b%2Fc%3Fd%23e");
    // Na casca, o mesmo id volta inteiro pela busca.
    expect(aluno(id)).toBe("/alunos/ver?id=" + encodeURIComponent(id));
    expect(idsDaCasca(new URL(ficha(id, id, { aba: "x" }), "https://app.test").searchParams)).toEqual({ id, pid: id });
  });
});

describe("textoDaBusca", () => {
  it("null, undefined e false ficam de fora; true vira 1; número vira texto", () => {
    expect(textoDaBusca({ a: null, b: undefined, c: false, d: true, e: 0, f: "x" })).toBe("d=1&e=0&f=x");
    expect(textoDaBusca(undefined)).toBe("");
    expect(textoDaBusca({})).toBe("");
  });

  it("chave e valor codificados", () => {
    expect(textoDaBusca({ "a b": "c&d=e" })).toBe("a%20b=c%26d%3De");
  });

  it("chaves de fora (id e pid na casca), nos dois formatos de busca", () => {
    expect(textoDaBusca({ id: "x", aba: "ficha", pid: "y" }, ["id", "pid"])).toBe("aba=ficha");
    expect(textoDaBusca(new URLSearchParams("id=x&aba=ficha&pid=y"), ["id", "pid"])).toBe("aba=ficha");
    expect(textoDaBusca(new URLSearchParams("aba=ficha"), ["id"])).toBe("aba=ficha");
  });
});
