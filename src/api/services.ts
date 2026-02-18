import api from "./client";
import {
  equipmentSeed,
  farmersSeed,
  harvestSeed,
  inventorySeed,
  paymentsSeed,
  salesSeed,
  weatherSeed,
} from "./mockData";
import {
  Equipment,
  Farmer,
  HarvestRecord,
  InventoryItem,
  Payment,
  Sale,
  WeatherData,
} from "../types/models";

const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

void api;

export async function login(role: "Admin" | "Farmer" | "Officer", username: string): Promise<{ token: string; name: string }> {
  await wait(500);
  return { token: `mock-token-${role.toLowerCase()}`, name: username || role };
}

export async function getFarmers(): Promise<Farmer[]> {
  await wait(300);
  return [...farmersSeed];
}

export async function saveFarmer(farmer: Farmer): Promise<Farmer> {
  await wait(250);
  return farmer;
}

export async function getHarvest(): Promise<HarvestRecord[]> {
  await wait(300);
  return [...harvestSeed];
}

export async function saveHarvest(record: HarvestRecord): Promise<HarvestRecord> {
  await wait(300);
  return record;
}

export async function getInventory(): Promise<InventoryItem[]> {
  await wait(220);
  return [...inventorySeed];
}

export async function getEquipment(): Promise<Equipment[]> {
  await wait(220);
  return [...equipmentSeed];
}

export async function getSales(): Promise<Sale[]> {
  await wait(220);
  return [...salesSeed];
}

export async function saveSale(record: Sale): Promise<Sale> {
  await wait(250);
  return record;
}

export async function getPayments(): Promise<Payment[]> {
  await wait(220);
  return [...paymentsSeed];
}

export async function getWeather(): Promise<WeatherData> {
  await wait(400);
  return { ...weatherSeed };
}
