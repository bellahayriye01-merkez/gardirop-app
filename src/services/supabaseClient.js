import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// If the user hasn't replaced the placeholder in .env, fallback to a valid URL structure
const validUrl = (supabaseUrl && supabaseUrl.startsWith('http')) ? supabaseUrl : 'https://placeholder.supabase.co';
const validKey = supabaseAnonKey && supabaseAnonKey !== 'YOUR_SUPABASE_ANON_KEY_HERE' ? supabaseAnonKey : 'placeholder-key';

// Create a single supabase client for interacting with your database
export const supabase = createClient(validUrl, validKey);
