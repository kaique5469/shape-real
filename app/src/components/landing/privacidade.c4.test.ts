import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import Privacidade from "@/app/(site)/privacidade/page";
import Termos from "@/app/(site)/termos/page";

/**
 * Carona C4 (R4-06 a): a medição sem conta usa um código aleatório persistente deste navegador (pseudônimo, não
 * anônimo). A política diz isso, e o código muda quando a pessoa apaga os dados do app (R4-06 b, conta/page.tsx →
 * resetIdentity({ aparelho: true }), em analytics.apagar.test.ts e conta-apagar.c4.test.ts). A frase do IP fica como está.
 */

const SRC = fileURLToPath(new URL("../../", import.meta.url));
/** Texto visível: sem tags, entidades comuns resolvidas, espaços normalizados. */
const texto = (h: string) =>
  h
    .replace(/<[^>]+>/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
const priv = texto(renderToStaticMarkup(createElement(Privacidade)));
const termos = texto(renderToStaticMarkup(createElement(Termos)));

function arquivos(dir: string): string[] {
  const out: string[] = [];
  for (const nome of readdirSync(dir)) {
    const full = join(dir, nome);
    if (statSync(full).isDirectory()) out.push(...arquivos(full));
    else if (/\.(tsx?|md)$/.test(nome) && !nome.includes(".test.")) out.push(full);
  }
  return out;
}

describe("C4: a política não chama de anônimos os registros de uso", () => {
  it("a frase nova, inteira, em Medição de uso e erros", () => {
    expect(priv).toContain(
      "A gravação de tela fica desligada, o texto dos elementos clicados não é coletado e, sem conta, os registros não levam seu nome, e-mail ou telefone; usam um código aleatório deste navegador, que muda quando você apaga os dados do app.",
    );
  });

  it("nenhum 'anônimo' na política, nos termos nem nas páginas do site (anonimização, o direito, fica)", () => {
    expect(priv).not.toMatch(/anônim/i);
    expect(termos).not.toMatch(/anônim/i);
    for (const f of arquivos(join(SRC, "app/(site)"))) expect(readFileSync(f, "utf8"), f).not.toMatch(/anônim/i);
    expect(priv).toContain("anonimização e exclusão");
  });

  it("revisão das caronas: nenhum 'anônim' em src/app fora de 'aba anônima' (a navegação privada do navegador)", () => {
    for (const f of arquivos(join(SRC, "app")))
      for (const linha of readFileSync(f, "utf8").split("\n").filter((l) => /anônim/i.test(l))) expect(linha.replace(/aba anônima/gi, ""), f).not.toMatch(/anônim/i);
  });

  it("a frase do IP não mudou", () => {
    expect(priv).toContain("na página do questionário contamos só quantas pessoas abrem e terminam, sem nenhuma resposta e sem guardar o endereço IP");
  });
});
