import { describe, expect, it, vi } from "vitest";

/**
 * Correção da revisão da rodada 4 (R4-03 3): no REENVIO da ficha com o registro falhando (cota cheia), a página do aluno
 * continua com o envio anterior ("Envio da ficha atual iniciado em 21/11"). O texto da falha não pode dizer que a ficha
 * "aparece como não enviada": diz que a situação do envio não mudou, o que vale no primeiro envio e no reenvio.
 * Armazenamento simulado em memória; dados fictícios.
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
vi.stubGlobal("window", globalThis);

describe("reenvio da ficha com o registro falhando", () => {
  it("a linha da página mostra o envio anterior, e o texto da falha não a contradiz", async () => {
    const { markFichaPrepared, readFichaDelivery } = await import("@/lib/link-client");
    const { fichaDeliveryLines, textoDoToqueDaFicha, TEXTO_REGISTRO_FICHA_FALHOU } = await import("@/lib/domain/delivery");
    const versao = { programAt: "2026-11-20T10:00:00.000Z", dietAt: null };
    expect(markFichaPrepared("s1", { at: "2026-11-21T10:00:00.000Z", via: "whatsapp", ...versao })).toBe(true);
    mem.falhar = true;
    const ok = markFichaPrepared("s1", { at: "2026-12-04T10:00:00.000Z", via: "whatsapp", ...versao });
    expect(ok).toBe(false);
    const status = textoDoToqueDaFicha({ via: "whatsapp", at: "2026-12-04T10:00:00.000Z", registrado: ok }, "Marina");
    expect(status).toBe(TEXTO_REGISTRO_FICHA_FALHOU);
    expect(status).not.toMatch(/não enviada|copiada às|Envio iniciado/);
    expect(status).toMatch(/a situação do envio não mudou/);
    // A página continua com o envio de antes (nada foi gravado agora).
    expect(JSON.stringify(fichaDeliveryLines(readFichaDelivery("s1", versao), "Marina"))).toMatch(/Envio da ficha atual iniciado em 21\/11/);
  });
});
