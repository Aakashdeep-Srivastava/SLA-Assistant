import { supabase } from '../config/supabase';

export class UserService {
  async getUserProfile(userId: string) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) throw error;
    return data;
  }

  async updateUserProfile(userId: string, updates: any) {
    const { data, error } = await supabase
      .from('users')
      .update({
        ...updates,
        updated_at: new Date().toISOString()
      })
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async getUserStats(userId: string) {
    // Get habit stats
    const { data: habits } = await supabase
      .from('habits')
      .select('co2_saved, water_saved, waste_diverted, streak')
      .eq('user_id', userId);

    // Get total recommendations
    const { count: recommendationCount } = await supabase
      .from('recommendations')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId);

    // Get chat message count
    const { count: messageCount } = await supabase
      .from('chat_messages')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId);

    const totalImpact = habits?.reduce((acc, habit) => ({
      co2_saved: acc.co2_saved + (habit.co2_saved || 0),
      water_saved: acc.water_saved + (habit.water_saved || 0),
      waste_diverted: acc.waste_diverted + (habit.waste_diverted || 0)
    }), { co2_saved: 0, water_saved: 0, waste_diverted: 0 }) || { co2_saved: 0, water_saved: 0, waste_diverted: 0 };

    const longestStreak = Math.max(...(habits?.map(h => h.streak) || [0]));

    return {
      totalHabits: habits?.length || 0,
      totalRecommendations: recommendationCount || 0,
      totalMessages: messageCount || 0,
      longestStreak,
      totalImpact
    };
  }
}