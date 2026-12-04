import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { diasPendenteDoEnvio } from "@/components/send-to-coach";

/**
 * Rodada 4, R4-06 (e), lado do aluno: `treinos_link_sent.dias_pendente` = a faixa de dias (faixaDeDias, F0) entre o
 * treino MAIS ANTIGO do envio e o toque. Só a faixa; sem data legível, a chave fica fora do evento.
 */

/** 04/12/2026, 10h no fuso do aparelho. */
const AGORA = new Date(2026, 11, 4, 10);
const em = (ano: number, mes: number, dia: number, hora = 10) => ({ startedAt: new Date(ano, mes, dia, hora).toISOString() });

describe("diasPendenteDoEnvio", () => {
  it("bordas das faixas (dias de calendário até o toque)", () => {
    const casos: [number, string][] = [
      [0, "0"],
      [1, "1"],
      [2, "2-3"],
      [3, "2-3"],
      [4, "4-7"],
      [7, "4-7"],
      [8, ">7"],
      [40, ">7"],
    ];
    for (const [dias, faixa] of casos) expect(diasPendenteDoEnvio([em(2026, 11, 4 - dias)], AGORA), `${dias} dias`).toBe(faixa);
  });

  it("vale o treino mais antigo do envio, em qualquer ordem", () => {
    expect(diasPendenteDoEnvio([em(2026, 11, 4), em(2026, 10, 30), em(2026, 11, 3)], AGORA)).toBe("4-7");
    expect(diasPendenteDoEnvio([em(2026, 11, 3), em(2026, 11, 4)], AGORA)).toBe("1");
  });

  it("dia de calendário, não 24 h: treino às 23h e toque à 0h10 do dia seguinte = 1; virada de mês", () => {
    expect(diasPendenteDoEnvio([{ startedAt: new Date(2026, 11, 3, 23, 0).toISOString() }], new Date(2026, 11, 4, 0, 10))).toBe("1");
    expect(diasPendenteDoEnvio([em(2026, 10, 30)], new Date(2026, 11, 1, 9))).toBe("1");
    expect(diasPendenteDoEnvio([em(2026, 10, 28)], new Date(2026, 11, 1, 9))).toBe("2-3");
  });

  it("data ilegível é ignorada; nenhuma legível → null (a chave fica fora)", () => {
    expect(diasPendenteDoEnvio([{ startedAt: "ontem" }, em(2026, 11, 2)], AGORA)).toBe("2-3");
    expect(diasPendenteDoEnvio([{ startedAt: "ontem" }, { startedAt: "" }], AGORA)).toBeNull();
    expect(diasPendenteDoEnvio([], AGORA)).toBeNull();
    expect(diasPendenteDoEnvio([{ startedAt: undefined as unknown as string }], AGORA)).toBeNull();
  });

  it("treino 'no futuro' (relógio mudado) conta '0'; data sem hora conta o dia certo", () => {
    expect(diasPendenteDoEnvio([em(2026, 11, 6)], AGORA)).toBe("0");
    expect(diasPendenteDoEnvio([{ startedAt: "2026-12-03" }], AGORA)).toBe("1");
  });
});

describe("o envio leva só a faixa", () => {
  const fonte = readFileSync(path.resolve(__dirname, "send-to-coach.tsx"), "utf8");

  it("dias_pendente só quando há faixa (nunca null, nunca a data)", () => {
    const chamada = fonte.match(/track\("treinos_link_sent",[^\n]*\);/)![0];
    expect(chamada).toContain("...(dias ? { dias_pendente: dias } : {})");
    expect(chamada).not.toMatch(/startedAt|toISOString|\bat\b/);
    expect(fonte).toMatch(/const dias = diasPendenteDoEnvio\(shown\);\s*\n\s*track\("treinos_link_sent"/);
  });
});
