import { memo, useState, useEffect, useRef } from 'react';
import { FixedSizeList } from 'react-window';
import { EventItem } from './EventItem.jsx';

const ROW_HEIGHT = 44;
const LIST_HEIGHT = 400;

function ListRow({ index, style, data }) {
  const event = data.events[index];
  return (
    <div style={style}>
      <EventItem event={event} />
    </div>
  );
}

const MemoizedListRow = memo(ListRow);

function EventListComponent({ events }) {
  const containerRef = useRef(null);
  const [width, setWidth] = useState(800);

  useEffect(() => {
    if (!containerRef.current) return;
    const el = containerRef.current;
    const observer = new ResizeObserver((entries) => {
      const [{ contentRect }] = entries;
      setWidth(Math.max(100, contentRect.width));
    });
    observer.observe(el);
    setWidth(Math.max(100, el.getBoundingClientRect().width));
    return () => observer.disconnect();
  }, []);

  if (events.length === 0) {
    return (
      <div ref={containerRef} style={{ width: '100%' }}>
        <div
          style={{
            height: LIST_HEIGHT,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#8b949e',
            backgroundColor: '#161b22',
            borderRadius: '8px',
            border: '1px solid #30363d',
          }}
        >
          Waiting for events...
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} style={{ width: '100%' }}>
      <div
        style={{
          backgroundColor: '#161b22',
          borderRadius: '8px',
          overflow: 'hidden',
          border: '1px solid #30363d',
        }}
      >
          <FixedSizeList
          height={LIST_HEIGHT}
          itemCount={events.length}
          itemSize={ROW_HEIGHT}
          width={width}
          itemData={{ events }}
          overscanCount={10}
        >
          {MemoizedListRow}
        </FixedSizeList>
      </div>
    </div>
  );
}

export const EventList = memo(EventListComponent);
