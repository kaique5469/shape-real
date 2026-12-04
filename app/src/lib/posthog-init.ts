import posthog, { type PostHog } from "posthog-js";
import { anexarPosthog, type ErroCedo, type InicioDaPagina } from "@/lib/analytics";
import { filtrarProps } from "@/lib/analytics-props";
import { shaDoBuild } from "@/lib/build-sha";
import { limparEventoPosthog, type LocalPagina } from "@/lib/questionario-base";
import { urlDaMedicao } from "@/lib/url-da-medicao";

/**
 * Liga o PostHog. Este módulo (e o posthog-js, ~120 KB gzip) não entra no primeiro carregamento:
 * src/instrumentation-client.ts o pede 3 s depois do `load`, quando o navegador fica ocioso (rodada M, RM-03).
 * Privacidade, igual a antes: nenhum texto da tela é enviado (nomes de alunos, medidas e dieta ficam no aparelho), a
 * gravação de sessão fica desligada e a busca (menos `utm_*`), o `#` e os ids dos caminhos saem das URLs (R4-17). O init
 * abaixo é o mesmo que ficava em instrumentation-client.ts (11de1ab), linha por linha; só a persistência e a página da
 * abertura chegam por parâmetro, decididas lá na abertura.
 */

/**
 * Tira da URL o que não pode ir para a medição (url-da-medicao.ts): a busca inteira menos os `utm_*` (ids do aparelho e
 * a chave do link de teste), tudo depois do "#" (a ficha, a dieta e os treinos enviados por link) e os ids dos caminhos.
 */
function cleanUrl(value: unknown): unknown {
  return typeof value === "string" ? urlDaMedicao(value, window.location.origin) : value;
}

// R4-17: `pathname` também (`$pathname`, `$initial_pathname`, `$prev_pageview_pathname`), por causa dos ids nos caminhos.
const CHAVE_DE_URL = /url|referrer|href|pathname/i;

/**
 * R4-17: o termo buscado que o SDK tira do referrer de um buscador (`ph_keyword`, com as variantes `$initial_` e
 * `$session_entry_`) não sai: é texto digitado pela pessoa. O nome do buscador (`$search_engine`) continua.
 */
const CHAVE_TERMO_DE_BUSCA = /^(\$initial_|\$session_entry_)?ph_keyword$/;
function semTermoDeBusca(bag: unknown): void {
  if (!bag || typeof bag !== "object" || Array.isArray(bag)) return;
  for (const k of Object.keys(bag)) if (CHAVE_TERMO_DE_BUSCA.test(k)) delete (bag as Record<string, unknown>)[k];
}

/**
 * Limpa as URLs de um objeto de propriedades (`cleanUrl` em todo texto sob chave que parece URL), também dentro de objetos
 * e listas aninhados: o `$web_vitals` leva `$web_vitals_FCP_event.navigationURL` e `.$current_url` com o `?k=` do /testar
 * (correção da revisão). Profundidade limitada: a medição nunca trava a página.
 */
function cleanBag(bag: unknown, urlDoPai = false, depth = 0): void {
  if (!bag || typeof bag !== "object" || depth > 8) return;
  if (Array.isArray(bag)) {
    for (let i = 0; i < bag.length; i++) {
      const v: unknown = bag[i];
      if (typeof v === "string") {
        if (urlDoPai) bag[i] = cleanUrl(v);
      } else cleanBag(v, urlDoPai, depth + 1);
    }
    return;
  }
  const o = bag as Record<string, unknown>;
  for (const key of Object.keys(o)) {
    const v = o[key];
    const ehUrl = CHAVE_DE_URL.test(key);
    if (typeof v === "string") {
      if (ehUrl) o[key] = cleanUrl(v);
    } else cleanBag(v, ehUrl, depth + 1);
  }
}

/**
 * Eventos que nunca saem: o mapa de calor e o clique "morto" levam a posição de cada toque, inclusive nas telas de
 * respostas de saúde (o `ph-no-capture` não vale para eles; pelo layout fixo de 360 px dá para inferir a resposta). O
 * init já os desliga (`capture_heatmaps`, `capture_dead_clicks`); isto é a segunda trava, caso o painel ou o SDK mude.
 */
const EVENTOS_DESCARTADOS = new Set(["$$heatmap", "$dead_click"]);

/**
 * Cliques nunca levam o destino do link: os links do WhatsApp (wa.me/<telefone>?text=...) carregam o telefone,
 * o nome do aluno e a ficha inteira codificada (%23d%3D...), que cleanUrl não reconhece. A configuração já não
 * captura href; isto é a segunda trava, caso o SDK mude.
 */
function stripLinkTargets(props: Record<string, unknown> | undefined) {
  if (!props) return;
  delete props.$external_click_url;
  if (typeof props.$elements_chain === "string") props.$elements_chain = props.$elements_chain.replace(/(?:attr__)?href="[^"]*"/g, "");
  if (Array.isArray(props.$elements)) for (const el of props.$elements) if (el && typeof el === "object") delete (el as Record<string, unknown>).attr__href;
}

/**
 * R4-17 (verificação final dos pacotes): cliques sem a posição de cada elemento. A captura automática manda, para o
 * elemento tocado e cada ancestral, quantos irmãos vêm antes dele (`nth_child`, `nth_of_type`). Uma linha que só existe
 * com dor ("Dor marcada…" no Histórico, em /receber e no "Último treino" da página do aluno) ou com uma condição de saúde
 * empurra a posição dos vizinhos, e o `ph-no-capture` da linha não protege os vizinhos: a posição de um toque em "Ver
 * mais" ou "Registrar" denunciava a dor. Sai de todo clique, em qualquer tela. No `$elements_chain` vira "0", o valor
 * que o próprio SDK escreve quando não sabe a posição; a análise não usa seletores por posição (nada depende do painel).
 */
const POSICAO_NA_CADEIA = /(nth-child|nth-of-type)="\d+"/g;
function semPosicaoDosElementos(props: Record<string, unknown> | undefined) {
  if (!props) return;
  if (typeof props.$elements_chain === "string") props.$elements_chain = props.$elements_chain.replace(POSICAO_NA_CADEIA, '$1="0"');
  if (Array.isArray(props.$elements))
    for (const el of props.$elements)
      if (el && typeof el === "object") {
        delete (el as Record<string, unknown>).nth_child;
        delete (el as Record<string, unknown>).nth_of_type;
      }
}

/**
 * A $pageview da abertura sai por anexarPosthog, com a URL e o horário de quando a página abriu. A do próprio SDK, que
 * ele dispara logo depois do init como `capture("$pageview", { title }, { send_instantly: true })`, levaria a URL e a
 * hora do init (3 s ou mais depois do load, às vezes depois de um redirecionamento): só essa chamada é descartada, uma
 * vez, e o `capture` volta a ser o do SDK. As $pageview de navegação (`navigation_type`) e as nossas passam direto.
 * A trava interna do SDK não serve: o nome dela é encurtado no pacote publicado.
 */
function semPageviewDoInit(ph: PostHog) {
  const original = ph.capture;
  ph.capture = function (this: PostHog, ...args: Parameters<PostHog["capture"]>) {
    const [evento, props, opcoes] = args;
    if (evento === "$pageview" && opcoes?.send_instantly === true && props && Object.keys(props).join() === "title") {
      ph.capture = original;
      return undefined;
    }
    return original.apply(this, args);
  };
}

/**
 * `abertura` e `persistence`: decididas na avaliação de instrumentation-client.ts, antes de /questionario limpar o
 * `#d=` ("memory" para o aluno do link). `inicio` e `cedo`: a página da abertura e os erros de antes do SDK, que
 * analytics.ts manda primeiro, com o horário e a página de quando aconteceram.
 *
 * Devolve como mandar um erro não tratado da página atual enquanto a captura automática do SDK não chega (ela vem num
 * arquivo à parte, depois do init): instrumentation-client.ts usa até ela embrulhar o `window.onerror`.
 */
export function iniciarPosthog(token: string, abertura: LocalPagina, persistence: "memory" | "localStorage", inicio: InicioDaPagina, cedo: readonly ErroCedo[]): (erro: unknown) => void {
  posthog.init(token, {
    // Passa pelo próprio domínio (ver rewrites em next.config.ts) para bloqueadores não derrubarem os eventos.
    api_host: "/ingest",
    ui_host: process.env.NEXT_PUBLIC_POSTHOG_UI_HOST ?? "https://us.posthog.com",
    defaults: "2026-08-30",
    capture_exceptions: true,
    person_profiles: "identified_only",
    // "memory" em /questionario sem perfil de personal (o aluno do link); "localStorage" no resto, inclusive o junto.
    persistence,
    disable_session_recording: true,
    // R4-17: sem o pedido de feature flags (/flags) nem a configuração remota. O app não usa flags nem pesquisas, e o
    // /flags não passa pelo before_send: levava em `person_properties.$initial_current_url` o endereço cru da primeira
    // visita, com os ids do aparelho (achado pela conferência da R4-17 contra o build local). Tudo o que a medição usa
    // está configurado aqui mesmo (exceções, cliques, páginas); são dois pedidos a menos por abertura no celular.
    advanced_disable_flags: true,
    // R4-17: os ids de clique de anúncio que o SDK lê do endereço cru (fbclid, gclid, msclkid…) vão como "<masked>", nas
    // chaves próprias deles (`fbclid`, `$initial_fbclid`, `$session_entry_fbclid`), e o `$fbc` não sai.
    mask_personal_data_properties: true,
    // Correção da revisão (DECISIONS): nada que dependa do painel. Web vitals (o app não usa; o peso é medido pelo kit) e
    // mapa de calor e clique morto (ignoram `ph-no-capture` e levam a posição de cada toque nas telas de saúde).
    capture_performance: false,
    capture_heatmaps: false,
    capture_dead_clicks: false,
    // Cliques entram na análise, mas sem o texto nem os rótulos dos elementos (podem conter nomes de alunos).
    mask_all_text: true,
    // Nenhum atributo de elemento (inclusive href: links do WhatsApp levam telefone, mensagem e a ficha codificada).
    mask_all_element_attributes: true,
    autocapture: { element_attribute_ignorelist: ["href", "aria-label", "title", "placeholder", "alt", "value", "name"] },
    before_send: (event) => {
      if (!event) return event;
      if (EVENTOS_DESCARTADOS.has(event.event)) return null;
      const props = event.properties as Record<string, unknown> | undefined;
      stripLinkTargets(props);
      semPosicaoDosElementos(props);
      // Recursivo: alcança `$set`, `$set_once` e os objetos aninhados das propriedades.
      cleanBag(props);
      cleanBag(event.$set);
      cleanBag(event.$set_once);
      semTermoDeBusca(props);
      semTermoDeBusca(event.$set);
      semTermoDeBusca(event.$set_once);
      // Aluno do link: sem IP. Exceções em /questionario e /receber: só o tipo e o código (spec §11.3).
      const { pathname, hash } = window.location;
      return limparEventoPosthog(event, { pathname, hash, temPerfilPersonal: abertura.temPerfilPersonal, persistencia: persistence });
    },
  });
  // Rodada 4 (R4-06 c): o build em todo evento e erro, inclusive os que esperaram na fila e os erros de antes do SDK
  // (anexarPosthog, logo abaixo, só os manda depois disto). `process.env.NEXT_PUBLIC_BUILD_SHA` por extenso: o build troca
  // o acesso literal pelo valor. Nunca versao.ts aqui (traz transfer.ts e zod): build-sha.ts não importa nada.
  posthog.register({ app_build: shaDoBuild(process.env.NEXT_PUBLIC_BUILD_SHA) });
  semPageviewDoInit(posthog);
  // Rodada 3 (R3-19): o filtro por evento vai com o SDK, então as listas não pesam no primeiro carregamento.
  anexarPosthog(posthog, inicio, cedo, filtrarProps);
  return (erro) => {
    try {
      posthog.captureException(erro instanceof Error ? erro : new Error(String(erro)), { handled: false });
    } catch {
      /* a medição nunca quebra o app */
    }
  };
}
