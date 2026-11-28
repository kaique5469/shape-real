import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { PostHog } from "posthog-js";

/**
 * Carona C4 (R4-06 b): "Apagar dados deste aparelho" renova o código aleatório da medição, como a política diz.
 * `resetIdentity({ aparelho: true })`:
 *  - SDK carregado: `reset(true)`, uma vez. O `reset()` sem argumento troca o distinct_id mas mantém o `$device_id`, que
 *    vai em todo evento (posthog-js 1.453: `$device_id: reset_device_id ? uuid : device_id`);
 *  - SDK ainda não carregado (ele chega ~3 s depois do load): o reset fica na fila em memória, que o recarregamento logo
 *    depois do apagar perde. Por isso as chaves que o posthog-js guarda neste navegador (`ph_*` e `__ph_opt_in_out_*`,
 *    no localStorage e no sessionStorage) somem na hora, e o próximo init nasce com um código novo.
 * Sem importar o posthog-js: o SDK aqui é falso.
 */

/** Storage mínimo (a API que o navegador expõe: length, key, getItem, setItem, removeItem). */
class MemStorage {
  m = new Map<string, string>();
  get length() {
    return this.m.size;
  }
  key(i: number) {
    return [...this.m.keys()][i] ?? null;
  }
  getItem(k: string) {
    return this.m.get(k) ?? null;
  }
  setItem(k: string, v: string) {
    this.m.set(k, String(v));
  }
  removeItem(k: string) {
    this.m.delete(k);
  }
}

const TOKEN = "phc_teste";
const local = new MemStorage();
const sessao = new MemStorage();
const janela = { location: new URL("https://app.test/conta") };

function semear() {
  local.m.clear();
  sessao.m.clear();
  // O que o posthog-js 1.453 grava com persistence "localStorage" (posthog-init.ts), e o consentimento.
  local.setItem(`ph_${TOKEN}_posthog`, JSON.stringify({ distinct_id: "antigo", $device_id: "antigo" }));
  local.setItem(`__ph_opt_in_out_${TOKEN}`, "1");
  sessao.setItem(`ph_${TOKEN}_posthog`, "{}");
  sessao.setItem(`ph_${TOKEN}_window_id`, "janela-antiga");
  sessao.setItem(`ph_${TOKEN}_primary_window_exists`, "true");
  // O que é do app fica (o wipe do repositório cuida do que é dele).
  local.setItem("sr:v1:profiles", "[]");
  local.setItem("sr:tester", "1");
  sessao.setItem("sr:acting", "s1");
}
const chaves = (s: MemStorage) => [...s.m.keys()].sort();

function phFalso() {
  const resets: unknown[][] = [];
  const p = { capture: () => undefined, identify: () => undefined, register: () => undefined, captureException: () => undefined, reset: (...args: unknown[]) => void resets.push(args) };
  return { p: p as unknown as PostHog, resets };
}
const inicio = { url: "https://app.test/conta", pathname: "/conta", referrer: "", em: new Date("2026-11-28T12:00:00.000Z") };

async function carregarAnalytics(token = TOKEN) {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN", token);
  vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "");
  return import("./analytics");
}

beforeEach(() => {
  vi.stubGlobal("window", janela);
  vi.stubGlobal("localStorage", local);
  vi.stubGlobal("sessionStorage", sessao);
  semear();
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("resetIdentity({ aparelho: true }) — apagar os dados do app troca o código da medição", () => {
  it("SDK carregado: reset(true) uma vez (distinct_id e $device_id novos) e as chaves do SDK somem", async () => {
    const a = await carregarAnalytics();
    const { p, resets } = phFalso();
    a.anexarPosthog(p, inicio, []);
    a.resetIdentity({ aparelho: true });
    expect(resets).toEqual([[true]]);
    expect(chaves(local)).toEqual(["sr:tester", "sr:v1:profiles"]);
    expect(chaves(sessao)).toEqual(["sr:acting"]);
  });

  it("SDK ainda não carregado: a identidade guardada some na hora, antes do recarregamento", async () => {
    const a = await carregarAnalytics();
    a.resetIdentity({ aparelho: true });
    expect(chaves(local)).toEqual(["sr:tester", "sr:v1:profiles"]);
    expect(chaves(sessao)).toEqual(["sr:acting"]);
    // Se o SDK chegar antes de a página recarregar, o reset da fila vale igual (uma vez, com o $device_id).
    const { p, resets } = phFalso();
    a.anexarPosthog(p, inicio, []);
    expect(resets).toEqual([[true]]);
  });

  it("sem token (medição desligada): nada vai para o SDK, e as chaves de um build anterior somem igual", async () => {
    const a = await carregarAnalytics("");
    a.resetIdentity({ aparelho: true });
    expect(chaves(local)).toEqual(["sr:tester", "sr:v1:profiles"]);
    expect(chaves(sessao)).toEqual(["sr:acting"]);
  });

  it("armazenamento bloqueado (aba anônima, site bloqueado): não lança", async () => {
    const a = await carregarAnalytics();
    vi.stubGlobal("localStorage", undefined);
    vi.stubGlobal("sessionStorage", {
      get length(): number {
        throw new DOMException("bloqueado", "SecurityError");
      },
    });
    expect(() => a.resetIdentity({ aparelho: true })).not.toThrow();
  });
});

describe("resetIdentity() da saída da conta na nuvem: igual a antes", () => {
  it("reset() sem argumento e nada apagado do armazenamento", async () => {
    const a = await carregarAnalytics();
    const { p, resets } = phFalso();
    a.anexarPosthog(p, inicio, []);
    const antes = { local: chaves(local), sessao: chaves(sessao) };
    a.resetIdentity();
    expect(resets).toEqual([[]]);
    expect({ local: chaves(local), sessao: chaves(sessao) }).toEqual(antes);
  });
});
