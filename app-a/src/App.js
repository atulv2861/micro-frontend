import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import ContainerRoute from './ContainerRoute.jsx';

const App = ({ history }) => {
  return (
    <Router location={history?.location} navigator={history}>
      <div className="app-a">
        <AppAHeader />
        <div style={{ flex: 1, width: '100%' }}>
          <Routes>
            <Route path="/app-a" element={<Navigate to="/app-a/module1/" replace />} />
            <Route path="/app-a/" element={<Navigate to="/app-a/module1/" replace />} />
            <Route path="/app-a/dashboard" element={<Dashboard />} />
            <Route path="/app-a/module1/*" element={<ContainerRoute name="app-a1" host="http://localhost:3001" />} />
            <Route path="/app-a/module2/*" element={<ContainerRoute name="app-a2" host="http://localhost:3002" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

const AppAHeader = () => {
  const location = useLocation();
  
  return (
    <div className="app-a-header">
      <h1>🛍️ App A - E-Commerce Module</h1>
      <p>This is a micro-frontend application running independently</p>
      <nav style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
        <Link 
          to="/app-a/dashboard" 
          style={{ 
            color: 'white', 
            textDecoration: 'none', 
            padding: '0.5rem 1rem', 
            background: location.pathname === '/app-a/dashboard' || location.pathname.startsWith('/app-a/dashboard') ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
            borderRadius: '4px'
          }}
        >
          Dashboard
        </Link>
        <Link 
          to="/app-a/module1/" 
          style={{ 
            color: 'white', 
            textDecoration: 'none', 
            padding: '0.5rem 1rem', 
            background: location.pathname.startsWith('/app-a/module1') ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
            borderRadius: '4px'
          }}
        >
          Module 1
        </Link>
        <Link 
          to="/app-a/module2/" 
          style={{ 
            color: 'white', 
            textDecoration: 'none', 
            padding: '0.5rem 1rem', 
            background: location.pathname.startsWith('/app-a/module2') ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
            borderRadius: '4px'
          }}
        >
          Module 2
        </Link>
      </nav>
    </div>
  );
};

const Dashboard = () => {
  return (
    <div className="app-a-content">
      <h2>Dashboard</h2>
      <p>Welcome to App A - E-Commerce Module Dashboard</p>
      
      <div className="stats">
        <div className="stat-item">
          <div className="number">1,234</div>
          <div className="label">Total Orders</div>
        </div>
        <div className="stat-item">
          <div className="number">$45.6K</div>
          <div className="label">Revenue</div>
        </div>
        <div className="stat-item">
          <div className="number">892</div>
          <div className="label">Active Users</div>
        </div>
      </div>

      <div className="feature-grid">
        <div className="feature-card">
          <h3>📦 Product Management</h3>
          <p>Manage your inventory, add new products, and update existing ones.</p>
        </div>
        <div className="feature-card">
          <h3>🛒 Order Processing</h3>
          <p>Process orders, track shipments, and manage customer deliveries.</p>
        </div>
        <div className="feature-card">
          <h3>📊 Analytics</h3>
          <p>View detailed analytics and insights about your e-commerce business.</p>
        </div>
        <div className="feature-card">
          <h3>👥 Customer Management</h3>
          <p>Manage customer accounts, view purchase history, and handle support.</p>
        </div>
      </div>
    </div>
  );
};

const Products = () => {
  const products = [
    { id: 1, name: 'Laptop Pro', price: '$1,299', stock: 45 },
    { id: 2, name: 'Wireless Mouse', price: '$29', stock: 120 },
    { id: 3, name: 'Mechanical Keyboard', price: '$149', stock: 78 },
    { id: 4, name: '4K Monitor', price: '$599', stock: 32 },
  ];

  return (
    <div className="app-a-content">
      <h2>Products</h2>
      <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
        {products.map(product => (
          <div key={product.id} style={{ 
            padding: '1.5rem', 
            background: '#f8f9fa', 
            borderRadius: '8px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <h3 style={{ margin: '0 0 0.5rem 0' }}>{product.name}</h3>
              <p style={{ margin: 0, color: '#666' }}>Price: {product.price} | Stock: {product.stock}</p>
            </div>
            <button style={{
              padding: '0.5rem 1.5rem',
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}>
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const About = () => {
  return (
    <div className="app-a-content">
      <h2>About App A</h2>
      <p>
        App A is a micro-frontend application focused on e-commerce functionality.
        It can be developed, tested, and deployed independently from other applications.
      </p>
      <div style={{ marginTop: '2rem' }}>
        <h3>Key Features:</h3>
        <ul style={{ lineHeight: '2' }}>
          <li>Independent codebase and deployment</li>
          <li>Own routing and state management</li>
          <li>Can be updated without affecting other apps</li>
          <li>Mounts/unmounts dynamically in the container</li>
        </ul>
      </div>
    </div>
  );
};

export default App;
