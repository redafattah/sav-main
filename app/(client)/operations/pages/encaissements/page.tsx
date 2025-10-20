"use client";

import {
  DollarSign,
  CreditCard,
  Receipt,
  PiggyBank,
  FileDown,
  ClipboardList,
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
    title: "Gestion des encaissements caisse",
    description:
      "Traitement des paiements reçus en chèques, espèces, effets, virements ou versements. Responsable : Caisse.",
    icon: CreditCard,
  },
  {
    title: "Gestion des arrêtés de caisse encaissements",
    description:
      "Consolidation et validation des opérations de caisse (virements, versements) pour clôture journalière.",
    icon: ClipboardList,
  },
  {
    title: "RPAT – Saisie des versements / virements",
    description:
      "Saisie et suivi des règlements liés aux remboursements totaux anticipés (RPAT).",
    icon: FileDown,
  },
  {
    title: "Remboursement des trop-perçus",
    description:
      "Traitement et restitution des montants perçus en excès suite à un ajustement ou clôture de crédit.",
    icon: PiggyBank,
  },
  {
    title: "Edition de factures / tableaux d’amortissement",
    description:
      "Génération de documents comptables à la demande du client ou du service financier.",
    icon: Receipt,
  },
];

export default function EncaissementsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* 🧭 Header */}
      <div>
        <h1 className="text-2xl font-semibold flex items-center gap-2">
          <DollarSign className="size-6 text-blue-600" />
          Encaissements et caisse
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Suivi et gestion des opérations de caisse, des versements et des encaissements clients.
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
            <CardHeader className="flex flex-row items-center gap-2 pb-2">
              <op.icon className="size-5 text-blue-600" />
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
