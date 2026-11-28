import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

import type { Profile } from "@/lib/domain/types";

/**
 * M-B, trilha B2 (2026-11-28), no cadastro do aluno:
 *  - RM-18: Enter (o "Ir" do iPhone) no Nome não cria o aluno: `enterKeyHint="next"`, maiúscula em cada palavra e o
 *    Enter levando ao WhatsApp (a regra da tecla, `enterVaiPara`, está em ui.mb.test.ts). WhatsApp do cadastro rápido
 *    com "done" (a escolha do questionário vem depois dele).
 *  - RM-15: o Nome marcado com `data-autofocus` (o diálogo põe o foco nele ao abrir; o autoFocus do React não chega lá).
 * O formulário é renderizado de verdade; o toque na tecla é conferido no fonte (sem jsdom no projeto).
 */

const estado = vi.hoisted(() => ({ chave: "todos" }));

vi.mock("@/lib/app-context", () => ({
  useApp: () => ({
    user: { id: "p1", role: "coach", name: "Rafael Souza", createdAt: "2026-11-01T12:00:00.000Z", onboarded: true, plan: "coach" },
    repo: { mode: "local", createStudent: async () => null, saveProfile: async () => null },
    mode: "local",
  }),
}));
vi.mock("@/lib/flags", () => ({ estadoChave: () => estado.chave, questionarioLigado: () => estado.chave === "todos" }));
vi.mock("@/lib/analytics", () => ({ track: () => undefined, reportError: () => undefined }));
vi.mock("@/lib/questionario-client", () => ({ esquecerQuestionarioDoAluno: () => undefined }));

const { StudentForm } = await import("@/components/student-form");

const render = (student?: Profile) => renderToStaticMarkup(createElement(StudentForm, { open: true, onClose: () => undefined, student: student ?? null, onSaved: () => undefined }));
/** Tag `<input …>` do campo com este data-field. */
const campo = (html: string, nome: string) => {
  const m = html.match(new RegExp(`<input[^>]*data-field="${nome}"[^>]*>`));
  if (!m) throw new Error(`campo ${nome} não encontrado`);
  return m[0];
};

beforeEach(() => {
  estado.chave = "todos";
});

describe("RM-18 · Nome do cadastro rápido (Adicionar aluno)", () => {
  it("Nome: tecla 'Próximo', maiúscula em cada palavra e foco ao abrir", () => {
    const nome = campo(render(), "name");
    expect(nome).toMatch(/enterKeyHint="next"/i);
    expect(nome).toMatch(/autoCapitalize="words"/i);
    expect(nome).toContain('data-autofocus="true"');
  });

  it("WhatsApp do cadastro rápido: tecla 'OK' (done), não 'Enviar'", () => {
    expect(campo(render(), "phone")).toMatch(/enterKeyHint="done"/i);
  });
});

describe("RM-18 · Nome do formulário completo", () => {
  it("criação: 'Próximo', maiúscula e foco ao abrir", () => {
    estado.chave = "desligado";
    const nome = campo(render(), "name");
    expect(nome).toMatch(/enterKeyHint="next"/i);
    expect(nome).toMatch(/autoCapitalize="words"/i);
    expect(nome).toContain('data-autofocus="true"');
  });

  it("edição de um aluno: sem foco automático no Nome (como antes, o navegador decide)", () => {
    const nome = campo(render({ id: "a1", name: "Bruno Lima", role: "athlete", plan: "free", onboarded: true, createdAt: "2026-11-01T12:00:00.000Z", managedBy: "p1" }), "name");
    expect(nome).not.toContain("data-autofocus");
    expect(nome).toMatch(/enterKeyHint="next"/i);
  });
});

describe("RM-18 · ligação da tecla (fonte)", () => {
  const fonte = readFileSync(fileURLToPath(new URL("./student-form.tsx", import.meta.url)), "utf8");
  it("os dois Nomes usam o mesmo handler, que leva o foco ao campo do WhatsApp", () => {
    expect(fonte.match(/onKeyDown=\{irParaWhatsapp\}/g)).toHaveLength(2);
    expect(fonte).toMatch(/const irParaWhatsapp = [\s\S]*?enterVaiPara\(e, formRef\.current\?\.querySelector<HTMLInputElement>\('\[data-field="phone"\]'\)\)/);
  });
});
