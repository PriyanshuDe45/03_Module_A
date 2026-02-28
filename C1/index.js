const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Load dataset
const datasetPath = path.join(__dirname, 'dataset.json');
let items = [];

try {
  const data = fs.readFileSync(datasetPath, 'utf8');
  items = JSON.parse(data);
} catch (err) {
  console.error('Error loading dataset:', err);
}

// Search endpoint - case-insensitive partial match
app.get('/C1/search', (req, res) => {
  const query = req.query.query;
  
  if (!query) {
    return res.json({ results: [] });
  }
  
  const searchTerm = query.toLowerCase();
  
  const results = items.filter(item => 
    item.name.toLowerCase().includes(searchTerm) ||
    item.category.toLowerCase().includes(searchTerm)
  );
  
  res.json({ results });
});

app.listen(PORT, () => {
  console.log(`C1 Search API running on port ${PORT}`);
  console.log(`Search endpoint: http://localhost:${PORT}/C1/search?query=...`);
});

module.exports = app;
