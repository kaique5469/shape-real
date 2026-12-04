import { describe, expect, it, vi } from "vitest";

/**
 * Correção da revisão da rodada 4 (R4-03 1): quando a gravação do rascunho passa a falhar no meio do treino, a última
 * versão que coube continua no aparelho, e o Hoje oferece "Continuar" com ela. A linha fixa e o diálogo de sair dizem com
 * quantas séries o treino volta (as palavras do Hoje), em vez de dizer que tudo se perde. Sem nada deste treino
 * guardado, os textos de antes. Armazenamento simulado em memória; dados fictícios.
 */
class Mem {
  m = new Map<string, string>();
  falhar = false;
  get length() {
    return this.m.size;
  }
  key(i: number) {
    return [...this.m.keys()][i] ?? null;
  }
  getItem(k: string) {
    return this.m.has(k) ? this.m.get(k)! : null;
  }
  setItem(k: string, v: string) {
    if (this.falhar) throw new DOMException("cheio", "QuotaExceededError");
    this.m.set(k, String(v));
  }
  removeItem(k: string) {
    this.m.delete(k);
  }
  clear() {
    this.m.clear();
  }
}
const mem = new Mem();
vi.stubGlobal("localStorage", mem);

const { RASCUNHO_NAO_COUBE, rascunhoGuardado, readDraftInfo, saveDraft, textoRascunhoNaoCoube, textoSairDoTreino } = await import("./workout-draft");

const INICIO = "2026-12-04T18:00:00.000Z";
const sessao = (feitas: number, startedAt = INICIO) =>
  ({
    id: "t1",
    userId: "a1",
    programId: "p1",
    dayKey: "A",
    startedAt,
    volumeKg: 0,
    prs: [],
    exercises: [
      {
        uid: "u1",
        exerciseId: "supino_reto_barra",
        name: "Supino reto com barra",
        sets: Array.from({ length: 6 }, (_, i) => ({ loadKg: 40, reps: i < feitas ? 10 : null, done: i < feitas })),
      },
    ],
  }) as never;

describe("rascunho que deixou de caber no meio do treino", () => {
  it("a linha e o diálogo dizem com quantas séries o treino volta, o mesmo número que o Hoje oferece", () => {
    mem.clear();
    mem.falhar = false;
    expect(saveDraft("a1", { session: sessao(2), suggestions: {}, restSec: {} } as never, null)).toBe(true);
    mem.falhar = true;
    expect(saveDraft("a1", { session: sessao(5), suggestions: {}, restSec: {} } as never, null)).toBe(false);
    const g = rascunhoGuardado("a1", INICIO);
    expect(g).toEqual({ done: 2, total: 6, filled: 0 });
    expect(textoRascunhoNaoCoube(g)).toBe("Acabou o espaço do app neste aparelho: se o app fechar, o treino volta com 2 de 6 séries feitas.");
    expect(textoSairDoTreino(false, g)).toBe("Se sair agora, o treino fica em Hoje com 2 de 6 séries feitas; o que você marcou depois disso se perde.");
    // O que o Hoje oferece em "Continuar" é exatamente isso.
    expect(readDraftInfo("a1")).toMatchObject({ done: 2, total: 6 });
    for (const t of [textoRascunhoNaoCoube(g), textoSairDoTreino(false, g)]) {
      expect(t).not.toMatch(/salv/i);
      expect(t).not.toMatch(/finalize/i);
    }
  });

  it("nada deste treino guardado (nenhum rascunho, ou o guardado é de outro treino): os textos de antes", () => {
    mem.clear();
    mem.falhar = false;
    expect(rascunhoGuardado("a1", INICIO)).toBeNull();
    expect(textoRascunhoNaoCoube(null)).toBe(RASCUNHO_NAO_COUBE);
    expect(textoSairDoTreino(false, null)).toBe("Se sair agora, as séries deste treino se perdem.");
    expect(saveDraft("a1", { session: sessao(3, "2026-12-03T18:00:00.000Z"), suggestions: {}, restSec: {} } as never, null)).toBe(true);
    expect(rascunhoGuardado("a1", INICIO)).toBeNull();
    // Rascunho deste treino sem nenhuma série feita ou preenchida: o Hoje não oferece nada, então também null.
    expect(saveDraft("a1", { session: sessao(0), suggestions: {}, restSec: {} } as never, null)).toBe(true);
    expect(rascunhoGuardado("a1", INICIO)).toBeNull();
  });

  it("com a gravação dando certo, o diálogo de sempre (o guardado não muda nada)", () => {
    expect(textoSairDoTreino(true, { done: 2, total: 6, filled: 0 })).toBe(
      "Seu progresso fica salvo neste aparelho: ele aparece em Hoje para você continuar depois. Ou descarte este treino.",
    );
  });
});
