import { Router } from 'express';
import { RecommendationController } from '../controllers/RecommendationController';
import { authenticateToken } from '../middleware/auth';
import { validateRequest } from '../middleware/validation';
import { recommendationSchema } from '../schemas/recommendation';

const router = Router();
const recommendationController = new RecommendationController();

// All recommendation routes require authentication
router.use(authenticateToken);

// Recommendation operations
router.post('/', validateRequest(recommendationSchema.create), recommendationController.getRecommendations);
router.get('/', recommendationController.getSavedRecommendations);
router.post('/:id/save', recommendationController.saveRecommendation);

export { router as recommendationRoutes };