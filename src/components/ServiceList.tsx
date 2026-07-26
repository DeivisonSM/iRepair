import { ServiceCard } from "./ServiceCard";
import type { Service, ServiceStatus } from "../types/Service";

interface ServiceListProps {
    services: Service[];
    onDelete: (id: number) => void;
    onStatusChange: (id: number, status: ServiceStatus) => void;
}

export function ServiceList({ services, onDelete, onStatusChange }: ServiceListProps) {

    return (
        <div className="mt-6 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {
                services.length === 0 ? (
                    <p className="py-10 col-span-full text-slate-500 text-center bg-white rounded-2xl border border-dashed border-slate-300">
                        Nenhuma ordem de serviço encontrada.
                    </p>
                ) : (
                    services.map((service) => (
                        <ServiceCard
                            key={service.id}
                            service={service}
                            onDelete={onDelete}
                            onStatusChange={onStatusChange}
                        />
                    ))
                )
            }
        </div>
    );
}