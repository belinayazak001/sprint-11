import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <h1>404 - Sayfa Bulunamadı</h1>
      <p style={{ color: '#94a3b8', margin: '15px 0' }}>Aradığınız sayfa mevcut değil veya taşınmış olabilir.</p>
      <Link to="/" style={{ padding: '10px 20px', background: '#2563eb', color: '#fff', textDecoration: 'none', borderRadius: '4px' }}>
        Ana Sayfaya Dön
      </Link>
    </div>
  );
}