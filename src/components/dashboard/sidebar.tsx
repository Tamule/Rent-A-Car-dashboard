"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarRange,
  CarFront,
  Users,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Bookings", href: "/dashboard/bookings", icon: CalendarRange },
  { label: "Vehicles", href: "/dashboard/vehicles", icon: CarFront },
  { label: "Customers", href: "/dashboard/customers", icon: Users },
  { label: "AI Insights", href: "/dashboard/insights", icon: Sparkles },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-64 border-r border-sky-100 bg-white/70 backdrop-blur dark:border-sky-950 dark:bg-slate-950/70 lg:flex lg:flex-col">
      <div className="border-b border-sky-100 px-6 py-5 dark:border-sky-950">
        <h1 className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
          Rent A Car
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Car rental admin dashboard
        </p>
      </div>

      <nav className="flex-1 space-y-2 p-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors",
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
    </aside>
  );
}