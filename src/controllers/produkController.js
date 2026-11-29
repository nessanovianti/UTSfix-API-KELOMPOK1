const produkRepository = require('../repositories/produkRepository');

const getAllProduk = async (req, res, next) => {
  try {
    const filters = {};
    if (req.query.kategori_id !== undefined) {
      const katId = Number(req.query.kategori_id);
      if (!Number.isInteger(katId) || katId < 1) {
        return res.status(400).json({
          status: 'error',
          message: 'Query kategori_id harus berupa bilangan bulat positif',
        });
      }
      filters.kategori_id = katId;
    }

    const data = await produkRepository.findAll(filters);
    res.status(200).json({
      status: 'success',
      message: 'Daftar produk aktif berhasil diambil',
      count: data.length,
      data,
    });
  } catch (err) {
    next(err);
  }
};

const getProdukById = async (req, res, next) => {
  try {
    const produk = await produkRepository.findById(req.parsedId);
    if (!produk) {
      return res.status(404).json({
        status: 'error',
        message: 'Produk tidak ditemukan',
      });
    }
    res.status(200).json({
      status: 'success',
      message: 'Detail produk berhasil diambil',
      data: produk,
    });
  } catch (err) {
    next(err);
  }
};

const createProduk = async (req, res, next) => {
  try {
    const created = await produkRepository.create(req.body);
    res.status(201).json({
      status: 'success',
      message: 'Produk berhasil ditambahkan',
      data: created,
    });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({
        status: 'error',
        message: 'Kode produk sudah digunakan',
      });
    }
    if (err.code === '23503') {
      return res.status(422).json({
        status: 'error',
        message: 'Kategori tujuan (kategori_id) tidak ditemukan',
      });
    }
    next(err);
  }
};

const updateProduk = async (req, res, next) => {
  try {
    const updated = await produkRepository.update(req.parsedId, req.body);
    if (!updated) {
      return res.status(404).json({
        status: 'error',
        message: 'Produk tidak ditemukan',
      });
    }
    res.status(200).json({
      status: 'success',
      message: 'Produk berhasil diperbarui seluruhnya',
      data: updated,
    });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({
        status: 'error',
        message: 'Kode produk sudah digunakan oleh produk lain',
      });
    }
    if (err.code === '23503') {
      return res.status(422).json({
        status: 'error',
        message: 'Kategori tujuan (kategori_id) tidak ditemukan',
      });
    }
    next(err);
  }
};

const patchProduk = async (req, res, next) => {
  try {
    const updated = await produkRepository.patch(req.parsedId, req.body);
    if (!updated) {
      return res.status(404).json({
        status: 'error',
        message: 'Produk tidak ditemukan',
      });
    }
    res.status(200).json({
      status: 'success',
      message: 'Produk berhasil diperbarui sebagian',
      data: updated,
    });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({
        status: 'error',
        message: 'Kode produk sudah digunakan oleh produk lain',
      });
    }
    if (err.code === '23503') {
      return res.status(422).json({
        status: 'error',
        message: 'Kategori tujuan (kategori_id) tidak ditemukan',
      });
    }
    next(err);
  }
};

const softDeleteProduk = async (req, res, next) => {
  try {
    const deleted = await produkRepository.softDelete(req.parsedId);
    if (!deleted) {
      return res.status(404).json({
        status: 'error',
        message: 'Produk tidak ditemukan atau sudah terhapus',
      });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

const restoreProduk = async (req, res, next) => {
  try {
    const restored = await produkRepository.restore(req.parsedId);
    if (!restored) {
      return res.status(404).json({
        status: 'error',
        message: 'Produk tidak ditemukan di daftar terhapus',
      });
    }
    res.status(200).json({
      status: 'success',
      message: 'Produk berhasil dipulihkan',
      data: restored,
    });
  } catch (err) {
    next(err);
  }
};

const permanentDeleteProduk = async (req, res, next) => {
  try {
    const existing = await produkRepository.findAnyById(req.parsedId);
    if (!existing) {
      return res.status(404).json({
        status: 'error',
        message: 'Produk tidak ditemukan',
      });
    }
    if (existing.deleted_at === null) {
      return res.status(409).json({
        status: 'error',
        message: 'Produk masih aktif dan harus di-soft delete terlebih dahulu sebelum dihapus permanen',
      });
    }
    await produkRepository.permanentDelete(req.parsedId);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllProduk,
  getProdukById,
  createProduk,
  updateProduk,
  patchProduk,
  softDeleteProduk,
  restoreProduk,
  permanentDeleteProduk,
};
