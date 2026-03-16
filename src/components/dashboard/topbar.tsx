"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { Bell, Menu, Search, CarFront } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { navItems } from "@/components/dashboard/sidebar";
import ThemeToggle from "@/components/dashboard/theme-toggle";
import { cn } from "@/lib/utils";
import { searchVehicles } from "@/lib/search";

const pageTitles: Record<string, { title: string; description: string }> = {
  "/dashboard": {
    title: "Dashboard",
    description: "Overview of bookings, vehicles, revenue, and rental activity.",
  },
  "/dashboard/bookings": {
    title: "Bookings",
    description: "View and manage active, pending, and overdue bookings.",
  },
  "/dashboard/vehicles": {
    title: "Vehicles",
    description: "Monitor fleet availability, rentals, and maintenance status.",
  },
  "/dashboard/customers": {
    title: "Customers",
    description: "View customer-related information and activity.",
  },
  "/dashboard/insights": {
    title: "AI Insights",
    description: "Smart business insights for your car rental company.",
  },
};

export default function Topbar() {
  const pathname = usePathname();
  const currentPage = pageTitles[pathname] ?? pageTitles["/dashboard"];

  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    return searchVehicles(query).slice(0, 5);
  }, [query]);

  const showResults = query.trim().length > 0;

  return (
    <header className="relative z-40 flex flex-col gap-4 border-b border-sky-100 bg-white/90 px-4 py-4 backdrop-blur sm:px-6 dark:border-sky-950 dark:bg-slate-950/90 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-start gap-3">
        <Sheet>
          <SheetTrigger asChild>
            <button className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-sky-200 bg-white transition hover:bg-sky-50 dark:border-sky-900 dark:bg-slate-900 dark:hover:bg-slate-800 lg:hidden">
              <Menu className="h-5 w-5" />
            </button>
          </SheetTrigger>

          <SheetContent side="left" className="w-72 p-0">
            <div className="border-b border-sky-100 px-6 py-5 dark:border-sky-950">
              <h1 className="text-xl font-semibold tracking-tight">Rent A Car</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Car rental admin dashboard
              </p>
            </div>

            <nav className="space-y-2 p-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "border-sky-200 bg-sky-100 text-sky-700 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-300"
                        : "border-transparent text-slate-600 hover:border-sky-200 hover:bg-sky-50 hover:text-sky-700 dark:text-slate-300 dark:hover:border-sky-900 dark:hover:bg-sky-950/30 dark:hover:text-sky-300"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </SheetContent>
        </Sheet>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            {currentPage.title}
          </h2>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            {currentPage.description}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-slate-400" />

          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search vehicles, location, plate..."
            className="h-11 border-sky-200 bg-white pl-10 pr-4 focus-visible:ring-sky-300 dark:border-sky-900 dark:bg-slate-900 dark:focus-visible:ring-sky-900"
          />

          {showResults && (
            <div className="absolute left-0 right-0 top-[calc(100%+10px)] z-100 overflow-hidden rounded-2xl border border-sky-200 bg-white shadow-2xl dark:border-sky-900 dark:bg-slate-900">
              {results.length > 0 ? (
                <div className="max-h-80 overflow-y-auto p-2">
                  {results.map((vehicle) => (
                    <Link
                      key={vehicle.id}
                      href={`/dashboard/vehicles/${vehicle.id}`}
                      onClick={() => setQuery("")}
                      className="flex cursor-pointer items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-sky-50 dark:hover:bg-sky-950/30"
                    >
                      <div className="rounded-lg bg-sky-100 p-2 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300">
                        <CarFront className="h-4 w-4" />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                          {vehicle.name}
                        </p>
                        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                          {vehicle.type} • {vehicle.location} • {vehicle.plate}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="p-3 text-sm text-slate-500 dark:text-slate-400">
                  No vehicles found.
                </div>
              )}
            </div>
          )}
        </div>

        <ThemeToggle />

        <button className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-sky-200 bg-white transition hover:bg-sky-50 dark:border-sky-900 dark:bg-slate-900 dark:hover:bg-slate-800">
          <Bell className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}