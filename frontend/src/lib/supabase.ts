import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key-here';

if (!supabaseUrl || !supabaseAnonKey || supabaseUrl === 'https://your-project.supabase.co') {
  console.warn('Supabase environment variables not configured. Using demo mode.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          name: string;
          location: string;
          avatar_url: string | null;
          cultural_preferences: string[];
          sustainability_level: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          name: string;
          location?: string;
          avatar_url?: string | null;
          cultural_preferences?: string[];
          sustainability_level?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          name?: string;
          location?: string;
          avatar_url?: string | null;
          cultural_preferences?: string[];
          sustainability_level?: number;
          updated_at?: string;
        };
      };
      habits: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          category: string;
          frequency: 'daily' | 'weekly' | 'monthly';
          streak: number;
          target: number;
          completed: number;
          co2_saved: number;
          water_saved: number;
          waste_diverted: number;
          color: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          category: string;
          frequency: 'daily' | 'weekly' | 'monthly';
          streak?: number;
          target?: number;
          completed?: number;
          co2_saved?: number;
          water_saved?: number;
          waste_diverted?: number;
          color?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          category?: string;
          frequency?: 'daily' | 'weekly' | 'monthly';
          streak?: number;
          target?: number;
          completed?: number;
          co2_saved?: number;
          water_saved?: number;
          waste_diverted?: number;
          color?: string;
          updated_at?: string;
        };
      };
      chat_messages: {
        Row: {
          id: string;
          user_id: string;
          content: string;
          sender: 'user' | 'ai';
          cultural_insights: any;
          actions: any;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          content: string;
          sender: 'user' | 'ai';
          cultural_insights?: any;
          actions?: any;
          created_at?: string;
        };
        Update: {
          content?: string;
          cultural_insights?: any;
          actions?: any;
        };
      };
      recommendations: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          type: string;
          category: string;
          description: string;
          sustainability_score: number;
          cultural_match: number;
          location: string;
          highlights: string[];
          image_url: string;
          reason: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          type: string;
          category: string;
          description: string;
          sustainability_score: number;
          cultural_match: number;
          location: string;
          highlights: string[];
          image_url: string;
          reason: string;
          created_at?: string;
        };
        Update: {
          title?: string;
          type?: string;
          category?: string;
          description?: string;
          sustainability_score?: number;
          cultural_match?: number;
          location?: string;
          highlights?: string[];
          image_url?: string;
          reason?: string;
        };
      };
    };
  };
}