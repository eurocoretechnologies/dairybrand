import { publicEnv } from "@/lib/env";

export const PRODUCT_IMAGE_BUCKET = "product-images";

/**
 * Turns an image reference from the database into a URL:
 * - "https://…" is used as is,
 * - "/images/…" is a file bundled with the site (public/images),
 * - anything else is a path in the product-images Storage bucket.
 */
export function imageUrl(path: string | null | undefined): string | null {
  const value = path?.trim();
  if (!value) return null;
  if (/^https:\/\//i.test(value)) return value;
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  const base = publicEnv.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const clean = value.replace(/^\/+/, "").split("/").map(encodeURIComponent).join("/");
  return `${base}/storage/v1/object/public/${PRODUCT_IMAGE_BUCKET}/${clean}`;
}
