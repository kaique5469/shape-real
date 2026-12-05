"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { PLANS, brl, type PlanDef } from "@/lib/domain/plans";
import { LinkButton, Segmented, cx } from "@/components/ui";
import { track } from "@/lib/analytics";

/**
 * Rótulo honesto do plano anual (rodada 3, R3-9), sem mudar preço: "2 meses grátis" só quando o anual é exatamente
 * 10 mensalidades (hoje, o Personal); senão a economia em reais ("economia de R$ 89,80", hoje o Pro). Conta em
 * centavos (nada de 19,9 × 12 = 238,79999…). null sem anual, sem economia ou no plano grátis.
 */
export function rotuloAnual(p: Pick<PlanDef, "priceMonthly" | "priceYearly">): string | null {
  if (!p.priceYearly || p.priceMonthly <= 0) return null;
  const mensal = Math.round(p.priceMonthly * 100);
  const economia = 12 * mensal - Math.round(p.priceYearly * 100);
  if (economia <= 0) return null;
  if (economia % mensal === 0) {
    const meses = economia / mensal;
    return meses === 1 ? "1 mês grátis" : `${meses} meses grátis`;
  }
  return `economia de ${brl(economia / 100)}`;
}

export function Pricing() {
  const [yearly, setYearly] = useState(true);
  const plans = [PLANS.free, PLANS.pro, PLANS.coach];
  return (
    <div>
      <Segmented
        label="Cobrança"
        value={yearly ? "ano" : "mes"}
        onChange={(v) => setYearly(v === "ano")}
        options={[
          { value: "mes", label: "Mensal" },
          { value: "ano", label: "Anual" },
        ]}
        size="sm"
      />
      {/* Redesenho de 05/12: no celular, uma faixa que rola para o lado (cada plano com 85% da tela) em vez de três cartões
          empilhados (≈1.700 px a menos de página); do lg para cima, as três colunas. */}
      <div className="-mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-3 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-4 lg:overflow-visible lg:px-0 lg:pb-0">
        {plans.map((p) => {
          // O personal é o público principal (PRODUCT.md, 04/12): o destaque é o plano dele.
          const featured = p.id === "coach";
          const monthly = yearly && p.priceYearly ? p.priceYearly / 12 : p.priceMonthly;
          const anual = yearly ? rotuloAnual(p) : null;
          return (
            <div key={p.id} className={cx("flex w-[85%] shrink-0 snap-start flex-col rounded-[10px] border p-6 lg:w-auto", featured ? "border-borracha bg-borracha text-white" : "border-rule-strong bg-paper")} data-surface={featured ? "dark" : undefined}>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="display-type text-[2rem]">{p.name}</h3>
                {featured ? <span className="rounded bg-plate-yellow px-1.5 py-0.5 text-xs font-bold text-iron">Para personais</span> : null}
              </div>
              <p className={cx("mt-1 text-sm", featured ? "text-chalk/75" : "text-steel")}>{p.tagline}</p>
              <p className="mt-5">
                <span className="num display-type text-[3.25rem] leading-none">{p.priceMonthly === 0 ? "R$ 0" : brl(monthly)}</span>
                {p.priceMonthly > 0 ? <span className={cx("text-sm", featured ? "text-chalk/75" : "text-steel")}> /mês</span> : null}
              </p>
              <p className={cx("num mt-1 text-xs", featured ? "text-chalk/75" : "text-steel", yearly ? "min-h-10" : "min-h-5")}>
                {p.priceMonthly > 0 && yearly && p.priceYearly ? `cobrado ${brl(p.priceYearly)} por ano` : p.priceMonthly > 0 ? "cancele quando quiser" : "para sempre"}
                {anual ? <span className={cx("block font-semibold", featured ? "text-white" : "text-iron")}>{anual}</span> : null}
              </p>
              <ul className="mt-5 flex-1 space-y-2.5 text-[0.9375rem]">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <Check className={cx("mt-0.5 size-4 shrink-0", featured ? "text-plate-yellow" : "text-plate-green")} aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
              <LinkButton
                href={p.id === "coach" ? "/entrar?modo=criar&perfil=personal" : "/entrar?modo=criar"}
                variant={featured ? "inverse" : "secondary"}
                className="mt-6 w-full"
                onClick={() => track("landing_cta_clicked", { where: "pricing", porta: p.id === "coach" ? "criar_painel" : "solo", plan: p.id, yearly })}
              >
                {p.id === "free" ? "Começar grátis" : p.id === "pro" ? "Começar e testar o Pro" : "Criar meu painel de personal"}
              </LinkButton>
            </div>
          );
        })}
      </div>
    </div>
  );
}
