import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Profile } from "@/lib/domain/types";

/**
 * Rodada 4 (decisão 1), aparelho do personal: o recado fica no registro do aluno (`recadoParaAluno`), então "Remover
 * aluno" (deleteAccount) o apaga junto, e "Tirar recado" (gravar o registro sem a chave) não deixa nada para trás.
 * Dados fictícios.
 */
class MemStorage {
  m = new Map<string, string>();
  get length() {
    return this.m.size;
  }
  key(i: number) {
    return [...this.m.keys()][i] ?? null;
  }
  getItem(k: string) {
    return this.m.has(k) ? this.m.get(k)! : null;
  }
  setItem(k: string, v: string) {
    this.m.set(k, String(v));
  }
  removeItem(k: string) {
    this.m.delete(k);
  }
  clear() {
    this.m.clear();
  }
}
const storage = new MemStorage();
vi.stubGlobal("localStorage", storage);
vi.stubGlobal("window", globalThis);

const { LocalRepository } = await import("./local");
const repo = new LocalRepository();

const TEXTO = "Semana leve: segura a carga e capricha na técnica.";
const coach: Profile = { id: "c1", name: "Rafael Fictício", role: "coach", plan: "coach", onboarded: true, createdAt: "2026-11-01T00:00:00Z" };
const aluna: Profile = { id: "s1", name: "Marina Fictícia", role: "athlete", plan: "free", onboarded: true, createdAt: "2026-11-02T00:00:00Z", managedBy: "c1", recadoParaAluno: { at: "2026-12-03T12:00:00.000Z", texto: TEXTO } };
const tudo = () => [...storage.m.values()].join("\n");

beforeEach(async () => {
  storage.clear();
  await repo.saveProfile(coach);
  await repo.saveProfile(aluna);
  repo.linkDirect("c1", "s1", "2026-11-02T00:00:00Z");
});

describe("decisão 1: o recado no registro do aluno, no aparelho do personal", () => {
  it("fica guardado com o aluno (e vai com ele na cópia de segurança, que leva o registro inteiro)", async () => {
    expect((await repo.getProfile("s1"))?.recadoParaAluno).toEqual(aluna.recadoParaAluno);
  });

  it("remover o aluno apaga o recado junto", async () => {
    expect(tudo()).toContain(TEXTO);
    await repo.deleteAccount("s1");
    expect(await repo.getProfile("s1")).toBeNull();
    expect(tudo()).not.toContain(TEXTO);
  });

  it("tirar o recado (gravar o registro sem a chave) não deixa o texto no aparelho", async () => {
    const { recadoParaAluno: _r, ...sem } = (await repo.getProfile("s1"))!;
    void _r;
    await repo.saveProfile(sem);
    expect((await repo.getProfile("s1"))?.recadoParaAluno).toBeUndefined();
    expect(tudo()).not.toContain(TEXTO);
  });
});
