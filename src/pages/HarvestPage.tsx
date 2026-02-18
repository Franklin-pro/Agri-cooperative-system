import { FormEvent, useMemo, useState } from "react";
import DataTable from "../components/DataTable";
import { useAppData } from "../hooks/useAppData";
import { HarvestRecord } from "../types/models";
import { todayISO } from "../utils/format";

export default function HarvestPage(): JSX.Element {
  const { harvest, farmers, addHarvest } = useAppData();
  const [filterSeason, setFilterSeason] = useState("All");
  const [filterCrop, setFilterCrop] = useState("All");
  const [draft, setDraft] = useState<HarvestRecord>({
    id: crypto.randomUUID(),
    farmerId: "",
    crop: "",
    season: "Wet",
    quantityTons: 1,
    date: todayISO(),
  });

  const filtered = useMemo(
    () =>
      harvest.filter(
        (h) =>
          (filterSeason === "All" || h.season === filterSeason) && (filterCrop === "All" || h.crop === filterCrop)
      ),
    [harvest, filterSeason, filterCrop]
  );

  const submit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    await addHarvest({ ...draft, id: crypto.randomUUID() });
  };

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className="grid gap-3 rounded-2xl bg-white p-5 shadow-soft md:grid-cols-5">
        <select
          value={draft.farmerId}
          onChange={(e) => {
            const farmer = farmers.find((f) => f.id === e.target.value);
            setDraft({ ...draft, farmerId: e.target.value, crop: farmer?.cropType ?? "" });
          }}
          className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
          required
        >
          <option value="">Select farmer</option>
          {farmers.map((f) => (
            <option key={f.id} value={f.id}>
              {f.name}
            </option>
          ))}
        </select>
        <input value={draft.crop} onChange={(e) => setDraft({ ...draft, crop: e.target.value })} placeholder="Crop" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
        <select value={draft.season} onChange={(e) => setDraft({ ...draft, season: e.target.value })} className="rounded-xl border border-slate-200 px-3 py-2 text-sm">
          <option>Wet</option>
          <option>Dry</option>
        </select>
        <input type="number" step="0.1" value={draft.quantityTons} onChange={(e) => setDraft({ ...draft, quantityTons: Number(e.target.value) })} className="rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
        <button className="rounded-xl bg-agri-600 px-4 py-2 text-sm font-semibold text-white">Record Harvest</button>
      </form>

      <div className="flex gap-3">
        <select className="rounded-xl border border-slate-200 px-3 py-2 text-sm" value={filterSeason} onChange={(e) => setFilterSeason(e.target.value)}>
          <option>All</option>
          <option>Wet</option>
          <option>Dry</option>
        </select>
        <select className="rounded-xl border border-slate-200 px-3 py-2 text-sm" value={filterCrop} onChange={(e) => setFilterCrop(e.target.value)}>
          <option>All</option>
          {[...new Set(harvest.map((h) => h.crop))].map((crop) => (
            <option key={crop}>{crop}</option>
          ))}
        </select>
      </div>

      <DataTable
        data={filtered}
        columns={[
          { key: "date", title: "Date" },
          { key: "crop", title: "Crop" },
          { key: "season", title: "Season" },
          { key: "quantityTons", title: "Quantity (tons)" },
        ]}
      />
    </div>
  );
}
