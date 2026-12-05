import Link from "next/link";
import { Logo } from "@/components/brand";

/**
 * Menu e rodapé da landing e das páginas legais. As âncoras levam a "/#…": em /privacidade e /termos elas abrem a landing
 * na seção; na própria landing só rolam (rodada 3, R3-9). O link do blog saiu enquanto a main do blog tiver autoria ou
 * credenciais não comprovadas (DECISIONS); volta em 2 linhas se o dono confirmar que o domínio não mostra esse bloco.
 */

export function SiteHeader() {
  return (
    // Redesenho de 05/12: o piso preto da academia (a primeira dobra continua nele). Sólido, sem vidro.
    <header data-surface="dark" className="sticky top-0 z-30 border-b border-white/10 bg-borracha text-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        {/* Alvos de 44 px no celular (RM-17): o logo, "Entrar" e os links do rodapé. */}
        <Link href="/" aria-label="Shape Real — início" className="inline-flex min-h-11 items-center">
          <Logo />
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-6 text-[0.9375rem] font-medium text-chalk/85 md:flex">
          <a href="/#como-funciona" className="hover:underline">
            Como funciona
          </a>
          <a href="/#personal" className="hover:underline">
            Para personais
          </a>
          <a href="/#planos" className="hover:underline">
            Planos
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/entrar" className="hidden h-11 items-center rounded-[6px] px-3 text-[0.9375rem] font-semibold hover:bg-white/10 sm:inline-flex">
            Entrar
          </Link>
          <Link href="/entrar?modo=criar" className="inline-flex min-h-11 items-center whitespace-nowrap rounded-[6px] px-3 text-[0.9375rem] font-semibold text-white ring-1 ring-white/35 hover:bg-white/10 sm:px-4">
            Começar<span className="hidden sm:inline">&nbsp;grátis</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer data-surface="dark" className="bg-borracha text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Logo />
          <p className="mt-2 max-w-sm text-sm text-chalk/70">Ficha de treino montada por regras que você entende e edita, registro de cargas e acompanhamento de personal. Feito no Brasil.</p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-chalk/85">
          <Link href="/privacidade" className="inline-flex min-h-11 min-w-11 items-center hover:underline">
            Privacidade
          </Link>
          <Link href="/termos" className="inline-flex min-h-11 min-w-11 items-center hover:underline">
            Termos
          </Link>
          <Link href="/entrar" className="inline-flex min-h-11 min-w-11 items-center hover:underline">
            Entrar
          </Link>
        </nav>
      </div>
      <p className="mx-auto max-w-6xl border-t border-white/10 px-4 pb-8 pt-5 text-xs text-chalk/60">
        O Shape Real não substitui avaliação médica, de educador físico ou de nutricionista. Em caso de dor, lesão ou condição de saúde, procure um profissional.
      </p>
    </footer>
  );
}
