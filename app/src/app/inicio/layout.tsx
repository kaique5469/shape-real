import type { Metadata } from "next";
import { Piso } from "@/components/piso";

// Porta de entrada do app instalado (start_url do manifesto, M-B RM-09): só decide para onde ir. Nunca entra em
// buscador. A página é de cliente; os metadados ficam neste layout (metadata só existe em componente de servidor).
export const metadata: Metadata = { title: "Abrindo", robots: { index: false, follow: false } };

export default function InicioLayout({ children }: { children: React.ReactNode }) {
  return <Piso>{children}</Piso>;
}
