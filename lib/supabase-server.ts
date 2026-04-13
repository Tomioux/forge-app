import { createClient } from "@supabase/supabase-js";

// Client serveur avec service role — pour les webhooks et operations admin
// NE JAMAIS exposer cote client
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);
