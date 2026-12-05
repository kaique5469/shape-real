"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { platesFor, type Plate } from "@/lib/domain/plates";

/**
 * A barra da primeira dobra (redesenho de 05/12). Exemplo: supino reto com barra a 100 kg, 4 × 8 em todas as séries;
 * a regra do app sobe 2,5 kg (loadIncrement de barra para peito: barra-hero.test.ts confere) e a calculadora de anilhas
 * dá por lado 25 + 15 → 25 + 15 + 1,25. O HTML do servidor já mostra a barra com 100 kg e a frase com a próxima carga:
 * sem JavaScript, a página continua certa. Na primeira pintura, a 25 e a 15 deslizam para a manga (CSS puro: sem
 * JavaScript a barra termina carregada); a de 1,25 entra uma vez, quando a barra aparece na tela; os botões carregam a
 * barra com a mesma calculadora do app. Movimento reduzido: tudo assentado, sem deslizar.
 *
 * Dividida em `useBarra` (estado), `BarraFigura` (desenho e leitura) e `BarraControles` (frase e −/+) porque no celular
 * a ação principal fica entre a leitura e os controles (hero.tsx).
 */
export const EXEMPLO = { aluno: "Rafael", exercicio: "Supino reto com barra", antes: 100, depois: 102.5, passo: 2.5, barra: 20, series: "4 × 8" } as const;

const MIN = EXEMPLO.barra;
const MAX = 300;
const kg = (v: number) => v.toLocaleString("pt-BR", { maximumFractionDigits: 2 });

/* Desenho: viewBox 400 × 140, centro em y = 70. Manga de cada lado até a trava interna; anilhas saem da trava para fora.
   A ponta esquerda é acabada (no desktop a figura sangra só para a direita); a direita passa do viewBox. */
const H = 140;
const ALTURA = 124;
const TRAVA_E = 108;
const TRAVA_D = 292;
const largura = (p: Plate) => (p.kg >= 10 ? 17 : p.kg >= 5 ? 12 : p.kg >= 2.5 ? 9.5 : 10);

function Lado({ anilhas, lado, novasDesde }: { anilhas: Plate[]; lado: -1 | 1; novasDesde: number }) {
  let cur = lado < 0 ? TRAVA_E - 4 : TRAVA_D + 4;
  const els = anilhas.map((p, i) => {
    const w = largura(p);
    const h = ALTURA * p.size;
    const x = lado < 0 ? cur - w : cur;
    cur = lado < 0 ? x - 2 : x + w + 2;
    const pequena = p.kg < 2.5;
    return (
      <g key={`${i}-${p.kg}`} className={i >= novasDesde ? "anilha-nova" : undefined} style={{ ["--de" as string]: lado, animationDelay: `${(i - novasDesde) * 90}ms` }}>
        <rect x={x} y={(H - h) / 2} width={w} height={h} rx="3.5" fill={p.color} stroke={pequena ? "rgb(0 0 0 / .55)" : "rgb(0 0 0 / .35)"} strokeWidth={pequena ? 1.5 : 1} />
        <rect x={x + 1.5} y={(H - h) / 2 + 2} width={w - 3} height="3" rx="1.5" fill="rgb(255 255 255 / .22)" />
      </g>
    );
  });
  const presilha = lado < 0 ? cur - 6 : cur;
  return (
    <>
      {els}
      <rect x={presilha} y={H / 2 - 12} width="6" height="24" rx="1.5" fill="#6b7179" />
    </>
  );
}

export type Barra = ReturnType<typeof useBarra>;

export function useBarra() {
  const [carga, setCarga] = useState<number>(EXEMPLO.antes);
  const [subiu, setSubiu] = useState(false);
  const mexeu = useRef(false);
  const r = platesFor(carga, EXEMPLO.barra);
  /* 0 na primeira pintura: as anilhas do servidor também levam `anilha-nova` e entram pela manga. Depois, só as novas. */
  const anteriores = useRef(0);
  const novasDesde = anteriores.current;
  useEffect(() => {
    anteriores.current = r.perSide.length;
  }, [r.perSide.length]);

  /* A anilha de 1,25 entra quando a barra aparece na tela (com um relógio fixo, o momento passava abaixo da dobra sem
     ninguém ver). Sem IntersectionObserver, 1,2 s depois de abrir; movimento reduzido, na hora. */
  const figura = useRef<HTMLElement>(null);
  useEffect(() => {
    const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t: number | undefined;
    const subir = (atraso: number) => {
      t = window.setTimeout(() => {
        if (mexeu.current) return;
        setCarga(EXEMPLO.depois);
        setSubiu(true);
      }, atraso);
    };
    const el = figura.current;
    if (reduz || !el || typeof IntersectionObserver === "undefined") {
      subir(reduz ? 0 : 1200);
      return () => window.clearTimeout(t);
    }
    const io = new IntersectionObserver(
      (es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        io.disconnect();
        subir(700);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(t);
    };
  }, []);

  const mudar = (delta: number) => {
    mexeu.current = true;
    setCarga((c) => Math.min(MAX, Math.max(MIN, Math.round((c + delta) * 100) / 100)));
  };
  return { carga, subiu, r, novasDesde, figura, mudar };
}

/** Desenho da barra e leitura (carga e anilhas por lado, cada termo com a cor da anilha ao lado do número). */
export function BarraFigura({ b, className }: { b: Barra; className?: string }) {
  const { carga, subiu, r, novasDesde, figura } = b;
  const porLado = r.perSide.length ? r.perSide.map((p) => p.label).join(" + ") : "só a barra";
  const mostraAntes = subiu && carga === EXEMPLO.depois;
  return (
    <div className={className}>
      {/* No celular, de ponta a ponta da tela; do lg para cima, sangra até a borda direita da janela. */}
      <figure ref={figura} data-plate className="relative -mx-4 sm:mx-0 lg:mr-[calc(min(0px,(72rem-100vw)/2)-1rem)]">
        <svg viewBox={`0 0 400 ${H}`} className="block h-auto w-full" role="img" aria-label={`Barra com ${kg(carga)} kg: por lado ${porLado}`}>
          <defs>
            <linearGradient id="cromo" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#d9dde1" />
              <stop offset="0.5" stopColor="#a9afb6" />
              <stop offset="1" stopColor="#6b7179" />
            </linearGradient>
          </defs>
          <rect x={TRAVA_E} y={H / 2 - 4} width={TRAVA_D - TRAVA_E} height="8" rx="2" fill="url(#cromo)" />
          {/* Ponta esquerda acabada: manga com a borda arredondada e o anel da ponta. */}
          <rect x="8" y={H / 2 - 7} width={TRAVA_E - 8} height="14" rx="4" fill="url(#cromo)" />
          <rect x="4" y={H / 2 - 9} width="7" height="18" rx="2.5" fill="#5b6169" />
          <rect x={TRAVA_D} y={H / 2 - 7} width={420 - TRAVA_D} height="14" rx="3" fill="url(#cromo)" />
          <rect x={TRAVA_E - 4} y={H / 2 - 19} width="8" height="38" rx="2" fill="#5b6169" />
          <rect x={TRAVA_D - 4} y={H / 2 - 19} width="8" height="38" rx="2" fill="#5b6169" />
          <Lado anilhas={r.perSide} lado={-1} novasDesde={novasDesde} />
          <Lado anilhas={r.perSide} lado={1} novasDesde={novasDesde} />
        </svg>
      </figure>

      <div className="mt-3 flex flex-wrap items-end justify-between gap-x-4 gap-y-2" aria-live="polite">
        <div className="min-w-0">
          <p className="text-[0.8125rem] font-semibold text-chalk/75">
            Exemplo · {EXEMPLO.aluno} · {EXEMPLO.exercicio}
          </p>
          <p className="display-type num mt-1 flex items-baseline gap-2 text-[3.4rem] text-white sm:text-[4rem]">
            {mostraAntes ? <s className="text-[1.6rem] text-chalk/55 decoration-2">{kg(EXEMPLO.antes)}</s> : null}
            <span>{kg(carga)}</span>
            <span className="text-[1.6rem] normal-case">kg</span>
          </p>
        </div>
        <div className="shrink-0 sm:text-right">
          <p className="text-[0.8125rem] font-semibold text-chalk/75">por lado</p>
          {/* A cor vai numa lasca ao lado do número, nunca no número: azul sobre o preto fica abaixo de 3:1. */}
          <p className="display-type num mt-1 flex items-center gap-x-1.5 text-[1.6rem] text-white sm:justify-end">
            {r.perSide.length
              ? r.perSide.map((p, i) => (
                  <Fragment key={i}>
                    {i > 0 ? <span className="text-chalk/60">+</span> : null}
                    <span className="inline-flex items-center gap-1">
                      <span aria-hidden className="h-5 w-1.5 rounded-[1px] ring-1 ring-black/40" style={{ background: p.color }} />
                      {p.label}
                    </span>
                  </Fragment>
                ))
              : "só a barra"}
          </p>
        </div>
      </div>
    </div>
  );
}

/** A frase da regra e os botões que carregam a barra. */
export function BarraControles({ b, className }: { b: Barra; className?: string }) {
  const { carga, mudar } = b;
  return (
    <div className={className}>
      <p className="flex items-start gap-2 text-[0.9375rem] leading-snug text-chalk/85">
        <Check className="mt-0.5 size-4 shrink-0 text-plate-green" aria-hidden />
        <span>
          {EXEMPLO.series} com {kg(EXEMPLO.antes)} kg em todas as séries: o app sobe para {kg(EXEMPLO.depois)} kg no próximo treino.
        </span>
      </p>
      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={() => mudar(-EXEMPLO.passo)}
          disabled={carga <= MIN}
          aria-label="Tirar 2,5 kg da barra"
          className="grid size-11 shrink-0 place-items-center rounded-[6px] text-white ring-1 ring-white/35 transition-colors hover:bg-white/10 active:translate-y-px disabled:opacity-35"
        >
          <Minus className="size-5" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => mudar(EXEMPLO.passo)}
          disabled={carga >= MAX}
          aria-label="Pôr 2,5 kg na barra"
          className="grid size-11 shrink-0 place-items-center rounded-[6px] text-white ring-1 ring-white/35 transition-colors hover:bg-white/10 active:translate-y-px disabled:opacity-35"
        >
          <Plus className="size-5" aria-hidden />
        </button>
        <span className="text-[0.875rem] text-chalk/75">Carregue a barra: a conta de anilhas é a do app.</span>
      </div>
    </div>
  );
}
