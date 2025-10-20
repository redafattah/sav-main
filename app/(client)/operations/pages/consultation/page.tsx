// app/operations/consultation/page.tsx
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Search,
  Files,
  Table2,
  BadgeCheck,
  Receipt,
  CalendarDays,
  FileText,
  ChevronRight,
} from "lucide-react";

type CardItem = {
  id: string;
  label: string;
  href: string;
  description: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

const ITEMS: CardItem[] = [
  {
    id: "contrats",
    label: "Mes contrats",
    href: "/operations/consultation/mes-contrats",
    description:
      "Consultez vos contrats actifs/clos, conditions, TAEG, garanties et échéanciers associés.",
    Icon: Files,
  },
  {
    id: "contrats",
    label: "Mes factures",
    href: "/operations/consultation/mes-factures",
    description:
      "Consultez vos contrats actifs/clos, conditions, TAEG, garanties et échéanciers associés.",
    Icon: Files,
  },
  {
    id: "amortissement",
    label: "Tableau d’amortissement",
    href: "/operations/pages/consultation/tableaux-amortissement",
    description:
      "Visualisez le détail des mensualités (capital, intérêts, assurance) et le restant dû.",
    Icon: Table2,
  },
  {
    id: "mainlevee",
    label: "Mainlevée",
    href: "/operations/consultation/mainlevee",
    description:
      "Suivez l’état de la mainlevée de gage / hypothèque et téléchargez les documents associés.",
    Icon: BadgeCheck,
  },
  {
    id: "historique",
    label: "Historique des paiements",
    href: "/operations/consultation/historique-paiements",
    description:
      "Accédez aux règlements passés, reçus PDF et éventuels incidents de paiement.",
    Icon: Receipt,
  },
  {
    id: "echeances",
    label: "Échéances à venir",
    href: "/operations/consultation/echeances-a-venir",
    description:
      "Prochaine échéance, montant, date d’exigibilité et statut (prélevé, en attente…).",
    Icon: CalendarDays,
  },
  {
    id: "attestations",
    label: "Attestations & documents",
    href: "/operations/consultation/attestations",
    description:
      "Téléchargez attestations de situation, de solde, certificats d’assurance, etc.",
    Icon: FileText,
  },
];

export default function ConsultationPage() {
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
    <div className="">
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-xl font-semibold tracking-tight">Consultations</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
          Accédez rapidement à vos informations : contrats, amortissement, mainlevée,
          paiements, échéances et attestations.
        </p>

        <div className="mt-4 flex items-center gap-2 rounded-md border bg-card px-2">
          <Search className="size-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Rechercher une rubrique…"
            className="h-9 w-full bg-transparent text-sm outline-none"
          />
        </div>
      </header>

      {/* Grid */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((it) => (
          <Card key={it.id} item={it} />
        ))}
      </section>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="mt-12 border bg-card p-8 text-center">
          <Search className="mx-auto mb-2 size-6 text-muted-foreground" />
          <h3 className="text-sm font-medium">Aucune rubrique trouvée</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Essayez un autre mot-clé.
          </p>
        </div>
      )}
    </div>
  );
}

function Card({ item }: { item: CardItem }) {
  const { label, href, description, Icon } = item;

  return (
    <Link
      href={href}
      className="group block border bg-card p-4 hover:bg-accent transition-colors"
    >
      <div className="flex items-start gap-3">
        <div className="flex size-9 items-center justify-center border bg-background">
          <Icon className="size-5 text-muted-foreground" />
        </div>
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
