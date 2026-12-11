"use client";

import Link from "next/link";
import { forwardRef, useEffect, useId, useRef, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { CircleAlert, CircleCheck, Info, Loader2, TriangleAlert, X } from "lucide-react";

import { cx } from "@/lib/cx";
export { cx };

/**
 * Uma ação principal (fundo sólido) por região visível: `primary` no claro, `inverse` dentro de
 * `data-surface="dark"`. `danger` = destrutivo (Excluir, Remover, Apagar, Descartar, Desvincular), sempre com
 * ícone e nunca cheio. Vermelho vivo não é cor de botão (é marca, anilha e recorde).
 */
export type Variant = "primary" | "secondary" | "ghost" | "inverse" | "danger";
const VARIANT: Record<Variant, string> = {
  primary: "bg-iron text-chalk hover:bg-iron-2 active:translate-y-px shadow-press",
  secondary: "bg-paper text-iron border border-rule-strong hover:border-iron active:translate-y-px",
  ghost: "text-iron hover:bg-chalk-2",
  /** Só dentro de `data-surface="dark"` (o anel de foco já fica chalk ali). */
  inverse: "bg-chalk text-iron hover:bg-white active:translate-y-px",
  danger: "bg-paper text-danger border border-danger-line hover:border-danger hover:bg-danger-surface",
};
/** `sm` sobe para 44 px em tela de toque (pointer: coarse) e fica com 36 px no computador. */
const SIZE = { sm: "h-9 pointer-coarse:h-11 px-3 text-sm gap-1.5", md: "h-11 px-4 text-[0.9375rem] gap-2", lg: "h-14 px-6 text-base gap-2.5" };

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: keyof typeof SIZE;
  loading?: boolean;
  icon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", loading, icon, className, children, disabled, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={cx(
        "inline-flex select-none items-center justify-center rounded-[var(--radius-ficha)] font-semibold transition-[background,border,transform,box-shadow] duration-150 disabled:cursor-not-allowed disabled:opacity-50",
        VARIANT[variant],
        SIZE[size],
        className,
      )}
      {...rest}
    >
      {loading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : icon}
      {children}
    </button>
  );
});

export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  icon,
  onClick,
}: {
  href: string;
  variant?: Variant;
  size?: keyof typeof SIZE;
  className?: string;
  children: ReactNode;
  icon?: ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cx("inline-flex items-center justify-center rounded-[var(--radius-ficha)] font-semibold transition-colors duration-150", VARIANT[variant], SIZE[size], className)}
    >
      {icon}
      {children}
    </Link>
  );
}

/**
 * Rótulo + controle. Para um conjunto de botões (Segmented, chips) use `group`: dentro de um <label>
 * o toque no texto ou no espaço entre as opções ativaria a primeira delas.
 * Erro: ícone + texto em `danger` (`data-field-error`). Quem marca `aria-invalid` e `aria-describedby` no
 * controle é o formulário; `noteId` põe o id na mensagem (erro ou dica) para ligar as duas coisas.
 */
export function Field({ label, hint, error, children, className, group, noteId }: { label: string; hint?: string; error?: string; children: ReactNode; className?: string; group?: boolean; noteId?: string }) {
  const note = error ? (
    <span id={noteId} data-field-error className="mt-1 flex items-start gap-1.5 text-sm text-danger">
      <CircleAlert className="mt-0.5 size-3.5 shrink-0" aria-hidden />
      <span className="min-w-0">{error}</span>
    </span>
  ) : hint ? (
    <span id={noteId} className="mt-1 block text-[0.8125rem] text-steel">
      {hint}
    </span>
  ) : null;
  if (group) {
    return (
      <div role="group" aria-label={label} className={cx("block", className)}>
        <span className="mb-1.5 block text-sm font-semibold text-iron">{label}</span>
        {children}
        {note}
      </div>
    );
  }
  return (
    <label className={cx("block", className)}>
      <span className="mb-1.5 block text-sm font-semibold text-iron">{label}</span>
      {children}
      {note}
    </label>
  );
}

/**
 * Enter (o "Ir"/"Próximo" do teclado do celular) num campo que não é o último: não envia o formulário, leva o foco ao
 * próximo campo. Com a composição de texto aberta (acento, sugestão do teclado, IME), o Enter é do teclado e passa.
 * Devolve true quando tratou a tecla.
 */
export function enterVaiPara(
  e: { key: string; nativeEvent: { isComposing?: boolean }; preventDefault: () => void },
  proximo: { focus: () => void } | null | undefined,
): boolean {
  if (e.key !== "Enter" || e.nativeEvent.isComposing) return false;
  e.preventDefault();
  proximo?.focus();
  return true;
}

/**
 * Campos: borda `field` (3,39:1 no papel, 3,02:1 no chalk), placeholder `suggest` (5,15:1), borda `danger`
 * com `aria-invalid="true"` e 16 px de letra (abaixo disso o Safari do iPhone amplia a tela ao tocar).
 * Placeholder que parece dado (número, data) começa com "Ex.: ".
 */
const inputBase =
  "w-full rounded-[var(--radius-ficha)] border border-field bg-paper text-base text-iron placeholder:text-suggest transition-colors aria-[invalid=true]:border-danger focus:border-iron focus:outline-none focus-visible:outline-2 focus-visible:outline-plate-blue disabled:bg-chalk-2";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(function Input({ className, ...rest }, ref) {
  return <input ref={ref} className={cx(inputBase, "h-11 px-3", className)} {...rest} />;
});

export function Textarea({ className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cx(inputBase, "min-h-28 px-3 py-2.5 leading-relaxed", className)} {...rest} />;
}

/**
 * Espaço interno do Select. O `cx` só concatena: um `px-2` passado por `className` perde para o espaço do componente
 * (mesma propriedade, e a classe do componente sai depois no CSS). Por isso o select estreito é uma prop.
 * `dense` (grades de 3 colunas do editor de ficha a 320 px): 8 px à esquerda e a seta a 8 px da borda, com 8 px entre
 * ela e o texto. O normal: 12 px e seta a 12 px.
 */
export const SELECT_ESPACO = {
  normal: "pl-3 pr-9 bg-[right_12px_center]",
  dense: "pl-2 pr-7 bg-[right_8px_center]",
} as const;

export function Select({ className, children, dense = false, ...rest }: SelectHTMLAttributes<HTMLSelectElement> & { dense?: boolean }) {
  return (
    <select
      className={cx(inputBase, "h-11 appearance-none bg-[length:12px] bg-no-repeat", SELECT_ESPACO[dense ? "dense" : "normal"], className)}
      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%2312151a' stroke-width='1.6' fill='none'/%3E%3C/svg%3E\")" }}
      {...rest}
    >
      {children}
    </select>
  );
}

/**
 * Controle segmentado — escolhas mutuamente exclusivas com rótulo visível.
 * `columns`: abaixo de sm, grade com N colunas iguais (todas as opções à vista, sem arrastar); a partir de sm,
 * linha que quebra, como sem a prop. Com 6 colunas ou mais o vão fica em 2 px.
 */
export function Segmented<T extends string | number>({
  value,
  onChange,
  options,
  label,
  className,
  size = "md",
  columns,
  abas = false,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: ReactNode; hint?: string }[];
  label: string;
  className?: string;
  size?: "sm" | "md";
  /** Abaixo de sm, grade com N colunas; a partir de sm, linha que quebra. */
  columns?: number;
  /**
   * Abas de seção (fase 2 do redesenho): trilho de borracha com a ativa em Amarelo 15, a mesma linguagem do menu do
   * app; rótulos na voz da placa. Para escolha de formulário (sexo, pose, frequência), deixe o padrão.
   */
  abas?: boolean;
}) {
  const grid = Boolean(columns && columns > 0);
  return (
    <div
      role="radiogroup"
      aria-label={label}
      data-surface={abas ? "dark" : undefined}
      className={cx(
        grid ? cx("grid sm:flex sm:flex-wrap", abas ? "gap-1" : cx("sm:gap-1.5", columns! >= 6 ? "gap-0.5" : "gap-1.5")) : cx("flex flex-wrap", abas ? "gap-1" : "gap-1.5"),
        abas && "rounded-[10px] bg-borracha p-1",
        className,
      )}
      style={grid ? { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` } : undefined}
    >
      {options.map((o, i) => {
        const active = o.value === value;
        // Abas em grade (celular): a última, sozinha na linha, ocupa o resto dela em vez de deixar um buraco.
        const resto = grid && abas && i === options.length - 1 ? columns! - ((options.length - 1) % columns!) : 1;
        return (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            style={resto > 1 ? { gridColumn: `span ${resto} / span ${resto}` } : undefined}
            className={cx(
              "rounded-[var(--radius-ficha)] transition-colors",
              abas ? "plate-type min-h-11 py-2 text-[1.125rem] leading-none" : "border font-semibold",
              grid ? cx("min-w-0 text-center", !abas && "sm:text-left") : abas ? "text-center" : "text-left",
              !abas && (size === "sm" ? "min-h-10 pointer-coarse:min-h-11 py-1.5 text-sm" : "min-h-11 py-2.5 text-[0.9375rem]"),
              grid ? (size === "sm" ? "px-1 sm:px-3" : "px-1 sm:px-3.5") : size === "sm" ? "px-3" : "px-3.5",
              abas
                ? active
                  ? "bg-plate-yellow text-iron"
                  : "text-chalk/80 hover:bg-white/10 hover:text-white"
                : active
                  ? "border-iron bg-iron text-chalk"
                  : "border-rule-strong bg-paper text-iron hover:border-iron",
            )}
          >
            <span className="block">{o.label}</span>
            {o.hint ? <span className={cx("mt-0.5 block text-xs font-normal", active ? (abas ? "text-iron/75" : "text-chalk/75") : abas ? "text-chalk/65" : "text-steel")}>{o.hint}</span> : null}
          </button>
        );
      })}
    </div>
  );
}

/** `record` continua para compatibilidade; recorde novo usa `<RecordMark>` (troféu + palavra). */
export function Badge({ tone = "neutral", children, className }: { tone?: "neutral" | "record" | "info" | "done" | "warn"; children: ReactNode; className?: string }) {
  const t = {
    neutral: "bg-chalk-2 text-iron",
    record: "bg-record text-on-record",
    info: "bg-plate-blue/10 text-plate-blue-ink",
    done: "bg-done-surface text-done-ink",
    warn: "bg-plate-yellow/25 text-iron",
  }[tone];
  return <span className={cx("inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs font-bold", t, className)}>{children}</span>;
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cx("animate-pulse rounded-[var(--radius-ficha)] bg-chalk-2", className)} aria-hidden />;
}

export function PageHeader({ title, sub, actions }: { title: string; sub?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="plate-type text-[2.5rem] leading-[0.98] text-balance sm:text-[3.25rem]">{title}</h1>
        {sub ? <p className="mt-1.5 max-w-[60ch] text-[0.9375rem] text-steel">{sub}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </header>
  );
}

/**
 * Painel = folha da ficha: papel branco, pauta fina, sem sombra pesada. Fase 2 do redesenho (11/12): cantos de folha
 * (10 px) e o título na voz das anilhas (Big Shoulders 900, caixa alta).
 */
export function Panel({ title, action, children, className, pad = true }: { title?: ReactNode; action?: ReactNode; children: ReactNode; className?: string; pad?: boolean }) {
  return (
    <section className={cx("overflow-hidden rounded-[10px] folha", className)}>
      {title ? (
        <div className="flex min-h-12 items-center justify-between gap-3 px-4 pb-1.5 pt-3">
          <h2 className="plate-type text-[1.375rem] leading-none">{title}</h2>
          {action}
        </div>
      ) : null}
      <div className={pad ? "p-4" : undefined}>{children}</div>
    </section>
  );
}

export function Empty({ title, body, action, illustration }: { title: string; body: ReactNode; action?: ReactNode; illustration?: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-[10px] border border-dashed border-rule-strong bg-paper/60 p-6">
      {illustration}
      <h3 className="plate-type text-[1.6rem] leading-[0.98]">{title}</h3>
      <div className="max-w-[52ch] text-[0.9375rem] text-steel">{body}</div>
      {action}
    </div>
  );
}

export type AlertTone = "info" | "warn" | "error" | "done";
const ALERT: Record<AlertTone, { box: string; icon: string; Icon: typeof Info }> = {
  info: { box: "border-plate-blue/30 bg-info-surface", icon: "text-info-ink", Icon: Info },
  warn: { box: "border-warn-line bg-warn-surface", icon: "text-warn-ink", Icon: TriangleAlert },
  error: { box: "border-danger-line bg-danger-surface", icon: "text-danger", Icon: CircleAlert },
  done: { box: "border-rule-strong bg-done-surface", icon: "text-done", Icon: CircleCheck },
};

/**
 * Aviso com ícone por tom (nunca só cor) como 1º filho; o texto é sempre `iron` e o tom fica no ícone, na
 * borda e no fundo. `role="alert"` só no erro. `icon`: troca o ícone (o elemento passado vira o 1º filho e
 * deve ter `aria-hidden`) ou, com `false`, tira.
 */
export function Alert({ tone = "info", children, className, icon }: { tone?: AlertTone; children: ReactNode; className?: string; icon?: ReactNode | false }) {
  const t = ALERT[tone];
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      data-alert={tone}
      className={cx("flex items-start gap-2.5 rounded-[var(--radius-ficha)] border px-3.5 py-3 text-[0.9375rem] text-iron", t.box, className)}
    >
      {icon === false ? null : icon !== undefined ? icon : <t.Icon className={cx("mt-0.5 size-[18px] shrink-0", t.icon)} aria-hidden />}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

/**
 * Campo que recebe o foco quando o diálogo abre. O `autoFocus` do React não serve aqui: ele chama `focus()` ao montar,
 * com o diálogo ainda fechado (o conteúdo fica montado o tempo todo), e não escreve o atributo `autofocus` no DOM; o
 * `showModal()` então punha o foco no primeiro botão ("Fechar"). Quem quer o foco num campo marca `data-autofocus`.
 */
const SELETOR_AUTOFOCO = '[data-autofocus]:not([data-autofocus="false"])';

/**
 * Primeiro elemento marcado com `data-autofocus` dentro do diálogo que pode receber o foco (não desabilitado e
 * desenhado na tela). null: nenhum marcado, e o navegador decide (o primeiro controle, como sempre).
 */
export function alvoDoFocoInicial(container: Pick<ParentNode, "querySelectorAll"> | null | undefined): HTMLElement | null {
  if (!container) return null;
  for (const el of Array.from(container.querySelectorAll<HTMLElement>(SELETOR_AUTOFOCO))) {
    if ((el as HTMLElement & { disabled?: boolean }).disabled) continue;
    if (typeof el.getClientRects === "function" && el.getClientRects().length === 0) continue;
    return el;
  }
  return null;
}

/**
 * Ao fechar (Esc, "Fechar", toque no fundo ou o app): devolve o foco a quem abriu o diálogo, guardado antes do
 * `showModal()`. Só quando o foco ficou perdido (no body, em nada ou ainda dentro do diálogo fechado) e quem abriu
 * continua na página; se outra coisa já pegou o foco (outro diálogo, um campo da página), não mexe. Sem rolar a página,
 * como o próprio navegador faz. Devolve true quando moveu o foco.
 */
export function devolverFoco(
  anterior: Element | null | undefined,
  dialogo?: Pick<Node, "contains"> | null,
  doc: Pick<Document, "activeElement" | "body"> | undefined = typeof document === "undefined" ? undefined : document,
): boolean {
  if (!anterior || !doc || anterior === doc.body || !anterior.isConnected) return false;
  const ativo = doc.activeElement;
  const perdido = !ativo || ativo === doc.body || Boolean(dialogo && dialogo.contains(ativo));
  if (!perdido || ativo === anterior) return false;
  const alvo = anterior as Element & { focus?: (o?: FocusOptions) => void; scrollIntoView?: (o?: ScrollIntoViewOptions) => void };
  if (typeof alvo.focus !== "function") return false;
  alvo.focus({ preventScroll: true });
  // Quem abriu pode ter saído da tela enquanto o diálogo estava aberto (na sessão, "Adicionar exercício" desce com o
  // exercício novo): rola só o necessário para ele aparecer (com o scroll-padding do menu); visível, não mexe.
  if (typeof alvo.scrollIntoView === "function") alvo.scrollIntoView({ block: "nearest" });
  return true;
}

/**
 * Diálogo nativo (<dialog>) — foco preso e Esc de graça. Ao abrir, o foco vai para o `[data-autofocus]` do conteúdo
 * (sem ele, o navegador põe no primeiro controle); ao fechar, volta para quem abriu. O corpo rola sozinho, sem arrastar
 * a página de trás (overscroll-contain: puxar para atualizar no Chrome do Android perderia o que foi digitado), com
 * altura em dvh (a barra do navegador que aparece e some não corta o fim). No iPhone, `overflow: hidden` no html não
 * trava a página de trás: não usar isso.
 */
export function Dialog({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  /** Quem tinha o foco antes do showModal(): recebe o foco de volta no fechamento. */
  const anterior = useRef<Element | null>(null);
  const titleId = useId();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      anterior.current = document.activeElement;
      d.showModal();
      alvoDoFocoInicial(d)?.focus();
    }
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      // Papel claro: o anel de foco volta ao azul mesmo quando o diálogo mora dentro de uma superfície escura.
      data-surface="light"
      aria-labelledby={titleId}
      onClose={() => {
        // O evento "close" chega depois do close() (Esc, "Fechar", fundo ou o app): o foco volta antes de quem usa o
        // diálogo reagir (abrir outro diálogo, navegar), que continua podendo levar o foco para outro lugar. Se ele já
        // reabriu antes de o evento chegar, quem abriu continua guardado para o próximo fechamento.
        if (!ref.current?.open) {
          devolverFoco(anterior.current, ref.current);
          anterior.current = null;
        }
        onClose();
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      className={cx(
        // Coluna com teto de altura (correção da revisão da M-B): com letra grande ou deitado, cabeçalho + corpo de 75dvh
        // passavam do teto do <dialog> e ele rolava junto com o corpo (duas rolagens, o "Fechar" sumia). Agora o corpo
        // ocupa o que sobra e só ele rola; no computador o teto continua ~75dvh + o cabeçalho. `open:flex`: com `flex`
        // fixo, o diálogo fechado apareceria (a folha do navegador perde para a nossa).
        "m-auto max-h-[min(calc(100dvh-1.5rem),calc(75dvh+4.5rem))] w-[calc(100%-1.5rem)] flex-col rounded-[10px] border border-rule bg-paper p-0 text-iron shadow-lift backdrop:bg-iron/45 open:flex",
        wide ? "max-w-2xl" : "max-w-lg",
      )}
    >
      {/* Fechar com 44×44 px que nunca encolhe com título longo; py-3 e -mr-2 mantêm a altura e o alinhamento do cabeçalho. */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-rule px-5 py-3">
        <h2 id={titleId} className="plate-type min-w-0 text-[1.5rem] leading-none">
          {title}
        </h2>
        <button type="button" onClick={onClose} className="-mr-2 grid size-11 shrink-0 place-items-center rounded hover:bg-chalk-2" aria-label="Fechar">
          <X className="size-5" />
        </button>
      </div>
      {/* `relative`: elemento absoluto do conteúdo (sr-only, ícones) fica preso ao corpo; sem isso ele transbordava o
          próprio <dialog> (com letra a 131%, o diálogo rolava 96 px além do corpo, MEDIDO). */}
      <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain p-5">{children}</div>
    </dialog>
  );
}

export function Stepper({ value, onChange, step = 1, min = 0, max = 999, label, suffix }: { value: number | null; onChange: (v: number | null) => void; step?: number; min?: number; max?: number; label: string; suffix?: string }) {
  const v = value ?? 0;
  return (
    <div className="flex items-stretch overflow-hidden rounded-[var(--radius-ficha)] border border-field bg-paper">
      <button type="button" aria-label={`Diminuir ${label}`} onClick={() => onChange(Math.max(min, Math.round((v - step) * 100) / 100))} className="w-10 shrink-0 text-xl font-bold hover:bg-chalk-2">
        −
      </button>
      <input
        aria-label={label}
        inputMode="decimal"
        value={value === null ? "" : String(value).replace(".", ",")}
        onChange={(e) => {
          const raw = e.target.value.replace(",", ".");
          if (raw === "") return onChange(null);
          const n = Number(raw);
          if (!Number.isNaN(n)) onChange(Math.min(max, Math.max(min, n)));
        }}
        className="num w-full min-w-0 border-x border-rule bg-transparent text-center text-lg font-bold focus:outline-none"
      />
      {suffix ? <span className="hidden" /> : null}
      <button type="button" aria-label={`Aumentar ${label}`} onClick={() => onChange(Math.min(max, Math.round((v + step) * 100) / 100))} className="w-10 shrink-0 text-xl font-bold hover:bg-chalk-2">
        +
      </button>
    </div>
  );
}

/** Botão só com ícone, com área de toque de 44 px e rótulo acessível obrigatório. */
export function IconButton({ label, children, className, tone = "neutral", ...rest }: { label: string; tone?: "neutral" | "danger" } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cx(
        "grid size-11 shrink-0 place-items-center rounded-[var(--radius-ficha)] transition-colors hover:bg-chalk-2 disabled:cursor-not-allowed disabled:opacity-30",
        tone === "danger" ? "text-danger" : "text-iron",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export interface SheetAction {
  label: string;
  icon?: ReactNode;
  onSelect: () => void;
  tone?: "neutral" | "danger";
  hint?: string;
  disabled?: boolean;
}

/**
 * Folha de ações (lista de botões grandes num diálogo): o padrão do app para "mais opções".
 * Mais confiável no celular do que menus flutuantes.
 */
export function ActionSheet({ open, onClose, title, actions }: { open: boolean; onClose: () => void; title: string; actions: SheetAction[] }) {
  return (
    <Dialog open={open} onClose={onClose} title={title}>
      <ul className="-m-2 space-y-1">
        {actions.map((a) => (
          <li key={a.label}>
            <button
              type="button"
              disabled={a.disabled}
              onClick={() => {
                onClose();
                a.onSelect();
              }}
              className={cx(
                "flex min-h-12 w-full items-center gap-3 rounded-[var(--radius-ficha)] px-3 py-2.5 text-left font-semibold transition-colors hover:bg-chalk disabled:cursor-not-allowed disabled:opacity-40",
                a.tone === "danger" ? "text-danger" : "text-iron",
              )}
            >
              {a.icon ? <span className="grid size-5 shrink-0 place-items-center">{a.icon}</span> : null}
              <span className="min-w-0 flex-1">
                <span className="block">{a.label}</span>
                {a.hint ? <span className="block text-sm font-normal text-steel">{a.hint}</span> : null}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}
