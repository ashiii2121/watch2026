const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true }, // Main/default image
  category: { type: String, required: true },
  gender: { type: String, enum: ['Male', 'Female'], required: true },
  description: { type: String },
  isTrending: { type: Boolean, default: false },
  // Color variants with different images
  colorVariants: [{
    color: { type: String, required: true },
    image: { type: String, required: true },
    colorCode: { type: String } // Optional hex color code for display
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', productSchema);
