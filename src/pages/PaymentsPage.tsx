import DataTable from "../components/DataTable";
import Badge from "../components/Badge";
import { useAppData } from "../hooks/useAppData";
import { formatCurrency } from "../utils/format";

export default function PaymentsPage(): JSX.Element {
  const { payments, sales } = useAppData();

  const revenue = sales.reduce((sum, s) => sum + s.amount, 0);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-5 shadow-soft">
        <p className="text-sm text-slate-500">Revenue Summary</p>
        <p className="mt-2 text-3xl font-semibold text-slate-800">{formatCurrency(revenue)}</p>
      </div>
      <DataTable
        data={payments}
        columns={[
          { key: "farmerName", title: "Farmer" },
          { key: "amount", title: "Amount", render: (row) => formatCurrency(row.amount) },
          { key: "date", title: "Date" },
          {
            key: "status",
            title: "Status",
            render: (row) => <Badge text={row.status} variant={row.status === "Paid" ? "success" : "warning"} />,
          },
        ]}
      />
    </div>
  );
}
