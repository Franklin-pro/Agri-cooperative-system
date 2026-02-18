import { LucideIcon } from "lucide-react";

interface CardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  hint?: string;
}

export default function Card({ title, value, icon: Icon, hint }: CardProps): JSX.Element {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-1 text-2xl font-semibold text-slate-800">{value}</p>
          {hint ? <p className="mt-1 text-xs text-slate-400">{hint}</p> : null}
        </div>
        <div className="rounded-xl bg-agri-100 p-3 text-agri-700">
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}
