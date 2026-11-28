import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import type { ExerciseLog, Profile, Program, Session, SetLog } from "@/lib/domain/types";

/**
 * M-B, trilha B3, RM-06: na primeira chegada ao Hoje (?ficha=1 depois do /abrir, ?nova=1 depois de montar a ficha), o
 * aviso vem DEPOIS do cartão principal, para o "Começar treino" ficar acima do menu em 320×568, 360×612 e 375×548.
 * ?dieta e ?personal continuam antes. A página é renderizada de verdade no servidor; só a carga dos dados e o que
 * depende do navegador são trocados (mesmo arranjo de hoje-tela.r3.test.ts).
 */

const estado = vi.hoisted(() => ({ data: null as unknown, user: null as unknown, params: new URLSearchParams() }));

vi.mock("next/navigation", () => ({ useSearchParams: () => estado.params }));
vi.mock("@/lib/app-context", () => ({ useApp: () => ({ user: estado.user, repo: { mode: "local" }, mode: "local", returnTo: null }) }));
vi.mock("@/lib/hooks", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/hooks")>()),
  useLoad: () => ({ data: estado.data, loading: false, error: null, reload: () => undefined, setData: () => undefined }),
}));
vi.mock("@/components/send-to-coach", () => ({
  usePendingWorkouts: () => ({ toSend: [], prepared: [], declareSent: () => true, dismiss: () => true }),
  SendToCoach: () => null,
}));
vi.mock("@/components/pwa", () => ({ InstallCard: () => null }));
vi.mock("@/components/backup-reminder", () => ({ BackupReminder: () => null }));
vi.mock("@/components/colar-link", () => ({ ColarLink: () => null }));
vi.mock("@/lib/ai/client", () => ({ useAI: () => ({ enabled: false }) }));
vi.mock("@/lib/analytics", () => ({ track: () => undefined, reportError: () => undefined }));

const { default: HojePage } = await import("@/app/(painel)/hoje/page");

const local = (day: number, hour = 10) => new Date(2026, 10, day, hour).toISOString();
const NOW = new Date(2026, 10, 27, 10);
const feita = (loadKg: number, reps: number): SetLog => ({ loadKg, reps, done: true });
const log = (exerciseId: string, sets: SetLog[]): ExerciseLog => ({ uid: exerciseId, exerciseId, name: exerciseId, sets });
const sessao = (id: string, startedAt: string, extra: Partial<Session> = {}): Session => ({
  id,
  userId: "a1",
  programId: "p1",
  dayKey: "A",
  startedAt,
  finishedAt: startedAt,
  exercises: [log("supino_reto_barra", [feita(40, 10)])],
  volumeKg: 0,
  prs: [],
  ...extra,
});
const program = {
  id: "p1",
  ownerId: "a1",
  createdBy: "c1",
  name: "Ficha de teste",
  system: "abc",
  goal: "hipertrofia",
  level: "iniciante",
  daysPerWeek: 3,
  days: ["A", "B", "C"].map((key) => ({
    key,
    title: `Dia ${key}`,
    focus: [],
    exercises: [{ uid: `${key}1`, exerciseId: "supino_reto_barra", sets: 4, repsMin: 8, repsMax: 12, restSec: 90 }],
  })),
  active: true,
  source: "personal",
  createdAt: local(1),
  updatedAt: local(1),
} as unknown as Program;
const aluno = {
  id: "a1",
  role: "athlete",
  name: "Aluna Fictícia",
  createdAt: local(1),
  onboarded: true,
  remoteCoach: { id: "c1", name: "Personal Fictício", studentRef: "s1" },
} as unknown as Profile;

function tela(busca: string, sessions: Session[], prog: Program | null = program): string {
  estado.params = new URLSearchParams(busca);
  estado.data = { program: prog, sessions, coach: { id: "c1", name: "Personal Fictício" }, coachProfile: null, diet: null };
  return renderToStaticMarkup(createElement(HojePage));
}
const pos = (h: string, trecho: string) => {
  const i = h.indexOf(trecho);
  expect(i, `"${trecho}" na página`).toBeGreaterThanOrEqual(0);
  return i;
};

beforeAll(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(NOW);
});
afterAll(() => vi.useRealTimers());
beforeEach(() => {
  estado.user = aluno;
});

describe("RM-06: o aviso de ?ficha e ?nova vem depois do cartão principal", () => {
  const ontem = sessao("ontem", local(26), { dayKey: "A" });

  it("?ficha=1: cartão 'Próximo treino' (com 'Começar treino') antes do 'Ficha salva neste celular'", () => {
    const h = tela("ficha=1", [ontem]);
    const cartao = pos(h, 'aria-labelledby="proximo"');
    const botao = pos(h, "Começar treino B");
    const aviso = pos(h, "Ficha salva neste celular.");
    expect(cartao).toBeLessThan(botao);
    expect(botao).toBeLessThan(aviso);
    // Logo depois do cartão: nada de outro card entre os dois (o fim da <section> do cartão vem antes do aviso).
    expect(h.indexOf("</section>", cartao)).toBeLessThan(aviso);
    expect(h.slice(h.indexOf("</section>", cartao), aviso)).not.toContain("<section");
  });

  it("?nova=1: o mesmo, com 'Sua ficha está pronta'", () => {
    const h = tela("nova=1", [ontem]);
    expect(pos(h, "Começar treino B")).toBeLessThan(pos(h, "Sua ficha está pronta."));
    expect(pos(h, 'aria-labelledby="proximo"')).toBeLessThan(pos(h, "Sua ficha está pronta."));
  });

  it("?ficha=1 com o treino de hoje registrado: o card de 'registrado hoje' antes do aviso", () => {
    const h = tela("ficha=1", [sessao("hoje", local(27, 7), { dayKey: "B", plannedSets: 12 }), ontem]);
    expect(pos(h, 'data-hoje="registrado"')).toBeLessThan(pos(h, "Ficha salva neste celular."));
  });

  it("os dois juntos (?nova=1&ficha=1): ambos depois do cartão, ?nova antes de ?ficha", () => {
    const h = tela("nova=1&ficha=1", [ontem]);
    const botao = pos(h, "Começar treino B");
    expect(botao).toBeLessThan(pos(h, "Sua ficha está pronta."));
    expect(pos(h, "Sua ficha está pronta.")).toBeLessThan(pos(h, "Ficha salva neste celular."));
  });

  it("teste negativo: ?dieta e ?personal continuam antes do cartão (não empurram o botão para baixo do menu)", () => {
    const h = tela("dieta=1&personal=Personal%20Fict%C3%ADcio", [ontem]);
    const cartao = pos(h, 'aria-labelledby="proximo"');
    expect(pos(h, "Dieta salva neste celular.")).toBeLessThan(cartao);
    expect(pos(h, "Você agora é aluno de")).toBeLessThan(cartao);
  });

  it("sem parâmetro: nenhum dos avisos", () => {
    const h = tela("", [ontem]);
    expect(h).not.toContain("Ficha salva neste celular.");
    expect(h).not.toContain("Sua ficha está pronta.");
  });
});
