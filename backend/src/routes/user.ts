import { Router } from 'express';
import { UserController } from '../controllers/UserController';
import { authenticateToken } from '../middleware/auth';
import { validateRequest } from '../middleware/validation';
import { userSchema } from '../schemas/user';

const router = Router();
const userController = new UserController();

// All user routes require authentication
router.use(authenticateToken);

// User profile operations
router.get('/profile', userController.getProfile);
router.put('/profile', validateRequest(userSchema.updateProfile), userController.updateProfile);
router.get('/stats', userController.getStats);

export { router as userRoutes };