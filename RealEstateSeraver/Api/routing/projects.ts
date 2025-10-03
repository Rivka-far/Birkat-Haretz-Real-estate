import { Router } from 'express';
import { Project } from '../models/Project';
import { Apartment } from '../models/Apartment';

export const projectRoutes = Router();

// Get all projects - לקוחות רואים את הפרויקטים
projectRoutes.get('/', async (req, res) => {
  try {
    const projects = await Project.find({});
    res.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({ error: 'שגיאה בטעינת הפרויקטים' });
  }
});

// Get single project with apartments - פרויקט ספציפי + דירות שלו
projectRoutes.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'פרויקט לא נמצא' });
    }
    
    const apartments = await Apartment.find({ projectId: req.params.id });
    res.json({ project, apartments });
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ error: 'שגיאה בטעינת הפרויקט' });
  }
});