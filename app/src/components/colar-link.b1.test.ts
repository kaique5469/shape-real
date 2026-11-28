import { describe, expect, it, vi } from "vitest";
import { packData, pastedLinkHref } from "@/lib/share-link";
import { buildFichaPacket, buildTreinosPacket, LINK_VERSAO_NOVA_TEXTO } from "@/lib/domain/transfer";
import { buildPedido, PROBLEMA_TEXTO } from "@/lib/domain/questionario-link";
import type { Profile, Program } from "@/lib/domain/types";

/**
 * M-B (RM-11a): o "Colar aqui" (/entrar e Hoje) valida o link com `import()` no envio. Sem rede e sem a validação
 * guardada, ficha, treinos e questionário seguem para a tela de destino (que valida de novo e está no aquecimento);
 * nunca o aviso falso "não é do Shape Real" (o erro do E4a do auditor).
 */

vi.mock("@/lib/app-context", () => ({ useApp: () => ({ mode: "local" }) }));

const { BAD_LINK, destinoDoTextoColado } = await import("./colar-link");

const coach: Profile = { id: "c1", name: "Rafael Fictício", role: "coach", plan: "coach", onboarded: true, createdAt: "2026-01-01T00:00:00Z" };
const aluna: Profile = { id: "s1", name: "Marina Fictícia", role: "athlete", plan: "free", onboarded: true, createdAt: "2026-01-02T00:00:00Z" };
const program: Program = {
  id: "p1",
  ownerId: "s1",
  createdBy: "c1",
  name: "ABC",
  system: "abc",
  goal: "hipertrofia",
  level: "intermediario",
  daysPerWeek: 3,
  days: [{ key: "A", title: "Peito", focus: ["peito"], exercises: [{ uid: "u1", exerciseId: "supino_reto_barra", name: "Supino", sets: 3, repsMin: 8, repsMax: 10, restSec: 90, technique: "normal" }] }],
  active: true,
  source: "personal",
  createdAt: "2026-11-01T10:00:00Z",
  updatedAt: "2026-11-01T10:00:00Z",
};

const semRede = () => Promise.reject(new TypeError("Failed to fetch dynamically imported module"));
const offline = { ficha: semRede, questionario: semRede } as unknown as Parameters<typeof destinoDoTextoColado>[1];
/** A mensagem inteira do WhatsApp (o campo aceita). */
const mensagem = (packed: string, rota = "/abrir") => `Oi! Sua ficha: https://app.exemplo.test${rota}#d=${packed} Qualquer dúvida me chama.`;

describe("destinoDoTextoColado", () => {
  it("com a validação: ficha → /abrir, treinos → /receber, pedido → /questionario (como antes)", async () => {
    const ficha = await packData(buildFichaPacket({ coach, student: aluna, program, diet: null, customExercises: [], customFoods: [] }));
    expect(await destinoDoTextoColado(mensagem(ficha))).toEqual({ href: pastedLinkHref("ficha", ficha) });
    const treinos = await packData(buildTreinosPacket({ student: aluna, coachId: "c1", studentRef: "s1", sessions: [] }));
    expect(await destinoDoTextoColado(mensagem(treinos, "/receber"))).toEqual({ href: pastedLinkHref("treinos", treinos) });
    const pedido = await packData(buildPedido({ coach, student: aluna, modulos: [], agora: "2026-11-23T10:00:00-03:00", id: "pedido-1" }));
    expect(await destinoDoTextoColado(mensagem(pedido, "/questionario"))).toEqual({ href: pastedLinkHref("pedido_anamnese", pedido) });
  });

  it("sem rede e sem a validação guardada: ficha e treinos seguem para a tela de destino (nunca 'veio cortado')", async () => {
    const ficha = await packData(buildFichaPacket({ coach, student: aluna, program, diet: null, customExercises: [], customFoods: [] }));
    expect(await destinoDoTextoColado(mensagem(ficha), offline)).toEqual({ href: pastedLinkHref("ficha", ficha) });
    const treinos = await packData(buildTreinosPacket({ student: aluna, coachId: "c1", studentRef: "s1", sessions: [] }));
    expect(await destinoDoTextoColado(mensagem(treinos, "/receber"), offline)).toEqual({ href: pastedLinkHref("treinos", treinos) });
  });

  it("sem rede: pedido e respostas do questionário também seguem; tipo desconhecido ou sem tipo fica no aviso", async () => {
    const pedido = await packData(buildPedido({ coach, student: aluna, modulos: [], agora: "2026-11-23T10:00:00-03:00", id: "pedido-1" }));
    expect(await destinoDoTextoColado(mensagem(pedido, "/questionario"), offline)).toEqual({ href: pastedLinkHref("pedido_anamnese", pedido) });
    const respostas = await packData({ v: 1, kind: "anamnese", sentAt: "2026-11-23T10:00:00-03:00" });
    expect(await destinoDoTextoColado(mensagem(respostas, "/receber"), offline)).toEqual({ href: pastedLinkHref("anamnese", respostas) });
    expect(await destinoDoTextoColado(mensagem(await packData({ v: 1, kind: "outra_coisa" })), offline)).toEqual({ erro: BAD_LINK });
    expect(await destinoDoTextoColado(mensagem(await packData({ v: 1 })), offline)).toEqual({ erro: BAD_LINK });
  });

  it("texto que não é link, ou pacote corrompido: o aviso, sem baixar nada", async () => {
    const nada = { ficha: vi.fn(semRede), questionario: vi.fn(semRede) };
    expect(await destinoDoTextoColado("bom dia", nada as unknown as typeof offline)).toEqual({ erro: BAD_LINK });
    expect(await destinoDoTextoColado("https://app.exemplo.test/abrir#d=1.naoebase64!!", nada as unknown as typeof offline)).toEqual({ erro: BAD_LINK });
    expect(nada.ficha).not.toHaveBeenCalled();
    expect(nada.questionario).not.toHaveBeenCalled();
  });

  it("com a validação: ficha de versão mais nova pede para atualizar; ficha quebrada é 'veio cortado'; tipo novo pede para atualizar", async () => {
    const nova = await packData({ ...buildFichaPacket({ coach, student: aluna, program, diet: null, customExercises: [], customFoods: [] }), v: 2 });
    expect(await destinoDoTextoColado(mensagem(nova))).toEqual({ erro: LINK_VERSAO_NOVA_TEXTO });
    const quebrada = await packData({ v: 1, kind: "ficha", sentAt: "x" });
    expect(await destinoDoTextoColado(mensagem(quebrada))).toEqual({ erro: BAD_LINK });
    const tipoNovo = await packData({ v: 1, kind: "dieta_v9" });
    expect(await destinoDoTextoColado(mensagem(tipoNovo))).toEqual({ erro: PROBLEMA_TEXTO.tipo_desconhecido });
  });
});
