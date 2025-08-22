import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    category: { 
      type: String, 
      enum: ["יצירה", "צעצועים", "קבוצתי", "פיתוח חשיבה", "פאזל", "ספרים"],
      required: true
    },
    imageUrl: { type: String },
    inStock: { type: Boolean, default: true },
    brand: { type: String, required: true },
  },
  { timestamps: true }
);

const Product = mongoose.model('Product', productSchema);

export default Product;
