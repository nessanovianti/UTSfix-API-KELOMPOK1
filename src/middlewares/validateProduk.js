const validateProduk = (req, res, next) => {
  const { kategori_id, kode_produk, nama_produk, harga, stok } = req.body || {};
  const errors = [];

  if (kategori_id === undefined || kategori_id === null || typeof kategori_id === 'boolean' || !Number.isInteger(Number(kategori_id)) || Number(kategori_id) < 1) {
    errors.push('kategori_id wajib berupa bilangan bulat >= 1');
  }

  if (typeof kode_produk !== 'string' || kode_produk.trim() === '') {
    errors.push('kode_produk wajib diisi dan tidak boleh kosong');
  } else if (kode_produk.trim().length > 20) {
    errors.push('kode_produk maksimal 20 karakter');
  }

  if (typeof nama_produk !== 'string' || nama_produk.trim() === '') {
    errors.push('nama_produk wajib diisi dan tidak boleh kosong');
  } else if (nama_produk.trim().length > 100) {
    errors.push('nama_produk maksimal 100 karakter');
  }

  if (harga === undefined || harga === null || typeof harga === 'boolean' || !Number.isInteger(Number(harga)) || Number(harga) <= 0) {
    errors.push('harga wajib berupa bilangan bulat > 0');
  }

  if (stok !== undefined && stok !== null) {
    if (typeof stok === 'boolean' || stok === '' || !Number.isInteger(Number(stok)) || Number(stok) < 0) {
      errors.push('stok harus berupa bilangan bulat >= 0');
    }
  } else if (req.method === 'PUT') {
    errors.push('stok wajib diisi pada permintaan PUT');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      status: 'error',
      message: 'Validasi produk gagal',
      errors,
    });
  }

  next();
};

const validatePatchProduk = (req, res, next) => {
  const body = req.body || {};
  const allowedFields = ['kategori_id', 'kode_produk', 'nama_produk', 'harga', 'stok'];
  const providedFields = allowedFields.filter((f) => Object.prototype.hasOwnProperty.call(body, f));

  if (providedFields.length === 0) {
    return res.status(400).json({
      status: 'error',
      message: 'Minimal satu field valid harus dikirim untuk PATCH',
      errors: ['Body tidak memuat field yang dapat diperbarui'],
    });
  }

  const errors = [];

  if (Object.prototype.hasOwnProperty.call(body, 'kategori_id')) {
    const val = body.kategori_id;
    if (val === null || typeof val === 'boolean' || val === '' || !Number.isInteger(Number(val)) || Number(val) < 1) {
      errors.push('kategori_id harus berupa bilangan bulat >= 1');
    }
  }

  if (Object.prototype.hasOwnProperty.call(body, 'kode_produk')) {
    if (typeof body.kode_produk !== 'string' || body.kode_produk.trim() === '') {
      errors.push('kode_produk tidak boleh kosong');
    } else if (body.kode_produk.trim().length > 20) {
      errors.push('kode_produk maksimal 20 karakter');
    }
  }

  if (Object.prototype.hasOwnProperty.call(body, 'nama_produk')) {
    if (typeof body.nama_produk !== 'string' || body.nama_produk.trim() === '') {
      errors.push('nama_produk tidak boleh kosong');
    } else if (body.nama_produk.trim().length > 100) {
      errors.push('nama_produk maksimal 100 karakter');
    }
  }

  if (Object.prototype.hasOwnProperty.call(body, 'harga')) {
    const val = body.harga;
    if (val === null || typeof val === 'boolean' || val === '' || !Number.isInteger(Number(val)) || Number(val) <= 0) {
      errors.push('harga harus berupa bilangan bulat > 0');
    }
  }

  if (Object.prototype.hasOwnProperty.call(body, 'stok')) {
    const val = body.stok;
    if (val === null || typeof val === 'boolean' || val === '' || !Number.isInteger(Number(val)) || Number(val) < 0) {
      errors.push('stok harus berupa bilangan bulat >= 0');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      status: 'error',
      message: 'Validasi pembaruan produk gagal',
      errors,
    });
  }

  next();
};

module.exports = { validateProduk, validatePatchProduk };
