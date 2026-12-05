"use client";

import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { track } from "@/lib/analytics";

/**
 * Primeira dobra (redesenho de 05/12): o personal é a porta principal (decisão do dono, PRODUCT.md). Uma ação cheia,
 * amarela (anilha de 15) sobre o piso preto; criar o painel é a segunda ação, de contorno; a porta de quem treina
 * sozinho fica como link logo abaixo; as garantias ficam no fim (HeroSolo). Os mesmos eventos de antes
 * (`where: "hero"`, portas personal, criar_painel e solo).
 */
export function HeroCtas({ className }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className ?? ""}`}>
      <Link
        href="/testar"
        className="flex min-h-14 w-full items-center justify-center gap-2 rounded-[6px] bg-plate-yellow px-5 py-3 text-center text-[1.0625rem] font-bold leading-snug text-iron transition-colors duration-150 hover:bg-[#ffc81a] active:translate-y-px sm:w-auto sm:px-7"
        onClick={() => track("landing_cta_clicked", { where: "hero", porta: "personal" })}
      >
        Ver o painel com alunos de exemplo
        <ArrowRight className="size-5 shrink-0" aria-hidden />
      </Link>
      <Link
        href="/entrar?modo=criar&perfil=personal"
        className="flex min-h-12 w-full items-center justify-center rounded-[6px] px-5 py-2.5 text-center text-base font-bold leading-snug text-white ring-2 ring-inset ring-white/70 transition-colors duration-150 hover:bg-white/10 active:translate-y-px sm:min-h-14 sm:w-auto"
        onClick={() => track("landing_cta_clicked", { where: "hero", porta: "criar_painel" })}
      >
        Criar meu painel agora
      </Link>
      {/* A porta de quem treina sozinho fica na primeira tela do celular (revisão de acabamento, R1). */}
      <Link
        href="/entrar?modo=criar"
        className="inline-flex min-h-11 items-center self-start text-[0.9375rem] font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white sm:basis-full"
        onClick={() => track("landing_cta_clicked", { where: "hero", porta: "solo" })}
      >
        Treino sozinho: minha ficha em 1 minuto
      </Link>
    </div>
  );
}

/** As garantias, no fim da primeira dobra. */
export function HeroSolo({ className }: { className?: string }) {
  return (
    <div className={className}>
      <p className="max-w-[34rem] text-[0.8125rem] leading-relaxed text-chalk/70">
        {/* Cada garantia inteira numa linha, com o "·" no fim da anterior: nenhuma linha começa com o separador. */}
        {["Sem cadastro", "abre pelo link do WhatsApp", "funciona sem internet depois de aberto uma vez", "grátis no beta"].map((t, i, a) => (
          <Fragment key={t}>
            <span className="whitespace-nowrap">{i < a.length - 1 ? `${t} ·` : t}</span>
            {i < a.length - 1 ? " " : null}
          </Fragment>
        ))}
      </p>
    </div>
  );
}
