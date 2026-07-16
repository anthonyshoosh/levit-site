export type ServicePage = {
  slug: string
  href: string
  name: string
  shortName: string
  title: string
  description: string
  summary: string
}

export const services: ServicePage[] = [
  {
    slug: "jewelry-repair",
    href: "/jewelry-repair",
    name: "Jewelry Repair",
    shortName: "Repairs",
    title: "Jewelry Repair in Massapequa Park, NY",
    description:
      "Expert jewelry repair in Massapequa Park — ring sizing, prong work, chain repair, stone tightening, and restorations. Walk-ins welcome at Levit Jewelers.",
    summary:
      "Ring sizing, prongs, chains, stone work, and careful restorations — done right in our Massapequa Park shop.",
  },
  {
    slug: "engagement-rings",
    href: "/engagement-rings",
    name: "Engagement Rings",
    shortName: "Engagement",
    title: "Engagement Rings in Massapequa Park, NY",
    description:
      "Shop engagement rings with a trusted family jeweler in Massapequa Park. Honest guidance, quality diamonds, and designs you can see in person.",
    summary:
      "Find an engagement ring with clear advice, quality stones, and no pressure — in person on Park Blvd.",
  },
  {
    slug: "custom-jewelry",
    href: "/custom-jewelry",
    name: "Custom Jewelry",
    shortName: "Custom",
    title: "Custom Jewelry Design in Massapequa Park, NY",
    description:
      "Custom jewelry design in Massapequa Park — engagement rings, remounts, and one-of-a-kind pieces crafted with care at Levit Jewelers.",
    summary:
      "Design a piece that fits your story — custom rings, remounts, and made-to-order jewelry.",
  },
  {
    slug: "jewelry-appraisal",
    href: "/jewelry-appraisal",
    name: "Jewelry Appraisals",
    shortName: "Appraisals",
    title: "Jewelry Appraisals in Massapequa Park, NY",
    description:
      "Jewelry appraisals in Massapequa Park for insurance and peace of mind. Clear explanations from a family jeweler you can trust.",
    summary:
      "Insurance-ready appraisals with straightforward explanations of what you’re looking at.",
  },
]

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug)
}
