import type { Filter } from "../types/Filter";
import type { Service } from "../types/Service";

import { useServiceStats } from "../hooks/useServiceStats";

interface FilterBarProps {
    filter: Filter;
    setFilter: React.Dispatch<React.SetStateAction<Filter>>;
    services: Service[];
}

export function FilterBar({ filter, setFilter, services }: FilterBarProps) {
    const {
        total,
        abertas,
        andamento,
        finalizadas
    } = useServiceStats(services);

    const buttons = [
        {
            label: "Todas",
            value: "Total",
            color: "bg-sky-800",
            count: total
        },
        {
            label: "Abertas",
            value: "Aberto",
            color: "bg-emerald-500",
            count: abertas
        },
        {
            label: "Em andamento",
            value: "Em andamento",
            color: "bg-amber-500",
            count: andamento
        },
        {
            label: "Finalizadas",
            value: "Finalizado",
            color: "bg-gray-500",
            count: finalizadas
        }
    ] as const;

    return (
        <div className="flex flex-wrap gap-2 p-1.5 bg-white rounded-2xl shadow-sm border border-slate-100 w-fit">
            {buttons.map((button) => (
                <button
                    key={button.value}
                    onClick={() => setFilter(button.value)}
                    className={`flex items-center gap-1 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer ${filter === button.value
                            ? `${button.color} shadow-md text-white`
                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                        }`}
                >
                    {button.label}

                    <span className="ml-1 w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold leading-none bg-black/10">
                        {button.count}
                    </span>
                </button>
            ))}
        </div>
    );
}