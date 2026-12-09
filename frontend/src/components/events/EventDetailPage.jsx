import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getEventById } from '../../api/event-service';
import { getErrorMessage } from '../../api/client';
import { useAuth } from '../../context/AuthContext';

export default function EventDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;
    const fetchEvent = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getEventById(id);
        if (isMounted) {
          setEvent(data.event || data);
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

    fetchEvent();
    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return <p style={{ padding: '20px', color: '#556b2f', fontWeight: 'bold' }}>Yükleniyor...</p>;
  }

  if (error) {
    return (
      <div
        role="alert"
        style={{
          margin: '20px 0',
          padding: '15px 20px',
          backgroundColor: '#fdf2f2',
          border: '1px solid #e0a8a8',
          borderRadius: '6px',
          color: '#a94442',
          fontSize: '15px'
        }}
      >
        {error}
      </div>
    );
  }

  if (!event) {
    return <div style={{ padding: '20px' }}>Kayıt bulunamadı.</div>;
  }

  // Sadece Kariyer Günleri 2026 için afiş alanını aktif yapıyoruz
  const hasPoster = event.title && event.title.includes('Kariyer Günleri');
  const isOwner = user && event.owner && String(event.owner) === String(user._id);

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      {hasPoster ? (
        /* Kariyer Günleri 2026: 2 Sütunlu Afişli Düzen */
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '30px', alignItems: 'start', marginBottom: '30px' }}>
          <div>
            <img 
              src={event.image || '/placeholder-poster.png'} 
              alt={`${event.title} afişi`}
              style={{ width: '100%', maxHeight: '350px', objectFit: 'cover', borderRadius: '4px', display: 'block' }}
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <div style={{ 
              color: '#777777', 
              fontStyle: 'italic', 
              fontSize: '14px', 
              marginTop: '8px' 
            }}>
              {event.title} afişi
            </div>
          </div>

          <div style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            padding: '25px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.03)'
          }}>
            <h2 style={{ margin: '0 0 20px 0', fontSize: '22px', fontWeight: 'bold' }}>Etkinlik Künyesi</h2>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '15px' }}>
              <tbody>
                <tr>
                  <td style={{ padding: '8px 0', fontWeight: 'bold', width: '110px' }}>Tarih</td>
                  <td style={{ padding: '8px 0' }}>{event.date}</td>
                </tr>
                <tr>
                  <td style={{ padding: '8px 0', fontWeight: 'bold' }}>Yer</td>
                  <td style={{ padding: '8px 0' }}>{event.location}</td>
                </tr>
                <tr>
                  <td style={{ padding: '8px 0', fontWeight: 'bold' }}>Kategori</td>
                  <td style={{ padding: '8px 0' }}>{event.category}</td>
                </tr>
                <tr>
                  <td style={{ padding: '8px 0', fontWeight: 'bold' }}>Kontenjan</td>
                  <td style={{ padding: '8px 0' }}>{event.quota}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Diğer Tüm Etkinlikler: Sade Künye Düzeni */
        <div style={{
          backgroundColor: '#ffffff',
          border: '1px solid #e0e0e0',
          borderRadius: '8px',
          padding: '25px 30px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.03)',
          marginBottom: '30px',
          maxWidth: '650px'
        }}>
          <h2 style={{ margin: '0 0 20px 0', fontSize: '22px', fontWeight: 'bold' }}>Etkinlik Künyesi</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '15px' }}>
            <tbody>
              <tr>
                <td style={{ padding: '8px 0', fontWeight: 'bold', width: '120px' }}>Tarih</td>
                <td style={{ padding: '8px 0' }}>{event.date}</td>
              </tr>
              <tr>
                <td style={{ padding: '8px 0', fontWeight: 'bold' }}>Yer</td>
                <td style={{ padding: '8px 0' }}>{event.location}</td>
              </tr>
              <tr>
                <td style={{ padding: '8px 0', fontWeight: 'bold' }}>Kategori</td>
                <td style={{ padding: '8px 0' }}>{event.category}</td>
              </tr>
              <tr>
                <td style={{ padding: '8px 0', fontWeight: 'bold' }}>Kontenjan</td>
                <td style={{ padding: '8px 0' }}>{event.quota}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* Ortak Açıklama Bölümü */}
      <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '15px' }}>Açıklama</h3>
      <p style={{ fontSize: '15px', color: '#333333', lineHeight: '1.6', marginBottom: '35px' }}>
        {event.description}
      </p>

      {/* Alt Butonlar */}
      <div style={{ display: 'flex', gap: '15px' }}>
        <Link to="/events" style={{
          backgroundColor: '#556b2f',
          color: '#ffffff',
          padding: '10px 22px',
          borderRadius: '6px',
          textDecoration: 'none',
          fontWeight: 'bold',
          fontSize: '14px',
          display: 'inline-block'
        }}>
          ← Listeye dön
        </Link>

        {isOwner && (
          <Link to={`/edit-event/${event._id}`} style={{
            backgroundColor: '#556b2f',
            color: '#ffffff',
            padding: '10px 22px',
            borderRadius: '6px',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '14px',
            display: 'inline-block'
          }}>
            Bu etkinliği güncelle
          </Link>
        )}
      </div>
    </div>
  );
}