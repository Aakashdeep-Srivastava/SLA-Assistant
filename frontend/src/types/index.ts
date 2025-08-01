export interface User {
  id: string;
  name: string;
  email: string;
  location: string;
  avatar: string;
  preferences: {
    categories: string[];
    sustainabilityLevel: number;
    culturalPreferences: string[];
  };
  joinedAt: string;
}

export interface Habit {
  id: string;
  title: string;
  category: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  streak: number;
  target: number;
  completed: number;
  impactMetrics: {
    co2Saved: number;
    waterSaved: number;
    wasteDiverted: number;
  };
  createdAt: string;
  color: string;
}

export interface Recommendation {
  id: string;
  title: string;
  type: string;
  category: string;
  description: string;
  sustainabilityScore: number;
  culturalMatch: number;
  location: string;
  highlights: string[];
  image: string;
  reason: string;
}

export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  culturalInsights?: {
    matchedPreferences: string[];
    confidence: number;
  };
  actions?: Array<{
    type: string;
    title: string;
    metadata: any;
  }>;
}

export interface ImpactMetrics {
  co2Saved: number;
  waterSaved: number;
  wasteDiverted: number;
  treesEquivalent: number;
  sustainabilityScore: number;
}