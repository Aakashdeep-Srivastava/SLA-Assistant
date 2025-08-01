import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: 3000,
  nodeEnv: 'development',
  
  // Supabase
  supabaseUrl: process.env.SUPABASE_URL || 'https://placeholder.supabase.co',
  supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder-key',
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY || 'placeholder-anon-key',
  
  // AI Services
  anthropicApiKey: process.env.ANTHROPIC_API_KEY || 'placeholder-anthropic-key',
  qlooApiKey: process.env.QLOO_API_KEY || 'placeholder-qloo-key',
  qlooApiUrl: process.env.QLOO_API_URL || 'https://api.qloo.com/v1',
  
  // Security
  jwtSecret: process.env.JWT_SECRET || 'development-jwt-secret',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  
  // Rate Limiting
  rateLimitWindowMs: 900000, // 15 minutes
  rateLimitMaxRequests: 100,
  
  // GCP
  gcpProjectId: process.env.GOOGLE_CLOUD_PROJECT_ID,
  gcpCredentials: process.env.GOOGLE_APPLICATION_CREDENTIALS,
};

// Environment variables are optional for development
// In production, ensure all required variables are set