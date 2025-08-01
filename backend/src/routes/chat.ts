import { Router } from 'express';
import { ChatController } from '../controllers/ChatController';
import { authenticateToken } from '../middleware/auth';
import { validateRequest } from '../middleware/validation';
import { chatMessageSchema } from '../schemas/chat';

const router = Router();
const chatController = new ChatController();

// All chat routes require authentication
router.use(authenticateToken);

// Send message to AI coach
router.post('/message', 
  validateRequest(chatMessageSchema), 
  chatController.sendMessage
);

// Get chat history
router.get('/history', chatController.getHistory);

// Clear chat history
router.delete('/history', chatController.clearHistory);

export { router as chatRoutes };