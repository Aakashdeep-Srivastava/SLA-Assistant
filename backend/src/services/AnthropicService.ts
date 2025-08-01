import Anthropic from '@anthropic-ai/sdk';
import { config } from '../config/environment';

export class AnthropicService {
  private client: Anthropic;

  constructor() {
    this.client = new Anthropic({
      apiKey: config.anthropicApiKey,
    });
  }

  async generateResponse(message: string, userProfile: any, context?: any) {
    try {
      const systemPrompt = this.buildSystemPrompt(userProfile, context);
      
      const response = await this.client.messages.create({
        model: 'claude-3-sonnet-20240229',
        max_tokens: 1000,
        temperature: 0.7,
        system: systemPrompt,
        messages: [
          {
            role: 'user',
            content: message
          }
        ]
      });

      const text = response.content[0].type === 'text' ? response.content[0].text : '';
      
      return {
        text,
        actions: this.extractActions(text),
        culturalInsights: this.generateCulturalInsights(userProfile, message)
      };
    } catch (error) {
      console.error('Anthropic API error:', error);
      return {
        text: "I'm sorry, I'm having trouble processing your request right now. Please try again later.",
        actions: [],
        culturalInsights: null
      };
    }
  }

  private buildSystemPrompt(userProfile: any, context?: any): string {
    const location = userProfile?.location || 'your area';
    const preferences = userProfile?.cultural_preferences || [];
    const sustainabilityLevel = userProfile?.sustainability_level || 1;

    return `You are an AI sustainability coach that provides personalized, culturally-relevant advice. 

User Context:
- Location: ${location}
- Cultural preferences: ${preferences.join(', ') || 'Not specified'}
- Sustainability level: ${sustainabilityLevel}/5
- Previous context: ${context?.previousTopics?.join(', ') || 'None'}

Guidelines:
1. Provide actionable, specific advice
2. Consider cultural context and preferences
3. Match the user's sustainability level (1=beginner, 5=expert)
4. Be encouraging and supportive
5. Include local recommendations when possible
6. Keep responses concise but helpful

Respond in a friendly, encouraging tone with practical steps the user can take.`;
  }

  private extractActions(text: string): any[] {
    // Simple action extraction - in production, this would be more sophisticated
    const actions = [];
    
    if (text.includes('visit') || text.includes('check out')) {
      actions.push({
        type: 'visit_location',
        title: 'Find Local Options',
        metadata: { type: 'location_search' }
      });
    }
    
    if (text.includes('track') || text.includes('habit')) {
      actions.push({
        type: 'create_habit',
        title: 'Track This Habit',
        metadata: { type: 'habit_creation' }
      });
    }

    return actions;
  }

  private generateCulturalInsights(userProfile: any, message: string) {
    const preferences = userProfile?.cultural_preferences || [];
    
    return {
      matchedPreferences: preferences.slice(0, 3),
      confidence: 0.85,
      culturalContext: `Based on your preferences for ${preferences.join(', ')}`
    };
  }
}