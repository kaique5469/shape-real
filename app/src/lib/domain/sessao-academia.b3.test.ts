import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/**
 * M-B, trilha B3, na sessão (o aluno na academia):
 *  - RM-20: abaixo de sm, a barra de descanso numa linha só (relógio, −15s, +15s e Pular), botões de 44 px, "Descanso" e
 *    "Depois: Série N…" só para o leitor de tela; role="timer", o foco do R3-20 depois de Pular e OK, e o aviso de pausa
 *    do R3-4 continuam no rodapé.
 *  - RM-19: os −/+ da carga e das reps somem pela largura da célula (container query), não pela da janela.
 * A sessão depende de rascunho, relógio e armazenamento do aparelho; aqui a estrutura é conferida no código (como em
 * session-flow.caronas e correcao-revisao.r3). A medida real é dos roteiros a2/aluno.js e sessao/a1-fix (integração).
 */
const fonte = readFileSync(path.resolve(__dirname, "../../app/(painel)/sessao/page.tsx"), "utf8");

/** Bloco do descanso correndo (do `phase.phase === "running"` até o estado "ended"). */
const descanso = fonte.slice(fonte.indexOf('{phase.phase === "running" ? ('), fonte.indexOf(') : phase.phase === "ended" ? ('));
/** Célula numérica (carga e reps). */
const celula = fonte.slice(fonte.indexOf("function NumberCell("), fonte.indexOf("function AnimatedNumber("));
const classes = (trecho: string) => [...trecho.matchAll(/className="([^"]*)"/g)].map((m) => m[1]!);

describe("RM-20: barra de descanso numa linha abaixo de sm", () => {
  it("o bloco existe (âncoras do recorte)", () => {
    expect(descanso.length).toBeGreaterThan(500);
    expect(celula.length).toBeGreaterThan(500);
  });

  it("linha flex que só quebra sem espaço (nunca flex-col), sem quebra a partir de sm", () => {
    const linha = classes(descanso).find((c) => c.includes("max-w-2xl"))!;
    expect(linha).toContain("flex");
    expect(linha).toContain("flex-wrap");
    expect(linha).toContain("sm:flex-nowrap");
    expect(linha).toContain("items-center");
    expect(linha).not.toContain("flex-col");
    expect(descanso).not.toContain("grid-cols-3");
  });

  it("o grupo do relógio cresce com base auto abaixo de sm (com flex-1, base 0, a linha nunca quebraria e o relógio cobriria os botões)", () => {
    const grupo = classes(descanso).find((c) => c.includes("gap-2.5"))!;
    expect(grupo.split(" ")).toContain("grow");
    expect(grupo.split(" ")).toContain("min-w-0");
    expect(grupo.split(" ")).toContain("sm:flex-1");
    expect(grupo.split(" ")).not.toContain("flex-1");
    // Os botões não encolhem e vão para a direita quando descem de linha.
    expect(classes(descanso)).toContain("ml-auto flex shrink-0 gap-1.5 sm:gap-2");
  });

  it("'Descanso' e 'Depois: Série N…' em sr-only abaixo de sm (visíveis a partir de sm), sem sumir para o leitor de tela", () => {
    // Chão de academia (R2): o texto na tinta do campo da cor do dia (sem text-steel, que não dá contraste no azul).
    expect(descanso).toMatch(/<p className="sr-only [^"]*sm:not-sr-only[^"]*">\s*<span className="block text-sm font-semibold">Descanso<\/span>\s*\{nextUp \? \(\s*<span className="block truncate text-xs">\s*Depois: Série \{nextUp\.number\} de \{nextUp\.of\} · \{nextUp\.name\}/);
    // Nada de display:none no texto (hidden tiraria do leitor de tela).
    expect(descanso).not.toMatch(/<p className="[^"]*\bhidden\b/);
  });

  it("o ícone do relógio só a partir de sm (abre espaço para o relógio na linha a 320 px)", () => {
    expect(descanso).toMatch(/<Timer className="hidden size-5 shrink-0 sm:block" aria-hidden \/>/);
  });

  it("role=timer mantido, com o número grande (LED de 7 segmentos desde a R2 do Chão de academia)", () => {
    expect(descanso).toMatch(/<span role="timer" className="shrink-0 text-\[2\.25rem\] leading-none">\s*<Led>\{fmtClock\(phase\.leftSec\)\}<\/Led>/);
  });

  it("o descanso no campo da cor do dia: data-surface e tinta da anilha; Pular é o botão cheio, −15s e +15s discretos", () => {
    expect(descanso).toMatch(/<div data-surface=\{cor\.superficie\} className=\{cx\("border-b border-black\/25", cor\.tinta === "white" \? "text-white" : "text-carvao"\)\} style=\{\{ background: cor\.fundo \}\}>/);
    const pular = descanso.slice(descanso.lastIndexOf("<Button", descanso.indexOf('aria-label="Pular descanso"')), descanso.indexOf('aria-label="Pular descanso"'));
    expect(pular).toContain('variant={cor.superficie === "clara" ? "primary" : "inverse"}');
    expect(fonte).toContain('const quieto = cor.tinta === "white" ? "bg-black/20! text-white! hover:bg-black/30!" : "bg-black/10! text-carvao! hover:bg-black/15!";');
  });

  it("−15s, +15s e Pular com 44 px (h-11 do Button md e min-w-11) e padding menor só abaixo de sm", () => {
    for (const nome of ["Menos 15 segundos de descanso", "Mais 15 segundos de descanso", "Pular descanso"]) {
      const i = descanso.indexOf(`aria-label="${nome}"`);
      expect(i, nome).toBeGreaterThan(0);
      const botao = descanso.slice(descanso.lastIndexOf("<Button", i), i);
      expect(botao, nome).toMatch(/className=(\{cx\()?"max-sm:min-w-11 max-sm:px-2"/);
      // Sem size="sm" (o md é h-11 = 44 px).
      expect(botao, nome).not.toContain("size=");
    }
  });

  it("Pular e OK continuam levando o foco à próxima série (R3-20); o aviso de pausa (R3-4) continua no rodapé", () => {
    expect(descanso).toMatch(/setRest\(null\);\s*focarProximaSerie\(\);\s*track\("session_feature_used", \{ feature: "descanso_pular" \}\);/);
    expect(fonte).toMatch(/setRest\(null\);\s*focarProximaSerie\(\);\s*track\("session_feature_used", \{ feature: "descanso_ok" \}\);/);
    const rodape = fonte.slice(fonte.indexOf("<div ref={footRef}"), fonte.indexOf("<ExercisePicker"));
    expect(rodape).toContain('aria-label="OK, fechar aviso da pausa"');
    expect(rodape).toContain("{pausaTexto ? <p");
    expect(rodape).toContain(descanso.slice(0, 40));
  });
});

describe("RM-19: os −/+ somem pela largura da célula", () => {
  it("a célula fica dentro de um invólucro @container, ANCESTRAL da linha flex h-12", () => {
    expect(celula).toMatch(/<div className="@container">\s*<div className="flex h-12 items-stretch overflow-hidden/);
  });

  it("os dois botões com @max-[7rem]:hidden (nem 7.5rem, nem pela largura da janela)", () => {
    const botoes = classes(celula).filter((c) => c.includes("w-8 shrink-0"));
    expect(botoes).toHaveLength(2);
    for (const c of botoes) {
      expect(c).toContain("@max-[7rem]:hidden");
      expect(c).not.toMatch(/max-\[360px\]|7\.5rem/);
    }
    expect(fonte).not.toContain("max-[360px]:hidden");
  });

  it("o campo não ganha min-w (empurraria o + para fora)", () => {
    const input = celula.slice(celula.indexOf("<input"), celula.indexOf("/>", celula.indexOf("<input")));
    expect(input).toContain("w-full min-w-0");
    expect(input).not.toMatch(/min-w-(?!0\b)/);
  });
});
