import express from 'express';
const router = express.Router();
import {
  registerUser,
  loginUser,
  logoutUser,
  getUserProfile,
  updateUser,
  addUser,
  resetPassword
  //updateUserProfile,
} from '../controller/usercontroller.js'
import { protect } from '../middleware/authMiddleware.js';
router.put("/:id", protect, updateUser);
router.post("/register", registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);
router.post("/add", protect, addUser);
// routes/userRoutes.js
router.post("/reset-password", resetPassword);

//router.put('/:id', protect, admin, updateUserByAdmin);

// נתיבים פרטיים (דורשים אימות)
router.get('/profile',protect, getUserProfile);
//router.put('/profile',protect, updateUserProfile);

export default router;