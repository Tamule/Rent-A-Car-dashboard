export const stats = [
  {
    title: "Total Bookings",
    value: "128",
    change: "+12% this month",
  },
  {
    title: "Available Cars",
    value: "34",
    change: "-3 currently reserved",
  },
  {
    title: "Monthly Revenue",
    value: "R184,500",
    change: "+8.4% from last month",
  },
  {
    title: "Overdue Returns",
    value: "6",
    change: "Needs attention",
  },
];

export const bookingTrends = [
  { name: "Mon", bookings: 12 },
  { name: "Tue", bookings: 18 },
  { name: "Wed", bookings: 14 },
  { name: "Thu", bookings: 20 },
  { name: "Fri", bookings: 25 },
  { name: "Sat", bookings: 22 },
  { name: "Sun", bookings: 17 },
];

export const revenueTrends = [
  { name: "Jan", revenue: 120000 },
  { name: "Feb", revenue: 132000 },
  { name: "Mar", revenue: 145000 },
  { name: "Apr", revenue: 138000 },
  { name: "May", revenue: 156000 },
  { name: "Jun", revenue: 184500 },
];

export const recentBookings = [
  {
    id: 1,
    customer: "John Mokoena",
    vehicle: "Toyota Corolla",
    pickup: "2026-03-12",
    returnDate: "2026-03-15",
    status: "Active",
    vehicleId: "veh-1",
    location: "Johannesburg",
  },
  {
    id: 2,
    customer: "Sarah Ndlovu",
    vehicle: "VW Polo",
    pickup: "2026-03-13",
    returnDate: "2026-03-17",
    status: "Pending",
    vehicleId: "veh-2",
    location: "Pretoria",
  },
  {
    id: 3,
    customer: "Kevin Daniels",
    vehicle: "Ford Ranger",
    pickup: "2026-03-14",
    returnDate: "2026-03-18",
    status: "Overdue",
    vehicleId: "veh-3",
    location: "Johannesburg",
  },
  {
    id: 4,
    customer: "Lerato Khumalo",
    vehicle: "Hyundai i20",
    pickup: "2026-03-14",
    returnDate: "2026-03-16",
    status: "Active",
    vehicleId: "veh-4",
    location: "Durban",
  },
  {
    id: 5,
    customer: "Anele Dlamini",
    vehicle: "Toyota Fortuner",
    pickup: "2026-03-16",
    returnDate: "2026-03-20",
    status: "Pending",
    vehicleId: "veh-5",
    location: "Cape Town",
  },
  {
    id: 6,
    customer: "Michael Peters",
    vehicle: "BMW X3",
    pickup: "2026-03-10",
    returnDate: "2026-03-13",
    status: "Overdue",
    vehicleId: "veh-6",
    location: "Pretoria",
  },
];

export const fleetStatus = [
  {
    id: 1,
    vehicle: "Toyota Corolla",
    branch: "Johannesburg",
    status: "Available",
  },
  {
    id: 2,
    vehicle: "BMW X3",
    branch: "Pretoria",
    status: "Rented",
  },
  {
    id: 3,
    vehicle: "Ford Ranger",
    branch: "Johannesburg",
    status: "Maintenance",
  },
  {
    id: 4,
    vehicle: "VW Polo",
    branch: "Cape Town",
    status: "Available",
  },
];

export const customers = [
  {
    id: 1,
    name: "John Mokoena",
    email: "john.mokoena@email.com",
    location: "Johannesburg",
    status: "Active",
  },
  {
    id: 2,
    name: "Sarah Ndlovu",
    email: "sarah.ndlovu@email.com",
    location: "Pretoria",
    status: "Active",
  },
  {
    id: 3,
    name: "Kevin Daniels",
    email: "kevin.daniels@email.com",
    location: "Cape Town",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Lerato Khumalo",
    email: "lerato.khumalo@email.com",
    location: "Durban",
    status: "Active",
  },
];

export const vehicles = [
  {
    id: "veh-1",
    name: "Toyota Corolla",
    type: "Sedan",
    location: "Johannesburg",
    status: "Available",
    pricePerDay: 650,
    plate: "CA 123-456",
    utilization: 82,
    bookingsCount: 21,
    fuel: "Petrol",
    transmission: "Automatic",
    seats: 5,
  },
  {
    id: "veh-2",
    name: "VW Polo",
    type: "Hatchback",
    location: "Pretoria",
    status: "Rented",
    pricePerDay: 540,
    plate: "GP 456-782",
    utilization: 76,
    bookingsCount: 18,
    fuel: "Petrol",
    transmission: "Manual",
    seats: 5,
  },
  {
    id: "veh-3",
    name: "Ford Ranger",
    type: "Pickup",
    location: "Johannesburg",
    status: "Maintenance",
    pricePerDay: 980,
    plate: "CA 834-122",
    utilization: 63,
    bookingsCount: 14,
    fuel: "Diesel",
    transmission: "Automatic",
    seats: 5,
  },
  {
    id: "veh-4",
    name: "Hyundai i20",
    type: "Hatchback",
    location: "Durban",
    status: "Available",
    pricePerDay: 520,
    plate: "ND 203-882",
    utilization: 58,
    bookingsCount: 11,
    fuel: "Petrol",
    transmission: "Manual",
    seats: 5,
  },
  {
    id: "veh-5",
    name: "Toyota Fortuner",
    type: "SUV",
    location: "Cape Town",
    status: "Rented",
    pricePerDay: 1250,
    plate: "CF 554-211",
    utilization: 89,
    bookingsCount: 26,
    fuel: "Diesel",
    transmission: "Automatic",
    seats: 7,
  },
  {
    id: "veh-6",
    name: "BMW X3",
    type: "SUV",
    location: "Pretoria",
    status: "Rented",
    pricePerDay: 1450,
    plate: "GP 782-900",
    utilization: 74,
    bookingsCount: 17,
    fuel: "Petrol",
    transmission: "Automatic",
    seats: 5,
  },
  {
    id: "veh-7",
    name: "Mercedes-Benz C200",
    type: "Luxury",
    location: "Johannesburg",
    status: "Available",
    pricePerDay: 1700,
    plate: "CA 900-114",
    utilization: 49,
    bookingsCount: 8,
    fuel: "Petrol",
    transmission: "Automatic",
    seats: 5,
  },
  {
    id: "veh-8",
    name: "Suzuki Ertiga",
    type: "Van",
    location: "Cape Town",
    status: "Available",
    pricePerDay: 890,
    plate: "CF 120-331",
    utilization: 54,
    bookingsCount: 10,
    fuel: "Petrol",
    transmission: "Manual",
    seats: 7,
  },
  {
    id: "veh-9",
    name: "Kia Sonet",
    type: "SUV",
    location: "Durban",
    status: "Available",
    pricePerDay: 780,
    plate: "ND 771-452",
    utilization: 68,
    bookingsCount: 15,
    fuel: "Petrol",
    transmission: "Automatic",
    seats: 5,
  },
  {
    id: "veh-10",
    name: "Renault Kwid",
    type: "Hatchback",
    location: "Pretoria",
    status: "Available",
    pricePerDay: 420,
    plate: "GP 101-337",
    utilization: 61,
    bookingsCount: 13,
    fuel: "Petrol",
    transmission: "Manual",
    seats: 5,
  },
];

export const bookingCalendarEvents = recentBookings.map((booking) => ({
  id: String(booking.id),
  title: `${booking.customer} • ${booking.vehicle}`,
  start: booking.pickup,
  end: booking.returnDate,
}));

export function getVehicleById(id: string) {
  return vehicles.find((vehicle) => vehicle.id === id);
}

export function getVehicleBookings(vehicleId: string) {
  return recentBookings.filter((booking) => booking.vehicleId === vehicleId);
}

export function getAiInsights() {
  const overdueCount = recentBookings.filter(
    (booking) => booking.status === "Overdue"
  ).length;

  const mostBookedVehicle = [...vehicles].sort(
    (a, b) => b.bookingsCount - a.bookingsCount
  )[0];

  const lowestUtilizationVehicle = [...vehicles].sort(
    (a, b) => a.utilization - b.utilization
  )[0];

  const suvCount = vehicles.filter((vehicle) => vehicle.type === "SUV").length;

  return [
    `${mostBookedVehicle.name} is currently the top-performing vehicle with ${mostBookedVehicle.bookingsCount} bookings.`,
    `${lowestUtilizationVehicle.name} has the lowest utilization at ${lowestUtilizationVehicle.utilization}%. Consider promotional pricing.`,
    `${overdueCount} bookings are overdue and may need customer follow-up.`,
    `Your fleet currently includes ${suvCount} SUVs, which are your strongest rental category.`,
  ];
}