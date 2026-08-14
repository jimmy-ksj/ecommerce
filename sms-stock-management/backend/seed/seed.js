// seed data script
const mongoose = require('mongoose');
const Product = require('../models/Product');
require('dotenv').config();

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/smsdb';

const seed = async () => {
  await mongoose.connect(MONGO);
  await Product.deleteMany({});
  await Product.create([
    { sku: 'SKU-001', name: 'Blue Mug', price: 5.99, quantity: 50 },
    { sku: 'SKU-002', name: 'Red T-Shirt', price: 12.99, quantity: 30 },
    { sku: 'SKU-003', name: 'Keychain', price: 2.5, quantity: 100 }
  ]);
  console.log('Seed complete');
  process.exit(0);
}

seed().catch(err=>{console.error(err); process.exit(1);});
