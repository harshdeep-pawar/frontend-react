import { useState, useEffect, useRef } from 'react';

const WS_URL = 'ws://localhost:5000';
const BATCH_INTERVAL_MS = 300;
const MAX_EVENTS = 1000;

export function useEventStream() {
  const [events, setEvents] = useState([]);
  const [categoryStats, setCategoryStats] = useState({
    INFO: 0,
    ERROR: 0,
    WARNING: 0,
    DEBUG: 0,
  });
  const [isConnected, setIsConnected] = useState(false);

  const bufferRef = useRef([]);
  const statsRef = useRef({ INFO: 0, ERROR: 0, WARNING: 0, DEBUG: 0 });
  const wsRef = useRef(null);
  const intervalRef = useRef(null);
  const reconnectTimeoutRef = useRef(null);

  useEffect(() => {
    const connect = () => {
      const ws = new WebSocket(WS_URL);

      ws.onopen = () => {
        setIsConnected(true);
        bufferRef.current = [];
        statsRef.current = { INFO: 0, ERROR: 0, WARNING: 0, DEBUG: 0 };
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          bufferRef.current.push(data);
          const cat = data.category;
          statsRef.current[cat] = (statsRef.current[cat] || 0) + 1;
        } catch {
          // Ignore parse errors
        }
      };

      ws.onclose = () => {
        setIsConnected(false);
        wsRef.current = null;
        reconnectTimeoutRef.current = setTimeout(connect, 2000);
      };

      ws.onerror = () => {
        ws.close();
      };

      wsRef.current = ws;
    };

    connect();

    intervalRef.current = setInterval(() => {
      const buffer = bufferRef.current;
      if (buffer.length === 0) return;

      const batchStats = { ...statsRef.current };

      setEvents((prev) => {
        const next = [...prev, ...buffer];
        return next.slice(-MAX_EVENTS);
      });
      setCategoryStats((prev) => ({
        INFO: prev.INFO + (batchStats.INFO || 0),
        ERROR: prev.ERROR + (batchStats.ERROR || 0),
        WARNING: prev.WARNING + (batchStats.WARNING || 0),
        DEBUG: prev.DEBUG + (batchStats.DEBUG || 0),
      }));

      bufferRef.current = [];
      statsRef.current = { INFO: 0, ERROR: 0, WARNING: 0, DEBUG: 0 };
    }, BATCH_INTERVAL_MS);

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
        reconnectTimeoutRef.current = null;
      }
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, []);

  return { events, categoryStats, isConnected };
}
