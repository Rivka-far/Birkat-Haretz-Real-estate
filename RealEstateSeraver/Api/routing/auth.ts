import { Router } from 'express';
import { Customer, Admin } from '../models/Users';

export const authRoutes = Router();

// Customer login - התחברות לקוח
authRoutes.post('/customer/login', async (req, res) => {
  try {
    const { email, phone } = req.body;
    
    let customer = await Customer.findOne({ 
      $or: [{ email }, { phone }] 
    });
    
    if (!customer) {
      // יצירת לקוח חדש אם לא קיים
      customer = new Customer({ email, phone });
      await customer.save();
    }
    
    res.json({ 
      message: 'התחברת בהצלחה',
      customer: {
        id: customer._id,
        email: customer.email,
        phone: customer.phone
      }
    });
  } catch (error) {
    console.error('Customer login error:', error);
    res.status(500).json({ error: 'שגיאה בהתחברות' });
  }
});

// Admin login - התחברות אדמין
authRoutes.post('/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    
    const admin = await Admin.findOne({ username });
    if (!admin || admin.password !== password) {
      return res.status(401).json({ error: 'שם משתמש או סיסמה שגויים' });
    }
    
    res.json({ 
      message: 'התחברת בהצלחה כאדמין',
      admin: {
        id: admin._id,
        username: admin.username,
        role: admin.role
      }
    });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ error: 'שגיאה בהתחברות' });
  }
});