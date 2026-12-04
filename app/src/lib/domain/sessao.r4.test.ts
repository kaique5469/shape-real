import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Rodada 4, trilha S: a tela do treino lida como texto (como sessao-academia.b3 e session-flow.caronas). Os textos e as
 * regras estão testados nas funções puras (workout-draft.r4, session-flow.r4, progression.r4); aqui, que a tela usa
 * cada uma e que nada novo sai para a medição.
 */
const fonte = readFileSync(path.resolve(__dirname, "../../app/(painel)/sessao/page.tsx"), "utf8");
const trecho = (de: string, ate: string, desde = 0) => {
  const i = fonte.indexOf(de, desde);
  expect(i, de).toBeGreaterThan(0);
  return fonte.slice(i, fonte.indexOf(ate, i + de.length) + ate.length);
};

describe("R4-03 (1): rascunho que não coube", () => {
  it("o efeito que grava guarda o resultado só quando ele muda (sem laço de render)", () => {
    expect(fonte).toContain("const ok = saveDraft(user.id, { ...draft, openUid: open ?? undefined, tempo: tempo.current }, rest);");
    // Correção da revisão: na mesma virada, lê o que ficou guardado deste treino (uma vez, só quando o resultado muda).
    expect(fonte).toMatch(
      /if \(ok === gravadoRef\.current\) return;\s*gravadoRef\.current = ok;\s*setGuardado\(ok \? null : rascunhoGuardado\(user\.id, draft\.session\.startedAt\)\);\s*setRascunhoGravado\(ok\);/,
    );
  });

  it("diálogo de sair: o texto vem de textoSairDoTreino (nenhum 'salvo' fixo) e o botão não promete 'depois' sem gravação", () => {
    expect(fonte).toContain("{textoSairDoTreino(rascunhoGravado, guardado)}");
    expect(fonte).not.toContain("Seu progresso fica salvo neste aparelho");
    expect(fonte).toContain('{rascunhoGravado ? "Sair e continuar depois" : "Sair mesmo assim"}');
  });

  it("linha fixa no rodapé, numa região viva sempre montada; nunca 'Finalize para salvar'", () => {
    expect(fonte).toMatch(/<div role="status">\s*\{!rascunhoGravado \? \(\s*<p [^>]*>\s*<TriangleAlert [^>]*\/>\s*\{textoRascunhoNaoCoube\(guardado\)\}/);
    expect(fonte).not.toMatch(/Finalize para salvar/i);
  });
});

describe("R4-03 (2): gravação do resumo que falha", () => {
  const resumo = fonte.slice(fonte.indexOf("function Summary("));

  it("mesmo where no reportError, e o aviso com 'Tentar de novo' (nada de chave nova na medição)", () => {
    expect(resumo.match(/reportError\(e, "treino:salvar-resumo"\)/g)).toHaveLength(1);
    expect(resumo).toContain("{textoResumoNaoCoube(naoCoube, mode)}");
    // Correção da revisão: "Tentar de novo" grava o resumo inteiro sem acrescentar parte (as que falharam continuam no
    // aviso até uma gravação dar certo).
    expect(resumo).toMatch(/onClick=\{\(\) => void persist\(null\)\}>\s*Tentar de novo/);
    expect(resumo).toMatch(/naoCoubeRef\.current = \[\.\.\.naoCoubeRef\.current, parte\]/);
    expect(resumo).toMatch(/<div data-surface="light" className="ph-no-capture mt-4">/);
  });

  it("cada mudança grava com a sua parte; o reenvio para o personal não cria aviso novo", () => {
    for (const parte of ["sentimento", "anotacao", "minutos", "dor"]) expect(resumo).toContain(`persist("${parte}")`);
    expect(resumo).toContain("void persist(null);");
    expect(resumo).not.toMatch(/persist\(\)/);
  });

  it("a falha não vai para o track()", () => {
    const bloco = trecho("const persist = useCallback(", "[repo],");
    expect(bloco).not.toContain("track(");
  });
});

describe("R4-01 b: 'Falar com' junto da dor", () => {
  it("contato só fora de 'Ver como aluno'; o link é ph-no-capture, 44 px e sem track()", () => {
    expect(fonte).toContain("coachContact(user?.remoteCoach && !returnTo ? user.remoteCoach : null, null)");
    expect(fonte).toContain("falarCom={falarComNaDor({ dorAgora: log.pain === true, dorDaUltimaVez: isPainSuggestion(draft.suggestions[log.uid]), contato })}");
    const link = trecho("{falarCom ? (", ") : null}");
    expect(link).toContain("ph-no-capture");
    expect(link).toContain("min-h-11 min-w-11");
    expect(link).not.toContain("track(");
    expect(link).not.toContain("onClick");
  });
});

describe("R4-11 a, b, c e R4-10/R4-15 b na tela", () => {
  it("'Última vez' pela função (com data e unidade), não mais montada na tela", () => {
    expect(fonte).toContain("{textoUltimaVez(lastDated, { exerciseId: log.exerciseId, unit })}");
    expect(fonte).toContain("last={lastPerformanceWithDate(history, log.exerciseId)}");
    expect(fonte).not.toMatch(/Última vez: \{/);
  });

  it("coluna das repetições por colunaDasReps ('Reps (cada lado)'); recorde do resumo com o tipo", () => {
    expect(fonte).toContain("{colunaDasReps(log.exerciseId, unit)}");
    expect(fonte).toContain("const hit = recordSetOf(session, history, id);");
    expect(fonte).toContain("textoTipoRecorde(hit.kind, hit.set, hit.log.exerciseId, hit.log.unit)");
  });

  it("correção da revisão: o campo das repetições do unilateral é descrito pelo cabeçalho '(cada lado)' (leitor de tela)", () => {
    expect(fonte).toMatch(/<span id=\{colRepsId\} className="col-head leading-tight text-steel">\s*\{colunaDasReps\(log\.exerciseId, unit\)\}/);
    expect(fonte).toContain("describedBy={porLado ? colRepsId : undefined}");
    expect(fonte).toContain("aria-describedby={describedBy}");
    // O nome do campo não muda (os seletores do kit continuam valendo).
    expect(fonte).toContain("label={`${UNIT_LABEL[unit].column} da série ${i + 1}`}");
  });

  it("correção da revisão: o subtítulo do bloco fechado quebra linha (sem truncate), para 'dor marcada' nunca sumir", () => {
    expect(fonte).toMatch(/<span className="num block text-xs text-steel">\s*\{p \? fmtScheme\(/);
    expect(fonte).not.toContain('<span className="num block truncate text-xs text-steel">');
  });

  it("troca: registrada só quando o exercício que sai é da ficha; a medição continua só contagem e tipo", () => {
    expect(fonte).toContain("swapInDraft(d, target, e, history, { registrar })");
    const evento = trecho('track("session_feature_used", { feature: "trocar_exercicio"', "});");
    expect(evento).not.toMatch(/name|trocadoDe|exerciseId|e\.id/);
  });

  it("seletor da troca abre no grupo do exercício; o foco continua no 'Fechar' (focarBusca={false})", () => {
    expect(fonte).toMatch(/<ExercisePicker[\s\S]{0,300}?focarBusca=\{false\}\s*grupoInicial=\{swapUid \?/);
  });
});

describe("R4-15 b: o seletor abre no grupo (só navegação; o editor não muda)", () => {
  const picker = readFileSync(path.resolve(__dirname, "../../components/exercise-picker.tsx"), "utf8");
  const editor = readFileSync(path.resolve(__dirname, "../../components/program/program-editor.tsx"), "utf8");

  it("ao abrir, o grupo vem do grupoInicial (null por padrão: a lista inteira, como sempre)", () => {
    expect(picker).toContain("grupoInicial = null, focarBusca = true }: Props)");
    expect(picker).toMatch(/setGroup\(grupoInicial\);\s*grupoAuto\.current = Boolean\(grupoInicial\);/);
    expect(editor).not.toContain("grupoInicial");
  });

  it("um toque nos chips tira o filtro automático; digitar na busca procura em todos os grupos", () => {
    expect(picker).toMatch(/onClick=\{\(\) => \{\s*grupoAuto\.current = false;\s*setGroup\(g\);/);
    expect(picker).toMatch(/if \(grupoAuto\.current && texto\.trim\(\)\) \{\s*grupoAuto\.current = false;\s*setGroup\(null\);/);
    expect(picker).toContain("aria-pressed={group === g}");
  });
});

