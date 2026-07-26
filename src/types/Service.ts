export type ServiceStatus = 'open' | 'in_progress' | 'done';

export interface Service {
  id: number;
  client: string;
  device: string;
  defect: string;
  status: ServiceStatus;
}
