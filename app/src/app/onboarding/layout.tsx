import { Piso } from "@/components/piso";

/** O app mora no piso escuro (tema "Chão de academia"): ver components/piso.tsx. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <Piso>{children}</Piso>;
}
