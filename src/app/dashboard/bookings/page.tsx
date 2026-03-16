import RecentBookings from "@/components/dashboard/recent-bookings";
import BookingsCalendar from "@/components/dashboard/bookings-calendar";

export default function BookingsPage() {
  return (
    <section className="space-y-6 p-4 sm:p-6">
      <BookingsCalendar />
      <RecentBookings />
    </section>
  );
}