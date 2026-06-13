import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GraphCanvas } from './components/GraphCanvas';
import { TopBar } from './components/TopBar';
import { LeftRail } from './components/LeftRail';
import './App.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div style={{
        display: 'flex',
        flexDirection: 'row',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        background: '#111115', // Darker background
        fontFamily: "'Inter', -apple-system, sans-serif",
      }}>
        <LeftRail />
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
          <TopBar />
          <main style={{ flex: 1, position: 'relative', display: 'flex', overflow: 'hidden' }}>
            <GraphCanvas />
          </main>
        </div>
      </div>
    </QueryClientProvider>
  );
}

export default App;
