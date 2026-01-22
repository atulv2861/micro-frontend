import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';

const App = ({ history }) => {
  return (
    <Router location={history?.location} navigator={history}>
      <div className="app-a2">
        <div className="app-a2-content">
          <h2>📦 Order Management - Module 2</h2>
          <p>Manage and track customer orders</p>
          
          <div className="order-list">
            {orders.map((order) => (
              <div key={order.id} className="order-item">
                <div className="order-info">
                  <h3>Order #{order.id}</h3>
                  <p><strong>Customer:</strong> {order.customer}</p>
                  <p><strong>Items:</strong> {order.items} items</p>
                  <p><strong>Total:</strong> {order.total}</p>
                  <p><strong>Date:</strong> {order.date}</p>
                </div>
                <div>
                  <span className={`order-status ${order.status}`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Router>
  );
};

const orders = [
  {
    id: 'ORD-001',
    customer: 'John Doe',
    items: 3,
    total: '$1,477',
    date: '2024-01-15',
    status: 'pending'
  },
  {
    id: 'ORD-002',
    customer: 'Jane Smith',
    items: 1,
    total: '$149',
    date: '2024-01-14',
    status: 'processing'
  },
  {
    id: 'ORD-003',
    customer: 'Bob Johnson',
    items: 2,
    total: '$328',
    date: '2024-01-13',
    status: 'shipped'
  },
  {
    id: 'ORD-004',
    customer: 'Alice Williams',
    items: 5,
    total: '$2,175',
    date: '2024-01-12',
    status: 'completed'
  }
];

export default App;
