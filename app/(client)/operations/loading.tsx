// app/operations/loading.tsx
"use client";

import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="">
      {/* Header */}
      <header className="mb-6">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="mt-2 h-4 w-[38ch]" />
        <Skeleton className="mt-1 h-4 w-[60ch]" />
      </header>

      {/* Grid of operation cards */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-xl border bg-card p-6">
            {/* Icon + badge row */}
            <div className="mb-4 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
                <Skeleton className="h-6 w-6 rounded" />
              </div>
              <Skeleton className="h-5 w-16 rounded-full" />
            </div>

            {/* Title + description */}
            <Skeleton className="h-4 w-40" />
            <Skeleton className="mt-2 h-4 w-[46ch]" />
            <Skeleton className="mt-1 h-4 w-[38ch]" />

            {/* Footer link */}
            <Skeleton className="mt-4 h-4 w-20" />
          </div>
        ))}
      </section>
    </div>
  );
}
