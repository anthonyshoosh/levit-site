export type Guide = {
  slug: string
  href: string
  title: string
  description: string
  datePublished: string
  dateModified: string
}

export const guides: Guide[] = [
  {
    slug: "choosing-an-engagement-ring",
    href: "/guides/choosing-an-engagement-ring",
    title: "How to Choose an Engagement Ring at a Local Jeweler",
    description:
      "A practical guide to choosing an engagement ring in person — budget, style, diamond quality, and why a trusted Massapequa Park jeweler helps.",
    datePublished: "2026-07-16",
    dateModified: "2026-07-16",
  },
  {
    slug: "jewelry-repair-what-to-expect",
    href: "/guides/jewelry-repair-what-to-expect",
    title: "Jewelry Repair: What to Expect Before You Drop It Off",
    description:
      "What happens when you bring jewelry in for repair — quotes, timelines, common fixes, and how to protect sentimental pieces.",
    datePublished: "2026-07-16",
    dateModified: "2026-07-16",
  },
  {
    slug: "custom-jewelry-process",
    href: "/guides/custom-jewelry-process",
    title: "Our Custom Jewelry Process, Step by Step",
    description:
      "How custom jewelry works at Levit Jewelers — from first idea and stone selection to finished piece in Massapequa Park.",
    datePublished: "2026-07-16",
    dateModified: "2026-07-16",
  },
  {
    slug: "jewelry-care",
    href: "/guides/jewelry-care",
    title: "How to Care for Fine Jewelry at Home",
    description:
      "Simple jewelry care tips from a family jeweler — cleaning, storage, when to come in for professional service.",
    datePublished: "2026-07-16",
    dateModified: "2026-07-16",
  },
  {
    slug: "jewelry-appraisal-guide",
    href: "/guides/jewelry-appraisal-guide",
    title: "Jewelry Appraisals Explained for Insurance",
    description:
      "What a jewelry appraisal is, when you need one, and what to bring — explained clearly by Levit Jewelers in Massapequa Park.",
    datePublished: "2026-07-16",
    dateModified: "2026-07-16",
  },
  {
    slug: "local-jeweler-vs-chain",
    href: "/guides/local-jeweler-vs-chain",
    title: "Local Jeweler vs. Big Chain: What’s the Difference?",
    description:
      "How a family jeweler compares to big chains and online sellers — service, repairs, custom work, and long-term trust.",
    datePublished: "2026-07-16",
    dateModified: "2026-07-16",
  },
]

export function getGuideBySlug(slug: string) {
  return guides.find((guide) => guide.slug === slug)
}
