import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { recentBookings } from "@/data/mock-data";
import { cn } from "@/lib/utils";

function getStatusStyles(status: string) {
  if (status === "Active") {
    return "bg-emerald-100 text-emerald-700 hover:bg-emerald-100";
  }

  if (status === "Pending") {
    return "bg-amber-100 text-amber-700 hover:bg-amber-100";
  }

  if (status === "Overdue") {
    return "bg-rose-100 text-rose-700 hover:bg-rose-100";
  }

  return "bg-slate-100 text-slate-700 hover:bg-slate-100";
}

export default function RecentBookings() {
  return (
    <Card className=" cursor-pointer rounded-3xl border border-sky-100 bg-white/80 shadow-sm backdrop-blur dark:border-sky-950 dark:bg-slate-900/80">
      <CardHeader>
        <CardTitle className="text-base font-semibold">
          Recent Bookings
        </CardTitle>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Customer</TableHead>
              <TableHead>Vehicle</TableHead>
              <TableHead>Pickup</TableHead>
              <TableHead>Return</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {recentBookings.map((booking) => (
              <TableRow key={booking.id}>
                <TableCell className="font-medium">{booking.customer}</TableCell>
                <TableCell>{booking.vehicle}</TableCell>
                <TableCell>{booking.pickup}</TableCell>
                <TableCell>{booking.returnDate}</TableCell>
                <TableCell>
                  <Badge className={cn(getStatusStyles(booking.status))}>
                    {booking.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}