"use client";

import {
  RefreshCcw,
  CalendarClock,
  FileEdit,
  Undo2,
  FileX,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const operations = [
  {
    title: "Report d’échéance / Capitalisation",
    description:
      "Décalage temporaire des échéances ou ajout des intérêts non payés au capital restant dû.",
    icon: CalendarClock,
  },
  {
    title: "Rééchelonnement",
    description:
      "Modification du plan de remboursement afin d’alléger les mensualités et prolonger la durée du prêt.",
    icon: RefreshCcw,
  },
  {
    title: "Préparation d’avenants",
    description:
      "Émission d’un avenant pour formaliser les changements de conditions contractuelles (durée, taux, etc.).",
    icon: FileEdit,
  },
  {
    title: "Opération d’annulation de dossiers de crédits",
    description:
      "Annulation d’un dossier avant ou après mise en place selon validation du service concerné.",
    icon: FileX,
  },
  {
    title: "Rétablissement / Correction d’erreur",
    description:
      "Correction de données administratives ou d’opérations erronées sur le dossier client.",
    icon: Undo2,
  },
];

export default function AmenagementsCreditPage() {
  return (
    <div className="p-6 space-y-6">
      {/* 🧭 Header */}
      <div>
        <h1 className="text-2xl font-semibold flex items-center gap-2">
          <RefreshCcw className="size-6 text-blue-600" />
          Aménagements de crédit
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Gérez les reports, rééchelonnements et avenants liés aux crédits.
        </p>
      </div>

      <Separator />

      {/* 🧩 Cards list */}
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
