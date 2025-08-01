import { Request, Response } from 'express';
import { ChatService } from '../services/ChatService';
import { AnthropicService } from '../services/AnthropicService';
import { QlooService } from '../services/QlooService';

export class ChatController {
  private chatService: ChatService;
  private anthropicService: AnthropicService;
  private qlooService: QlooService;

  constructor() {
    this.chatService = new ChatService();
    this.anthropicService = new AnthropicService();
    this.qlooService = new QlooService();
  }

  sendMessage = async (req: Request, res: Response) => {
    try {
      const { message, context } = req.body;
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({ error: 'User not authenticated' });
      }

      // Save user message
      await this.chatService.saveMessage(userId, message, 'user');

      // Get user profile for context
      const userProfile = await this.chatService.getUserProfile(userId);
      
      // Generate AI response
      const aiResponse = await this.anthropicService.generateResponse(
        message, 
        userProfile, 
        context
      );

      // Get cultural insights from Qloo
      const culturalInsights = await this.qlooService.getCulturalInsights(
        userId, 
        message
      );

      // Save AI response
      const savedResponse = await this.chatService.saveMessage(
        userId, 
        aiResponse.text, 
        'ai',
        {
          culturalInsights,
          actions: aiResponse.actions
        }
      );

      res.json({
        response: {
          text: aiResponse.text,
          actions: aiResponse.actions,
          culturalInsights
        },
        messageId: savedResponse.id,
        timestamp: savedResponse.created_at
      });

    } catch (error) {
      console.error('Chat error:', error);
      res.status(500).json({ error: 'Failed to process message' });
    }
  };

  getHistory = async (req: Request, res: Response) => {
    try {
      const userId = req.user?.id;
      const { limit = 50, offset = 0 } = req.query;

      if (!userId) {
        return res.status(401).json({ error: 'User not authenticated' });
      }

      const messages = await this.chatService.getChatHistory(
        userId, 
        parseInt(limit as string), 
        parseInt(offset as string)
      );

      res.json({ messages });

    } catch (error) {
      console.error('Get history error:', error);
      res.status(500).json({ error: 'Failed to get chat history' });
    }
  };

  clearHistory = async (req: Request, res: Response) => {
    try {
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({ error: 'User not authenticated' });
      }

      await this.chatService.clearHistory(userId);
      res.json({ message: 'Chat history cleared successfully' });

    } catch (error) {
      console.error('Clear history error:', error);
      res.status(500).json({ error: 'Failed to clear chat history' });
    }
  };
}