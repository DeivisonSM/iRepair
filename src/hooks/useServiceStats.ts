import type { Service } from "../types/Service";

export function useServiceStats(services: Service[]) {
    const total = services.length;

    const open = services.filter(
        (service) => service.status === "open"
    ).length;

    const inProgress = services.filter(
        (service) => service.status === "in_progress"
    ).length;

    const done = services.filter(
        (service) => service.status === "done"
    ).length;

    return {
        total,
        open,
        inProgress,
        done
    };
}