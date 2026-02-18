import { FormEvent, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { UserRole } from "../types/models";

const roles: UserRole[] = ["Admin", "Farmer", "Officer"];

export default function LoginPage(): JSX.Element {
  const { user, signIn, loading } = useAuthStore();
  const [name, setName] = useState("Admin User");
  const [role, setRole] = useState<UserRole>("Admin");

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    await signIn(name, role);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-agri-100 via-agri-50 to-white px-4">
      <form onSubmit={onSubmit} className="w-full max-w-md rounded-3xl bg-white p-8 shadow-soft">
        <h1 className="text-2xl font-bold text-slate-800">Agri Cooperative Login</h1>
        <p className="mt-1 text-sm text-slate-500">Choose role and continue.</p>

        <label className="mt-6 block text-sm font-medium text-slate-700" htmlFor="name">Name</label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-agri-400"
          required
        />

        <label className="mt-4 block text-sm font-medium text-slate-700" htmlFor="role">Role</label>
        <select
          id="role"
          value={role}
          onChange={(e) => setRole(e.target.value as UserRole)}
          className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-agri-400"
        >
          {roles.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-xl bg-agri-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-agri-700 disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}
