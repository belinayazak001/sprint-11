import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation, useMatch, useNavigate, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { AuthProvider, useAuth } from './context/AuthContext';

import Home from './pages/Home';
import Events from './pages/EventsPage';
import EventDetail from './components/events/EventDetailPage';
import Management from './pages/AdminPage';
import AddEvent from './pages/AddEventPage';
import EditEvent from './pages/EditEventPage';
import Login from './pages/LoginPage';
import Register from './pages/RegisterPage';
import ForgotPassword from './pages/ForgotPasswordPage';
import Profile from './pages/Profile';
import NotFound from './pages/NotFoundPage';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <p style={{ padding: '20px', color: '#556b2f', fontWeight: 'bold' }}>Yükleniyor...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const getNavStyle = (path) => {
    const isActive = location.pathname === path || (path === '/events' && location.pathname.startsWith('/events/'));
    return {
      padding: '6px 16px',
      borderRadius: '4px',
      textDecoration: 'none',
      fontSize: '15px',
      color: isActive ? '#4a5d23' : '#ffffff',
      backgroundColor: isActive ? '#ffffff' : 'transparent',
      fontWeight: isActive ? 'bold' : 'normal',
      display: 'inline-block',
    };
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px', flexWrap: 'wrap', gap: '10px' }}>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <Link to="/" style={getNavStyle('/')}>Ana Sayfa</Link>
        <Link to="/events" style={getNavStyle('/events')}>Etkinlikler</Link>
        {user ? (
          <Link to="/management" style={getNavStyle('/management')}>Yönetim</Link>
        ) : (
          <>
            <Link to="/login" style={getNavStyle('/login')}>Giriş</Link>
            <Link to="/register" style={getNavStyle('/register')}>Kayıt</Link>
          </>
        )}
      </div>

      {user && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#ffffff' }}>{user.name}</span>
          <button
            type="button"
            onClick={handleLogout}
            style={{
              padding: '5px 14px',
              borderRadius: '4px',
              border: '1px solid #ffffff',
              backgroundColor: 'transparent',
              color: '#ffffff',
              fontSize: '14px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Çıkış
          </button>
        </div>
      )}
    </nav>
  );
}

function HeaderTitle() {
  const location = useLocation();
  const matchDetail = useMatch('/events/:id');
  const matchEdit = useMatch('/edit-event/:id');
  const { allEvents } = useApp();

  let title = "Kampüs Etkinlikleri";
  let subtitle = "Fakültedeki seminer, atölye ve söyleşileri tek yerden takip edin.";

  if (matchDetail) {
    const event = allEvents.find((e) => e._id === matchDetail.params.id);
    if (event) {
      title = event.title;
      subtitle = `${event.category} · ${event.location}`;
    }
  } else if (matchEdit) {
    const event = allEvents.find((e) => e._id === matchEdit.params.id);
    if (event) {
      title = event.title;
      subtitle = `${event.category} · ${event.location}`;
    }
  } else if (location.pathname === '/events') {
    title = "Tüm Etkinlikler";
    subtitle = "Kampüste düzenlenen tüm etkinlikler.";
  } else if (location.pathname === '/management' || location.pathname === '/add-event') {
    title = "Etkinlik Yönetimi";
    subtitle = "";
  } else if (location.pathname === '/login') {
    title = "Giriş Yap";
    subtitle = "";
  } else if (location.pathname === '/register') {
    title = "Kayıt Ol";
    subtitle = "";
  } else if (location.pathname === '/forgot-password') {
    title = "Şifremi Unuttum";
    subtitle = "";
  }

  useEffect(() => {
    if (location.pathname === '/') {
      document.title = "Kampüs Etkinlikleri";
    } else {
      document.title = `${title} — Kampüs Etkinlikleri`;
    }
  }, [location, title]);

  return (
    <div style={{ textAlign: 'left' }}>
      <h1 style={{ margin: 0, fontSize: '32px', fontWeight: 'bold' }}>{title}</h1>
      {subtitle && <p style={{ margin: '6px 0 0 0', fontSize: '14px', color: '#e8f5e9' }}>{subtitle}</p>}
    </div>
  );
}

function Layout({ children }) {
  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: '#f7f9f5', 
      fontFamily: 'Georgia, serif', 
      color: '#222222',
      display: 'flex',
      flexDirection: 'column',
      width: '100%'
    }}>
      <header style={{ backgroundColor: '#789c27', color: '#ffffff', padding: '25px 40px 15px 40px', width: '100%', boxSizing: 'border-box' }}>
        <HeaderTitle />
        <Navigation />
      </header>

      <main style={{ flex: 1, maxWidth: '1000px', margin: '30px auto', padding: '0 20px', width: '100%', boxSizing: 'border-box' }}>
        {children}
      </main>

      <footer style={{ textAlign: 'center', padding: '25px', fontSize: '13px', color: '#555555', borderTop: '1px solid #e0e0e0', width: '100%', boxSizing: 'border-box' }}>
        Belinay Azak · 2416501028 · 2026
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/events" element={<Events />} />
              <Route path="/events/:id" element={<EventDetail />} />
              <Route
                path="/management"
                element={
                  <ProtectedRoute>
                    <Management />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/add-event"
                element={
                  <ProtectedRoute>
                    <AddEvent />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/edit-event/:id"
                element={
                  <ProtectedRoute>
                    <EditEvent />
                  </ProtectedRoute>
                }
              />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </AppProvider>
    </AuthProvider>
  );
}