import { Schema, model } from 'mongoose';

const apartmentSchema = new Schema({
  projectId: { type: Schema.Types.ObjectId, ref: 'Project', required: true },
  apartmentNumber: { type: String, required: true },
  rooms: { type: Number, required: true },
  area: { type: Number, required: true },
  floor: { type: Number, required: true },
  price: { type: Number, required: true },
  direction: String,
  architecturalPlan: String,
  status: { 
    type: String, 
    enum: ['זמינה', 'נמכרה', 'שמורה'], 
    default: 'זמינה' 
  },
  balconyArea: Number
}, { timestamps: true });

export const Apartment = model('Apartment', apartmentSchema,'apartments');