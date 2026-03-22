import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ygoxjlqwpoqqkjfjfciy.supabase.co";
const supabaseAnonKey = "TA_CLE";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
