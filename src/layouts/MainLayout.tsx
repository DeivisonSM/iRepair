import { Outlet } from 'react-router';
import { Sidebar } from "../components/Sidebar";

import { Header } from "../components/Header";

export function MainLayout() {
    return (
        <div className="max-w-7xl min-h-screen mx-auto p-4 md:p-8 space-y-8 bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">
            <Header />

            <div className="mt-8 flex gap-8">
                <Sidebar />

                <main className="flex-1">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}