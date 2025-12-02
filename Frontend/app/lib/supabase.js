//import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;

const supabseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
if(!supabaseUrl||!supabseAnonKey){
    throw new Error("env not set")
}

export const supabase = createClient(supabaseUrl,supabseAnonKey)