import { Request, Response } from 'express';
import { HabitService } from '../services/HabitService';
import { AuthRequest } from '../middleware/auth';

export class HabitController {
  private habitService: HabitService;

  constructor() {
    this.habitService = new HabitService();
  }

  getHabits = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(401).json({ error: 'User not authenticated' });
      }

      const habits = await this.habitService.getUserHabits(userId);
      const stats = await this.habitService.getUserStats(userId);

      res.json({
        habits,
        stats
      });

    } catch (error) {
      console.error('Get habits error:', error);
      res.status(500).json({ error: 'Failed to get habits' });
    }
  };

  createHabit = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      if (!userId) {
        return res.status(401).json({ error: 'User not authenticated' });
      }

      const habitData = { ...req.body, user_id: userId };
      const habit = await this.habitService.createHabit(habitData);

      res.status(201).json({
        message: 'Habit created successfully',
        habit
      });

    } catch (error) {
      console.error('Create habit error:', error);
      res.status(500).json({ error: 'Failed to create habit' });
    }
  };

  updateHabit = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      const habitId = req.params.id;

      if (!userId) {
        return res.status(401).json({ error: 'User not authenticated' });
      }

      const habit = await this.habitService.updateHabit(habitId, userId, req.body);

      res.json({
        message: 'Habit updated successfully',
        habit
      });

    } catch (error) {
      console.error('Update habit error:', error);
      res.status(500).json({ error: 'Failed to update habit' });
    }
  };

  deleteHabit = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      const habitId = req.params.id;

      if (!userId) {
        return res.status(401).json({ error: 'User not authenticated' });
      }

      await this.habitService.deleteHabit(habitId, userId);

      res.json({ message: 'Habit deleted successfully' });

    } catch (error) {
      console.error('Delete habit error:', error);
      res.status(500).json({ error: 'Failed to delete habit' });
    }
  };

  completeHabit = async (req: AuthRequest, res: Response) => {
    try {
      const userId = req.user?.id;
      const habitId = req.params.id;

      if (!userId) {
        return res.status(401).json({ error: 'User not authenticated' });
      }

      const habit = await this.habitService.completeHabit(habitId, userId);

      res.json({
        message: 'Habit completed successfully',
        habit
      });

    } catch (error) {
      console.error('Complete habit error:', error);
      res.status(500).json({ error: 'Failed to complete habit' });
    }
  };
}