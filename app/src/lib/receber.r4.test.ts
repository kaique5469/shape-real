import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { dorNosEscondidos, listaDoReceber, RECEBER_MAX_ABERTA, RECEBER_VISIVEIS, textoVerMais } from "@/lib/domain/delivery";
import { MAX_SESSIONS_PER_LINK } from "@/lib/domain/transfer";
import type { Session } from "@/lib/domain/types";

/**
 * Rodada 4, trilha P, /receber: a lista não esconde a dor (R4-16 a), mostra a troca de exercício (R4-10) e a medição
 * leva só a faixa de dias desde o treino (R4-06 e). Funções puras e a fonte da página. Dados fictícios.
 */

const fonte = readFileSync(path.resolve(__dirname, "../app/receber/page.tsx"), "utf8");
const treino = (i: number, dor?: string): Pick<Session, "startedAt" | "exercises"> => ({
  startedAt: new Date(2026, 10, i, 18).toISOString(),
  exercises: [
    { uid: "e1", exerciseId: "supino_reto_barra", name: "Supino reto", sets: [{ loadKg: 40, reps: 10, done: true }], ...(dor === "supino" ? { pain: true } : {}) },
    { uid: "e2", exerciseId: "agachamento_livre", name: "Agachamento livre", sets: [{ loadKg: 60, reps: 8, done: true }], ...(dor === "agachamento" ? { pain: true } : {}) },
  ],
});

describe("R4-16 a: 'Ver mais N' e a dor dos treinos fora da lista", () => {
  it("fechada: os 8 mais recentes e 'Ver mais' até 20; aberta: até 20 e 'E mais K anteriores.'", () => {
    expect(RECEBER_VISIVEIS).toBe(8);
    expect(RECEBER_MAX_ABERTA).toBe(MAX_SESSIONS_PER_LINK);
    expect(listaDoReceber(5, false)).toEqual({ mostrar: 5, verMais: 0, maisAnteriores: 0 });
    expect(listaDoReceber(8, false)).toEqual({ mostrar: 8, verMais: 0, maisAnteriores: 0 });
    expect(listaDoReceber(12, false)).toEqual({ mostrar: 8, verMais: 4, maisAnteriores: 0 });
    expect(listaDoReceber(12, true)).toEqual({ mostrar: 12, verMais: 0, maisAnteriores: 0 });
    expect(listaDoReceber(23, false)).toEqual({ mostrar: 8, verMais: 12, maisAnteriores: 0 });
    expect(listaDoReceber(23, true)).toEqual({ mostrar: 20, verMais: 0, maisAnteriores: 3 });
    expect(textoVerMais(4)).toBe("Ver mais 4 anteriores");
    expect(textoVerMais(1)).toBe("Ver mais 1 anterior");
  });

  it("pacote com 12 e dor no 2º mais antigo: a dor aparece sem abrir a lista", () => {
    const doze = Array.from({ length: 12 }, (_, i) => treino(i + 1, i === 1 ? "agachamento" : undefined));
    const { mostrar } = listaDoReceber(doze.length, false);
    const escondidos = doze.slice(0, doze.length - mostrar);
    expect(escondidos).toHaveLength(4);
    expect(dorNosEscondidos(escondidos)).toBe("Dor marcada também em treinos anteriores: Agachamento livre (02/11)");
    // Aberta, não sobra nada escondido.
    expect(dorNosEscondidos(doze.slice(0, doze.length - listaDoReceber(doze.length, true).mostrar))).toBeNull();
  });

  it("várias dores escondidas: na ordem dos treinos; sem dor, null", () => {
    expect(dorNosEscondidos([treino(3, "supino"), treino(1, "agachamento")])).toBe("Dor marcada também em treinos anteriores: Agachamento livre (01/11) e Supino reto (03/11)");
    expect(dorNosEscondidos([treino(1), treino(2)])).toBeNull();
  });

  it("a página: botão 'Ver mais', linha da dor escondida fora da captura, foco no primeiro treino novo", () => {
    expect(fonte).not.toContain("slice(-8)");
    expect(fonte).toMatch(/\{textoVerMais\(lista\.verMais\)\}/);
    expect(fonte).toMatch(/data-dor-escondida className="ph-no-capture/);
    expect(fonte).toMatch(/ref=\{novos > 0 && i === 0 \? primeiroNovo : undefined\} tabIndex=\{novos > 0 && i === 0 \? -1 : undefined\}/);
    expect(fonte).toMatch(/primeiroNovo\.current\?\.focus\(\)/);
    // A dor de cada treino visível continua (R3-7).
    expect(fonte).toMatch(/Dor marcada:\{" "\}/);
  });
});

describe("R4-10: troca de exercício na prévia do /receber", () => {
  it("'Troca: Leg press 45° (no lugar de Agachamento livre)' com nomeComTroca", () => {
    expect(fonte).toMatch(/data-troca/);
    expect(fonte).toMatch(/\.map\(\(e\) => nomeComTroca\(e\)\)/);
  });
});

describe("R4-06 e: treinos_link_received leva só a faixa de dias", () => {
  it("dias_desde_treino = faixaDeDias do treino mais recente até a abertura; data ilegível, chave fora", () => {
    expect(fonte).toMatch(/const maisRecente = sessions\[sessions\.length - 1\]\?\.startedAt;/);
    expect(fonte).toMatch(/const diasDesde = maisRecente \? faixaDeDias\(maisRecente, abertoEm\.current\) : null;/);
    expect(fonte).toMatch(/\.\.\.\(diasDesde \? \{ dias_desde_treino: diasDesde \} : \{\}\),/);
    // Nenhuma data no evento.
    const evento = fonte.slice(fonte.indexOf('track("treinos_link_received"'), fonte.indexOf("setDone({ ...r, studentId: target });"));
    expect(evento).not.toMatch(/startedAt|sentAt|toISOString/);
  });
});
