"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Search,
  CreditCard,
  Car,
  ChevronRight,
  FileText,
  LifeBuoy,
  AlertTriangle,
} from "lucide-react";
import Link from "next/link";

import { DEMANDES } from "../dashboard/data/demande";
import { formatDate, mad } from "../dashboard/utils/stats";
import { Stat } from "@/components/ui/Stat";
import { statusBadge } from "./Badge";
import { Input } from "@/components/ui/input";
import {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
} from "@/components/ui/tabs";

type Demande = (typeof DEMANDES)[number] & {
  // optional: if absent, we'll treat it as "demande_pret"
  categorie?: "reclamation" | "demande_pret" | "demande_sav";
};

const TABS: Array<{
  id: "tous" | "reclamation" | "demande_pret" | "demande_sav";
  label: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}> = [
  { id: "tous", label: "Tous", Icon: FileText },
  { id: "reclamation", label: "Réclamations", Icon: AlertTriangle },
  { id: "demande_pret", label: "Demandes Prêt", Icon: FileText },
  { id: "demande_sav", label: "Demandes SAV", Icon: LifeBuoy },
];

function getCategorie(d: Demande): Demande["categorie"] {
  // Backward-compatible: default to "demande_pret" when not provided
  return d.categorie ?? "demande_pret";
}

export default function MesDemandesPage() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<"tous" | "reclamation" | "demande_pret" | "demande_sav">("tous");

  // Precompute per-tab buckets (for counts + quick filtering)
  const buckets = useMemo(() => {
    const base = {
      tous: [] as Demande[],
      reclamation: [] as Demande[],
      demande_pret: [] as Demande[],
      demande_sav: [] as Demande[],
    };
    (DEMANDES as Demande[]).forEach((d) => {
      const cat = getCategorie(d);
      base.tous.push(d);
      if (cat === "reclamation") base.reclamation.push(d);
      else if (cat === "demande_sav") base.demande_sav.push(d);
      else base.demande_pret.push(d);
    });
    return base;
  }, []);

  // Apply tab filter
  const tabFiltered = useMemo<Demande[]>(() => {
    if (tab === "tous") return buckets.tous;
    return buckets[tab];
  }, [buckets, tab]);

  // Apply search filter
  const demandes = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return tabFiltered;
    return tabFiltered.filter((d) =>
      `${d.refDossier ?? ""} ${d.typeCredit ?? ""}`.toLowerCase().includes(term)
    );
  }, [q, tabFiltered]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Mes demandes</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Suivi de vos dossiers de crédit auto, personnel, LOA, leasing, SAV et réclamations.
          </p>
        </div>

        {/* Optional: quick action */}
        <Link
          href="/nouvelle-demande"
          className="inline-flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-sm font-medium hover:bg-accent"
        >
          <Plus className="size-4" />
          Nouvelle demande
        </Link>
      </header>

      {/* Search + Tabs */}
      <div className="flex flex-col gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Rechercher (ex. « Crédit auto » ou référence dossier)…"
            className="pl-8 h-9"
          />
        </div>

        <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)}>
          <TabsList className="grid w-full grid-cols-4 sm:w-auto">
            {TABS.map(({ id, label, Icon }) => {
              const count =
                id === "tous"
                  ? buckets.tous.length
                  : id === "reclamation"
                  ? buckets.reclamation.length
                  : id === "demande_sav"
                  ? buckets.demande_sav.length
                  : buckets.demande_pret.length;

              return (
                <TabsTrigger key={id} value={id} className="gap-2">
                  <Icon className="size-4" />
                  <span className="hidden sm:inline">{label}</span>
                  <span className="sm:ml-1 rounded bg-muted px-1.5 text-xs">{count}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {/* Single list, rendered once; TabsContent kept for semantics */}
          {TABS.map(({ id }) => (
            <TabsContent key={id} value={id} className="mt-4">
              {id === tab && (
                <>
                  {demandes.length === 0 ? (
                    <EmptyState query={q} />
                  ) : (
                    <ul className="space-y-2">
                      {demandes.map((d) => {
                        const s = statusBadge(d.statut);
                        return (
                          <li key={d.id}>
                            <Link
                              href={`/mes-demandes/${d.id}`}
                              className="group block rounded-xl border bg-card/50 px-4 py-3 transition-colors hover:bg-accent focus:outline-none"
                            >
                              {/* Row 1 */}
                              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                                <div className="flex min-w-0 items-center gap-2 text-sm">
                                  <Car className="size-4 text-muted-foreground" />
                                  <span className="truncate font-medium">{d.typeCredit}</span>
                                  <span className="text-xs text-muted-foreground">{d.refDossier}</span>
                                </div>

                                <div className="flex items-center gap-2">
                                  <span className={s.cls}>
                                    <s.Icon className="size-3.5" />
                                    {s.label}
                                  </span>
                                  <ChevronRight className="size-4 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                                </div>
                              </div>

                              {/* Divider */}
                              <div className="my-3 h-px w-full bg-border" />

                              {/* Row 2: 4 symmetric stats */}
                              <div className="grid grid-cols-2 gap-4 text-sm md:grid-cols-4">
                                <Stat label="Montant" value={mad(d.montantDemande)} />
                                <Stat label="Durée" value={`${d.dureeMois} mois`} />
                                <Stat
                                  label="Mensualité"
                                  value={
                                    <span className="inline-flex items-center gap-1 font-medium">
                                      <CreditCard className="size-3.5" />
                                      {mad(d.echeanceMensuelleEstimee)}
                                    </span>
                                  }
                                />
                                <Stat label="Mise à jour" value={formatDate(d.derniereMaj)} />
                              </div>

                              {/* Fine print */}
                              <p className="mt-2 text-xs text-muted-foreground">
                                {d.apport && (
                                  <>
                                    Apport : <span className="font-medium">{mad(d.apport)}</span>
                                    {d.taegIndicatif ? " | " : ""}
                                  </>
                                )}
                                {d.taegIndicatif && (
                                  <>
                                    TAEG indicatif :{" "}
                                    <span className="font-medium">{d.taegIndicatif}%</span>
                                  </>
                                )}
                                {!d.apport && !d.taegIndicatif && "—"}
                              </p>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}

/* --------- Minimal empty state --------- */
function EmptyState({ query }: { query: string }) {
  return (
    <div className="rounded-xl border bg-card/50 p-8 text-center">
      <p className="text-sm text-muted-foreground">
        Aucune demande ne correspond à <span className="font-medium">“{query || "—"}”</span>.
      </p>
      <p className="mt-1 text-xs text-muted-foreground">
        Essayez un autre terme (ex. <span className="font-medium">Crédit auto</span> ou une
        référence dossier), ou changez d’onglet.
      </p>
    </div>
  );
}
