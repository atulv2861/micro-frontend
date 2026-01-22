import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';

const App = ({ history }) => {
  return (
    <Router location={history?.location} navigator={history}>
      <div className="app-c2">
        <div className="app-c2-content">
          <h2>⚡ Performance Metrics - Module 2</h2>
          <p>Monitor system performance and KPIs</p>
          
          <div className="metrics-grid">
            {metrics.map((metric) => (
              <div key={metric.id} className="metric-card">
                <div className="metric-label">{metric.label}</div>
                <div className="metric-value">{metric.value}</div>
                <div className="metric-trend">
                  {metric.trend > 0 ? '↑' : '↓'} {Math.abs(metric.trend)}% vs last period
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Router>
  );
};

const metrics = [
  { id: 1, label: 'Response Time', value: '142ms', trend: -12 },
  { id: 2, label: 'Uptime', value: '99.9%', trend: 0.1 },
  { id: 3, label: 'Throughput', value: '1.2K req/s', trend: 15 },
  { id: 4, label: 'Error Rate', value: '0.02%', trend: -5 }
];

export default App;
