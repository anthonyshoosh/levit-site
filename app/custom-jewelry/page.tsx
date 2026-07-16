import type { Metadata } from "next"
import Link from "next/link"
import { SeoArticle } from "@/components/levit/seo-article"
import { FaqSection } from "@/components/levit/faq-section"
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/levit/json-ld"
import { customFaqs } from "@/lib/faqs"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Custom Jewelry Design in Massapequa Park, NY",
  description:
    "Custom jewelry design in Massapequa Park — engagement rings, remounts, and one-of-a-kind pieces. Work with Levit Jewelers from idea to finished jewelry.",
  alternates: { canonical: "/custom-jewelry" },
  openGraph: {
    title: "Custom Jewelry | Levit Jewelers — Massapequa Park",
    description:
      "Design a custom ring or remount family stones with a trusted Massapequa Park jeweler.",
  },
}

export default function CustomJewelryPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Custom Jewelry", path: "/custom-jewelry" },
        ]}
      />
      <ServiceJsonLd
        name="Custom Jewelry Design"
        description="Custom jewelry design and remounts in Massapequa Park, NY — including custom engagement rings and heirloom stone resets."
        url="/custom-jewelry"
      />
      <SeoArticle
        title="Custom jewelry design in Massapequa Park"
        intro={`Want a piece that isn’t mass-produced? ${siteConfig.name} helps you design custom jewelry — from engagement rings to remounts — with clear steps, honest timelines, and craftsmanship you can see.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Custom Jewelry" },
        ]}
        related={[
          { href: "/guides/custom-jewelry-process", label: "Custom process step by step" },
          { href: "/engagement-rings", label: "Engagement rings" },
          { href: "/jewelry-repair", label: "Jewelry repair" },
          { href: "/visit", label: "Book a visit" },
        ]}
      >
        <h2>What custom can mean</h2>
        <ul>
          <li>A new engagement ring designed around your ideas</li>
          <li>Remounting diamonds or gemstones from an older piece</li>
          <li>Updating a setting while keeping sentimental stones</li>
          <li>One-of-a-kind gifts and milestone jewelry</li>
        </ul>

        <h2>A simple process</h2>
        <ol>
          <li>
            <strong className="text-foreground font-medium">Talk it through</strong>{" "}
            — style, budget, timeline, and any stones you already own.
          </li>
          <li>
            <strong className="text-foreground font-medium">Refine the design</strong>{" "}
            — we’ll shape the details until it feels right.
          </li>
          <li>
            <strong className="text-foreground font-medium">Craft the piece</strong>{" "}
            — careful work with updates along the way.
          </li>
          <li>
            <strong className="text-foreground font-medium">Pick up & celebrate</strong>{" "}
            — then we’re here for sizing and future care.
          </li>
        </ol>
        <p>
          Full walkthrough:{" "}
          <Link href="/guides/custom-jewelry-process">
            our custom jewelry process
          </Link>
          .
        </p>

        <h2>Custom vs. repair vs. ready-to-wear</h2>
        <p>
          Not every project needs a full custom build. Sometimes a{" "}
          <Link href="/jewelry-repair">repair</Link> or a ready{" "}
          <Link href="/engagement-rings">engagement ring</Link> is the smarter
          path. We’ll tell you honestly which option fits.
        </p>

        <h2>Visit for a consultation</h2>
        <p>
          Stop by at {siteConfig.addressLine}, or call{" "}
          <a href={siteConfig.phoneHref}>{siteConfig.phone}</a> to plan a time.
          See <Link href="/visit">hours and directions</Link>. Inspiration from
          past work lives in our <Link href="/gallery">gallery</Link>.
        </p>

        <FaqSection faqs={customFaqs} />
      </SeoArticle>
    </>
  )
}
