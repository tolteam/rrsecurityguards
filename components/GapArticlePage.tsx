import { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import HeroWithForm from "@/components/HeroWithForm";
import type { GapArticle } from "@/data/gap-articles";

const BASE_URL = "https://www.rrsecurityguards.com";
const ORG = "Rapid Response Security Guards";

export function gapMetadata(a: GapArticle): Metadata {
  return {
    ...buildPageMetadata({
      title: a.title,
      description: a.metaDescription,
      path: a.path,
      keywords: [a.focusKeyword, ...a.tags],
    }),
    title: { absolute: a.title },
    openGraph: {
      type: "article",
      locale: "en_US",
      url: `${BASE_URL}${a.path}`,
      siteName: ORG,
      title: a.title,
      description: a.metaDescription,
      publishedTime: a.datePublished,
    },
  };
}

const BODY_CLASSES = [
  "text-gray-700 text-lg leading-relaxed break-words",
  "[&_h2]:text-3xl [&_h2]:font-bold [&_h2]:text-dark [&_h2]:mt-12 [&_h2]:mb-4",
  "[&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-dark [&_h3]:mt-8 [&_h3]:mb-2",
  "[&_p]:mb-5",
  "[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_ul]:space-y-2",
  "[&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-6 [&_ol]:space-y-2",
  "[&_a]:text-primary [&_a]:underline [&_a]:font-medium",
  "[&_strong]:text-dark",
  "[&_table]:w-full [&_table]:mb-6 [&_table]:text-base [&_table]:border-collapse",
  "[&_th]:text-left [&_th]:bg-surface [&_th]:p-3 [&_th]:border [&_th]:border-gray-200",
  "[&_td]:p-3 [&_td]:border [&_td]:border-gray-200 [&_td]:align-top",
].join(" ");

export default function GapArticlePage({ article: a }: { article: GapArticle }) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: a.h1,
      description: a.metaDescription,
      datePublished: a.datePublished,
      dateModified: a.datePublished,
      mainEntityOfPage: `${BASE_URL}${a.path}`,
      author: { "@type": "Organization", name: ORG },
      publisher: { "@type": "Organization", name: ORG, url: BASE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: a.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
        { "@type": "ListItem", position: 2, name: "Services", item: `${BASE_URL}/services` },
        { "@type": "ListItem", position: 3, name: a.hubName, item: `${BASE_URL}/services/${a.hubSlug}` },
        { "@type": "ListItem", position: 4, name: a.h1, item: `${BASE_URL}${a.path}` },
      ],
    },
  ];

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroWithForm title={a.h1} subtitle={a.metaDescription} badge={a.badge} />
      <section className="section bg-white">
        <div className="container max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services" className="hover:text-primary">Services</Link>
            <span className="mx-2">/</span>
            <Link href={`/services/${a.hubSlug}`} className="hover:text-primary">{a.hubName}</Link>
            <span className="mx-2">/</span>
            <span className="text-dark">{a.h1}</span>
          </nav>
          <article className={BODY_CLASSES} dangerouslySetInnerHTML={{ __html: a.contentHtml }} />
        </div>
      </section>
      <section className="section bg-primary text-white text-center">
        <div className="container max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{a.ctaHeading}</h2>
          <p className="text-xl mb-8 opacity-90">{a.ctaText}</p>
          <Link href="#hero" className="btn bg-dark text-white hover:bg-black border-none text-xl px-10 py-5 rounded-full">
            Request a Free Quote
          </Link>
        </div>
      </section>
    </main>
  );
}
