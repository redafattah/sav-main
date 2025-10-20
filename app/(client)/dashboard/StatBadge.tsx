

    import {
  
        Clock,
        CheckCircle2,
        Loader2,
        FileText as FileDoc,
        XCircle,
   
      } from "lucide-react";

 
import { StatutDemande } from "./types";

export default function StatusBadge({ statut }: { statut: StatutDemande }) {
    const base = "inline-flex items-center gap-1 px-3 rounded-full py-2 text-[11px] font-medium";
    switch (statut) {
      case "En cours de traitement":
        return (
          <span className={`${base} bg-accent  `}>
            <Clock className="size-3.5" /> {statut}
          </span>
        );
      case "Scoring en cours":
        return (
          <span className={`${base} bg-accent `}>
            <Loader2 className="size-3.5" /> {statut}
          </span>
        );
      case "Documents manquants":
        return (
          <span className={`${base} bg-accent `}>
            <FileDoc className="size-3.5" /> {statut}
          </span>
        );
      case "Accepté":
        return (
          <span className={`${base} bg-emerald-50 text-emerald-700 border border-emerald-200`}>
            <CheckCircle2 className="size-3.5" /> {statut}
          </span>
        );
      case "Refusé":
        return (
          <span className={`${base} bg-rose-50 text-rose-700 border border-rose-200`}>
            <XCircle className="size-3.5" /> {statut}
          </span>
        );
    }
  }