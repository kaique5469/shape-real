import { cx } from "@/lib/cx";

/**
 * Relógio de 7 segmentos (LED de box, redesenho "Chão de academia", 13/12). Só para tempo: relógio da sessão e
 * descanso. Os segmentos apagados ficam ao fundo ("8:88"), num elemento escondido do leitor de tela (conteúdo de
 * ::before entraria no nome lido). Fonte DSEG7 (OFL) em globals.css; enquanto não carrega, a reserva é monoespaçada.
 */
export function Led({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cx("led", className)}>
      <span aria-hidden className="led-apagado">
        {children.replace(/[0-9]/g, "8")}
      </span>
      <span className="relative">{children}</span>
    </span>
  );
}
