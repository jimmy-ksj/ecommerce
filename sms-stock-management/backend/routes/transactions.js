const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// Create product
router.post('/products', async (req, res) => {
  try {
    const p = await Product.create(req.body);
    res.status(201).json(p);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// Stock in
router.post('/stock-in/:sku', async (req, res) => {
  const { qty } = req.body;
  try {
    const p = await Product.findOneAndUpdate({ sku: req.params.sku }, { $inc: { quantity: qty } }, { new: true });
    res.json(p);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// Stock out (sale)
router.post('/stock-out/:sku', async (req, res) => {
  const { qty } = req.body;
  try {
    const p = await Product.findOne({ sku: req.params.sku });
    if (!p) return res.status(404).json({ error: 'Product not found' });
    if (p.quantity < qty) return res.status(400).json({ error: 'Insufficient stock' });
    p.quantity -= qty;
    await p.save();
    // TODO: create sale record
    res.json(p);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

// List products
router.get('/products', async (req, res) => {
  const products = await Product.find().sort({ name: 1 });
  res.json(products);
});

module.exports = router;
