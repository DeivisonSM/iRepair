import { SummaryCard } from "./SummaryCard";

import { useServiceStats } from "../hooks/useServiceStats";

import type { Service } from "../types/Service";

interface SummaryCardsProps {
    services: Service[];
}

export function SummaryCards({ services }: SummaryCardsProps) {
    const {
        total,
        abertas,
        andamento,
        finalizadas
    } = useServiceStats(services);
    
    const cards = [
        {
            title: "Total",
            value: total,
            colorClass: "text-sky-800",
        },
        {
            title: "Abertas",
            value: abertas,
            colorClass: "text-emerald-500",
        },
        {
            title: "Em andamento",
            value: andamento,
            colorClass: "text-amber-500",
        },
        {
            title: "Finalizadas",
            value: finalizadas,
            colorClass: "text-gray-500",
        },
    ];

    return (
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {cards.map((card) => (
                <SummaryCard
                    key={card.title}
                    {...card}
                />
            ))}
        </div>
    );
}