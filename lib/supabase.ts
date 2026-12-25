import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_KEY!;

// for public calls
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// for authenticated calls
export function createClerkSupabaseClient(getToken: () => Promise<string | null>) {
    return createClient(supabaseUrl, supabaseAnonKey, {
        async accessToken() {
            return getToken();
        },
    });
}