import { supabase } from '../lib/supabase';
import { User } from '../types';

export class AuthService {
  async signUp(email: string, password: string, userData: Partial<User>) {
    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (authError) throw authError;

      if (authData.user) {
        // Create user profile
        const { error: profileError } = await supabase
          .from('users')
          .insert({
            id: authData.user.id,
            email: authData.user.email!,
            name: userData.name || 'New User',
            location: userData.location || 'Unknown',
            cultural_preferences: userData.preferences?.culturalPreferences || [],
            sustainability_level: userData.preferences?.sustainabilityLevel || 1,
          });

        if (profileError) throw profileError;
      }

      return { user: authData.user, error: null };
    } catch (error) {
      return { user: null, error };
    }
  }

  async signIn(email: string, password: string) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      return { user: data.user, error: null };
    } catch (error) {
      return { user: null, error };
    }
  }

  async signOut() {
    const { error } = await supabase.auth.signOut();
    return { error };
  }

  async getCurrentUser() {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (user) {
      const { data: profile } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();

      if (profile) {
        return {
          id: profile.id,
          name: profile.name,
          email: profile.email,
          location: profile.location,
          avatar: profile.avatar_url || 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop',
          preferences: {
            categories: ['food', 'transportation', 'energy', 'waste'],
            sustainabilityLevel: profile.sustainability_level,
            culturalPreferences: profile.cultural_preferences,
          },
          joinedAt: profile.created_at,
        };
      }
    }

    return null;
  }

  onAuthStateChange(callback: (user: any) => void) {
    return supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const user = await this.getCurrentUser();
        callback(user);
      } else {
        callback(null);
      }
    });
  }
}

export const authService = new AuthService();