import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { useAuth } from '../hooks/useAuth';
import { apiService } from '../services/apiService';
import { User, Habit, Recommendation, ChatMessage, ImpactMetrics } from '../types';

interface AppState {
  user: User | null;
  habits: Habit[];
  recommendations: Recommendation[];
  chatMessages: ChatMessage[];
  impactMetrics: ImpactMetrics;
  isTyping: boolean;
}

type Action =
  | { type: 'SET_USER'; payload: User }
  | { type: 'ADD_HABIT'; payload: Habit }
  | { type: 'UPDATE_HABIT'; payload: { id: string; progress: number } }
  | { type: 'DELETE_HABIT'; payload: string }
  | { type: 'SET_RECOMMENDATIONS'; payload: Recommendation[] }
  | { type: 'ADD_MESSAGE'; payload: ChatMessage }
  | { type: 'SET_TYPING'; payload: boolean }
  | { type: 'UPDATE_IMPACT'; payload: ImpactMetrics };

const initialState: AppState = {
  user: null,
  habits: [],
  recommendations: [],
  chatMessages: [],
  impactMetrics: {
    co2Saved: 0,
    waterSaved: 0,
    wasteDiverted: 0,
    treesEquivalent: 0,
    sustainabilityScore: 0
  },
  isTyping: false
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'ADD_HABIT':
      return { ...state, habits: [...state.habits, action.payload] };
    case 'UPDATE_HABIT':
      return {
        ...state,
        habits: state.habits.map(habit =>
          habit.id === action.payload.id
            ? { ...habit, completed: habit.completed + 1, streak: habit.streak + 1 }
            : habit
        )
      };
    case 'DELETE_HABIT':
      return {
        ...state,
        habits: state.habits.filter(habit => habit.id !== action.payload)
      };
    case 'SET_RECOMMENDATIONS':
      return { ...state, recommendations: action.payload };
    case 'ADD_MESSAGE':
      return { ...state, chatMessages: [...state.chatMessages, action.payload] };
    case 'SET_TYPING':
      return { ...state, isTyping: action.payload };
    case 'UPDATE_IMPACT':
      return { ...state, impactMetrics: action.payload };
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const { user, isAuthenticated } = useAuth();

  // Load user data when authenticated
  React.useEffect(() => {
    if (user) {
      dispatch({ type: 'SET_USER', payload: user });
      loadUserData(user.id);
    }
  }, [user]);

  const loadUserData = async (userId: string) => {
    try {
      // Load habits
      const habits = await apiService.getHabits(userId);
      habits.forEach(habit => {
        dispatch({ type: 'ADD_HABIT', payload: habit });
      });

      // Load chat history
      const messages = await apiService.getChatHistory(userId);
      if (messages.length === 0) {
        // Add welcome message for new users
        const welcomeMessage: ChatMessage = {
          id: '1',
          content: 'Hi! I\'m your sustainability coach. I\'m here to help you live more sustainably based on your personal preferences and cultural context. How can I help you today?',
          sender: 'ai',
          timestamp: new Date(),
          culturalInsights: {
            matchedPreferences: [],
            confidence: 1
          }
        };
        dispatch({ type: 'ADD_MESSAGE', payload: welcomeMessage });
      } else {
        messages.forEach(message => {
          dispatch({ type: 'ADD_MESSAGE', payload: message });
        });
      }

      // Load recommendations
      await apiService.generateRecommendations(userId);
      const recommendations = await apiService.getRecommendations(userId);
      dispatch({ type: 'SET_RECOMMENDATIONS', payload: recommendations });

      // Load impact metrics
      const impact = await apiService.getImpactMetrics(userId);
      dispatch({ type: 'UPDATE_IMPACT', payload: impact });
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  return (
    <AppContext.Provider value={{ state, dispatch, apiService, isAuthenticated }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}