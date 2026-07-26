import { useState } from "react";

import type { ServiceOrder, ServiceOrderStatus } from "../types";

interface NewServiceFormProps {
    addService: (service: ServiceOrder) => void;
}

export function NewServiceForm({ addService }: NewServiceFormProps) {
    const [client, setClient] = useState("");
    const [device, setDevice] = useState("");
    const [defect, setDefect] = useState("");
    const [status, setStatus] = useState<ServiceOrderStatus>("open");

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!client.trim() || !device.trim() || !defect.trim()) return;

        addService({
            id: Date.now(),
            client_id,
            device,
            issue,
            status,
        });

        setClient("");
        setDevice("");
        setDefect("");
        setStatus("open");
    }

    const inputClass = "w-full p-3 block text-sm rounded-xl outline-none bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors";

    return (
        <section className="mb-8 p-6 md:p-8 rounded-3xl bg-white border border-slate-100 shadow-sm">
            <h2 className="mb-6 text-2xl font-bold  text-slate-800">
                Nova Ordem de Serviço
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 grid-cols-1 md:grid-cols-2">
                    <input
                        type="text"
                        placeholder="Nome do Cliente"
                        value={client}
                        onChange={(e) => setClient(e.target.value)}
                        className={inputClass}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Aparelho (ex: Samsung S20)"
                        value={device}
                        onChange={(e) => setDevice(e.target.value)}
                        className={inputClass}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Defeito relatado"
                        value={defect}
                        onChange={(e) => setDefect(e.target.value)}
                        className={inputClass}
                        required
                    />
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value as ServiceOrderStatus)}
                        className={inputClass}
                        >
                        <option value="Aberto">Aberto</option>
                        <option value="Em andamento">Em andamento</option>
                        <option value="Finalizado">Finalizado</option>
                    </select>
                </div>

                <div className="pt-2 flex justify-end">
                    <button
                        type="submit"
                        className="w-full md:w-auto px-8 py-3 rounded-xl bg-sky-900 hover:bg-sky-800 text-white font-semibold shadow-sm shadow-blue-200 transition-colors cursor-pointer"
                        >
                        Salvar Serviço
                    </button>
                </div>
            </form>
        </section>
    );
}