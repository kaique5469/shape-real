/**
 * Código de cor dos treinos (fase 2 do redesenho "Código das anilhas", 11/12): cada dia da ficha veste uma anilha de
 * competição, na ordem da carga, da mais pesada para a mais leve. A = 25 vermelha, B = 20 azul, C = 15 amarela,
 * D = 10 verde, E = 5 branca, F = 1,25 cromada; do 7º dia em diante a ordem recomeça. A cor é código de anilha, nunca
 * estado nem ação: a letra do treino vai sempre escrita por cima dela.
 *
 * Tinta medida (WCAG 2.x, ver cor-do-treino.test.ts): branco no vermelho (5,20:1), no azul (6,81:1) e no verde
 * (4,77:1); iron no amarelo (10,24:1), no branco da anilha (18,5:1) e no cromo (8,5:1). O fundo vai por estilo com as
 * variáveis --plate-* (as das anilhas desenhadas), não por classe: classe com plate-red fica só na página inicial.
 */
export interface CorDoTreino {
  /** Peso da anilha que dá a cor (25, 20, 15, 10, 5, 1.25). */
  kg: number;
  /** Rótulo do peso, como moldado na anilha ("25", "1,25"). */
  rotulo: string;
  /** Fundo: variável CSS da anilha. */
  fundo: string;
  /** Hex do fundo (para testes e desenhos que não leem CSS). */
  hex: string;
  /** Tom do número moldado ao fundo do campo: um passo mais escuro que o fundo. */
  molde: string;
  /** Tinta do texto sobre o fundo. */
  tinta: "white" | "iron";
  /**
   * `data-surface` do campo: decide a cor do anel de foco e, no tema escuro, a tinta de dentro (globals.css). "clara" e não
   * "light": "light" é o diálogo, que no piso escuro continua escuro.
   */
  superficie: "dark" | "amarelo" | "clara";
  /** Anilha clara (branca, cromada): precisa de contorno para não sumir no papel. */
  clara: boolean;
  /** Aro e sombra da anilha desenhada de frente (Chão de academia): a borracha da borda, bem mais escura que a face. */
  aro: string;
}

export const CORES_DOS_TREINOS: readonly CorDoTreino[] = [
  { kg: 25, rotulo: "25", fundo: "var(--plate-red)", hex: "#d3241c", molde: "#bd1f18", tinta: "white", superficie: "dark", clara: false, aro: "#7d140f" },
  { kg: 20, rotulo: "20", fundo: "var(--plate-blue)", hex: "#1e4fd0", molde: "#1a45b8", tinta: "white", superficie: "dark", clara: false, aro: "#0d2a7d" },
  { kg: 15, rotulo: "15", fundo: "var(--plate-yellow)", hex: "#f3b905", molde: "#e2ab00", tinta: "iron", superficie: "amarelo", clara: false, aro: "#9a6f00" },
  { kg: 10, rotulo: "10", fundo: "var(--plate-green)", hex: "#12843f", molde: "#0e7136", tinta: "white", superficie: "dark", clara: false, aro: "#084420" },
  { kg: 5, rotulo: "5", fundo: "var(--plate-white)", hex: "#fbfbf9", molde: "#ebebe6", tinta: "iron", superficie: "clara", clara: true, aro: "#9a9d98" },
  { kg: 1.25, rotulo: "1,25", fundo: "var(--plate-chrome)", hex: "#a9afb6", molde: "#9ca2a9", tinta: "iron", superficie: "clara", clara: true, aro: "#5d636a" },
];

/** Cor de quem não tem dia na ficha (treino livre, ficha antiga): o cromo da barra. */
export const COR_SEM_DIA: CorDoTreino = CORES_DOS_TREINOS[5]!;

/** Cor do dia pela posição na ficha (0 = primeiro dia). Posição inválida ou ausente: cromo. */
export function corPorPosicao(posicao: number | null | undefined): CorDoTreino {
  if (posicao == null || !Number.isInteger(posicao) || posicao < 0) return COR_SEM_DIA;
  return CORES_DOS_TREINOS[posicao % CORES_DOS_TREINOS.length]!;
}

/** Cor do dia pela chave ("A", "B"…) dentro dos dias da ficha. Chave que não está na ficha: cromo. */
export function corDoDia(dias: readonly { key: string }[] | null | undefined, chave: string | null | undefined): CorDoTreino {
  if (!dias || !chave) return COR_SEM_DIA;
  const i = dias.findIndex((d) => d.key === chave);
  return i < 0 ? COR_SEM_DIA : corPorPosicao(i);
}

/**
 * Cor de um treino registrado: pelo dia na ficha ativa quando o treino é dela; de outra ficha (ou de uma antiga), pela
 * letra (A = 1º dia, B = 2º…), que é a convenção das fichas do app. Treino livre ou letra fora de A–Z: cromo.
 */
export function corDaSessao(
  sessao: { programId?: string | null; dayKey?: string | null },
  ficha: { id: string; days: readonly { key: string }[] } | null | undefined,
): CorDoTreino {
  if (!sessao.dayKey) return COR_SEM_DIA;
  if (ficha && sessao.programId === ficha.id) {
    const cor = corDoDia(ficha.days, sessao.dayKey);
    if (cor !== COR_SEM_DIA) return cor;
  }
  const k = sessao.dayKey.trim().toUpperCase();
  return /^[A-Z]$/.test(k) ? corPorPosicao(k.charCodeAt(0) - 65) : COR_SEM_DIA;
}
