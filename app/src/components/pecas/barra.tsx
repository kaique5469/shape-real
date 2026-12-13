import { useId } from "react";
import { cx } from "@/lib/cx";
import { platesFor } from "@/lib/domain/plates";

/** Largura de cada anilha no desenho, pela carga (as grossas de competição primeiro). */
const LARGURA: Record<number, number> = { 25: 15, 20: 14, 15: 13, 10: 11, 5: 8, 2.5: 7, 1.25: 6 };
const ALTURA = 96;
const MEIO = ALTURA / 2;

/**
 * Meia barra montada, vista de lado (redesenho "Chão de academia", 13/12): a barra vem da esquerda, bate no batente, as
 * anilhas de um lado em ordem (as pesadas por dentro), a presilha e a ponta da manga. A conta é a de `platesFor` (a
 * carga inclui a barra). Desenho decorativo: quem usa escreve a carga e as anilhas por lado em texto ao lado.
 */
export function BarraMontada({ totalKg, barKg = 20, className }: { totalKg: number; barKg?: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  const r = platesFor(totalKg, barKg);
  let x = 110;
  const anilhas = r.perSide.map((p, i) => {
    const w = LARGURA[p.kg] ?? 8;
    const h = (ALTURA - 8) * p.size;
    const el = (
      <g key={i}>
        <rect x={x} y={MEIO - h / 2} width={w} height={h} rx="2.5" fill={p.color} />
        <rect x={x} y={MEIO - h / 2} width={w} height={h} rx="2.5" fill={`url(#${id}l)`} stroke="rgb(0 0 0 / .45)" strokeWidth="1" />
      </g>
    );
    x += w + 1;
    return el;
  });
  const presilha = x + 1;
  const largura = Math.max(240, presilha + 40);
  return (
    <svg data-plate viewBox={`0 0 ${largura} ${ALTURA}`} className={cx("block", className)} aria-hidden focusable="false">
      <defs>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef1f4" />
          <stop offset=".45" stopColor="#b3b9c0" />
          <stop offset=".55" stopColor="#868d95" />
          <stop offset="1" stopColor="#c9ced4" />
        </linearGradient>
        <linearGradient id={`${id}l`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".28" />
          <stop offset=".35" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".22" />
        </linearGradient>
      </defs>
      {/* Barra (pegada), batente, manga e as anilhas por cima da manga. */}
      <rect x="0" y={MEIO - 4} width="100" height="8" rx="2" fill={`url(#${id}c)`} />
      <rect x="98" y={MEIO - 13} width="11" height="26" rx="2" fill="#5d636a" />
      <rect x="108" y={MEIO - 7} width={largura - 110} height="14" rx="3" fill={`url(#${id}c)`} />
      {anilhas}
      {r.perSide.length ? <rect x={presilha} y={MEIO - 11} width="9" height="22" rx="2" fill="#2a2e34" stroke="rgb(255 255 255 / .18)" strokeWidth="1" /> : null}
    </svg>
  );
}
