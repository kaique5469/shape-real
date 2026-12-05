import { ArrowRight } from "lucide-react";
import { BarraHero } from "@/components/landing/barra-hero";
import { Campo } from "@/components/landing/campo";
import { CtaLink } from "@/components/landing/cta-link";
import { SystemPicker } from "@/components/landing/system-picker";
import { DietDemo } from "@/components/landing/diet-demo";
import { DemoButton } from "@/components/landing/demo-button";
import { HeroCtas } from "@/components/landing/hero-ctas";
import { CoachMock, EvolutionMock, SessionPhone } from "@/components/landing/mocks";
import { Pricing } from "@/components/landing/pricing";
import { SiteFooter, SiteHeader } from "@/components/landing/site-chrome";
import { PLANS } from "@/lib/domain/plans";

const FAQ = [
  {
    q: "É grátis mesmo?",
    a: "Sim. Durante o beta, tudo está liberado de graça para personais e alunos, sem limite de alunos, fichas, fotos ou exportação. Os planos pagos só passam a valer depois do beta, com aviso antes.",
  },
  {
    q: "O app substitui um personal?",
    a: "Não. O app entrega uma ficha montada por regras que você entende e edita, para o seu objetivo, tempo e equipamento, e conduz a progressão de carga. Um personal enxerga técnica, ajusta por lesão e cobra constância — por isso o Shape Real tem uma área inteira para personais acompanharem alunos.",
  },
  {
    q: "Posso usar o sistema de treino que eu gosto?",
    a: "Pode. ABC, ABCD, ABCDE, AB, Upper/Lower, Push/Pull/Legs (3 ou 6 dias), Full Body e Força 5×5. A ficha sai no sistema escolhido, montada por regras que você entende, e você edita qualquer exercício, série, repetição ou carga.",
  },
  {
    q: "Como funciona para o personal?",
    a: "Você cadastra o aluno, monta a ficha e a dieta e toca em “Enviar para o celular do aluno”. Ele recebe um link no WhatsApp, abre no celular dele e passa a treinar pelo app, sem cadastro. No fim de cada treino, ele manda o resultado de volta e você registra no seu painel com um toque: frequência, cargas e relatório de evolução se atualizam sozinhos.",
  },
  {
    q: "Onde ficam meus dados?",
    a: "No seu celular. Só saem quando você manda um link pelo WhatsApp ou, no teste com IA por convite, quando pede uma ficha ou dieta à IA (vão o objetivo, as limitações e as metas, sem nome). Nada de saúde vai para as nossas métricas.",
  },
  {
    q: "Quem vê meus dados de saúde?",
    a: "Medidas, fotos e dieta são dados sensíveis pela LGPD. No beta, tudo fica guardado no seu próprio celular, sem cadastro: só circula o que você mesmo envia pelo WhatsApp (e, no teste com IA por convite, o pedido feito à IA). Você pode exportar um backup, restaurar em outro aparelho ou apagar tudo deste aparelho quando quiser (o que você já mandou pelo WhatsApp fica com quem recebeu).",
  },
  {
    q: "Funciona no celular na academia?",
    a: "Funciona direto no navegador e pode ser instalado na tela inicial como app. A tela de treino foi feita para usar entre as séries: números grandes, timer de descanso automático e cálculo de anilhas por lado.",
  },
];

/** Títulos de seção (redesenho de 05/12): fonte de placa, caixa alta. A 360 px, 2,5rem dá 2 a 4 linhas sem palavra cortada
 *  (MEDIDO pelas larguras da fonte: a palavra mais longa, "FREQUENTES", tem 181 px). */
const H2 = "display-type text-[2.5rem] text-balance [--display-leading:0.98] sm:text-[3.5rem] lg:text-[4.25rem]";

/** Ações cheias sobre os campos de cor: branco é a ação; contorno, a alternativa. 56 px de altura, largura total no celular. */
const BOTAO_BRANCO =
  "inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-[6px] bg-white px-6 py-3 text-center text-[1.0625rem] font-bold leading-snug text-iron transition-colors duration-150 hover:bg-chalk active:translate-y-px sm:w-auto";
const BOTAO_CONTORNO =
  "inline-flex min-h-14 w-full items-center justify-center rounded-[6px] px-6 py-3 text-center text-[1.0625rem] font-bold leading-snug text-white ring-2 ring-inset ring-white/70 transition-colors duration-150 hover:bg-white/10 active:translate-y-px sm:w-auto";

/** Marcador de lista: um quadrado na cor de uma anilha (no lugar de ícone). */
function Marca({ cor }: { cor: string }) {
  return <span aria-hidden className={`mt-[0.4em] size-2.5 shrink-0 rounded-[2px] ${cor}`} />;
}

export default function Landing() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Shape Real",
    applicationCategory: "HealthApplication",
    operatingSystem: "Web, Android, iOS",
    inLanguage: "pt-BR",
    description: "Ficha de treino montada por regras que você entende e edita, registro de cargas, evolução, dieta e área para personal trainers.",
    offers: [PLANS.free, PLANS.pro, PLANS.coach].map((p) => ({ "@type": "Offer", name: p.name, price: p.priceMonthly.toFixed(2), priceCurrency: "BRL" })),
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <SiteHeader />
      <main id="conteudo">
        {/* Primeira dobra: o piso preto e a barra carregando para a próxima carga do aluno. Cada frase do título fica numa
            linha (nowrap): a troca da fonte de reserva pela de placa não muda a altura. "NUM PAINEL SÓ." a 3,25rem = 310 px
            (MEDIDO), cabe nos 328 px de 360. */}
        <section data-surface="dark" className="relative isolate overflow-hidden bg-iron text-white">
          <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-x-12 gap-y-6 px-4 pb-14 pt-7 sm:pt-12 lg:grid-cols-2 lg:items-center lg:pb-24 lg:pt-16">
            <div>
              <h1 className="display-type text-[3.25rem] sm:text-[5rem] lg:text-[4.5rem] xl:text-[5.25rem]">
                <span className="block whitespace-nowrap">Cada aluno.</span>{" "}
                <span className="block whitespace-nowrap">Cada carga.</span>{" "}
                <span className="block whitespace-nowrap text-plate-yellow">Num painel só.</span>
              </h1>
              <p className="mt-4 max-w-[34rem] text-base leading-relaxed text-chalk/85 sm:mt-5 sm:text-[1.0625rem]">
                Ficha de treino para personal: monte, mande pelo WhatsApp e veja quem treinou e quanto levantou. O app lembra cada carga e sugere quando subir o peso.
              </p>
              <HeroCtas />
            </div>
            <BarraHero />
          </div>
        </section>

        {/* 10 kg · verde: o sistema de treino */}
        <Campo anilha={10} id="como-funciona">
          <div className="mx-auto max-w-6xl px-4 py-16 lg:py-24">
            <div className="max-w-3xl">
              <h2 className={H2}>Escolha o sistema. A ficha sai pronta.</h2>
              <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed">
                Objetivo, nível, dias, tempo, equipamento e dores do aluno: a ficha sai montada por regras que você entende e edita, exercício por exercício.
              </p>
            </div>
            <div className="mt-10">
              <SystemPicker />
            </div>
          </div>
        </Campo>

        {/* 15 kg · amarelo: o aluno no celular, entre as séries */}
        <Campo anilha={15}>
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20 lg:py-24">
            <div>
              <h2 className={H2}>Mande pelo WhatsApp. O&nbsp;aluno treina sem cadastro.</h2>
              <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed">O aluno abre o link no celular e treina pela ficha que você montou, entre uma série e outra.</p>
              <dl className="mt-8 grid gap-x-10 gap-y-6 border-t-2 border-iron pt-6 sm:grid-cols-2">
                {[
                  ["A última vez na tela", "Carga e repetições do treino anterior ao lado de cada exercício. Nada de lembrar de cabeça."],
                  ["Quando subir o peso", "Bateu o topo da faixa em todas as séries? O app sugere a próxima carga. Falhou? Sugere ajustar."],
                  ["Descanso automático", "Marcou a série, o timer começa e avisa na tela quando é hora de voltar."],
                  ["Anilhas por lado", "Digite 82,5 kg e veja exatamente o que colocar em cada lado da barra."],
                ].map(([t, d]) => (
                  <div key={t}>
                    <dt className="display-type text-[1.75rem]">{t}</dt>
                    <dd className="mt-1.5 text-[0.9375rem] leading-relaxed">{d}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <SessionPhone />
          </div>
        </Campo>

        {/* 20 kg · azul: o painel do personal */}
        <Campo anilha={20} id="personal">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-[minmax(0,1fr)_1.15fr] lg:py-24">
            <div>
              <h2 className={H2}>Personal: todos os alunos num painel só.</h2>
              <p className="mt-4 text-[1.0625rem] leading-relaxed">
                Envie ficha e dieta pelo app. Depois do treino, o aluno devolve o resultado pelo WhatsApp e você vê quem treinou, quanto levantou e quem está sem dar notícias.
              </p>
              <ul className="mt-7 space-y-3 text-[0.9375rem] leading-snug">
                {[
                  "Ficha e dieta chegam ao aluno por link no WhatsApp",
                  "Ficha montada por regras que você entende e edita — você revisa e envia",
                  "Painel com os treinos devolvidos e alerta de quem está sem notícias",
                  "Alunos usam recursos Pro sem pagar",
                ].map((t) => (
                  <li key={t} className="flex gap-3">
                    <Marca cor="bg-plate-yellow" />
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <CtaLink href="/entrar?modo=criar&perfil=personal" where="personal" porta="criar_painel" className={BOTAO_BRANCO}>
                  Criar meu painel de personal
                  <ArrowRight className="size-5 shrink-0" aria-hidden />
                </CtaLink>
                <DemoButton role="coach" variant="ghost" size="lg" className="w-full !text-white ring-2 ring-inset ring-white/70 hover:!bg-white/10 sm:w-auto">
                  Ver painel de exemplo
                </DemoButton>
              </div>
            </div>
            <CoachMock />
          </div>
        </Campo>

        {/* Evolução */}
        <section className="bg-paper">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-[minmax(0,1fr)_1.1fr] lg:py-24">
            <div>
              <h2 className={H2}>Evolução que dá para ver, não só sentir.</h2>
              <p className="mt-4 text-[1.0625rem] leading-relaxed text-steel">
                Cada série vira dado: força estimada por exercício, volume semanal, recordes, peso, medidas e fotos lado a lado. Exporte tudo para Excel quando quiser.
              </p>
              <ul className="mt-7 space-y-3 text-[0.9375rem] leading-snug">
                {["1RM estimado e recordes por exercício", "Fotos de frente, lado e costas com comparação", "Planilha completa no formato do Excel brasileiro"].map((t) => (
                  <li key={t} className="flex gap-3">
                    <Marca cor="bg-plate-blue" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <EvolutionMock />
          </div>
        </section>

        {/* Dieta */}
        <section className="border-t-4 border-iron bg-chalk">
          <div className="mx-auto max-w-6xl px-4 py-16 lg:py-24">
            <div className="max-w-3xl">
              <h2 className={H2}>Escreva o que comeu como no WhatsApp.</h2>
              <p className="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-steel">
                O app estima e mostra o que conferir. As metas de calorias e proteína também são calculadas pelo app. Teste aqui:
              </p>
            </div>
            <div className="mt-8">
              <DietDemo />
            </div>
          </div>
        </section>

        {/* Planos: só valem depois do beta */}
        <section id="planos" className="border-t-4 border-iron bg-paper">
          <div className="mx-auto max-w-6xl px-4 py-16 lg:py-24">
            <h2 className={H2}>Depois do beta</h2>
            <p className="mt-3 max-w-2xl text-[1.0625rem] leading-relaxed text-steel">
              Registro de treino ilimitado e cópia de segurança em todos os planos. Os pagos liberam fichas e fotos ilimitadas, planilha e a área do personal.
            </p>
            <p className="mt-5 max-w-2xl rounded-[6px] bg-plate-yellow px-4 py-3 text-[0.9375rem] leading-relaxed text-iron">
              <strong>Beta aberto:</strong> enquanto o app está em teste, todos os recursos estão liberados de graça. Os preços abaixo valem só depois do beta, com aviso antes.
            </p>
            <div className="mt-8">
              <Pricing />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t-4 border-iron bg-chalk">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-[minmax(0,1fr)_2fr] lg:gap-10 lg:py-24">
            <h2 className={H2}>Perguntas frequentes</h2>
            <div className="ruled border-y border-rule">
              {FAQ.map((f) => (
                // RM-17: o resumo vira alvo de 44 px; os 8 px a mais em cima e embaixo saem do espaço do item (py-4 → py-2 e pb-2 na
                // resposta), e a altura de cada pergunta não muda.
                <details key={f.q} className="group py-2">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-[1.0625rem] font-semibold">
                    {f.q}
                    <span className="display-type text-[1.75rem] text-plate-red transition-transform group-open:rotate-45" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="mt-0.5 max-w-[65ch] pb-2 leading-relaxed text-steel">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 25 kg · vermelho: o fechamento. A 360 px, 2,25rem dá 3 linhas (MEDIDO: "O PRÓXIMO TREINO JÁ / COMEÇA COM A CARGA /
            DA ÚLTIMA VEZ.", a mais longa com 302 px). */}
        <Campo anilha={25}>
          <div className="mx-auto max-w-6xl px-4 py-16 text-center lg:py-24">
            <h2 className="display-type mx-auto max-w-4xl text-[2.25rem] text-balance [--display-leading:0.98] sm:text-[4rem] lg:text-[5rem]">O próximo treino já começa com a carga da última vez.</h2>
            <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
              <CtaLink href="/entrar?modo=criar&perfil=personal" where="final" porta="criar_painel" className={BOTAO_BRANCO}>
                Criar meu painel grátis
                <ArrowRight className="size-5 shrink-0" aria-hidden />
              </CtaLink>
              <CtaLink href="/testar" where="final" porta="personal" className={BOTAO_CONTORNO}>
                Ver o painel de exemplo
              </CtaLink>
            </div>
            <CtaLink
              href="/entrar?modo=criar"
              where="final"
              porta="solo"
              className="mt-4 inline-flex min-h-11 items-center text-[0.9375rem] font-semibold underline decoration-white/50 underline-offset-4 hover:decoration-white"
            >
              Treino sozinho: minha ficha em 1 minuto
            </CtaLink>
          </div>
        </Campo>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([jsonLd, faqLd]) }} />
    </>
  );
}
