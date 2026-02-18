import Badge from "../components/Badge";
import DataTable from "../components/DataTable";
import { useAppData } from "../hooks/useAppData";

export default function EquipmentPage(): JSX.Element {
  const { equipment } = useAppData();

  return (
    <div className="rounded-2xl bg-white p-5 shadow-soft">
      <h2 className="mb-4 text-base font-semibold text-slate-800">Equipment Assignments</h2>
      <DataTable
        data={equipment}
        columns={[
          { key: "name", title: "Equipment" },
          { key: "assignedFarmer", title: "Assigned To", render: (row) => row.assignedFarmer ?? "-" },
          {
            key: "status",
            title: "Status",
            render: (row) => {
              const variant = row.status === "Available" ? "success" : row.status === "Maintenance" ? "danger" : "warning";
              return <Badge text={row.status} variant={variant} />;
            },
          },
        ]}
      />
    </div>
  );
}
