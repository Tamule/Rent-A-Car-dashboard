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
import { fleetStatus } from "@/data/mock-data";
import { cn } from "@/lib/utils";

function getFleetStatusStyles(status: string) {
  if (status === "Available") {
    return "bg-emerald-100 text-emerald-700 hover:bg-emerald-100";
  }

  if (status === "Rented") {
    return "bg-blue-100 text-blue-700 hover:bg-blue-100";
  }

  if (status === "Maintenance") {
    return "bg-rose-100 text-rose-700 hover:bg-rose-100";
  }

  return "bg-slate-100 text-slate-700 hover:bg-slate-100";
}

export default function FleetStatusTable() {
  return (
    <Card className="cursor-pointer rounded-3xl border border-sky-100 bg-white/80 shadow-sm backdrop-blur dark:border-sky-950 dark:bg-slate-900/80">
      <CardHeader>
        <CardTitle className="text-base font-semibold">Fleet Status</CardTitle>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Vehicle</TableHead>
              <TableHead>Branch</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {fleetStatus.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.vehicle}</TableCell>
                <TableCell>{item.branch}</TableCell>
                <TableCell>
                  <Badge className={cn(getFleetStatusStyles(item.status))}>
                    {item.status}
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