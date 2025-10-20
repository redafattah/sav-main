import Link from "next/link";
import { Operation } from "../dashboard/types";
import { ChevronRight } from "lucide-react";

export function OperationCard({
  label,
  href,
  description,
  Icon,
  badge,
}: Omit<Operation, "key">) {
  return (
    <Link
      href={href}
      className="group relative flex flex-col rounded-xl border bg-card p-6 transition hover:border-primary/40 hover:shadow-sm"
    >
      {/* Icon + optional badge */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
          <Icon className="size-6 text-foreground" />
        </div>
        {badge && (
          <span className="rounded-full border px-2 py-0.5 text-[10px] text-muted-foreground">
            {badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="text-base font-semibold leading-tight">{label}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
          {description}
        </p>
      </div>

      {/* Footer link */}
      <div className="mt-4 inline-flex items-center text-sm text-primary group-hover:underline">
        Ouvrir
        <ChevronRight className="ml-1 size-4 transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}
