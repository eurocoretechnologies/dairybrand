import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BRAND, HERO } from "@/content/site";
import { getPublicSettings } from "@/lib/data/settings";
import { PALETTES } from "@/theme/palettes";

export const alt = `${BRAND.name} — ${HERO.titleLines.join(" ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share image (WhatsApp, social): brand text on the live palette, product photo on the right. */
export default async function OpenGraphImage() {
  const { palette } = await getPublicSettings();
  const c = PALETTES[palette].colors;
  const [photo, logo] = await Promise.all([
    readFile(join(process.cwd(), "public/images/og-ghee.jpg")),
    readFile(join(process.cwd(), "public/images/kisna-logo-compact.png")),
  ]);

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: c.ground }}>
      <div
        style={{
          width: 640,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          color: c.primary,
        }}
      >
        <img
          src={`data:image/png;base64,${logo.toString("base64")}`}
          width={180}
          height={145}
          alt=""
        />
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.04 }}>
          <span>{HERO.titleLines[0]}</span>
          <span>{HERO.titleLines[1]}</span>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: c.muted }}>
          {HERO.trustPoints.join("  ·  ")}
        </div>
      </div>
      <img
        src={`data:image/jpeg;base64,${photo.toString("base64")}`}
        width={560}
        height={630}
        alt=""
        style={{ objectFit: "cover" }}
      />
    </div>,
    size,
  );
}
