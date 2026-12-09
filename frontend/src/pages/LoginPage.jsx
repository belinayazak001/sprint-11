import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/client';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    let hasError = false;

    if (!email.trim() || !email.includes('@')) {
      setEmailError('Geçerli bir e-posta girin.');
      hasError = true;
    } else {
      setEmailError('');
    }

    if (!password || password.length < 6) {
      setPasswordError('Şifre en az 6 karakter olmalı.');
      hasError = true;
    } else {
      setPasswordError('');
    }

    if (hasError) return;

    setSubmitting(true);
    try {
      await login({ email: email.trim(), password });
      navigate('/management');
    } catch (err) {
      if (err.response && err.response.status === 401) {
        setApiError('E-posta ya da şifre hatalı.');
      } else {
        setApiError(getErrorMessage(err));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const getInputStyle = (hasErr) => ({
    width: '100%',
    padding: '12px',
    borderRadius: '6px',
    border: hasErr ? '1.5px solid #b83227' : '1px solid #ccc',
    backgroundColor: hasErr ? '#fdf2f2' : '#ffffff',
    color: '#222222',
    boxSizing: 'border-box',
    fontSize: '14px',
    outline: 'none',
    fontFamily: 'Georgia, serif'
  });

  return (
    <div style={{ maxWidth: '550px', margin: '20px auto 40px auto' }}>
      {apiError && (
        <div
          role="alert"
          style={{
            marginBottom: '20px',
            padding: '12px 16px',
            backgroundColor: '#fdf2f2',
            border: '1px solid #b83227',
            borderRadius: '6px',
            color: '#c0392b',
            fontSize: '14px'
          }}
        >
          {apiError}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <label htmlFor="email" style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px', fontSize: '15px' }}>
            E-posta
          </label>
          <input
            id="email"
            type="text"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) setEmailError('');
            }}
            style={getInputStyle(!!emailError)}
          />
          {emailError && (
            <span style={{ color: '#c0392b', fontSize: '14px', marginTop: '6px', display: 'block' }}>
              {emailError}
            </span>
          )}
        </div>

        <div>
          <label htmlFor="password" style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px', fontSize: '15px' }}>
            Şifre
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (passwordError) setPasswordError('');
            }}
            style={getInputStyle(!!passwordError)}
          />
          {passwordError && (
            <span style={{ color: '#c0392b', fontSize: '14px', marginTop: '6px', display: 'block' }}>
              {passwordError}
            </span>
          )}
        </div>

        <div>
          <button
            type="submit"
            disabled={submitting}
            style={{
              backgroundColor: submitting ? '#8fa368' : '#556b2f',
              color: '#ffffff',
              border: 'none',
              padding: '12px 28px',
              borderRadius: '6px',
              cursor: submitting ? 'not-allowed' : 'pointer',
              fontWeight: 'bold',
              fontSize: '15px'
            }}
          >
            {submitting ? 'Giriş yapılıyor...' : 'Giriş yap'}
          </button>
        </div>

        <div style={{ display: 'flex', gap: '20px', marginTop: '5px', fontSize: '14px' }}>
          <Link to="/forgot-password" style={{ color: '#556b2f', textDecoration: 'underline' }}>
            Şifremi unuttum
          </Link>
          <Link to="/register" style={{ color: '#556b2f', textDecoration: 'underline' }}>
            Hesabın yok mu? Kayıt ol
          </Link>
        </div>
      </form>
    </div>
  );
}