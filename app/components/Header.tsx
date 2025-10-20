"use client";

import React, { useState } from "react";
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList,
  BreadcrumbPage, BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Input } from "@/components/ui/input";
import { Calculator, Plus, Search } from "lucide-react";
import Link from "next/link";

const Header = () => {
  const [q, setQ] = useState("");

  return (
    <header className="flex h-16 shrink-0 justify-between items-center gap-2 border-b px-4">

      {/* Toolbar */}
      <div className="justify-between flex w-full gap-4 items-center">
        <div className="relative  w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Rechercher (réf., type crédit)…"
            className="h-9 pl-10 bg-accent border-none"
          />
        </div>
        <div className="flex items-center gap-2 justify-between ">
    
        <Link href={"/"} className="border w-fit text-sm  py-2 px-4 font-bold rounded-full flex  bg-white border-red-600 text-red-500 items-center justify-center"> 
       Déconnecter
        
        </Link>

        </div>
     
       
      </div>
    </header>
  );
};

export default Header;
