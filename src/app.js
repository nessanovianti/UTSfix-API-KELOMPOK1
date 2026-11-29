const express = require('express');
const cors = require('cors');
const kategoriRoutes = require('./routes/kategoriRoutes');
const produkRoutes = require('./routes/produkRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'REST API Toko Online ATK berjalan dengan baik',
  });
});

app.use('/api/kategori', kategoriRoutes);
app.use('/api/produk', produkRoutes);

// Handler 404 untuk route yang tidak dikenal
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Route tidak ditemukan',
  });
});

// Error handler terpusat (termasuk JSON rusak -> 400 & error server -> 500 aman)
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      status: 'error',
      message: 'Format JSON tidak valid',
    });
  }

  console.error(err);
  res.status(500).json({
    status: 'error',
    message: 'Terjadi kesalahan internal pada server',
  });
});

module.exports = app;
