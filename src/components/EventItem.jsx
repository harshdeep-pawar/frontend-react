import { memo } from 'react';

const categoryStyles = {
  INFO: { bg: '#23863622', color: '#3fb950', border: '#238636' },
  ERROR: { bg: '#da363322', color: '#f85149', border: '#da3633' },
  WARNING: { bg: '#9e6a0322', color: '#d29922', border: '#9e6a03' },
  DEBUG: { bg: '#58a6ff22', color: '#58a6ff', border: '#58a6ff' },
};

function EventItemComponent({ event }) {
  const style = categoryStyles[event.category] || categoryStyles.INFO;

  return (
    <div
      className="event-item"
      style={{
        display: 'flex',
        gap: '12px',
        padding: '8px 12px',
        margin: '2px 0',
        borderRadius: '6px',
        backgroundColor: style.bg,
        borderLeft: `3px solid ${style.border}`,
        fontSize: '13px',
        alignItems: 'center',
      }}
    >
      <span
        style={{
          color: style.color,
          fontWeight: 600,
          flexShrink: 0,
          minWidth: '70px',
        }}
      >
        {event.category}
      </span>
      <span style={{ opacity: 0.9, flex: 1 }}>{event.message}</span>
      <span style={{ color: '#8b949e', fontSize: '11px', flexShrink: 0 }}>
        {new Date(event.timestamp).toLocaleTimeString()}
      </span>
    </div>
  );
}

export const EventItem = memo(EventItemComponent);
