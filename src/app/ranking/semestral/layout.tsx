import { redirect } from "next/navigation";
import { PREMIACAO_ATIVA } from "@/lib/premiacao";

export default function SemestralLayout({ children }: { children: React.ReactNode }) {
  if (!PREMIACAO_ATIVA) redirect("/ranking");
  return children;
}
