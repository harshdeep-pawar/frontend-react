import { useEventStream } from './hooks/useEventStream.js';
import { EventList } from './components/EventList.jsx';
import { EventChart } from './components/EventChart.jsx';

function App() {
  const { events, categoryStats, isConnected } = useEventStream();

  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '24px',
        maxWidth: 1200,
        margin: '0 auto',
      }}
    >
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '24px',
          flexWrap: 'wrap',
          gap: '16px',
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: '24px',
            fontWeight: 600,
            color: '#58a6ff',
          }}
        >
          Real-Time Event Stream
        </h1>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: isConnected ? '#3fb950' : '#f85149',
              boxShadow: isConnected
                ? '0 0 8px rgba(63, 185, 80, 0.5)'
                : '0 0 8px rgba(248, 81, 73, 0.5)',
            }}
          />
          <span style={{ color: '#8b949e', fontSize: '14px' }}>
            {isConnected ? 'Connected' : 'Disconnected'}
          </span>
        </div>
      </header>

      <section style={{ marginBottom: '24px' }}>
        <h2
          style={{
            margin: '0 0 12px 0',
            fontSize: '16px',
            fontWeight: 600,
            color: '#c9d1d9',
          }}
        >
          Category Distribution
        </h2>
        <EventChart categoryStats={categoryStats} />
      </section>

      <section>
        <h2
          style={{
            margin: '0 0 12px 0',
            fontSize: '16px',
            fontWeight: 600,
            color: '#c9d1d9',
          }}
        >
          Events ({events.length})
        </h2>
        <EventList events={events} />
      </section>
    </div>
  );
}

export default App;
