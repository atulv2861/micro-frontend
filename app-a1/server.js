const express = require('express');
const path = require('path');

const app = express();
const PORT = 3001;

// Enable CORS for micro-frontend architecture
app.use((req, res, next) => {
  const allowedOrigins = [
    'http://localhost:2000',
    'http://localhost:3000',
    'http://localhost:3001'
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
  console.log(`App-A1 running on http://localhost:${PORT}`);
});
