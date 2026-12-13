import { useId } from "react";
import { cx } from "@/lib/cx";
import type { CorDoTreino } from "@/lib/ui/cor-do-treino";

/**
 * Anilha de competição vista de frente (redesenho "Chão de academia", 13/12): aro de borracha, face na cor do treino,
 * sulco, cubo de aço com furo, a letra do treino e o peso em relevo. Peça desenhada (sem foto), decorativa: a letra e o
 * peso vão sempre escritos fora dela também, então a figura fica escondida do leitor de tela.
 * `data-plate`: a cor é código de anilha, nunca estado (U7 R1).
 */
export function Anilha({
  cor,
  letra,
  comPeso = true,
  className,
}: {
  cor: CorDoTreino;
  letra: string;
  /** Mostra "20 KG" moldado embaixo (some nos tamanhos pequenos). */
  comPeso?: boolean;
  className?: string;
}) {
  const id = useId().replace(/:/g, "");
  const gravada = cor.tinta === "white" ? "rgb(255 255 255 / .92)" : "rgb(20 22 25 / .86)";
  const fonte = { fontFamily: "var(--font-display)", fontWeight: 900 } as const;
  return (
    <svg data-plate viewBox="0 0 200 200" className={cx("block shrink-0", className)} aria-hidden focusable="false">
      <defs>
        <radialGradient id={`${id}f`} cx="38%" cy="30%" r="80%">
          <stop offset="0" stopColor={cor.hex} />
          <stop offset=".62" stopColor={cor.hex} />
          <stop offset="1" stopColor={cor.aro} />
        </radialGradient>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4f6f8" />
          <stop offset=".45" stopColor="#b9bfc6" />
          <stop offset=".55" stopColor="#8d949c" />
          <stop offset="1" stopColor="#dfe3e7" />
        </linearGradient>
        <radialGradient id={`${id}s`} cx="50%" cy="50%" r="50%">
          <stop offset=".86" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".35" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="99" fill={cor.aro} />
      <circle cx="100" cy="100" r="95" fill={`url(#${id}f)`} />
      <circle cx="100" cy="100" r="95" fill={`url(#${id}s)`} />
      <circle cx="100" cy="100" r="86" fill="none" stroke="rgb(0 0 0 / .16)" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="47" fill="none" stroke="rgb(0 0 0 / .3)" strokeWidth="4" />
      <circle cx="100" cy="100" r="44.5" fill="none" stroke="rgb(255 255 255 / .16)" strokeWidth="1" />
      <circle cx="100" cy="100" r="31" fill={`url(#${id}a)`} />
      <circle cx="100" cy="100" r="31" fill="none" stroke="rgb(0 0 0 / .35)" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="25" fill="none" stroke="rgb(0 0 0 / .18)" strokeWidth="1" />
      <circle cx="100" cy="100" r="13.5" fill="#0b0c0d" />
      <circle cx="100" cy="100" r="13.5" fill="none" stroke="rgb(255 255 255 / .35)" strokeWidth="1" />
      <text x="100" y="47" textAnchor="middle" dominantBaseline="central" fontSize="46" fill={gravada} style={fonte}>
        {letra.slice(0, 2).toUpperCase()}
      </text>
      {comPeso ? (
        <text x="100" y="155" textAnchor="middle" dominantBaseline="central" fontSize="19" letterSpacing="1.5" fill={gravada} opacity=".85" style={fonte}>
          {cor.rotulo} KG
        </text>
      ) : null}
    </svg>
  );
}
