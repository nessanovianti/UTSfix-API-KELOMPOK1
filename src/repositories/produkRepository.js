const pool = require('../config/db');

class ProdukRepository {
  async findAll({ kategori_id } = {}) {
    let query = `
      SELECT p.*, k.nama_kategori
      FROM produk p
      JOIN kategori k ON p.kategori_id = k.id
      WHERE p.deleted_at IS NULL
    `;
    const params = [];

    if (kategori_id !== undefined) {
      params.push(kategori_id);
      query += ` AND p.kategori_id = $${params.length}`;
    }

    query += ' ORDER BY p.id ASC';
    const result = await pool.query(query, params);
    return result.rows;
  }

  async findById(id) {
    const result = await pool.query(
      `SELECT p.*, k.nama_kategori
       FROM produk p
       JOIN kategori k ON p.kategori_id = k.id
       WHERE p.id = $1 AND p.deleted_at IS NULL`,
      [id]
    );
    return result.rows[0] || null;
  }

  async findByKategoriId(kategoriId) {
    const result = await pool.query(
      `SELECT p.*, k.nama_kategori
       FROM produk p
       JOIN kategori k ON p.kategori_id = k.id
       WHERE p.kategori_id = $1 AND p.deleted_at IS NULL
       ORDER BY p.id ASC`,
      [kategoriId]
    );
    return result.rows;
  }

  async create({ kategori_id, kode_produk, nama_produk, harga, stok }) {
    const result = await pool.query(
      `INSERT INTO produk (kategori_id, kode_produk, nama_produk, harga, stok)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [Number(kategori_id), kode_produk.trim(), nama_produk.trim(), Number(harga), stok !== undefined ? Number(stok) : 0]
    );
    return result.rows[0];
  }

  async update(id, { kategori_id, kode_produk, nama_produk, harga, stok }) {
    const result = await pool.query(
      `UPDATE produk
       SET kategori_id = $1, kode_produk = $2, nama_produk = $3, harga = $4, stok = $5
       WHERE id = $6 AND deleted_at IS NULL
       RETURNING *`,
      [Number(kategori_id), kode_produk.trim(), nama_produk.trim(), Number(harga), Number(stok), id]
    );
    return result.rows[0] || null;
  }

  async patch(id, fields) {
    const setClauses = [];
    const params = [];

    if (Object.prototype.hasOwnProperty.call(fields, 'kategori_id')) {
      params.push(Number(fields.kategori_id));
      setClauses.push(`kategori_id = $${params.length}`);
    }
    if (Object.prototype.hasOwnProperty.call(fields, 'kode_produk')) {
      params.push(fields.kode_produk.trim());
      setClauses.push(`kode_produk = $${params.length}`);
    }
    if (Object.prototype.hasOwnProperty.call(fields, 'nama_produk')) {
      params.push(fields.nama_produk.trim());
      setClauses.push(`nama_produk = $${params.length}`);
    }
    if (Object.prototype.hasOwnProperty.call(fields, 'harga')) {
      params.push(Number(fields.harga));
      setClauses.push(`harga = $${params.length}`);
    }
    if (Object.prototype.hasOwnProperty.call(fields, 'stok')) {
      params.push(Number(fields.stok));
      setClauses.push(`stok = $${params.length}`);
    }

    params.push(id);
    const result = await pool.query(
      `UPDATE produk
       SET ${setClauses.join(', ')}
       WHERE id = $${params.length} AND deleted_at IS NULL
       RETURNING *`,
      params
    );
    return result.rows[0] || null;
  }

  async softDelete(id) {
    const result = await pool.query(
      `UPDATE produk
       SET deleted_at = NOW()
       WHERE id = $1 AND deleted_at IS NULL
       RETURNING *`,
      [id]
    );
    return result.rows[0] || null;
  }

  async restore(id) {
    const result = await pool.query(
      `UPDATE produk
       SET deleted_at = NULL
       WHERE id = $1 AND deleted_at IS NOT NULL
       RETURNING *`,
      [id]
    );
    return result.rows[0] || null;
  }

  async findAnyById(id) {
    const result = await pool.query('SELECT * FROM produk WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  async permanentDelete(id) {
    const result = await pool.query(
      'DELETE FROM produk WHERE id = $1 AND deleted_at IS NOT NULL RETURNING *',
      [id]
    );
    return result.rows[0] || null;
  }
}

module.exports = new ProdukRepository();
