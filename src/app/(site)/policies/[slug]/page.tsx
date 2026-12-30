import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui";
import { POLICIES_UPDATED, policySections } from "@/content/policies";
import { POLICIES, type PolicySlug } from "@/content/site";
import { getPublicSettings } from "@/lib/data/settings";

function isPolicySlug(slug: string): slug is PolicySlug {
  return Object.hasOwn(POLICIES, slug);
}

export function generateStaticParams() {
  return Object.keys(POLICIES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/policies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (!isPolicySlug(slug)) return { title: "Not found" };
  return { title: POLICIES[slug].title, description: POLICIES[slug].summary };
}

/** Policy pages: text from src/content/policies.ts with live business details. */
export default async function PolicyPage({ params }: PageProps<"/policies/[slug]">) {
  const { slug } = await params;
  if (!isPolicySlug(slug)) notFound();
  const policy = POLICIES[slug];
  const settings = await getPublicSettings();
  const sections = policySections(slug, settings);

  return (
    <Container className="max-w-3xl py-[clamp(48px,6vw,96px)]">
      <h1 className="font-display text-[clamp(2.25rem,4vw,3.25rem)] leading-tight text-primary">
        {policy.title}
      </h1>
      <p className="mt-4 text-lg">{policy.summary}</p>
      <p className="mt-2 text-sm text-muted">Last updated {POLICIES_UPDATED}</p>
      <div className="mt-10 flex flex-col gap-8">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-2xl text-primary">{section.heading}</h2>
            {section.paragraphs?.map((p) => (
              <p key={p} className="mt-3 leading-relaxed">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-3 list-disc space-y-1.5 pl-6 leading-relaxed">
                {section.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
            {section.after?.map((p) => (
              <p key={p} className="mt-3 leading-relaxed">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
      <p className="mt-10 rounded-2xl bg-surface p-5 text-sm leading-relaxed">
        Questions about this policy? See the{" "}
        <Link href="/contact" className="text-primary underline">
          contact page
        </Link>
        .
      </p>
      <nav aria-label="Other policies" className="mt-12">
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {Object.entries(POLICIES)
            .filter(([key]) => key !== slug)
            .map(([key, p]) => (
              <li key={key}>
                <Link href={`/policies/${key}`} className="text-primary underline">
                  {p.title}
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </Container>
  );
}
