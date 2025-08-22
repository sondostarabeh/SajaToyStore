// server/routes/productRoutes.js
import express from 'express';
import { addProduct, getProducts, updateProduct, deleteProduct } from '../controller/productscontroller.js'
import { protect,admin } from '../middleware/authMiddleware.js'; // אם רוצים רק משתמשים מורשים

const router = express.Router();

// ניתן להוסיף middleware לבדיקה של admin אם רוצים
router.route('/')
  .get(getProducts)
  .post(protect,admin, addProduct);

router.route('/:id')
  .put(protect, updateProduct)
  .delete(protect, deleteProduct);

export default router;
