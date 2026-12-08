import { describe, expect, it, vi } from "vitest";

vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://abc.supabase.co");
vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "anon");
const { imageUrl } = await import("./images");

describe("imageUrl", () => {
  it("keeps bundled paths and https URLs", () => {
    expect(imageUrl("/images/buffalo-ghee-hero.webp")).toBe("/images/buffalo-ghee-hero.webp");
    expect(imageUrl("https://abc.supabase.co/x.png")).toBe("https://abc.supabase.co/x.png");
  });

  it("maps Storage paths to the public bucket URL", () => {
    expect(imageUrl("ghee/hero shot.webp")).toBe(
      "https://abc.supabase.co/storage/v1/object/public/product-images/ghee/hero%20shot.webp",
    );
  });

  it("ignores blanks and protocol-relative or insecure URLs", () => {
    expect(imageUrl("  ")).toBeNull();
    expect(imageUrl(null)).toBeNull();
    expect(imageUrl("//evil.example/x.png")).toContain("/product-images/evil.example/x.png");
    expect(imageUrl("http://insecure.example/x.png")).toContain("/product-images/");
  });
});
