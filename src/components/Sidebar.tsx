import { NavLink } from "react-router";

export function Sidebar() {
  return (
    <aside className="w-64 h-fit p-5 bg-white rounded-2xl shadow-sm border border-slate-200">
      <h2 className="mb-6 text-lg font-bold text-slate-700">
        Menu
      </h2>

      <nav className="flex flex-col gap-2">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `rounded-xl px-4 py-3 font-medium transition ${
              isActive
                ? "bg-sky-600 text-white"
                : "text-slate-700 hover:bg-sky-100 hover:text-sky-700"
            }`
          }
        >
          📊 Dashboard
        </NavLink>

        <NavLink
          to="/clients"
          className={({ isActive }) =>
            `rounded-xl px-4 py-3 font-medium transition ${
              isActive
                ? "bg-sky-600 text-white"
                : "text-slate-700 hover:bg-sky-100 hover:text-sky-700"
            }`
          }
        >
          👥 Clientes
        </NavLink>

        <NavLink
          to="/service-orders"
          className={({ isActive }) =>
            `rounded-xl px-4 py-3 font-medium transition ${
              isActive
                ? "bg-sky-600 text-white"
                : "text-slate-700 hover:bg-sky-100 hover:text-sky-700"
            }`
          }
        >
          🛠️ Ordens de Serviço
        </NavLink>
      </nav>
    </aside>
  );
}