import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

/**
 * Campo de anilha (redesenho de 05/12): uma seção inteira na cor de uma anilha de competição, com o número moldado ao
 * fundo, como na borracha. A página desce 10 → 15 → 20 → 25: cada etapa do personal pesa mais, até o fechamento.
 * Texto: branco no verde (4,77:1), no azul (6,4:1) e no vermelho (5,2:1); iron no amarelo (10,2:1). O número moldado é
 * decorativo (aria-hidden) e mais escuro que o campo: onde passa por baixo do texto, o contraste só aumenta.
 */
const CAMPO = {
  10: { bg: "bg-plate-green", texto: "text-white", molde: "text-[#0e7136]", superficie: "dark" },
  15: { bg: "bg-plate-yellow", texto: "text-iron", molde: "text-[#e2ab00]", superficie: "amarelo" },
  20: { bg: "bg-plate-blue", texto: "text-white", molde: "text-[#1a45b8]", superficie: "dark" },
  25: { bg: "bg-plate-red", texto: "text-white", molde: "text-[#bd1f18]", superficie: "dark" },
} as const;

export type Anilha = keyof typeof CAMPO;

export function Campo({ anilha, id, className, children, label }: { anilha: Anilha; id?: string; className?: string; children: ReactNode; label?: string }) {
  const c = CAMPO[anilha];
  return (
    <section id={id} aria-label={label} data-surface={c.superficie} className={cx("relative isolate overflow-hidden", c.bg, c.texto, className)}>
      <span aria-hidden className={cx("display-type pointer-events-none absolute -right-3 -top-6 -z-10 select-none text-[12rem] leading-none sm:-top-10 sm:text-[20rem] lg:text-[26rem]", c.molde)}>
        {anilha}
      </span>
      {children}
    </section>
  );
}
