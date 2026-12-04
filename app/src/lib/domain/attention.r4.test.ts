import { describe, expect, it } from "vitest";
import {
  ALERT_MAX_NAMES,
  ATTENTION_ORDER,
  contactMessage,
  contactReason,
  dorRecente,
  DOR_RECENTE_DIAS,
  pendingText,
  reasonLabel,
  contatoParaMedicao,
  reasonParaMedicao,
  splitQueue,
  topReason,
  ultimoParcialTexto,
  urgenciaDoAluno,
  type ContactReason,
} from "./attention";

/**
 * Rodada 4, R4-12 (trilha P): a dor marcada pelo aluno chega à fila do personal (b) e o último treino parcial desempata a
 * lista (a). Datas no fuso do aparelho, relógio fixo. Dados fictícios.
 */

const NOW = new Date(2026, 11, 4, 10, 0); // 04/12/2026 10h
const dia = (d: number, h = 18) => new Date(2026, 10, d, h, 0).toISOString(); // novembro
const diaDez = (d: number, h = 18) => new Date(2026, 11, d, h, 0).toISOString();
const ex = (exerciseId: string, name: string, pain?: boolean) => ({ exerciseId, name, ...(pain ? { pain: true } : {}) });
const sessao = (startedAt: string, exercises: ReturnType<typeof ex>[]) => ({ startedAt, exercises });

describe("dorRecente (R4-12 b)", () => {
  it("dor há 3 dias aparece, com o exercício e o dia do treino", () => {
    const d = dorRecente([sessao(dia(20), [ex("supino_reto_barra", "Supino reto")]), sessao(diaDez(1), [ex("supino_reto_barra", "Supino reto", true)])], NOW);
    expect(d).toEqual({ exercicio: "Supino reto", at: diaDez(1) });
  });

  it(`janela de ${DOR_RECENTE_DIAS} dias: 14 dias aparece, 15 dias não`, () => {
    expect(DOR_RECENTE_DIAS).toBe(14);
    expect(dorRecente([sessao(dia(20), [ex("agachamento_livre", "Agachamento livre", true)])], NOW)).toEqual({ exercicio: "Agachamento livre", at: dia(20) });
    expect(dorRecente([sessao(dia(19), [ex("agachamento_livre", "Agachamento livre", true)])], NOW)).toBeNull();
  });

  it("um treino mais novo com o mesmo exercício sem dor apaga a dor; com outro exercício, não", () => {
    const comDor = sessao(dia(28), [ex("supino_reto_barra", "Supino reto", true)]);
    expect(dorRecente([comDor, sessao(diaDez(2), [ex("supino_reto_barra", "Supino reto")])], NOW)).toBeNull();
    expect(dorRecente([comDor, sessao(diaDez(2), [ex("remada_curvada", "Remada curvada")])], NOW)).toEqual({ exercicio: "Supino reto", at: dia(28) });
  });

  it("vale a dor mais recente; no mesmo treino, o primeiro exercício com dor", () => {
    const d = dorRecente(
      [sessao(dia(25), [ex("supino_reto_barra", "Supino reto", true)]), sessao(diaDez(2), [ex("rosca_direta_barra", "Rosca direta", true), ex("triceps_corda", "Tríceps na corda", true)])],
      NOW,
    );
    expect(d).toEqual({ exercicio: "Rosca direta", at: diaDez(2) });
  });

  it("sem treino, sem dor ou com data ilegível: null", () => {
    expect(dorRecente([], NOW)).toBeNull();
    expect(dorRecente([sessao(diaDez(2), [ex("supino_reto_barra", "Supino reto")])], NOW)).toBeNull();
    expect(dorRecente([sessao("não é data", [ex("supino_reto_barra", "Supino reto", true)])], NOW)).toBeNull();
  });
});

describe("pendência e fila com a dor (R4-12 b)", () => {
  const dor = { exercicio: "Supino reto", at: dia(20) };

  it("'dor_marcada' logo depois de 'sem_ficha' na ordem do cartão", () => {
    expect(ATTENTION_ORDER).toEqual(["sem_ficha", "dor_marcada", "sem_noticias", "ficha_vencida", "ficha_vencendo"]);
    expect(topReason({ hasProgram: false, quiet: true, validity: null, dor: true })).toBe("sem_ficha");
    expect(topReason({ hasProgram: true, quiet: true, validity: { state: "expired" }, dor: true })).toBe("dor_marcada");
    // Sem o campo novo, o resultado de antes.
    expect(topReason({ hasProgram: true, quiet: true, validity: null })).toBe("sem_noticias");
  });

  it("texto do cartão e da fila: 'Dor marcada: Supino reto (20/11)'", () => {
    expect(pendingText("dor_marcada", { lastSessionAt: dia(20), dor }, "local", NOW)).toBe("Dor marcada: Supino reto (20/11)");
    expect(reasonLabel("dor_marcada", { lastSessionAt: dia(20), dor }, "local", NOW)).toBe("Dor marcada: Supino reto (20/11)");
  });

  it("vira motivo de 'Chamar' antes de tudo, com ou sem ficha; sem dor, o resultado de antes", () => {
    expect(contactReason(false, null, true, null, true)).toBe("dor_marcada");
    expect(contactReason(true, { state: "soon" }, false, 5, true)).toBe("dor_marcada");
    expect(contactReason(true, null, true, null, false)).toBe("sem_noticias");
    expect(contactReason(false, null, false)).toBeNull();
  });

  it("a mensagem só pergunta, com o exercício e o dia; nada de orientação de saúde", () => {
    const m = contactMessage("dor_marcada", "Marina Fictícia", 0, dor);
    expect(m).toBe("Oi, Marina! Vi que você marcou dor no exercício Supino reto no treino de 20/11. Como está? Me conta que a gente ajusta.");
    expect(m).not.toMatch(/pare|evite|gelo|médic|remédio|repouso/i);
  });

  it("medição: com o motivo dor, NENHUM student_contacted (a falta do reason revelaria a dor); os outros motivos continuam", () => {
    expect(reasonParaMedicao("dor_marcada")).toBeUndefined();
    for (const r of ["sem_noticias", "ficha_vencendo", "questionario_pendente"] as ContactReason[]) {
      expect(reasonParaMedicao(r)).toBe(r);
      expect(contatoParaMedicao(r)).toEqual({ where: "alerta_parados", reason: r });
    }
    // Correção da revisão: antes saía { where: "alerta_parados" } sem reason, que só acontecia com dor.
    expect(contatoParaMedicao("dor_marcada")).toBeNull();
  });

  it("a fila continua com no máximo 3 nomes", () => {
    expect(ALERT_MAX_NAMES).toBe(3);
    expect(splitQueue(["a", "b", "c", "d", "e"]).shown).toHaveLength(3);
  });
});

describe("último treino parcial (R4-12 a)", () => {
  it("'Último treino parcial (1 de 24)'; sem parcial, nada", () => {
    expect(ultimoParcialTexto({ feitas: 1, planejadas: 24 })).toBe("Último treino parcial (1 de 24)");
    expect(ultimoParcialTexto(null)).toBeNull();
    expect(ultimoParcialTexto(undefined)).toBeNull();
    expect(ultimoParcialTexto({ feitas: 1, planejadas: 0 })).toBeNull();
  });

  it("só desempata (+1) e nunca vira motivo de 'Chamar'", () => {
    const base = { hasProgram: true, validity: null, quiet: false };
    expect(urgenciaDoAluno({ ...base, ultimoParcial: true }) - urgenciaDoAluno(base)).toBe(1);
    // contactReason não recebe o parcial: com ficha em dia e sem dor, nenhum motivo.
    expect(contactReason(false, null, true, null, false)).toBeNull();
  });

  it("ordem: sem ficha > dor > sem notícias > vencendo; o parcial só passa à frente de quem está igual", () => {
    const u = (i: Partial<Parameters<typeof urgenciaDoAluno>[0]>) => urgenciaDoAluno({ hasProgram: true, validity: null, quiet: false, ...i });
    expect(u({ hasProgram: false })).toBeGreaterThan(u({ dor: true }));
    expect(u({ dor: true })).toBeGreaterThan(u({ quiet: true }));
    expect(u({ quiet: true })).toBeGreaterThan(u({ validity: { state: "soon" } }));
    expect(u({ ultimoParcial: true })).toBeGreaterThan(u({}));
    expect(u({ ultimoParcial: true })).toBe(u({ validity: { state: "soon" } }));
    // Os valores de antes (sem dor e sem parcial) não mudam.
    expect(u({ hasProgram: false, quiet: true })).toBe(6);
    expect(u({ validity: { state: "expired" }, quiet: true })).toBe(5);
  });
});
