import { memo, useCallback, useState } from 'react';
import { Handle, Position } from '@xyflow/react';
import type { NodeProps } from '@xyflow/react';
import { useGraphStore } from '../store/graphStore';
import type { ServiceNode } from '../types';

const TYPE_ICONS: Record<string, React.ReactNode> = {
  Database: <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.88 14.17c-1.1.8-2.58 1.1-4.04 1.1-1.39 0-2.8-.27-3.9-.84-.52-.27-.85-.82-.85-1.41V8.62c0-.6.33-1.15.86-1.42 1.1-.56 2.5-.83 3.89-.83 1.48 0 2.97.31 4.07 1.11.23.16.29.47.13.7l-.87 1.25c-.14.21-.43.25-.62.1-1.04-.79-2.9-.89-3.92-.37-.89.45-1.1 1.21-1.1 1.62v2.8c0 .4.15.77.41.97 1 .74 2.87 1.27 4.05.42.2-.14.48-.1.62.11l.9 1.26c.15.22.1.53-.13.68z" fill="#63b3ed"/>,
  Cache: <path d="M12 2.5L2 6.5v11l10 4 10-4v-11L12 2.5zm-8 4.7l8-3.2 8 3.2-8 3.2-8-3.2zm8 13.6L4 17.5v-6.3l8 3.2 8-3.2v6.3l-8 3.3z" fill="#fc8181"/>,
  Queue: <path d="M11 12H9v-2h2v2zm3 0h-2v-2h2v2zm3 0h-2v-2h2v2zm-6-3H9V7h2v2zm3 0h-2V7h2v2zm3 0h-2V7h2v2zM9 13v2H7v-2h2zm3 0v2h-2v-2h2zm3 0v2h-2v-2h2zm3 0v2h-2v-2h2zm2.5-4c.4 0 .8-.2 1-.5.3-.4.3-.9 0-1.3l-1.5-1.7v-2h-3v2H8V3H5v2H2v7h19.5z" fill="#cbd5e0"/>,
};

type ServiceNodeData = ServiceNode & Record<string, unknown>;

export const ServiceNodeComponent = memo(({ data, selected }: NodeProps & { data: ServiceNodeData }) => {
  const { setSelectedNodeId } = useGraphStore();
  const [activeTab, setActiveTab] = useState('CPU');
  const [sliderValue, setSliderValue] = useState('0.02');

  const icon = TYPE_ICONS[data.type] || <path d="M12 2L2 22h20L12 2zm0 4.5l6.5 13h-13L12 6.5z" fill="#fff" />;
  const isHealthy = data.status === 'Healthy';

  const handleClick = useCallback(() => {
    setSelectedNodeId(data.id);
  }, [data.id, setSelectedNodeId]);

  return (
    <div
      onClick={handleClick}
      style={{
        background: '#0a0a0c',
        border: selected ? '1px solid #6366f1' : '1px solid rgba(255,255,255,0.05)',
        borderRadius: 16,
        padding: '20px',
        width: 380,
        cursor: 'pointer',
        boxShadow: selected ? '0 0 0 2px rgba(99,102,241,0.2)' : '0 8px 32px rgba(0,0,0,0.6)',
        color: '#fff',
        fontFamily: "'Inter', sans-serif"
      }}
    >
      <Handle type="target" position={Position.Left} style={{ opacity: 0 }} />
      
      {/* HEADER */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 28, height: 28, background: '#fff', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {icon}
            </svg>
          </div>
          <span style={{ fontSize: 18, fontWeight: 700 }}>{data.name}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            border: '1px solid #22c55e', color: '#22c55e', background: 'rgba(34,197,94,0.1)',
            padding: '2px 8px', borderRadius: 4, fontSize: 11, fontWeight: 700
          }}>
            $0.03/HR
          </div>
          <div style={{ background: '#1c1c20', borderRadius: 6, padding: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          </div>
        </div>
      </div>

      {/* METRICS ROW */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, padding: '0 8px' }}>
        <div style={{ textAlign: 'center' }}><div style={{ fontSize: 13, fontWeight: 600 }}>0.02</div></div>
        <div style={{ textAlign: 'center' }}><div style={{ fontSize: 13, fontWeight: 600 }}>0.05 GB</div></div>
        <div style={{ textAlign: 'center' }}><div style={{ fontSize: 13, fontWeight: 600 }}>10.00 GB</div></div>
        <div style={{ textAlign: 'center' }}><div style={{ fontSize: 13, fontWeight: 600 }}>1</div></div>
      </div>

      {/* TABS */}
      <div style={{ display: 'flex', background: '#111115', borderRadius: 8, padding: 4, marginBottom: 20 }}>
        {['CPU', 'Memory', 'Disk', 'Region'].map((tab) => (
          <div
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              flex: 1, textAlign: 'center', padding: '6px 0', fontSize: 12, fontWeight: 600,
              background: activeTab === tab ? '#fff' : 'transparent',
              color: activeTab === tab ? '#000' : '#888',
              borderRadius: 6, transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
            }}
          >
            {tab === 'CPU' && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>}
            {tab === 'Memory' && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="9" width="20" height="6" rx="2"/><path d="M6 12h.01M10 12h.01M14 12h.01"/></svg>}
            {tab === 'Disk' && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>}
            {tab === 'Region' && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="2" ry="2"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/></svg>}
            {tab}
          </div>
        ))}
      </div>

      {/* SLIDER SECTION */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
        <div style={{ flex: 1, height: 6, borderRadius: 3, background: 'linear-gradient(90deg, #3b82f6 0%, #10b981 50%, #ef4444 100%)', position: 'relative' }}>
          <div style={{ position: 'absolute', left: '20%', top: '50%', transform: 'translate(-50%, -50%)', width: 14, height: 14, background: '#fff', borderRadius: '50%', boxShadow: '0 2px 4px rgba(0,0,0,0.5)' }} />
        </div>
        <div style={{ width: 60 }}>
          <input 
            type="text" 
            value={sliderValue}
            onChange={(e) => setSliderValue(e.target.value)}
            style={{ width: '100%', background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 6, color: '#fff', padding: '6px 8px', fontSize: 13, textAlign: 'center', outline: 'none' }}
          />
        </div>
      </div>

      {/* FOOTER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          background: isHealthy ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)',
          border: isHealthy ? '1px solid rgba(34,197,94,0.3)' : '1px solid rgba(239,68,68,0.3)',
          color: isHealthy ? '#4ade80' : '#f87171',
          padding: '4px 10px', borderRadius: 6, fontSize: 12, fontWeight: 600
        }}>
          {isHealthy ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          )}
          {isHealthy ? 'Success' : 'Error'}
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#f59e0b', fontWeight: 800, fontSize: 16, letterSpacing: -0.5 }}>
          <span style={{ position: 'relative', top: -2 }}>aws</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M13.25,18.42c-2.45,1.2-5.75,1.75-8.8,1.22c-1.42-.25-2.65-.68-3.48-1.22a.51.51,0,0,1,.22-.92c1.72-.25,4.35-.45,6.58-1,2.82-.7,4.8-1.75,6.3-2.92,1.35-1.05,2.02-2.38,2.02-3.88,0-1.28-.58-2.38-1.68-3.18C13.22,5.65,11.58,5,9.6,5a8.2,8.2,0,0,0-5.45,1.72A3.8,3.8,0,0,0,2.5,9.65a.5.5,0,0,1-1,0,4.8,4.8,0,0,1,2.05-3.82c1.6-1.2,3.85-1.83,6.05-1.83,2.4,0,4.38.8,5.75,2.28C16.58,7.6,17.2,9.35,17.2,11.3a5.77,5.77,0,0,1-2,4.42C14.15,16.78,12.78,17.52,11,18c-2.02.5-4.4.78-6.15.98.52.3,1.38.58,2.48.78,2.78.48,5.78,0,8.08-1.05a.5.5,0,0,1,.45.92Z"/></svg>
        </div>
      </div>

      <Handle type="source" position={Position.Right} style={{ opacity: 0 }} />
    </div>
  );
});

ServiceNodeComponent.displayName = 'ServiceNodeComponent';
