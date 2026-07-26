import { useState, useEffect } from "react";

import { Loading } from "../components/Loading";
import { ErrorMessage } from "../components/ErrorMessage";
import { SummaryCards } from "../components/SummaryCards";

import { api } from "../services/api";
import type { ServiceOrder } from "../types";

export function DashboardPage() {
  const [services, setServices] = useState<ServiceOrder[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchServices() {
      try {
        const response = await api.get<ServiceOrder[]>("/service-orders");
        setServices(response.data);
      } catch (err) {
        console.error("Erro ao buscar OS:", err);
        setError("Não foi possível carregar os dados do dashboard.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchServices();
  }, []);

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Visão Geral</h2>
        <p className="text-slate-500">Acompanhe as métricas das suas ordens de serviço.</p>
      </div>

      {isLoading ? (
        <Loading message="Carregando métricas..." />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : (
        <SummaryCards services={services} />
      )}
    </section>
  );
}