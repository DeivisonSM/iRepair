import type { Client } from "../types";

interface ClientCardProps {
    client: Client;
    onDelete: (id: number) => void;
}

export function ClientCard({ client, onDelete }: ClientCardProps) {
    function handleDelete() {
        if (window.confirm("Deseja realmente excluir este cliente?")) {
            onDelete(client.id);
        }
    }

    return (
        <div className="h-full p-6 flex flex-col bg-white rounded-2xl shadow-sm border border-slate-200 hover:shadow-lg transition-all duration-300">

            <h2 className="text-xl font-bold text-slate-800">
                {client.name}
            </h2>

            <div className="mt-4 space-y-2 grow">
                <p className="text-sm">
                    <span className="font-semibold text-slate-500">
                        E-mail
                    </span>
                    <br />
                    {client.email}
                </p>

                <p className="text-sm">
                    <span className="font-semibold text-slate-500">
                        Telefone
                    </span>
                    <br />
                    {client.phone}
                </p>
            </div>

            <button
                onClick={handleDelete}
                className="py-2.5 text-sm font-semibold rounded-xl transition-colors bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
            >
                Excluir
            </button>
        </div>
    );
}