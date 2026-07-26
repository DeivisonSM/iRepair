import type { Service } from "../types/Service";

export function useServiceStats(services: Service[]) {
    const total = services.length;

    const abertas = services.filter(
        (service) => service.status === "Aberto"
    ).length;

    const andamento = services.filter(
        (service) => service.status === "Em andamento"
    ).length;

    const finalizadas = services.filter(
        (service) => service.status === "Finalizado"
    ).length;

    return {
        total,
        abertas,
        andamento,
        finalizadas
    };
}