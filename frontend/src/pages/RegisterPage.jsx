import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../api/auth-service';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/client';

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [confirmError, setConfirmError] = useState('');
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    let hasError = false;

    if (!name.trim()) {
      setNameError('Ad Soyad alanını doldurun.');
      hasError = true;
    } else {
      setNameError('');
    }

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

    if (password !== confirmPassword) {
      setConfirmError('Şifreler eşleşmiyor.');
      hasError = true;
    } else {
      setConfirmError('');
    }

    if (hasError) return;

    setSubmitting(true);
    try {
      await registerUser({
        name: name.trim(),
        email: email.trim(),
        password,
      });
      await login({ email: email.trim(), password });
      navigate('/management');
    } catch (err) {
      if (err.response && err.response.status === 409) {
        setApiError('Bu e-posta zaten kayıtlı.');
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
          <label htmlFor="name" style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px', fontSize: '15px' }}>
            Ad Soyad
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (nameError) setNameError('');
            }}
            style={getInputStyle(!!nameError)}
          />
          {nameError && (
            <span style={{ color: '#c0392b', fontSize: '14px', marginTop: '6px', display: 'block' }}>
              {nameError}
            </span>
          )}
        </div>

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
          <label htmlFor="confirmPassword" style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px', fontSize: '15px' }}>
            Şifre (tekrar)
          </label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (confirmError) setConfirmError('');
            }}
            style={getInputStyle(!!confirmError)}
          />
          {confirmError && (
            <span style={{ color: '#c0392b', fontSize: '14px', marginTop: '6px', display: 'block' }}>
              {confirmError}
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
            {submitting ? 'Kayıt yapılıyor...' : 'Kayıt ol'}
          </button>
        </div>

        <div style={{ marginTop: '5px', fontSize: '14px' }}>
          <Link to="/login" style={{ color: '#556b2f', textDecoration: 'underline' }}>
            Zaten hesabın var mı? Giriş yap
          </Link>
        </div>
      </form>
    </div>
  );
}