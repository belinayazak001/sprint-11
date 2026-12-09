import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Events() {
  const { events, loading, error, searchTerm, setSearchTerm, selectedCategory, setSelectedCategory } = useApp();

  return (
    <div>
      {/* Arama ve Filtre Kutusunun Beyaz Paneli */}
      <div style={{ 
        border: '1px solid #e0e0e0', 
        borderRadius: '8px', 
        padding: '20px', 
        backgroundColor: '#ffffff',
        display: 'flex', 
        gap: '20px', 
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
      }}>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 'bold', marginBottom: '6px' }}>Etkinlik ara</label>
          <input
            type="text"
            placeholder="Örn. atölye, kariyer"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: '100%', padding: '8px 12px', border: '1px solid #ccc', borderRadius: '6px', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ width: '250px' }}>
          <label style={{ display: 'block', fontSize: '14px', fontWeight: 'bold', marginBottom: '6px' }}>Kategori</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            style={{ width: '100%', padding: '8px 12px', border: '1px solid #ccc', borderRadius: '6px', boxSizing: 'border-box', backgroundColor: '#fff' }}
          >
            <option value="Tümü">Tümü</option>
            <option value="Seminer">Seminer</option>
            <option value="Atölye">Atölye</option>
            <option value="Söyleşi">Söyleşi</option>
            <option value="Yarışma">Yarışma</option>
          </select>
        </div>
      </div>

      {loading ? (
        <p style={{ marginTop: '20px', fontSize: '14px', color: '#556b2f', fontWeight: 'bold' }}>Yükleniyor...</p>
      ) : error ? (
        <div
          role="alert"
          style={{
            marginTop: '20px',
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
      ) : events.length === 0 ? (
        <p style={{ marginTop: '20px', fontSize: '14px', color: '#709228', fontWeight: 'bold' }}>
          {searchTerm || selectedCategory !== 'Tümü' ? 'Aramanıza uygun etkinlik bulunamadı.' : 'Henüz etkinlik yok.'}
        </p>
      ) : (
        <>
          <p style={{ margin: '20px 0 15px 0', fontSize: '14px', color: '#709228', fontWeight: 'bold' }}>
            {events.length} etkinlik listeleniyor.
          </p>

          {/* Kartlar Izgarası (Grid) */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {events.map((ev) => (
              <div key={ev._id} style={{ 
                backgroundColor: '#ffffff', 
                border: '1px solid #e0e0e0', 
                borderTop: '4px solid #709228', 
                borderRadius: '6px', 
                padding: '15px 20px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 2px 4px rgba(0,0,0,0.03)'
              }}>
                <div>
                  <h3 style={{ margin: '0 0 8px 0', fontSize: '16px', fontWeight: 'bold' }}>{ev.title}</h3>
                  <span style={{ backgroundColor: '#f2f7e8', color: '#556b2f', padding: '2px 8px', borderRadius: '4px', fontSize: '12px' }}>
                    {ev.category}
                  </span>

                  <div style={{ marginTop: '12px', fontSize: '13px', color: '#333', lineHeight: '1.6' }}>
                    <p style={{ margin: 0 }}><strong>Tarih:</strong> {ev.date}</p>
                    <p style={{ margin: 0 }}><strong>Yer:</strong> {ev.location}</p>
                    <p style={{ margin: 0 }}><strong>Kontenjan:</strong> {ev.quota}</p>
                  </div>

                  <p style={{ fontSize: '13px', color: '#555', marginTop: '10px', lineHeight: '1.4' }}>
                    {ev.description}
                  </p>
                </div>

                <div style={{ marginTop: '15px' }}>
                  <Link to={`/events/${ev._id}`} style={{ color: '#709228', fontWeight: 'bold', fontSize: '13px' }}>
                    Detayları gör
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}