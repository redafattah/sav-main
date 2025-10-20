import { CalendarClock, FileSearch, Receipt, UserCog } from "lucide-react";
import { Operation } from "../../dashboard/types";

export const OPERATIONS: Operation[] = [
    {
      key: "consultation",
      label: "Consultations",
      href: "/operations/consultation",
      description:
        "Consulter l’état de vos dossiers, échéancier, TAEG, et historique de paiements.",
      Icon: FileSearch,
    },
    {
      key: "modifier-infos",
      label: "Modifications des informations",
      href: "/operations/modifier-mes-infos",
      description:
        "Mettre à jour vos coordonnées (adresse, téléphone, RIB) et pièces justificatives.",
      Icon: UserCog,
    },
    {
      key: "remboursement-cessions",
      label: "Remboursements & Cessions",
      href: "/operations/remboursement-cessions",
      description:
        "Simuler un remboursement anticipé, suivre une cession de crédit ou un rachat.",
      Icon: Receipt,
    },
    {
      key: "report-echeance",
      label: "Report d’échéance",
      href: "/operations/report-decheance",
      description:
        "Demander un report de mensualité (selon éligibilité) et consulter les conditions.",
      Icon: CalendarClock,
  
    },
  ];