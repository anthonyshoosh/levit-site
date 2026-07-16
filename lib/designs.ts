export type DesignCategory =
  | "rings"
  | "bracelets"
  | "earrings"
  | "pendants"

export type Design = {
  id: string
  name: string
  description: string
  image: string
  category: DesignCategory
}

export const designs: Design[] = [
  {
    id: "diamond-studs",
    name: "Diamond Studs",
    description: "Timeless round brilliant diamonds",
    image: "/images/products/diamond-studs.png",
    category: "earrings",
  },
  {
    id: "drop-earrings",
    name: "Drop Earrings",
    description: "Diamond drops with presence",
    image: "/images/products/drop-earrings.png",
    category: "earrings",
  },
  {
    id: "halo-earrings",
    name: "Halo Earrings",
    description: "Halo setting that catches the light",
    image: "/images/products/halo-earrings.png",
    category: "earrings",
  },
  {
    id: "hoop-earrings",
    name: "Hoop Earrings",
    description: "Everyday polished gold hoops",
    image: "/images/products/hoop-earrings.png",
    category: "earrings",
  },
  {
    id: "solitaire-ring",
    name: "Solitaire Ring",
    description: "Classic engagement solitaire",
    image: "/images/products/solitaire-ring.png",
    category: "rings",
  },
  {
    id: "halo-engagement-ring",
    name: "Halo Engagement Ring",
    description: "Center stone framed in diamonds",
    image: "/images/products/halo-engagement-ring.png",
    category: "rings",
  },
  {
    id: "anniversary-band",
    name: "Anniversary Band",
    description: "Diamonds all the way around",
    image: "/images/products/anniversary-band.png",
    category: "rings",
  },
  {
    id: "fashion-ring",
    name: "Fashion Ring",
    description: "A gemstone piece with personality",
    image: "/images/products/fashion-ring.png",
    category: "rings",
  },
  {
    id: "tennis-bracelet",
    name: "Tennis Bracelet",
    description: "A full line of brilliant diamonds",
    image: "/images/products/tennis-bracelet.png",
    category: "bracelets",
  },
  {
    id: "bangle-bracelet",
    name: "Bangle Bracelet",
    description: "Solid gold, polished clean",
    image: "/images/products/bangle-bracelet.png",
    category: "bracelets",
  },
  {
    id: "link-bracelet",
    name: "Link Bracelet",
    description: "Classic links, built to last",
    image: "/images/products/link-bracelet.png",
    category: "bracelets",
  },
  {
    id: "gemstone-bracelet",
    name: "Gemstone Bracelet",
    description: "Color and sparkle in one piece",
    image: "/images/products/gemstone-bracelet.png",
    category: "bracelets",
  },
  {
    id: "diamond-pendant",
    name: "Diamond Pendant",
    description: "A single diamond on a chain",
    image: "/images/products/diamond-pendant.jpg",
    category: "pendants",
  },
  {
    id: "gemstone-pendant",
    name: "Gemstone Pendant",
    description: "A colored stone front and center",
    image: "/images/products/gemstone-pendant.jpg",
    category: "pendants",
  },
]

export const homePreviewCategories = [
  { value: "rings" as const, label: "Rings" },
  { value: "bracelets" as const, label: "Bracelets" },
  { value: "earrings" as const, label: "Earrings" },
]

export const galleryCategories = [
  "all",
  "rings",
  "earrings",
  "bracelets",
  "pendants",
] as const
