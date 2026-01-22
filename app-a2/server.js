const express = require('express');
const path = require('path');

const app = express();
const PORT = 3002;

app.use((req, res, next) => {
  const allowedOrigins = [
    'http://localhost:2000',
    'http://localhost:3000',
    'http://localhost:3002'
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

app.use(express.static(path.join(__dirname, 'dist')));

app.get('/asset-manifest.json', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'asset-manifest.json'));
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`App-A2 running on http://localhost:${PORT}`);
});
