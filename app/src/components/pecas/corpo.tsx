import type { CSSProperties } from "react";
import { cx } from "@/lib/cx";
import { CAIXA_DO_CORPO, type LadoDoCorpo, type SexoDoCorpo } from "@/lib/ui/corpo";

/** Versão do desenho no nome do arquivo: ao trocar o desenho, troque o nome (o service worker guarda pelo endereço). */
const DESENHO = { fem: "/corpo/fem-v1.svg", mas: "/corpo/mas-v1.svg" } as const;

/**
 * Corpo com os músculos do treino acesos (redesenho "Chão de academia", 13/12). O desenho vem de um arquivo SVG
 * externo (public/corpo, MIT), referenciado por <use>: não entra no JavaScript nem no HTML de cada tela, fica guardado
 * no aparelho na primeira vez e cada parte pinta pela variável `--m-<parte>` que este componente passa (as variáveis CSS
 * descem para dentro do <use>). Sem o arquivo (sem rede na primeira vez), só some o desenho: a informação está escrita
 * ao lado. `cores`: saída de `coresDoCorpo()`.
 */
export function Corpo({
  sexo,
  lado,
  cores,
  pele,
  contorno,
  rotulo,
  alinhar,
  className,
}: {
  sexo: SexoDoCorpo;
  lado: LadoDoCorpo;
  cores: Record<string, string>;
  /** Cor da pele (partes apagadas). Padrão: o tom do piso escuro. */
  pele?: string;
  /** Contorno entre as partes. Padrão: preto a 55%. */
  contorno?: string;
  /** Com rótulo, a figura vira imagem para o leitor de tela ("Músculos do treino B: costas e bíceps"). */
  rotulo?: string;
  /** `preserveAspectRatio` quando a caixa não tem a proporção do desenho (padrão: centralizado). */
  alinhar?: string;
  className?: string;
}) {
  const caixa = CAIXA_DO_CORPO[sexo][lado];
  const [x, y, w, h] = caixa.split(" ");
  const style = { ...cores, ...(pele ? { "--corpo-pele": pele } : null), ...(contorno ? { "--corpo-contorno": contorno } : null) } as CSSProperties;
  return (
    <svg
      viewBox={caixa}
      preserveAspectRatio={alinhar}
      className={cx("block shrink-0", className)}
      style={style}
      role={rotulo ? "img" : undefined}
      aria-label={rotulo}
      aria-hidden={rotulo ? undefined : true}
      focusable="false"
    >
      <use href={`${DESENHO[sexo]}#${lado}`} x={x} y={y} width={w} height={h} />
    </svg>
  );
}
