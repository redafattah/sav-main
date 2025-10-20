// loading.tsx
"use client";

import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="">
      {/* Header */}
      <header className="mb-6">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="mt-2 h-4 w-80" />
      </header>

      {/* List skeletons */}
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="border bg-card p-4">
            {/* Row 1 */}
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-2">
                <Skeleton className="h-4 w-4 rounded" />
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-3 w-32" />
              </div>
              <div className="flex items-center gap-2">
                <Skeleton className="h-6 w-32 rounded-full" />
              </div>
            </div>

            {/* Progress */}
            <div className="mt-3">
              <Skeleton className="h-2 w-full rounded-full" />
              <div className="mt-1 flex justify-end">
                <Skeleton className="h-3 w-24" />
              </div>
            </div>

            {/* Grid d’infos */}
            <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
              {[...Array(4)].map((_, j) => (
                <div key={j} className="space-y-1">
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="h-4 w-28" />
                </div>
              ))}
            </div>

            {/* Récap paiement */}
            <div className="mt-3">
              <Skeleton className="h-3 w-56" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
