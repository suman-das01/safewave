import type { AppEnv } from '@/types/env';

const env = import.meta.env;

export const appEnv: AppEnv = {
  appName: env.VITE_APP_NAME ?? 'SafeWave',
  appEnv: env.VITE_APP_ENV ?? 'development',
  baseUrl: env.VITE_APP_BASE_URL ?? 'http://localhost:5173',
  supabaseUrl: env.VITE_SUPABASE_URL ?? '',
  supabaseAnonKey: env.VITE_SUPABASE_ANON_KEY ?? '',
  mapsProvider: env.VITE_MAPS_PROVIDER ?? 'google',
  googleMapsApiKey: env.VITE_GOOGLE_MAPS_API_KEY ?? '',
  aiProvider: env.VITE_AI_PROVIDER ?? 'openai',
  openAiApiKey: env.VITE_OPENAI_API_KEY ?? '',
  fcmVapidKey: env.VITE_FCM_VAPID_KEY ?? '',
  analyticsEnabled: env.VITE_ANALYTICS_ENABLED === 'true',
};