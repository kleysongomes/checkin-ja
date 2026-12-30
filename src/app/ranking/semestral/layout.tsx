import { redirect } from "next/navigation";
import { PREMIACAO_ATIVA } from "@/lib/premiacao";

// Com a premiação inativa, links antigos para esta tela voltam ao ranking geral.
export default function SemestralLayout({ children }: { children: React.ReactNode }) {
  if (!PREMIACAO_ATIVA) redirect("/ranking");
  return children;
}
