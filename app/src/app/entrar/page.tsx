"use client";

import Link from "next/link";
import { Suspense, useEffect, useId, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Dumbbell, Mail, Users } from "lucide-react";
import { Logo } from "@/components/brand";
import { Alert, Button, Field, Input, Segmented, Skeleton, cx } from "@/components/ui";
import { DemoButton } from "@/components/landing/demo-button";
import { ColarLink } from "@/components/colar-link";
import { RestoreBackupButton } from "@/components/backup-restore";
import { useApp } from "@/lib/app-context";
import { supabaseConfigured } from "@/lib/data/cloud-config";
import { track } from "@/lib/analytics";
import { destinoInicial } from "@/lib/destino-inicial";
import { gravarConvite } from "@/lib/flags";
import { linhaDoPerfil, rotuloContinuarComo, textoUltimoUso } from "@/lib/domain/link-identity";
import type { Role } from "@/lib/domain/types";
import { perfisNesteAparelho, type PerfilDeEntrada } from "@/lib/perfis-neste-aparelho";

/** Texto do aviso do beta sem nuvem: o mesmo no esqueleto e no formulário (o esqueleto não pode dizer outra coisa). */
const AVISO_LOCAL = "Seus dados ficam salvos neste aparelho. Faça uma cópia de segurança em Conta para levar a outro celular.";

/**
 * A moldura (logo, marco principal e o painel da direita) não depende do endereço e sai pronta no HTML do servidor. Só o
 * miolo lê `?modo` e `?perfil` (useSearchParams) e por isso é desenhado no navegador; enquanto isso, o esqueleto
 * (M-B, RM-08: antes, sem fallback, a página chegava vazia e o FCP era o LCP, ~2,2 s).
 */
export default function EntrarPage() {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_1.1fr]">
      <div className="flex flex-col px-5 py-6 sm:px-10">
        {/* RM-17: 44 px de altura (eram 35) e só a largura do logo (antes, a linha inteira levava ao início). */}
        <Link href="/" aria-label="Voltar ao início" className="inline-flex min-h-11 items-center self-start">
          <Logo />
        </Link>
        {/* R3-20 (correção da revisão): marco principal para o leitor de tela; o logo fica fora, como cabeçalho. */}
        {/* Correção da revisão da M-B: do topo no celular (como o /abrir no RM-16); centralizado, a troca do esqueleto pelo
            formulário (de altura diferente, com letra grande ou com os perfis) mexia no conteúdo todo. */}
        <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-start py-10 sm:justify-center">
          <Suspense fallback={<EsqueletoEntrar />}>
            <Entrar />
          </Suspense>
        </main>
      </div>

      <aside className="relative hidden overflow-hidden bg-iron text-chalk lg:block" aria-hidden>
        <div className="absolute inset-0 grid grid-cols-[repeat(12,1fr)] opacity-[0.07]">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="border-r border-chalk" />
          ))}
        </div>
        <div className="relative flex h-full flex-col justify-end p-12">
          <p className="plate-type text-[3.2rem] leading-[0.95]">
            50 → <span data-brand className="text-brand">52,5</span>
            <span className="unidade text-2xl"> kg</span>
          </p>
          <p className="mt-4 max-w-sm text-lg text-chalk/70">Toda semana um pouco mais. O Shape Real lembra a carga e avisa quando subir.</p>
          <div className="mt-10 flex gap-2">
            {["var(--plate-red)", "var(--plate-blue)", "var(--plate-yellow)", "var(--plate-green)", "var(--plate-white)"].map((c, i) => (
              <span key={c} className="rounded-full ring-1 ring-black/20" style={{ background: c, width: 64 - i * 8, height: 64 - i * 8, alignSelf: "center" }} />
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

/**
 * Esqueleto do /entrar (RM-08), no HTML do servidor. Nenhum campo nem botão de verdade: ele é descartado quando o
 * formulário monta, e o que alguém digitasse aqui se perderia. Mesma estrutura e altura do formulário com ?modo=criar
 * (a entrada mais comum, pelos botões da página inicial). Título e texto de apoio ficam em esqueleto em todo modo
 * (correção da revisão da M-B): "Comece agora" é errado para quem volta depois de "Sair" (perfis neste aparelho) e para
 * quem tem sessão aberta e só passa por aqui; o aviso do beta sem nuvem é verdade em todo estado local e segura o texto
 * no HTML (FCP). No beta local, o formulário também espera os perfis serem lidos (`Entrar`).
 */
function EsqueletoEntrar() {
  const local = !supabaseConfigured();
  return (
    <div aria-busy="true" data-esqueleto="entrar">
      <Skeleton className="h-10 w-48" />
      <Skeleton className="mt-2 h-12 w-72 max-w-full" />
      {local ? null : <Skeleton className="mt-6 h-11" />}
      <div className="mt-6 space-y-4">
        {/* "Como você vai usar": rótulo e os dois cartões (Eu treino / Sou personal). */}
        <div>
          <Skeleton className="mb-1.5 h-5 w-36" />
          <div className="grid grid-cols-2 gap-2">
            <Skeleton className="h-[6.5rem]" />
            <Skeleton className="h-[6.5rem]" />
          </div>
        </div>
        {/* "Seu nome" (e, com a nuvem, e-mail e senha). */}
        <div>
          <Skeleton className="mb-1.5 h-5 w-24" />
          <Skeleton className="h-11" />
        </div>
        {local ? (
          <Alert tone="info">{AVISO_LOCAL}</Alert>
        ) : (
          <>
            <div>
              <Skeleton className="mb-1.5 h-5 w-16" />
              <Skeleton className="h-11" />
            </div>
            <div>
              <Skeleton className="mb-1.5 h-5 w-16" />
              <Skeleton className="h-11" />
            </div>
          </>
        )}
        <Skeleton className="h-14" />
        {/* Termos (só no modo criar, que é a altura de referência). */}
        <Skeleton className="h-8" />
      </div>
      {local ? (
        // "Colar aqui" e "Restaurar cópia" com o texto de apoio.
        <div className="mt-5 space-y-1">
          <Skeleton className="h-11 w-64 max-w-full" />
          <Skeleton className="h-11 w-56 max-w-full" />
          <Skeleton className="h-10" />
        </div>
      ) : null}
      <div className="mt-8 border-t border-rule pt-6">
        <p className="text-sm font-semibold">Quer só dar uma olhada?</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Skeleton className="h-11 w-44" />
          <Skeleton className="h-11 w-48" />
        </div>
      </div>
    </div>
  );
}

function Entrar() {
  const params = useSearchParams();
  const router = useRouter();
  const { ready, user, isTester, mode: modoDoApp, cloudAvailable, signInPassword, signUpPassword, sendMagicLink, startLocal } = useApp();
  const [mode, setMode] = useState<"entrar" | "criar">(params.get("modo") === "criar" ? "criar" : "entrar");
  const [role, setRole] = useState<Role>(params.get("perfil") === "personal" ? "coach" : "athlete");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  /** "Perfis neste aparelho" (R3-1, modo local): lidos do aparelho depois de montar; null enquanto não leu. */
  const [perfis, setPerfis] = useState<PerfilDeEntrada[] | null>(null);
  const local = !cloudAvailable && modoDoApp === "local";

  useEffect(() => {
    if (!ready || !user) return;
    let pending: string | null = null;
    try {
      pending = localStorage.getItem("sr:invite");
    } catch {}
    // O convite pendente vem antes; o resto é a regra única de destino (sem onboarding → /onboarding; personal → /alunos;
    // aluno → /hoje), a mesma do /inicio e do painel.
    if (pending && user.onboarded && user.role === "athlete") router.replace(`/convite/${pending}`);
    else router.replace(destinoInicial({ user, isTester }));
  }, [ready, user, isTester, router]);

  useEffect(() => {
    if (mode === "criar") track("signup_started", { role });
  }, [mode, role]);

  // Convite do questionário (`?beta=questionario`): só faz diferença quando a chave não está ligada para todos.
  useEffect(() => gravarConvite(location.search), []);

  // Quem tocou em "Sair" volta aqui: os perfis deste aparelho continuam (só os de entrada, sem dado de saúde).
  useEffect(() => {
    if (!ready || user || !local) return;
    let vivo = true;
    perfisNesteAparelho()
      .then((lista) => vivo && setPerfis(lista))
      .catch(() => vivo && setPerfis([]));
    return () => {
      vivo = false;
    };
  }, [ready, user, local]);
  const comPerfis = local && Boolean(perfis?.length);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setBusy(true);
    try {
      if (!cloudAvailable) {
        await startLocal(name, role);
        router.push("/onboarding");
        return;
      }
      if (mode === "entrar") {
        await signInPassword(email.trim(), password);
      } else {
        if (password.length < 8) throw new Error("Use pelo menos 8 caracteres na senha.");
        const r = await signUpPassword(name.trim(), email.trim(), password, role);
        if (r.needsConfirmation) setInfo(`Enviamos um link de confirmação para ${email}. Abra no celular para entrar.`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Algo deu errado. Tente de novo.");
    } finally {
      setBusy(false);
    }
  }

  async function magic() {
    setError(null);
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Digite seu e-mail para receber o link.");
    setBusy(true);
    try {
      await sendMagicLink(email.trim());
      setInfo(`Link de acesso enviado para ${email}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível enviar.");
    } finally {
      setBusy(false);
    }
  }

  // Correção da revisão da M-B: no beta local, o formulário só monta com os "Perfis neste aparelho" já lidos. Antes ele
  // aparecia sem eles e a lista entrava por cima, empurrando o formulário ~270 px (CLS 0,27 a 320 px, MEDIDO): o toque
  // mirado num cartão caía em "Continuar como…". Com sessão aberta (indo para a tela dela), também o esqueleto.
  if (local && (!ready || user || perfis === null)) return <EsqueletoEntrar />;

  return (
    <>
      {cloudAvailable ? (
        <>
          <h1 className="plate-type text-[2rem] leading-tight">{mode === "criar" ? "Crie sua conta" : "Entrar"}</h1>
          <p className="mt-2 text-steel">{mode === "criar" ? "Grátis, sem cartão. Leva menos de um minuto." : "Bom te ver de volta. Bora treinar."}</p>
        </>
      ) : comPerfis && perfis ? (
        // R3-1: quem já usa o app neste celular continua de onde parou; começar outro perfil fica logo abaixo.
        <>
          <h1 className="plate-type text-[2rem] leading-tight">Entrar</h1>
          <p className="mt-2 text-steel">Seus dados continuam neste celular. Escolha o seu perfil ou comece outro.</p>
          <PerfisNesteAparelho perfis={perfis} />
          <h2 className="mt-8 border-t border-rule pt-6 text-lg font-bold">Começar outro perfil</h2>
        </>
      ) : (
        // Beta sem login: não há conta para criar, como promete a landing.
        <>
          <h1 className="plate-type text-[2rem] leading-tight">Comece agora</h1>
          <p className="mt-2 text-steel">Sem cadastro: seus dados ficam neste celular. Leva menos de um minuto.</p>
        </>
      )}

      {cloudAvailable ? (
        <div className="mt-6">
          <Segmented
            label="Entrar ou criar conta"
            value={mode}
            onChange={setMode}
            size="sm"
            options={[
              { value: "entrar", label: "Já tenho conta" },
              { value: "criar", label: "Criar conta" },
            ]}
          />
        </div>
      ) : null}

      <form onSubmit={submit} className={cx("space-y-4", comPerfis ? "mt-4" : "mt-6")} noValidate>
        {mode === "criar" || !cloudAvailable ? (
          <>
            <fieldset>
              <legend className="mb-1.5 text-sm font-semibold">Como você vai usar</legend>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ["athlete", Dumbbell, "Eu treino", "Sozinho ou com personal"],
                    ["coach", Users, "Sou personal", "Acompanho alunos"],
                  ] as const
                ).map(([value, Icon, t, d]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRole(value)}
                    aria-pressed={role === value}
                    className={cx("rounded-[8px] border p-3 text-left transition-colors", role === value ? "border-iron bg-iron text-chalk" : "border-rule-strong bg-paper hover:border-iron")}
                  >
                    <Icon className="size-5" aria-hidden />
                    <span className="mt-2 block font-bold">{t}</span>
                    <span className={cx("block text-xs", role === value ? "text-chalk/70" : "text-steel")}>{d}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <Field label="Seu nome">
              <Input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required placeholder="Como quer ser chamado" />
            </Field>
          </>
        ) : null}

        {cloudAvailable ? (
          <>
            <Field label="E-mail">
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" inputMode="email" required />
            </Field>
            <Field label="Senha" hint={mode === "criar" ? "Mínimo de 8 caracteres." : undefined}>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete={mode === "criar" ? "new-password" : "current-password"} required />
            </Field>
          </>
        ) : (
          <Alert tone="info">{AVISO_LOCAL}</Alert>
        )}

        {error ? <Alert tone="error">{error}</Alert> : null}
        {info ? <Alert tone="done">{info}</Alert> : null}

        <Button type="submit" size="lg" className="w-full" loading={busy} disabled={!cloudAvailable && !name.trim()}>
          {!cloudAvailable ? "Começar agora" : mode === "criar" ? "Criar conta grátis" : "Entrar"}
        </Button>
        {cloudAvailable && mode === "entrar" ? (
          <Button type="button" variant="ghost" className="w-full" onClick={magic} disabled={busy} icon={<Mail className="size-4" />}>
            Receber link de acesso por e-mail
          </Button>
        ) : null}
        {mode === "criar" ? (
          <p className="text-xs text-steel">
            Ao continuar você aceita os{" "}
            <Link href="/termos" className="underline">
              termos
            </Link>{" "}
            e a{" "}
            <Link href="/privacidade" className="underline">
              política de privacidade
            </Link>
            .
          </p>
        ) : null}
      </form>

      {/* Beta sem login: quem troca de celular restaura a cópia; quem abriu o app da tela de início cola o link do WhatsApp. */}
      {!cloudAvailable ? (
        <div className="mt-5 space-y-1">
          <ColarLink />
          <RestoreBackupButton origin="entrar" />
        </div>
      ) : null}

      <div className="mt-8 border-t border-rule pt-6">
        <p className="text-sm font-semibold">Quer só dar uma olhada?</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <DemoButton role="athlete" variant="secondary" size="sm">
            Demonstração do aluno
          </DemoButton>
          <DemoButton role="coach" variant="secondary" size="sm">
            Demonstração do personal
          </DemoButton>
        </div>
      </div>
    </>
  );
}

/**
 * "Perfis neste aparelho" (R3-1): nome, "Personal" ou "Aluno" e o último uso; nenhum dado de saúde. "Continuar como"
 * entra pelo `continueAsLocal`, que confere de novo a regra (`perfisDeEntrada`) e nunca abre o contato do personal nem
 * o registro de um aluno do personal. Depois de entrar, o efeito de /entrar leva para Hoje, Alunos ou o onboarding.
 */
function PerfisNesteAparelho({ perfis }: { perfis: PerfilDeEntrada[] }) {
  const { continueAsLocal } = useApp();
  const [entrando, setEntrando] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const tituloId = useId();
  const lista = perfis.map((p) => p.profile);

  async function continuar(id: string) {
    setErro(null);
    setEntrando(id);
    const p = await continueAsLocal(id).catch(() => null);
    if (p) return;
    setEntrando(null);
    setErro("Não deu para abrir este perfil. Tente de novo.");
  }

  return (
    <section aria-labelledby={tituloId} className="mt-6">
      <h2 id={tituloId} className="text-sm font-semibold text-iron">
        Perfis neste aparelho
      </h2>
      <ul className="ruled mt-2 rounded-[var(--radius-ficha)] border border-rule bg-paper">
        {perfis.map(({ profile, ultimoUso }) => {
          const metaId = `${tituloId}-${profile.id}`;
          const uso = ultimoUso ? textoUltimoUso(ultimoUso) : "";
          return (
            <li key={profile.id} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3">
              <span className="min-w-0 flex-1 basis-40">
                <span className="block font-bold break-words">{profile.name}</span>
                <span id={metaId} className="block text-sm text-steel">
                  {linhaDoPerfil(profile, lista)}
                  {uso ? ` · ${uso}` : ""}
                </span>
              </span>
              <Button
                variant="secondary"
                className="min-h-11 py-2 text-center leading-snug max-sm:w-full"
                style={{ height: "auto" }}
                loading={entrando === profile.id}
                disabled={entrando !== null && entrando !== profile.id}
                onClick={() => void continuar(profile.id)}
                aria-describedby={metaId}
              >
                {rotuloContinuarComo(profile, lista)}
              </Button>
            </li>
          );
        })}
      </ul>
      {erro ? (
        <Alert tone="error" className="mt-3">
          {erro}
        </Alert>
      ) : null}
    </section>
  );
}
