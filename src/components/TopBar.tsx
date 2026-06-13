import { memo, useState, useRef, useEffect } from 'react';
import { useAppGraph } from '../hooks/useApi';
import { useGraphStore } from '../store/graphStore';
import { mockApps } from '../mocks/data';

export const TopBar = memo(() => {
  const { selectedAppId, setSelectedAppId } = useGraphStore();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedApp = mockApps.find(a => a.id === selectedAppId);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header style={{
      height: 56,
      background: '#0a0a0c', // Darker background
      borderBottom: '1px solid rgba(255,255,255,0.05)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      gap: 20,
      zIndex: 50,
      flexShrink: 0,
      justifyContent: 'space-between'
    }}>
      {/* LEFT: App Selector */}
      <div style={{ position: 'relative' }} ref={dropdownRef}>
        <div 
          onClick={() => setDropdownOpen(!dropdownOpen)}
          style={{
            display: 'flex', alignItems: 'center', gap: 12,
            background: dropdownOpen ? '#151518' : 'transparent',
            padding: '6px 12px', borderRadius: 8, cursor: 'pointer',
            border: dropdownOpen ? '1px solid rgba(255,255,255,0.1)' : '1px solid transparent',
            transition: 'all 0.2s'
          }}
        >
          <div style={{
            width: 24, height: 24, borderRadius: 6,
            background: '#6366f1', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff'
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21h6m-3-18c-3.866 0-7 3.134-7 7 0 1.83.705 3.496 1.855 4.743L11 16v3h2v-3l1.145-1.257C15.295 13.496 16 11.83 16 10c0-3.866-3.134-7-7-7z" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span style={{ color: '#fff', fontSize: 13, fontWeight: 500 }}>
            {selectedApp?.name || 'Select Application'}
          </span>
          <span style={{ color: '#666', fontSize: 10, marginLeft: 8 }}>▲</span>
          <span style={{ color: '#666', fontSize: 14, marginLeft: 4 }}>•••</span>
        </div>

        {/* DROPDOWN MENU */}
        {dropdownOpen && (
          <div style={{
            position: 'absolute', top: '100%', left: 0, marginTop: 8,
            width: 260, background: '#0a0a0c', border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.8)', zIndex: 100,
            padding: 12
          }}>
            <div style={{ color: '#fff', fontSize: 14, fontWeight: 600, marginBottom: 12, paddingLeft: 4 }}>
              Application
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <div style={{
                flex: 1, background: '#1c1c20', borderRadius: 6, display: 'flex', alignItems: 'center', padding: '0 10px'
              }}>
                <span style={{ color: '#666', fontSize: 12 }}>🔍</span>
                <input 
                  placeholder="Search..." 
                  style={{ background: 'transparent', border: 'none', color: '#fff', padding: '8px 6px', fontSize: 13, width: '100%', outline: 'none' }}
                />
              </div>
              <button style={{ width: 32, height: 32, background: '#3b82f6', border: 'none', borderRadius: 6, color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                +
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {mockApps.map((app, index) => {
                const colors = ['#6366f1', '#a855f7', '#ef4444', '#ec4899', '#8b5cf6'];
                return (
                  <div 
                    key={app.id}
                    onClick={() => { setSelectedAppId(app.id); setDropdownOpen(false); }}
                    style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '8px', borderRadius: 6, cursor: 'pointer',
                      background: selectedAppId === app.id ? 'rgba(255,255,255,0.05)' : 'transparent',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.08)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = selectedAppId === app.id ? 'rgba(255,255,255,0.05)' : 'transparent')}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 20, height: 20, borderRadius: 4, background: colors[index % colors.length], display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </div>
                      <span style={{ color: '#ddd', fontSize: 13 }}>{app.name}</span>
                    </div>
                    <span style={{ color: '#555', fontSize: 12 }}>›</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* RIGHT: Utilities */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', background: '#1c1c20', borderRadius: 8, padding: 4 }}>
          <button style={{ background: 'transparent', border: 'none', color: '#888', padding: '6px 10px', cursor: 'pointer' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
          </button>
          <button style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 6, border: 'none', color: '#fff', padding: '6px 10px', cursor: 'pointer' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          </button>
          <button style={{ background: 'transparent', border: 'none', color: '#888', padding: '6px 10px', cursor: 'pointer' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
          </button>
        </div>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#6366f1', overflow: 'hidden' }}>
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="avatar" style={{ width: '100%', height: '100%' }} />
        </div>
      </div>
    </header>
  );
});

TopBar.displayName = 'TopBar';
