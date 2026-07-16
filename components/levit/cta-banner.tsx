"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Gem, Wrench, ClipboardCheck, Phone } from "lucide-react"
import { siteConfig } from "@/lib/site"

export function CTABanner() {
  const [isVisible, setIsVisible] = useState(false)
  const bannerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (bannerRef.current) {
      observer.observe(bannerRef.current)
    }

    return () => {
      if (bannerRef.current) {
        observer.unobserve(bannerRef.current)
      }
    }
  }, [])

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={bannerRef}
          className={`rounded-3xl p-12 md:p-16 flex flex-col justify-center relative overflow-hidden min-h-[400px] transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <Image
            src="/images/craftsmanship.png"
            alt="Levit Jewelers craftsmanship"
            fill
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/40 to-black/15"
            aria-hidden
          />

          <div className="relative z-10 text-left max-w-2xl">
            <h3 className="text-4xl md:text-5xl text-white mb-4 lg:text-5xl">
              Trusted in Massapequa
            </h3>
            <h3 className="text-3xl md:text-4xl lg:text-5xl text-white/80 mb-8">
              Since 1987
            </h3>

            <div className="flex flex-col items-start gap-4 mb-8">
              <div className="flex items-center gap-3 text-white">
                <Wrench className="w-5 h-5 flex-shrink-0" strokeWidth={1} />
                <span className="text-base">Repairs at every level</span>
              </div>
              <div className="flex items-center gap-3 text-white">
                <ClipboardCheck
                  className="w-5 h-5 flex-shrink-0"
                  strokeWidth={1}
                />
                <span className="text-base">Honest, fair pricing</span>
              </div>
              <div className="flex items-center gap-3 text-white">
                <Gem className="w-5 h-5 flex-shrink-0" strokeWidth={1} />
                <span className="text-base">Custom design & fine jewelry</span>
              </div>
            </div>

            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 bg-white text-foreground px-6 py-3 rounded-full text-sm tracking-wide site-transition hover:bg-white/90"
            >
              <Phone className="w-4 h-4" />
              Call {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
