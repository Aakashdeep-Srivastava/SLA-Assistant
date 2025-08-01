import { supabase } from '../lib/supabase';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

class ApiService {
  private async getAuthHeaders() {
    const { data: { session } } = await supabase.auth.getSession();
    
    return {
      'Content-Type': 'application/json',
      ...(session?.access_token && {
        'Authorization': `Bearer ${session.access_token}`
      })
    };
  }

  // Auth endpoints
  async register(email: string, password: string, name: string, location?: string, cultural_preferences?: string[], sustainability_level?: number) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        email,
        password,
        name,
        location: location || '',
        cultural_preferences: cultural_preferences || [],
        sustainability_level: sustainability_level || 1
      })
    });
  }

  async login(email: string, password: string) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  }

  async logout() {
    return this.request('/auth/logout', {
      method: 'POST'
    });
  }

  // Chat endpoints
  async sendMessage(message: string, context?: any) {
    return this.request('/chat/message', {
      method: 'POST',
      body: JSON.stringify({ message, context })
    });
  }

  // Habit endpoints
  async getHabits() {
    return this.request('/habits');
  }

  async createHabit(title: string, category: string, frequency: string, target?: number, color?: string) {
    return this.request('/habits', {
      method: 'POST',
      body: JSON.stringify({
        title,
        category,
        frequency,
        target: target || 1,
        color: color || '#10B981'
      })
    });
  }

  async updateHabit(habitId: string, updates: any) {
    return this.request(`/habits/${habitId}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
  }

  async deleteHabit(habitId: string) {
    return this.request(`/habits/${habitId}`, {
      method: 'DELETE'
    });
  }

  async completeHabit(habitId: string) {
    return this.request(`/habits/${habitId}/complete`, {
      method: 'POST'
    });
  }

  // Recommendation endpoints
  async getRecommendations(category: string, location?: any, preferences?: string[]) {
    return this.request('/recommendations', {
      method: 'POST',
      body: JSON.stringify({
        category,
        location,
        preferences
      })
    });
  }

  async getSavedRecommendations() {
    return this.request('/recommendations');
  }

  async saveRecommendation(recommendationId: string) {
    return this.request(`/recommendations/${recommendationId}/save`, {
      method: 'POST'
    });
  }

  // User endpoints
  async getUserProfile() {
    return this.request('/user/profile');
  }

  async updateUserProfile(updates: any) {
    return this.request('/user/profile', {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
  }

  async getUserStats() {
    return this.request('/user/stats');
  }

  private async request(endpoint: string, options: RequestInit = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const headers = await this.getAuthHeaders();

    const response = await fetch(url, {
      ...options,
      headers: {
        ...headers,
        ...options.headers
      }
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: response.statusText }));
      throw new Error(errorData.error || `API request failed: ${response.statusText}`);
    }

    return response.json();
  }
}

export const apiService = new ApiService();