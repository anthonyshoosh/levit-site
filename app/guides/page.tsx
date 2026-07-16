import type { Metadata } from "next"
import Link from "next/link"
import { SeoArticle } from "@/components/levit/seo-article"
import { BreadcrumbJsonLd } from "@/components/levit/json-ld"
import { guides } from "@/lib/guides"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Jewelry Guides from a Massapequa Park Jeweler",
  description: `Practical jewelry guides from ${siteConfig.name} — engagement rings, repairs, custom design, appraisals, and care tips for Long Island shoppers.`,
  alternates: { canonical: "/guides" },
  openGraph: {
    title: `Jewelry Guides | ${siteConfig.name}`,
    description:
      "Clear, practical advice on engagement rings, repairs, custom jewelry, appraisals, and care — from a family jeweler in Massapequa Park.",
  },
}

export default function GuidesIndexPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
        ]}
      />
      <SeoArticle
        title="Jewelry guides"
        intro="Practical answers from a family jeweler in Massapequa Park — written for real shoppers, not generic internet tips."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guides" },
        ]}
        related={[
          { href: "/faq", label: "FAQ" },
          { href: "/visit", label: "Visit the store" },
          { href: "/engagement-rings", label: "Engagement rings" },
          { href: "/jewelry-repair", label: "Jewelry repair" },
        ]}
      >
        <ul className="!list-none !pl-0 space-y-6">
          {guides.map((guide) => (
            <li key={guide.slug} className="border-b border-border/40 pb-6 last:border-0">
              <Link
                href={guide.href}
                className="font-serif text-2xl text-foreground no-underline hover:text-primary site-transition"
              >
                {guide.title}
              </Link>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                {guide.description}
              </p>
            </li>
          ))}
        </ul>
      </SeoArticle>
    </>
  )
}
