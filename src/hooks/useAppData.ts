import { useEffect } from "react";
import { useDataStore } from "../store/dataStore";

export function useAppData() {
  const store = useDataStore();
  const farmersCount = useDataStore((state) => state.farmers.length);
  const loadAll = useDataStore((state) => state.loadAll);

  useEffect(() => {
    if (farmersCount === 0) {
      void loadAll();
    }
  }, [farmersCount, loadAll]);

  return store;
}
