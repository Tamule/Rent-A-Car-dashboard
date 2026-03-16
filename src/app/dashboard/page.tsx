import DashboardHero from "@/components/dashboard/dashboard-hero";
import StatCard from "@/components/dashboard/stat-card";
import BookingsChart from "@/components/dashboard/bookings-chart";
import RevenueChart from "@/components/dashboard/revenue-chart";
import AiInsightsCard from "@/components/dashboard/ai-insights-card";
import RecentBookings from "@/components/dashboard/recent-bookings";
import FleetStatusTable from "@/components/dashboard/fleet-status-table";
import BookingsCalendar from "@/components/dashboard/bookings-calendar";
import { stats } from "@/data/mock-data";

export default function DashboardPage() {
  return (
    <section className="space-y-6 p-4 sm:p-6">
      <DashboardHero />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            change={stat.change}
          />
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <BookingsChart />
        </div>
        <AiInsightsCard />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RevenueChart />
        </div>
        <FleetStatusTable />
      </div>

      <BookingsCalendar />
      <RecentBookings />
    </section>
  );
}