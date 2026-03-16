"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { vehicles } from "@/data/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

function getStatusStyles(status: string) {
  if (status === "Available") {
    return "bg-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300";
  }

  if (status === "Rented") {
    return "bg-blue-100 text-blue-700 hover:bg-blue-100 dark:bg-blue-950/40 dark:text-blue-300";
  }

  if (status === "Maintenance") {
    return "bg-rose-100 text-rose-700 hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-300";
  }

  return "bg-slate-100 text-slate-700 hover:bg-slate-100";
}

export default function VehiclesTable() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((vehicle) => {
      const matchesSearch =
        vehicle.name.toLowerCase().includes(search.toLowerCase()) ||
        vehicle.location.toLowerCase().includes(search.toLowerCase()) ||
        vehicle.plate.toLowerCase().includes(search.toLowerCase());

      const matchesType =
        typeFilter === "All" ? true : vehicle.type === typeFilter;

      const matchesStatus =
        statusFilter === "All" ? true : vehicle.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [search, typeFilter, statusFilter]);

  return (
    <Card className="rounded-3xl border border-sky-100 bg-white/80 shadow-sm backdrop-blur dark:border-sky-950 dark:bg-slate-900/80">
      <CardHeader className="gap-4">
        <CardTitle className="text-base font-semibold">Vehicles</CardTitle>

        <div className="grid gap-3 md:grid-cols-3">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search vehicle, branch or plate..."
            className="border-sky-200 dark:border-sky-900"
          />

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="h-10 rounded-md border border-sky-200 bg-white px-3 text-sm dark:border-sky-900 dark:bg-slate-950"
          >
            <option>All</option>
            <option>Sedan</option>
            <option>Hatchback</option>
            <option>SUV</option>
            <option>Pickup</option>
            <option>Luxury</option>
            <option>Van</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="h-10 rounded-md border border-sky-200 bg-white px-3 text-sm dark:border-sky-900 dark:bg-slate-950"
          >
            <option>All</option>
            <option>Available</option>
            <option>Rented</option>
            <option>Maintenance</option>
          </select>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-3">
          {filteredVehicles.map((vehicle) => (
            <Link
              key={vehicle.id}
              href={`/dashboard/vehicles/${vehicle.id}`}
              className="block  cursor-pointer rounded-2xl border border-sky-100 bg-white p-4 transition hover:border-sky-300 hover:bg-sky-50/50 dark:border-sky-950 dark:bg-slate-950 dark:hover:border-sky-800 dark:hover:bg-sky-950/20"
            >
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 className="text-base font-semibold">{vehicle.name}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {vehicle.type} • {vehicle.location} • {vehicle.plate}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Badge className={cn(getStatusStyles(vehicle.status))}>
                    {vehicle.status}
                  </Badge>
                  <span className="text-sm text-slate-600 dark:text-slate-300">
                    R{vehicle.pricePerDay}/day
                  </span>
                  <span className="text-sm text-slate-600 dark:text-slate-300">
                    {vehicle.utilization}% utilization
                  </span>
                </div>
              </div>
            </Link>
          ))}

          {filteredVehicles.length === 0 && (
            <div className="rounded-2xl border border-dashed border-sky-200 p-6 text-sm text-slate-500 dark:border-sky-900 dark:text-slate-400">
              No vehicles match your search or filters.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}