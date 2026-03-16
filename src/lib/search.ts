import { vehicles } from "@/data/mock-data";

export function searchVehicles(query: string) {
  const trimmedQuery = query.trim().toLowerCase();

  if (!trimmedQuery) return [];

  return vehicles.filter((vehicle) => {
    return (
      vehicle.name.toLowerCase().includes(trimmedQuery) ||
      vehicle.location.toLowerCase().includes(trimmedQuery) ||
      vehicle.plate.toLowerCase().includes(trimmedQuery) ||
      vehicle.type.toLowerCase().includes(trimmedQuery)
    );
  });
}