import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { avisoDoEspaco, ehWebKit, faixaDoEspaco, percentualDoEspaco, TETO_ESPACO, usoDoArmazenamento, type ArmazenamentoLegivel } from "./espaco";

/** Rodada 4, F0 (R4-02 1 e 3): as contas do espaço do app, puras. A leitura do aparelho e as telas são da trilha P. */

function armazenamento(dados: Record<string, string>): ArmazenamentoLegivel {
  const chaves = Object.keys(dados);
  return { length: chaves.length, key: (i) => chaves[i] ?? null, getItem: (k) => (k in dados ? dados[k]! : null) };
}

describe("teto provisório (até o M3-2)", () => {
  it("uma constante só: 5 M no padrão e 2,5 M no WebKit, com o comentário apontando o M3-2", () => {
    expect(TETO_ESPACO).toEqual({ padrao: 5_000_000, webkit: 2_500_000 });
    const fonte = readFileSync(path.join(__dirname, "espaco.ts"), "utf8");
    expect(fonte).toMatch(/M3-2/);
    // Ninguém mais repete o número (o teto se troca num lugar só).
    for (const f of ["espaco-client.ts", "link-client.ts", "../app/receber/page.tsx", "../app/(painel)/alunos/page.tsx", "../app/(painel)/conta/page.tsx"]) {
      expect(readFileSync(path.join(__dirname, f), "utf8"), f).not.toMatch(/5_000_000|2_500_000|5000000|2500000/);
    }
  });
});

describe("usoDoArmazenamento", () => {
  it("soma chave + valor de todas as chaves (as do app, as da medição e o rascunho)", () => {
    const ls = armazenamento({ "sr:v1:perfis": "x".repeat(100), ph_abc_posthog: "y".repeat(50), "sr:sent:1": "z" });
    expect(usoDoArmazenamento(ls)).toBe("sr:v1:perfis".length + 100 + "ph_abc_posthog".length + 50 + "sr:sent:1".length + 1);
  });

  it("conta caracteres, não bytes: acento e ç contam 1", () => {
    expect(usoDoArmazenamento(armazenamento({ "ç": "ãéíõú" }))).toBe(6);
    expect(usoDoArmazenamento(armazenamento({}))).toBe(0);
  });

  it("chave que some no meio da leitura (null) não quebra a soma", () => {
    const ls: ArmazenamentoLegivel = { length: 2, key: (i) => (i === 0 ? "a" : null), getItem: () => "bb" };
    expect(usoDoArmazenamento(ls)).toBe(3);
  });
});

describe("ehWebKit (8 navegadores)", () => {
  const UA = {
    iphoneSafari: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",
    iphoneChrome: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/126.0.6478.54 Mobile/15E148 Safari/604.1",
    ipadComoMac: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15",
    safariMac: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15",
    chromeAndroid: "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.6478.71 Mobile Safari/537.36",
    chromeWindows: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
    firefoxAndroid: "Mozilla/5.0 (Android 14; Mobile; rv:127.0) Gecko/127.0 Firefox/127.0",
    samsung: "Mozilla/5.0 (Linux; Android 14; SM-S921B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/25.0 Chrome/121.0.0.0 Mobile Safari/537.36",
  };

  it("WebKit: iPhone (Safari e Chrome), iPad que se apresenta como Mac (com toque) e Safari do Mac", () => {
    expect(ehWebKit(UA.iphoneSafari, 5)).toBe(true);
    expect(ehWebKit(UA.iphoneChrome, 5)).toBe(true);
    expect(ehWebKit(UA.ipadComoMac, 5)).toBe(true);
    expect(ehWebKit(UA.safariMac, 0)).toBe(true);
  });

  it("não WebKit: Chrome do Android e do Windows, Firefox do Android e Samsung Internet", () => {
    expect(ehWebKit(UA.chromeAndroid, 5)).toBe(false);
    expect(ehWebKit(UA.chromeWindows, 0)).toBe(false);
    expect(ehWebKit(UA.firefoxAndroid, 5)).toBe(false);
    expect(ehWebKit(UA.samsung, 5)).toBe(false);
  });

  it("Chrome e Edge do Mac não são WebKit; sem toque informado, o padrão é 0", () => {
    expect(ehWebKit("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36")).toBe(false);
    expect(ehWebKit("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36 Edg/126.0.0.0")).toBe(false);
    expect(ehWebKit("")).toBe(false);
  });
});

describe("percentual, faixa e aviso", () => {
  it("percentual do teto, sem arredondar; nunca NaN", () => {
    expect(percentualDoEspaco(1_250_000, TETO_ESPACO.padrao)).toBe(25);
    expect(percentualDoEspaco(2_500_000, TETO_ESPACO.webkit)).toBe(100);
    expect(percentualDoEspaco(3_000_000, TETO_ESPACO.webkit)).toBe(120);
    expect(percentualDoEspaco(10, 0)).toBe(0);
    expect(percentualDoEspaco(Number.NaN, 100)).toBe(0);
    expect(percentualDoEspaco(-5, 100)).toBe(0);
  });

  it("faixas nas bordas (49,9 / 50 / 69,9 / 70 / 89,9 / 90)", () => {
    expect([0, 49.9, 50, 69.9, 70, 89.9, 90, 100, 130].map(faixaDoEspaco)).toEqual(["<50", "<50", "50-70", "50-70", "70-90", "70-90", ">90", ">90", ">90"]);
  });

  it("aviso: nada abaixo de 70; atenção de 70; forte de 90", () => {
    expect([10, 69.9, 70, 89.9, 90, 120].map(avisoDoEspaco)).toEqual([null, null, "atencao", "atencao", "forte", "forte"]);
  });
});
