import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import ContainerRoute from './ContainerRoute.jsx';

const App = ({ history }) => {
  return (
    <Router location={history?.location} navigator={history}>
      <div className="app-c">
        <AppCHeader />
        <div style={{ flex: 1, width: '100%' }}>
          <Routes>
            <Route path="/app-c" element={<Navigate to="/app-c/module1/" replace />} />
            <Route path="/app-c/" element={<Navigate to="/app-c/module1/" replace />} />
            <Route path="/app-c/dashboard" element={<Dashboard />} />
            <Route path="/app-c/module1/*" element={<ContainerRoute name="app-c1" host="http://localhost:5001" />} />
            <Route path="/app-c/module2/*" element={<ContainerRoute name="app-c2" host="http://localhost:5002" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

const AppCHeader = () => {
  const location = useLocation();
  
  return (
    <div className="app-c-header">
      <h1>📊 App C - Analytics Dashboard</h1>
      <p>Real-time analytics and insights for your business</p>
      <nav style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
        <Link 
          to="/app-c/dashboard" 
          style={{ 
            color: 'white', 
            textDecoration: 'none', 
            padding: '0.5rem 1rem', 
            background: location.pathname === '/app-c/dashboard' || location.pathname === '/app-c/dashboard/' ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
            borderRadius: '4px'
          }}
        >
          Dashboard
        </Link>
        <Link 
          to="/app-c/module1/" 
          style={{ 
            color: 'white', 
            textDecoration: 'none', 
            padding: '0.5rem 1rem', 
            background: location.pathname.startsWith('/app-c/module1') ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
            borderRadius: '4px'
          }}
        >
          Module 1
        </Link>
        <Link 
          to="/app-c/module2/" 
          style={{ 
            color: 'white', 
            textDecoration: 'none', 
            padding: '0.5rem 1rem', 
            background: location.pathname.startsWith('/app-c/module2') ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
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
  const [timeRange, setTimeRange] = useState('7d');

  const stats = [
    {
      icon: '👥',
      value: '12.5K',
      label: 'Total Users',
      change: '+12.5%',
      positive: true,
      color: 'blue'
    },
    {
      icon: '📈',
      value: '$89.2K',
      label: 'Revenue',
      change: '+8.3%',
      positive: true,
      color: 'green'
    },
    {
      icon: '🛒',
      value: '3.4K',
      label: 'Orders',
      change: '+5.7%',
      positive: true,
      color: 'orange'
    },
    {
      icon: '📊',
      value: '94.2%',
      label: 'Conversion Rate',
      change: '+2.1%',
      positive: true,
      color: 'purple'
    }
  ];

  const topProducts = [
    { id: 1, name: 'Laptop Pro', sales: 1245, revenue: '$45.2K', growth: '+15%' },
    { id: 2, name: 'Wireless Mouse', sales: 892, revenue: '$12.8K', growth: '+8%' },
    { id: 3, name: 'Mechanical Keyboard', sales: 567, revenue: '$18.9K', growth: '+22%' },
    { id: 4, name: '4K Monitor', sales: 423, revenue: '$28.5K', growth: '+5%' },
  ];

  return (
    <div className="app-c-content">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Analytics Dashboard</h2>
        <div className="filter-bar">
          <button 
            className={`filter-button ${timeRange === '24h' ? 'active' : ''}`}
            onClick={() => setTimeRange('24h')}
          >
            24 Hours
          </button>
          <button 
            className={`filter-button ${timeRange === '7d' ? 'active' : ''}`}
            onClick={() => setTimeRange('7d')}
          >
            7 Days
          </button>
          <button 
            className={`filter-button ${timeRange === '30d' ? 'active' : ''}`}
            onClick={() => setTimeRange('30d')}
          >
            30 Days
          </button>
          <button 
            className={`filter-button ${timeRange === '90d' ? 'active' : ''}`}
            onClick={() => setTimeRange('90d')}
          >
            90 Days
          </button>
        </div>
      </div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className={`stat-card ${stat.color}`}>
            <div className="stat-card-header">
              <div className="stat-card-icon">{stat.icon}</div>
            </div>
            <div className="stat-card-value">{stat.value}</div>
            <div className="stat-card-label">{stat.label}</div>
            <div className={`stat-card-change ${stat.positive ? 'positive' : 'negative'}`}>
              <span>↑</span>
              <span>{stat.change}</span>
              <span>vs last period</span>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="chart-container">
          <div className="chart-placeholder">
            <div className="chart-placeholder-icon">📈</div>
            <div>Revenue Trend Chart</div>
            <div style={{ fontSize: '0.9rem', marginTop: '0.5rem', opacity: 0.7 }}>
              Visual representation of revenue over time
            </div>
          </div>
        </div>
        <div className="chart-container">
          <div className="chart-placeholder">
            <div className="chart-placeholder-icon">👥</div>
            <div>User Growth</div>
            <div style={{ fontSize: '0.9rem', marginTop: '0.5rem', opacity: 0.7 }}>
              New vs returning users
            </div>
          </div>
        </div>
      </div>

      <div className="table-container">
        <h3 style={{ marginBottom: '1rem' }}>Top Performing Products</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Sales</th>
              <th>Revenue</th>
              <th>Growth</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {topProducts.map((product) => (
              <tr key={product.id}>
                <td><strong>{product.name}</strong></td>
                <td>{product.sales.toLocaleString()}</td>
                <td>{product.revenue}</td>
                <td style={{ color: '#43e97b', fontWeight: '600' }}>{product.growth}</td>
                <td>
                  <span className="badge success">Active</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Reports = () => {
  const reports = [
    {
      id: 1,
      name: 'Monthly Sales Report',
      type: 'Sales',
      date: '2024-01-15',
      status: 'Generated',
      size: '2.4 MB'
    },
    {
      id: 2,
      name: 'User Activity Analysis',
      type: 'Analytics',
      date: '2024-01-14',
      status: 'Generated',
      size: '1.8 MB'
    },
    {
      id: 3,
      name: 'Revenue Breakdown',
      type: 'Financial',
      date: '2024-01-13',
      status: 'Pending',
      size: '-'
    },
    {
      id: 4,
      name: 'Product Performance',
      type: 'Products',
      date: '2024-01-12',
      status: 'Generated',
      size: '3.1 MB'
    }
  ];

  return (
    <div className="app-c-content">
      <h2>Analytics Reports</h2>
      <p style={{ color: '#666', marginBottom: '2rem' }}>
        Generate and download detailed analytics reports
      </p>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button className="filter-button active">All Reports</button>
        <button className="filter-button">Sales</button>
        <button className="filter-button">Analytics</button>
        <button className="filter-button">Financial</button>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Report Name</th>
              <th>Type</th>
              <th>Date</th>
              <th>Status</th>
              <th>Size</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report) => (
              <tr key={report.id}>
                <td><strong>{report.name}</strong></td>
                <td>
                  <span className="badge info">{report.type}</span>
                </td>
                <td>{report.date}</td>
                <td>
                  <span className={`badge ${report.status === 'Generated' ? 'success' : 'warning'}`}>
                    {report.status}
                  </span>
                </td>
                <td>{report.size}</td>
                <td>
                  <button 
                    className="filter-button"
                    style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
                    disabled={report.status !== 'Generated'}
                  >
                    {report.status === 'Generated' ? 'Download' : 'Generate'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const Users = () => {
  const users = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      role: 'Admin',
      status: 'Active',
      lastActive: '2 hours ago',
      orders: 45
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'User',
      status: 'Active',
      lastActive: '5 hours ago',
      orders: 23
    },
    {
      id: 3,
      name: 'Bob Johnson',
      email: 'bob@example.com',
      role: 'User',
      status: 'Inactive',
      lastActive: '3 days ago',
      orders: 12
    },
    {
      id: 4,
      name: 'Alice Williams',
      email: 'alice@example.com',
      role: 'Moderator',
      status: 'Active',
      lastActive: '1 hour ago',
      orders: 67
    }
  ];

  return (
    <div className="app-c-content">
      <h2>User Analytics</h2>
      <p style={{ color: '#666', marginBottom: '2rem' }}>
        Monitor user activity and engagement metrics
      </p>

      <div className="stats-grid" style={{ marginBottom: '2rem' }}>
        <div className="stat-card blue">
          <div className="stat-card-value">8,234</div>
          <div className="stat-card-label">Total Users</div>
        </div>
        <div className="stat-card green">
          <div className="stat-card-value">6,891</div>
          <div className="stat-card-label">Active Users</div>
        </div>
        <div className="stat-card orange">
          <div className="stat-card-value">1,343</div>
          <div className="stat-card-label">New This Month</div>
        </div>
        <div className="stat-card purple">
          <div className="stat-card-value">83.7%</div>
          <div className="stat-card-label">Retention Rate</div>
        </div>
      </div>

      <div className="table-container">
        <h3 style={{ marginBottom: '1rem' }}>Recent User Activity</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Last Active</th>
              <th>Orders</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td><strong>{user.name}</strong></td>
                <td>{user.email}</td>
                <td>
                  <span className="badge info">{user.role}</span>
                </td>
                <td>
                  <span className={`badge ${user.status === 'Active' ? 'success' : 'warning'}`}>
                    {user.status}
                  </span>
                </td>
                <td>{user.lastActive}</td>
                <td>{user.orders}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;
