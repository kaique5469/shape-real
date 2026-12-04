/**
 * O endereço que vai para a medição (rodada 4, R4-17; decisão do dono por delegação, 04/12/2026).
 *
 * Vai: o caminho da tela e só os parâmetros de campanha (`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`,
 * `utm_term`). Sai:
 * - a busca inteira: os ids aleatórios do aparelho nas telas em casca e no treino (`/alunos/ver?id=…`,
 *   `/alunos/ver/ficha?id=…&pid=…`, `/treinos/ver?id=…`, `/sessao?p=…`) e a chave do link de teste (`?k=`);
 * - o `#`, onde viajam a ficha, a dieta e os treinos enviados por link;
 * - os ids nos caminhos antigos (modo "caminho" de rotas.ts) e no convite, que viram `:id`, `:pid` e `:codigo`.
 *
 * Antes da R4-17 saíam só o `?k=` e o `#`, e os ids iam (achado pré-existente desde a M-B, ver DECISIONS).
 * Puro e sem import: roda no `before_send` do PostHog (posthog-init.ts) e nos testes, sem navegador.
 */

const CAMPANHA = /^utm_(source|medium|campaign|content|term)$/;

/** Troca os ids dos caminhos por marcadores. Segmentos fixos (`ver`, `novo`, `nova`) ficam como estão. */
export function caminhoDaMedicao(pathname: string): string {
  // Barras repetidas ("//alunos/<id>") contam como uma: senão o id escaparia da troca.
  const s = pathname.replace(/\/{2,}/g, "/").split("/");
  if (s[0] !== "") return pathname;
  if (s[1] === "alunos" && s[2] && s[2] !== "ver") {
    s[2] = ":id";
    if (s[3] === "ficha" && s[4] && s[4] !== "nova") s[4] = ":pid";
  } else if (s[1] === "treinos" && s[2] && s[2] !== "ver" && s[2] !== "novo") {
    s[2] = ":id";
  } else if (s[1] === "convite" && s[2]) {
    s[2] = ":codigo";
  }
  return s.join("/");
}

/**
 * Endereço limpo para a medição. Absoluto (`http(s)://`) continua absoluto, só com a origem (sem usuário e senha);
 * caminho (começa com "/") continua caminho. Qualquer outro texto, como o `$direct` que o PostHog põe no `$referrer`,
 * passa como está.
 */
export function urlDaMedicao(valor: string, origem: string): string {
  const absoluto = /^https?:\/\//i.test(valor);
  // Texto que não é endereço passa como está; se trouxer "?" ou "#" (um caminho sem a barra inicial, por exemplo), sai
  // tudo dali em diante, como antes da R4-17 saíam o ?k= e o #.
  if (!absoluto && !valor.startsWith("/")) return /[?#]/.test(valor) ? valor.replace(/[?#].*$/, "") : valor;
  try {
    // "//alunos/<id>" seria lido como endereço de outro host ("alunos"): as barras do começo contam como uma.
    const url = new URL(absoluto ? valor : valor.replace(/^\/{2,}/, "/"), origem);
    const campanha = new URLSearchParams();
    url.searchParams.forEach((v, k) => {
      if (CAMPANHA.test(k)) campanha.append(k, v);
    });
    const busca = campanha.toString();
    const resto = `${caminhoDaMedicao(url.pathname)}${busca ? `?${busca}` : ""}`;
    return absoluto ? `${url.origin}${resto}` : resto;
  } catch {
    // Endereço que o URL não entende (porta inválida, por exemplo): sem busca, sem "#", sem usuário e senha e sem ids.
    const sem = valor.replace(/[?#].*$/, "");
    const m = /^(https?:\/\/)(?:[^/@]*@)?([^/]*)(.*)$/i.exec(sem);
    return m ? `${m[1]}${m[2]}${caminhoDaMedicao(m[3] || "")}` : caminhoDaMedicao(sem);
  }
}

/**
 * Erros do servidor (instrumentation.ts, `beforeCapture` do @posthog/next): o pedido leva o endereço em `$pathname`,
 * `$request_path` e `$current_url`. As rotas antigas com id no caminho (/alunos/<id>, /treinos/<id>, /convite/<código>)
 * são desenhadas no servidor, então passam pela mesma limpeza do navegador. Devolve só as chaves a sobrescrever.
 */
export function enderecoDoErroDoServidor(properties: Record<string, unknown>): Record<string, string> {
  const fora: Record<string, string> = {};
  for (const k of ["$pathname", "$request_path", "$current_url", "$referrer"]) {
    const v = properties[k];
    if (typeof v === "string") fora[k] = urlDaMedicao(v, "https://x");
  }
  return fora;
}
