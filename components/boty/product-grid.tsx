"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"

type Category = "cream" | "oil" | "serum"

const products = [
  {
    id: "radiance-serum",
    name: "Diamond Studs",
    description: "Classic round brilliant diamonds",
    image: "/images/products/serum-bottles-1.png",
    category: "serum" as Category
  },
  {
    id: "hydrating-serum",
    name: "Drop Earrings",
    description: "Elegant diamond drops",
    image: "/images/products/eye-serum-bottles.png",
    category: "serum" as Category
  },
  {
    id: "age-defense-serum",
    name: "Halo Earrings",
    description: "Brilliant halo design",
    image: "/images/products/amber-dropper-bottles.png",
    category: "serum" as Category
  },
  {
    id: "glow-serum",
    name: "Hoop Earrings",
    description: "Polished gold hoops",
    image: "/images/products/spray-bottles.png",
    category: "serum" as Category
  },
  {
    id: "hydra-cream",
    name: "Solitaire Ring",
    description: "Timeless engagement solitaire",
    image: "/images/products/cream-jars-colored.png",
    category: "cream" as Category
  },
  {
    id: "gentle-cleanser",
    name: "Halo Engagement Ring",
    description: "Diamond halo center setting",
    image: "/images/products/tube-bottles.png",
    category: "cream" as Category
  },
  {
    id: "night-cream",
    name: "Anniversary Band",
    description: "Full eternity diamond band",
    image: "/images/products/jars-wooden-lid.png",
    category: "cream" as Category
  },
  {
    id: "day-cream-spf",
    name: "Fashion Ring",
    description: "Gemstone fashion design",
    image: "/images/products/pump-bottles-lavender.png",
    category: "cream" as Category
  },
  {
    id: "renewal-oil",
    name: "Tennis Bracelet",
    description: "Line of brilliant diamonds",
    image: "/images/products/pump-bottles-cream.png",
    category: "oil" as Category
  },
  {
    id: "rosehip-oil",
    name: "Bangle Bracelet",
    description: "Solid polished gold bangle",
    image: "/images/products/bangle-bracelet.png",
    category: "oil" as Category
  },
  {
    id: "jojoba-oil",
    name: "Link Bracelet",
    description: "Classic chain link style",
    image: "/images/products/link-bracelet.png",
    category: "oil" as Category
  },
  {
    id: "argan-oil",
    name: "Gemstone Bracelet",
    description: "Colored gemstone accents",
    image: "/images/products/gemstone-bracelet.png",
    category: "oil" as Category
  }
]

const categories = [
  { value: "cream" as Category, label: "Rings" },
  { value: "oil" as Category, label: "Bracelets" },
  { value: "serum" as Category, label: "Earrings" }
]

export function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("cream")
  const [isVisible, setIsVisible] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(false)
  const gridRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)

  const filteredProducts = products.filter(product => product.category === selectedCategory)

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
    products.forEach((product) => {
      const img = new window.Image()
      img.src = product.image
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
                left: selectedCategory === 'cream' ? '4px' : selectedCategory === 'oil' ? 'calc(33.333% + 2px)' : 'calc(66.666%)',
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

        {/* Product Grid */}
        <div
          ref={gridRef}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {filteredProducts.map((product, index) => (
            <Link
              key={`${selectedCategory}-${product.id}`}
              href={`/product/${product.id}`}
              className={`group transition-all duration-500 ease-out ${
                isVisible && !isTransitioning ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              style={{ transitionDelay: isTransitioning ? '0ms' : `${index * 80}ms` }}
            >
              <div className="bg-background rounded-3xl overflow-hidden boty-shadow boty-transition group-hover:scale-[1.02]">
                <div className="relative aspect-square bg-muted overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover boty-transition group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <h3 className="font-serif text-lg text-foreground mb-1">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">{product.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 bg-transparent border border-foreground/20 text-foreground px-8 py-4 rounded-full text-sm tracking-wide boty-transition hover:bg-foreground/5"
          >
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  )
}
