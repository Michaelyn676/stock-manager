// Paste your own values between the quotes
const SUPABASE_URL = "https://bzejxkwxtphtmmwrsmti.supabase.co";
const SUPABASE_KEY = "sb_publishable_lSRvOQIkZvSiF6NybNP9pw_Wiinx-Zb";

// One connection that every page will use
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
