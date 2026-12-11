import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

/**
 * M-B, trilha B4 (RM-13): as rotas [id] antigas e as cascas estáticas renderizam os MESMOS componentes. As telas de
 * verdade são trocadas por marcas com as props recebidas; o que se confere aqui é quem cada rota chama e com o quê.
 */

const nav = vi.hoisted(() => ({ busca: new URLSearchParams() }));
vi.mock("next/navigation", () => ({ useSearchParams: () => nav.busca }));
vi.mock("@/components/ui", () => ({ Skeleton: () => createElement("b", { "data-esqueleto": "" }) }));
const marca = (tela: string) => (p: Record<string, string | undefined>) =>
  createElement("i", { "data-tela": tela, "data-id": p.id, "data-pid": p.pid, "data-modo": p.modo });
vi.mock("@/components/aluno/aluno-pagina", () => ({ AlunoPagina: marca("aluno") }));
vi.mock("@/components/aluno/nova-ficha-aluno", () => ({ NovaFichaAluno: marca("ficha-nova") }));
vi.mock("@/components/aluno/editar-ficha-aluno", () => ({ EditarFichaAluno: marca("ficha-editar") }));
vi.mock("@/components/aluno/ficha-propria", () => ({ FichaPropria: marca("ficha-propria") }));

const { default: AlunoIdPage } = await import("@/app/(painel)/alunos/[id]/page");
const { default: NovaFichaIdPage } = await import("@/app/(painel)/alunos/[id]/ficha/nova/page");
const { default: EditarFichaIdPage } = await import("@/app/(painel)/alunos/[id]/ficha/[pid]/page");
const { default: TreinoIdPage } = await import("@/app/(painel)/treinos/[id]/page");
const { default: AlunoVerPage } = await import("@/app/(painel)/alunos/ver/page");
const { default: FichaVerPage } = await import("@/app/(painel)/alunos/ver/ficha/page");
const { default: TreinoVerPage } = await import("@/app/(painel)/treinos/ver/page");
const rotas = await import("@/lib/rotas");

/** Promessa já resolvida que o `use()` do React lê sem suspender (status "fulfilled"). */
const pronta = <T>(v: T) => Object.assign(Promise.resolve(v), { status: "fulfilled", value: v });
const html = <P extends object>(c: ComponentType<P>, props: P) => renderToStaticMarkup(createElement(c, props));
const naCasca = (busca: string, c: ComponentType<Record<string, never>>) => {
  nav.busca = new URLSearchParams(busca);
  return html(c, {});
};

describe("rotas [id] antigas: invólucros finos (links e histórico de antes da M-B abrem)", () => {
  it("/alunos/<id> → AlunoPagina no modo caminho", () => {
    expect(html(AlunoIdPage, { params: pronta({ id: "a1" }) })).toBe('<i data-tela="aluno" data-id="a1" data-modo="caminho"></i>');
  });
  it("/alunos/<id>/ficha/nova → NovaFichaAluno no modo caminho", () => {
    expect(html(NovaFichaIdPage, { params: pronta({ id: "a1" }) })).toBe('<i data-tela="ficha-nova" data-id="a1" data-modo="caminho"></i>');
  });
  it("/alunos/<id>/ficha/<pid> → EditarFichaAluno", () => {
    expect(html(EditarFichaIdPage, { params: pronta({ id: "a1", pid: "p1" }) })).toBe('<i data-tela="ficha-editar" data-id="a1" data-pid="p1"></i>');
  });
  it("/treinos/<id> → FichaPropria", () => {
    expect(html(TreinoIdPage, { params: pronta({ id: "p1" }) })).toBe('<i data-tela="ficha-propria" data-pid="p1"></i>');
  });
});

describe("cascas estáticas: a mesma tela, com o id lido da busca", () => {
  it("/alunos/ver?id= → AlunoPagina no modo casca (o resto da busca fica para a página)", () => {
    expect(naCasca("id=a1&aba=ficha", AlunoVerPage)).toBe('<i data-tela="aluno" data-id="a1" data-modo="casca"></i>');
  });
  it("/alunos/ver/ficha?id= sem pid → ficha nova; com pid → editar", () => {
    expect(naCasca("id=a1&auto=1", FichaVerPage)).toBe('<i data-tela="ficha-nova" data-id="a1" data-modo="casca"></i>');
    expect(naCasca("id=a1&pid=", FichaVerPage)).toBe('<i data-tela="ficha-nova" data-id="a1" data-modo="casca"></i>');
    expect(naCasca("id=a1&pid=p1&enviada=1", FichaVerPage)).toBe('<i data-tela="ficha-editar" data-id="a1" data-pid="p1"></i>');
  });
  it("/treinos/ver?id= → FichaPropria", () => {
    expect(naCasca("id=p1&salva=1", TreinoVerPage)).toBe('<i data-tela="ficha-propria" data-pid="p1"></i>');
  });
  it("sem id: as telas recebem id vazio e mostram o 'não encontrado' de sempre (nenhum texto novo)", () => {
    expect(naCasca("", AlunoVerPage)).toBe('<i data-tela="aluno" data-id="" data-modo="casca"></i>');
    expect(naCasca("aba=ficha", FichaVerPage)).toBe('<i data-tela="ficha-nova" data-id="" data-modo="casca"></i>');
    expect(naCasca("", TreinoVerPage)).toBe('<i data-tela="ficha-propria" data-pid=""></i>');
  });
  it("os endereços que o rotas.ts escreve no modo casca abrem a tela certa na casca", () => {
    const abrir = (href: string, c: ComponentType<Record<string, never>>) => naCasca(new URL(href, "https://app.test").search.slice(1), c);
    expect(abrir(rotas.hrefAlunoNoModo("casca", "a1", { aba: "dieta" }), AlunoVerPage)).toContain('data-id="a1"');
    expect(abrir(rotas.hrefFichaAlunoNoModo("casca", "a1", "nova", { auto: 1 }), FichaVerPage)).toContain('data-tela="ficha-nova" data-id="a1"');
    expect(abrir(rotas.hrefFichaAlunoNoModo("casca", "a1", "p1", { enviada: 1 }), FichaVerPage)).toContain('data-tela="ficha-editar" data-id="a1" data-pid="p1"');
    expect(abrir(rotas.hrefTreinoNoModo("casca", "p1", { salva: 1 }), TreinoVerPage)).toContain('data-pid="p1"');
  });
});

describe("as rotas existem onde o rotas.ts aponta, e as cascas seguem as regras do Next 16", () => {
  const APP = path.resolve(__dirname, "../../app/(painel)");
  const arquivo = (href: string) => path.join(APP, new URL(href, "https://app.test").pathname, "page.tsx");

  it("casca e caminho: cada endereço tem página (o 'ver' estático vence o [id])", () => {
    const casca = [rotas.hrefAlunoNoModo("casca", "a1"), rotas.hrefFichaAlunoNoModo("casca", "a1", "nova"), rotas.hrefFichaAlunoNoModo("casca", "a1", "p1"), rotas.hrefTreinoNoModo("casca", "p1")];
    for (const href of casca) expect(existsSync(arquivo(href)), href).toBe(true);
    // No modo caminho, os ids caem nas pastas [id] e [pid].
    const caminho = [rotas.hrefAlunoNoModo("caminho", "a1"), rotas.hrefFichaAlunoNoModo("caminho", "a1", "nova"), rotas.hrefFichaAlunoNoModo("caminho", "a1", "p1"), rotas.hrefTreinoNoModo("caminho", "p1")];
    for (const href of caminho) expect(existsSync(arquivo(href.replace("/a1", "/[id]").replace("/p1", href.startsWith("/treinos") ? "/[id]" : "/[pid]"))), href).toBe(true);
  });

  it("cascas: useSearchParams só dentro de <Suspense> com fallback (sem isso o build estático falha)", () => {
    for (const rel of ["alunos/ver/page.tsx", "alunos/ver/ficha/page.tsx", "treinos/ver/page.tsx"]) {
      const f = readFileSync(path.join(APP, rel), "utf8");
      expect(f, rel).toMatch(/<Suspense fallback=\{<Skeleton className="h-96" \/>\}>/);
      expect(f, rel).toContain("useIdsDaCasca()");
      expect(f, rel).not.toContain("useSearchParams");
      expect(f, rel).not.toMatch(/export const dynamic|generateStaticParams|params:/);
    }
  });
});

describe("telas movidas: o que mudou de propósito", () => {
  const ler = (rel: string) => readFileSync(path.resolve(__dirname, rel), "utf8");

  it("E5 (RM-23): avatar de 40 px abaixo de sm e o nome fluido, equilibrado e com hifenização", () => {
    const pagina = ler("aluno-pagina.tsx");
    // Fase 2 do redesenho (11/12): o avatar é um círculo de borracha com a inicial (44 px abaixo de sm).
    // Revisão final de 11/12: a inicial virou círculo de borracha (a plaquinha quadrada é a letra do treino); 44 px abaixo de sm.
    expect(pagina).toContain('className="grid size-11 shrink-0 place-items-center rounded-full bg-borracha text-[1.25rem] font-bold leading-none text-white sm:size-14 sm:text-[1.5rem]"');
    expect(pagina).toContain('<h1 className="plate-type break-words text-[clamp(1.25rem,5.2vw+0.2rem,1.6rem)] leading-tight [text-wrap:balance] hyphens-auto sm:text-[2rem]">{student.name}</h1>');
    expect(pagina).not.toContain("size-14 shrink-0");
  });

  it("troca de aba e limpeza do endereço ficam na rota aberta (modo), nunca montadas à mão nem só pelo caminho", () => {
    const pagina = ler("aluno-pagina.tsx");
    expect(pagina).toContain("limparEndereco(hrefAlunoNoModo(modo, id, q));");
    expect(pagina).toContain('router.replace(hrefAlunoNoModo(modo, id, t === "resumo" ? undefined : { aba: t }), { scroll: false });');
    const nova = ler("nova-ficha-aluno.tsx");
    expect(nova).toContain('if (auto) limparEndereco(hrefFichaAlunoNoModo(modo, id, "nova"));');
    for (const f of ["aluno-pagina.tsx", "nova-ficha-aluno.tsx", "editar-ficha-aluno.tsx", "ficha-propria.tsx"]) expect(ler(f), f).not.toMatch(/location\.pathname|`\/alunos\/|`\/treinos\//);
  });
});

describe("revisão da M-B: casca do aluno sem id", () => {
  it("AlunoPagina sem id mostra o 'não encontrado' de sempre, sem montar a página (antes caía na tela de erro)", () => {
    const f = readFileSync(path.resolve(__dirname, "aluno-pagina.tsx"), "utf8");
    expect(f).toMatch(/export function AlunoPagina\(\{ id, modo \}[^)]*\) \{[\s\S]{0,400}?if \(!id\) return <AlunoNaoEncontrado \/>;/);
    expect(f).toContain("Aluno não encontrado ou não vinculado a você.");
    // O rascunho do junto nunca pede a chave com o id vazio.
    expect(f).toContain("setRascunho(questionario && id ? lerRascunho(chaveRascunho({ studentId: id })) : null);");
  });
  it("/alunos/ver e /alunos/ver?id= passam o id vazio (a página decide)", () => {
    expect(naCasca("", AlunoVerPage)).toBe('<i data-tela="aluno" data-id="" data-modo="casca"></i>');
    expect(naCasca("id=", AlunoVerPage)).toBe('<i data-tela="aluno" data-id="" data-modo="casca"></i>');
  });
});
