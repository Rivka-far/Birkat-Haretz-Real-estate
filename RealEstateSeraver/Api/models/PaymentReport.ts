import { Schema, model } from 'mongoose';

const paymentReportSchema = new Schema({
  customerName: { type: String, required: true },
  customerEmail: { type: String, required: true },
  customerPhone: { type: String, required: true },
  apartmentId: { type: Schema.Types.ObjectId, ref: 'Apartment', required: true },
  
  // Amounts
  totalAmount: { type: Number, required: true },
  paidAmount: { type: Number, default: 0 },
  remainingAmount: { type: Number, required: true },
  
  // Payment schedule
  paymentSchedule: [{
    dueDate: { type: Date, required: true },
    amount: { type: Number, required: true },
    description: String,
    isPaid: { type: Boolean, default: false },
    paidDate: Date,
    paymentMethod: String
  }],
  
  // Next payment info
  nextPaymentDate: Date,
  nextPaymentAmount: Number,
  
  // Contract details
  contractDate: Date,
  contractNumber: String,
  
  // Status
  status: {
    type: String,
    enum: ['פעיל', 'הושלם', 'באיחור', 'מופסק'],
    default: 'פעיל'
  }
}, { timestamps: true });

export const PaymentReport = model('PaymentReport', paymentReportSchema, 'paymentreports');