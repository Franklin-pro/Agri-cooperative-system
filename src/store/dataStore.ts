import { create } from "zustand";
import {
  getEquipment,
  getFarmers,
  getHarvest,
  getInventory,
  getPayments,
  getSales,
  saveFarmer,
  saveHarvest,
  saveSale,
} from "../api/services";
import {
  Equipment,
  Farmer,
  HarvestRecord,
  InventoryItem,
  Payment,
  Sale,
} from "../types/models";

interface DataState {
  farmers: Farmer[];
  harvest: HarvestRecord[];
  inventory: InventoryItem[];
  equipment: Equipment[];
  sales: Sale[];
  payments: Payment[];
  loadAll: () => Promise<void>;
  addOrUpdateFarmer: (farmer: Farmer) => Promise<void>;
  addHarvest: (record: HarvestRecord) => Promise<void>;
  addSale: (record: Sale) => Promise<void>;
}

export const useDataStore = create<DataState>((set, get) => ({
  farmers: [],
  harvest: [],
  inventory: [],
  equipment: [],
  sales: [],
  payments: [],
  loadAll: async () => {
    const [farmers, harvest, inventory, equipment, sales, payments] = await Promise.all([
      getFarmers(),
      getHarvest(),
      getInventory(),
      getEquipment(),
      getSales(),
      getPayments(),
    ]);
    set({ farmers, harvest, inventory, equipment, sales, payments });
  },
  addOrUpdateFarmer: async (farmer) => {
    const saved = await saveFarmer(farmer);
    const exists = get().farmers.some((f) => f.id === saved.id);
    set({
      farmers: exists ? get().farmers.map((f) => (f.id === saved.id ? saved : f)) : [saved, ...get().farmers],
    });
  },
  addHarvest: async (record) => {
    const saved = await saveHarvest(record);
    set({ harvest: [saved, ...get().harvest] });
  },
  addSale: async (record) => {
    const saved = await saveSale(record);
    set({ sales: [saved, ...get().sales] });
  },
}));
