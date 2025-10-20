"use client";

import Link from "next/link";
import {
  FileText,
  Banknote,
  Users,
  Calendar,
  Percent,
  Briefcase,
  Building2,
  ChevronRight,
  Search,
} from "lucide-react";
import { useMemo, useState } from "react";

/* -------------------------------------------------------------------------- */
/* 🧱 Data                                                                    */
/* -------------------------------------------------------------------------- */
type CardItem = {
  id: string;
  label: string;
  href: string;
  description: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

const ITEMS: CardItem[] = [
  {
    id: "administratif",
    label: "Changement administratif",
    href: "/operations/pages/infos-contact/changement-administratif",
    description:
      "Mettre à jour vos informations personnelles ou contractuelles (adresse, téléphone, état civil, etc.).",
    Icon: FileText,
  },
  {
    id: "rib",
    label: "Changement de RIB",
    href: "/operations/pages/infos-contact/changement-rib",
    description:
      "Modifier votre compte bancaire pour les prélèvements et remboursements. RIB et pièce d’identité requis.",
    Icon: Banknote,
  },
  {
    id: "quantieme",
    label: "Changement de quantième",
    href: "/operations/pages/infos-contact/changement-quantieme",
    description:
      "Modifier la date de prélèvement de vos mensualités selon les conditions de la société.",
    Icon: Calendar,
  },
  {
    id: "tiers",
    label: "Changement de tiers payeurs",
    href: "/operations/pages/infos-contact/changement-tiers-payeurs",
    description:
      "Ajouter ou mettre à jour un tiers payeur (entreprise, conjoint, garant). Des pièces justificatives seront demandées.",
    Icon: Users,
  },
  {
    id: "taux",
    label: "Changement de taux",
    href: "/operations/pages/infos-contact/changement-taux",
    description:
      "Soumettre une demande de révision du taux d’intérêt selon l’éligibilité du dossier.",
    Icon: Percent,
  },
  {
    id: "transfert",
    label: "Transfert de bien",
    href: "/operations/pages/infos-contact/transfert-de-bien",
    description:
      "Transfert d’un bien financé vers un autre client ou entre agences (à voir avec Lamya).",
    Icon: Building2,
  },
];

/* -------------------------------------------------------------------------- */
/* 🧭 Page Component                                                          */
/* -------------------------------------------------------------------------- */
export default function ChangementsAdministratifsPage() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return ITEMS;
    return ITEMS.filter(
      (it) =>
        it.label.toLowerCase().includes(s) ||
        it.description.toLowerCase().includes(s)
    );
  }, [q]);

  return (
    <div className="p-6">
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-xl font-semibold tracking-tight">
          Changements administratifs
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
          Gérez les modifications de vos informations administratives et contractuelles.
        </p>

        {/* Search */}
        <div className="mt-4 flex items-center gap-2 rounded-md border bg-card px-2">
          <Search className="size-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Rechercher une opération…"
            className="h-9 w-full bg-transparent text-sm outline-none"
          />
        </div>
      </header>

      {/* Cards grid */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((it) => (
          <Card key={it.id} item={it} />
        ))}
      </section>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 🪪 Card Component                                                          */
/* -------------------------------------------------------------------------- */
function Card({ item }: { item: CardItem }) {
  const { label, href, description, Icon } = item;

  return (
    <Link
      href={href}
      className="group block rounded-md border bg-card p-4 transition-all hover:bg-muted/30"
    >
      <div className="flex items-start gap-3">
        {/* Icon container */}
        <div className="flex size-9 items-center justify-center rounded-md border bg-background">
          <Icon className="size-5 text-muted-foreground" />
        </div>

        {/* Text content */}
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-medium">{label}</h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
            {description}
          </p>

          <div className="mt-3 inline-flex items-center gap-1 text-sm text-foreground/80 group-hover:underline">
            Ouvrir
            <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </div>
        </div>
      </div>
    </Link>
  );
}
