/// <reference types="vite/client" />

interface ImportMetaEnv {
	readonly VITE_APP_NAME?: string;
	readonly VITE_APP_ENV?: string;
	readonly VITE_APP_BASE_URL?: string;
	readonly VITE_SUPABASE_URL?: string;
	readonly VITE_SUPABASE_ANON_KEY?: string;
	readonly VITE_MAPS_PROVIDER?: string;
	readonly VITE_GOOGLE_MAPS_API_KEY?: string;
	readonly VITE_AI_PROVIDER?: string;
	readonly VITE_OPENAI_API_KEY?: string;
	readonly VITE_FCM_VAPID_KEY?: string;
	readonly VITE_ANALYTICS_ENABLED?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}