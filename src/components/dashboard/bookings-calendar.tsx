"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { bookingCalendarEvents } from "@/data/mock-data";

export default function BookingsCalendar() {
  return (
    <Card className="rounded-3xl border border-sky-100 bg-white/80 shadow-sm backdrop-blur dark:border-sky-950 dark:bg-slate-900/80">
      <CardHeader>
        <CardTitle className="text-base font-semibold">
          Booking Calendar
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="overflow-hidden rounded-2xl border border-sky-100 bg-white p-3 dark:border-sky-950 dark:bg-slate-950">
          <FullCalendar
            plugins={[dayGridPlugin, interactionPlugin]}
            initialView="dayGridMonth"
            height="auto"
            events={bookingCalendarEvents}
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "",
            }}
          />
        </div>
      </CardContent>
    </Card>
  );
}