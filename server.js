const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files dari root directory
app.use(express.static(__dirname));

// Route untuk semua request ke index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`MarineInsight server berjalan di port ${PORT}`);
  console.log(`Buka http://localhost:${PORT}`);
});