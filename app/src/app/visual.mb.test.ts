import { existsSync, readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { brotliDecompressSync } from "node:zlib";
import { describe, expect, it } from "vitest";

/**
 * M-B, trilha B2 (2026-11-28), base visual:
 *  - RM-24: a Archivo instanciada (wght 400–800, wdth 100–118, só os caracteres latinos do pt-BR: 51,1 KB contra 88 KB),
 *    com @font-face próprio no lugar do wdth.css do fontsource, e a latin-ext do fontsource para nomes raros. Aceite novo
 *    do estudo 2: Ã, Ç e É maiúsculos saem na Archivo (estão no arquivo e no unicode-range dele).
 *  - RM-14: movimento reduzido com UMA repetição (as animações infinitas piscavam entre 6 e 8 valores por quadro).
 *  - RM-17 (página inicial): alvos de 44 px (resumo do FAQ, logo, links do rodapé) e o campo da demonstração com 16 px.
 *  - RM-23 E4: as boas-vindas do /alunos com o botão que desce só quando falta largura (consulta de container).
 */

const ler = (rel: string) => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8");
const cssBruto = ler("./globals.css");
const css = cssBruto.replace(/\/\*[\s\S]*?\*\//g, "");
const PUBLIC = (nome: string) => fileURLToPath(new URL(`../../public/fonts/${nome}`, import.meta.url));

/** Blocos @font-face na ordem do arquivo, com os descritores. */
const todasAsFaces = [...css.matchAll(/@font-face\s*\{([^}]*)\}/g)].map((m) => {
  const d: Record<string, string> = {};
  for (const [, k, v] of m[1]!.matchAll(/([\w-]+)\s*:\s*([^;]+);/g)) d[k!] = v!.trim();
  return d;
});
/** As faces do texto (--font-sans). A de títulos (Big Shoulders, redesenho de 05/12) tem o próprio bloco de testes. */
const faces = todasAsFaces.filter((f) => f["font-family"] === '"Archivo Variable"');
const facesTitulo = todasAsFaces.filter((f) => f["font-family"] === '"Big Shoulders Display"');

/** Faixas "U+XXXX" e "U+XXXX-YYYY" de um unicode-range. */
function pontos(range: string): Set<number> {
  const s = new Set<number>();
  for (const parte of range.split(",")) {
    const [a, b] = parte.trim().replace(/^U\+/i, "").split("-").map((h) => parseInt(h, 16));
    for (let c = a!; c <= (b ?? a)!; c++) s.add(c);
  }
  return s;
}

/**
 * Lê o cmap (formatos 4 e 12) e o fvar de um .woff2, sem dependência: cabeçalho, diretório de tabelas e o bloco brotli.
 * cmap e fvar nunca vêm transformados no woff2.
 */
function woff2(arquivo: string): { pontos: Set<number>; eixos: Record<string, [number, number]> } {
  const buf = readFileSync(arquivo);
  expect(buf.toString("latin1", 0, 4)).toBe("wOF2");
  const TAGS: Record<number, string> = { 0: "cmap", 10: "glyf", 11: "loca", 47: "fvar" };
  const n = buf.readUInt16BE(12);
  const comprimido = buf.readUInt32BE(20);
  let off = 48;
  const b128 = () => {
    let v = 0;
    for (let i = 0; i < 5; i++) {
      const b = buf[off++]!;
      v = (v << 7) | (b & 0x7f);
      if (!(b & 0x80)) return v >>> 0;
    }
    throw new Error("UIntBase128 inválido");
  };
  const tabelas: { tag: string; len: number }[] = [];
  for (let i = 0; i < n; i++) {
    const flags = buf[off++]!;
    const idx = flags & 0x3f;
    let tag = TAGS[idx] ?? `#${idx}`;
    if (idx === 63) {
      tag = buf.toString("latin1", off, off + 4);
      off += 4;
    }
    const orig = b128();
    const transformada = tag === "glyf" || tag === "loca" ? flags >> 6 === 0 : flags >> 6 !== 0;
    tabelas.push({ tag, len: transformada ? b128() : orig });
  }
  const dados = brotliDecompressSync(buf.subarray(off, off + comprimido));
  const t: Record<string, Buffer> = {};
  let p = 0;
  for (const x of tabelas) {
    t[x.tag] = dados.subarray(p, p + x.len);
    p += x.len;
  }
  const cm = t.cmap!;
  const cps = new Set<number>();
  for (let i = 0; i < cm.readUInt16BE(2); i++) {
    const so = cm.readUInt32BE(4 + i * 8 + 4);
    const fmt = cm.readUInt16BE(so);
    if (fmt === 4) {
      const segX2 = cm.readUInt16BE(so + 6);
      const ends = so + 14;
      const starts = ends + segX2 + 2;
      const deltas = starts + segX2;
      const ranges = deltas + segX2;
      for (let s = 0; s < segX2 / 2; s++) {
        const fim = cm.readUInt16BE(ends + 2 * s);
        const ini = cm.readUInt16BE(starts + 2 * s);
        const delta = cm.readInt16BE(deltas + 2 * s);
        const ro = cm.readUInt16BE(ranges + 2 * s);
        for (let c = ini; c <= fim && c !== 0xffff; c++) {
          let g = ro === 0 ? (c + delta) & 0xffff : cm.readUInt16BE(ranges + 2 * s + ro + 2 * (c - ini));
          if (ro !== 0 && g) g = (g + delta) & 0xffff;
          if (g) cps.add(c);
        }
      }
    } else if (fmt === 12) {
      for (let k = 0; k < cm.readUInt32BE(so + 12); k++) {
        const g0 = so + 16 + k * 12;
        for (let c = cm.readUInt32BE(g0); c <= cm.readUInt32BE(g0 + 4); c++) cps.add(c);
      }
    }
  }
  const fv = t.fvar!;
  const eixos: Record<string, [number, number]> = {};
  for (let i = 0; i < fv.readUInt16BE(8); i++) {
    const o = fv.readUInt16BE(4) + i * fv.readUInt16BE(10);
    eixos[fv.toString("latin1", o, o + 4)] = [fv.readInt32BE(o + 4) / 65536, fv.readInt32BE(o + 12) / 65536];
  }
  return { pontos: cps, eixos };
}

describe("RM-24 · fonte instanciada", () => {
  it("sem o wdth.css do fontsource (88 KB, eixos inteiros) e sem a .cond (82%, fora do arquivo novo e sem uso)", () => {
    expect(cssBruto).not.toMatch(/@import\s+["']@fontsource-variable\/archivo/);
    expect(css).not.toMatch(/\.cond\b/);
    expect(css).not.toMatch(/font-stretch:\s*(?:[0-9]|[0-9][0-9])%/); // nada abaixo de 100%
  });

  it("dois @font-face da família do --font-sans, latin-ext antes e a latin por último (vale na sobreposição: ı, Œ, œ)", () => {
    expect(css).toContain('--font-sans: "Archivo Variable"');
    expect(faces).toHaveLength(2);
    expect(faces.map((f) => f.src)).toEqual(['url("/fonts/archivo-latin-ext-v1.woff2") format("woff2")', 'url("/fonts/archivo-ptbr-v1.woff2") format("woff2")']);
    for (const f of faces) {
      expect(f["font-family"]).toBe('"Archivo Variable"');
      expect(f["font-display"]).toBe("swap");
    }
  });

  it("os MESMOS descritores de peso e largura nas duas (senão o navegador escolhe um grupo só pelo estilo)", () => {
    expect(new Set(faces.map((f) => `${f["font-weight"]}|${f["font-stretch"]}|${f["font-style"]}`))).toEqual(new Set(["400 800|100% 118%|normal"]));
  });

  it("sem preload de fonte em lugar nenhum do layout", () => {
    expect(ler("./layout.tsx")).not.toMatch(/preload[^\n]*font|as=["']font/);
  });

  it("arquivos em public/fonts: a latin com no máximo 52 KB (51,1) e a licença OFL junto", () => {
    expect(statSync(PUBLIC("archivo-ptbr-v1.woff2")).size).toBeLessThanOrEqual(52 * 1024);
    expect(existsSync(PUBLIC("archivo-latin-ext-v1.woff2"))).toBe(true);
    expect(readFileSync(PUBLIC("OFL.txt"), "utf8")).toContain("SIL Open Font License, Version 1.1");
  });

  const latin = woff2(PUBLIC("archivo-ptbr-v1.woff2"));

  it("a latin tem os eixos que o app usa: peso 400–800 e largura 100–118 (títulos plate-type: 800 e 118%)", () => {
    expect(latin.eixos).toEqual({ wght: [400, 800], wdth: [100, 118] });
  });

  it("o unicode-range da latin é exatamente o que o arquivo cobre (nenhum caractere prometido sem desenho)", () => {
    const declarado = pontos(faces[1]!["unicode-range"]!);
    expect([...declarado].filter((c) => !latin.pontos.has(c))).toEqual([]);
    expect([...latin.pontos].filter((c) => !declarado.has(c) && c >= 0x20)).toEqual([]);
  });

  it("aceite novo: Ã, Ç e É maiúsculos (e as minúsculas, a pontuação do app) estão no arquivo e no unicode-range da latin", () => {
    const declarado = pontos(faces[1]!["unicode-range"]!);
    for (const ch of ["Ã", "Ç", "É", "Á", "Õ", "Ê", "ã", "ç", "é", "·", "×", "–", "—", "…", "“", "”", "−", "º", "ª"]) {
      const c = ch.codePointAt(0)!;
      expect(latin.pontos.has(c), ch).toBe(true);
      expect(declarado.has(c), ch).toBe(true);
    }
  });

  it("a latin-ext é a do fontsource, com o unicode-range dela", () => {
    const ext = woff2(PUBLIC("archivo-latin-ext-v1.woff2"));
    expect(ext.eixos.wght).toEqual([100, 900]);
    expect(ext.eixos.wdth).toEqual([62, 125]);
    const fontsource = ler("../../node_modules/@fontsource-variable/archivo/wdth.css");
    const daExt = /archivo-latin-ext-wdth-normal[\s\S]*?unicode-range:\s*([^;]+);/.exec(fontsource)![1]!;
    expect(pontos(faces[0]!["unicode-range"]!)).toEqual(pontos(daExt));
    expect(ext.pontos.has("Ł".codePointAt(0)!)).toBe(true);
  });
});

describe("Redesenho de 05/12 · fonte de títulos (Big Shoulders Display)", () => {
  const titulo = woff2(PUBLIC("big-shoulders-ptbr-v1.woff2"));

  it("uma face só, swap, peso 700–900, e no --font-display (nunca no --font-sans)", () => {
    expect(facesTitulo).toHaveLength(1);
    expect(facesTitulo[0]!.src).toBe('url("/fonts/big-shoulders-ptbr-v1.woff2") format("woff2")');
    expect(facesTitulo[0]!["font-display"]).toBe("swap");
    expect(facesTitulo[0]!["font-weight"]).toBe("700 900");
    expect(css).toContain('--font-display: "Big Shoulders Display"');
    expect(css).not.toMatch(/--font-sans:[^;]*Big Shoulders/);
  });

  it("arquivo com no máximo 24 KB, eixo de peso 700–900 e a licença OFL anotada", () => {
    expect(statSync(PUBLIC("big-shoulders-ptbr-v1.woff2")).size).toBeLessThanOrEqual(24 * 1024);
    expect(titulo.eixos).toEqual({ wght: [700, 900] });
    expect(readFileSync(PUBLIC("OFL.txt"), "utf8")).toContain("The Big Shoulders Project Authors");
  });

  it("nenhum caractere prometido no unicode-range sem desenho; Ã, Ç, É, Ó e o · do logotipo estão lá", () => {
    const declarado = pontos(facesTitulo[0]!["unicode-range"]!);
    expect([...declarado].filter((c) => !titulo.pontos.has(c))).toEqual([]);
    for (const ch of ["Ã", "Ç", "É", "Ó", "Á", "Ú", "·", "×", "−"]) expect(titulo.pontos.has(ch.codePointAt(0)!), ch).toBe(true);
  });
});

describe("RM-14 · movimento reduzido", () => {
  const bloco = /@media \(prefers-reduced-motion: reduce\)\s*\{([\s\S]*?)\n\}/.exec(css)?.[1] ?? "";
  it("1 ms, UMA repetição e rolagem sem animação", () => {
    expect(bloco).toContain("animation-duration: 1ms !important;");
    expect(bloco).toContain("animation-iteration-count: 1 !important;");
    expect(bloco).toContain("transition-duration: 1ms !important;");
    expect(bloco).toContain("scroll-behavior: auto !important;");
  });
});

describe("RM-17 · página inicial (alvos de 44 px e campo de 16 px)", () => {
  const chrome = ler("../components/landing/site-chrome.tsx");
  const landing = ler("./(site)/page.tsx");
  const demo = ler("../components/landing/diet-demo.tsx");

  it("logo e os 3 links do rodapé com 44 px de altura (e de largura no 'Entrar', o mais curto)", () => {
    expect(chrome).toContain('<Link href="/" aria-label="Shape Real — início" className="inline-flex min-h-11 items-center">');
    const rodape = chrome.slice(chrome.indexOf('aria-label="Rodapé"'));
    for (const href of ["/privacidade", "/termos", "/entrar"]) expect(rodape).toContain(`<Link href="${href}" className="inline-flex min-h-11 min-w-11 items-center hover:underline">`);
  });

  it("resumo do FAQ com min-h-11, sem mudar a altura do item (py-4 → py-2)", () => {
    expect(landing).toMatch(/<details key=\{f\.q\} className="group py-2">\s*<summary className="flex min-h-11 /);
  });

  it("textarea da demonstração sem os 15 px (fica com os 16 px do Textarea: sem zoom ao tocar no iPhone)", () => {
    expect(demo).not.toContain("text-[0.9375rem]");
    expect(ler("../components/ui.tsx")).toMatch(/const inputBase =\s*"[^"]*\btext-base\b/);
  });
});

describe("RM-23 E4 · boas-vindas do /alunos", () => {
  const alunos = ler("./(painel)/alunos/page.tsx");
  it("item com @container; o botão desce para baixo do texto só abaixo de 20rem de conteúdo (≈ tela de 386 px), nunca 'abaixo de sm'", () => {
    expect(alunos).toContain('<li key={s.n} className="@container px-4 py-3">');
    expect(alunos).toContain('className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-2 @min-[20rem]:grid-cols-[auto_minmax(0,1fr)_auto]"');
    expect(alunos).toContain('className="col-start-2 justify-self-start @min-[20rem]:col-start-3 @min-[20rem]:justify-self-auto"');
  });
});
