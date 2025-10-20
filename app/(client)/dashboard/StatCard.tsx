import { InfoIcon } from "lucide-react";
import Link from "next/link";

export default function StatCard({
    icon,
    label,
    value,
    href,
    hint,
  }: {
    icon: React.ReactNode;
    label: string;
    value: React.ReactNode;
    href: string;
    hint?: string;
  }) {
    return (
      <Link
        href={href}
        className="flex flex-col  justify-between   bg-accent  rounded-lg  hover:bg-white hover:shadow-lg transition-colors"
      >
        <div className="flex flex-col  justify-between items-start p-6 gap-6">
           
        <div className=" p-2 rounded-md bg-white ">
            {icon}

            </div>
          <div>

          
            <div className="text-xs font-medium flex gap-2 items-center mb-2 ">{label} <InfoIcon className="size-4"/></div>
            <div className="text-3xl font-semibold">{value}</div>
           
          </div>
         
        </div>
      </Link>
    );
  }