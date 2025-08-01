import { Router } from 'express';
import { AuthController } from '../controllers/AuthController';
import { validateRequest } from '../middleware/validation';
import { authSchema } from '../schemas/auth';

const router = Router();
const authController = new AuthController();

// Authentication routes
router.post('/register', validateRequest(authSchema.register), authController.register);
router.post('/login', validateRequest(authSchema.login), authController.login);
router.post('/logout', authController.logout);
router.post('/refresh', authController.refreshToken);

export { router as authRoutes };