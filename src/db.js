import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

// Paste your project values. Use the publishable (anon) key, never the secret key.
export const URL = 'https://izfmgbtgnjtwkmptbbxr.supabase.co';
export const KEY = 'sb_publishable_xOAFSLdXn546lwgFVeGMcA_pE0t6huB';

export const supabase = createClient(URL, KEY, {
  auth: { storage: AsyncStorage, autoRefreshToken: true, persistSession: true, detectSessionInUrl: false },
});
