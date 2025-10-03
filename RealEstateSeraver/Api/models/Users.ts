import { Schema, model } from 'mongoose';

// Customer model - לקוחות
const customerSchema = new Schema({
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  name: String,
  apartments: [{ type: Schema.Types.ObjectId, ref: 'Apartment' }],
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export const Customer = model('Customer', customerSchema, 'customers');

// Admin model - אדמינים
const adminSchema = new Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  email: { type: String, required: true },
  role: { 
    type: String, 
    enum: ['admin', 'manager', 'sales'], 
    default: 'admin' 
  },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export const Admin = model('Admin', adminSchema, 'admins');
