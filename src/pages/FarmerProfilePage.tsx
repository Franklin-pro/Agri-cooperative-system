import { Navigate, useParams } from "react-router-dom";
import FarmMap from "../components/FarmMap";
import { useAppData } from "../hooks/useAppData";

export default function FarmerProfilePage(): JSX.Element {
  const { farmerId } = useParams();
  const { farmers } = useAppData();

  const farmer = farmers.find((f) => f.id === farmerId);

  if (!farmer) {
    return <Navigate to="/farmers" replace />;
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white p-5 shadow-soft">
        <h2 className="text-xl font-bold text-slate-800">{farmer.name}</h2>
        <div className="mt-3 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
          <p>Phone: {farmer.phone}</p>
          <p>Primary Crop: {farmer.cropType}</p>
          <p>Acreage: {farmer.acreage} acres</p>
          <p>Farmer ID: {farmer.id}</p>
        </div>
      </div>
      <div className="rounded-2xl bg-white p-5 shadow-soft">
        <h3 className="text-base font-semibold text-slate-800">Farm Boundary</h3>
        <FarmMap farmers={[farmer]} />
      </div>
    </div>
  );
}
