import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import type { FaixaDias, FaixaEspaco, StrictEventProps } from "./analytics";
import { ALLOWED_PROPS, filtrarProps } from "./analytics-props";

/**
 * Rodada 4, F0: o contrato dos eventos e chaves novos (a emissão é das trilhas P e M). `storage_band` só com a faixa;
 * `treinos_send_confirmed` com resposta, onde e quantos; `dias_pendente` e `dias_desde_treino` só como faixa de dias.
 */
const { EVENT_PROPS, EXTRA_PROPS } = await import("./analytics");

// O filtro avisa no console quando descarta uma chave (o aviso cita só o nome da chave); aqui o descarte é o esperado.
beforeAll(() => void vi.spyOn(console, "warn").mockImplementation(() => {}));
afterAll(() => vi.restoreAllMocks());

describe("rodada 4: eventos e chaves novos", () => {
  it("eventos fechados: storage_band {faixa} e treinos_send_confirmed {resposta, where, n}, iguais na allowlist", () => {
    expect(EVENT_PROPS.storage_band).toEqual(["faixa"]);
    expect(EVENT_PROPS.treinos_send_confirmed).toEqual(["resposta", "where", "n"]);
    expect([...ALLOWED_PROPS.storage_band]).toEqual(["faixa"]);
    expect([...ALLOWED_PROPS.treinos_send_confirmed].sort()).toEqual(["n", "resposta", "where"]);
  });

  it("chaves novas em eventos antigos: dias_pendente no treinos_link_sent e dias_desde_treino no treinos_link_received", () => {
    expect(EXTRA_PROPS.treinos_link_sent).toContain("dias_pendente");
    expect(EXTRA_PROPS.treinos_link_received).toContain("dias_desde_treino");
    expect(ALLOWED_PROPS.treinos_link_sent).toContain("dias_pendente");
    expect(ALLOWED_PROPS.treinos_link_received).toContain("dias_desde_treino");
    // Só nos eventos dos treinos: em nenhum outro evento.
    const outros = Object.entries(ALLOWED_PROPS).filter(([e]) => e !== "treinos_link_sent" && e !== "treinos_link_received");
    expect(outros.filter(([, ks]) => (ks as readonly string[]).some((k) => k.startsWith("dias_pendente") || k.startsWith("dias_desde_treino")))).toEqual([]);
  });

  it("o filtro tira o que não é do contrato (porcentagem, tamanho, data, texto)", () => {
    expect(filtrarProps("storage_band", { faixa: "70-90", pct: 74.2, bytes: 3_700_000, alunos: 12 })).toEqual({ faixa: "70-90" });
    expect(filtrarProps("treinos_send_confirmed", { resposta: "dispensar", where: "hoje", n: 2, recado: "x", data: "2026-12-01" })).toEqual({ resposta: "dispensar", where: "hoje", n: 2 });
    expect(filtrarProps("treinos_link_sent", { where: "hoje", dias_pendente: "2-3", data: "2026-12-01" })).toEqual({ where: "hoje", dias_pendente: "2-3" });
    expect(filtrarProps("treinos_link_received", { same: false, dias_desde_treino: ">7", treino_em: "2026-11-01" })).toEqual({ same: false, dias_desde_treino: ">7" });
  });

  it("tipos fechados (o typecheck recusa valor fora da faixa)", () => {
    const faixa: FaixaEspaco = "<50";
    const dias: FaixaDias = "4-7";
    const ok: StrictEventProps["storage_band"] = { faixa };
    const conf: StrictEventProps["treinos_send_confirmed"] = { resposta: "ja_enviei", where: "hoje", n: 1 };
    // @ts-expect-error porcentagem não é faixa
    const ruim: StrictEventProps["storage_band"] = { faixa: "74%" };
    // @ts-expect-error "copiar_de_novo" saiu do contrato (o "Enviar de novo" já gera treinos_link_sent com resend)
    const fora: StrictEventProps["treinos_send_confirmed"] = { resposta: "copiar_de_novo", where: "hoje", n: 1 };
    expect([ok, conf, dias, ruim, fora].length).toBe(5);
  });
});
