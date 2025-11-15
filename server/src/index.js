require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const Product = require('./models/Product');
const productSeed = require('./data/products');

const PORT = process.env.PORT || 5000;
const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ message: 'MERN e-commerce API hazır 🚀' });
});

app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

const seedProducts = async () => {
  const count = await Product.countDocuments();
  if (!count) {
    await Product.insertMany(productSeed);
    console.log('Örnek ürünler eklendi.');
  }
};

const start = async () => {
  await connectDB();
  await seedProducts();

  app.listen(PORT, () => {
    console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor`);
  });
};

start();
