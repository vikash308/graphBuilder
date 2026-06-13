import type { AppConfig, GraphData } from '../types';

export const mockApps: AppConfig[] = [
  { id: 'app1', name: 'supertokens-golang' },
  { id: 'app2', name: 'supertokens-java' },
  { id: 'app3', name: 'supertokens-python' },
];

export const mockGraphs: Record<string, GraphData> = {
  app1: {
    nodes: [
      { id: 'n1', name: 'Postgres', status: 'Healthy', type: 'Database', value: 20, description: 'Main relational DB' },
      { id: 'n2', name: 'Redis', status: 'Healthy', type: 'Cache', value: 50, description: 'In-memory cache' },
      { id: 'n3', name: 'Mongodb', status: 'Down', type: 'Database', value: 80, description: 'Document store' },
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n2' },
      { id: 'e2', source: 'n2', target: 'n3' },
    ],
  },
  app2: {
    nodes: [
      { id: 'n1', name: 'MySQL', status: 'Degraded', type: 'Database', value: 10, description: 'Legacy DB' },
      { id: 'n2', name: 'Memcached', status: 'Healthy', type: 'Cache', value: 30, description: 'Cache layer' },
      { id: 'n3', name: 'RabbitMQ', status: 'Healthy', type: 'Queue', value: 40, description: 'Message broker' },
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n3' },
      { id: 'e2', source: 'n3', target: 'n2' },
    ],
  },
  app3: {
    nodes: [
      { id: 'n1', name: 'Postgres', status: 'Healthy', type: 'Database', value: 45, description: 'Python API DB' },
      { id: 'n2', name: 'Redis', status: 'Healthy', type: 'Cache', value: 20, description: 'Session cache' },
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n2' },
    ],
  },
};
