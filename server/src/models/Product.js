const { Schema, model } = require('mongoose');

const productSchema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    brand: { type: String, default: 'Generic' },
    category: { type: String, default: 'General' },
    price: { type: Number, required: true },
    inStock: { type: Boolean, default: true },
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = model('Product', productSchema);
