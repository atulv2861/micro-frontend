import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';

const App = ({ history }) => {
  return (
    <Router location={history?.location} navigator={history}>
      <div className="app-c1">
        <div className="app-c1-content">
          <h2>💰 Sales Analytics - Module 1</h2>
          <p>Track your sales performance and revenue</p>
          
          <div className="sales-stats">
            {salesData.map((stat) => (
              <div key={stat.id} className="sales-card">
                <div className="label">{stat.label}</div>
                <div className="value">{stat.value}</div>
                <div className="change" style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>
                  {stat.change > 0 ? '↑' : '↓'} {Math.abs(stat.change)}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Router>
  );
};

const salesData = [
  { id: 1, label: 'Total Sales', value: '$125.4K', change: 12.5 },
  { id: 2, label: 'This Month', value: '$45.2K', change: 8.3 },
  { id: 3, label: 'Avg Order', value: '$89.50', change: 5.7 },
  { id: 4, label: 'Growth Rate', value: '18.2%', change: 2.1 }
];

export default App;
