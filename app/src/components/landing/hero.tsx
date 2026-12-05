"use client";

import { BarraControles, BarraFigura, useBarra } from "@/components/landing/barra-hero";
import { HeroCtas, HeroSolo } from "@/components/landing/hero-ctas";

/**
 * Primeira dobra (redesenho de 05/12). A ordem do HTML é a do celular: título, barra com a leitura, ações, texto,
 * controles da barra, porta solo. A 360 × 740 a barra inteira e a ação principal cabem na primeira tela (MEDIDO na
 * revisão de acabamento). Do lg para cima, uma grade de áreas põe texto e ações à esquerda e a barra à direita,
 * sangrando até a borda da janela (.hero-areas em globals.css).
 *
 * Cada frase do título fica numa linha (nowrap): a troca da fonte de reserva pela de placa não muda a altura.
 * "NUM PAINEL SÓ." a 3,25rem = 310 px (MEDIDO), cabe nos 328 px de 360.
 */
export function Hero() {
  const b = useBarra();
  return (
    <section data-surface="dark" className="relative isolate overflow-hidden bg-borracha text-white">
      <div className="hero-areas mx-auto max-w-6xl px-4 pb-14 pt-7 sm:pt-12 lg:grid lg:grid-cols-2 lg:gap-x-12 lg:pb-24 lg:pt-16">
        <h1 className="display-type text-[3.25rem] sm:text-[5rem] lg:text-[4.5rem] lg:[grid-area:h1] xl:text-[5.25rem]">
          <span className="block whitespace-nowrap">Cada aluno.</span>{" "}
          <span className="block whitespace-nowrap">Cada carga.</span>{" "}
          <span className="block whitespace-nowrap text-plate-yellow">Num painel só.</span>
        </h1>
        <BarraFigura b={b} className="mt-5 lg:mt-0 lg:self-center lg:[grid-area:fig]" />
        <HeroCtas className="mt-6 lg:mt-8 lg:[grid-area:ctas]" />
        <p className="mt-6 max-w-[34rem] text-base leading-relaxed text-chalk/85 sm:text-[1.0625rem] lg:mt-5 lg:[grid-area:p]">
          Ficha de treino para personal: monte, mande pelo WhatsApp e veja quem treinou e quanto levantou. O app lembra cada carga e sugere quando subir o peso.
        </p>
        <BarraControles b={b} className="mt-6 lg:mt-8 lg:self-start lg:[grid-area:ctl]" />
        <HeroSolo className="mt-5 lg:mt-4 lg:[grid-area:solo]" />
      </div>
    </section>
  );
}
