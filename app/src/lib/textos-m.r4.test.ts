import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { textoDoRecado } from "@/lib/domain/recado";

/**
 * Rodada 4, trilha M: textos e a linha do recado fora do Hoje. R4-14 (a) no cartão de instalar (pwa.tsx) e a decisão 1 no
 * /abrir (o recado no mesmo render do conteúdo, sem esqueleto novo). O /abrir só mostra conteúdo depois de ler o "#" no
 * navegador, então aqui a conferência é no código; a renderização é do roteiro [R4] no navegador.
 */

const SRC = path.resolve(__dirname, "..");
const fonte = (f: string) => readFileSync(path.join(SRC, f), "utf8");

describe("R4-14 (a): cartão de instalar no iPhone", () => {
  it("diz que instalar não substitui a cópia de segurança; a promessa antiga saiu", () => {
    const pwa = fonte("components/pwa.tsx");
    expect(pwa).toContain("No iPhone, o Safari pode apagar dados de sites parados por 7 dias. Instalado, o app guarda seus treinos e abre sem internet. Isso não substitui a cópia de segurança.");
    expect(pwa).not.toContain("seus treinos ficam guardados e o app abre sem internet");
  });
});

describe("decisão 1 no /abrir", () => {
  const abrir = fonte("app/abrir/page.tsx");
  const inicioEsqueleto = abrir.indexOf('data-esqueleto="abrir"');
  const esqueleto = abrir.slice(inicioEsqueleto, abrir.indexOf(') : state === "invalido"', inicioEsqueleto));
  const conteudo = abrir.slice(abrir.indexOf('key="conteudo"'));

  it("a linha do recado vem DEPOIS do botão (correção da revisão: embaixo do título, tirava o botão da 1ª tela), só com recado no link, com ph-no-capture e textoDoRecado", () => {
    const recado = /\{packet\.recado \? \(\s*<p data-recado className="ph-no-capture [^"]*\[overflow-wrap:anywhere\][^"]*">\s*\{textoDoRecado\(packet\.recado, packet\.coach\.name !== "Personal" \? packet\.coach\.name : null\)\}/;
    expect(conteudo).toMatch(recado);
    expect(conteudo.match(/data-recado/g)).toHaveLength(1);
    // Entre o título e a lista, nada do recado; e ele vem depois de "Salvar no meu celular" e do "Voltar ao painel".
    expect(conteudo.slice(conteudo.indexOf("</h1>"), conteudo.indexOf('<ul className="ruled'))).not.toMatch(/recado/);
    const pos = conteudo.search(recado);
    expect(pos).toBeGreaterThan(conteudo.indexOf('"Salvar no meu celular"'));
    expect(pos).toBeGreaterThan(conteudo.indexOf("Voltar ao painel"));
  });

  it("sem esqueleto novo: o esqueleto do /abrir não mudou de forma (nenhuma linha a mais por causa do recado)", () => {
    expect(esqueleto).not.toMatch(/recado/i);
    expect(esqueleto.length).toBeGreaterThan(200);
    // O mesmo esqueleto da M-B: "Enviado por", título em 2 linhas, a linha da lista (×3) e os 2 do botão.
    expect(esqueleto.match(/<Skeleton /g)).toHaveLength(8);
  });

  it("import novo só o recado.ts (que o transfer.ts já traz para o /abrir: peso zero)", () => {
    expect(abrir).toMatch(/^import \{ textoDoRecado \} from "@\/lib\/domain\/recado";$/m);
    expect(fonte("lib/domain/transfer.ts")).toMatch(/^import \{[^}]*\} from "\.\/recado";$/m);
  });

  it("o texto: 'Recado de {primeiro} ({dd/mm}): …', nunca 'revisado'", () => {
    const t = textoDoRecado({ at: new Date(2026, 11, 2, 18).toISOString(), texto: "Capriche no aquecimento." }, "Personal Fictício da Silva");
    expect(t).toBe("Recado de Personal (02/12): Capriche no aquecimento.");
    expect(t).not.toMatch(/revisad|conferid|aprovad/i);
  });
});
