import { Router } from 'express';
import { Project } from '../models/Project';
import { Apartment } from '../models/Apartment';
import { Contact, Inquiry, EmailSubscription } from '../models/Contact';
import { PaymentReport } from '../models/PaymentReport';

export const adminRoutes = Router();

// ===== PROJECTS MANAGEMENT =====

// Get all projects for admin
adminRoutes.get('/projects', async (req, res) => {
  try {
    const projects = await Project.find({}).sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ error: 'שגיאה בטעינת פרויקטים' });
  }
});

// Create new project
adminRoutes.post('/projects', async (req, res) => {
  try {
    const project = new Project(req.body);
    await project.save();
    res.json({ message: 'פרויקט נוצר בהצלחה', project });
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({ error: 'שגיאה ביצירת פרויקט' });
  }
});

// Update project
adminRoutes.put('/projects/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true }
    );
    if (!project) {
      return res.status(404).json({ error: 'פרויקט לא נמצא' });
    }
    res.json({ message: 'פרויקט עודכן בהצלחה', project });
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({ error: 'שגיאה בעדכון פרויקט' });
  }
});

// Update construction photos
adminRoutes.put('/projects/:id/construction-photos', async (req, res) => {
  try {
    const { constructionPhotos } = req.body;
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { constructionPhotos, updatedAt: new Date() },
      { new: true }
    );
    if (!project) {
      return res.status(404).json({ error: 'פרויקט לא נמצא' });
    }
    res.json({ message: 'תמונות התקדמות עודכנו בהצלחה', project });
  } catch (error) {
    console.error('Error updating construction photos:', error);
    res.status(500).json({ error: 'שגיאה בעדכון תמונות התקדמות' });
  }
});

// Delete project
adminRoutes.delete('/projects/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'פרויקט לא נמצא' });
    }
    res.json({ message: 'פרויקט נמחק בהצלחה' });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({ error: 'שגיאה במחיקת פרויקט' });
  }
});

// ===== APARTMENTS MANAGEMENT =====

// Get all apartments for admin
adminRoutes.get('/apartments', async (req, res) => {
  try {
    const apartments = await Apartment.find({})
      .populate('projectId')
      .sort({ createdAt: -1 });
    res.json(apartments);
  } catch (error) {
    console.error('Error fetching apartments:', error);
    res.status(500).json({ error: 'שגיאה בטעינת דירות' });
  }
});

// Create new apartment
adminRoutes.post('/apartments', async (req, res) => {
  try {
    const apartment = new Apartment(req.body);
    await apartment.save();
    res.json({ message: 'דירה נוצרה בהצלחה', apartment });
  } catch (error) {
    console.error('Error creating apartment:', error);
    res.status(500).json({ error: 'שגיאה ביצירת דירה' });
  }
});

// Update apartment
adminRoutes.put('/apartments/:id', async (req, res) => {
  try {
    const apartment = await Apartment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('projectId');
    
    if (!apartment) {
      return res.status(404).json({ error: 'דירה לא נמצאה' });
    }
    res.json({ message: 'דירה עודכנה בהצלחה', apartment });
  } catch (error) {
    console.error('Error updating apartment:', error);
    res.status(500).json({ error: 'שגיאה בעדכון דירה' });
  }
});

// Delete apartment
adminRoutes.delete('/apartments/:id', async (req, res) => {
  try {
    const apartment = await Apartment.findByIdAndDelete(req.params.id);
    if (!apartment) {
      return res.status(404).json({ error: 'דירה לא נמצאה' });
    }
    res.json({ message: 'דירה נמחקה בהצלחה' });
  } catch (error) {
    console.error('Error deleting apartment:', error);
    res.status(500).json({ error: 'שגיאה במחיקת דירה' });
  }
});

// ===== INQUIRIES MANAGEMENT =====

// Get all inquiries for admin
adminRoutes.get('/inquiries', async (req, res) => {
  try {
    const inquiries = await Inquiry.find({})
      .populate('apartmentId')
      .populate('projectId')
      .sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    res.status(500).json({ error: 'שגיאה בטעינת פניות' });
  }
});

// Update inquiry status
adminRoutes.put('/inquiries/:id', async (req, res) => {
  try {
    const { status, adminResponse } = req.body;
    
    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { 
        status, 
        adminResponse, 
        respondedAt: status !== 'פתוח' ? new Date() : undefined,
        updatedAt: new Date() 
      },
      { new: true }
    ).populate('apartmentId').populate('projectId');
    
    if (!inquiry) {
      return res.status(404).json({ error: 'פנייה לא נמצאה' });
    }
    
    res.json({ message: 'פנייה עודכנה בהצלחה', inquiry });
  } catch (error) {
    console.error('Error updating inquiry:', error);
    res.status(500).json({ error: 'שגיאה בעדכון פנייה' });
  }
});

// ===== CONTACTS MANAGEMENT =====

// Get all contacts for admin
adminRoutes.get('/contacts', async (req, res) => {
  try {
    const contacts = await Contact.find({})
      .populate('apartmentId')
      .populate('projectId')
      .sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({ error: 'שגיאה בטעינת פניות יצירת קשר' });
  }
});

// ===== EMAIL SUBSCRIPTIONS MANAGEMENT =====

// Get all email subscriptions
adminRoutes.get('/subscriptions', async (req, res) => {
  try {
    const subscriptions = await EmailSubscription.find({ isActive: true })
      .populate('projectId')
      .sort({ createdAt: -1 });
    res.json(subscriptions);
  } catch (error) {
    console.error('Error fetching subscriptions:', error);
    res.status(500).json({ error: 'שגיאה בטעינת מנויים' });
  }
});

// ===== PAYMENT REPORTS MANAGEMENT =====

// Get all payment reports
adminRoutes.get('/payment-reports', async (req, res) => {
  try {
    const reports = await PaymentReport.find({})
      .populate('apartmentId')
      .sort({ createdAt: -1 });
    res.json(reports);
  } catch (error) {
    console.error('Error fetching payment reports:', error);
    res.status(500).json({ error: 'שגיאה בטעינת דוחות תשלומים' });
  }
});

// Create payment report
adminRoutes.post('/payment-reports', async (req, res) => {
  try {
    const report = new PaymentReport(req.body);
    await report.save();
    res.json({ message: 'דוח תשלומים נוצר בהצלחה', report });
  } catch (error) {
    console.error('Error creating payment report:', error);
    res.status(500).json({ error: 'שגיאה ביצירת דוח תשלומים' });
  }
});

// Update payment report
adminRoutes.put('/payment-reports/:id', async (req, res) => {
  try {
    const report = await PaymentReport.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate('apartmentId');
    
    if (!report) {
      return res.status(404).json({ error: 'דוח תשלומים לא נמצא' });
    }
    res.json({ message: 'דוח תשלומים עודכן בהצלחה', report });
  } catch (error) {
    console.error('Error updating payment report:', error);
    res.status(500).json({ error: 'שגיאה בעדכון דוח תשלומים' });
  }
});

// ===== STATISTICS =====

// Get admin dashboard statistics
adminRoutes.get('/stats', async (req, res) => {
  try {
    const [
      totalProjects,
      totalApartments,
      availableApartments,
      soldApartments,
      totalInquiries,
      openInquiries,
      totalSubscriptions
    ] = await Promise.all([
      Project.countDocuments(),
      Apartment.countDocuments(),
      Apartment.countDocuments({ status: 'זמינה' }),
      Apartment.countDocuments({ status: 'נמכרה' }),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: 'פתוח' }),
      EmailSubscription.countDocuments({ isActive: true })
    ]);

    res.json({
      projects: totalProjects,
      apartments: {
        total: totalApartments,
        available: availableApartments,
        sold: soldApartments,
        reserved: totalApartments - availableApartments - soldApartments
      },
      inquiries: {
        total: totalInquiries,
        open: openInquiries
      },
      subscriptions: totalSubscriptions
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'שגיאה בטעינת סטטיסטיקות' });
  }
});