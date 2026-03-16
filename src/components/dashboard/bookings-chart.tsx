"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { bookingTrends } from "@/data/mock-data";

export default function BookingsChart() {
  return (
    <Card className="rounded-3xl border border-sky-100 bg-white/80 shadow-sm backdrop-blur dark:border-sky-950 dark:bg-slate-900/80">
      <CardHeader>
        <CardTitle className="text-base font-semibold">
          Weekly Bookings
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="h-75 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={bookingTrends}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <Tooltip />
              <Bar dataKey="bookings" radius={[8, 8, 0, 0]} fill="#0ea5e9" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}