import Badge from "../components/Badge";
import DataTable from "../components/DataTable";
import { useAppData } from "../hooks/useAppData";

export default function InventoryPage(): JSX.Element {
  const { inventory } = useAppData();

  return (
    <div className="rounded-2xl bg-white p-5 shadow-soft">
      <h2 className="mb-4 text-base font-semibold text-slate-800">Warehouse Stock</h2>
      <DataTable
        data={inventory}
        columns={[
          { key: "item", title: "Item" },
          { key: "stock", title: "Stock" },
          { key: "unit", title: "Unit" },
          {
            key: "status",
            title: "Status",
            render: (row) =>
              row.stock <= row.threshold ? <Badge text="Low Stock" variant="warning" /> : <Badge text="Healthy" variant="success" />,
          },
        ]}
      />
    </div>
  );
}
