import { Briefcase, UserCheck, Users } from "lucide-react";

export const CLASSES_DISPONIVEIS = [
  { id: "jovens", nome: "Classe de Jovens", icon: Users, color: "bg-indigo-600", light: "bg-indigo-50", text: "text-indigo-600" },
  { id: "jovens-adultos", nome: "Classe de Jovens Adultos", icon: Briefcase, color: "bg-amber-600", light: "bg-amber-50", text: "text-amber-600" },
  { id: "juvenis", nome: "Classe de Juvenis", icon: UserCheck, color: "bg-emerald-600", light: "bg-emerald-50", text: "text-emerald-600" },
];

export function nomeDaClasse(id: string) {
  return CLASSES_DISPONIVEIS.find(classe => classe.id === id)?.nome ?? "";
}
