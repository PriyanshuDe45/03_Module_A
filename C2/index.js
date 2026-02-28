const express = require('express');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

// In-memory URL store
const urlStore = new Map();

// Generate short code
function generateCode() {
  return crypto.randomBytes(3).toString('hex');
}

// POST /shorten - create short URL
app.post('/C2/shorten', (req, res) => {
  const { url } = req.body;
  
  if (!url) {
    return res.status(400).json({ error: 'URL is required' });
  }
  
  const code = generateCode();
  urlStore.set(code, url);
  
  const shortUrl = `http://localhost:${PORT}/C2/r/${code}`;
  
  res.json({ code, shortUrl });
});

// GET /r/:code - redirect to original URL
app.get('/C2/r/:code', (req, res) => {
  const { code } = req.params;
  const url = urlStore.get(code);
  
  if (!url) {
    return res.status(404).json({ error: 'URL not found' });
  }
  
  res.redirect(302, url);
});

app.listen(PORT, () => {
  console.log(`C2 URL Shortener running on port ${PORT}`);
  console.log(`Shorten endpoint: POST http://localhost:${PORT}/C2/shorten`);
  console.log(`Redirect endpoint: GET http://localhost:${PORT}/C2/r/{code}`);
});

module.exports = app;
