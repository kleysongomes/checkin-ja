import { redirect } from "next/navigation";
import { TELA_PROFESSORES_ATIVA } from "@/lib/professores";

export default function ProfessoresLayout({ children }: { children: React.ReactNode }) {
  if (!TELA_PROFESSORES_ATIVA) redirect("/ranking");
  return children;
}
