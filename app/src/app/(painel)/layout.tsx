"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { CalendarCheck, ClipboardList, LineChart, Salad, UserRound, Users } from "lucide-react";
import { Logo } from "@/components/brand";
import { OfflineBar } from "@/components/pwa";
import { Skeleton, cx } from "@/components/ui";
import { ActingStrip, TesterStrip } from "@/components/tester";
import { useApp } from "@/lib/app-context";
import { desvioDoPainel, papelErrado } from "@/lib/destino-inicial";

const ATHLETE_NAV = [
  { href: "/hoje", label: "Hoje", icon: CalendarCheck },
  { href: "/treinos", label: "Treinos", icon: ClipboardList },
  { href: "/evolucao", label: "Evolução", icon: LineChart },
  { href: "/dieta", label: "Dieta", icon: Salad },
  { href: "/conta", label: "Conta", icon: UserRound },
];
const COACH_NAV = [
  { href: "/alunos", label: "Alunos", icon: Users },
  { href: "/treinos", label: "Modelos", icon: ClipboardList },
  { href: "/conta", label: "Conta", icon: UserRound },
];

/**
 * Primeira decisão do painel desde o carregamento completo da página (M-B, RM-09). O módulo é avaliado de novo a cada
 * carregamento completo e nunca numa navegação interna: o desvio dessa primeira vez é `location.replace` (o service
 * worker serve a tela certa da cópia guardada), e daí em diante `router.replace`, com os 900 ms da troca de visão.
 */
let primeiraDoCarregamento = true;

export default function PainelLayout({ children }: { children: ReactNode }) {
  const { ready, user, isDemo, isTester, plan, signOut, mode } = useApp();
  const pathname = usePathname();
  const router = useRouter();

  const focus = pathname.startsWith("/sessao");
  const wrongRole = papelErrado(user, pathname);
  const temUser = Boolean(user);
  const role = user?.role;
  const onboarded = Boolean(user?.onboarded);

  // Sem perfil (quem entrou pelo link de teste volta para o ambiente de teste, nunca para a tela de entrar), sem
  // onboarding ou na tela do outro papel (ex.: botão voltar depois de "ver como aluno"). A regra é uma só
  // (destino-inicial.ts). O pathname entra só pelo `wrongRole`: a espera não recomeça a cada troca de tela.
  useEffect(() => {
    if (!ready) return;
    const primeira = primeiraDoCarregamento;
    primeiraDoCarregamento = false;
    const desvio = desvioDoPainel({
      user: temUser && role ? { role, onboarded } : null,
      isTester,
      telaDoOutroPapel: wrongRole,
      primeiraDoCarregamento: primeira,
    });
    if (desvio.como === "nenhum") return;
    if (desvio.como === "carregamento") {
      window.location.replace(desvio.destino);
      return;
    }
    if (!desvio.esperaMs) {
      router.replace(desvio.destino);
      return;
    }
    const t = setTimeout(() => router.replace(desvio.destino), desvio.esperaMs);
    return () => clearTimeout(t);
  }, [ready, temUser, role, onboarded, isTester, wrongRole, router]);

  if (!ready || !user || !user.onboarded || wrongRole) {
    return (
      <div data-tema="chao" className="mx-auto max-w-5xl space-y-4 px-safe py-10" aria-busy="true" aria-label="Carregando">
        <Skeleton className="h-10 w-56" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  const nav = user.role === "coach" ? COACH_NAV : ATHLETE_NAV;
  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <div data-tema="chao" className="min-h-dvh">
      <OfflineBar cloud={mode === "supabase"} />
      {!focus && isTester ? <TesterStrip /> : null}
      {!focus ? <ActingStrip /> : null}
      {isDemo && !isTester ? (
        <div data-surface="amarelo" className="no-print flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-warn-fill px-4 py-2 text-center text-sm font-semibold text-carvao">
          Demonstração com dados fictícios.
          <button
            onClick={async () => {
              await signOut();
              router.push("/entrar?modo=criar");
            }}
            className="inline-flex items-center underline underline-offset-2 pointer-coarse:-my-2 pointer-coarse:min-h-11"
          >
            Criar minha conta grátis
          </button>
        </div>
      ) : null}

      {focus ? (
        children
      ) : (
        <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:bg-[linear-gradient(to_right,var(--color-borracha)_15rem,transparent_15rem)]">
          {/* Moldura em borracha (fase 2 do redesenho, 11/12): o piso preto da academia em volta das folhas de papel. */}
          <aside data-surface="dark" className="no-print sticky top-0 hidden h-dvh flex-col bg-borracha px-3 py-5 text-white lg:flex">
            <Link href={nav[0]!.href} className="inline-flex min-h-11 items-center px-2">
              <Logo />
            </Link>
            <nav aria-label="Navegação do app" className="mt-8 flex flex-col gap-0.5">
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active(n.href) ? "page" : undefined}
                  className={cx(
                    "flex min-h-11 items-center gap-3 rounded-[6px] px-3 py-2.5 text-[0.9375rem] font-semibold transition-colors duration-150",
                    active(n.href) ? "bg-plate-yellow text-carvao" : "text-chalk/80 hover:bg-white/10 hover:text-white",
                  )}
                >
                  <n.icon className="size-[1.15rem]" aria-hidden />
                  {n.label}
                </Link>
              ))}
            </nav>
            <div className="mt-auto rounded-[6px] px-3 py-3 ring-1 ring-inset ring-white/15">
              <p className="truncate text-sm font-semibold text-white">{user.name}</p>
              <p className="text-xs text-chalk/70">{user.role === "coach" ? "Personal" : "Aluno"} · {isTester ? "teste com tudo liberado" : `plano ${plan === "free" ? "Grátis" : plan === "pro" ? "Pro" : "Personal"}`}</p>
            </div>
          </aside>

          <div className="min-w-0">
            {/* px-safe no lugar do px-4 (RM-25): deitado, com o recorte do iPhone, logo e nome saem de baixo dele. */}
            <header data-surface="dark" className="no-print sticky top-0 z-20 flex h-14 items-center justify-between border-b border-white/10 bg-borracha px-safe text-white lg:hidden">
              {/* Alvo de 44 px (U8 3.5): o logo é link para o início. */}
              <Link href={nav[0]!.href} className="inline-flex min-h-11 items-center">
                <Logo />
              </Link>
              <span className="max-w-[45%] truncate text-sm font-semibold text-chalk/75">{user.name.split(" ")[0]}</span>
            </header>
            {/* Fim do conteúdo acima da navegação inferior também com a área segura do iPhone (U8 3.3); laterais com o recorte (RM-25). */}
            <main className="mx-auto max-w-5xl px-safe pb-[calc(7rem+env(safe-area-inset-bottom))] pt-6 lg:px-8 lg:pb-12 lg:pt-10">{children}</main>
          </div>

          {/* Laterais só com a área segura (RM-25): em pé ela é 0 e o menu fica igual; deitado, os itens saem do recorte. */}
          <nav
            aria-label="Navegação do app"
            data-bottom-nav
            data-surface="dark"
            className="no-print fixed inset-x-0 bottom-0 z-30 grid border-t border-white/10 bg-borracha pb-[env(safe-area-inset-bottom)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)] lg:hidden"
            style={{ gridTemplateColumns: `repeat(${nav.length}, minmax(0, 1fr))` }}
          >
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-current={active(n.href) ? "page" : undefined}
                className={cx("flex flex-col items-center gap-0.5 py-2.5 text-[0.6875rem] font-semibold", active(n.href) ? "text-white" : "text-chalk/70")}
              >
                <span className={cx("grid h-7 w-12 place-items-center rounded-full transition-colors duration-150", active(n.href) && "bg-plate-yellow text-carvao")}>
                  <n.icon className="size-[1.15rem]" aria-hidden />
                </span>
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
