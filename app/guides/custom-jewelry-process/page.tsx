import type { Metadata } from "next"
import Link from "next/link"
import { SeoArticle } from "@/components/levit/seo-article"
import {
  ArticleJsonLd,
  BreadcrumbJsonLd,
} from "@/components/levit/json-ld"
import { getGuideBySlug } from "@/lib/guides"

const guide = getGuideBySlug("custom-jewelry-process")!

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

export default function CustomJewelryProcessGuidePage() {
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
        intro="Custom jewelry works best when the process is clear. Here’s how we typically take a piece from idea to finished jewelry at Levit Jewelers."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
          { label: "Custom process" },
        ]}
        related={[
          { href: "/custom-jewelry", label: "Custom jewelry services" },
          { href: "/engagement-rings", label: "Engagement rings" },
          { href: "/gallery", label: "Gallery" },
          { href: "/visit", label: "Visit for a consultation" },
        ]}
      >
        <h2>Step 1: The conversation</h2>
        <p>
          Bring ideas, photos, budget range, and any stones you already own. We
          listen first — custom should fit your life, not a trend cycle.
        </p>

        <h2>Step 2: Design direction</h2>
        <p>
          Together we narrow metal, silhouette, stone choices, and practical
          details (profile height, durability, resizing needs). You’ll know what
          we’re aiming for before serious work begins.
        </p>

        <h2>Step 3: Materials and stones</h2>
        <p>
          If you’re using a family diamond or gemstone, we evaluate it for the
          new design. If you’re selecting new stones, we help you balance beauty,
          durability, and budget.
        </p>

        <h2>Step 4: Crafting</h2>
        <p>
          The piece is made with care. Timelines depend on complexity — we’ll
          give you a realistic window and keep communication straightforward.
        </p>

        <h2>Step 5: Final fit and finish</h2>
        <p>
          You try it on, we fine-tune fit if needed, and you leave with jewelry
          that feels like yours. Afterward we’re here for maintenance and
          future projects.
        </p>

        <h2>Is custom always the answer?</h2>
        <p>
          No. Sometimes a ready{" "}
          <Link href="/engagement-rings">engagement ring</Link> or a skilled{" "}
          <Link href="/jewelry-repair">repair</Link> is better. We’ll recommend
          the honest option. Learn more on our{" "}
          <Link href="/custom-jewelry">custom jewelry</Link> page, then{" "}
          <Link href="/visit">visit the store</Link> to start.
        </p>
      </SeoArticle>
    </>
  )
}
