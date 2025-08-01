import { Request, Response } from 'express';
import { UserService } from '../services/UserService';
import { AuthRequest } from '../middleware/auth';

export class UserController {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  getProfile = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(401).json({ error: 'User not authenticated' });
      }

      const profile = await this.userService.getUserProfile(userId);

      res.json({ profile });

    } catch (error) {
      console.error('Get profile error:', error);
      res.status(500).json({ error: 'Failed to get user profile' });
    }
  };

  updateProfile = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(401).json({ error: 'User not authenticated' });
      }

      const profile = await this.userService.updateUserProfile(userId, req.body);

      res.json({
        message: 'Profile updated successfully',
        profile
      });

    } catch (error) {
      console.error('Update profile error:', error);
      res.status(500).json({ error: 'Failed to update profile' });
    }
  };

  getStats = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(401).json({ error: 'User not authenticated' });
      }

      const stats = await this.userService.getUserStats(userId);

      res.json({ stats });

    } catch (error) {
      console.error('Get stats error:', error);
      res.status(500).json({ error: 'Failed to get user stats' });
    }
  };
}