import type { Metadata } from "next"
import Link from "next/link"
import { SeoArticle } from "@/components/levit/seo-article"
import {
  ArticleJsonLd,
  BreadcrumbJsonLd,
} from "@/components/levit/json-ld"
import { getGuideBySlug } from "@/lib/guides"
import { siteConfig } from "@/lib/site"

const guide = getGuideBySlug("local-jeweler-vs-chain")!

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

export default function LocalJewelerVsChainGuidePage() {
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
        intro="Big chains and online sellers are easy to find. A family jeweler is easy to trust — especially for repairs, custom work, and the years after you buy. Here’s a fair comparison."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
          { label: "Local vs. chain" },
        ]}
        related={[
          { href: "/about", label: "About Levit Jewelers" },
          { href: "/engagement-rings", label: "Engagement rings" },
          { href: "/jewelry-repair", label: "Repairs" },
          { href: "/visit", label: "Visit Massapequa Park" },
        ]}
      >
        <h2>In-person guidance vs. scripts</h2>
        <p>
          At a local shop, you can ask nuanced questions and get answers tied to
          the actual piece in front of you. Chains vary by location; some are
          helpful, some are quota-driven. We built {siteConfig.name} around
          honest conversation — see <Link href="/about">our story</Link>.
        </p>

        <h2>Service after the sale</h2>
        <p>
          Rings need sizing. Prongs wear. Clasps fail. A jeweler five minutes
          away matters more than a toll-free number. Our{" "}
          <Link href="/jewelry-repair">repair bench</Link> is part of why
          customers stay with us for decades.
        </p>

        <h2>Custom and remounts</h2>
        <p>
          Family stones, unusual finger sizes, and personal design ideas are
          everyday work for an independent jeweler. Chains often route custom
          through slow, standardized pipelines. Learn how we do{" "}
          <Link href="/custom-jewelry">custom jewelry</Link>.
        </p>

        <h2>Online sellers</h2>
        <p>
          Online can look cheaper until you factor in shipping risk, return
          hassle, and no local bench for future care. If you like a style you saw
          online, bring the photo in — we’ll help you evaluate quality and
          alternatives in person.
        </p>

        <h2>When a chain might be fine</h2>
        <p>
          If you need a simple fashion piece and never want service again, a
          chain can work. For engagement rings, heirlooms, and anything you
          expect to wear for years, local trust usually wins.
        </p>

        <h2>Visit a family jeweler</h2>
        <p>
          We’re at {siteConfig.addressLine}. Walk-ins welcome.{" "}
          <Link href="/visit">Hours and directions</Link> ·{" "}
          <Link href="/engagement-rings">Engagement rings</Link> ·{" "}
          <Link href="/gallery">Gallery</Link>.
        </p>
      </SeoArticle>
    </>
  )
}
