import { memo, useMemo, useEffect, useCallback } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  addEdge,
  type Connection,
  type Node,
  type Edge,
  BackgroundVariant,
  MarkerType,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useAppGraph } from '../hooks/useApi';
import { useGraphStore } from '../store/graphStore';
import { ServiceNodeComponent } from './ServiceNodeComponent';

const nodeTypes = { serviceNode: ServiceNodeComponent };

export const GraphCanvas = memo(() => {
  const { selectedAppId, setSelectedNodeId } = useGraphStore();
  const { data: graphData, isLoading } = useAppGraph(selectedAppId);

  const initialNodes = useMemo<Node[]>(() => {
    if (!graphData) return [];
    return graphData.nodes.map((n, i) => ({
      id: n.id,
      type: 'serviceNode',
      position: { x: 100 + (i * 250), y: 150 + (i % 2 === 0 ? 0 : 100) },
      data: { ...n },
    }));
  }, [graphData]);

  const initialEdges = useMemo<Edge[]>(() => {
    if (!graphData) return [];
    return graphData.edges.map((e) => ({
      id: e.id,
      source: e.source,
      target: e.target,
      animated: true,
      style: { stroke: '#6366f1', strokeWidth: 2 },
      markerEnd: { type: MarkerType.ArrowClosed, color: '#6366f1' },
    }));
  }, [graphData]);

  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  useEffect(() => {
    setNodes(initialNodes);
  }, [initialNodes, setNodes]);

  useEffect(() => {
    setEdges(initialEdges);
  }, [initialEdges, setEdges]);

  const onConnect = useCallback(
    (connection: Connection) => setEdges((eds) => addEdge({ ...connection, animated: true, style: { stroke: '#6366f1', strokeWidth: 2 }, markerEnd: { type: MarkerType.ArrowClosed, color: '#6366f1' } }, eds)),
    [setEdges],
  );

  const onPaneClick = useCallback(() => {
    setSelectedNodeId(null);
  }, [setSelectedNodeId]);

  if (!selectedAppId) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#111115', color: '#555' }}>
        Select an application from the top left dropdown to view its graph.
      </div>
    );
  }

  if (isLoading) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#111115' }}>
        <div className="spinner large" />
      </div>
    );
  }

  return (
    <div style={{ flex: 1, background: '#111115' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
        deleteKeyCode={['Backspace', 'Delete']}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="rgba(255,255,255,0.06)" />
        <Controls style={{ background: 'rgba(15,15,25,0.9)', border: '1px solid rgba(255,255,255,0.1)' }} />
      </ReactFlow>
    </div>
  );
});

GraphCanvas.displayName = 'GraphCanvas';
