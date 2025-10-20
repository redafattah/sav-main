import { ChevronRight } from "lucide-react";
import Link from "next/link";

export default function QuickLink({
    href,
    icon,
    title,
    desc,
  }: {
    href: string;
    icon: React.ReactNode;
    title: string;
    desc: string;
  }) {
    return (
      <Link
        href={href}
        className="flex items-center bg-white  rounded-lg justify-between  border p-4 transition-colors hover:bg-accent"
      >
        <div className="flex items-center gap-3">
          <div className="flex size-9 items-center border justify-center  bg-background">
            {icon}
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-medium">{title}</div>
            <div className="truncate text-sm text-muted-foreground">{desc}</div>
          </div>
        </div>
        <ChevronRight className="size-4 text-muted-foreground" />
      </Link>
    );
  }