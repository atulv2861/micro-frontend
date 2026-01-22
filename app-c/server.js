const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const path = require('path');

const app = express();
const PORT = 5000;

// Enable CORS for micro-frontend architecture
app.use((req, res, next) => {
  const allowedOrigins = [
    'http://localhost:2000',
    'http://localhost:5000'
  ];
  
  const origin = req.headers.origin;
  if (allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }
  
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  
  next();
});

// Proxy requests for App-C1 (Module 1)
app.use('/module1', createProxyMiddleware({
  target: 'http://localhost:5001',
  changeOrigin: true,
  pathRewrite: {
    '^/module1': ''
  }
}));

// Proxy requests for App-C2 (Module 2)
app.use('/module2', createProxyMiddleware({
  target: 'http://localhost:5002',
  changeOrigin: true,
  pathRewrite: {
    '^/module2': ''
  }
}));

// Serve static files
app.use(express.static(path.join(__dirname, 'dist')));

// Serve asset-manifest.json
app.get('/asset-manifest.json', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'asset-manifest.json'));
});

// Handle all routes - serve the React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`App-C running on http://localhost:${PORT}`);
  console.log('Make sure App-C1 is running on port 5001 and App-C2 is running on port 5002');
});
