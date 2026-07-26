export type ServiceStatus =
  | "Aberto"
  | "Em andamento"
  | "Finalizado";

export interface Service {
  id: number;
  client: string;
  device: string;
  defect: string;
  status: ServiceStatus;
}
