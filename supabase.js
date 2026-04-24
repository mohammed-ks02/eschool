import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const supabaseUrl = "https://zxirphsgznlgwdfxpoyj.supabase.co";
const supabaseKey = "sb_publishable_4iCgAEptumM2r6ytVnMXPg_5yk9L6Cf";

export const supabase = createClient(supabaseUrl, supabaseKey);