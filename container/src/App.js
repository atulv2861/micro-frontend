import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import MicroFrontend from './MicroFrontend';
import ContainerRoute from './ContainerRoute';
import Login from './Login';
import ProtectedRoute from './ProtectedRoute';
import AppSelector from './AppSelector';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={
          <ProtectedRoute>
            <Navigate to="/app-a/" replace />
          </ProtectedRoute>
        } />
        <Route path="/home" element={
          <ProtectedRoute>
            <div className="container">
              <Header />
              <Home />
            </div>
          </ProtectedRoute>
        } />
        <Route path="/app-a/*" element={
          <ProtectedRoute>
            <div className="container">
              <Header />
              <ContainerRoute name="app-a" host="http://localhost:3000" />
            </div>
          </ProtectedRoute>
        } />
        <Route path="/app-b/*" element={
          <ProtectedRoute>
            <div className="container">
              <Header />
              <ContainerRoute name="app-b" host="http://localhost:4000" />
            </div>
          </ProtectedRoute>
        } />
        <Route path="/app-c/*" element={
          <ProtectedRoute>
            <div className="container">
              <Header />
              <ContainerRoute name="app-c" host="http://localhost:5000" />
            </div>
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
};

const Header = () => {
  const location = useLocation();
  const username = localStorage.getItem('username') || 'User';
  
  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('username');
    window.location.href = '/login';
  };
  
  return (
    <header className="header">
      <nav className="nav">
        <div className="logo">🚀 Micro-Frontend Demo</div>
        <ul className="nav-links">
          <li style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: '#666', fontSize: '0.9rem' }}>Welcome, {username}</span>
            <button 
              onClick={handleLogout}
              style={{
                padding: '0.5rem 1rem',
                background: '#f5576c',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: '500'
              }}
            >
              Logout
            </button>
            <AppSelector />
          </li>
        </ul>
      </nav>
    </header>
  );
};

const Home = () => {
  return (
    <div className="content">
      <div style={{ 
        background: 'white', 
        padding: '3rem', 
        borderRadius: '12px', 
        maxWidth: '800px', 
        margin: '2rem auto',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ color: '#667eea', marginBottom: '1rem' }}>
          Micro-Frontend Architecture Demo
        </h1>
        <p style={{ marginBottom: '1.5rem', lineHeight: '1.6', color: '#555' }}>
          This is a demonstration of micro-frontend architecture based on Dream11's implementation.
          The container application loads child applications dynamically at runtime.
        </p>
        
        <div style={{ marginTop: '2rem' }}>
          <h2 style={{ color: '#333', marginBottom: '1rem' }}>Architecture Overview</h2>
          <ul style={{ lineHeight: '2', color: '#555' }}>
            <li><strong>Container App</strong> (Port 2000) - Routes and loads child applications</li>
            <li><strong>App A</strong> (Port 3000) - First micro-frontend application</li>
            <li><strong>App B</strong> (Port 4000) - Second micro-frontend application</li>
          </ul>
        </div>

        <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#f8f9fa', borderRadius: '8px' }}>
          <h3 style={{ color: '#333', marginBottom: '0.5rem' }}>Key Features:</h3>
          <ul style={{ lineHeight: '1.8', color: '#555' }}>
            <li>✅ Runtime loading of child applications</li>
            <li>✅ Independent deployment of each app</li>
            <li>✅ Route-based application switching</li>
            <li>✅ Asset manifest for dynamic script loading</li>
            <li>✅ Proxy server for forwarding requests</li>
          </ul>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <p style={{ color: '#666', fontStyle: 'italic' }}>
            Click on "App A" or "App B" in the navigation to see the micro-frontends in action!
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
