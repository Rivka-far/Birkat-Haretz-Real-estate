import { Schema, model } from 'mongoose';

const projectSchema = new Schema({
   
  name: { type: String, required: true },
  description: String,
  location: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['תכנון', 'בנייה', 'הושלם'], 
    default: 'תכנון' 
  },
  constructionStart: Date,
  constructionEnd: Date,
  images: [String],
  constructionPhotos: [String]
  
}, {  collection: 'projects', timestamps: true });

export const Project = model('Project', projectSchema);