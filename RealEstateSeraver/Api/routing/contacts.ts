import { Router } from 'express';
import { Contact, EmailSubscription, Inquiry } from '../models/Contact';

export const contactRoutes = Router();

// Contact form
contactRoutes.post('/', async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.json({ message: 'הודעה נשלחה בהצלחה' });
  } catch (error) {
    res.status(500).json({ error: 'שגיאה בשליחת ההודעה' });
  }
});

// Email subscription
contactRoutes.post('/subscribe', async (req, res) => {
  try {
    const subscription = new EmailSubscription(req.body);
    await subscription.save();
    res.json({ message: 'נרשמת בהצלחה לקבלת עדכונים' });
  } catch (error) {
    res.status(500).json({ error: 'שגיאה ברישום לעדכונים' });
  }
});

// Create inquiry
contactRoutes.post('/inquiry', async (req, res) => {
  try {
    const inquiry = new Inquiry(req.body);
    await inquiry.save();
    res.json({ message: 'פנייה נשלחה בהצלחה' });
  } catch (error) {
    res.status(500).json({ error: 'שגיאה בשליחת הפנייה' });
  }
});