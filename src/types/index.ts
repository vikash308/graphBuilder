export type ServiceStatus = 'Healthy' | 'Degraded' | 'Down';

export interface AppConfig {
  id: string;
  name: string;
}

export interface ServiceNode {
  id: string;
  name: string;
  status: ServiceStatus;
  type: string;
  value: number;
  description?: string;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
}

export interface GraphData {
  nodes: ServiceNode[];
  edges: GraphEdge[];
}
