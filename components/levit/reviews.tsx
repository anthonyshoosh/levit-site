"use client"

import { useEffect, useRef, useState } from "react"
import { Star, ArrowRight } from "lucide-react"
import { siteConfig } from "@/lib/site"

export function Reviews() {
  const [headerVisible, setHeaderVisible] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (headerRef.current) {
      observer.observe(headerRef.current)
    }

    return () => {
      if (headerRef.current) {
        observer.unobserve(headerRef.current)
      }
    }
  }, [])

  return (
    <section className="py-24 bg-background pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={headerRef} className="text-center max-w-2xl mx-auto">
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
            From the neighborhood
          </span>
          <h2
            className={`font-serif text-4xl leading-tight text-foreground text-balance md:text-7xl mb-6 ${
              headerVisible ? "animate-blur-in opacity-0" : "opacity-0"
            }`}
            style={
              headerVisible
                ? { animationDelay: "0.4s", animationFillMode: "forwards" }
                : {}
            }
          >
            Ask anyone who&apos;s been here
          </h2>
          <p
            className={`text-lg text-muted-foreground mb-8 ${
              headerVisible ? "animate-blur-in opacity-0" : "opacity-0"
            }`}
            style={
              headerVisible
                ? { animationDelay: "0.6s", animationFillMode: "forwards" }
                : {}
            }
          >
            Massapequa families have trusted us for generations. See what
            neighbors say on Google and Yelp.
          </p>

          <div className="flex items-center justify-center gap-1 mb-8" aria-hidden>
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className="w-5 h-5 fill-primary text-primary"
                strokeWidth={0}
              />
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={siteConfig.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full text-sm tracking-wide site-transition hover:bg-primary/90 site-shadow"
            >
              Read Google reviews
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 site-transition" />
            </a>
            <a
              href={siteConfig.yelpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-foreground/20 text-foreground px-8 py-4 rounded-full text-sm tracking-wide site-transition hover:bg-foreground/5"
            >
              Read Yelp reviews
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
