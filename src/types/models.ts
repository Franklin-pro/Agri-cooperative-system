export type UserRole = "Admin" | "Farmer" | "Officer";

export interface User {
  id: string;
  name: string;
  role: UserRole;
  token: string;
}

export interface Farmer {
  id: string;
  name: string;
  phone: string;
  cropType: string;
  acreage: number;
  location: { lat: number; lng: number };
  boundary: [number, number][];
}

export interface HarvestRecord {
  id: string;
  farmerId: string;
  crop: string;
  season: string;
  quantityTons: number;
  date: string;
}

export interface InventoryItem {
  id: string;
  item: string;
  stock: number;
  unit: string;
  threshold: number;
}

export interface Equipment {
  id: string;
  name: string;
  status: "Available" | "In Use" | "Maintenance";
  assignedFarmer?: string;
}

export interface Sale {
  id: string;
  crop: string;
  quantityTons: number;
  buyer: string;
  amount: number;
  date: string;
}

export interface Payment {
  id: string;
  farmerName: string;
  amount: number;
  status: "Paid" | "Pending";
  date: string;
}

export interface WeatherData {
  region: string;
  temperatureC: number;
  rainfallMm: number;
  forecast: string;
}
