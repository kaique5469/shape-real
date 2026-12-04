import path from "node:path";
import ts from "typescript";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { InicioDaPagina } from "./analytics";
import { ALLOWED_PROPS, CONTEXT_PROPS, filtrarProps } from "./analytics-props";

/**
 * Rodada 4, trilha M: R4-06 (c) build e "acompanhado" no contexto de todos os eventos e erros; (d) treinos_send_confirmed
 * e (e) as faixas de dias, pela allowlist da R3-19. O SDK é um falso que guarda o contexto (`register`/`unregister`) e o
 * junta a cada `capture`, como o posthog-js faz com as propriedades registradas.
 */

type Enviado = { evento: string; props: Record<string, unknown> };
function sdkFalso() {
  const ordem: string[] = [];
  const contexto: Record<string, unknown> = {};
  const enviados: Enviado[] = [];
  const sdk = {
    init: vi.fn(() => void ordem.push("init")),
    register: vi.fn((p: Record<string, unknown>) => {
      ordem.push(`register ${Object.keys(p).sort().join(",")}`);
      Object.assign(contexto, p);
    }),
    unregister: vi.fn((k: string) => {
      ordem.push(`unregister ${k}`);
      delete contexto[k];
    }),
    capture: vi.fn((evento: string, props?: Record<string, unknown>) => {
      ordem.push(evento);
      enviados.push({ evento, props: { ...contexto, ...(props ?? {}) } });
    }),
    // Como o posthog-js: a exceção sai pelo `capture` da própria instância (o que a fila de analytics.ts embrulha).
    captureException: vi.fn((erro: Error, props?: Record<string, unknown>) => {
      sdk.capture("$exception", { $exception_type: erro.name, ...(props ?? {}) });
    }),
    identify: vi.fn(),
    reset: vi.fn(() => {
      for (const k of Object.keys(contexto)) delete contexto[k];
    }),
  };
  return { sdk, ordem, enviados, contexto };
}

const inicio: InicioDaPagina = { url: "https://app.test/hoje", pathname: "/hoje", referrer: "", em: new Date("2026-12-04T12:00:00.000Z") };
/** Propriedades de produto (sem os campos `$` do SDK e da fila). */
const deProduto = (e: Enviado) => Object.fromEntries(Object.entries(e.props).filter(([k]) => !k.startsWith("$")));

async function iniciar(sha?: string) {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN", "phc_teste");
  vi.stubEnv("NEXT_PUBLIC_POSTHOG_KEY", "");
  if (sha !== undefined) vi.stubEnv("NEXT_PUBLIC_BUILD_SHA", sha);
  vi.stubGlobal("window", { location: new URL("https://app.test/hoje") });
  const falso = sdkFalso();
  vi.doMock("posthog-js", () => ({ default: falso.sdk }));
  const a = await import("./analytics");
  const { iniciarPosthog } = await import("./posthog-init");
  const ligar = () => iniciarPosthog("phc_teste", { pathname: "/hoje", hash: "", temPerfilPersonal: false }, "localStorage", inicio, [{ erro: new TypeError("cedo"), em: new Date("2026-12-04T11:59:00.000Z"), url: "https://app.test/hoje", pathname: "/hoje" }]);
  return { a, ligar, ...falso };
}

beforeEach(() => {
  vi.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.doUnmock("posthog-js");
});

describe("R4-06 (c): app_build no init", () => {
  it("init → register({ app_build }) uma vez, antes de qualquer evento da fila", async () => {
    const { a, ligar, sdk, ordem } = await iniciar("a1b2c3d");
    a.track("diet_shared", { via: "copy", direct: true });
    ligar();
    const registros = sdk.register.mock.calls.map((c) => c[0]);
    expect(registros).toEqual([{ app_build: "a1b2c3d" }]);
    expect(ordem.slice(0, 2)).toEqual(["init", "register app_build"]);
    expect(ordem.indexOf("register app_build")).toBeLessThan(ordem.indexOf("$pageview"));
  });

  it("sem SHA válido no build: 'local' (nunca outro texto do ambiente)", async () => {
    for (const sha of ["", "segredo-qualquer-123", "A1B2C3D"]) {
      const { ligar, sdk } = await iniciar(sha);
      ligar();
      expect(sdk.register.mock.calls.map((c) => c[0])).toEqual([{ app_build: "local" }]);
    }
  });

  it("o $exception leva app_build: o erro de antes do SDK, o da fila e o de depois do init", async () => {
    const { a, ligar, enviados } = await iniciar("0fa01a1");
    a.reportError(new Error("na fila"), "teste:fila");
    ligar();
    a.reportError(new Error("depois"), "teste:depois");
    a.reportCrash(new Error("tela"), "teste:tela");
    const excecoes = enviados.filter((e) => e.evento === "$exception");
    expect(excecoes).toHaveLength(4);
    for (const e of excecoes) expect(e.props.app_build).toBe("0fa01a1");
    // E os eventos de produto também (a $pageview da abertura e um track).
    a.track("diet_shared", { via: "copy", direct: false });
    expect(enviados.filter((e) => e.evento === "diet_shared").map((e) => e.props.app_build)).toEqual(["0fa01a1"]);
    expect(enviados.find((e) => e.evento === "$pageview")!.props.app_build).toBe("0fa01a1");
  });
});

describe("R4-06 (c): setContext com acompanhado e unregister", () => {
  it("undefined TIRA a chave (unregister) e o evento seguinte sai sem ela; as definidas vão no register", async () => {
    const { a, ligar, sdk, enviados } = await iniciar("a1b2c3d");
    ligar();
    a.setContext({ app_mode: "local", app_role: "athlete", viewing_as_student: false, acompanhado: true, app_build: "a1b2c3d" });
    a.track("diet_shared", { via: "copy", direct: true });
    // O mesmo aparelho, agora com o personal: a chave fica ausente.
    a.setContext({ app_mode: "local", app_role: "coach", viewing_as_student: false, acompanhado: undefined, app_build: "a1b2c3d" });
    a.track("diet_shared", { via: "copy", direct: true });
    expect(sdk.unregister.mock.calls).toEqual([["acompanhado"]]);
    expect(sdk.register.mock.calls.at(-1)![0]).toEqual({ app_mode: "local", app_role: "coach", viewing_as_student: false, app_build: "a1b2c3d" });
    const [aluno, personal] = enviados.filter((e) => e.evento === "diet_shared").map(deProduto);
    expect(aluno).toMatchObject({ acompanhado: true, app_role: "athlete" });
    expect(personal).not.toHaveProperty("acompanhado");
    expect(personal).toMatchObject({ app_role: "coach", app_build: "a1b2c3d" });
  });

  it("na fila (antes do SDK) o unregister também acontece, na ordem", async () => {
    const { a, ligar, ordem } = await iniciar("a1b2c3d");
    a.setContext({ app_role: "athlete", acompanhado: false });
    a.setContext({ app_role: "coach", acompanhado: undefined });
    ligar();
    expect(ordem.filter((o) => o.startsWith("register") || o.startsWith("unregister"))).toEqual(["register app_build", "register acompanhado,app_role", "register app_role", "unregister acompanhado"]);
  });

  it("contextoAcompanhado: sozinho false, aluno do link true, aluno vinculado true, personal e visitante sem a chave", async () => {
    const { contextoAcompanhado } = await import("./app-context");
    expect(contextoAcompanhado({ role: "athlete" })).toBe(false);
    expect(contextoAcompanhado({ role: "athlete", remoteCoach: { id: "c1", name: "Personal Fictício", studentRef: "s1" } })).toBe(true);
    expect(contextoAcompanhado({ role: "athlete", managedBy: "c1" })).toBe(true);
    expect(contextoAcompanhado({ role: "coach" })).toBeUndefined();
    expect(contextoAcompanhado({ role: "coach", managedBy: "c0" })).toBeUndefined();
    expect(contextoAcompanhado(null)).toBeUndefined();
    // Só o booleano: nada do personal (nome, id) passa adiante.
    expect(typeof contextoAcompanhado({ role: "athlete", remoteCoach: { id: "c1", name: "Personal Fictício", studentRef: "s1" } })).toBe("boolean");
  });

  it("depois de sair (reset), o setContext seguinte do app-context devolve o app_build ao contexto", async () => {
    const { a, ligar, enviados } = await iniciar("a1b2c3d");
    ligar();
    a.resetIdentity();
    a.track("diet_shared", { via: "copy", direct: true });
    a.setContext({ app_mode: "visitante", app_role: null, viewing_as_student: false, acompanhado: undefined, app_build: "a1b2c3d" });
    a.track("diet_shared", { via: "copy", direct: true });
    const builds = enviados.filter((e) => e.evento === "diet_shared").map((e) => e.props.app_build);
    // O reset do SDK apaga o contexto (o primeiro sai sem): é por isso que o app-context também manda o app_build.
    expect(builds).toEqual([undefined, "a1b2c3d"]);
  });
});

describe("R4-06 (c): contexto fechado (CONTEXT_PROPS)", () => {
  it("exatamente as 5 chaves, nenhuma com nome de dado pessoal, saúde, dor, carga ou texto", () => {
    expect([...CONTEXT_PROPS]).toEqual(["app_mode", "app_role", "viewing_as_student", "acompanhado", "app_build"]);
    const proibido = /nome|name|phone|telefone|email|cref|carga|load|kg|peso|texto|text|dor|pain|id$|_id|coach_/i;
    expect(CONTEXT_PROPS.filter((k) => proibido.test(k))).toEqual([]);
  });

  /**
   * Todo setContext(...) do app e todo `.register(...)` fora de analytics.ts (o do init) só com chaves de CONTEXT_PROPS,
   * em objeto de tipo fechado (lido pelo verificador de tipos, como o inventário das chamadas a track()). O `register`
   * interno de analytics.ts é o próprio setContext.
   */
  it("inventário: setContext e register só com as chaves do contexto", () => {
    const raiz = path.resolve(__dirname, "../..");
    const cfg = ts.readConfigFile(path.join(raiz, "tsconfig.json"), ts.sys.readFile);
    const parsed = ts.parseJsonConfigFileContent(cfg.config, ts.sys, raiz);
    const arquivos = parsed.fileNames.filter((f) => f.includes(`${path.sep}src${path.sep}`) && !/\.test\.tsx?$/.test(f));
    const alvos = arquivos.filter((f) => /setContext\(|\.register\(/.test(ts.sys.readFile(f) ?? ""));
    expect(alvos.map((f) => path.relative(raiz, f)).sort()).toEqual(expect.arrayContaining(["src/lib/app-context.tsx", "src/lib/posthog-init.ts"]));
    const program = ts.createProgram(alvos, { ...parsed.options, noEmit: true, incremental: false });
    const checker = program.getTypeChecker();
    const permitidas = new Set<string>(CONTEXT_PROPS);
    const fora: string[] = [];
    let chamadas = 0;
    for (const sf of program.getSourceFiles()) {
      if (!alvos.includes(sf.fileName)) continue;
      const ehAnalytics = sf.fileName.endsWith(`${path.sep}lib${path.sep}analytics.ts`);
      const visitar = (no: ts.Node): void => {
        if (ts.isCallExpression(no) && no.arguments.length) {
          const e = no.expression;
          const ehSetContext = ts.isIdentifier(e) && e.text === "setContext";
          // O `register` do SDK (a instância `posthog`); o do service worker (`sw.register("/sw.js")`) não é contexto.
          const ehRegister = ts.isPropertyAccessExpression(e) && e.name.text === "register" && !ehAnalytics && /posthog/i.test(checker.typeToString(checker.getTypeAtLocation(e.expression)));
          if (ehSetContext || ehRegister) {
            chamadas++;
            const onde = `${path.relative(raiz, sf.fileName)}:${sf.getLineAndCharacterOfPosition(no.getStart()).line + 1}`;
            const t = checker.getTypeAtLocation(no.arguments[0]!);
            if (checker.getIndexInfosOfType(t).length) fora.push(`${onde}: contexto sem tipo fechado`);
            for (const s of checker.getPropertiesOfType(t)) if (!permitidas.has(s.getName())) fora.push(`${onde}: ${s.getName()}`);
          }
        }
        ts.forEachChild(no, visitar);
      };
      visitar(sf);
    }
    // app-context.tsx (setContext) e posthog-init.ts (register do app_build).
    expect(chamadas).toBeGreaterThanOrEqual(2);
    expect(fora).toEqual([]);
  }, 30_000);
});

describe("R4-06 (d) e (e): eventos novos pela allowlist", () => {
  it("treinos_send_confirmed: só resposta, where e n (qualquer outra chave sai)", () => {
    const ok = filtrarProps("treinos_send_confirmed", { resposta: "dispensar", where: "hoje", n: 2, nome: "Aluna Fictícia", data: "2026-12-01", ids: "s1,s2" });
    expect(ok).toEqual({ resposta: "dispensar", where: "hoje", n: 2 });
    expect([...ALLOWED_PROPS.treinos_send_confirmed].sort()).toEqual(["n", "resposta", "where"]);
  });

  it("dias_pendente e dias_desde_treino passam como faixa; a data nunca tem chave", () => {
    expect(filtrarProps("treinos_link_sent", { via: "copy", sessions: 2, where: "hoje", resend: 0, novos: 2, dias_pendente: "2-3", data: "2026-12-01T10:00:00.000Z" })).toEqual({
      via: "copy",
      sessions: 2,
      where: "hoje",
      resend: 0,
      novos: 2,
      dias_pendente: "2-3",
    });
    expect(filtrarProps("treinos_link_received", { sessions: 3, dias_desde_treino: ">7", startedAt: "2026-11-01" })).toEqual({ sessions: 3, dias_desde_treino: ">7" });
  });

  it("storage_band: só a faixa", () => {
    expect(filtrarProps("storage_band", { faixa: "70-90", pct: 83, bytes: 4_150_000, alunos: 12 })).toEqual({ faixa: "70-90" });
  });
});
