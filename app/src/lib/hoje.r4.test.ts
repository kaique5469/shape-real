import { createElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import type { ExerciseLog, Profile, Program, Session, SetLog } from "@/lib/domain/types";

/**
 * Rodada 4, trilha M, no Hoje do aluno: decisão 1 (recado do personal no cartão dele), R4-06 (d) (treinos_send_confirmed
 * em "Já enviei" e "Dispensar") e R4-13 (o convite de retomar com caminho; "Semanas seguidas" só com 2 ou mais). A página
 * é renderizada de verdade no servidor (mesmo arranjo de hoje-tela.r3.test.ts); os botões guardam o `onClick` para o
 * teste tocar (no servidor o `setState` depois da renderização não faz nada).
 */

type Pendencia = { toSend: Session[]; prepared: { session: Session; via: "copy" | "whatsapp"; at: string }[] };
type Botao = { rotulo: string; aria?: string; onClick?: () => void };
const estado = vi.hoisted(() => ({
  data: null as unknown,
  pendencia: { toSend: [], prepared: [] } as unknown as Pendencia,
  user: null as unknown,
  returnTo: null as unknown,
  gravou: true,
  params: new URLSearchParams(),
  eventos: [] as [string, Record<string, unknown> | undefined][],
  botoes: [] as Botao[],
  gravados: [] as string[],
}));

vi.mock("next/navigation", () => ({ useSearchParams: () => estado.params }));
vi.mock("@/lib/app-context", () => ({ useApp: () => ({ user: estado.user, repo: { mode: "local" }, mode: "local", returnTo: estado.returnTo }) }));
vi.mock("@/lib/hooks", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/hooks")>()),
  useLoad: () => ({ data: estado.data, loading: false, error: null, reload: () => undefined, setData: () => undefined }),
}));
vi.mock("@/components/send-to-coach", async () => {
  const { createElement: h } = await import("react");
  return {
    usePendingWorkouts: () => ({
      ...estado.pendencia,
      declareSent: () => (estado.gravados.push("enviei"), estado.gravou),
      dismiss: () => (estado.gravados.push("dispensar"), estado.gravou),
    }),
    SendToCoach: ({ sessions, label }: { sessions: Session[]; label?: string }) => (sessions.length ? h("button", { type: "button" }, label ?? `Enviar ${sessions.length}`) : null),
  };
});
vi.mock("@/components/ui", async (importOriginal) => {
  const ui = await importOriginal<typeof import("@/components/ui")>();
  const { createElement: h } = await import("react");
  const texto = (n: ReactNode): string => (typeof n === "string" || typeof n === "number" ? String(n) : Array.isArray(n) ? n.map(texto).join("") : "");
  return {
    ...ui,
    Button: (p: Parameters<typeof ui.Button>[0]) => {
      estado.botoes.push({ rotulo: texto(p.children).trim(), aria: p["aria-label"], onClick: p.onClick as (() => void) | undefined });
      return h(ui.Button, p);
    },
  };
});
vi.mock("@/components/pwa", () => ({ InstallCard: () => null }));
vi.mock("@/components/backup-reminder", () => ({ BackupReminder: () => null }));
vi.mock("@/components/colar-link", () => ({ ColarLink: () => null }));
vi.mock("@/lib/ai/client", () => ({ useAI: () => ({ enabled: false }) }));
vi.mock("@/lib/analytics", () => ({
  track: (e: string, p?: Record<string, unknown>) => void estado.eventos.push([e, p]),
  reportError: () => undefined,
}));

const { default: HojePage } = await import("@/app/(painel)/hoje/page");
const { TEXTO_RETOMAR } = await import("@/lib/hooks");
const { RECADO_MAX } = await import("@/lib/domain/recado");

const local = (day: number, hour = 10, month = 10) => new Date(2026, month, day, hour).toISOString();
/** Sexta-feira, 27/11/2026, 10h no fuso do aparelho. */
const NOW = new Date(2026, 10, 27, 10);
const feita = (loadKg: number, reps: number): SetLog => ({ loadKg, reps, done: true });
const log = (exerciseId: string, sets: SetLog[]): ExerciseLog => ({ uid: exerciseId, exerciseId, name: exerciseId, sets });
function sessao(id: string, startedAt: string, extra: Partial<Session> = {}): Session {
  return { id, userId: "a1", programId: "p1", dayKey: "A", startedAt, finishedAt: startedAt, exercises: [log("supino_reto_barra", [feita(40, 10)])], volumeKg: 0, prs: [], ...extra };
}
const program = {
  id: "p1",
  ownerId: "a1",
  createdBy: "c1",
  name: "ABC",
  system: "abc",
  goal: "hipertrofia",
  level: "iniciante",
  daysPerWeek: 3,
  days: ["A", "B", "C"].map((key) => ({ key, title: `Dia ${key}`, focus: [], exercises: [{ uid: `${key}1`, exerciseId: "supino_reto_barra", sets: 4, repsMin: 8, repsMax: 12, restSec: 90 }] })),
  active: true,
  source: "personal",
  createdAt: local(1),
  updatedAt: local(1),
} as unknown as Program;
const propria = { ...program, id: "minha", createdBy: "a1", source: "propria" } as unknown as Program;

const coach = { id: "c1", name: "Camila Duarte", studentRef: "s1" };
const alunoCom = (remoteCoach: Record<string, unknown> | null) =>
  ({ id: "a1", role: "athlete", name: "Rafael Souza", createdAt: local(1), onboarded: true, ...(remoteCoach ? { remoteCoach } : {}) }) as unknown as Profile;

function tela(sessions: Session[], opts: { program?: Program | null; comPersonal?: boolean; pendencia?: Pendencia } = {}): string {
  const comPersonal = opts.comPersonal ?? true;
  estado.data = { program: opts.program === undefined ? program : opts.program, sessions, coach: comPersonal ? { id: "c1", name: "Camila Duarte" } : null, coachProfile: null, diet: null };
  estado.pendencia = opts.pendencia ?? { toSend: [], prepared: [] };
  estado.botoes = [];
  return renderToStaticMarkup(createElement(HojePage));
}
const texto = (h: string) =>
  h
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
function secao(h: string, attr: string): string | null {
  const m = h.match(new RegExp(`<section[^>]*${attr}[^>]*>([\\s\\S]*?)</section>`));
  return m ? m[1]! : null;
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
  estado.user = alunoCom(coach);
  estado.returnTo = null;
  estado.gravou = true;
  estado.params = new URLSearchParams();
  estado.eventos = [];
  estado.gravados = [];
});

describe("decisão 1: recado do personal no Hoje", () => {
  const ontem = sessao("ontem", local(26), { dayKey: "A" });
  const recado280 = "Oi! Nesta semana capriche no aquecimento e anote como se sentiu no fim de cada treino. ".repeat(4).slice(0, RECADO_MAX);

  it("'Recado de Camila (25/11): …' no cartão do personal, com ph-no-capture, depois do 'Começar treino'", () => {
    estado.user = alunoCom({ ...coach, recado: { at: local(25, 18), texto: "Capriche no aquecimento." } });
    const h = tela([ontem]);
    const cartao = secao(h, 'aria-label="Seu personal"')!;
    expect(cartao).toMatch(/<p data-recado="true" class="ph-no-capture [^"]*">Recado de Camila \(25\/11\): Capriche no aquecimento\.<\/p>/);
    expect(pos(h, "Começar treino B")).toBeLessThan(pos(h, "data-recado"));
    expect(texto(h)).not.toMatch(/revisad|conferid|aprovad/i);
  });

  it("recado de 280 caracteres: inteiro, numa linha que quebra palavra longa (sem empurrar a página a 360 px)", () => {
    expect(recado280).toHaveLength(RECADO_MAX);
    estado.user = alunoCom({ ...coach, recado: { at: local(25, 18), texto: recado280 } });
    const h = tela([ontem]);
    const p = h.match(/<p data-recado="true"[^>]*>([\s\S]*?)<\/p>/)!;
    expect(texto(p[1]!)).toBe(`Recado de Camila (25/11): ${recado280.trim()}`);
    expect(p[0]).toContain("[overflow-wrap:anywhere]");
    expect(p[0]).toContain("min-w-0");
  });

  it("sem recado (ou recado vazio, ou longo demais): nenhuma linha", () => {
    for (const recado of [undefined, { at: local(25), texto: "   " }, { at: local(25), texto: "x".repeat(RECADO_MAX + 1) }]) {
      estado.user = alunoCom({ ...coach, ...(recado ? { recado } : {}) });
      expect(tela([ontem])).not.toContain("data-recado");
    }
  });

  it("nome provisório 'Personal': 'Recado do seu personal (25/11): …'; data ilegível sai sem o (dd/mm)", () => {
    estado.user = alunoCom({ id: "c1", name: "Personal", studentRef: "s1", recado: { at: local(25), texto: "Bom treino." } });
    estado.data = null;
    const h = tela([ontem], { comPersonal: false });
    expect(texto(h)).toContain("Recado do seu personal (25/11): Bom treino.");
    estado.user = alunoCom({ ...coach, recado: { at: "ontem", texto: "Bom treino." } });
    expect(texto(tela([ontem]))).toContain("Recado de Camila: Bom treino.");
  });

  it("o recado nunca vai para a medição: nenhum evento na renderização leva o texto", () => {
    estado.user = alunoCom({ ...coach, recado: { at: local(25), texto: "Texto secreto do recado" } });
    tela([ontem]);
    expect(JSON.stringify(estado.eventos)).not.toContain("secreto");
  });
});

describe("R4-06 (d): treinos_send_confirmed na linha dos copiados", () => {
  const s1 = sessao("s1", local(25), { dayKey: "A" });
  const s2 = sessao("s2", local(26), { dayKey: "B" });
  const copiados: Pendencia = { toSend: [], prepared: [{ session: s1, via: "copy", at: local(25, 20) }, { session: s2, via: "copy", at: local(26, 20) }] };
  const tocar = (qual: "Já enviei" | "Dispensar o lembrete") => {
    const b = estado.botoes.find((x) => x.rotulo === qual || x.aria === qual);
    expect(b, qual).toBeDefined();
    b!.onClick!();
  };

  it("'Já enviei' grava e manda { resposta: ja_enviei, where: hoje, n: 2 }", () => {
    tela([s2, s1], { pendencia: copiados });
    tocar("Já enviei");
    expect(estado.gravados).toEqual(["enviei"]);
    expect(estado.eventos).toEqual([["treinos_send_confirmed", { resposta: "ja_enviei", where: "hoje", n: 2 }]]);
  });

  it("'Dispensar' manda 'dispensar' (nunca vira ja_enviei)", () => {
    tela([s2, s1], { pendencia: copiados });
    tocar("Dispensar o lembrete");
    expect(estado.gravados).toEqual(["dispensar"]);
    expect(estado.eventos).toEqual([["treinos_send_confirmed", { resposta: "dispensar", where: "hoje", n: 2 }]]);
  });

  it("gravação falhou: nenhum evento", () => {
    estado.gravou = false;
    tela([s2, s1], { pendencia: copiados });
    tocar("Já enviei");
    tocar("Dispensar o lembrete");
    expect(estado.gravados).toEqual(["enviei", "dispensar"]);
    expect(estado.eventos).toEqual([]);
  });

  it("'Ver como aluno': grava, mas nenhum evento", () => {
    estado.returnTo = { id: "c1", name: "Camila Duarte" };
    tela([s2, s1], { pendencia: copiados });
    tocar("Já enviei");
    expect(estado.gravados).toEqual(["enviei"]);
    expect(estado.eventos).toEqual([]);
  });
});

describe("R4-13: convite de retomar com caminho", () => {
  /** 8 dias sem registro (19/11 → 27/11). */
  const velho = sessao("velho", local(19), { dayKey: "A" });
  const convite = (h: string) => h.match(/<(a)\b[^>]*data-convite="(\w+)"[^>]*>([\s\S]*?)<\/a>/);

  it("8 dias, com personal e telefone: 'Falar com Camila' (WhatsApp), em alvo de 44 px", () => {
    estado.user = alunoCom({ ...coach, phone: "(11) 91234-5678" });
    const h = tela([velho]);
    expect(texto(h)).toContain(TEXTO_RETOMAR);
    const m = convite(h)!;
    expect(m[2]).toBe("whatsapp");
    expect(texto(m[3]!)).toBe("Falar com Camila");
    expect(m[0]).toMatch(/href="https:\/\/wa\.me\/5511912345678\?text=/);
    expect(m[0]).toContain('target="_blank"');
    expect(m[0]).toContain("min-h-11");
    // Sem evento novo: renderizar não mede nada e o link não tem onClick de medição.
    expect(estado.eventos).toEqual([]);
  });

  it("8 dias, com personal sem telefone: só o texto", () => {
    const h = tela([velho]);
    expect(texto(h)).toContain(TEXTO_RETOMAR);
    expect(convite(h)).toBeNull();
  });

  it("8 dias, sozinho (ficha própria): 'Ajustar a ficha' para a ficha ativa", () => {
    estado.user = alunoCom(null);
    const h = tela([sessao("velho", local(19), { dayKey: "A", programId: "minha" })], { program: propria, comPersonal: false });
    const m = convite(h)!;
    expect(m[2]).toBe("ficha");
    expect(texto(m[3]!)).toBe("Ajustar a ficha");
    expect(m[0]).toContain('href="/treinos/ver?id=minha"');
    expect(m[0]).toContain("min-h-11");
  });

  it("sozinho sem ficha ativa: o convite (no card da semana) sem link", () => {
    estado.user = alunoCom(null);
    const h = tela([sessao("velho", local(19), { dayKey: undefined, programId: null })], { program: null, comPersonal: false });
    expect(texto(secao(h, 'aria-label="Sua semana"')!)).toContain(TEXTO_RETOMAR);
    expect(convite(h)).toBeNull();
  });

  it("'Ver como aluno': o convite sem link (é o aparelho do personal)", () => {
    estado.user = alunoCom({ ...coach, phone: "(11) 91234-5678" });
    estado.returnTo = { id: "c1", name: "Camila Duarte" };
    expect(convite(tela([velho]))).toBeNull();
  });

  it("6 dias e 14 dias: iguais a antes (sem convite, sem link)", () => {
    estado.user = alunoCom({ ...coach, phone: "(11) 91234-5678" });
    const seis = tela([sessao("recente", local(21), { dayKey: "A" })]);
    expect(texto(seis)).not.toContain(TEXTO_RETOMAR);
    expect(convite(seis)).toBeNull();
    const quatorze = tela([sessao("velho", local(13), { dayKey: "A" })]);
    expect(texto(quatorze)).toContain("Faz 14 dias desde o último treino. Hoje as cargas sugeridas vêm mais leves.");
    expect(convite(quatorze)).toBeNull();
  });
});

describe("R4-13: 'Semanas seguidas' só com 2 ou mais", () => {
  const semana = (h: string) => h.match(/<dl class="([^"]*)">([\s\S]*?)<\/dl>/)!;

  it("sem treino há 3 semanas (sequência 0): sem 'Semanas seguidas', grade de 2 colunas", () => {
    const h = tela([sessao("velho", local(5), { dayKey: "A" })]);
    const [, classe, corpo] = semana(h);
    expect(texto(corpo!)).not.toContain("Semanas seguidas");
    expect(classe).toContain("grid-cols-2");
    expect(classe).not.toContain("grid-cols-3");
    expect(texto(corpo!)).toContain("Treinos em 30 dias");
  });

  it("sequência 1 (só esta semana): sem 'Semanas seguidas'", () => {
    const h = tela([sessao("ontem", local(26), { dayKey: "A" })]);
    expect(texto(semana(h)[2]!)).not.toContain("Semanas seguidas");
  });

  it("sequência 2 (esta semana e a anterior): 'Semanas seguidas 2', grade de 3 colunas", () => {
    const h = tela([sessao("ontem", local(26), { dayKey: "A" }), sessao("passada", local(19), { dayKey: "C" })]);
    const [, classe, corpo] = semana(h);
    expect(texto(corpo!)).toMatch(/Semanas seguidas 2/);
    expect(classe).toContain("grid-cols-3");
  });
});

describe("funções puras do Hoje (hooks.ts)", () => {
  it("acaoDoConvite: personal com telefone → WhatsApp; sem telefone → nada; sozinho → ficha; sem ficha ou 'Ver como aluno' → nada", async () => {
    const { acaoDoConvite, ROTULO_AJUSTAR_FICHA } = await import("@/lib/hooks");
    const zap = { href: "https://wa.me/5511912345678?text=Oi%2C%20Camila!", cta: "Falar com Camila" };
    expect(acaoDoConvite(zap, "p1")).toEqual({ tipo: "whatsapp", href: zap.href, rotulo: "Falar com Camila" });
    expect(acaoDoConvite({ href: null, cta: "Falar com Camila" }, "p1")).toBeNull();
    expect(acaoDoConvite(null, "p 1")).toEqual({ tipo: "ficha", href: "/treinos/ver?id=p%201", rotulo: ROTULO_AJUSTAR_FICHA });
    expect(acaoDoConvite(null, null)).toBeNull();
    expect(acaoDoConvite(zap, "p1", true)).toBeNull();
    expect(acaoDoConvite(null, "p1", true)).toBeNull();
  });

  it("mostraSemanasSeguidas: só 2 ou mais", async () => {
    const { mostraSemanasSeguidas } = await import("@/lib/hooks");
    expect([0, 1, 2, 3, Number.NaN].map(mostraSemanasSeguidas)).toEqual([false, false, true, true, false]);
  });

  it("linhaDoRecado: com recado válido a linha; sem personal, sem recado, vazio ou acima de 280 → null", async () => {
    const { linhaDoRecado } = await import("@/lib/hooks");
    const at = new Date(2026, 10, 25, 18).toISOString();
    expect(linhaDoRecado({ ...coach, recado: { at, texto: "Bom treino." } }, "Camila Duarte")).toBe("Recado de Camila (25/11): Bom treino.");
    expect(linhaDoRecado({ ...coach, recado: { at, texto: "Bom treino." } }, null)).toBe("Recado do seu personal (25/11): Bom treino.");
    expect(linhaDoRecado(undefined, "Camila Duarte")).toBeNull();
    expect(linhaDoRecado(coach, "Camila Duarte")).toBeNull();
    expect(linhaDoRecado({ ...coach, recado: { at, texto: " " } }, "Camila Duarte")).toBeNull();
    expect(linhaDoRecado({ ...coach, recado: { at, texto: "x".repeat(RECADO_MAX + 1) } }, "Camila Duarte")).toBeNull();
    expect(linhaDoRecado({ ...coach, recado: { at, texto: 5 as unknown as string } }, "Camila Duarte")).toBeNull();
  });
});
