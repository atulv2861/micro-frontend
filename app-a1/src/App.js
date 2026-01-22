import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

const App = ({ history }) => {
  return (
    <Router location={history?.location} navigator={history}>
      <div className="app-a1">
        <div className="app-a1-content">
          <h2>🛍️ Product Catalog - Module 1</h2>
          <p>Browse our extensive product catalog</p>
          
          <div className="product-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <h3>{product.name}</h3>
                <div className="price">{product.price}</div>
                <div className="description">{product.description}</div>
                <button>Add to Cart</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Router>
  );
};

const products = [
  {
    id: 1,
    name: 'Laptop Pro',
    price: '$1,299',
    description: 'High-performance laptop for professionals'
  },
  {
    id: 2,
    name: 'Wireless Mouse',
    price: '$29',
    description: 'Ergonomic wireless mouse with precision tracking'
  },
  {
    id: 3,
    name: 'Mechanical Keyboard',
    price: '$149',
    description: 'RGB mechanical keyboard with cherry switches'
  },
  {
    id: 4,
    name: '4K Monitor',
    price: '$599',
    description: '27-inch 4K UHD monitor with HDR support'
  },
  {
    id: 5,
    name: 'Webcam HD',
    price: '$79',
    description: '1080p HD webcam with auto-focus'
  },
  {
    id: 6,
    name: 'USB-C Hub',
    price: '$49',
    description: 'Multi-port USB-C hub with power delivery'
  }
];

export default App;
