const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const path = require('path');

const app = express();
const PORT = 2000;

// Serve static files from dist directory
app.use(express.static(path.join(__dirname, 'dist')));

// Proxy requests for App-A assets
app.use('/app-a', createProxyMiddleware({
  target: 'http://localhost:3000',
  changeOrigin: true,
  pathRewrite: {
    '^/app-a': ''
  },
  onProxyReq: (proxyReq, req, res) => {
    console.log(`Proxying request: ${req.url} -> http://localhost:3000${req.url.replace('/app-a', '')}`);
  }
}));

// Proxy requests for App-B assets
app.use('/app-b', createProxyMiddleware({
  target: 'http://localhost:4000',
  changeOrigin: true,
  pathRewrite: {
    '^/app-b': ''
  },
  onProxyReq: (proxyReq, req, res) => {
    console.log(`Proxying request: ${req.url} -> http://localhost:4000${req.url.replace('/app-b', '')}`);
  }
}));

// Proxy requests for App-C assets
app.use('/app-c', createProxyMiddleware({
  target: 'http://localhost:5000',
  changeOrigin: true,
  pathRewrite: {
    '^/app-c': ''
  },
  onProxyReq: (proxyReq, req, res) => {
    console.log(`Proxying request: ${req.url} -> http://localhost:5000${req.url.replace('/app-c', '')}`);
  }
}));

// Handle all other routes - serve the React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Container application running on http://localhost:${PORT}`);
  console.log('Make sure App-A is running on port 3000, App-B on port 4000, and App-C on port 5000');
});
