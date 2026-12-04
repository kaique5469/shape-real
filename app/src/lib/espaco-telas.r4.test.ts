import { readFileSync } from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

/**
 * Rodada 4, R4-02 (1), trilha P: o espaço do app nas telas do personal. As páginas são renderizadas de verdade; só o
 * número medido (que no navegador vem depois do carregamento, em ocioso) é simulado. Dados fictícios.
 *  - /alunos: nada abaixo de 70%; aviso a partir de 70%; aviso forte (role="alert") a partir de 90%;
 *  - Conta (modo local): "Espaço do app neste aparelho: N%";
 *  - /receber: o mesmo aviso, medido só depois de o link abrir (fonte).
 */

const estado = vi.hoisted(() => ({ pct: null as number | null, ligado: [] as boolean[], registrar: [] as boolean[], role: "coach" as "coach" | "athlete" }));

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: () => undefined, replace: () => undefined }), useSearchParams: () => new URLSearchParams() }));
vi.mock("@/lib/app-context", () => ({
  localRepo: { wipe: async () => undefined, listLocalProfiles: () => [] },
  useApp: () => ({
    user: { id: "c1", role: estado.role, name: "Rafael Fictício", createdAt: "2026-11-01T12:00:00.000Z", onboarded: true, plan: "coach" },
    repo: { mode: "local", capabilities: { invites: false, managedStudents: true }, getCoach: async () => null, listStudents: async () => [] },
    mode: "local",
    isDemo: false,
    isTester: false,
    plan: "coach",
    returnTo: null,
    updateProfile: async () => undefined,
    signOut: async () => undefined,
    startSolo: async () => undefined,
  }),
}));
vi.mock("@/lib/espaco-client", async (importOriginal) => {
  const original = await importOriginal<typeof import("@/lib/espaco-client")>();
  return {
    ...original,
    useEspacoDoApp: (ligado: boolean, opts: { registrar?: boolean } = {}) => {
      estado.ligado.push(ligado);
      estado.registrar.push(Boolean(opts.registrar));
      return ligado ? estado.pct : null;
    },
  };
});
vi.mock("@/components/student-form", () => ({ StudentForm: () => null, useQuestionarioLigado: () => false }));
vi.mock("@/components/invite-dialog", () => ({ InviteDialog: () => null }));
vi.mock("@/components/pwa", () => ({ InstallCard: () => null }));
vi.mock("@/components/colar-link", () => ({ ColarLink: () => null }));
vi.mock("@/components/backup-reminder", () => ({ BackupReminder: () => null, backupDoneText: () => "" }));
vi.mock("@/components/backup-restore", () => ({ RestoreBackupButton: () => null }));
vi.mock("@/components/tester", () => ({ FeedbackDialog: () => null }));
vi.mock("@/lib/transfer-client", () => ({ makeBackup: async () => null }));
vi.mock("@/lib/analytics", () => ({ track: () => undefined, reportError: () => undefined, resetIdentity: () => undefined }));
vi.mock("@/lib/flags", () => ({ estadoChave: () => "desligado", questionarioLigado: () => false }));

const { default: AlunosPage } = await import("@/app/(painel)/alunos/page");
const { default: ContaPage } = await import("@/app/(painel)/conta/page");

const texto = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const ATENCAO = "Faça uma cópia de segurança. Perto de 100%, o app para de registrar treinos recebidos.";
const FORTE = "Faça uma cópia de segurança agora: quando encher, o app para de registrar treinos recebidos e alunos novos.";

afterEach(() => {
  estado.pct = null;
  estado.ligado.length = 0;
  estado.registrar.length = 0;
  estado.role = "coach";
});

describe("/alunos: aviso do espaço do app", () => {
  it("10% (ou ainda sem medir): nenhum aviso", () => {
    for (const pct of [null, 10, 69.9]) {
      estado.pct = pct;
      const t = texto(renderToStaticMarkup(createElement(AlunosPage)));
      expect(t, String(pct)).not.toContain("Espaço do app");
      expect(t).not.toContain("quase cheio");
    }
  });

  it("70%: aviso com o número e a cópia de segurança (sem role=alert)", () => {
    estado.pct = 70;
    const html = renderToStaticMarkup(createElement(AlunosPage));
    expect(texto(html)).toContain(`Espaço do app neste aparelho: 70%. ${ATENCAO}`);
    expect(html).toMatch(/data-alert="warn"[^>]*>[\s\S]*?data-espaco="atencao"/);
    expect(html).not.toMatch(/role="alert"[^>]*data-alert="error"/);
  });

  it("90%: aviso forte, anunciado (role=alert)", () => {
    estado.pct = 91.4;
    const html = renderToStaticMarkup(createElement(AlunosPage));
    expect(texto(html)).toContain(`O espaço do app neste aparelho está quase cheio (91%). ${FORTE}`);
    expect(html).toMatch(/role="alert" data-alert="error"/);
  });

  it("mede só no modo local e manda a faixa (1 vez por dia, no espaco-client) fora da demonstração", () => {
    renderToStaticMarkup(createElement(AlunosPage));
    expect(estado.ligado).toEqual([true]);
    expect(estado.registrar).toEqual([true]);
  });
});

describe("Conta: o número do espaço (modo local, qualquer papel)", () => {
  it("'Espaço do app neste aparelho: 62%' no personal e no aluno; sem medida, nada", () => {
    estado.pct = 62.8;
    expect(texto(renderToStaticMarkup(createElement(ContaPage)))).toContain("Espaço do app neste aparelho: 62%");
    estado.role = "athlete";
    expect(texto(renderToStaticMarkup(createElement(ContaPage)))).toContain("Espaço do app neste aparelho: 62%");
    estado.pct = null;
    expect(texto(renderToStaticMarkup(createElement(ContaPage)))).not.toContain("Espaço do app");
  });
});

describe("/alunos: o aviso do espaço tem o caminho da cópia (correção da revisão)", () => {
  it("com o aviso, a linha da cópia com o 'Fazer agora' aparece mesmo fora do prazo (BackupReminder forcar)", () => {
    const fonte = readFileSync(path.resolve(__dirname, "../app/(painel)/alunos/page.tsx"), "utf8");
    expect(fonte).toContain('<BackupReminder where="alunos" forcar={Boolean(avisoEspaco && espaco !== null)} />');
  });
});

describe("/receber: o aviso só depois de o link abrir, sem medir no render", () => {
  const fonte = readFileSync(path.resolve(__dirname, "../app/receber/page.tsx"), "utf8");
  it("useEspacoDoApp ligado só com o pacote pronto, no personal, no modo local e fora do 'Ver como aluno'", () => {
    expect(fonte).toMatch(/useEspacoDoApp\(ready && state === "pronto" && mode === "local" && user\?\.role === "coach" && !returnTo\)/);
    expect(fonte).toMatch(/textoDoAvisoDeEspaco\(espaco, avisoEspaco\)/);
    // A medição em si (todas as chaves) nunca no render da página.
    expect(fonte).not.toMatch(/medirEspacoDoApp|usoDoArmazenamento/);
  });

  it("o hook mede depois do load e em ocioso (requestIdleCallback; Safari, 1,5 s)", () => {
    const lc = readFileSync(path.resolve(__dirname, "espaco-client.ts"), "utf8");
    const hook = lc.slice(lc.indexOf("function depoisDaPrimeiraTela"), lc.indexOf("export function textoDoAvisoDeEspaco"));
    expect(hook).toMatch(/document\.readyState === "complete"/);
    expect(hook).toMatch(/addEventListener\("load"/);
    expect(hook).toMatch(/requestIdleCallback/);
    expect(hook).toMatch(/useEffect\(/);
  });
});
