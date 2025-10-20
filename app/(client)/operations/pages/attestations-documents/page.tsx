"use client";

import {
  FileSignature,
  Stamp,
  CheckCircle,
  ShieldCheck,
  FileBadge,
  FileText,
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
    title: "Délivrance d’attestation de solde",
    description:
      "Émission d’un document certifiant que le crédit est totalement remboursé et sans solde restant dû.",
    icon: CheckCircle,
  },
  {
    title: "Délivrance de mainlevée et décharges",
    description:
      "Fourniture d’un justificatif levant la garantie sur le bien financé après remboursement complet.",
    icon: ShieldCheck,
  },
  {
    title: "Délivrance de mainlevée flottes",
    description:
      "Émission d’un document de mainlevée spécifique aux véhicules de flotte ou financement multi-biens.",
    icon: FileBadge,
  },
  {
    title: "Substitution de gages",
    description:
      "Remplacement ou mise à jour du bien gagé dans le cadre d’un prêt ou leasing en cours. (Responsable : Samira)",
    icon: Stamp,
  },
  {
    title: "Autorisation de quitter le territoire – Agences",
    description:
      "Délivrance d’une autorisation administrative permettant la sortie du véhicule du territoire national.",
    icon: FileText,
  },
];

export default function AttestationsDocumentsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* 🧭 Header */}
      <div>
        <h1 className="text-2xl font-semibold flex items-center gap-2">
          <FileSignature className="size-6 text-blue-600" />
          Attestations et documents officiels
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Délivrance de documents officiels relatifs aux crédits, gages et mainlevées.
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
