import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CarFront, Fuel, MapPin, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getVehicleById, getVehicleBookings } from "@/data/mock-data";
import { cn } from "@/lib/utils";

function getStatusStyles(status: string) {
  if (status === "Available") {
    return "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300";
  }

  if (status === "Rented") {
    return "bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300";
  }

  if (status === "Maintenance") {
    return "bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300";
  }

  return "bg-slate-100 text-slate-700";
}

export default async function VehicleDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vehicle = getVehicleById(id);

  if (!vehicle) {
    notFound();
  }

  const bookings = getVehicleBookings(vehicle.id);

  return (
    <section className="space-y-6 p-4 sm:p-6">
      <Link
        href="/dashboard/vehicles"
        className="inline-flex items-center gap-2 rounded-xl border border-sky-200 bg-white px-4 py-2 text-sm hover:bg-sky-50 dark:border-sky-900 dark:bg-slate-900 dark:hover:bg-slate-800"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Vehicles
      </Link>

      <div className="rounded-3xl border border-sky-100 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-sky-950 dark:bg-slate-900/80">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h1 className="text-2xl font-semibold">{vehicle.name}</h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {vehicle.type} • {vehicle.plate}
            </p>
          </div>

          <Badge className={cn(getStatusStyles(vehicle.status))}>
            {vehicle.status}
          </Badge>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-sky-100 p-4 dark:border-sky-950">
            <p className="text-sm text-slate-500">Price per day</p>
            <p className="mt-2 text-xl font-semibold">R{vehicle.pricePerDay}</p>
          </div>

          <div className="rounded-2xl border border-sky-100 p-4 dark:border-sky-950">
            <p className="text-sm text-slate-500">Bookings</p>
            <p className="mt-2 text-xl font-semibold">{vehicle.bookingsCount}</p>
          </div>

          <div className="rounded-2xl border border-sky-100 p-4 dark:border-sky-950">
            <p className="text-sm text-slate-500">Utilization</p>
            <p className="mt-2 text-xl font-semibold">{vehicle.utilization}%</p>
          </div>

          <div className="rounded-2xl border border-sky-100 p-4 dark:border-sky-950">
            <p className="text-sm text-slate-500">Location</p>
            <p className="mt-2 text-xl font-semibold">{vehicle.location}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-sky-100 p-4 dark:border-sky-950">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <CarFront className="h-4 w-4" />
              Transmission
            </div>
            <p className="mt-2 font-medium">{vehicle.transmission}</p>
          </div>

          <div className="rounded-2xl border border-sky-100 p-4 dark:border-sky-950">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Fuel className="h-4 w-4" />
              Fuel
            </div>
            <p className="mt-2 font-medium">{vehicle.fuel}</p>
          </div>

          <div className="rounded-2xl border border-sky-100 p-4 dark:border-sky-950">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Users className="h-4 w-4" />
              Seats
            </div>
            <p className="mt-2 font-medium">{vehicle.seats}</p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-sky-100 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-sky-950 dark:bg-slate-900/80">
        <h2 className="text-lg font-semibold">Recent bookings for this vehicle</h2>

        {bookings.length === 0 ? (
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            No bookings found for this vehicle.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="rounded-2xl border border-sky-100 p-4 dark:border-sky-950"
              >
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-medium">{booking.customer}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {booking.location}
                    </p>
                  </div>

                  <div className="text-sm text-slate-600 dark:text-slate-300">
                    {booking.pickup} → {booking.returnDate}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}