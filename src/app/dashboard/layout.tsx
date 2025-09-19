"use client"

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createPageUrl } from "@/utils/createPageUrl";
import {
  ShoppingCart,
  LayoutDashboard,
  Package,
  ChefHat,
  Users,
  UtensilsCrossed,
  ShoppingBag,
  FileText,
  Clock,
  Receipt
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import LogoutButton from "@/components/auth/LogoutButton";

const navigationItems = [
  {
    title: "POS",
    url: createPageUrl("pos"),
    icon: ShoppingCart,
    color: "text-orange-600",
  },
  {
    title: "Dashboard",
    url: createPageUrl("dashboard"),
    icon: LayoutDashboard,
    color: "text-blue-600",
  },
  {
    title: "Commandes",
    url: createPageUrl("orders"),
    icon: ShoppingBag,
    color: "text-green-600",
  },
  {
    title: "Produits",
    url: createPageUrl("products"),
    icon: UtensilsCrossed,
    color: "text-purple-600",
  },
  {
    title: "Stocks",
    url: createPageUrl("inventory"),
    icon: Package,
    color: "text-amber-600",
  },
  {
    title: "Fournisseurs",
    url: createPageUrl("suppliers"),
    icon: Users,
    color: "text-indigo-600",
  },
  {
    title: "Utilisateurs", // New navigation item for User Management
    url: createPageUrl("user-management"),
    icon: Users,
    color: "text-cyan-600"
  },
  {
    title: "Horaires",
    url: createPageUrl("shifts"),
    icon: Clock,
    color: "text-rose-600"
  },
  {
    title: "Factures",
    url: createPageUrl("invoices"),
    icon: Receipt,
    color: "text-teal-600"
  },
  {
    title: "Rapports",
    url: createPageUrl("reports"),
    icon: FileText,
    color: "text-slate-600"
  }
];

interface LayoutProps {
  children: React.ReactNode;
  currentPageName?: string;
}

export default function Layout({ children }: LayoutProps) {
  const pathname = usePathname();

   // Pages qui n'ont pas besoin de sidebar (authentification + POS)
  const noSidebarPages = ['/auth', '/register', createPageUrl('pos')];
  const shouldShowSidebar = !noSidebarPages.includes(location.pathname);

  if (!shouldShowSidebar) {
    return <>{children}</>;
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-slate-50 dark:bg-slate-900">
        <Sidebar className="border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-lg">
          <SidebarHeader className="border-b border-slate-100 dark:border-slate-800 p-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
                <ChefHat className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-slate-800 dark:text-slate-200 text-lg">
                  FastFood Pro
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  Système de Gestion
                </p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent className="p-4">
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider px-2 py-3">
                Navigation Principale
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-2">
                  {navigationItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        className={`hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200 rounded-lg ${
                          pathname === item.url
                            ? "bg-gradient-to-r from-orange-50 to-red-50 text-orange-700 border border-orange-200 dark:from-orange-900/50 dark:to-red-900/50 dark:border-orange-800 dark:text-orange-400 shadow-sm"
                            : "text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        <Link
                          href={item.url}
                          className="flex items-center gap-3 px-4 py-3"
                        >
                          <item.icon
                            className={`w-5 h-5 ${
                              pathname === item.url
                                ? "text-orange-600 dark:text-orange-500"
                                : item.color
                            }`}
                          />
                          <span className="font-medium">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-slate-100 dark:border-slate-800 p-4">
            <div className="flex items-center justify-between gap-3 px-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center">
                  <span className="text-slate-600 dark:text-slate-300 font-semibold text-sm">
                    U
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-slate-800 dark:text-slate-200 text-sm truncate">
                    Utilisateur
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                    Caissier
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <LogoutButton />
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col">
          <header className="bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-6 py-4 md:hidden shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <SidebarTrigger className="hover:bg-slate-100 dark:hover:bg-slate-800 p-2 rounded-lg transition-colors duration-200" />
                <h1 className="text-xl font-semibold text-slate-800 dark:text-slate-200">
                  FastFood Pro
                </h1>
              </div>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <LogoutButton />
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-auto bg-slate-50 dark:bg-slate-900">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}