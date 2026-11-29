const validateKategori = (req, res, next) => {
  const { nama_kategori, deskripsi } = req.body || {};
  const errors = [];

  if (typeof nama_kategori !== 'string' || nama_kategori.trim() === '') {
    errors.push('nama_kategori wajib diisi dan tidak boleh kosong');
  } else if (nama_kategori.trim().length > 50) {
    errors.push('nama_kategori maksimal 50 karakter');
  }

  if (deskripsi !== undefined && deskripsi !== null) {
    if (typeof deskripsi !== 'string') {
      errors.push('deskripsi harus berupa teks');
    } else if (deskripsi.length > 200) {
      errors.push('deskripsi maksimal 200 karakter');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      status: 'error',
      message: 'Validasi kategori gagal',
      errors,
    });
  }

  next();
};

module.exports = { validateKategori };
