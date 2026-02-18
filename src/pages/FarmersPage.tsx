import { FormEvent, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import DataTable from "../components/DataTable";
import FarmMap from "../components/FarmMap";
import { useAppData } from "../hooks/useAppData";
import { Farmer } from "../types/models";

const emptyFarmer = (): Farmer => ({
  id: crypto.randomUUID(),
  name: "",
  phone: "",
  cropType: "",
  acreage: 1,
  location: { lat: 9.0765, lng: 7.3986 },
  boundary: [
    [9.076, 7.398],
    [9.077, 7.399],
    [9.075, 7.4],
  ],
});

export default function FarmersPage(): JSX.Element {
  const navigate = useNavigate();
  const { farmers, addOrUpdateFarmer } = useAppData();
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState<Farmer>(emptyFarmer());

  const filtered = useMemo(
    () => farmers.filter((f) => f.name.toLowerCase().includes(query.toLowerCase()) || f.cropType.toLowerCase().includes(query.toLowerCase())),
    [farmers, query]
  );

  const onSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    await addOrUpdateFarmer(draft);
    setDraft(emptyFarmer());
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-5 shadow-soft">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-slate-800">Farmers</h2>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or crop"
            className="w-full max-w-sm rounded-xl border border-slate-200 px-3 py-2 text-sm"
          />
        </div>
        <div className="mt-4">
          <DataTable
            data={filtered}
            columns={[
              { key: "name", title: "Name" },
              { key: "phone", title: "Phone" },
              { key: "cropType", title: "Crop" },
              { key: "acreage", title: "Acreage" },
              {
                key: "view",
                title: "Profile",
                render: (row) => (
                  <button
                    type="button"
                    className="rounded-lg bg-agri-100 px-2 py-1 text-xs text-agri-800"
                    onClick={() => navigate(`/farmers/${row.id}`)}
                  >
                    Open
                  </button>
                ),
              },
            ]}
          />
        </div>
      </div>

      <form onSubmit={onSubmit} className="grid gap-3 rounded-2xl bg-white p-5 shadow-soft md:grid-cols-4">
        <input
          value={draft.name}
          onChange={(e) => setDraft({ ...draft, name: e.target.value })}
          placeholder="Farmer name"
          className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
          required
        />
        <input
          value={draft.phone}
          onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
          placeholder="Phone"
          className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
          required
        />
        <input
          value={draft.cropType}
          onChange={(e) => setDraft({ ...draft, cropType: e.target.value })}
          placeholder="Crop"
          className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
          required
        />
        <input
          type="number"
          min={1}
          value={draft.acreage}
          onChange={(e) => setDraft({ ...draft, acreage: Number(e.target.value) })}
          placeholder="Acreage"
          className="rounded-xl border border-slate-200 px-3 py-2 text-sm"
          required
        />
        <button className="rounded-xl bg-agri-600 px-4 py-2 text-sm font-semibold text-white md:col-span-4">Save Farmer</button>
      </form>

      <div className="rounded-2xl bg-white p-5 shadow-soft">
        <h2 className="text-base font-semibold text-slate-800">Farm Locations</h2>
        <FarmMap farmers={farmers} />
      </div>
    </div>
  );
}
