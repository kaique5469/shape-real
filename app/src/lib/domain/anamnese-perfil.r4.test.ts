import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import type { Anamnese, AnamneseAnswers } from "./anamnese-types";
import { ANAMNESE_V, CONSENT_TEXT_ID, PARQ_TEXT_ID } from "./anamnese-types";
import { avisoDieta, restricoesParaDieta, revogarSaude } from "./anamnese-perfil";
import type { Profile } from "./types";

/**
 * Rodada 4, R4-08 (b): a aba Dieta do personal e o diálogo do cardápio automático lembram as restrições que o aluno
 * informou no questionário. Dado de saúde: só com autorização, só na tela.
 */

const iso = (day: number, hour = 10, month = 11) => new Date(2026, month - 1, day, hour).toISOString();

const BASE: AnamneseAnswers = {
  nome: "Ana Souza",
  ano: 1990,
  sexo: "F",
  altura: 168,
  peso: 64,
  parq: [0, 0, 0, 0, 0, 0, 0],
  regular: "sim3m",
  condicoes: [],
  sintomas: [],
  remedios: 0,
  cirurgia: 0,
  gestacao: "nao",
  dor: 0,
  lesao: 0,
  objetivo: "gordura",
  experiencia: "a3",
  dias: 3,
  minutos: 60,
  onde: "academia",
  nutri: "nao",
  foco: ["gluteos"],
};

function anamnese(a: Partial<AnamneseAnswers> = {}, extra: Partial<Anamnese> = {}): Anamnese {
  const quando = extra.answeredAt ?? iso(20);
  return {
    v: ANAMNESE_V,
    id: "r1",
    answeredAt: quando,
    by: "aluno",
    via: "link",
    modulos: [],
    parqText: PARQ_TEXT_ID,
    a: { ...BASE, ...a },
    consent: { at: quando, source: "aluno_questionario", textId: CONSENT_TEXT_ID },
    declaredAt: quando,
    ...extra,
  };
}

function aluno(extra: Partial<Profile> = {}): Profile {
  return { id: "s1", name: "Ana Souza", role: "athlete", plan: "free", onboarded: true, createdAt: iso(1), managedBy: "c1", goal: "emagrecimento", daysPerWeek: 3, ...extra };
}

const FIM = "O cardápio automático não considera restrições: revise cada item.";

describe("restricoesParaDieta", () => {
  it("o exemplo do aceite: vegetariano(a) e alergia alimentar com o 'Qual?'", () => {
    const p = aluno({ anamnese: anamnese({ restricoes: ["vegetariano", "alergia"], alergia: "amendoim" }) });
    expect(restricoesParaDieta(p)).toBe(`Ana informou em 20/11: vegetariano(a), alergia alimentar (amendoim). ${FIM}`);
  });

  it("alergia sem 'Qual?' (ou só espaços): só 'alergia alimentar'", () => {
    expect(restricoesParaDieta(aluno({ anamnese: anamnese({ restricoes: ["alergia"] }) }))).toBe(`Ana informou em 20/11: alergia alimentar. ${FIM}`);
    expect(restricoesParaDieta(aluno({ anamnese: anamnese({ restricoes: ["alergia"], alergia: "   " }) }))).toBe(`Ana informou em 20/11: alergia alimentar. ${FIM}`);
  });

  it("várias restrições, na ordem em que o aluno marcou; espaços do 'Qual?' normalizados", () => {
    const p = aluno({ anamnese: anamnese({ restricoes: ["vegano", "lactose", "alergia"], alergia: "  camarão   e  castanha " }) });
    expect(restricoesParaDieta(p)).toBe(`Ana informou em 20/11: vegano(a), intolerância à lactose, alergia alimentar (camarão e castanha). ${FIM}`);
  });

  it("doença celíaca não é nomeada (o aviso fixo da aba já aparece e não nomeia a condição)", () => {
    const so = aluno({ anamnese: anamnese({ restricoes: ["celiaca"] }) });
    expect(restricoesParaDieta(so)).toBeNull();
    expect(avisoDieta(so)).not.toBeNull();
    const com = aluno({ anamnese: anamnese({ restricoes: ["celiaca", "vegetariano"] }) });
    expect(restricoesParaDieta(com)).toBe(`Ana informou em 20/11: vegetariano(a). ${FIM}`);
    expect(restricoesParaDieta(com)).not.toMatch(/celíac/i);
  });

  it("sem restrição ('Nenhuma' grava []), sem a pergunta, sem respostas ou com respostas ilegíveis: null", () => {
    expect(restricoesParaDieta(aluno({ anamnese: anamnese({ restricoes: [] }) }))).toBeNull();
    expect(restricoesParaDieta(aluno({ anamnese: anamnese() }))).toBeNull();
    expect(restricoesParaDieta(aluno())).toBeNull();
    expect(restricoesParaDieta(aluno({ anamnese: { id: "x" } as unknown as Anamnese }))).toBeNull();
  });

  it("sem autorização de saúde (healthOmitted) ou depois de revogar: null", () => {
    expect(restricoesParaDieta(aluno({ anamnese: anamnese({ restricoes: ["vegetariano"] }, { healthOmitted: true }) }))).toBeNull();
    const com = aluno({ anamnese: anamnese({ restricoes: ["vegetariano", "alergia"], alergia: "amendoim" }) });
    expect(restricoesParaDieta(com)).not.toBeNull();
    expect(restricoesParaDieta(revogarSaude(com, iso(25)))).toBeNull();
  });

  it("sem nome no cadastro: 'Este aluno'; respostas com data ilegível são ilegíveis inteiras (null)", () => {
    expect(restricoesParaDieta(aluno({ name: "  ", anamnese: anamnese({ restricoes: ["vegano"] }) }))).toBe(`Este aluno informou em 20/11: vegano(a). ${FIM}`);
    expect(restricoesParaDieta(aluno({ anamnese: anamnese({ restricoes: ["vegano"] }, { answeredAt: "ontem" }) }))).toBeNull();
  });

  it("só o primeiro nome (o sobrenome não aparece na academia)", () => {
    expect(restricoesParaDieta(aluno({ anamnese: anamnese({ restricoes: ["vegano"] }) }))).not.toContain("Souza");
  });
});

describe("diet-view: a linha só na tela do personal, fora da medição (lido no fonte)", () => {
  const fonte = readFileSync(fileURLToPath(new URL("../../components/views/diet-view.tsx", import.meta.url)), "utf8");

  it("só no modo do personal, com ph-no-capture, na aba e no diálogo do cardápio", () => {
    expect(fonte).toContain("const restricoes = coach ? restricoesParaDieta(owner) : null;");
    expect(fonte).toMatch(/<p data-area="restricoes" className="no-print ph-no-capture [^"]*">\s*\{restricoes\}/);
    const dialogo = fonte.slice(fonte.indexOf("<Dialog open={genOpen}"), fonte.indexOf("</Dialog>", fonte.indexOf("<Dialog open={genOpen}")));
    expect(dialogo).toContain('{restricoes ? <p className="ph-no-capture mt-3 text-sm text-iron">{restricoes}</p> : null}');
  });

  it("nunca vai para um evento: nenhum track( com 'restric'", () => {
    for (const m of fonte.matchAll(/track\([^)]*\)/g)) expect(m[0]).not.toMatch(/restric/i);
  });
});
