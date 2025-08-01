import { supabase } from '../config/supabase';
import { QlooService } from './QlooService';

export class RecommendationService {
  private qlooService: QlooService;

  constructor() {
    this.qlooService = new QlooService();
  }

  async generateRecommendations(userId: string, category: string, location?: any, preferences?: string[]) {
    try {
      // Get user profile for cultural context
      const { data: userProfile } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      // Generate recommendations using Qloo service
      const recommendations = await this.qlooService.getRecommendations(
        category,
        preferences || userProfile?.cultural_preferences || [],
        location
      );

      // Save recommendations to database
      const savedRecommendations = await Promise.all(
        recommendations.map(async (rec: any) => {
          const { data, error } = await supabase
            .from('recommendations')
            .insert({
              user_id: userId,
              title: rec.name,
              type: rec.type,
              category,
              description: rec.description || `Great ${category} recommendation for you`,
              sustainability_score: rec.sustainability_score || 85,
              cultural_match: rec.cultural_match || 0.9,
              location: rec.distance || location?.city || '',
              highlights: rec.highlights || [],
              reason: rec.user_specific_reason || 'Matches your preferences'
            })
            .select()
            .single();

          return data;
        })
      );

      return savedRecommendations.filter(Boolean);

    } catch (error) {
      console.error('Generate recommendations error:', error);
      // Return fallback recommendations
      return this.getFallbackRecommendations(userId, category);
    }
  }

  async getSavedRecommendations(userId: string) {
    const { data, error } = await supabase
      .from('recommendations')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  }

  async saveRecommendation(recommendationId: string, userId: string) {
    // This could be used to mark recommendations as favorites
    // For now, recommendations are automatically saved when generated
    return { success: true };
  }

  private async getFallbackRecommendations(userId: string, category: string) {
    const fallbackRecs = [
      {
        title: 'Local Farmers Market',
        type: 'location',
        category,
        description: 'Support local farmers and reduce food miles',
        sustainability_score: 95,
        cultural_match: 0.85,
        location: 'Near you',
        highlights: ['Local produce', 'Zero packaging', 'Community support'],
        reason: 'Great for sustainable shopping'
      },
      {
        title: 'Bike Share Program',
        type: 'service',
        category,
        description: 'Eco-friendly transportation option',
        sustainability_score: 90,
        cultural_match: 0.8,
        location: 'City-wide',
        highlights: ['Zero emissions', 'Health benefits', 'Cost effective'],
        reason: 'Perfect for sustainable transport'
      }
    ];

    // Save fallback recommendations
    const savedRecs = await Promise.all(
      fallbackRecs.map(async (rec) => {
        const { data, error } = await supabase
          .from('recommendations')
          .insert({
            user_id: userId,
            ...rec
          })
          .select()
          .single();

        return data;
      })
    );

    return savedRecs.filter(Boolean);
  }
}