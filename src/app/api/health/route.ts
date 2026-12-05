import { connection } from "next/server";
import { isDemoContentEnabled } from "@/lib/data/demo-content";
import { isSupabaseConfigured, publicEnv, serverEnv } from "@/lib/env";
import { createPublicClient } from "@/lib/supabase/public";

type Check = { ok: boolean; detail: string };

/** Turns a database error into a plain hint (no keys or data are exposed). */
function hint(code: string | undefined, message: string): string {
  if (code === "42501" || /permission denied/i.test(message)) {
    return "Permission denied: run supabase/migrations/20261205000000_explicit_grants.sql in the Supabase SQL Editor.";
  }
  if (code === "PGRST205" || code === "42P01" || /does not exist|schema cache/i.test(message)) {
    return "Table not found: run the migrations in order in the Supabase SQL Editor.";
  }
  if (/invalid api key|jwt|apikey/i.test(message)) {
    return "Supabase rejected the key: check NEXT_PUBLIC_SUPABASE_ANON_KEY in Vercel, then redeploy.";
  }
  return `Database error${code ? ` ${code}` : ""}. See the Vercel function logs.`;
}

/**
 * Setup check for the site owner and team: GET /api/health.
 * Reports whether each piece is configured and reachable. Never returns
 * keys, customer data or raw error messages.
 */
export async function GET() {
  await connection(); // always run fresh, never cached
  const env = serverEnv();
  const checks: Record<string, Check> = {
    supabaseKeys: {
      ok: isSupabaseConfigured,
      detail: isSupabaseConfigured
        ? `Connected to ${new URL(publicEnv.NEXT_PUBLIC_SUPABASE_URL!).host}`
        : "NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY is missing in this deployment. Add both in Vercel, then redeploy (they are built into the site).",
    },
    serviceRoleKey: {
      ok: Boolean(env.SUPABASE_SERVICE_ROLE_KEY),
      detail: env.SUPABASE_SERVICE_ROLE_KEY
        ? "Set"
        : "SUPABASE_SERVICE_ROLE_KEY is missing: orders cannot be saved.",
    },
    emails: {
      ok: Boolean(env.RESEND_API_KEY && env.EMAIL_FROM),
      detail:
        env.RESEND_API_KEY && env.EMAIL_FROM
          ? "Set"
          : "RESEND_API_KEY or EMAIL_FROM is missing: orders save, but no emails are sent.",
    },
  };

  const supabase = createPublicClient();
  if (supabase) {
    const products = await supabase
      .from("products")
      .select("id, variants:product_variants(id)")
      .returns<{ id: string; variants: { id: string }[] }[]>();
    if (products.error) {
      checks.products = { ok: false, detail: hint(products.error.code, products.error.message) };
    } else {
      const sellable = products.data.filter((p) => p.variants.length > 0).length;
      checks.products = {
        ok: sellable > 0,
        detail:
          sellable > 0
            ? `${sellable} active ${sellable === 1 ? "product" : "products"} with prices`
            : products.data.length > 0
              ? "Products exist but none has a price row in product_variants."
              : "No active products: run supabase/seed.sql or add products (is_active = true).",
      };
    }

    const settings = await supabase.from("settings").select("key");
    checks.settings = settings.error
      ? { ok: false, detail: hint(settings.error.code, settings.error.message) }
      : {
          ok: settings.data.length > 0,
          detail: `${settings.data.length} public settings`,
        };
  }

  const ok = Object.values(checks).every((c) => c.ok);
  return Response.json(
    {
      ok,
      demoContent: !isSupabaseConfigured && isDemoContentEnabled(),
      checks,
      note: "Pages are cached for up to 5 minutes. After fixing something, redeploy or wait 5 minutes and reload twice.",
    },
    { status: ok ? 200 : 503, headers: { "Cache-Control": "no-store" } },
  );
}
