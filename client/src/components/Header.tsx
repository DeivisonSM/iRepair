import { useNavigate } from "react-router";
import { useAuth } from "../contexts/AuthContext";

export function Header() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        try {
            await logout();
            navigate("/login", { replace: true });
        } catch {
            navigate("/login", { replace: true });
        }
    }

    return (
        <header className="p-8 flex flex-col gap-5 rounded-3xl bg-linear-to-r from-sky-900 to-sky-800 text-white shadow-lg">
            <div>
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-wide">
                    iRepair
                </h1>

                <p className="mt-2 text-lg font-medium text-sky-200">
                    Dashboard de Ordens de Serviço
                </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-sky-700">
                <span className="text-sm text-sky-100">
                    {user?.email}
                </span>

                <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-sm font-semibold transition-colors cursor-pointer"
                >
                    Sair
                </button>
            </div>
        </header>
    );
}