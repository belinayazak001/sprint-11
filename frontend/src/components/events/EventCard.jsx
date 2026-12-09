import React from 'react';
import { Link } from 'react-router-dom';

export default function EventCard({ event }) {
  return (
    <div style={{
      border: '1px solid #789c27',
      borderRadius: '8px',
      padding: '16px',
      backgroundColor: '#ffffff',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    }}>
      <h3 style={{ margin: 0, fontSize: '18px', color: '#222' }}>{event.title}</h3>
      <span style={{
        display: 'inline-block',
        alignSelf: 'flex-start',
        backgroundColor: '#eaf2d7',
        color: '#4a5d23',
        padding: '2px 8px',
        borderRadius: '12px',
        fontSize: '12px',
        fontWeight: 'bold'
      }}>
        {event.category}
      </span>
      <p style={{ margin: '4px 0', fontSize: '14px', color: '#555' }}>
        <strong>Tarih:</strong> {event.date}
      </p>
      <p style={{ margin: '4px 0', fontSize: '14px', color: '#555' }}>
        <strong>Yer:</strong> {event.location}
      </p>
      <p style={{ margin: '4px 0', fontSize: '14px', color: '#555' }}>
        <strong>Kontenjan:</strong> {event.quota}
      </p>
      <p style={{ fontSize: '14px', color: '#444', margin: '8px 0' }}>
        {event.description}
      </p>
      <Link
        to={`/events/${event._id}`}
        style={{
          color: '#556b2f',
          fontWeight: 'bold',
          textDecoration: 'underline',
          fontSize: '14px',
          marginTop: 'auto'
        }}
      >
        Detayları gör
      </Link>
    </div>
  );
}