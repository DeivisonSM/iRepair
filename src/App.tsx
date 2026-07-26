import { useState } from "react";

import { Header } from "./components/Header";
import { SummaryCards } from "./components/SummaryCards";
import { NewServiceForm } from "./components/NewServiceForm";
import { FilterBar } from "./components/FilterBar";
import { ServiceList } from "./components/ServiceList";

import type { Service, ServiceStatus } from "./types/Service";
import type { Filter } from "./types/Filter";

export function App() {
  const [services, setServices] = useState<Service[]>([]);
  const [filter, setFilter] = useState<Filter>("total");

  const addService = (newService: Service) => {
    setServices((prevServices) => [...prevServices, newService]);
  };

  const deleteService = (id: number) => {
    setServices((prevServices) =>
      prevServices.filter((service) => service.id !== id)
    );
  };

  const updateStatus = (id: number, status: ServiceStatus) => {
    setServices((prevServices) =>
      prevServices.map((service) =>
        service.id === id ? { ...service, status } : service
      )
    );
  };

  const filteredServices =
    filter === "total"
      ? services
      : services.filter((service) => service.status === filter);

  return (
    <>
      <div className="max-w-7xl min-h-screen mx-auto p-4 md:p-8 space-y-8 bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">
        <Header />

        <SummaryCards services={services} />

        <NewServiceForm addService={addService} />

        <FilterBar
          filter={filter}
          setFilter={setFilter}
          services={services}
        />

        <ServiceList
          services={filteredServices}
          onDelete={deleteService}
          onStatusChange={updateStatus}
        />
      </div>
    </>
  );
}