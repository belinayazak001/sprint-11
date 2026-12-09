import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/client';

export default function Management() {
  const { allEvents, loading, error, deleteEvent } = useApp();
  const { user } = useAuth();
  const [actionError, setActionError] = useState('');

  const handleDelete = async (id) => {
    setActionError('');
    try {
      await deleteEvent(id);
    } catch (err) {
      setActionError(getErrorMessage(err));
    }
  };

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <Link to="/add-event" style={{
          display: 'inline-block',
          backgroundColor: '#556b2f',
          color: '#ffffff',
          padding: '8px 16px',
          borderRadius: '6px',
          textDecoration: 'none',
          fontWeight: 'bold',
          fontSize: '14px'
        }}>
          + Yeni etkinlik
        </Link>
      </div>

      {actionError && (
        <div
          role="alert"
          style={{
            marginBottom: '15px',
            padding: '12px 16px',
            backgroundColor: '#fdf2f2',
            border: '1px solid #b83227',
            borderRadius: '6px',
            color: '#c0392b',
            fontSize: '14px'
          }}
        >
          {actionError}
        </div>
      )}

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
            fontSize: '14px'
          }}
        >
          {error}
        </div>
      ) : allEvents.length === 0 ? (
        <p style={{ fontSize: '14px', color: '#666' }}>Henüz etkinlik yok.</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: '#ffffff', border: '1px solid #e0e0e0' }}>
          <thead>
            <tr style={{ backgroundColor: '#789c27', color: '#ffffff', textAlign: 'left' }}>
              <th style={{ padding: '12px 15px' }}>Etkinlik</th>
              <th style={{ padding: '12px 15px' }}>Tarih</th>
              <th style={{ padding: '12px 15px' }}>Kategori</th>
              <th style={{ padding: '12px 15px' }}>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {allEvents.map((ev) => {
              const isOwner = user && ev.owner && String(ev.owner) === String(user._id);
              return (
                <tr key={ev._id} style={{ borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '12px 15px' }}>{ev.title}</td>
                  <td style={{ padding: '12px 15px' }}>{ev.date}</td>
                  <td style={{ padding: '12px 15px' }}>{ev.category}</td>
                  <td style={{ padding: '12px 15px' }}>
                    {isOwner ? (
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <Link to={`/edit-event/${ev._id}`} style={{
                          backgroundColor: '#556b2f',
                          color: '#fff',
                          padding: '6px 14px',
                          borderRadius: '4px',
                          textDecoration: 'none',
                          fontSize: '13px',
                          fontWeight: 'bold'
                        }}>
                          Düzenle
                        </Link>
                        <button onClick={() => handleDelete(ev._id)} style={{
                          backgroundColor: '#c0392b',
                          color: '#fff',
                          border: 'none',
                          padding: '6px 14px',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '13px',
                          fontWeight: 'bold'
                        }}>
                          Sil
                        </button>
                      </div>
                    ) : (
                      <span style={{ color: '#777777', fontSize: '13px', fontStyle: 'italic' }}>
                        Başkasına ait
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}