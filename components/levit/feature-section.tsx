"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Gem, Wrench, ClipboardCheck, MapPin } from "lucide-react"

const features = [
  {
    icon: Wrench,
    title: "Repairs Done Right",
    description: "From simple fixes to complex restorations — better quality than anyone around",
  },
  {
    icon: ClipboardCheck,
    title: "Honest Pricing",
    description: "Straight answers and fair quotes. We mean what we say",
  },
  {
    icon: Gem,
    title: "Custom Design",
    description: "In-house craftsmanship for pieces made for you",
  },
  {
    icon: MapPin,
    title: "Local & Trusted",
    description: "Family-owned in Massapequa Park since 1987",
  },
]

export function FeatureSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [isVideoVisible, setIsVideoVisible] = useState(false)
  const [headerVisible, setHeaderVisible] = useState(false)
  const bentoRef = useRef<HTMLDivElement>(null)
  const videoSectionRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const videoObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVideoVisible(true)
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

    if (bentoRef.current) {
      observer.observe(bentoRef.current)
    }

    if (videoSectionRef.current) {
      videoObserver.observe(videoSectionRef.current)
    }

    if (headerRef.current) {
      headerObserver.observe(headerRef.current)
    }

    return () => {
      if (bentoRef.current) {
        observer.unobserve(bentoRef.current)
      }
      if (videoSectionRef.current) {
        videoObserver.unobserve(videoSectionRef.current)
      }
      if (headerRef.current) {
        headerObserver.unobserve(headerRef.current)
      }
    }
  }, [])

  return (
    <section id="about" className="py-24 bg-background scroll-mt-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={bentoRef}
          className="grid md:grid-cols-4 mb-20 md:grid-rows-[300px_300px] gap-6"
        >
          <div
            className={`relative rounded-3xl overflow-hidden h-[500px] md:h-auto md:col-span-2 md:row-span-2 transition-all duration-700 ease-out ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
            style={{ transitionDelay: "0ms" }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src="/videos/custom-crafted.mp4" type="video/mp4" />
            </video>
            <div className="absolute bottom-8 left-8 right-8 bg-white p-6 shadow-lg rounded-xl">
              <h3 className="text-xl text-foreground mb-2 font-medium">
                Custom Crafted In-House
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Designed and made here — so the piece is yours, not off a shelf.
              </p>
            </div>
          </div>

          <div
            className={`rounded-3xl p-6 md:p-8 flex flex-col justify-center md:col-span-2 relative overflow-hidden transition-all duration-700 ease-out ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
            <Image
              src="/images/collection.png"
              alt="Levit Jewelers collection"
              fill
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/35 to-black/20"
              aria-hidden
            />

            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl text-white mb-2">
                Family Owned
              </h3>
              <h3 className="text-2xl md:text-3xl text-white/80 mb-4">
                40+ Years Strong
              </h3>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-white text-sm">
                  <Wrench className="w-4 h-4 flex-shrink-0" />
                  <span>Expert Repairs</span>
                </div>
                <div className="flex items-center gap-2 text-white text-sm">
                  <ClipboardCheck className="w-4 h-4 flex-shrink-0" />
                  <span>Honest Pricing</span>
                </div>
                <div className="flex items-center gap-2 text-white text-sm">
                  <Gem className="w-4 h-4 flex-shrink-0" />
                  <span>Custom Design</span>
                </div>
              </div>
            </div>
          </div>

          <div
            className={`rounded-3xl p-6 md:p-8 flex flex-col justify-center relative overflow-hidden md:col-span-2 transition-all duration-700 ease-out ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover scale-[1.02]"
            >
              <source src="/videos/repairs.mp4" type="video/mp4" />
            </video>

            <div className="relative z-10 flex flex-col justify-center h-full text-left items-start">
              <div className="inline-flex items-center justify-center w-10 h-10 mb-3">
                <Wrench className="w-8 h-8 text-black" />
              </div>
              <h3 className="font-sans text-base mb-1 text-black">Repairs</h3>
              <h3 className="text-2xl md:text-3xl mb-2 text-black">Done Right</h3>
            </div>
          </div>
        </div>

        <div
          ref={videoSectionRef}
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center my-0 py-20"
        >
          <div
            className={`relative aspect-[4/5] rounded-3xl overflow-hidden site-shadow transition-all duration-700 ease-out ${
              isVideoVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src="/videos/consultation.mp4" type="video/mp4" />
            </video>
          </div>

          <div
            ref={headerRef}
            className={`transition-all duration-700 ease-out ${
              isVideoVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "100ms" }}
          >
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
              Why Levit
            </span>
            <h2
              className={`font-serif text-4xl leading-tight text-foreground mb-6 text-balance md:text-7xl ${
                headerVisible ? "animate-blur-in opacity-0" : "opacity-0"
              }`}
              style={
                headerVisible
                  ? { animationDelay: "0.4s", animationFillMode: "forwards" }
                  : {}
              }
            >
              Experience you can trust.
            </h2>
            <p
              className={`text-lg text-muted-foreground leading-relaxed mb-10 max-w-md ${
                headerVisible ? "animate-blur-in opacity-0" : "opacity-0"
              }`}
              style={
                headerVisible
                  ? { animationDelay: "0.6s", animationFillMode: "forwards" }
                  : {}
              }
            >
              We&apos;re the family jewelers Massapequa has relied on for over
              forty years. Better repairs, honest prices, and the know-how to
              back it up — there&apos;s truly no one better.{" "}
              <Link
                href="/about"
                className="text-foreground underline underline-offset-4 hover:text-primary site-transition"
              >
                Read our story
              </Link>
              .
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group p-5 site-transition hover:scale-[1.02] rounded-md bg-white"
                >
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full mb-3 group-hover:bg-primary/20 site-transition bg-stone-50">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-medium text-foreground mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
