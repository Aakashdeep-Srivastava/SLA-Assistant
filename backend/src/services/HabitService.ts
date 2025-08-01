import { supabase } from '../config/supabase';

export class HabitService {
  async getUserHabits(userId: string) {
    const { data, error } = await supabase
      .from('habits')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  }

  async createHabit(habitData: any) {
    const { data, error } = await supabase
      .from('habits')
      .insert(habitData)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async updateHabit(habitId: string, userId: string, updates: any) {
    const { data, error } = await supabase
      .from('habits')
      .update(updates)
      .eq('id', habitId)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async deleteHabit(habitId: string, userId: string) {
    const { error } = await supabase
      .from('habits')
      .delete()
      .eq('id', habitId)
      .eq('user_id', userId);

    if (error) throw error;
  }

  async completeHabit(habitId: string, userId: string) {
    // Get current habit
    const { data: habit, error: getError } = await supabase
      .from('habits')
      .select('*')
      .eq('id', habitId)
      .eq('user_id', userId)
      .single();

    if (getError) throw getError;

    // Update completion count and streak
    const { data, error } = await supabase
      .from('habits')
      .update({
        completed: habit.completed + 1,
        streak: habit.streak + 1
      })
      .eq('id', habitId)
      .eq('user_id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async getUserStats(userId: string) {
    const { data: habits, error } = await supabase
      .from('habits')
      .select('co2_saved, water_saved, waste_diverted')
      .eq('user_id', userId);

    if (error) throw error;

    const stats = habits.reduce((acc, habit) => ({
      co2_saved: acc.co2_saved + (habit.co2_saved || 0),
      water_saved: acc.water_saved + (habit.water_saved || 0),
      waste_diverted: acc.waste_diverted + (habit.waste_diverted || 0)
    }), { co2_saved: 0, water_saved: 0, waste_diverted: 0 });

    return stats;
  }
}