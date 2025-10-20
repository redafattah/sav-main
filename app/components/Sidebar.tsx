"use client";

import {
  LayoutDashboard,
  Inbox,
  FolderArchive,
  FileCog,
  RefreshCcw,
  FileCheck,
  FileSignature,
  DollarSign,
  HelpCircle,
  HandHeart,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

/* -------------------------------------------------------------------------- */
/* 🧭 Main navigation                                                         */
/* -------------------------------------------------------------------------- */
const MainNav = [
  {
    title: "Vue d'ensemble",
    url: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Mes demandes",
    url: "/mes-demandes",
    icon: Inbox,
  },
  {
    title: "Mes prêts",
    url: "/mes-prets",
    icon: FolderArchive,
  },
];

/* -------------------------------------------------------------------------- */
/* 🛠️ Opérations SAV                                                          */
/* -------------------------------------------------------------------------- */
const OperationSav = [
  {
    title: "Changements administratifs",
    url: "/operations/pages/infos-contact",
    icon: FileCog, // 🧾 modifications de dossier
  },
  {
    title: "Aménagements de crédit",
    url: "/operations/pages/amenagements-credit",
    icon: RefreshCcw, // 🔄 rééchelonnement, report
  },
  {
    title: "Remboursements et cessions",
    url: "/operations/pages/remboursements-cessions",
    icon: FileCheck, // ✅ remboursements anticipés
  },
  {
    title: "Attestations et documents",
    url: "/operations/pages/attestations-documents",
    icon: FileSignature, // 🖊️ mainlevées, attestations, avenants
  },
  {
    title: "Encaissements et caisse",
    url: "/operations/pages/encaissements",
    icon: DollarSign, // 💰 encaissements, versements
  },
  {
    title: "Gestion des réclamations",
    url: "/operations/pages/reclamations",
    icon: HelpCircle, // ❓ gestion des réclamations
  },
];

/* -------------------------------------------------------------------------- */
/* 🧱 Sidebar Component                                                       */
/* -------------------------------------------------------------------------- */
export function AppSidebar() {
  return (
    <Sidebar className="bg-white border-r">
      {/* 🟦 Header */}
      <SidebarHeader className="border-b">
        <div className="flex items-center gap-2 p-3">
          <div className="size-11 rounded-md bg-blue-50 flex items-center justify-center">
            <HandHeart className="size-6 text-blue-600" />
          </div>
          <h1 className="font-semibold text-lg">Espace SAV</h1>
        </div>
        <Separator />
      </SidebarHeader>

      {/* 📚 Content */}
      <SidebarContent>
        {/* 🔹 Menu principal */}
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {MainNav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a
                      href={item.url}
                      className="flex items-center gap-2 text-sm hover:text-blue-600 transition-colors"
                    >
                      <item.icon className="size-4" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* 🔹 Opérations SAV */}
        <SidebarGroup>
          <SidebarGroupLabel>Opérations SAV</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {OperationSav.map((op) => (
                <SidebarMenuItem key={op.title}>
                  <SidebarMenuButton asChild>
                    <a
                      href={op.url}
                      className="flex items-center gap-2 text-sm hover:text-blue-600 transition-colors"
                    >
                      <op.icon className="size-4" />
                      <span>{op.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
