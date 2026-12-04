import { readFileSync } from "node:fs";
import path from "node:path";
import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

/**
 * Rodada 4, R4-14 (b), trilha P: remover um aluno e apagar o aparelho dizem que o que sai é DESTE aparelho e que o que
 * já foi para o celular do aluno continua lá. A Conta é renderizada de verdade (o diálogo mostra o conteúdo aqui).
 * Dados fictícios.
 */

const estado = vi.hoisted(() => ({ role: "coach" as "coach" | "athlete", mode: "local" as "local" | "supabase" }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: () => undefined, replace: () => undefined }) }));
vi.mock("@/lib/app-context", () => ({
  localRepo: { wipe: async () => undefined },
  useApp: () => ({
    user: { id: "u1", role: estado.role, name: "Rafael Fictício", createdAt: "2026-11-01T12:00:00.000Z", onboarded: true, plan: "coach" },
    repo: { mode: estado.mode, capabilities: { invites: false }, getCoach: async () => null },
    mode: estado.mode,
    isDemo: false,
    isTester: false,
    plan: "coach",
    returnTo: null,
    updateProfile: async () => undefined,
    signOut: async () => undefined,
  }),
}));
vi.mock("@/components/ui", async (importOriginal) => {
  const ui = await importOriginal<typeof import("@/components/ui")>();
  const { createElement: h, Fragment } = await import("react");
  return { ...ui, Dialog: ({ children, title }: { children: ReactNode; title: string }) => h(Fragment, null, h("h2", null, title), children) };
});
vi.mock("@/components/pwa", () => ({ InstallCard: () => null }));
vi.mock("@/components/backup-reminder", () => ({ BackupReminder: () => null, backupDoneText: () => "" }));
vi.mock("@/components/backup-restore", () => ({ RestoreBackupButton: () => null }));
vi.mock("@/components/colar-link", () => ({ ColarLink: () => null }));
vi.mock("@/components/tester", () => ({ FeedbackDialog: () => null }));
vi.mock("@/lib/transfer-client", () => ({ makeBackup: async () => null }));
vi.mock("@/lib/analytics", () => ({ track: () => undefined, reportError: () => undefined, resetIdentity: () => undefined }));
vi.mock("@/lib/flags", () => ({ estadoChave: () => "desligado", questionarioLigado: () => false }));

const { default: ContaPage } = await import("@/app/(painel)/conta/page");
const { TEXTO_COPIAS_ANTIGAS } = await import("@/lib/domain/anamnese-perfil");

const textoDaConta = () =>
  renderToStaticMarkup(createElement(ContaPage))
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const FICA = "O que você já mandou pelo WhatsApp fica com quem recebeu.";

afterEach(() => {
  estado.role = "coach";
  estado.mode = "local";
});

describe("Conta: 'Apagar dados deste aparelho?'", () => {
  it("personal no modo local: o que já foi pelo WhatsApp fica com quem recebeu, antes do 'Digite APAGAR'", () => {
    const t = textoDaConta();
    expect(t).toContain(`Fichas, treinos, medidas, fotos e dieta serão apagados definitivamente. Se quiser guardar, faça a cópia de segurança antes. ${FICA} Digite APAGAR para confirmar.`);
  });

  it("aluno, ou conta na nuvem: o texto de antes", () => {
    estado.role = "athlete";
    expect(textoDaConta()).toContain("Se quiser guardar, faça a cópia de segurança antes. Digite APAGAR para confirmar.");
    expect(textoDaConta()).not.toContain(FICA);
    estado.role = "coach";
    estado.mode = "supabase";
    expect(textoDaConta()).not.toContain(FICA);
  });
});

describe("Página do aluno: 'Remover {primeiro}?'", () => {
  const fonte = readFileSync(path.resolve(__dirname, "../components/aluno/aluno-pagina.tsx"), "utf8");
  it("apagados DESTE aparelho; o que foi para o celular do aluno continua lá; a frase das cópias continua no fim", () => {
    expect(fonte).toContain(
      "`A ficha, a dieta, os treinos registrados, as medidas e as fotos deste aluno são apagados deste aparelho. O que você já mandou para o celular de ${first} continua lá. Não dá para desfazer. ${TEXTO_COPIAS_ANTIGAS}`",
    );
    // Montado como na tela (primeiro nome), cabe a frase das cópias de segurança.
    const montado = `A ficha, a dieta, os treinos registrados, as medidas e as fotos deste aluno são apagados deste aparelho. O que você já mandou para o celular de Marina continua lá. Não dá para desfazer. ${TEXTO_COPIAS_ANTIGAS}`;
    expect(montado.length).toBeLessThan(320);
  });
});
