import { CloudRain, Sun, CloudSun } from "lucide-react";
import { useEffect, useState } from "react";
import { getWeather } from "../api/services";
import { WeatherData } from "../types/models";

const iconForForecast = (forecast: string): JSX.Element => {
  if (forecast.toLowerCase().includes("rain")) return <CloudRain className="text-blue-500" />;
  if (forecast.toLowerCase().includes("partly")) return <CloudSun className="text-amber-500" />;
  return <Sun className="text-amber-500" />;
};

export default function WeatherWidget(): JSX.Element {
  const [weather, setWeather] = useState<WeatherData | null>(null);

  useEffect(() => {
    void getWeather().then(setWeather);
  }, []);

  if (!weather) {
    return <div className="rounded-2xl bg-white p-5 shadow-soft">Loading weather...</div>;
  }

  return (
    <div className="rounded-2xl bg-white p-5 shadow-soft">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-800">Weather</h3>
        {iconForForecast(weather.forecast)}
      </div>
      <p className="text-sm text-slate-500">{weather.region}</p>
      <p className="mt-2 text-3xl font-semibold text-slate-800">{weather.temperatureC}C</p>
      <p className="mt-1 text-sm text-slate-500">Rainfall: {weather.rainfallMm} mm</p>
      <p className="mt-1 text-sm text-agri-700">{weather.forecast}</p>
    </div>
  );
}
