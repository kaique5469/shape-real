import { OCIOSO_LIMITE_MS, type ConexaoDoAparelho } from "./aquecimento";

/**
 * Pré-carga (M-B, RM-12; spec-m §1.2, "regra do aquecimento"). O service worker só guarda, no aquecimento, os arquivos
 * citados no HTML das telas do CORE; um `import()` fica de fora e falharia sem sinal. Aqui, uma vez por carregamento e
 * em momento ocioso, o app pede os módulos sob demanda que cada papel usa sem rede; o `asset()` do SW guarda os arquivos
 * em sr-assets, e o próximo uso sem sinal sai do cache.
 *
 * Os `import()` destes módulos moram SÓ aqui: quem usa (backup-restore.tsx, questionario-form.tsx) chama os mesmos
 * carregadores. Um lugar só para o pedido da pré-carga e o do uso pedirem os mesmos arquivos.
 *
 * Risco que fica (DECISIONS): o trim do SW apaga primeiro os arquivos que nenhuma tela guardada cita, e estes são os
 * primeiros. A pré-carga refaz a cada carregamento com rede; entre um trim e a próxima abertura com rede, o uso sem sinal
 * cai na mensagem honesta de cada tela.
 *
 * Entra no pacote de todas as telas (pelo pwa.tsx): sem import de valor além de `aquecimento.ts`, que também é puro.
 */

/** Restaurar cópia (backup-restore.tsx): conferir o arquivo, mostrar o plano e gravar. Todo papel. */
export const carregarRestauracao = () =>
  Promise.all([import("@/lib/transfer-client"), import("@/lib/domain/restauracao")]).then(([cliente, restauracao]) => ({ cliente, restauracao }));

/**
 * "Colar aqui" (colar-link.tsx, /entrar e Hoje): a validação do link da ficha e dos treinos. Todo papel. Correção da
 * revisão da M-B: com o `import()` no próprio colar-link, o arquivo era outro (outro ponto de import) e ninguém o guardava;
 * com sinal fraco, o toque em "Abrir" esperava esse arquivo chegar (na base vinha no pacote da tela).
 */
export const carregarValidacaoDoColado = () => import("@/lib/domain/transfer");

/** Modo junto (questionario-form.tsx), para salvar: aplicar ao cadastro, comparar e "Conferir antes de salvar". Personal. */
export const carregarJunto = () =>
  Promise.all([import("@/lib/domain/anamnese-ficha"), import("@/lib/questionario-receber"), import("@/components/anamnese/conferir-diferencas")]).then(
    ([ficha, receber, conferir]) => ({ ficha, receber, conferir }),
  );

/** Modo junto, fim sem rede: o resumo das respostas na própria tela. Personal. */
export const carregarResumoDoJunto = () => import("@/components/anamnese/resumo-aluno");

export type Papel = "aluno" | "personal" | null;

/**
 * O que cada papel pré-carrega. Todo papel (visitante incluído): a restauração e a validação do "Colar aqui". Personal:
 * também os módulos do junto.
 */
export function modulosDoPapel(papel: Papel): Array<() => Promise<unknown>> {
  return papel === "personal" ? [carregarRestauracao, carregarValidacaoDoColado, carregarJunto, carregarResumoDoJunto] : [carregarRestauracao, carregarValidacaoDoColado];
}

/**
 * Papel do aparelho a partir dos perfis guardados (`perfisDoAparelho`, questionario-base.ts): sessão de personal (ou
 * "Ver como aluno" com volta para um personal, ou a conta da nuvem de personal) → "personal"; outro perfil → "aluno";
 * nenhum → null.
 */
export function papelDosPerfis(perfis: { temPerfil: boolean; temPerfilPersonal: boolean } | null): Papel {
  if (!perfis) return null;
  return perfis.temPerfilPersonal ? "personal" : perfis.temPerfil ? "aluno" : null;
}

export interface AmbienteDaPrecarga {
  online: boolean;
  conexao: ConexaoDoAparelho | null;
  /** Agenda `fn` para um momento ocioso. */
  quandoOcioso: (fn: () => void) => void;
  /** O que pedir para o papel; `modulosDoPapel` fora dos testes. */
  modulos?: (papel: Papel) => Array<() => Promise<unknown>>;
}

/** Ocioso: `requestIdleCallback` com limite; no Safari (sem ele), `setTimeout`. */
function ambienteDoNavegador(): AmbienteDaPrecarga {
  const conexao = (navigator as Navigator & { connection?: ConexaoDoAparelho }).connection ?? null;
  return {
    online: navigator.onLine,
    conexao,
    quandoOcioso: (fn) => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(() => fn(), { timeout: OCIOSO_LIMITE_MS });
      else window.setTimeout(fn, OCIOSO_LIMITE_MS);
    },
  };
}

/** Por que não pré-carregar agora; null = pode. As mesmas travas de rede do aquecimento. */
export function bloqueioDaPrecarga(a: Pick<AmbienteDaPrecarga, "online" | "conexao">): "sem-rede" | "economia-de-dados" | "rede-2g" | null {
  if (!a.online) return "sem-rede";
  if (a.conexao?.saveData === true) return "economia-de-dados";
  const tipo = typeof a.conexao?.effectiveType === "string" ? a.conexao.effectiveType.toLowerCase() : "";
  if (tipo === "2g" || tipo === "slow-2g") return "rede-2g";
  return null;
}

/** Até onde a pré-carga já foi neste carregamento: 0 nada; 1 a restauração (todo papel); 2 também o junto (personal). */
let nivelFeito = 0;
const nivelDoPapel = (papel: Papel) => (papel === "personal" ? 2 : 1);
/** Carregadores já pedidos neste carregamento (o de restaurar não é pedido de novo quando o papel vira personal). */
const pedidos = new Set<() => Promise<unknown>>();

/** A pré-carga do personal (o nível mais alto) já foi pedida neste carregamento? O pwa.tsx para de conferir o papel. */
export function precargaCompleta(): boolean {
  return nivelFeito >= 2;
}

/**
 * Pede, em momento ocioso, os módulos sob demanda do papel. Uma vez por papel em cada carregamento (correção da revisão
 * da M-B: antes era uma vez por carregamento, e quem chegava sem perfil e virava personal na mesma página nunca recebia
 * os módulos do junto); nunca com economia de dados, em rede 2g ou sem rede; nunca lança (uma falha só significa que o
 * arquivo não ficou guardado desta vez). Quem chama é o pwa.tsx, depois do pedido de aquecimento e a cada navegação
 * seguinte enquanto o personal não foi pré-carregado. `ambiente` só muda nos testes.
 */
export function precarregar(papel: Papel, ambiente?: AmbienteDaPrecarga): void {
  try {
    const nivel = nivelDoPapel(papel);
    if (nivel <= nivelFeito) return;
    const a = ambiente ?? ambienteDoNavegador();
    if (bloqueioDaPrecarga(a)) return;
    nivelFeito = nivel;
    a.quandoOcioso(() => {
      try {
        for (const carregar of (a.modulos ?? modulosDoPapel)(papel)) {
          if (pedidos.has(carregar)) continue;
          pedidos.add(carregar);
          void carregar().catch(() => {});
        }
      } catch {
        /* nada: a pré-carga é só um adiantamento */
      }
    });
  } catch {
    /* nada: a pré-carga é só um adiantamento */
  }
}
