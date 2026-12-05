"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { track } from "@/lib/analytics";

/**
 * Link de ação da página inicial que conta o toque (`landing_cta_clicked`, as mesmas portas do topo). Existe para a página
 * continuar componente de servidor: só o link vira cliente. `where` diz a seção ("personal", "final").
 */
export function CtaLink({ href, where, porta, className, children }: { href: string; where: string; porta: "personal" | "criar_painel" | "solo"; className?: string; children: ReactNode }) {
  return (
    <Link href={href} className={className} onClick={() => track("landing_cta_clicked", { where, porta })}>
      {children}
    </Link>
  );
}
