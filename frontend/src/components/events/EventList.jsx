import React from 'react';
import EventCard from './EventCard';

export default function EventList({ events }) {
  if (!events || events.length === 0) {
    return <p style={{ color: '#666' }}>Henüz etkinlik yok.</p>;
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '20px',
      marginTop: '15px'
    }}>
      {events.map((event) => (
        <EventCard key={event._id} event={event} />
      ))}
    </div>
  );
}