// =============================================================
// Supabase client initialization for Ecstasy Retreat web app
// =============================================================

import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// NOTE:
// - Never hardcode Supabase credentials in source control.
// - `window.__ECSTASY_CONFIG__` should be provided by a non-committed runtime config file.
// - We intentionally support optional `window.ENV` for local tooling compatibility.
const runtimeConfig = window.__ECSTASY_CONFIG__ || window.ENV || {};
const SUPABASE_URL = runtimeConfig.SUPABASE_URL;
const SUPABASE_ANON_KEY = runtimeConfig.SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  // Friendly actionable message for users and developers instead of failing silently.
  const guidance =
    "Supabase is not configured. Add SUPABASE_URL and SUPABASE_ANON_KEY to your local runtime config and refresh the page.";
  console.error(`❌ ${guidance}`);
  alert(guidance);
  throw new Error(guidance);
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
console.log("✅ Supabase connected successfully");
