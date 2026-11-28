import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

/**
 * Carona C2 (R4-04 a): no modo local, o aparelho do personal só sabe o que CHEGOU por link. Sem treino no aparelho, a
 * página do aluno e o Histórico do personal não afirmam o que o aluno fez ("ainda não registrou"): dizem que nada foi
 * recebido. A dica de "Ver como aluno" fica só para o aluno de exemplo. Na nuvem, os textos de antes.
 * O Histórico é renderizado de verdade (o texto que o personal lê); a página do aluno, conferida no fonte.
 */

const estado = vi.hoisted(() => ({ mode: "local" as "local" | "supabase" }));

vi.mock("@/lib/app-context", () => ({ useApp: () => ({ repo: { listSessions: async () => [] }, mode: estado.mode }) }));
vi.mock("@/lib/hooks", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/hooks")>()),
  useLoad: () => ({ data: [], loading: false, error: null, reload: () => undefined, setData: () => undefined }),
}));
vi.mock("@/components/transfer-share", () => ({ SendToCoach: () => null }));
vi.mock("@/lib/analytics", () => ({ track: () => undefined, reportError: () => undefined }));

const { HistoryView, textoHistoricoVazioDoAluno, textoSemTreinoDoAluno } = await import("./history-view");

const fonte = (rel: string) => readFileSync(fileURLToPath(new URL(rel, import.meta.url)), "utf8");
/** Texto visível: sem tags, entidades comuns resolvidas, espaços normalizados. */
const texto = (h: string) =>
  h
    .replace(/<[^>]+>/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
const historico = (editable: boolean, exemplo?: boolean) => texto(renderToStaticMarkup(createElement(HistoryView, { userId: "s1", editable, canExport: false, exemplo })));
const AFIRMA = /não registrou/;

afterEach(() => {
  estado.mode = "local";
});

describe("C2: página do aluno sem treino no aparelho do personal", () => {
  it("modo local, aluno real: nada recebido, sem afirmar o que o aluno fez e sem a dica de 'Ver como aluno'", () => {
    const t = textoSemTreinoDoAluno({ mode: "local", primeiro: "Ana", exemplo: false });
    expect(t).toBe("Nenhum treino recebido de Ana ainda. Os treinos aparecem aqui quando você abrir o link que Ana mandar.");
    expect(t).not.toMatch(AFIRMA);
    expect(t).not.toContain("Ver como aluno");
    // Revisão das caronas: no modo local os treinos só entram quando o personal abre o link; nada aparece sozinho.
    expect(t).not.toMatch(/Quando .* mandar pelo WhatsApp, os treinos aparecem/);
  });

  it("modo local, aluno de exemplo: a dica de 'Ver como aluno' continua, sem 'ainda não registrou'", () => {
    const t = textoSemTreinoDoAluno({ mode: "local", primeiro: "Juliana", exemplo: true });
    expect(t).toBe("Nenhum treino de Juliana ainda. Toque em “Ver como aluno” para registrar um e ver como fica.");
    expect(t).not.toMatch(AFIRMA);
  });

  it("nuvem: igual a antes (os treinos registrados no app aparecem aqui), com ou sem exemplo", () => {
    for (const exemplo of [false, true]) {
      expect(textoSemTreinoDoAluno({ mode: "supabase", primeiro: "Ana", exemplo })).toBe("Ana ainda não registrou treino. Os treinos aparecem aqui assim que forem registrados no app.");
    }
  });

  it("a página usa a função (aluno de exemplo por ehExemplo) e não tem mais o texto escrito à mão", () => {
    const pagina = fonte("../../app/(painel)/alunos/[id]/page.tsx");
    expect(pagina).toContain("textoSemTreinoDoAluno({ mode, primeiro: first, exemplo: ehExemplo(student) })");
    expect(pagina).not.toMatch(AFIRMA);
  });
});

describe("C2: Histórico do aluno no aparelho do personal (editable=false)", () => {
  it("modo local: 'Nenhum treino recebido deste aluno ainda.'", () => {
    expect(textoHistoricoVazioDoAluno("local")).toBe("Nenhum treino recebido deste aluno ainda.");
    const t = historico(false);
    expect(t).toContain("Nenhum treino recebido deste aluno ainda.");
    expect(t).not.toMatch(AFIRMA);
  });

  it("aluno de exemplo (revisão das caronas): sem 'recebido', porque ele nunca manda treino; a página passa ehExemplo", () => {
    expect(textoHistoricoVazioDoAluno("local", true)).toBe("Nenhum treino deste aluno ainda.");
    const t = historico(false, true);
    expect(t).toContain("Nenhum treino deste aluno ainda.");
    expect(t).not.toMatch(/recebid|não registrou/);
    expect(fonte("../../app/(painel)/alunos/[id]/page.tsx")).toContain("<HistoryView userId={id} editable={false} canExport exemplo={exemplo} />");
    estado.mode = "supabase";
    expect(textoHistoricoVazioDoAluno("supabase", true)).toBe("Este aluno ainda não registrou treinos.");
  });

  it("nuvem: igual a antes", () => {
    estado.mode = "supabase";
    expect(textoHistoricoVazioDoAluno("supabase")).toBe("Este aluno ainda não registrou treinos.");
    expect(historico(false)).toContain("Este aluno ainda não registrou treinos.");
  });

  it("o Histórico de quem treina (editable) não muda", () => {
    for (const mode of ["local", "supabase"] as const) {
      estado.mode = mode;
      const t = historico(true);
      expect(t).toContain("Quando você finalizar um treino, ele aparece aqui com cada série, carga e repetição.");
      expect(t).toContain("Ir para o treino de hoje");
    }
  });
});
