import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { serverEnv } from "@/lib/env";
import { createPublicClient } from "@/lib/supabase/public";
import { resolvePaletteKey, type PaletteKey } from "@/theme/palettes";
import type { Json } from "@/types/database";
import { CACHE_TAGS, PUBLIC_REVALIDATE_SECONDS } from "./cache-tags";
import { imageUrl } from "./images";
import { DEMO_SETTINGS, isDemoContentEnabled } from "./demo-content";

export type PublicSettings = {
  palette: PaletteKey;
  announcement: string | null;
  /** International format without "+", e.g. 919800000000. */
  whatsappNumber: string | null;
  batch: { number: string | null; churnedOn: string | null };
  contact: { phone: string | null; email: string | null; address: string | null };
  fssaiLicence: string | null;
  /** Hero photo URL from the `hero_image` setting, or null for the default photo. */
  heroImage: string | null;
  /** Registered business name, for the footer and policies. */
  legalName: string | null;
  /** Optional story text and founder quote for the home page. */
  story: { body: string | null; quote: string | null; quoteBy: string | null };
  /** Delivery facts used on product pages and the shipping policy. */
  delivery: { areas: string | null; timeline: string | null; charges: string | null };
};

function asString(value: Json | undefined): string | null {
  return typeof value === "string" && value.trim() ? value : null;
}

function asObject(value: Json | undefined): Record<string, Json> {
  return value && typeof value === "object" && !Array.isArray(value) ? value : {};
}

/** Builds settings from `settings` rows, falling back to safe defaults. */
export function toPublicSettings(
  rows: { key: string; value: Json }[],
  fallbackPalette: PaletteKey | undefined,
): PublicSettings {
  const byKey = new Map(rows.map((row) => [row.key, row.value]));
  const batch = asObject(byKey.get("batch"));
  const contact = asObject(byKey.get("contact"));
  const whatsapp = asString(byKey.get("whatsapp_number"));
  const story = asObject(byKey.get("story"));
  const delivery = asObject(byKey.get("delivery"));
  return {
    palette: resolvePaletteKey(asString(byKey.get("palette")) ?? fallbackPalette),
    announcement: asString(byKey.get("announcement")),
    whatsappNumber: whatsapp && /^\d{10,15}$/.test(whatsapp) ? whatsapp : null,
    batch: {
      number: asString(batch.number),
      churnedOn: asString(batch.churned_on),
    },
    contact: {
      phone: asString(contact.phone),
      email: asString(contact.email),
      address: asString(contact.address),
    },
    fssaiLicence: asString(byKey.get("fssai_licence")),
    heroImage: imageUrl(asString(byKey.get("hero_image"))),
    legalName: asString(byKey.get("legal_name")),
    story: {
      body: asString(story.body),
      quote: asString(story.quote),
      quoteBy: asString(story.quote_by),
    },
    delivery: {
      areas: asString(delivery.areas),
      timeline: asString(delivery.timeline),
      charges: asString(delivery.charges),
    },
  };
}

/**
 * Public site settings, cached and shared by every visitor. Never throws:
 * if Supabase is unreachable the site still renders with defaults.
 */
export async function getPublicSettings(): Promise<PublicSettings> {
  "use cache";
  cacheTag(CACHE_TAGS.settings);
  cacheLife({ revalidate: PUBLIC_REVALIDATE_SECONDS });

  const fallbackPalette = serverEnv().DEFAULT_PALETTE;
  const supabase = createPublicClient();
  if (!supabase) {
    const base = toPublicSettings([], fallbackPalette);
    return isDemoContentEnabled() ? { ...base, ...DEMO_SETTINGS } : base;
  }

  const { data, error } = await supabase.from("settings").select("key, value");
  if (error) {
    console.error("Could not load settings:", error.message);
    return toPublicSettings([], fallbackPalette);
  }
  return toPublicSettings(data, fallbackPalette);
}
