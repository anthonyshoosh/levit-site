"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { SlidersHorizontal, X } from "lucide-react"
import { Header } from "@/components/boty/header"
import { Footer } from "@/components/boty/footer"

const designs = [
  {
    id: "diamond-studs",
    name: "Diamond Studs",
    description: "Classic round brilliant diamonds",
    image: "/images/products/serum-bottles-1.png",
    category: "earrings"
  },
  {
    id: "drop-earrings",
    name: "Drop Earrings",
    description: "Elegant diamond drops",
    image: "/images/products/eye-serum-bottles.png",
    category: "earrings"
  },
  {
    id: "halo-earrings",
    name: "Halo Earrings",
    description: "Brilliant halo design",
    image: "/images/products/amber-dropper-bottles.png",
    category: "earrings"
  },
  {
    id: "hoop-earrings",
    name: "Hoop Earrings",
    description: "Polished gold hoops",
    image: "/images/products/spray-bottles.png",
    category: "earrings"
  },
  {
    id: "solitaire-ring",
    name: "Solitaire Ring",
    description: "Timeless engagement solitaire",
    image: "/images/products/cream-jars-colored.png",
    category: "rings"
  },
  {
    id: "halo-engagement-ring",
    name: "Halo Engagement Ring",
    description: "Diamond halo center setting",
    image: "/images/products/tube-bottles.png",
    category: "rings"
  },
  {
    id: "anniversary-band",
    name: "Anniversary Band",
    description: "Full eternity diamond band",
    image: "/images/products/jars-wooden-lid.png",
    category: "bands"
  },
  {
    id: "fashion-ring",
    name: "Fashion Ring",
    description: "Gemstone fashion design",
    image: "/images/products/pump-bottles-lavender.png",
    category: "rings"
  },
  {
    id: "tennis-bracelet",
    name: "Tennis Bracelet",
    description: "Line of brilliant diamonds",
    image: "/images/products/pump-bottles-cream.png",
    category: "bracelets"
  },
  {
    id: "bangle-bracelet",
    name: "Bangle Bracelet",
    description: "Solid polished gold bangle",
    image: "/images/products/bangle-bracelet.png",
    category: "bracelets"
  },
  {
    id: "link-bracelet",
    name: "Link Bracelet",
    description: "Classic chain link style",
    image: "/images/products/link-bracelet.png",
    category: "bracelets"
  },
  {
    id: "gemstone-bracelet",
    name: "Gemstone Bracelet",
    description: "Colored gemstone accents",
    image: "/images/products/gemstone-bracelet.png",
    category: "bracelets"
  },
  {
    id: "diamond-pendant",
    name: "Diamond Pendant",
    description: "Solitaire pendant on chain",
    image: "/images/products/mask.jpg",
    category: "pendants"
  },
  {
    id: "gemstone-pendant",
    name: "Gemstone Pendant",
    description: "Colored stone centerpiece",
    image: "/images/products/toner.jpg",
    category: "pendants"
  }
]

const categories = ["all", "rings", "earrings", "bracelets", "pendants", "bands"]

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [showFilters, setShowFilters] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const gridRef = useRef<HTMLDivElement>(null)

  const filteredDesigns = selectedCategory === "all"
    ? designs
    : designs.filter(d => d.category === selectedCategory)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (gridRef.current) {
      observer.observe(gridRef.current)
    }

    return () => {
      if (gridRef.current) {
        observer.unobserve(gridRef.current)
      }
    }
  }, [])

  // Reset animation when category changes
  useEffect(() => {
    setIsVisible(false)
    const timer = setTimeout(() => setIsVisible(true), 50)
    return () => clearTimeout(timer)
  }, [selectedCategory])

  return (
    <main className="min-h-screen">
      <Header />

      <div className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <span className="text-sm tracking-[0.3em] uppercase text-primary mb-4 block">
              Our Collection
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-4 text-balance">
              Gallery of Designs
            </h1>
            <p className="text-lg text-muted-foreground max-w-md mx-auto">
              Explore rings, earrings, bracelets, and custom jewelry from Levit Jewelers.
              Visit us in Massapequa Park to see pieces in person.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center justify-between mb-10 pb-6 border-b border-border/50">
            <button
              type="button"
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden inline-flex items-center gap-2 text-sm text-foreground"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>

            {/* Desktop Categories */}
            <div className="hidden lg:flex items-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm capitalize boty-transition bg-popover ${
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-card text-foreground/70 hover:text-foreground boty-shadow"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <span className="text-sm text-muted-foreground">
              {filteredDesigns.length} {filteredDesigns.length === 1 ? "design" : "designs"}
            </span>
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <div className="lg:hidden fixed inset-0 z-50 bg-background">
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="font-serif text-2xl text-foreground">Filters</h2>
                  <button
                    type="button"
                    onClick={() => setShowFilters(false)}
                    className="p-2 text-foreground/70 hover:text-foreground"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="space-y-3">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(category)
                        setShowFilters(false)
                      }}
                      className={`w-full px-6 py-4 rounded-2xl text-left capitalize boty-transition ${
                        selectedCategory === category
                          ? "bg-primary text-primary-foreground"
                          : "bg-card text-foreground boty-shadow"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Design Grid */}
          <div
            ref={gridRef}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredDesigns.map((design, index) => (
              <DesignCard
                key={design.id}
                design={design}
                index={index}
                isVisible={isVisible}
              />
            ))}
          </div>

          {/* Visit CTA */}
          <div className="text-center mt-16">
            <p className="text-muted-foreground mb-6">
              See something you love? Visit us at 1000 Park Blvd, Massapequa Park
              or call <a href="tel:+15167950081" className="text-foreground underline underline-offset-4">(516) 795-0081</a>.
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}

function DesignCard({
  design,
  index,
  isVisible
}: {
  design: typeof designs[0]
  index: number
  isVisible: boolean
}) {
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <div
      className={`group transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="bg-card rounded-3xl overflow-hidden boty-shadow boty-transition group-hover:scale-[1.02]">
        {/* Image */}
        <div className="relative aspect-square bg-muted overflow-hidden">
          {/* Skeleton */}
          <div
            className={`absolute inset-0 bg-gradient-to-br from-muted via-muted/50 to-muted animate-pulse transition-opacity duration-500 ${
              imageLoaded ? 'opacity-0' : 'opacity-100'
            }`}
          />

          <Image
            src={design.image || "/placeholder.svg"}
            alt={design.name}
            fill
            className={`object-cover boty-transition group-hover:scale-105 transition-opacity duration-500 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
          />
        </div>

        {/* Info */}
        <div className="p-6">
          <h3 className="font-serif text-xl text-foreground mb-1">{design.name}</h3>
          <p className="text-sm text-muted-foreground">{design.description}</p>
        </div>
      </div>
    </div>
  )
}
