import express from 'express';
import { 
  getAllEvents,
  getAllEventsAdmin,
  createEvent, 
  updateEvent, 
  deleteEvent 
} from '../controllers/event.controller.js';
import { protectRoute, adminRoute } from '../middleware/auth.middleware.js';

const router = express.Router();

// Public routes
router.get('/', getAllEvents);

// Protected routes (admin only)
router.use(protectRoute, adminRoute);
router.get('/admin', getAllEventsAdmin);
router.post('/', createEvent);
router.route('/:id')
  .put(updateEvent)
  .delete(deleteEvent);

export default router;
