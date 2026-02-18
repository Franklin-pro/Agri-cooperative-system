import { FormEvent, useState } from "react";
import DataTable from "../components/DataTable";
import { useAppData } from "../hooks/useAppData";
import { Sale } from "../types/models";
import { formatCurrency, todayISO } from "../utils/format";

export default function SalesPage(): JSX.Element {
  const { sales, addSale } = useAppData();
  const [draft, setDraft] = useState<Sale>({
    id: crypto.randomUUID(),
    crop: "",
    quantityTons: 1,
    buyer: "",
    amount: 0,
    date: todayISO(),
  });

  const submit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    await addSale({ ...draft, id: crypto.randomUUID(), date: todayISO() });
  };

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className="grid gap-3 rounded-2xl bg-white p-5 shadow-soft md:grid-cols-5">
        <input value={draft.crop} onChange={(e) => setDraft({ ...draft, crop: e.target.value })} placeholder="Crop" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
        <input type="number" step="0.1" value={draft.quantityTons} onChange={(e) => setDraft({ ...draft, quantityTons: Number(e.target.value) })} placeholder="Tons" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
        <input value={draft.buyer} onChange={(e) => setDraft({ ...draft, buyer: e.target.value })} placeholder="Buyer" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
        <input type="number" value={draft.amount} onChange={(e) => setDraft({ ...draft, amount: Number(e.target.value) })} placeholder="Amount" className="rounded-xl border border-slate-200 px-3 py-2 text-sm" required />
        <button className="rounded-xl bg-agri-600 px-4 py-2 text-sm font-semibold text-white">Record Sale</button>
      </form>

      <DataTable
        data={sales}
        columns={[
          { key: "date", title: "Date" },
          { key: "crop", title: "Crop" },
          { key: "quantityTons", title: "Quantity" },
          { key: "buyer", title: "Buyer" },
          { key: "amount", title: "Amount", render: (row) => formatCurrency(row.amount) },
        ]}
      />
    </div>
  );
}
