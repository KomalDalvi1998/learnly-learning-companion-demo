import type { SupabaseClient } from "@supabase/supabase-js";
import { supabase as cloudClient } from "@/integrations/supabase/client";

// Preserve the source's flexible record mappers while using Cloud's managed client.
export const supabase: SupabaseClient = cloudClient;
export const supabaseConfigured = Boolean(import.meta.env["VITE_SUPABASE_URL"] && import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"]);
