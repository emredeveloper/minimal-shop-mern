const express = require('express');
const Order = require('../models/Order');

const router = express.Router();

router.post('/', async (req, res) => {
  const { items = [], customer = {}, totalPrice } = req.body;

  if (!items.length) {
    return res.status(400).json({ message: 'Cart cannot be empty.' });
  }

  if (!customer.name || !customer.email || !customer.address) {
    return res.status(400).json({ message: 'Customer information is incomplete.' });
  }

  try {
    const order = await Order.create({
      items,
      customer,
      totalPrice,
    });
    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Unable to create order.' });
  }
});

router.get('/', async (_req, res) => {
  try {
    const orders = await Order.find().populate('items.product');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch orders.' });
  }
});

module.exports = router;
