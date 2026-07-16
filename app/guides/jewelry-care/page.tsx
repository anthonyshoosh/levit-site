import type { Metadata } from "next"
import Link from "next/link"
import { SeoArticle } from "@/components/levit/seo-article"
import {
  ArticleJsonLd,
  BreadcrumbJsonLd,
} from "@/components/levit/json-ld"
import { getGuideBySlug } from "@/lib/guides"
import { siteConfig } from "@/lib/site"

const guide = getGuideBySlug("jewelry-care")!

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: guide.href },
  openGraph: {
    title: guide.title,
    description: guide.description,
    type: "article",
  },
}

export default function JewelryCareGuidePage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides" },
          { name: guide.title, path: guide.href },
        ]}
      />
      <ArticleJsonLd
        title={guide.title}
        description={guide.description}
        url={guide.href}
        datePublished={guide.datePublished}
        dateModified={guide.dateModified}
      />
      <SeoArticle
        title={guide.title}
        intro="A few simple habits keep fine jewelry looking better longer. Here’s practical care advice from a family jeweler — plus when to come in for professional help."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
          { label: "Jewelry care" },
        ]}
        related={[
          { href: "/jewelry-repair", label: "Jewelry repair" },
          { href: "/jewelry-appraisal", label: "Appraisals" },
          { href: "/visit", label: "Visit Levit Jewelers" },
        ]}
      >
        <h2>Daily habits that help</h2>
        <ul>
          <li>Put jewelry on after perfume, lotion, and hairspray</li>
          <li>Remove rings for heavy gym work, gardening, and harsh cleaners</li>
          <li>Don’t wear delicate pieces in pools or hot tubs</li>
          <li>Wipe gently with a soft cloth after wear when you can</li>
        </ul>

        <h2>Storage basics</h2>
        <p>
          Keep pieces from scratching each other. Separate compartments or soft
          pouches beat a tangled jewelry dish. Chains especially appreciate their
          own space.
        </p>

        <h2>Home cleaning — keep it gentle</h2>
        <p>
          Mild soap, lukewarm water, and a soft brush work for many everyday
          pieces. Avoid harsh chemicals and ultrasonic cleaners unless a jeweler
          has told you a specific piece can handle them. When in doubt, ask us
          before you soak anything sentimental.
        </p>

        <h2>When to come into the shop</h2>
        <ul>
          <li>A stone feels loose or a prong looks bent</li>
          <li>A clasp is unreliable</li>
          <li>A ring spins excessively or has worn thin</li>
          <li>You want a professional cleaning and safety check</li>
        </ul>
        <p>
          That’s everyday <Link href="/jewelry-repair">jewelry repair</Link>{" "}
          territory — catching small issues early protects the piece.
        </p>

        <h2>Insurance and documentation</h2>
        <p>
          Valuable pieces deserve an up-to-date{" "}
          <Link href="/jewelry-appraisal">appraisal</Link> for insurance. If
          you’ve remounted or upgraded, update your paperwork too.
        </p>

        <h2>We’re nearby</h2>
        <p>
          Questions about a specific piece? Bring it to{" "}
          {siteConfig.addressLine}.{" "}
          <Link href="/visit">Hours and directions</Link> — walk-ins welcome.
        </p>
      </SeoArticle>
    </>
  )
}
