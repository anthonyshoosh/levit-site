"use client"

import { useEffect, useRef, useState } from "react"
import { Star, ArrowRight } from "lucide-react"
import { siteConfig } from "@/lib/site"
import { reviews, type Review } from "@/lib/reviews"

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="rounded-3xl p-6 bg-white mb-4 flex-shrink-0 site-shadow">
      <div
        className="flex items-center gap-1 mb-4"
        aria-label={`${review.rating} out of 5 stars`}
      >
        {Array.from({ length: review.rating }).map((_, index) => (
          <Star
            key={index}
            className="w-4 h-4 fill-primary text-primary"
            strokeWidth={0}
          />
        ))}
      </div>

      <p className="text-foreground/80 leading-relaxed mb-4 text-pretty font-medium text-xl font-serif tracking-wide">
        &ldquo;{review.text}&rdquo;
      </p>

      <div className="flex items-start justify-between gap-2">
        <p className="text-foreground text-sm font-bold">{review.name}</p>
        <span className="text-xs tracking-wide text-primary/70 bg-primary/5 px-2 py-1 rounded-full whitespace-nowrap">
          {review.source}
        </span>
      </div>
    </div>
  )
}

export function Reviews() {
  const [headerVisible, setHeaderVisible] = useState(false)
  const headerRef = useRef<HTMLDivElement>(null)

  const column1 = [reviews[0], reviews[3], reviews[6]]
  const column2 = [reviews[1], reviews[4], reviews[7]]
  const column3 = [reviews[2], reviews[5], reviews[8]]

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
    <section className="py-24 bg-background overflow-hidden pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={headerRef} className="text-center mb-16 max-w-2xl mx-auto">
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
            className={`text-lg text-muted-foreground ${
              headerVisible ? "animate-blur-in opacity-0" : "opacity-0"
            }`}
            style={
              headerVisible
                ? { animationDelay: "0.6s", animationFillMode: "forwards" }
                : {}
            }
          >
            Massapequa families have trusted us for generations. Here&apos;s
            what neighbors say on Yelp.
          </p>
        </div>

        <div className="relative mb-12">
          <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />

          <div className="md:hidden h-[600px]">
            <div className="relative overflow-hidden h-full">
              <div className="animate-scroll-down-mobile hover:animate-scroll-down-mobile-slow">
                {[...reviews, ...reviews].map((review, index) => (
                  <ReviewCard
                    key={`mobile-${review.id}-${index}`}
                    review={review}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="hidden md:grid md:grid-cols-3 gap-4 h-[600px]">
            <div className="relative overflow-hidden">
              <div className="animate-scroll-down hover:animate-scroll-down-slow">
                {[...column1, ...column1].map((review, index) => (
                  <ReviewCard
                    key={`col1-${review.id}-${index}`}
                    review={review}
                  />
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden">
              <div className="animate-scroll-up hover:animate-scroll-up-slow">
                {[...column2, ...column2].map((review, index) => (
                  <ReviewCard
                    key={`col2-${review.id}-${index}`}
                    review={review}
                  />
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden">
              <div className="animate-scroll-down hover:animate-scroll-down-slow">
                {[...column3, ...column3].map((review, index) => (
                  <ReviewCard
                    key={`col3-${review.id}-${index}`}
                    review={review}
                  />
                ))}
              </div>
            </div>
          </div>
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
    </section>
  )
}
