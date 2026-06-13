import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type { AppConfig, GraphData, ServiceNode } from '../types';

const fetcher = async <T>(url: string, options?: RequestInit): Promise<T> => {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
};

export const useApps = () =>
  useQuery<AppConfig[]>({
    queryKey: ['apps'],
    queryFn: () => fetcher<AppConfig[]>('/api/apps'),
  });

export const useAppGraph = (appId: string | null) =>
  useQuery<GraphData>({
    queryKey: ['graph', appId],
    queryFn: () => fetcher<GraphData>(`/api/apps/${appId}/graph`),
    enabled: !!appId,
  });

export const useUpdateNode = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ appId, nodeId, data }: { appId: string; nodeId: string; data: Partial<ServiceNode> }) =>
      fetcher<ServiceNode>(`/api/apps/${appId}/nodes/${nodeId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }),
    onSuccess: (_, { appId }) => {
      queryClient.invalidateQueries({ queryKey: ['graph', appId] });
    },
  });
};
