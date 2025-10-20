import { CheckCircle2, Clock, FileText, Loader2, XCircle } from "lucide-react";
import { Statut } from "../dashboard/types";
export function statusBadge(statut: Statut) {
    const base =
      "inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-medium";
    switch (statut) {
      case "En cours de traitement":
        return { cls: `${base} bg-amber-50 text-amber-700`, Icon: Clock, label: statut };
      case "Scoring en cours":
        return { cls: `${base} bg-sky-50 text-sky-700`, Icon: Loader2, label: statut };
      case "Documents manquants":
        return { cls: `${base} bg-violet-50 text-violet-700`, Icon: FileText, label: statut };
      case "Accepté":
        return { cls: `${base} bg-emerald-50 text-emerald-700`, Icon: CheckCircle2, label: statut };
      case "Refusé":
        return { cls: `${base} bg-rose-50 text-rose-700`, Icon: XCircle, label: statut };
    }
  }