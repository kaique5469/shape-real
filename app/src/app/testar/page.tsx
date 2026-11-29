"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/brand";
import { Alert, Button } from "@/components/ui";
import { TEXTO_EXEMPLO_RECARREGAR, carregarExemplo, useApp } from "@/lib/app-context";
import { saveTesterPass } from "@/lib/ai/client";
import { DataError } from "@/lib/data/repository";

/** Falha que não é DataError (storage bloqueado, aba anônima): o texto de sempre. */
const ERRO_DO_NAVEGADOR =
  "Não foi possível preparar o teste neste navegador. Isso acontece em aba anônima ou quando o armazenamento do site está bloqueado. Abra o link em uma aba normal do Chrome ou do Safari.";

// M-B (integração, retomada): o exemplo começa a baixar quando este arquivo roda, junto com a hidratação, e não só no
// efeito depois do `ready` (o /testar só existe para abrir o exemplo; MEDIDO no build 4: /testar até a lista pronta
// 9–12% mais lento que a base, pelo exemplo sob demanda). O startTester pede o mesmo import() e recebe o que já chegou.
// Sem rede, a falha fica aqui em silêncio e o startTester mostra a mensagem honesta; o carregarExemplo não guarda a
// falha, então "Tentar de novo" baixa de novo.
if (typeof window !== "undefined") void carregarExemplo().catch(() => {});

/**
 * Link de teste: entra direto no painel do personal, sem cadastro e sem formulário.
 * Os dados ficam no aparelho de quem testa. `?k=` é o código que libera a IA real.
 *
 * M-B, RM-08: sem useSearchParams (e sem o Suspense que ele exigia), a página inteira sai no HTML do servidor com o
 * "Preparando seu ambiente de teste…"; o `k` é lido do endereço dentro do efeito, só no navegador (nunca vai para
 * evento nem log). Se o exemplo não baixa (sem rede na primeira vez), o DataError do app-context diz isso; outra falha
 * fica com o texto de sempre.
 */
export default function TestarPage() {
  const { ready, startTester } = useApp();
  const router = useRouter();
  const started = useRef(false);
  const [error, setError] = useState<string | null>(null);
  /** "Tentar de novo" tenta aqui mesmo: recarregar sem rede abriria a página offline do app, sem o botão. */
  const [tentativa, setTentativa] = useState(0);
  const botao = useRef<HTMLButtonElement>(null);
  /**
   * Correção da revisão da M-B: o botão some durante a nova tentativa e o foco caía no body; quando o erro volta, o foco
   * vai ao botão de novo (só depois de uma tentativa: na primeira falha, quem chega à tela ouve o aviso).
   */
  useEffect(() => {
    if (error && tentativa > 0) botao.current?.focus();
  }, [error, tentativa]);
  /** Com a rede ligada (sinal que caiu, ou o app foi atualizado), tentar aqui falha igual: o botão recarrega a página. */
  const recarregar = error === TEXTO_EXEMPLO_RECARREGAR;

  useEffect(() => {
    if (!ready || started.current) return;
    started.current = true;
    const pass = new URLSearchParams(window.location.search).get("k");
    if (pass) saveTesterPass(pass);
    startTester()
      .then(() => router.replace("/alunos?bemvindo=1"))
      .catch((e: unknown) => setError(e instanceof DataError && e.message ? e.message : ERRO_DO_NAVEGADOR));
  }, [ready, startTester, router, tentativa]);

  return (
    <main className="grid min-h-dvh place-items-center px-6">
      <div className="w-full max-w-sm text-center">
        <Logo className="justify-center" />
        {error ? (
          <div className="mt-8 space-y-4 text-left">
            <Alert tone="error">{error}</Alert>
            <Button
              ref={botao}
              className="w-full"
              onClick={() => {
                if (recarregar) return window.location.reload();
                started.current = false;
                setError(null);
                setTentativa((t) => t + 1);
              }}
            >
              {recarregar ? "Recarregar" : "Tentar de novo"}
            </Button>
          </div>
        ) : (
          <div className="mt-8" role="status" aria-live="polite">
            <div className="mx-auto h-1.5 w-40 overflow-hidden rounded-full bg-chalk-2">
              {/* Barra de carregamento: identidade, não estado (U7 R1). */}
              <div data-brand className="h-full w-1/2 animate-[slide_1.1s_ease-in-out_infinite] rounded-full bg-brand" />
            </div>
            <p className="mt-5 text-lg font-bold">Preparando seu ambiente de teste…</p>
            <p className="mt-1 text-sm text-steel">Sem cadastro. Seus dados ficam só neste aparelho.</p>
          </div>
        )}
      </div>
    </main>
  );
}
