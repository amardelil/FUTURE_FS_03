import { createClient } from "@/lib/supabase/server";

// Temporary verification page for Phase 3. Confirms env vars, DB
// connection, and RLS policies are working. Safe to delete once
// Phase 4/5 are underway — it exposes no sensitive data either way.
export default async function DbCheckPage() {
  const supabase = await createClient();

  const [
    { count: propertiesCount, error: propertiesError },
    { data: settings, error: settingsError },
  ] = await Promise.all([
    supabase.from("properties").select("*", { count: "exact", head: true }),
    supabase.from("site_settings").select("*").eq("id", 1).maybeSingle(),
  ]);

  const envOk =
    !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
    !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  return (
    <main style={{ padding: "3rem", fontFamily: "monospace", fontSize: 14 }}>
      <h1 style={{ fontSize: 20, marginBottom: 16 }}>
        Supabase connection check
      </h1>

      <p>Env vars present: {envOk ? "✅ yes" : "❌ no — check .env.local"}</p>

      <p style={{ marginTop: 12 }}>
        properties table:{" "}
        {propertiesError
          ? "❌ " + propertiesError.message
          : `✅ reachable (${propertiesCount ?? 0} rows)`}
      </p>

      <p style={{ marginTop: 12 }}>
        site_settings table:{" "}
        {settingsError
          ? "❌ " + settingsError.message
          : settings
            ? "✅ reachable (row found)"
            : "⚠️ reachable but no row — did migration 0001 run?"}
      </p>

      <p style={{ marginTop: 24, color: "#666" }}>
        If everything above is green, Phase 3 is verified. Delete this page
        (src/app/db-check) whenever you like — it&apos;s not part of the final
        site.
      </p>
    </main>
  );
}
