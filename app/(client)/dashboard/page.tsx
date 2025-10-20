"use client";

import Link from "next/link";
import {
  Gauge,
  ListChecks,
  CreditCard,
  FileText,
  Receipt,
  CalendarDays,
  UserCog,
  ChevronRight,
  FileText as FileDoc,
  ArrowRight,
} from "lucide-react";

import { DemandesStatusDonut } from "./Donuts";
import QuickLink from "./QuickLink";
import StatCard from "./StatCard";
import StatusBadge from "./StatBadge";
import { DEMANDES } from "./data/demande";
import { PRETS_ACTIFS } from "./data/pret";
import {
  getActionsRequises,
  getDemandesEnCours,
  getMontantRestantTotal,
  mad,
  progressPercent,
} from "./utils/stats";
import { PretCard } from "./PretCard";

/* -------------------------------------------------------------------------- */
/* 🧩 Small Section Header Component                                          */
/* -------------------------------------------------------------------------- */
function SectionHeader({ title, href }: { title: string; href?: string }) {
  return (
    <div className="mb-4 flex items-center justify-between flex-wrap gap-2">
      <h2 className="text-base font-medium text-muted-foreground">{title}</h2>
      {href && (
        <Link
          href={href}
          className="text-xs flex items-center gap-1 text-blue-500 hover:underline"
        >
          Voir toutes
          <ArrowRight className="size-4" />
        </Link>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 🏠 Dashboard Page                                                          */
/* -------------------------------------------------------------------------- */
export default function DashboardPage() {
  const demandesEnCours = getDemandesEnCours(DEMANDES);
  const actionsRequises = getActionsRequises(DEMANDES);
  const pretsActifs = PRETS_ACTIFS;
  const montantRestantTotal = getMontantRestantTotal(pretsActifs);

  const kpis = [
    {
      icon: <ListChecks className="size-6 text-orange-400" />,
      label: "Demandes en cours",
      value: demandesEnCours.length,
      href: "/mes-demandes/en-cours",
    },
    {
      icon: <CreditCard className="size-6 text-teal-400" />,
      label: "Prêts actifs",
      value: pretsActifs.length,
      href: "/mes-prets/actifs",
    },
    {
      icon: <FileDoc className="size-6 text-amber-400" />,
      label: "Actions requises",
      value: actionsRequises.length,
      href: "/mes-demandes/en-cours",
      hint: actionsRequises.length > 0 ? "Documents manquants" : undefined,
    },
    {
      icon: <Gauge className="size-6 text-pink-400" />,
      label: "Restant dû total",
      value: mad(montantRestantTotal),
      href: "/mes-prets/actifs",
    },
  ] as const;

  const quickLinks = [
    {
      href: "/operations/consultation",
      icon: <FileText className="size-5 text-muted-foreground" />,
      title: "Consultations",
      desc: "Contrats, amortissement, mainlevée…",
    },
    {
      href: "/operations/modifier-mes-infos",
      icon: <UserCog className="size-5 text-muted-foreground" />,
      title: "Modifier mes infos",
      desc: "RIB, tiers payeurs, taux",
    },
    {
      href: "/operations/remboursement-cessions",
      icon: <Receipt className="size-5 text-muted-foreground" />,
      title: "Remboursements & cessions",
      desc: "Simulation et suivi",
    },
    {
      href: "/operations/report-decheance",
      icon: <CalendarDays className="size-5 text-muted-foreground" />,
      title: "Report d’échéance",
      desc: "Demande sous conditions",
    },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Header */}
      <header>
        <h1 className="text-xl md:text-2xl font-semibold tracking-tight">
          Tableau de bord
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Vue d’ensemble de vos demandes et prêts chez Sofac.
        </p>
      </header>

      {/* KPIs */}
      <section className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <StatCard
            key={k.label}
            icon={k.icon}
            label={k.label}
            value={k.value}
            href={k.href}
          />
        ))}
      </section>

      {/* Main sections */}
      <div className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {/* Demandes récentes + donut */}
        <section className="rounded-xl bg-white p-4 md:p-6 lg:col-span-2">
          <SectionHeader title="Demandes récentes" href="/mes-demandes" />
          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-3">
              {DEMANDES.slice(0, 6).map((d) => (
                <Link
                  key={d.id}
                  href={`/mes-demandes/${d.id}`}
                  className="group rounded-xl border p-4 transition-colors hover:bg-accent/40"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="truncate text-base font-medium">
                      {d.typeCredit}
                    </span>
                    <StatusBadge statut={d.statut} />
                  </div>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span className="truncate">
                      {mad(d.montantDemande)} · {d.dureeMois} mois
                    </span>
                    <ChevronRight className="size-4 opacity-60 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              ))}
            </div>

            <div className="rounded-xl border p-4 flex justify-center items-center min-h-[260px]">
              <DemandesStatusDonut demandes={DEMANDES} />
            </div>
          </div>
        </section>

        {/* Prêts actifs */}
        <section className="rounded-xl bg-accent/40 p-4 md:p-6">
          <SectionHeader title="Prêts actifs" href="/mes-prets" />
          <div className="flex flex-col gap-3 max-h-80 overflow-y-auto pr-2">
            {pretsActifs.map((p) => (
              <PretCard
                key={p.id}
                id={p.id}
                type={p.typeCredit}
                restantDu={p.restantDu}
                pct={progressPercent(p.montant, p.dejaPaye)}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Raccourcis */}
      <section className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {quickLinks.map((q) => (
          <QuickLink
            key={q.href}
            href={q.href}
            icon={q.icon}
            title={q.title}
            desc={q.desc}
          />
        ))}
      </section>
    </div>
  );
}
