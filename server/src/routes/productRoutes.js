const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Ürünler alınırken hata oluştu.' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Ürün bulunamadı.' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Ürün detayları alınamadı.' });
  }
});

module.exports = router;
