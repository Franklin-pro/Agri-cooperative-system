import { NavLink, Outlet } from "react-router-dom";
import {
  BarChart3,
  Boxes,
  ClipboardList,
  DollarSign,
  LayoutDashboard,
  Tractor,
  Users,
  Wallet,
  LogOut,
} from "lucide-react";
import { useAuthStore } from "../store/authStore";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/farmers", label: "Farmers", icon: Users },
  { to: "/harvest", label: "Harvest", icon: ClipboardList },
  { to: "/inventory", label: "Inventory", icon: Boxes },
  { to: "/equipment", label: "Equipment", icon: Tractor },
  { to: "/sales", label: "Sales", icon: DollarSign },
  { to: "/payments", label: "Payments", icon: Wallet },
  { to: "/reports", label: "Reports", icon: BarChart3 },
];

export default function AppLayout(): JSX.Element {
  const { user, signOut } = useAuthStore();

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="bg-agri-900 px-6 py-6 text-white">
        <h1 className="text-lg font-bold">Agri Coop</h1>
        <p className="mt-1 text-xs text-agri-200">Management System</p>
        <nav className="mt-6 space-y-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition ${
                  isActive ? "bg-agri-700 text-white" : "text-agri-100 hover:bg-agri-800"
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="p-4 md:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white px-5 py-4 shadow-soft">
          <div>
            <p className="text-xs text-slate-500">Signed in as</p>
            <p className="text-sm font-semibold text-slate-800">{user?.name} ({user?.role})</p>
          </div>
          <button
            type="button"
            onClick={signOut}
            className="inline-flex items-center gap-2 rounded-lg bg-agri-100 px-3 py-2 text-sm text-agri-800"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
        <Outlet />
      </main>
    </div>
  );
}
