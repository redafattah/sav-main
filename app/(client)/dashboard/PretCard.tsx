import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { mad } from "./utils/stats";

export function PretCard({
    id,
    type,
    restantDu,
    pct,
  }: {
    id: string;
    type: string;
    restantDu: number;
    pct: number;
  }) {
    return (
      <Link
        href={`/mes-prets/${id}`}
        className="group rounded-xl border p-4  bg-white transition-colors hover:bg-accent/40"
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="truncate text-sm font-medium">{type}</span>
          <ChevronRight className="size-4 opacity-60 transition-transform group-hover:translate-x-0.5" />
        </div>
        <div className="h-2 w-full rounded-full bg-muted">
          <div className="h-2 rounded-full bg-orange-400" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
          <span>{pct}% remboursé</span>
          <span>
            Restant&nbsp;:&nbsp;<span className="font-medium text-foreground">{mad(restantDu)}</span>
          </span>
        </div>
      </Link>
    );
  }
  