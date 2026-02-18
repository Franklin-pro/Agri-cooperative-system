import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from "chart.js";
import { Bar, Line } from "react-chartjs-2";
import { HarvestRecord, Sale } from "../types/models";

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Tooltip, Legend);

interface ChartsPanelProps {
  harvest: HarvestRecord[];
  sales: Sale[];
}

export default function ChartsPanel({ harvest, sales }: ChartsPanelProps): JSX.Element {
  const cropTotals = harvest.reduce<Record<string, number>>((acc, r) => {
    acc[r.crop] = (acc[r.crop] ?? 0) + r.quantityTons;
    return acc;
  }, {});

  const monthlySales = sales.reduce<Record<string, number>>((acc, s) => {
    const month = s.date.slice(0, 7);
    acc[month] = (acc[month] ?? 0) + s.amount;
    return acc;
  }, {});

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <div className="rounded-2xl bg-white p-5 shadow-soft">
        <h3 className="mb-4 text-base font-semibold text-slate-800">Crop Production</h3>
        <Bar
          data={{
            labels: Object.keys(cropTotals),
            datasets: [{ label: "Tons", data: Object.values(cropTotals), backgroundColor: "#2f9b5e" }],
          }}
          options={{ responsive: true, plugins: { legend: { display: false } } }}
        />
      </div>
      <div className="rounded-2xl bg-white p-5 shadow-soft">
        <h3 className="mb-4 text-base font-semibold text-slate-800">Sales Trend</h3>
        <Line
          data={{
            labels: Object.keys(monthlySales),
            datasets: [
              {
                label: "Revenue",
                data: Object.values(monthlySales),
                borderColor: "#1f643d",
                backgroundColor: "rgba(47, 155, 94, 0.2)",
                fill: true,
              },
            ],
          }}
          options={{ responsive: true }}
        />
      </div>
    </div>
  );
}
