"use client";

import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { track } from "@/lib/analytics";

/**
 * Primeira dobra (redesenho de 05/12): o personal é a porta principal (decisão do dono, PRODUCT.md). Uma ação cheia,
 * amarela (anilha de 15) sobre o piso preto; criar o painel e a porta de quem treina sozinho ficam como links.
 * Os mesmos eventos de antes (`where: "hero"`, portas personal, criar_painel e solo).
 */
export function HeroCtas() {
  return (
    <div className="mt-6">
      <Link
        href="/testar"
        className="flex min-h-14 w-full items-center justify-center gap-2 rounded-[6px] bg-plate-yellow px-5 py-3 text-center text-[1.0625rem] font-bold leading-snug text-iron shadow-[0_6px_18px_-8px_rgb(243_185_5/0.55)] transition-colors duration-150 hover:bg-[#ffc81a] active:translate-y-px sm:w-auto sm:px-7"
        onClick={() => track("landing_cta_clicked", { where: "hero", porta: "personal" })}
      >
        Ver o painel com alunos de exemplo
        <ArrowRight className="size-5 shrink-0" aria-hidden />
      </Link>
      <div className="mt-2 flex flex-wrap items-center gap-x-6">
        <Link
          href="/entrar?modo=criar&perfil=personal"
          className="inline-flex min-h-11 items-center text-[0.9375rem] font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
          onClick={() => track("landing_cta_clicked", { where: "hero", porta: "criar_painel" })}
        >
          Criar meu painel agora
        </Link>
        <Link
          href="/entrar?modo=criar"
          className="inline-flex min-h-11 items-center text-[0.9375rem] font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
          onClick={() => track("landing_cta_clicked", { where: "hero", porta: "solo" })}
        >
          Treino sozinho: minha ficha em 1 minuto
        </Link>
      </div>
      <p className="mt-3 max-w-[34rem] text-[0.8125rem] leading-relaxed text-chalk/70">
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
