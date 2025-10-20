"use client";

import {
  FileCheck,
  ArrowDownCircle,
  ArrowUpCircle,
  Share2,
  Split,
  DollarSign,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const operations = [
  {
    title: "RPAT – Remboursement total par anticipation",
    description:
      "Règlement complet du solde du crédit avant son échéance initiale. Traitement effectué par la caisse (chèques / virements).",
    icon: ArrowDownCircle,
  },
  {
    title: "RPAP – Remboursement partiel par anticipation",
    description:
      "Versement partiel effectué avant l’échéance pour réduire le capital restant dû et/ou la durée du crédit.",
    icon: ArrowUpCircle,
  },
  {
    title: "CTA – Cession totale anticipée (LOA)",
    description:
      "Transfert complet de contrat LOA vers un nouveau titulaire avant la fin du financement.",
    icon: Share2,
  },
  {
    title: "CPA – Cession partielle anticipée (LOA)",
    description:
      "Transfert partiel de contrat LOA ou modification du titulaire d’un ou plusieurs biens.",
    icon: Split,
  },
  {
    title: "Remboursement des trop-perçus",
    description:
      "Restitution des montants perçus en excès suite à un remboursement, une erreur ou une clôture de dossier.",
    icon: DollarSign,
  },
];

export default function RemboursementsCessionsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* 🧭 Header */}
      <div>
        <h1 className="text-2xl font-semibold flex items-center gap-2">
          <FileCheck className="size-6 text-blue-600" />
          Remboursements et cessions
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Gérez les remboursements anticipés, cessions LOA et opérations de restitution.
        </p>
      </div>

      <Separator />

      {/* 🧩 Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {operations.map((op) => (
          <Card
            key={op.title}
            className="hover:shadow-md transition-all duration-200 border border-muted/40"
          >
            <CardHeader className="flex flex-col items-start gap-2 pb-2">
              <op.icon className="size-5 mb-4 text-blue-600" />
              <div>
                <CardTitle className="text-base">{op.title}</CardTitle>
                <CardDescription>{op.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <button className="text-sm text-blue-600 hover:underline mt-2">
                Voir détails →
              </button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
