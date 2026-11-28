import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/**
 * Carona C4 (R4-06 b): "Apagar dados deste aparelho" e "Apagar e recomeçar" (wipeDevice em conta/page.tsx) renovam o
 * código aleatório da medição: `resetIdentity({ aparelho: true })` uma vez, depois de apagar os dados e ANTES de
 * recarregar a página. A página é renderizada de verdade; os botões dos diálogos são lidos do render (o Dialog
 * fechado não renderiza nada, então aqui ele mostra o conteúdo) e o toque é a chamada do onClick deles.
 */

const estado = vi.hoisted(() => ({
  ordem: [] as string[],
  botoes: [] as { texto: string; onClick?: () => unknown }[],
  resetIdentity: [] as unknown[][],
  isTester: true,
}));

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: () => undefined, replace: () => undefined }) }));
vi.mock("@/lib/app-context", () => ({
  localRepo: {
    wipe: async () => {
      estado.ordem.push("wipe");
    },
  },
  useApp: () => ({
    user: { id: "u1", role: "coach", name: "Rafael Souza", createdAt: "2026-11-01T12:00:00.000Z", onboarded: true, plan: "coach" },
    repo: { mode: "local", capabilities: { invites: false }, getCoach: async () => null },
    mode: "local",
    isDemo: false,
    isTester: estado.isTester,
    plan: "coach",
    returnTo: null,
    updateProfile: async () => undefined,
    signOut: async () => undefined,
  }),
}));
vi.mock("@/components/ui", async (importOriginal) => {
  const ui = await importOriginal<typeof import("@/components/ui")>();
  const { createElement: h, Fragment } = await import("react");
  const texto = (n: ReactNode): string => (typeof n === "string" || typeof n === "number" ? String(n) : Array.isArray(n) ? n.map(texto).join("") : "");
  return {
    ...ui,
    Dialog: ({ children }: { children: ReactNode }) => h(Fragment, null, children),
    Button: (props: { children?: ReactNode; onClick?: () => unknown }) => {
      estado.botoes.push({ texto: texto(props.children), onClick: props.onClick });
      return h("button", null, props.children);
    },
  };
});
vi.mock("@/components/pwa", () => ({ InstallCard: () => null }));
vi.mock("@/components/backup-reminder", () => ({ BackupReminder: () => null, backupDoneText: () => "" }));
vi.mock("@/components/backup-restore", () => ({ RestoreBackupButton: () => null }));
vi.mock("@/components/colar-link", () => ({ ColarLink: () => null }));
vi.mock("@/components/tester", () => ({ FeedbackDialog: () => null }));
vi.mock("@/lib/transfer-client", () => ({ makeBackup: async () => null }));
vi.mock("@/lib/analytics", () => ({
  track: (evento: string) => void estado.ordem.push(`track:${evento}`),
  reportError: () => undefined,
  resetIdentity: (...args: unknown[]) => {
    estado.resetIdentity.push(args);
    estado.ordem.push("resetIdentity");
  },
}));
vi.mock("@/lib/flags", () => ({ estadoChave: () => "desligado", questionarioLigado: () => false }));

const { default: ContaPage } = await import("@/app/(painel)/conta/page");

/** Renderiza a Conta e devolve o onClick do botão com este texto. */
function botao(nome: string): () => unknown {
  estado.botoes.length = 0;
  renderToStaticMarkup(createElement(ContaPage));
  const b = estado.botoes.find((x) => x.texto.trim() === nome);
  if (!b?.onClick) throw new Error(`botão "${nome}" não encontrado`);
  return b.onClick;
}

beforeEach(() => {
  estado.ordem.length = 0;
  estado.resetIdentity.length = 0;
  vi.stubGlobal("window", { location: { assign: (url: string) => void estado.ordem.push(`assign:${url}`) } });
  // As chaves do app que o wipe da página apaga; o resto é do repositório (localRepo.wipe, falso aqui).
  vi.stubGlobal("localStorage", Object.assign(Object.create({ removeItem(this: Record<string, string>, k: string) { delete this[k]; } }), { "sr:session": "u1", "sr:return": "c1" }));
});

afterEach(() => {
  vi.unstubAllGlobals();
  estado.isTester = true;
});

describe("C4: apagar os dados do app troca o código da medição antes de recarregar", () => {
  it("'Apagar definitivamente' (modo local): apaga, resetIdentity({ aparelho: true }) uma vez, e só depois recarrega", async () => {
    await botao("Apagar definitivamente")();
    expect(estado.resetIdentity).toEqual([[{ aparelho: true }]]);
    expect(estado.ordem).toEqual(["wipe", "resetIdentity", "assign:/"]);
    expect(Object.keys(localStorage)).toEqual([]);
  });

  it("'Apagar e recomeçar' (teste): o evento sai com o código de antes; depois apaga, troca o código e recarrega", async () => {
    await botao("Apagar e recomeçar")();
    expect(estado.resetIdentity).toEqual([[{ aparelho: true }]]);
    expect(estado.ordem).toEqual(["track:workspace_reset", "wipe", "resetIdentity", "assign:/testar"]);
  });
});

/** Texto visível da Conta: sem tags, espaços normalizados. */
const textoDaConta = () =>
  renderToStaticMarkup(createElement(ContaPage))
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const MEDICAO = "Para melhorar o app, registramos quais telas e recursos são usados e os erros que acontecem, com um código aleatório deste navegador. Nomes, medidas e o que você digita não são enviados.";

describe("C4 (revisão das caronas): a Conta fala da medição como a política, sem 'anônima'", () => {
  it("'Ambiente de teste' (o painel do 'Apagar tudo e recomeçar'): código aleatório deste navegador", () => {
    const t = textoDaConta();
    expect(t).toContain("Ambiente de teste");
    expect(t).toContain(MEDICAO);
    expect(t).not.toMatch(/anônim/i);
  });

  it("'Versão beta' (modo local sem teste): o mesmo texto", () => {
    estado.isTester = false;
    const t = textoDaConta();
    expect(t).toContain("Versão beta");
    expect(t).toContain(MEDICAO);
    expect(t).not.toMatch(/anônim/i);
  });
});
