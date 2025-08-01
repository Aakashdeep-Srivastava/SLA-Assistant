import { Request, Response } from 'express';
import { RecommendationService } from '../services/RecommendationService';
import { AuthRequest } from '../middleware/auth';

export class RecommendationController {
  private recommendationService: RecommendationService;

  constructor() {
    this.recommendationService = new RecommendationService();
  }

  getRecommendations = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(401).json({ error: 'User not authenticated' });
      }

      const { category, location, preferences } = req.body;
      
      const recommendations = await this.recommendationService.generateRecommendations(
        userId,
        category,
        location,
        preferences
      );

      res.json({
        recommendations,
        generated_at: new Date().toISOString()
      });

    } catch (error) {
      console.error('Get recommendations error:', error);
      res.status(500).json({ error: 'Failed to get recommendations' });
    }
  };

  getSavedRecommendations = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(401).json({ error: 'User not authenticated' });
      }

      const recommendations = await this.recommendationService.getSavedRecommendations(userId);

      res.json({ recommendations });

    } catch (error) {
      console.error('Get saved recommendations error:', error);
      res.status(500).json({ error: 'Failed to get saved recommendations' });
    }
  };

  saveRecommendation = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      const recommendationId = req.params.id;

      if (!userId) {
        return res.status(401).json({ error: 'User not authenticated' });
      }

      await this.recommendationService.saveRecommendation(recommendationId, userId);

      res.json({ message: 'Recommendation saved successfully' });

    } catch (error) {
      console.error('Save recommendation error:', error);
      res.status(500).json({ error: 'Failed to save recommendation' });
    }
  };
}