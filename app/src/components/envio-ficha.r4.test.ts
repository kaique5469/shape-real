import { readFileSync } from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

/**
 * Rodada 4, trilha P: envio da ficha no aparelho do personal.
 *  - R4-03 (3): com o registro do toque falhando, nenhuma tela diz "copiada às" ou "Envio iniciado"; com sucesso, os
 *    textos de sempre (um teste por caminho: diálogo da página do aluno e painel/barra do editor; a barra da Dieta é da
 *    costura e usa o mesmo `toque.registrado`);
 *  - decisão 1: o recado no diálogo (fora da captura, sem medição, nunca "revisado") e no pacote dos três envios.
 * Dados fictícios.
 */

vi.mock("@/lib/app-context", () => ({
  localRepo: { listLocalProfiles: () => [] },
  useApp: () => ({ user: { id: "c1", role: "coach", name: "Rafael Fictício" }, repo: { mode: "local", getProfile: async () => null, saveProfile: async (p: unknown) => p }, mode: "local" }),
}));
vi.mock("@/lib/analytics", () => ({ track: () => undefined, reportError: () => undefined }));

const { RecadoDoEnvio } = await import("./transfer-share");
const { iconeDoToqueDaFicha, prepStatusText, textoDoToqueDaFicha, TEXTO_REGISTRO_FICHA_FALHOU, TEXTO_REGISTRO_FALHOU } = await import("@/lib/domain/delivery");

const fonte = (rel: string) => readFileSync(path.resolve(__dirname, rel), "utf8");
const AT = "2026-12-04T13:05:00.000Z";
const aluna = { id: "s1", name: "Marina Fictícia", role: "athlete" as const, plan: "free" as const, onboarded: true, createdAt: "2026-11-01T00:00:00Z", managedBy: "c1" };

describe("R4-03 (3): o registro do envio da ficha que não gravou", () => {
  it("texto novo, da ficha (o do treino, no aparelho do aluno, fica igual)", () => {
    // Correção da revisão: "a ficha aparece como não enviada" era falso no reenvio (a página mostra o envio anterior).
    expect(TEXTO_REGISTRO_FICHA_FALHOU).toBe("Não deu para registrar este envio neste aparelho; a situação do envio não mudou.");
    expect(TEXTO_REGISTRO_FALHOU).toBe("Não deu para registrar neste aparelho; o treino continua como para enviar.");
  });

  it("diálogo 'Enviar para o celular de …': sem registro, o texto da falha e o ícone de pendente; com registro, o de sempre", () => {
    for (const via of ["whatsapp", "copy"] as const) {
      const falhou = textoDoToqueDaFicha({ via, at: AT, registrado: false }, "Marina");
      expect(falhou).toBe(TEXTO_REGISTRO_FICHA_FALHOU);
      expect(falhou).not.toMatch(/copiada às|Envio iniciado/);
      expect(iconeDoToqueDaFicha({ via, at: AT, registrado: false })).toBe("pendente");
      expect(textoDoToqueDaFicha({ via, at: AT, registrado: true }, "Marina")).toBe(prepStatusText(via, AT, "Marina", "personal"));
    }
    expect(iconeDoToqueDaFicha({ via: "copy", at: AT, registrado: true })).toBe("copia");
    expect(iconeDoToqueDaFicha({ via: "whatsapp", at: AT, registrado: true })).toBe("whatsapp");
    expect(textoDoToqueDaFicha(null, "Marina")).toBeNull();
    // Sem registro, quem chama não ouve "enviado"; a linha de estado do diálogo usa os dois textos acima.
    const f = fonte("transfer-share.tsx");
    expect(f).toMatch(/if \(!t \|\| !t\.registrado\) return;/);
    expect(f).toMatch(/<StatusRegion className="mt-2" text=\{textoDoToqueDaFicha\(toque, first\)\} icon=\{iconeDoToqueDaFicha\(toque\)\} \/>/);
    expect(f).not.toMatch(/prepStatusText/);
  });

  it("painel e barra do editor (SendFichaLink): sem registro, a falha na região dela (também com status={false}) e sem onSent", () => {
    const f = fonte("program/save-summary.tsx");
    expect(f).toMatch(/if \(t\?\.registrado\) onSent\?\.\(t\.via, t\.at\);/);
    expect(f).toMatch(/const falhou = toque !== null && !toque\.registrado;/);
    expect(f).toMatch(/<StatusRegion className="mt-2" text=\{textoDoToqueDaFicha\(toque, first\)\} icon=\{iconeDoToqueDaFicha\(toque\)\} \/>/);
    expect(f).not.toMatch(/prepStatusText/);
    expect(f).toMatch(/<StatusRegion className="mt-2" text=\{falhou \? TEXTO_REGISTRO_FICHA_FALHOU : null\} icon="pendente" \/>/);
  });

  it("o toque guarda se gravou (markFichaPrepared) e a medição continua saindo sem chave nova", () => {
    const f = fonte("../lib/use-ficha-link.ts");
    expect(f).toMatch(/const registrado = tracking \? markFichaPrepared\(student\.id, \{[^}]*\}\) : true;/);
    expect(f).toMatch(/const t = \{ via, at, registrado \};/);
    const evento = f.slice(f.indexOf('track("ficha_link_sent"'), f.indexOf("const t = { via, at, registrado };"));
    expect(evento).not.toMatch(/registrado|recado/);
  });
});

describe("decisão 1: o recado no envio da ficha", () => {
  it("sem recado: só o botão 'Escrever um recado (opcional)', fora da captura", () => {
    const html = renderToStaticMarkup(createElement(RecadoDoEnvio, { student: aluna, recado: null, first: "Marina", onSalvo: () => undefined }));
    expect(html).toContain("Escrever um recado (opcional)");
    expect(html).toMatch(/^<div class="ph-no-capture/);
    expect(html).not.toMatch(/revis|aprovad|conferid/i);
  });

  it("com recado: o texto, a data, 'Editar recado' e 'Tirar recado'; nunca 'revisado'", () => {
    const html = renderToStaticMarkup(createElement(RecadoDoEnvio, { student: aluna, recado: { at: "2026-12-03T12:00:00.000Z", texto: "Semana leve: segura a carga." }, first: "Marina", onSalvo: () => undefined }));
    const t = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    expect(t).toContain("Seu recado de 03/12 vai junto no link: Semana leve: segura a carga.");
    expect(t).toContain("Editar recado");
    expect(t).toContain("Tirar recado");
    expect(html).toMatch(/^<div class="ph-no-capture/);
    expect(t).not.toMatch(/revis|aprovad|conferid/i);
  });

  it("o campo: até 280 caracteres com contador; nenhuma medição no recado; o erro só leva o tipo", () => {
    const f = fonte("transfer-share.tsx");
    const bloco = f.slice(f.indexOf("export function RecadoDoEnvio"));
    expect(bloco).toMatch(/maxLength=\{RECADO_MAX\}/);
    expect(bloco).toMatch(/\{texto\.length\} de \{RECADO_MAX\} caracteres/);
    expect(bloco).toMatch(/Salvar recado/);
    expect(bloco).not.toMatch(/\btrack\(/);
    expect(bloco).toMatch(/reportError\(new Error\(e instanceof Error \? e\.name : "Error"\), "envio:recado"\)/);
    // Grava no registro do aluno (com a data de agora e o texto limpo) e o link é refeito.
    expect(bloco).toMatch(/gravar\(\{ at: new Date\(\)\.toISOString\(\), texto: limpo \}\)/);
    expect(bloco).toMatch(/recadoParaAluno: novo/);
    expect(f).toMatch(/setRecadoVersion\(\(n\) => n \+ 1\);\s*onProfileChange\?\.\(p\);/);
  });

  it("os três envios (diálogo, barra do editor, Dieta) passam pelo mesmo useFichaLink, que lê o recado do aparelho; a mensagem do WhatsApp não leva o recado", () => {
    const f = fonte("../lib/use-ficha-link.ts");
    expect(f).toMatch(/repo\.getProfile\(student\.id\)\.catch\(\(\) => null\)/);
    expect(f).toMatch(/buildFichaPacket\(\{ coach: user, student, program, diet, customExercises: exercises, customFoods: foods, recado: recadoGuardado \?\? null \}\)/);
    expect(f).toMatch(/fichaLinkMessage\(\{ studentFirstName: first, coachSignature: coachName, hasProgram: Boolean\(program\), hasDiet: Boolean\(diet\), link \}\)/);
    expect(fonte("program/save-summary.tsx")).toMatch(/useFichaLink\(student, enabled, \{ where, version \}\)/);
    expect(fonte("views/diet-view.tsx")).toMatch(/useFichaLink\(student, !dirty, \{ where: "dieta", version \}\)/);
  });

  it("a página do aluno troca o aluno em memória pelo registro salvo (o recado não some na próxima gravação)", () => {
    expect(fonte("aluno/aluno-pagina.tsx")).toMatch(/onProfileChange=\{setData\}/);
  });
});
