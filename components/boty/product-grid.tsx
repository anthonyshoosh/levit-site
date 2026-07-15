"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"

type Category = "rings" | "bracelets" | "earrings"

const designs = [
  {
    id: "diamond-studs",
    name: "Diamond Studs",
    description: "Classic round brilliant diamonds",
    image: "/images/products/serum-bottles-1.png",
    category: "earrings" as Category
  },
  {
    id: "drop-earrings",
    name: "Drop Earrings",
    description: "Elegant diamond drops",
    image: "/images/products/eye-serum-bottles.png",
    category: "earrings" as Category
  },
  {
    id: "halo-earrings",
    name: "Halo Earrings",
    description: "Brilliant halo design",
    image: "/images/products/amber-dropper-bottles.png",
    category: "earrings" as Category
  },
  {
    id: "hoop-earrings",
    name: "Hoop Earrings",
    description: "Polished gold hoops",
    image: "/images/products/spray-bottles.png",
    category: "earrings" as Category
  },
  {
    id: "solitaire-ring",
    name: "Solitaire Ring",
    description: "Timeless engagement solitaire",
    image: "/images/products/cream-jars-colored.png",
    category: "rings" as Category
  },
  {
    id: "halo-engagement-ring",
    name: "Halo Engagement Ring",
    description: "Diamond halo center setting",
    image: "/images/products/tube-bottles.png",
    category: "rings" as Category
  },
  {
    id: "anniversary-band",
    name: "Anniversary Band",
    description: "Full eternity diamond band",
    image: "/images/products/jars-wooden-lid.png",
    category: "rings" as Category
  },
  {
    id: "fashion-ring",
    name: "Fashion Ring",
    description: "Gemstone fashion design",
    image: "/images/products/pump-bottles-lavender.png",
    category: "rings" as Category
  },
  {
    id: "tennis-bracelet",
    name: "Tennis Bracelet",
    description: "Line of brilliant diamonds",
    image: "/images/products/pump-bottles-cream.png",
    category: "bracelets" as Category
  },
  {
    id: "bangle-bracelet",
    name: "Bangle Bracelet",
    description: "Solid polished gold bangle",
    image: "/images/products/bangle-bracelet.png",
    category: "bracelets" as Category
  },
  {
    id: "link-bracelet",
    name: "Link Bracelet",
    description: "Classic chain link style",
    image: "/images/products/link-bracelet.png",
    category: "bracelets" as Category
  },
  {
    id: "gemstone-bracelet",
    name: "Gemstone Bracelet",
    description: "Colored gemstone accents",
    image: "/images/products/gemstone-bracelet.png",
    category: "bracelets" as Category
  }
]

const categories = [
  { value: "rings" as Category, label: "Rings" },
  { value: "bracelets" as Category, label: "Bracelets" },
  { value: "earrings" as Category, label: "Earrings" }
]

export function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("rings")
  const [isVisible, setIsVisible] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(false)
  const gridRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)

  const filteredDesigns = designs.filter(design => design.category === selectedCategory)

  const handleCategoryChange = (category: Category) => {
    if (category !== selectedCategory) {
      setIsTransitioning(true)
      setTimeout(() => {
        setSelectedCategory(category)
        setTimeout(() => {
          setIsTransitioning(false)
        }, 50)
      }, 300)
    }
  }

  useEffect(() => {
    designs.forEach((design) => {
      const img = new window.Image()
      img.src = design.image
    })
  }, [])

  useEffect(() => {
    const gridObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const headerObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (gridRef.current) {
      gridObserver.observe(gridRef.current)
    }

    if (headerRef.current) {
      headerObserver.observe(headerRef.current)
    }

    return () => {
      if (gridRef.current) {
        gridObserver.unobserve(gridRef.current)
      }
      if (headerRef.current) {
        headerObserver.unobserve(headerRef.current)
      }
    }
  }, [])

  return (
    <section className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <span className={`text-sm tracking-[0.3em] uppercase text-primary mb-4 block ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'}`} style={headerVisible ? { animationDelay: '0.2s', animationFillMode: 'forwards' } : {}}>
            Our Collection
          </span>
          <h2 className={`font-serif leading-tight text-foreground mb-4 text-balance text-7xl ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'}`} style={headerVisible ? { animationDelay: '0.4s', animationFillMode: 'forwards' } : {}}>
            Gallery of designs
          </h2>
          <p className={`text-lg text-muted-foreground max-w-md mx-auto ${headerVisible ? 'animate-blur-in opacity-0' : 'opacity-0'}`} style={headerVisible ? { animationDelay: '0.6s', animationFillMode: 'forwards' } : {}}>
            Engagement rings, fashion jewelry, and pieces crafted with care
          </p>
        </div>

        {/* Segmented Control */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-background rounded-full p-1 gap-1 relative">
            <div
              className="absolute top-1 bottom-1 bg-foreground rounded-full transition-all duration-300 ease-out shadow-sm"
              style={{
                left: selectedCategory === 'rings' ? '4px' : selectedCategory === 'bracelets' ? 'calc(33.333% + 2px)' : 'calc(66.666%)',
                width: 'calc(33.333% - 4px)'
              }}
            />
            {categories.map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => handleCategoryChange(category.value)}
                className={`relative z-10 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category.value
                    ? "text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Design Grid */}
        <div
          ref={gridRef}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {filteredDesigns.map((design, index) => (
            <div
              key={`${selectedCategory}-${design.id}`}
              className={`group transition-all duration-500 ease-out ${
                isVisible && !isTransitioning ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              style={{ transitionDelay: isTransitioning ? '0ms' : `${index * 80}ms` }}
            >
              <div className="bg-background rounded-3xl overflow-hidden boty-shadow boty-transition group-hover:scale-[1.02]">
                <div className="relative aspect-square bg-muted overflow-hidden">
                  <Image
                    src={design.image || "/placeholder.svg"}
                    alt={design.name}
                    fill
                    className="object-cover boty-transition group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <h3 className="font-serif text-lg text-foreground mb-1">{design.name}</h3>
                  <p className="text-sm text-muted-foreground">{design.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/gallery"
            className="inline-flex items-center justify-center gap-2 bg-transparent border border-foreground/20 text-foreground px-8 py-4 rounded-full text-sm tracking-wide boty-transition hover:bg-foreground/5"
          >
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  )
}
