import { Sparkles, TrendingUp } from "lucide-react";

export default function DashboardHero() {
  return (
    <section className="overflow-hidden rounded-3xl border border-sky-200 bg-linear-to-r from-sky-500 via-cyan-500 to-emerald-500 p-6 text-white shadow-sm dark:border-sky-900">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm backdrop-blur">
            <Sparkles className="h-4 w-4" />
            AI-powered rental insights
          </div>

          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Welcome back to Rent A Car
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-white/90 sm:text-base">
            Track bookings, monitor fleet activity, and uncover revenue trends
            with a simple dashboard designed for modern car rental teams.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-white/15 p-4 backdrop-blur">
            <p className="text-sm text-white/80">This month</p>
            <div className="mt-2 flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              <span className="text-xl font-semibold">+8.4% revenue</span>
            </div>
          </div>

          <div className="rounded-2xl bg-white/15 p-4 backdrop-blur">
            <p className="text-sm text-white/80">Attention needed</p>
            <div className="mt-2 text-xl font-semibold">6 overdue returns</div>
          </div>
        </div>
      </div>
    </section>
  );
}