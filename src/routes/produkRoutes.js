const express = require('express');
const router = express.Router();
const parseId = require('../middlewares/parseId');
const { validateProduk, validatePatchProduk } = require('../middlewares/validateProduk');
const {
  getAllProduk,
  getProdukById,
  createProduk,
  updateProduk,
  patchProduk,
  softDeleteProduk,
  restoreProduk,
  permanentDeleteProduk,
} = require('../controllers/produkController');

router.get('/', getAllProduk);
router.get('/:id', parseId, getProdukById);
router.post('/', validateProduk, createProduk);
router.put('/:id', parseId, validateProduk, updateProduk);
router.patch('/:id', parseId, validatePatchProduk, patchProduk);
router.delete('/:id', parseId, softDeleteProduk);
router.patch('/:id/restore', parseId, restoreProduk);
router.delete('/:id/permanent', parseId, permanentDeleteProduk);

module.exports = router;
