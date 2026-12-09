import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setEmailError('Geçerli bir e-posta girin.');
      return;
    }
    setEmailError('');
    setSent(true);
  };

  return (
    <div style={{ maxWidth: '550px', margin: '20px auto 40px auto' }}>
      {sent && (
        <div
          style={{
            marginBottom: '20px',
            padding: '12px 16px',
            backgroundColor: '#eef5e6',
            border: '1px solid #789c27',
            borderRadius: '6px',
            color: '#4a5d23',
            fontSize: '14px'
          }}
        >
          Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <label htmlFor="reset-email" style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px', fontSize: '15px' }}>
            E-posta
          </label>
          <input
            id="reset-email"
            type="text"
            placeholder="E-posta adresiniz"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) setEmailError('');
            }}
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: '6px',
              border: emailError ? '1.5px solid #b83227' : '1px solid #ccc',
              backgroundColor: emailError ? '#fdf2f2' : '#ffffff',
              color: '#222222',
              boxSizing: 'border-box',
              fontSize: '14px',
              outline: 'none',
              fontFamily: 'Georgia, serif'
            }}
          />
          {emailError && (
            <span style={{ color: '#c0392b', fontSize: '14px', marginTop: '6px', display: 'block' }}>
              {emailError}
            </span>
          )}
        </div>

        <div>
          <button
            type="submit"
            style={{
              backgroundColor: '#556b2f',
              color: '#ffffff',
              border: 'none',
              padding: '12px 28px',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '15px'
            }}
          >
            Sıfırlama Bağlantısı Gönder
          </button>
        </div>

        <div style={{ marginTop: '5px', fontSize: '14px' }}>
          <Link to="/login" style={{ color: '#556b2f', textDecoration: 'underline' }}>
            Giriş ekranına dön
          </Link>
        </div>
      </form>
    </div>
  );
}