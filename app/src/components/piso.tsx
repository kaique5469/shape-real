import type { ReactNode } from "react";

/**
 * Piso de academia (tema "Chão de academia", 13/12): tudo dentro dele usa os tokens escuros de globals.css
 * (bloco [data-tema="chao"]). Fica nos layouts do app e dos links; a página inicial e a impressão continuam no papel.
 * `display: contents`: o contêiner não cria caixa, então não mexe no layout de quem está dentro.
 */
export function Piso({ children }: { children: ReactNode }) {
  return (
    <div data-tema="chao" className="contents">
      {children}
    </div>
  );
}
