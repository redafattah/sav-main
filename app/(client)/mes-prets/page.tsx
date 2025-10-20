"use client";

import { useMemo, useState } from "react";
import {
  Search,
  CreditCard,
  Car,
  CheckCircle2,
  Handshake,
  BadgePercent,
  Wrench,
} from "lucide-react";

import { PRETS_ACTIFS } from "../dashboard/data/pret";
import { formatDate, mad, progress } from "../dashboard/utils/stats";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

/** --- Helpers: normalize a loan type into a tab bucket --- */
type TabId = "tous" | "perso" | "auto" | "leasing" | "loa" | "equipement";

function toTabId(typeCredit: string | undefined): Exclude<TabId, "tous"> {
  const t = (typeCredit ?? "").toLowerCase();
  if (t.includes("auto")) return "auto";
  if (t.includes("leasing")) return "leasing";
  if (t.includes("loa")) return "loa";
  if (t.includes("équipement") || t.includes("equipement")) return "equipement";
  if (t.includes("personnel") || t.includes("perso")) return "perso";
  // default bucket if not matched
  return "perso";
}

const TABS: Array<{ id: TabId; label: string; Icon: any }> = [
  { id: "tous", label: "Tous", Icon: CreditCard },
  { id: "perso", label: "Perso", Icon: CreditCard },
  { id: "auto", label: "Auto", Icon: Car },
  { id: "leasing", label: "Leasing", Icon: Handshake },
  { id: "loa", label: "LOA", Icon: BadgePercent },
  { id: "equipement", label: "Équipement", Icon: Wrench },
];

/** -------- Page -------- */
export default function PretsActifsPage() {
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<TabId>("tous");

  // Build buckets once
  const buckets = useMemo(() => {
    const base: Record<TabId, typeof PRETS_ACTIFS> = {
      tous: [],
      perso: [],
      auto: [],
      leasing: [],
      loa: [],
      equipement: [],
    };
    PRETS_ACTIFS.forEach((p) => {
      const id = toTabId(p.typeCredit);
      base.tous.push(p);
      base[id].push(p);
    });
    return base;
  }, []);

  // Apply tab filter
  const tabFiltered = useMemo(() => {
    return tab === "tous" ? buckets.tous : buckets[tab];
  }, [buckets, tab]);

  // Apply search
  const prets = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return tabFiltered;
    return tabFiltered.filter((p) =>
      `${p.refDossier ?? ""} ${p.typeCredit ?? ""}`.toLowerCase().includes(term)
    );
  }, [q, tabFiltered]);

  return (
    <div className="">
      {/* Header */}
      <header className="mb-6">
        <h1 className="text-xl font-semibold">Mes prêts actifs</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Suivi de vos crédits en cours de remboursement chez Sofac.
        </p>
      </header>

      {/* Search + Tabs */}
      <div className="mb-4 flex flex-col gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-2 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Rechercher (ex. « Crédit auto » ou référence dossier)…"
            className="pl-8 h-9"
          />
        </div>

        <Tabs value={tab} onValueChange={(v) => setTab(v as TabId)}>
          <TabsList className="grid w-full grid-cols-6 sm:w-auto">
            {TABS.map(({ id, label, Icon }) => {
              const count =
                id === "tous"
                  ? buckets.tous.length
                  : buckets[id].length;

              return (
                <TabsTrigger key={id} value={id} className="gap-2">
                  <Icon className="size-4" />
                  <span className="hidden sm:inline">{label}</span>
                  <span className="sm:ml-1 rounded bg-muted px-1.5 text-xs">{count}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {TABS.map(({ id }) => (
            <TabsContent key={id} value={id} className="mt-2">
              {id === tab && (
                <>
                  {/* List */}
                  <div className="space-y-3">
                    {prets.map((p) => {
                      const pct = progress(p);
                      return (
                        <div
                          key={p.id}
                          className="border bg-card p-4 transition-colors hover:bg-accent"
                        >
                          {/* Row 1: ref + type + statut */}
                          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                            <div className="flex items-center gap-2">
                              <Car className="size-4 text-muted-foreground" />
                              <span className="text-sm font-medium">{p.typeCredit}</span>
                              <span className="text-xs text-muted-foreground">{p.refDossier}</span>
                            </div>

                            <div className="flex items-center gap-2">
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[11px] font-medium text-emerald-700">
                                <CheckCircle2 className="size-3.5" />
                                {p.statut}
                              </span>
                            </div>
                          </div>

                          {/* Progress */}
                          <div className="mt-3">
                            <Progress value={pct} className="h-2" aria-label="Progression de remboursement" />
                            <div className="mt-1 text-right text-xs text-muted-foreground">
                              {pct}% remboursé
                            </div>
                          </div>

                          {/* Grid d’infos */}
                          <div className="mt-4 grid grid-cols-2 gap-4 text-sm md:grid-cols-4">
                            <Info label="Montant initial" value={mad(p.montant)} />
                            <Info label="Durée" value={`${p.dureeMois} mois`} />
                            <Info
                              label="Mensualité"
                              value={
                                <span className="inline-flex items-center gap-1 font-medium">
                                  <CreditCard className="size-3.5" />
                                  {mad(p.mensualite)}
                                </span>
                              }
                            />
                            <Info label="Dernière mise à jour" value={formatDate(p.derniereMaj)} />
                          </div>

                          {/* Récap paiement */}
                          <div className="mt-3 text-xs text-muted-foreground">
                            Déjà payé : <span className="font-medium">{mad(p.dejaPaye)}</span> | Restant dû :{" "}
                            <span className="font-medium">{mad(p.restantDu)}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Empty state */}
                  {prets.length === 0 && (
                    <div className="mt-10 rounded-xl border bg-card p-8 text-center">
                      <Search className="mx-auto mb-2 size-6 text-muted-foreground" />
                      <h3 className="text-sm font-medium">Aucun prêt dans cet onglet</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Essayez un autre mot-clé ou changez d’onglet.
                      </p>
                    </div>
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

/** -------- Small info cell -------- */
function Info({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col">
      <div className="text-[11px] leading-none text-muted-foreground">{label}</div>
      <div className="mt-1 font-medium">{value}</div>
    </div>
  );
}
