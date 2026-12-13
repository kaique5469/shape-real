"use client";

import type { CSSProperties, HTMLAttributes, ReactNode, Ref } from "react";
import { cx } from "@/lib/cx";
import { corPorPosicao, type CorDoTreino } from "@/lib/ui/cor-do-treino";

/**
 * Peças do código das anilhas nas telas do app (fase 2 do redesenho, 11/12). A cor de cada treino vem de
 * `cor-do-treino.ts`; aqui ficam só os desenhos. `data-plate`: a cor é código de anilha, não estado (U7 R1).
 */

/** Tinta fixa (não vira com o tema): carvão no amarelo, no branco e no cromo das anilhas. */
const TINTA = { white: "text-white", iron: "text-carvao" } as const;

/**
 * A letra do treino numa plaquinha chapada na cor do dia (sem brilho nem chanfro de mentira: a anilha desenhada mora na
 * barra; aqui é a cor e a letra). A letra vai sempre escrita, então a cor nunca é a única informação. Anilha clara (5 e
 * 1,25) ganha contorno para não sumir no papel.
 */
export function LetraDoTreino({
  cor,
  letra,
  tamanho = "md",
  className,
}: {
  cor: CorDoTreino;
  letra: string;
  tamanho?: "sm" | "md" | "lg";
  className?: string;
}) {
  const t = {
    sm: "h-8 min-w-7 px-1 text-[1.125rem] rounded-[4px]",
    md: "h-11 min-w-9 px-1.5 text-[1.5rem] rounded-[5px]",
    lg: "h-16 min-w-12 px-2 text-[2.5rem] rounded-[7px]",
  }[tamanho];
  return (
    <span
      data-plate
      className={cx(
        "display-type inline-grid shrink-0 place-items-center leading-none",
        TINTA[cor.tinta],
        cor.clara && "ring-1 ring-inset ring-rule-strong",
        t,
        className,
      )}
      style={{ background: cor.fundo }}
    >
      {letra.slice(0, 3)}
    </span>
  );
}

/**
 * Campo de anilha do treino: a superfície inteira na cor do dia, com (opcional) a letra moldada ao fundo, um tom abaixo do campo
 * (decorativa e escondida do leitor de tela). `data-surface` leva o anel de foco certo (globals.css).
 */
export function CampoDoTreino({
  cor,
  molde,
  as: Tag = "section",
  className,
  children,
  ref,
  ...rest
}: {
  cor: CorDoTreino;
  /** Letra moldada ao fundo. Sem ela (o Hoje com o corpo do dia ocupando a direita), o campo fica liso. */
  molde?: string;
  as?: "section" | "div";
  className?: string;
  children: ReactNode;
  ref?: Ref<HTMLElement>;
} & Omit<HTMLAttributes<HTMLElement>, "className" | "children">) {
  return (
    <Tag
      {...rest}
      ref={ref as Ref<HTMLDivElement>}
      data-plate
      data-surface={cor.superficie}
      className={cx("relative isolate overflow-hidden transition-[background-color] duration-200", TINTA[cor.tinta], className)}
      style={{ background: cor.fundo, ...(rest.style as CSSProperties | undefined) }}
    >
      {molde ? (
        <span
          aria-hidden
          className="display-type pointer-events-none absolute -right-3 top-12 -z-10 select-none text-[12rem] leading-none sm:top-10 sm:text-[15rem]"
          style={{ color: cor.molde }}
        >
          {molde}
        </span>
      ) : null}
      {children}
    </Tag>
  );
}

/** Altura relativa da anilha pelo peso, como na página inicial (25 e 20 cheias; 15 com 92%; 10 com 84%…). */
function alturaRelativa(kg: number): number {
  if (kg >= 20) return 1;
  if (kg >= 15) return 0.92;
  if (kg >= 10) return 0.84;
  if (kg >= 5) return 0.66;
  return 0.48;
}

/**
 * A semana como uma barra: cada treino da semana entra na manga como uma anilha na cor do dia treinado; com meta, as
 * vagas que faltam aparecem como anilha vazia: só o contorno cheio, com a manga aparecendo por dentro (com fundo,
 * parecia a anilha branca do treino E; tracejado, nunca). A última anilha desliza para a manga quando é de hoje (o treino acabou de
 * entrar); com movimento reduzido, tudo já aparece assentado (regra global de globals.css).
 */
export function BarraDaSemana({
  feitos,
  meta,
  novaHoje = false,
  rotulo,
  className,
}: {
  /** Uma cor por treino da semana, na ordem em que foram feitos. */
  feitos: CorDoTreino[];
  /** Treinos planejados na semana (sem meta: só as anilhas feitas). */
  meta?: number | null;
  /** O último treino é de hoje: a última anilha entra deslizando. */
  novaHoje?: boolean;
  /** Texto alternativo do desenho. */
  rotulo: string;
  className?: string;
}) {
  const total = Math.max(feitos.length, meta ?? 0, 1);
  const H = 88;
  const passo = total > 7 ? 18 : 26;
  const larg = total > 7 ? 15 : 21;
  const x0 = 30;
  const fim = x0 + total * passo + 6;
  const W = Math.max(fim + 46, 240);
  const meio = H / 2;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={cx("h-[5.5rem] w-full", className)} role="img" aria-label={rotulo} data-plate preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="cromo-semana" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9dde1" />
          <stop offset="0.5" stopColor="#a9afb6" />
          <stop offset="1" stopColor="#6b7179" />
        </linearGradient>
      </defs>
      {/* Barra: pegada à esquerda, manga larga depois da trava. */}
      <rect x="0" y={meio - 3} width={x0 - 6} height="6" rx="1.5" fill="url(#cromo-semana)" />
      <rect x={x0 - 8} y={meio - 12} width="5" height="24" rx="1.2" fill="#5b6169" />
      <rect x={x0 - 3} y={meio - 6} width={W - x0 + 3} height="12" rx="2" fill="url(#cromo-semana)" />
      {Array.from({ length: total }, (_, i) => {
        const cor = feitos[i];
        const x = x0 + i * passo;
        if (!cor) {
          const h = H - 8;
          return <rect key={i} x={x + 0.75} y={(H - h) / 2 + 0.75} width={larg - 1.5} height={h - 1.5} rx="3" fill="none" stroke="#b8bcb4" strokeWidth="1.5" />;
        }
        const h = (H - 8) * alturaRelativa(cor.kg);
        const nova = novaHoje && i === feitos.length - 1;
        return (
          <g key={i} className={nova ? "anilha-nova" : undefined} style={nova ? ({ "--de": 1 } as CSSProperties) : undefined}>
            <rect x={x} y={(H - h) / 2} width={larg} height={h} rx="3.5" fill={cor.fundo} stroke={cor.clara ? "#858c96" : "rgb(0 0 0 / .22)"} strokeWidth="1" />
            <rect x={x + 2} y={(H - h) / 2 + 2} width={larg - 4} height="2" rx="1" fill="#fff" opacity="0.22" />
          </g>
        );
      })}
      {/* Presilha logo depois da última vaga. */}
      <rect x={fim - 2} y={meio - 10} width="6" height="20" rx="1.5" fill="#6b7179" />
    </svg>
  );
}

/**
 * Escolha do dia sobre o campo: cada dia é a anilha dele, com a letra. O dia escolhido ganha um anel na tinta do campo
 * (branco ou iron), afastado 2 px na cor do campo; a escolha também vai em `aria-checked`. Alvo de 44 px.
 */
export function SeletorDeDia({
  dias,
  valor,
  onChange,
  tinta,
}: {
  dias: readonly { key: string }[];
  valor: string;
  onChange: (key: string) => void;
  /** Cor do campo onde o seletor está (para o anel e o afastamento). */
  tinta: CorDoTreino;
}) {
  return (
    <div role="radiogroup" aria-label="Escolher dia" className="-mx-1 flex max-w-full gap-1.5 overflow-x-auto px-1 py-1">
      {dias.map((d, i) => {
        const ativo = d.key === valor;
        return (
          <button
            key={d.key}
            type="button"
            role="radio"
            aria-checked={ativo}
            onClick={() => onChange(d.key)}
            className={cx(
              "grid min-h-11 min-w-11 shrink-0 place-items-center rounded-[7px] transition-[box-shadow,transform] duration-150 active:translate-y-px",
              ativo ? cx("ring-[2.5px] ring-offset-2", tinta.tinta === "white" ? "ring-white" : "ring-carvao") : "opacity-90 hover:opacity-100",
            )}
            style={{ "--tw-ring-offset-color": tinta.hex } as CSSProperties}
          >
            <LetraDoTreino cor={corPorPosicao(i)} letra={d.key} />
          </button>
        );
      })}
    </div>
  );
}

/**
 * A semana de um aluno na lista do personal, nas MESMAS letras e cores que o aluno vê no Hoje: uma plaquinha por treino
 * recebido (na ordem em que foram feitos) e células de giz para os que faltam até a meta. Decorativa: o texto ao lado
 * diz "2 de 3 na semana".
 */
export function SemanaEmLetras({ treinos, meta, className }: { treinos: { cor: CorDoTreino; letra: string }[]; meta: number | null; className?: string }) {
  const vagas = Math.max(0, Math.min((meta ?? 0) - treinos.length, 7 - Math.min(treinos.length, 7)));
  return (
    <span aria-hidden className={cx("flex flex-wrap items-center gap-1", className)}>
      {treinos.slice(0, 7).map((t, i) => (
        <LetraDoTreino key={i} cor={t.cor} letra={t.letra} tamanho="sm" className="h-7 min-w-6 rounded-[4px] text-[1rem]" />
      ))}
      {Array.from({ length: vagas }, (_, i) => (
        <span key={`v${i}`} className="h-7 w-6 rounded-[4px] bg-chalk ring-1 ring-inset ring-rule" />
      ))}
    </span>
  );
}
