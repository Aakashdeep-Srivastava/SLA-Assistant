import { Router } from 'express';
import { HabitController } from '../controllers/HabitController';
import { authenticateToken } from '../middleware/auth';
import { validateRequest } from '../middleware/validation';
import { habitSchema } from '../schemas/habit';

const router = Router();
const habitController = new HabitController();

// All habit routes require authentication
router.use(authenticateToken);

// Habit CRUD operations
router.get('/', habitController.getHabits);
router.post('/', validateRequest(habitSchema.create), habitController.createHabit);
router.put('/:id', validateRequest(habitSchema.update), habitController.updateHabit);
router.delete('/:id', habitController.deleteHabit);
router.post('/:id/complete', habitController.completeHabit);

export { router as habitRoutes };