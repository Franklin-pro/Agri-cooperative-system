import {
  Equipment,
  Farmer,
  HarvestRecord,
  InventoryItem,
  Payment,
  Sale,
  WeatherData,
} from "../types/models";

export const farmersSeed: Farmer[] = [
  {
    id: "f1",
    name: "Amina Bello",
    phone: "555-1011",
    cropType: "Maize",
    acreage: 14,
    location: { lat: 9.0765, lng: 7.3986 },
    boundary: [
      [9.078, 7.396],
      [9.079, 7.399],
      [9.076, 7.401],
      [9.074, 7.398],
    ],
  },
  {
    id: "f2",
    name: "John Kusi",
    phone: "555-2034",
    cropType: "Rice",
    acreage: 20,
    location: { lat: 9.082, lng: 7.406 },
    boundary: [
      [9.083, 7.404],
      [9.084, 7.407],
      [9.081, 7.409],
      [9.08, 7.406],
    ],
  },
  {
    id: "f3",
    name: "Grace Nyarko",
    phone: "555-7788",
    cropType: "Cassava",
    acreage: 11,
    location: { lat: 9.071, lng: 7.392 },
    boundary: [
      [9.072, 7.39],
      [9.073, 7.394],
      [9.07, 7.395],
      [9.069, 7.392],
    ],
  },
];

export const harvestSeed: HarvestRecord[] = [
  { id: "h1", farmerId: "f1", crop: "Maize", season: "Wet", quantityTons: 6, date: "2026-01-10" },
  { id: "h2", farmerId: "f2", crop: "Rice", season: "Dry", quantityTons: 8.5, date: "2026-01-18" },
  { id: "h3", farmerId: "f3", crop: "Cassava", season: "Wet", quantityTons: 5.2, date: "2026-02-02" },
];

export const inventorySeed: InventoryItem[] = [
  { id: "i1", item: "Fertilizer NPK", stock: 82, unit: "bags", threshold: 40 },
  { id: "i2", item: "Maize Seeds", stock: 22, unit: "kg", threshold: 25 },
  { id: "i3", item: "Pesticide A", stock: 14, unit: "liters", threshold: 10 },
];

export const equipmentSeed: Equipment[] = [
  { id: "e1", name: "Tractor TX-200", status: "In Use", assignedFarmer: "Amina Bello" },
  { id: "e2", name: "Harvester HX-10", status: "Available" },
  { id: "e3", name: "Irrigation Pump P3", status: "Maintenance" },
];

export const salesSeed: Sale[] = [
  { id: "s1", crop: "Maize", quantityTons: 4, buyer: "Green Foods Ltd", amount: 5800, date: "2026-01-12" },
  { id: "s2", crop: "Rice", quantityTons: 3, buyer: "Unity Grain", amount: 6400, date: "2026-01-26" },
  { id: "s3", crop: "Cassava", quantityTons: 2.5, buyer: "RootLine Co", amount: 3100, date: "2026-02-08" },
];

export const paymentsSeed: Payment[] = [
  { id: "p1", farmerName: "Amina Bello", amount: 2200, status: "Paid", date: "2026-02-01" },
  { id: "p2", farmerName: "John Kusi", amount: 1900, status: "Pending", date: "2026-02-05" },
  { id: "p3", farmerName: "Grace Nyarko", amount: 1750, status: "Paid", date: "2026-02-09" },
];

export const weatherSeed: WeatherData = {
  region: "Central Cooperative Zone",
  temperatureC: 28,
  rainfallMm: 12,
  forecast: "Partly Cloudy",
};
