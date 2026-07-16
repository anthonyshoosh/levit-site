import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Jewelry Gallery in Massapequa Park",
  description:
    "See rings, earrings, bracelets, pendants, and custom work from Levit Jewelers — family-owned in Massapequa Park for 40+ years. Visit the store to see pieces in person.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Jewelry Gallery | Levit Jewelers",
    description:
      "See rings, earrings, bracelets, pendants, and custom work from Levit Jewelers — the trusted family jewelers in Massapequa Park.",
  },
}

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
