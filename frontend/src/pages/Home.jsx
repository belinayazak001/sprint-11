
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getUpcomingEvents } from '../api/event-service';
import { getErrorMessage } from '../api/client';

export default function Home() {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;
    const fetchUpcoming = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getUpcomingEvents();
        if (isMounted) {
          setUpcomingEvents(Array.isArray(data) ? data : data.events || []);
        }
      } catch (err) {
        if (isMounted) {
          setError(getErrorMessage(err));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchUpcoming();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div>
      <h2 style={{ fontSize: '22px', fontWeight: 'bold', marginBottom: '15px' }}>Yaklaşan Etkinlikler</h2>

      {loading ? (
        <p style={{ fontSize: '14px', color: '#556b2f', fontWeight: 'bold' }}>Yükleniyor...</p>
      ) : error ? (
        <div
          role="alert"
          style={{
            padding: '12px 16px',
            backgroundColor: '#fdf2f2',
            border: '1px solid #e0a8a8',
            borderRadius: '6px',
            color: '#a94442',
            fontSize: '14px',
            marginBottom: '15px'
          }}
        >
          {error}
        </div>
      ) : upcomingEvents.length === 0 ? (
        <p style={{ fontSize: '14px', color: '#666' }}>Henüz etkinlik yok.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
          {upcomingEvents.map((ev) => (
            <div key={ev._id} style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e0e0e0',
              borderTop: '4px solid #789c27',
              borderRadius: '6px',
              padding: '20px',
              boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
            }}>
              <h3 style={{ margin: '0 0 10px 0', fontSize: '18px', fontWeight: 'bold' }}>{ev.title}</h3>
              <span style={{ backgroundColor: '#f2f7e8', color: '#556b2f', padding: '3px 10px', borderRadius: '12px', fontSize: '13px' }}>
                {ev.category}
              </span>

              <div style={{ marginTop: '15px', fontSize: '14px', color: '#333', lineHeight: '1.6' }}>
                <p style={{ margin: 0 }}><strong>Tarih:</strong> {ev.date}</p>
                <p style={{ margin: 0 }}><strong>Yer:</strong> {ev.location}</p>
                <p style={{ margin: 0 }}><strong>Kontenjan:</strong> {ev.quota}</p>
              </div>

              <p style={{ fontSize: '14px', color: '#555', marginTop: '12px', lineHeight: '1.4' }}>
                {ev.description}
              </p>

              <div style={{ marginTop: '20px' }}>
                <Link to={`/events/${ev._id}`} style={{ color: '#556b2f', fontWeight: 'bold', textDecoration: 'underline', fontSize: '14px' }}>
                  Detayları gör
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: '25px' }}>
        <Link to="/events" style={{
          display: 'inline-block',
          backgroundColor: '#556b2f',
          color: '#ffffff',
          padding: '10px 20px',
          borderRadius: '6px',
          textDecoration: 'none',
          fontWeight: 'bold',
          fontSize: '14px'
        }}>
          Tüm etkinlikleri gör
        </Link>
      </div>
    </div>
  );
}