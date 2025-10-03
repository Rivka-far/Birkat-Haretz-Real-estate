import { Schema, model } from 'mongoose';

const contactSchema = new Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  message: String,
  apartmentId: { type: Schema.Types.ObjectId, ref: 'Apartment' },
  projectId: { type: Schema.Types.ObjectId, ref: 'Project' }
}, { timestamps: true });

export const Contact = model('Contact', contactSchema,'contacts');

// Email subscription model
const emailSubscriptionSchema = new Schema({
  email: { type: String, required: true, unique: true },
  projectId: { type: Schema.Types.ObjectId, ref: 'Project' },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export const EmailSubscription = model('EmailSubscription', emailSubscriptionSchema,'emailSubscriptions');

// Inquiry model
const inquirySchema = new Schema({
  customerName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  apartmentId: { type: Schema.Types.ObjectId, ref: 'Apartment' },
  projectId: { type: Schema.Types.ObjectId, ref: 'Project' },
  category: { 
    type: String, 
    enum: ['בדיקת סטטוס', 'סיור בפרויקט', 'כללי'], 
    required: true 
  },
  description: String,
  status: { 
    type: String, 
    enum: ['פתוח', 'בטיפול', 'סגור'], 
    default: 'פתוח' 
  }
}, { timestamps: true });

export const Inquiry = model('Inquiry', inquirySchema,'inquiries');
