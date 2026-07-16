import type { Metadata } from "next"
import Link from "next/link"
import { SeoArticle } from "@/components/levit/seo-article"
import {
  ArticleJsonLd,
  BreadcrumbJsonLd,
} from "@/components/levit/json-ld"
import { getGuideBySlug } from "@/lib/guides"
import { siteConfig } from "@/lib/site"

const guide = getGuideBySlug("choosing-an-engagement-ring")!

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

export default function ChoosingEngagementRingGuidePage() {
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
        intro="Buying an engagement ring is personal. Here’s a clear way to choose well — especially if you’re shopping with a local jeweler in Massapequa Park instead of guessing online."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
          { label: "Engagement ring guide" },
        ]}
        related={[
          { href: "/engagement-rings", label: "Engagement rings at Levit" },
          { href: "/custom-jewelry", label: "Custom jewelry" },
          { href: "/guides/local-jeweler-vs-chain", label: "Local jeweler vs. chain" },
          { href: "/visit", label: "Visit us" },
        ]}
      >
        <h2>1. Start with a real budget</h2>
        <p>
          Decide what you’re comfortable spending before you fall in love with a
          stone. A good jeweler helps you get the most beauty and durability
          inside that number — not push you past it.
        </p>

        <h2>2. Notice her everyday style</h2>
        <p>
          Does she wear delicate jewelry or bold pieces? Yellow gold, white
          metal, or mixed? Photos of jewelry she already loves are more useful
          than a Pinterest board of trends she’ll never wear.
        </p>

        <h2>3. See diamonds and settings in person</h2>
        <p>
          Cut, brightness, and how a setting sits on the hand are hard to judge
          from a screen. At {siteConfig.name}, you can compare options under
          real light and ask questions until it clicks. Explore{" "}
          <Link href="/engagement-rings">engagement rings</Link> or browse the{" "}
          <Link href="/gallery">gallery</Link> first.
        </p>

        <h2>4. Learn the basics — skip the jargon overload</h2>
        <p>
          You don’t need to memorize every grading detail. Focus on: does it
          look beautiful to you, is the setting secure for daily life, and does
          the quality match the price? We’ll translate the rest into plain
          English.
        </p>

        <h2>5. Plan for sizing</h2>
        <p>
          Many proposals happen before the final size is known. That’s normal.
          Ask about resizing options for the setting you choose so you’re not
          stuck later.
        </p>

        <h2>6. Consider custom if nothing feels right</h2>
        <p>
          Custom isn’t only for unlimited budgets — it’s for when you want a
          specific look or to remount a family stone. See our{" "}
          <Link href="/custom-jewelry">custom jewelry</Link> page and{" "}
          <Link href="/guides/custom-jewelry-process">process guide</Link>.
        </p>

        <h2>7. Think beyond the purchase day</h2>
        <p>
          You’ll want someone nearby for cleaning, prong checks, and future
          gifts. That’s a quiet advantage of buying from a family jeweler on
          Park Blvd instead of a one-click cart.{" "}
          <Link href="/visit">Visit us</Link> when you’re ready — walk-ins
          welcome.
        </p>
      </SeoArticle>
    </>
  )
}
