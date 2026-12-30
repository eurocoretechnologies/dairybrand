import type { Metadata, Viewport } from "next";
import { Manrope, Tiro_Devanagari_Hindi, Young_Serif } from "next/font/google";
import { PalettePreview } from "@/components/palette-preview";
import { BRAND } from "@/content/site";
import { getPublicSettings } from "@/lib/data/settings";
import { publicEnv } from "@/lib/env";
import { PALETTES, paletteCss } from "@/theme/palettes";
import "./globals.css";

const youngSerif = Young_Serif({
  variable: "--font-young-serif",
  weight: "400",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const tiroDeva = Tiro_Devanagari_Hindi({
  variable: "--font-tiro-deva",
  weight: "400",
  subsets: ["devanagari", "latin"],
});

const description =
  "Pure buffalo ghee from Kisna: 100% pure, farm fresh, no preservatives. Order online and we confirm on WhatsApp.";

export const metadata: Metadata = {
  metadataBase: new URL(publicEnv.NEXT_PUBLIC_SITE_URL),
  title: {
    default: `${BRAND.name} — pure ghee and milk products`,
    template: `%s · ${BRAND.name}`,
  },
  description,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: BRAND.name,
    description,
  },
  twitter: { card: "summary_large_image" },
  // Google Search Console "HTML tag" verification, if that method is used.
  ...(process.env.GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  }),
};

export async function generateViewport(): Promise<Viewport> {
  const { palette } = await getPublicSettings();
  return { themeColor: PALETTES[palette].colors.primary };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const settings = await getPublicSettings();

  return (
    <html
      lang="en-IN"
      data-palette={settings.palette}
      className={`${youngSerif.variable} ${manrope.variable} ${tiroDeva.variable} h-full scroll-smooth antialiased`}
    >
      <head>
        {/* All palettes ship together so switching needs no extra request. */}
        <style>{paletteCss()}</style>
      </head>
      <body className="flex min-h-full flex-col bg-ground text-ink">
        {children}
        {publicEnv.NEXT_PUBLIC_ALLOW_PALETTE_PREVIEW && (
          <PalettePreview livePalette={settings.palette} />
        )}
      </body>
    </html>
  );
}
