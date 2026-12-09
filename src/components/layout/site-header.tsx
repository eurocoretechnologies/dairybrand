import Image from "next/image";
import Link from "next/link";
import { CartButton } from "@/components/cart/cart-drawer";
import { buttonStyles } from "@/components/ui";
import { BRAND, NAV_LINKS } from "@/content/site";
import { MobileMenu } from "./mobile-menu";

/** The Kisna logo (mark, name and tagline). Only on light backgrounds. */
export function LogoImage({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  const { src, width, height } = BRAND.logo.compact;
  return (
    <Image
      src={src}
      alt={`${BRAND.name} — ${BRAND.tagline}`}
      width={width}
      height={height}
      priority={priority}
      className={`h-auto ${className}`}
    />
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center" aria-label={`${BRAND.name} home`}>
      <LogoImage priority className="w-[68px] sm:w-[96px]" />
    </Link>
  );
}

export function SiteHeader({ announcement }: { announcement: string | null }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 bg-primary px-4 py-3 text-on-primary focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      {announcement && (
        <div className="bg-primary px-4 py-2.5 text-center text-[13px] text-on-primary">
          {announcement}
        </div>
      )}
      <header className="sticky top-0 z-40 border-b border-line bg-ground/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-3 py-3 sm:px-10 sm:py-4">
          <div className="flex items-center gap-1">
            <MobileMenu />
            <Logo />
          </div>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-7 text-[15px] font-medium">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="py-3 text-ink hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            <CartButton />
            <Link href="/order" className={`${buttonStyles.primary} min-h-11 px-5 max-sm:hidden`}>
              Place an order
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}
