import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import userRoutes from './routes/userRoutes.js';
import productsRoutes from './routes/productsRoutes.js'
import cookieParser from "cookie-parser";
dotenv.config();
const app = express();
// הגדרת CORS מותאמת
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    // הכתובת של הפרויקט הראשון
    credentials: true,               // 👈 מאפשר שליחת cookies
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })

);
app.use(cookieParser());
app.use('/api/users', userRoutes);

app.use('/api/products', productsRoutes);
// Database + Server start
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongooDB');
    app.listen(process.env.PORT || 5000, () => {
        console.log(`Server running on http://localhost:${process.env.PORT || 5000}`);
      });
  })
  .catch((err) => console.error('❌ MongoDB connection error:', err));
