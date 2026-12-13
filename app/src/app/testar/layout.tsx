import type { Metadata } from "next";
import { Piso } from "@/components/piso";

export const metadata: Metadata = { title: "Versão de teste", robots: { index: false, follow: false } };

export default function TestarLayout({ children }: { children: React.ReactNode }) {
  return <Piso>{children}</Piso>;
}
