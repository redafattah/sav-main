// app/operations/page.tsx
"use client";

import Link from "next/link";

import { useState, useMemo } from "react";
import { OPERATIONS } from "./data/operation";
import { Operation } from "../dashboard/types";
import { Search } from "lucide-react";
import { OperationCard } from "./OpeationCard";




export default function OperationsPage() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return OPERATIONS;
    return OPERATIONS.filter(
      (op) =>
        op.label.toLowerCase().includes(s) ||
        op.description.toLowerCase().includes(s)
    );
  }, [q]);

  return (
    <div className="">
      {/* Header */}
      <header className="mb-6">
       
        <h1 className="mt-1 text-xl font-semibold tracking-tight">
          Opérations SAV
        </h1>
        <p className="mt-1  text-sm text-muted-foreground">
          Accédez rapidement aux opérations de service après-vente&nbsp;: consultation
          de dossier, mise à jour d’informations, remboursements / cessions et report d’échéance.
        </p>

      
      </header>

      {/* Grid of operation cards */}
      <section className="grid gap-4 sm:grid-cols-2  lg:grid-cols-2">
      {filtered.map((op) => (
  <OperationCard
    key={op.key} // réservé à React
    label={op.label}
    href={op.href}
    description={op.description}
    Icon={op.Icon}
    badge={op.badge}
  />
))}
      </section>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="mt-12  border bg-card p-8 text-center">
          <Search className="mx-auto mb-2 size-6 text-muted-foreground" />
          <h3 className="text-sm font-medium">Aucune opération trouvée</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Essayez un autre mot-clé.
          </p>
        </div>
      )}
    </div>
  );
}

