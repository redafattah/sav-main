// app/dashboard/loading.tsx
"use client";

import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <header>
        <Skeleton className="h-6 w-48" />
        <Skeleton className="mt-2 h-4 w-80" />
      </header>

      {/* KPIs */}
      <section className="grid gap-4 rounded-xl bg-white p-4 sm:grid-cols-2 lg:grid-cols-4">
        <Skeleton className="col-span-4 mb-2 h-6 w-40" />
        {[...Array(4)].map((_, i) => (
          <div key={i} className="rounded-xl border p-4 space-y-3">
            <Skeleton className="h-6 w-6 rounded-full" />
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-6 w-20" />
          </div>
        ))}
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Demandes récentes + donut */}
        <section className="lg:col-span-2 rounded-xl bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-4 w-20" />
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {/* Demandes list */}
            <div className="grid gap-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="rounded-xl border p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-5 w-28 rounded-full" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="h-4 w-4 rounded-full" />
                  </div>
                </div>
              ))}
            </div>

            {/* Donut placeholder */}
            <div className="rounded-xl border p-4 flex items-center justify-center">
              <Skeleton className="h-48 w-48 rounded-full" />
            </div>
          </div>
        </section>

        {/* Prêts actifs */}
        <section className="rounded-xl bg-white p-4 space-y-4">
          <div className="flex items-center justify-between">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-4 w-20" />
          </div>

          <div className="grid gap-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="rounded-xl border p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-4 w-4 rounded-full" />
                </div>
                <Skeleton className="h-2 w-full rounded-full" />
                <div className="flex items-center justify-between">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-20" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Quick links */}
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="rounded-xl border p-4 space-y-3">
            <Skeleton className="h-5 w-5" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-48" />
          </div>
        ))}
      </section>
    </div>
  );
}
