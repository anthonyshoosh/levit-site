"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { designs, homePreviewCategories } from "@/lib/designs"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel"

type Category = (typeof homePreviewCategories)[number]["value"]

const previewDesigns = designs.filter((design) =>
  homePreviewCategories.some((category) => category.value === design.category)
)

type DesignCardProps = {
  design: (typeof previewDesigns)[number]
  isVisible: boolean
  isTransitioning: boolean
  index: number
}

function DesignCard({
  design,
  isVisible,
  isTransitioning,
  index,
}: DesignCardProps) {
  return (
    <div
      className={`group transition-all duration-500 ease-out ${
        isVisible && !isTransitioning
          ? "opacity-100 scale-100"
          : "opacity-0 scale-95"
      }`}
      style={{
        transitionDelay: isTransitioning ? "0ms" : `${index * 80}ms`,
      }}
    >
      <div className="bg-background rounded-3xl overflow-hidden site-shadow site-transition group-hover:scale-[1.02]">
        <div className="relative aspect-square bg-muted overflow-hidden">
          <Image
            src={design.image}
            alt={`${design.name} — ${design.description} at Levit Jewelers in Massapequa Park`}
            fill
            className="object-cover site-transition group-hover:scale-105"
          />
        </div>

        <div className="p-5">
          <h3 className="font-serif text-lg text-foreground mb-1">
            {design.name}
          </h3>
          <p className="text-sm text-muted-foreground">{design.description}</p>
        </div>
      </div>
    </div>
  )
}

export function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("rings")
  const [isVisible, setIsVisible] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(false)
  const [carouselApi, setCarouselApi] = useState<CarouselApi>()
  const [currentSlide, setCurrentSlide] = useState(0)
  const gridRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)

  const filteredDesigns = previewDesigns.filter(
    (design) => design.category === selectedCategory
  )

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

  const onCarouselSelect = useCallback((api: CarouselApi) => {
    if (!api) return
    setCurrentSlide(api.selectedScrollSnap())
  }, [])

  useEffect(() => {
    if (!carouselApi) return
    onCarouselSelect(carouselApi)
    carouselApi.on("select", onCarouselSelect)
    return () => {
      carouselApi.off("select", onCarouselSelect)
    }
  }, [carouselApi, onCarouselSelect])

  useEffect(() => {
    previewDesigns.forEach((design) => {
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
        <div ref={headerRef} className="text-center mb-16">
          <span
            className={`text-sm tracking-[0.3em] uppercase text-primary mb-4 block ${
              headerVisible ? "animate-blur-in opacity-0" : "opacity-0"
            }`}
            style={
              headerVisible
                ? { animationDelay: "0.2s", animationFillMode: "forwards" }
                : {}
            }
          >
            In the store
          </span>
          <h2
            className={`font-serif leading-tight text-foreground mb-4 text-balance text-7xl ${
              headerVisible ? "animate-blur-in opacity-0" : "opacity-0"
            }`}
            style={
              headerVisible
                ? { animationDelay: "0.4s", animationFillMode: "forwards" }
                : {}
            }
          >
            A look at our work
          </h2>
          <p
            className={`text-lg text-muted-foreground max-w-md mx-auto ${
              headerVisible ? "animate-blur-in opacity-0" : "opacity-0"
            }`}
            style={
              headerVisible
                ? { animationDelay: "0.6s", animationFillMode: "forwards" }
                : {}
            }
          >
            Engagement rings, everyday pieces, and custom work — come see them
            in person
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-background rounded-full p-1 gap-1 relative">
            <div
              className="absolute top-1 bottom-1 bg-foreground rounded-full transition-all duration-300 ease-out shadow-sm"
              style={{
                left:
                  selectedCategory === "rings"
                    ? "4px"
                    : selectedCategory === "bracelets"
                      ? "calc(33.333% + 2px)"
                      : "calc(66.666%)",
                width: "calc(33.333% - 4px)",
              }}
            />
            {homePreviewCategories.map((category) => (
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

        <div ref={gridRef}>
          <div className="sm:hidden">
            <Carousel
              key={selectedCategory}
              setApi={setCarouselApi}
              opts={{ align: "start", dragFree: false }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {filteredDesigns.map((design, index) => (
                  <CarouselItem
                    key={`${selectedCategory}-${design.id}`}
                    className="pl-4 basis-[85%]"
                  >
                    <DesignCard
                      design={design}
                      isVisible={isVisible}
                      isTransitioning={isTransitioning}
                      index={index}
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>

            {filteredDesigns.length > 1 && (
              <div className="flex justify-center gap-2 mt-6">
                {filteredDesigns.map((design, index) => (
                  <button
                    key={`${selectedCategory}-dot-${design.id}`}
                    type="button"
                    aria-label={`Go to slide ${index + 1}`}
                    onClick={() => carouselApi?.scrollTo(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      currentSlide === index
                        ? "w-6 bg-foreground"
                        : "w-1.5 bg-foreground/25"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredDesigns.map((design, index) => (
              <DesignCard
                key={`${selectedCategory}-${design.id}`}
                design={design}
                isVisible={isVisible}
                isTransitioning={isTransitioning}
                index={index}
              />
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Link
            href="/gallery"
            className="inline-flex items-center justify-center gap-2 bg-transparent border border-foreground/20 text-foreground px-8 py-4 rounded-full text-sm tracking-wide site-transition hover:bg-foreground/5"
          >
            View Full Gallery
          </Link>
        </div>
      </div>
    </section>
  )
}
