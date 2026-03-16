import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-linear-to-br from-slate-50 via-sky-50 to-emerald-50 dark:from-slate-950 dark:via-slate-900 dark:to-sky-950">

      <section className="mx-auto max-w-7xl px-6 py-24 text-center">

        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/70 px-4 py-1.5 text-sm text-sky-700 backdrop-blur dark:border-sky-900 dark:bg-slate-900/70 dark:text-sky-300">
          <Sparkles className="h-4 w-4" />
          AI-powered rental analytics
        </div>

        <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl lg:text-6xl">
          Rent A Car Dashboard
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
          Manage bookings, monitor your fleet, track revenue, and uncover
          business insights with a modern car rental admin dashboard.
        </p>

        <div className="mt-10">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-xl bg-sky-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-sky-700"
          >
            Open Dashboard
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-3">

          <div className="rounded-3xl border border-sky-100 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-sky-950 dark:bg-slate-900/80">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Fleet Monitoring
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Track vehicle availability, maintenance, and rental activity
              across your entire fleet.
            </p>
          </div>

          <div className="rounded-3xl border border-sky-100 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-sky-950 dark:bg-slate-900/80">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              Booking Management
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Manage customer bookings, monitor overdue returns, and keep
              operations running smoothly.
            </p>
          </div>

          <div className="rounded-3xl border border-sky-100 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-sky-950 dark:bg-slate-900/80">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              AI Business Insights
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Discover trends in bookings, revenue, and vehicle usage with
              AI-powered recommendations.
            </p>
          </div>

        </div>
      </section>

    </main>
  );
}