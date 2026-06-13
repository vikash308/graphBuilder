import { memo, useState, useEffect } from 'react';
import { useGraphStore } from '../store/graphStore';
import { useUpdateNode } from '../hooks/useApi';
import type { ServiceNode } from '../types';

export const NodeInspector = memo(({ node, appId }: { node: ServiceNode; appId: string }) => {
  const { activeInspectorTab, setActiveInspectorTab } = useGraphStore();
  const updateNode = useUpdateNode();
  
  const [name, setName] = useState(node.name);
  const [value, setValue] = useState(node.value);

  useEffect(() => {
    setName(node.name);
    setValue(node.value);
  }, [node]);

  const handleSave = () => {
    updateNode.mutate({
      appId,
      nodeId: node.id,
      data: { name, value }
    });
  };

  const statusColor = node.status === 'Healthy' ? '#22c55e' : node.status === 'Degraded' ? '#f59e0b' : '#ef4444';

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
      <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#888', textTransform: 'uppercase' }}>
            {node.type}
          </span>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            background: `${statusColor}22`,
            border: `1px solid ${statusColor}44`,
            borderRadius: 12, padding: '2px 8px',
            fontSize: 11, fontWeight: 700, color: statusColor,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: statusColor }} />
            {node.status}
          </span>
        </div>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={handleSave}
          style={{
            width: '100%',
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 6,
            padding: '8px 12px',
            fontSize: 16,
            fontWeight: 600,
            color: '#fff',
            marginBottom: 8,
          }}
        />

        <p style={{ fontSize: 13, color: '#aaa', margin: 0 }}>
          {node.description}
        </p>
      </div>

      <div style={{ display: 'flex', borderBottom: '1px solid rgba(255,255,255,0.08)', padding: '0 24px' }}>
        {(['Config', 'Runtime'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveInspectorTab(tab)}
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              borderBottom: activeInspectorTab === tab ? '2px solid #6366f1' : '2px solid transparent',
              color: activeInspectorTab === tab ? '#fff' : '#888',
              padding: '12px 0',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div style={{ padding: '24px' }}>
        {activeInspectorTab === 'Config' ? (
          <div>
            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#aaa', marginBottom: 12 }}>
              Allocated Value
            </label>
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              <input
                type="range"
                min={0}
                max={100}
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                onMouseUp={handleSave}
                style={{ flex: 1, accentColor: '#6366f1' }}
              />
              <input
                type="number"
                min={0}
                max={100}
                value={value}
                onChange={(e) => setValue(Number(e.target.value))}
                onBlur={handleSave}
                style={{
                  width: 60,
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 6,
                  padding: '6px',
                  color: '#fff',
                  textAlign: 'center',
                }}
              />
            </div>
          </div>
        ) : (
          <div style={{ color: '#888', fontSize: 14 }}>
            No runtime data available.
          </div>
        )}
      </div>
    </div>
  );
});

NodeInspector.displayName = 'NodeInspector';
