import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { sessaoParaSalvar } from "@/lib/domain/session-flow";
import type { Program, Session } from "@/lib/domain/types";
import { buildDraft, draftKey, parseDraft, RASCUNHO_NAO_COUBE, saveDraft, swapInDraft, textoSairDoTreino, type WorkoutDraft } from "./workout-draft";

/** Rodada 4, trilha S: R4-03 (1) rascunho que não coube e R4-10 (troca registrada). Dados fictícios. */
const session: Session = {
  id: "s1",
  userId: "u",
  programId: "p1",
  dayKey: "A",
  startedAt: "2026-12-01T10:00:00Z",
  exercises: [{ uid: "a", exerciseId: "supino_reto_barra", name: "Supino reto com barra", sets: [{ loadKg: 40, reps: 10, done: true }] }],
  volumeKg: 0,
  prs: [],
};

describe("R4-03 (1): saveDraft diz se gravou", () => {
  const store = new Map<string, string>();
  beforeEach(() => {
    store.clear();
    (globalThis as { localStorage?: Pick<Storage, "getItem" | "setItem" | "removeItem"> }).localStorage = {
      getItem: (k) => store.get(k) ?? null,
      setItem: (k, v) => void store.set(k, v),
      removeItem: (k) => void store.delete(k),
    };
  });
  afterEach(() => {
    delete (globalThis as { localStorage?: unknown }).localStorage;
  });

  it("gravou: true, e o rascunho está no aparelho", () => {
    expect(saveDraft("u", { session, suggestions: {}, restSec: {} }, null)).toBe(true);
    expect(parseDraft(store.get(draftKey("u")))?.session.id).toBe("s1");
  });

  it("setItem lançando (cota cheia, modo privado): false e nunca lança", () => {
    (globalThis as { localStorage?: unknown }).localStorage = {
      setItem: () => {
        throw new DOMException("cheio", "QuotaExceededError");
      },
    };
    expect(saveDraft("u", { session, suggestions: {}, restSec: {} }, null)).toBe(false);
    delete (globalThis as { localStorage?: unknown }).localStorage;
    expect(saveDraft("u", { session, suggestions: {}, restSec: {} }, null)).toBe(false);
  });

  it("textos: com a gravação, os de sempre; sem, nada de 'salvo' e nada de 'Finalize para salvar'", () => {
    expect(textoSairDoTreino(true)).toBe("Seu progresso fica salvo neste aparelho: ele aparece em Hoje para você continuar depois. Ou descarte este treino.");
    expect(textoSairDoTreino(false)).toBe("Se sair agora, as séries deste treino se perdem.");
    expect(RASCUNHO_NAO_COUBE).toBe("Este treino não coube no espaço do app neste aparelho e está só nesta tela: se o app fechar, ele se perde.");
    for (const t of [textoSairDoTreino(false), RASCUNHO_NAO_COUBE]) {
      expect(t).not.toMatch(/salv/i);
      expect(t).not.toMatch(/finalize/i);
    }
  });
});

describe("R4-10: a troca fica registrada (trocadoDe)", () => {
  const program: Program = {
    id: "p1",
    ownerId: "u",
    createdBy: "c1",
    name: "Ficha fictícia",
    system: "ab",
    goal: "hipertrofia",
    level: "iniciante",
    daysPerWeek: 3,
    active: true,
    source: "personal",
    createdAt: "2026-11-01T00:00:00Z",
    updatedAt: "2026-11-01T00:00:00Z",
    days: [
      {
        key: "A",
        title: "Pernas",
        focus: [],
        exercises: [{ uid: "e1", exerciseId: "agachamento_livre", name: "Agachamento livre", sets: 3, repsMin: 8, repsMax: 12, restSec: 90, technique: "normal" }],
      },
    ],
  };
  const leg = { id: "leg_press", name: "Leg press 45°", compound: true };
  const hack = { id: "hack", name: "Agachamento hack", compound: true };
  const agach = { id: "agachamento_livre", name: "Agachamento livre", compound: true };

  const base = (): { d: WorkoutDraft; uid: string } => {
    const d = buildDraft("u", program, "A", []);
    return { d, uid: d.session.exercises[0]!.uid };
  };

  it("trocar: o exercício da ficha fica em trocadoDe", () => {
    const { d, uid } = base();
    const out = swapInDraft(d, uid, leg, []);
    expect(out.session.exercises[0]).toMatchObject({ exerciseId: "leg_press", name: "Leg press 45°", trocadoDe: { exerciseId: "agachamento_livre", name: "Agachamento livre" } });
  });

  it("trocar de novo: continua o original da ficha (nunca o substituto do meio)", () => {
    const { d, uid } = base();
    const out = swapInDraft(swapInDraft(d, uid, leg, []), uid, hack, []);
    expect(out.session.exercises[0]!.trocadoDe).toEqual({ exerciseId: "agachamento_livre", name: "Agachamento livre" });
  });

  it("voltar ao original apaga a marca (o registro fica como quem nunca trocou)", () => {
    const { d, uid } = base();
    const out = swapInDraft(swapInDraft(swapInDraft(d, uid, leg, []), uid, hack, []), uid, agach, []);
    expect(out.session.exercises[0]).not.toHaveProperty("trocadoDe");
    expect(out.session.exercises[0]!.exerciseId).toBe("agachamento_livre");
  });

  it("registrar: false (treino livre, exercício adicionado na hora): troca sem marca", () => {
    const { d, uid } = base();
    expect(swapInDraft(d, uid, leg, [], { registrar: false }).session.exercises[0]).not.toHaveProperty("trocadoDe");
  });

  it("trocar e salvar: o campo chega ao treino salvo (sessaoParaSalvar não descarta)", () => {
    const { d, uid } = base();
    const out = swapInDraft(d, uid, leg, []);
    const ex = out.session.exercises[0]!;
    const feito = { ...out.session, exercises: [{ ...ex, sets: [{ loadKg: 100, reps: 10, done: true }] }] };
    const s = sessaoParaSalvar(feito, { agora: new Date("2026-12-01T11:00:00Z") });
    expect(s?.exercises[0]?.trocadoDe).toEqual({ exerciseId: "agachamento_livre", name: "Agachamento livre" });
  });

  it("o rascunho com a troca sobrevive a recarregar (parseDraft guarda a sessão como está)", () => {
    const { d, uid } = base();
    const out = swapInDraft(d, uid, leg, []);
    expect(parseDraft(JSON.stringify(out))?.session.exercises[0]?.trocadoDe).toEqual({ exerciseId: "agachamento_livre", name: "Agachamento livre" });
  });
});
