"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import { platesFor, type Plate } from "@/lib/domain/plates";
import { cx } from "@/lib/cx";

/**
 * A barra da primeira dobra (redesenho de 05/12). Exemplo: supino reto com barra a 100 kg, 4 × 8 em todas as séries;
 * a regra do app sobe 2,5 kg (loadIncrement de barra para peito: barra-hero.test.ts confere) e a calculadora de anilhas
 * dá por lado 25 + 15 → 25 + 15 + 1,25. O HTML do servidor já mostra a barra com 100 kg e a frase com a próxima carga:
 * sem JavaScript, a página continua certa. No navegador, a anilha de 1,25 entra uma vez, quando a barra aparece na tela; os botões carregam a barra com
 * a mesma calculadora do app. Movimento reduzido: vai direto para 102,5, sem deslizar.
 */
export const EXEMPLO = { aluno: "Rafael", exercicio: "Supino reto com barra", antes: 100, depois: 102.5, passo: 2.5, barra: 20, series: "4 × 8" } as const;

const MIN = EXEMPLO.barra;
const MAX = 300;
const kg = (v: number) => v.toLocaleString("pt-BR", { maximumFractionDigits: 2 });

/* Desenho: viewBox 400 × 140, centro em y = 70. Manga de cada lado até a trava interna; anilhas saem da trava para fora. */
const H = 140;
const ALTURA = 124;
const TRAVA_E = 108;
const TRAVA_D = 292;
const largura = (p: Plate) => (p.kg >= 10 ? 17 : p.kg >= 5 ? 12 : p.kg >= 2.5 ? 9.5 : 7.5);

function Lado({ anilhas, lado, novasDesde }: { anilhas: Plate[]; lado: -1 | 1; novasDesde: number }) {
  let cur = lado < 0 ? TRAVA_E - 4 : TRAVA_D + 4;
  const els = anilhas.map((p, i) => {
    const w = largura(p);
    const h = ALTURA * p.size;
    const x = lado < 0 ? cur - w : cur;
    cur = lado < 0 ? x - 2 : x + w + 2;
    return (
      <g key={`${i}-${p.kg}`} className={i >= novasDesde ? "anilha-nova" : undefined} style={{ ["--de" as string]: lado, animationDelay: `${(i - novasDesde) * 90}ms` }}>
        <rect x={x} y={(H - h) / 2} width={w} height={h} rx="3.5" fill={p.color} stroke="rgb(0 0 0 / .35)" strokeWidth="1" />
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

export function BarraHero({ className }: { className?: string }) {
  const [carga, setCarga] = useState<number>(EXEMPLO.antes);
  const [subiu, setSubiu] = useState(false);
  const mexeu = useRef(false);
  const r = platesFor(carga, EXEMPLO.barra);
  const anteriores = useRef(r.perSide.length);
  const novasDesde = anteriores.current;
  useEffect(() => {
    anteriores.current = r.perSide.length;
  }, [r.perSide.length]);

  /* A anilha entra quando a barra aparece na tela (no celular ela começa abaixo da dobra: com um relógio fixo, o momento
     passava sem ninguém ver). Sem IntersectionObserver, 1,2 s depois de abrir; movimento reduzido, na hora. */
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
        subir(450);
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
  const porLado = r.perSide.length ? r.perSide.map((p) => p.label).join(" + ") : "só a barra";
  const mostraAntes = subiu && carga === EXEMPLO.depois;

  return (
    <div className={className}>
      <figure ref={figura} data-plate className="relative -mx-4 sm:mx-0">
        <svg viewBox={`0 0 400 ${H}`} className="block h-auto w-full" role="img" aria-label={`Barra com ${kg(carga)} kg: por lado ${porLado}`}>
          <defs>
            <linearGradient id="cromo" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#d9dde1" />
              <stop offset="0.5" stopColor="#a9afb6" />
              <stop offset="1" stopColor="#6b7179" />
            </linearGradient>
          </defs>
          <rect x={TRAVA_E} y={H / 2 - 4} width={TRAVA_D - TRAVA_E} height="8" rx="2" fill="url(#cromo)" />
          <rect x="-20" y={H / 2 - 7} width={TRAVA_E + 20} height="14" rx="3" fill="url(#cromo)" />
          <rect x={TRAVA_D} y={H / 2 - 7} width={420 - TRAVA_D} height="14" rx="3" fill="url(#cromo)" />
          <rect x={TRAVA_E - 4} y={H / 2 - 19} width="8" height="38" rx="2" fill="#5b6169" />
          <rect x={TRAVA_D - 4} y={H / 2 - 19} width="8" height="38" rx="2" fill="#5b6169" />
          <Lado anilhas={r.perSide} lado={-1} novasDesde={novasDesde} />
          <Lado anilhas={r.perSide} lado={1} novasDesde={novasDesde} />
        </svg>
      </figure>

      <div className="mt-3 flex items-end justify-between gap-4" aria-live="polite">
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
        <div className="shrink-0 text-right">
          <p className="text-[0.8125rem] font-semibold text-chalk/75">por lado</p>
          <p className="display-type num mt-1 text-[1.6rem] text-plate-yellow">{porLado}</p>
        </div>
      </div>

      <p className="mt-3 flex items-start gap-2 text-[0.9375rem] leading-snug text-chalk/85">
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
          className={cx(
            "grid size-11 place-items-center rounded-[6px] text-white ring-1 ring-white/35 transition-colors hover:bg-white/10 active:translate-y-px disabled:opacity-35",
          )}
        >
          <Minus className="size-5" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => mudar(EXEMPLO.passo)}
          disabled={carga >= MAX}
          aria-label="Pôr 2,5 kg na barra"
          className="grid size-11 place-items-center rounded-[6px] text-white ring-1 ring-white/35 transition-colors hover:bg-white/10 active:translate-y-px disabled:opacity-35"
        >
          <Plus className="size-5" aria-hidden />
        </button>
        <span className="text-[0.875rem] text-chalk/75">Carregue a barra: a conta de anilhas é a do app.</span>
      </div>
    </div>
  );
}
