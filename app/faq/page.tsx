import type { Metadata } from "next"
import Link from "next/link"
import { SeoArticle } from "@/components/levit/seo-article"
import { FaqSection } from "@/components/levit/faq-section"
import { BreadcrumbJsonLd } from "@/components/levit/json-ld"
import { generalFaqs } from "@/lib/faqs"
import { siteConfig } from "@/lib/site"
import { services } from "@/lib/services"
import { guides } from "@/lib/guides"

export const metadata: Metadata = {
  title: "FAQ — Hours, Repairs, Rings & Visits",
  description: `Answers about ${siteConfig.name} in Massapequa Park — hours, walk-ins, jewelry repair, engagement rings, custom design, and appraisals.`,
  alternates: { canonical: "/faq" },
  openGraph: {
    title: `FAQ | ${siteConfig.name}`,
    description:
      "Common questions about visiting Levit Jewelers in Massapequa Park — hours, repairs, rings, custom work, and appraisals.",
  },
}

export default function FaqPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "FAQ", path: "/faq" },
        ]}
      />
      <SeoArticle
        title="Frequently asked questions"
        intro={`Straight answers about visiting ${siteConfig.name} in Massapequa Park — hours, walk-ins, repairs, engagement rings, custom jewelry, and appraisals.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "FAQ" },
        ]}
        related={[
          { href: "/visit", label: "Visit — hours & directions" },
          ...services.map((s) => ({ href: s.href, label: s.name })),
          { href: "/guides", label: "Jewelry guides" },
        ]}
      >
        <FaqSection faqs={generalFaqs} heading="Common questions" />

        <h2>Learn more</h2>
        <p>
          Looking for deeper detail? Start with our{" "}
          <Link href="/visit">visit page</Link>, browse{" "}
          <Link href="/gallery">the gallery</Link>, or read a guide:
        </p>
        <ul>
          {guides.slice(0, 4).map((guide) => (
            <li key={guide.slug}>
              <Link href={guide.href}>{guide.title}</Link>
            </li>
          ))}
        </ul>
      </SeoArticle>
    </>
  )
}
