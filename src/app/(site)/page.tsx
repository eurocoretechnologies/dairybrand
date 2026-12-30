import { BannerSlideshow } from "@/components/home/banner-slideshow";
import {
  CategoryStrip,
  FaqSection,
  Hero,
  OrderingSteps,
  PromiseSection,
  ReviewsSection,
  StorySection,
} from "@/components/home/sections";
import { ShopGrid } from "@/components/home/shop-grid";
import { JsonLd } from "@/components/json-ld";
import { ProductCard } from "@/components/product/product-card";
import { Container, Eyebrow, SectionHeading } from "@/components/ui";
import { BRAND, HERO } from "@/content/site";
import { getLiveBanners, getPublishedReviews, summarizeReviews } from "@/lib/data/content";
import { getProducts } from "@/lib/data/products";
import { getPublicSettings } from "@/lib/data/settings";
import { publicEnv } from "@/lib/env";

export default async function HomePage() {
  const [settings, products, banners, reviews] = await Promise.all([
    getPublicSettings(),
    getProducts(),
    getLiveBanners(),
    getPublishedReviews(),
  ]);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: BRAND.name,
          url: publicEnv.NEXT_PUBLIC_SITE_URL,
          ...(settings.contact.email && { email: settings.contact.email }),
          ...(settings.contact.phone && { telephone: settings.contact.phone }),
        }}
      />
      <Hero
        batch={settings.batch}
        image={{ src: settings.heroImage ?? HERO.image.src, alt: HERO.image.alt }}
      />
      <BannerSlideshow banners={banners} />
      <CategoryStrip categories={[...new Set(products.map((p) => p.category))]} />

      <section id="shop" aria-labelledby="shop-heading" className="scroll-mt-24">
        <Container className="py-[clamp(64px,8vw,120px)]">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <Eyebrow className="text-muted">From our dairy</Eyebrow>
              <SectionHeading id="shop-heading" className="mt-3.5 text-primary">
                Pure ghee,
                <br />
                at your door.
              </SectionHeading>
            </div>
            <p className="max-w-[380px] leading-relaxed">
              We make in small quantities. Add what you like — we&apos;ll confirm availability and
              delivery with you.
            </p>
          </div>
          {products.length > 0 ? (
            <ShopGrid
              items={products.map((product, i) => ({
                id: product.id,
                category: product.category,
                card: <ProductCard product={product} index={i} />,
              }))}
            />
          ) : (
            <p className="mt-10 rounded-2xl border border-line bg-surface p-6 text-muted">
              Our products will be listed here soon.
            </p>
          )}
        </Container>
      </section>

      <PromiseSection />
      <StorySection image={HERO.image} story={settings.story} />
      <ReviewsSection reviews={reviews} summary={summarizeReviews(reviews)} />
      <OrderingSteps />
      <FaqSection />
    </>
  );
}
