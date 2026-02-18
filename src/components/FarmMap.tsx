import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, Polygon, Popup, TileLayer } from "react-leaflet";
import L from "leaflet";
import marker2x from "leaflet/dist/images/marker-icon-2x.png";
import marker from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { Farmer } from "../types/models";

L.Icon.Default.mergeOptions({
  iconRetinaUrl: marker2x,
  iconUrl: marker,
  shadowUrl: markerShadow,
});

interface FarmMapProps {
  farmers: Farmer[];
}

export default function FarmMap({ farmers }: FarmMapProps): JSX.Element {
  return (
    <MapContainer center={[9.0765, 7.3986]} zoom={12} scrollWheelZoom className="mt-4">
      <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {farmers.map((farmer) => (
        <Marker key={farmer.id} position={[farmer.location.lat, farmer.location.lng]}>
          <Popup>
            <p className="m-0 font-semibold">{farmer.name}</p>
            <p className="m-0 text-sm">Crop: {farmer.cropType}</p>
            <p className="m-0 text-sm">Acreage: {farmer.acreage} acres</p>
          </Popup>
        </Marker>
      ))}
      {farmers.map((farmer) => (
        <Polygon key={`${farmer.id}-poly`} positions={farmer.boundary} pathOptions={{ color: "#2f9b5e", fillOpacity: 0.2 }} />
      ))}
    </MapContainer>
  );
}
