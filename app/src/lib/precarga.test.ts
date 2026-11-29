import { describe, expect, it, vi } from "vitest";
import type { AmbienteDaPrecarga, Papel } from "./precarga";

/**
 * M-B (RM-12): pré-carga dos módulos sob demanda. Nenhum teste baixa nada: os módulos que os carregadores pedem são
 * trocados por marcas (vi.mock), e o ocioso roda na hora.
 */

vi.mock("@/lib/transfer-client", () => ({ marca: "transfer-client" }));
vi.mock("@/lib/domain/restauracao", () => ({ marca: "restauracao" }));
vi.mock("@/lib/domain/transfer", () => ({ marca: "transfer" }));
vi.mock("@/lib/domain/anamnese-ficha", () => ({ marca: "anamnese-ficha" }));
vi.mock("@/lib/questionario-receber", () => ({ marca: "questionario-receber" }));
vi.mock("@/components/anamnese/conferir-diferencas", () => ({ marca: "conferir-diferencas" }));
vi.mock("@/components/anamnese/resumo-aluno", () => ({ marca: "resumo-aluno" }));

async function carregar() {
  vi.resetModules();
  return import("./precarga");
}

/** Ambiente de teste: online, sem informação de conexão, ocioso imediato (contado), carregadores espiões. */
function ambiente(over: Partial<AmbienteDaPrecarga> = {}) {
  const pedidos: Papel[] = [];
  const carregados: string[] = [];
  const a = {
    online: true,
    conexao: null,
    ociosos: 0,
    pedidos,
    carregados,
    quandoOcioso(fn: () => void) {
      a.ociosos++;
      fn();
    },
    modulos: (papel: Papel) => {
      pedidos.push(papel);
      return [async () => void carregados.push(`um:${papel}`), async () => void carregados.push(`dois:${papel}`)];
    },
    ...over,
  };
  return a;
}

const esperar = () => new Promise((r) => setTimeout(r, 0));

describe("o que cada papel pré-carrega", () => {
  it("todo papel (visitante incluído): a restauração e a validação do colar; personal: também os módulos do junto", async () => {
    const p = await carregar();
    expect(p.modulosDoPapel(null)).toEqual([p.carregarRestauracao, p.carregarValidacaoDoColado]);
    expect(p.modulosDoPapel("aluno")).toEqual([p.carregarRestauracao, p.carregarValidacaoDoColado]);
    expect(p.modulosDoPapel("personal")).toEqual([p.carregarRestauracao, p.carregarValidacaoDoColado, p.carregarJunto, p.carregarResumoDoJunto]);
  });

  it("os carregadores pedem os módulos certos (os mesmos que backup-restore e questionario-form usam)", async () => {
    const p = await carregar();
    const r = await p.carregarRestauracao();
    expect([(r.cliente as unknown as { marca: string }).marca, (r.restauracao as unknown as { marca: string }).marca]).toEqual(["transfer-client", "restauracao"]);
    const j = await p.carregarJunto();
    expect([j.ficha, j.receber, j.conferir].map((m) => (m as unknown as { marca: string }).marca)).toEqual(["anamnese-ficha", "questionario-receber", "conferir-diferencas"]);
    expect(((await p.carregarResumoDoJunto()) as unknown as { marca: string }).marca).toBe("resumo-aluno");
    expect(((await p.carregarValidacaoDoColado()) as unknown as { marca: string }).marca).toBe("transfer");
  });
});

describe("precarregar", () => {
  it("pede os módulos do papel, no ocioso", async () => {
    const p = await carregar();
    let agendado: (() => void) | null = null;
    const a = ambiente({ quandoOcioso: (fn) => void (agendado = fn) });
    p.precarregar("personal", a);
    await esperar();
    expect(a.carregados).toEqual([]);
    (agendado as unknown as () => void)();
    await esperar();
    expect(a.pedidos).toEqual(["personal"]);
    expect(a.carregados).toEqual(["um:personal", "dois:personal"]);
  });

  it("uma vez por carregamento: as chamadas seguintes não agendam nada", async () => {
    const p = await carregar();
    const a = ambiente();
    p.precarregar("personal", a);
    p.precarregar("personal", a);
    p.precarregar("aluno", a);
    expect(a.ociosos).toBe(1);
    expect(a.pedidos).toEqual(["personal"]);
  });

  it("revisão da M-B: quem chegou sem perfil e virou personal no mesmo carregamento recebe os módulos do junto, uma vez", async () => {
    const p = await carregar();
    const restaurar = vi.fn(async () => undefined);
    const junto = vi.fn(async () => undefined);
    const resumo = vi.fn(async () => undefined);
    const a = ambiente({ modulos: (papel: Papel) => (papel === "personal" ? [restaurar, junto, resumo] : [restaurar]) });
    expect(p.precargaCompleta()).toBe(false);
    p.precarregar(null, a);
    p.precarregar("aluno", a);
    expect(a.ociosos).toBe(1);
    p.precarregar("personal", a);
    p.precarregar("personal", a);
    p.precarregar(null, a);
    await esperar();
    expect(a.ociosos).toBe(2);
    expect(p.precargaCompleta()).toBe(true);
    // A restauração não é pedida de novo; o junto e o resumo, uma vez.
    expect([restaurar.mock.calls.length, junto.mock.calls.length, resumo.mock.calls.length]).toEqual([1, 1, 1]);
  });

  it("nunca com economia de dados, em 2g/slow-2g ou sem rede (e uma chamada depois, com rede boa, ainda pode)", async () => {
    const p = await carregar();
    for (const a of [ambiente({ conexao: { saveData: true } }), ambiente({ conexao: { effectiveType: "2g" } }), ambiente({ conexao: { effectiveType: "SLOW-2G" } }), ambiente({ online: false })]) {
      p.precarregar("personal", a);
      expect(a.ociosos).toBe(0);
    }
    expect(p.bloqueioDaPrecarga({ online: true, conexao: { effectiveType: "3g" } })).toBeNull();
    expect(p.bloqueioDaPrecarga({ online: true, conexao: { effectiveType: "4g", saveData: false } })).toBeNull();
    const a = ambiente({ conexao: { effectiveType: "3g" } });
    p.precarregar("aluno", a);
    expect(a.ociosos).toBe(1);
  });

  it("nunca lança: ocioso que falha, carregador que rejeita ou lança, ambiente ilegível", async () => {
    let p = await carregar();
    expect(() =>
      p.precarregar("personal", {
        ...ambiente(),
        quandoOcioso: () => {
          throw new Error("sem ocioso");
        },
      }),
    ).not.toThrow();

    p = await carregar();
    const rejeita = ambiente({ modulos: () => [() => Promise.reject(new Error("sem rede")), () => Promise.reject(new Error("404"))] });
    expect(() => p.precarregar("personal", rejeita)).not.toThrow();
    await esperar();

    p = await carregar();
    const lanca = ambiente({
      modulos: () => {
        throw new Error("quebrou");
      },
    });
    expect(() => p.precarregar("personal", lanca)).not.toThrow();

    p = await carregar();
    const ilegivel = new Proxy({} as AmbienteDaPrecarga, {
      get: () => {
        throw new Error("navigator ilegível");
      },
    });
    expect(() => p.precarregar("aluno", ilegivel)).not.toThrow();
  });
});

describe("papelDosPerfis", () => {
  it("sessão de personal → personal; outro perfil → aluno; nenhum (ou ilegível) → null", async () => {
    const { papelDosPerfis } = await carregar();
    expect(papelDosPerfis({ temPerfil: true, temPerfilPersonal: true })).toBe("personal");
    expect(papelDosPerfis({ temPerfil: true, temPerfilPersonal: false })).toBe("aluno");
    expect(papelDosPerfis({ temPerfil: false, temPerfilPersonal: false })).toBeNull();
    expect(papelDosPerfis(null)).toBeNull();
  });
});
