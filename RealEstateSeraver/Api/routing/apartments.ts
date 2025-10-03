import { Router } from "express";
import { Apartment } from '../models/Apartment';

export const apartmentRoutes = Router();

// Search apartments with filters
apartmentRoutes.get('/', async (req, res) => {
  try {
    const { rooms, minPrice, maxPrice, projectId } = req.query;
    
    const filter: any = { status: 'זמינה' };
    
    if (rooms) filter.rooms = rooms;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    if (projectId) filter.projectId = projectId;

    const apartments = await Apartment.find(filter).populate('projectId');
    res.json(apartments);
  } catch (error) {
    res.status(500).json({ error: 'שגיאה בחיפוש דירות' });
  }
});

// Get single apartment
apartmentRoutes.get('/:id', async (req, res) => {
  try {
    const apartment = await Apartment.findById(req.params.id).populate('projectId');
    res.json(apartment);
  } catch (error) {
    res.status(500).json({ error: 'שגיאה בטעינת הדירה' });
  }
});