import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Routes imports
import { projectRoutes } from './routing/projects';
import { apartmentRoutes } from './routing/apartments';
import { contactRoutes } from './routing/contacts';
import { authRoutes } from './routing/auth';
import { adminRoutes } from './routing/admin';
import { customerRoutes } from './routing/customer';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://r0548504024_db_user:Rivka4024!@realestateclaster.fmbmikd.mongodb.net/RealEstateDB')
  .then(() => console.log('Connected to MongoDB'))
  .catch((error) => console.error('MongoDB connection error:', error));

// Basic route for testing
app.get('/', (req, res) => {
  res.json({ 
    message: 'Real Estate Server is running!',
    status: 'OK',
    endpoints: [
      'GET /api/projects - כל הפרויקטים',
      'GET /api/projects/:id - פרויקט ספציפי',
      'GET /api/apartments - חיפוש דירות',
      'GET /api/apartments/:id - דירה ספציפית',
      'POST /api/contact - יצירת קשר',
      'POST /api/contact/subscribe - הרשמה לעדכונים',
      'POST /api/contact/share - שיתוף פרויקט',
      'POST /api/contact/inquiry - פתיחת פנייה',
      'GET /api/contact/inquiries - פניות לקוח',
      'POST /api/auth/customer/login - התחברות לקוח',
      'POST /api/auth/admin/login - התחברות אדמין',
      'GET /api/customer/* - אזור לקוחות',
      'ALL /api/admin/* - פאנל ניהול אדמין'
    ]
  });
});

// Public Routes - נגישים לכולם
app.use('/api/projects', projectRoutes);
app.use('/api/apartments', apartmentRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/auth', authRoutes);

// Customer Routes - דורש התחברות לקוח
app.use('/api/customer', customerRoutes);

// Admin Routes - דורש התחברות אדמין
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Visit: http://localhost:${PORT}`);
});