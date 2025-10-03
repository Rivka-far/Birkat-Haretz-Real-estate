import { Router } from 'express';
import { Customer } from '../models/Users';
import { Inquiry } from '../models/Contact';
import { PaymentReport } from '../models/PaymentReport';
import { Project } from '../models/Project';


export const customerRoutes = Router();

// Get customer profile
customerRoutes.get('/profile/:email', async (req, res) => {
  try {
    const customer = await Customer.findOne({ email: req.params.email })
      .populate('apartments');
    
    if (!customer) {
      return res.status(404).json({ error: 'לקוח לא נמצא' });
    }
    
    res.json(customer);
  } catch (error) {
    console.error('Error fetching customer profile:', error);
    res.status(500).json({ error: 'שגיאה בטעינת פרופיל לקוח' });
  }
});

// Get customer inquiries - פניות הלקוח
customerRoutes.get('/inquiries/:email', async (req, res) => {
  try {
    const inquiries = await Inquiry.find({ email: req.params.email })
      .populate('apartmentId')
      .populate('projectId')
      .sort({ createdAt: -1 });
      
    res.json(inquiries);
  } catch (error) {
    console.error('Error fetching customer inquiries:', error);
    res.status(500).json({ error: 'שגיאה בטעינת פניות הלקוח' });
  }
});

// Get customer payment reports - דוחות תשלומים של הלקוח
customerRoutes.get('/payment-reports/:email', async (req, res) => {
  try {
    const reports = await PaymentReport.find({ customerEmail: req.params.email })
      .populate('apartmentId')
      .sort({ createdAt: -1 });
      
    res.json(reports);
  } catch (error) {
    console.error('Error fetching payment reports:', error);
    res.status(500).json({ error: 'שגיאה בטעינת דוחות תשלומים' });
  }
});

// Get specific payment report - דוח תשלומים ספציפי
customerRoutes.get('/payment-reports/:email/:apartmentId', async (req, res) => {
  try {
    const report = await PaymentReport.findOne({ 
      customerEmail: req.params.email,
      apartmentId: req.params.apartmentId
    }).populate('apartmentId');
    
    if (!report) {
      return res.status(404).json({ error: 'דוח תשלומים לא נמצא' });
    }
    
    res.json(report);
  } catch (error) {
    console.error('Error fetching payment report:', error);
    res.status(500).json({ error: 'שגיאה בטעינת דוח תשלומים' });
  }
});

// Get customer projects with construction progress - פרויקטים של הלקוח עם התקדמות
customerRoutes.get('/projects/:email', async (req, res) => {
  try {
    // Get customer's apartments
    const reports = await PaymentReport.find({ customerEmail: req.params.email })
      .populate('apartmentId');
    
    const projectIds = reports.map(report => 
      report.apartmentId && typeof report.apartmentId === 'object' 
        ? (report.apartmentId as any).projectId 
        : null
    ).filter(Boolean);
    
    // Get projects with construction photos
    const projects = await Project.find({ 
      _id: { $in: projectIds } 
    });
    
    res.json(projects);
  } catch (error) {
    console.error('Error fetching customer projects:', error);
    res.status(500).json({ error: 'שגיאה בטעינת פרויקטים של הלקוח' });
  }
});

// Update customer profile
customerRoutes.put('/profile/:email', async (req, res) => {
  try {
    const customer = await Customer.findOneAndUpdate(
      { email: req.params.email },
      req.body,
      { new: true, upsert: true }
    );
    
    res.json({ message: 'פרופיל עודכן בהצלחה', customer });
  } catch (error) {
    console.error('Error updating customer profile:', error);
    res.status(500).json({ error: 'שגיאה בעדכון פרופיל' });
  }
});