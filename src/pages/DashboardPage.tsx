import { DollarSign, Package, Tractor, Users } from "lucide-react";
import Card from "../components/Card";
import ChartsPanel from "../components/ChartsPanel";
import WeatherWidget from "../components/WeatherWidget";
import { useAppData } from "../hooks/useAppData";
import { formatCurrency } from "../utils/format";

export default function DashboardPage(): JSX.Element {
  const { farmers, harvest, inventory, sales } = useAppData();

  const totalHarvest = harvest.reduce((sum, record) => sum + record.quantityTons, 0);
  const totalInventory = inventory.reduce((sum, item) => sum + item.stock, 0);
  const totalRevenue = sales.reduce((sum, sale) => sum + sale.amount, 0);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card title="Total Farmers" value={String(farmers.length)} icon={Users} />
        <Card title="Total Harvest" value={`${totalHarvest.toFixed(1)} tons`} icon={Tractor} />
        <Card title="Inventory Level" value={`${totalInventory} units`} icon={Package} />
        <Card title="Revenue" value={formatCurrency(totalRevenue)} icon={DollarSign} />
      </section>

      <ChartsPanel harvest={harvest} sales={sales} />

      <section className="grid gap-6 xl:grid-cols-[1fr_320px]">
        <div className="rounded-2xl bg-white p-5 shadow-soft">
          <h2 className="text-base font-semibold text-slate-800">Season Notes</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Rainfall has stabilized across most monitored fields. Officers should prioritize fertilizer dispatch to zones
            with expanding maize acreage and update irrigation schedules for dry-season rice blocks.
          </p>
        </div>
        <WeatherWidget />
      </section>
    </div>
  );
}
