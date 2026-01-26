// AI response types for MealPilot

export interface Meal {
  name: string;
  description: string;
  calories: number;
  prepTime: string;
  tags: string[];
}

export interface Insight {
  label: string;
  value: string;
  trend: 'up' | 'down' | 'neutral';
}

export interface AIResponse {
  type: 'meal_plan' | 'insight' | 'explanation' | 'conversation';
  title?: string;
  summary: string;
  meals?: Meal[];
  insights?: Insight[];
  explanation?: string;
  followUp?: string[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  response?: AIResponse;
  timestamp: number;
}

export interface UserContext {
  goal?: 'weight_loss' | 'muscle_gain' | 'maintenance' | 'energy';
  cuisine?: string;
  budget?: 'low' | 'medium' | 'high';
  time?: 'quick' | 'moderate' | 'leisurely';
  dietary?: string[];
}

export interface HistoryEntry {
  id: string;
  query: string;
  response: AIResponse;
  timestamp: number;
}
