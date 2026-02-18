import ChartsPanel from "../components/ChartsPanel";
import { useAppData } from "../hooks/useAppData";

export default function ReportsPage(): JSX.Element {
  const { harvest, sales } = useAppData();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-2xl bg-white p-5 shadow-soft">
        <div>
          <h2 className="text-base font-semibold text-slate-800">Reports Dashboard</h2>
          <p className="text-sm text-slate-500">Visual production and sales reporting</p>
        </div>
        <button type="button" className="rounded-xl bg-agri-600 px-4 py-2 text-sm font-semibold text-white">
          Export Report
        </button>
      </div>
      <ChartsPanel harvest={harvest} sales={sales} />
    </div>
  );
}
