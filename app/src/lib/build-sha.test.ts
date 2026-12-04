import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import * as buildSha from "@/lib/build-sha";
import * as versao from "@/lib/versao";

/**
 * Rodada 4 (R4-06 c): o SHA do build saiu de versao.ts para build-sha.ts, sem nenhum import, para a medição (posthog-init
 * e app-context, na raiz de todas as telas) levar o build sem trazer transfer.ts, export.ts e o zod.
 */

const SRC = path.resolve(__dirname, "..");
const fonte = (f: string) => readFileSync(path.join(SRC, f), "utf8");
/** Linhas de import e export … from de verdade (fora dos comentários). */
const importsDe = (f: string) =>
  fonte(f)
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .split("\n")
    .filter((l) => /^\s*(import\s|export\s[^=]*\sfrom\s)/.test(l));

describe("build-sha.ts", () => {
  it("não importa nada (nem tipo)", () => {
    expect(importsDe("lib/build-sha.ts")).toEqual([]);
  });

  it("mesma regra de antes: 7 hexadecimais minúsculos passam; o resto vira 'local'", () => {
    expect(buildSha.shaDoBuild("a1b2c3d")).toBe("a1b2c3d");
    for (const v of [undefined, null, "", "A1B2C3D", "a1b2c3", "a1b2c3d4", " a1b2c3d", "local", "segredo-qualquer-123"]) expect(buildSha.shaDoBuild(v)).toBe("local");
    expect(buildSha.SHA_LOCAL).toBe("local");
  });

  it("versao.ts reexporta as mesmas funções (nenhum importador muda)", () => {
    expect(versao.shaDoBuild).toBe(buildSha.shaDoBuild);
    expect(versao.SHA_LOCAL).toBe(buildSha.SHA_LOCAL);
    expect(fonte("lib/versao.ts")).not.toMatch(/function shaDoBuild|SHA_LOCAL\s*=/);
  });

  it("posthog-init.ts e app-context.tsx usam build-sha.ts, nunca versao.ts", () => {
    for (const f of ["lib/posthog-init.ts", "lib/app-context.tsx"]) {
      const imps = importsDe(f).join("\n");
      expect(imps, f).toMatch(/from "@\/lib\/build-sha"/);
      expect(imps, f).not.toMatch(/versao/);
    }
  });
});
