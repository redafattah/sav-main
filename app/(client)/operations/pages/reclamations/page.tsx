"use client";

import {
  HelpCircle,
  FileWarning,
  AlertTriangle,
  MessageSquare,
  UserCircle2,
  FolderCheck,
  MailCheck,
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
    title: "Réclamations administratives",
    description:
      "Traitement des réclamations liées aux informations personnelles, changements de RIB, ou erreurs sur dossier.",
    icon: FileWarning,
  },
  {
    title: "Réclamations financières",
    description:
      "Gestion des réclamations portant sur les paiements, remboursements, échéances ou montants débités.",
    icon: AlertTriangle,
  },
  {
    title: "Réclamations techniques",
    description:
      "Signalement d’un dysfonctionnement technique lié aux systèmes internes, portails ou échanges de données.",
    icon: MessageSquare,
  },
  {
    title: "Réclamations clients",
    description:
      "Prise en charge des plaintes exprimées directement par les clients concernant le service ou les délais.",
    icon: UserCircle2,
  },
  {
    title: "Suivi et clôture des réclamations",
    description:
      "Mise à jour du statut des réclamations, envoi des réponses officielles et archivage du traitement effectué.",
    icon: MailCheck,
  },
  {
    title: "Réclamations catégorisées / statistiques",
    description:
      "Classement et analyse des réclamations selon la nature et la fréquence pour amélioration continue.",
    icon: FolderCheck,
  },
];

export default function ReclamationsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* 🧭 Header */}
      <div>
        <h1 className="text-2xl font-semibold flex items-center gap-2">
          <HelpCircle className="size-6 text-blue-600" />
          Gestion des réclamations
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Centralisation, traitement et suivi des réclamations clients et internes.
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
