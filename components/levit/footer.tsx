"use client"

import Link from "next/link"
import { Facebook, Phone, Mail, MapPin } from "lucide-react"
import { Logo } from "@/components/levit/logo"
import { siteConfig } from "@/lib/site"
import { services } from "@/lib/services"

const footerLinks = {
  explore: [
    { name: "Full Gallery", href: "/gallery" },
    { name: "Guides", href: "/guides" },
    { name: "FAQ", href: "/faq" },
    { name: "About", href: "/about" },
    { name: "Reviews", href: "/#reviews" },
  ],
  services: services.map((service) => ({
    name: service.name,
    href: service.href,
  })),
  visit: [
    { name: "Hours & Directions", href: "/visit" },
    { name: "Call Us", href: siteConfig.phoneHref, external: true },
    { name: "Email", href: siteConfig.emailHref, external: true },
    { name: "Google Maps", href: siteConfig.mapsUrl, external: true },
  ],
}

export function Footer() {
  return (
    <footer className="bg-card pt-20 pb-10 relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none select-none z-0">
        <span className="font-serif text-[200px] sm:text-[200px] md:text-[400px] lg:text-[400px] xl:text-[400px] font-bold text-white/20 whitespace-nowrap leading-none">
          Levit
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4">
              <Logo variant="wordmark" className="h-10 w-auto" />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Family-owned jewelers in Massapequa Park for 40+ years. Honest
              pricing, expert repairs, and fine jewelry you can trust.
            </p>

            <div className="space-y-3 mb-6 text-sm text-muted-foreground">
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-foreground site-transition"
              >
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{siteConfig.addressLine}</span>
              </a>
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-2 hover:text-foreground site-transition"
              >
                <Phone className="w-4 h-4 shrink-0" />
                {siteConfig.phone}
              </a>
              <a
                href={siteConfig.emailHref}
                className="flex items-center gap-2 hover:text-foreground site-transition"
              >
                <Mail className="w-4 h-4 shrink-0" />
                {siteConfig.email}
              </a>
            </div>

            <div className="space-y-1 text-sm text-muted-foreground mb-6">
              {siteConfig.hours.map((row) => (
                <p key={row.days}>
                  <span className="text-foreground/80">{row.days}:</span> {row.time}
                </p>
              ))}
            </div>

            <a
              href={siteConfig.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-background inline-flex items-center justify-center text-foreground/60 hover:text-foreground site-transition site-shadow"
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>

          <div>
            <h3 className="font-medium text-foreground mb-4">Explore</h3>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground site-transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-foreground mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground site-transition"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-foreground mb-4">Visit</h3>
            <ul className="space-y-3">
              {footerLinks.visit.map((link) => (
                <li key={link.name}>
                  {"external" in link && link.external ? (
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        link.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="text-sm text-muted-foreground hover:text-foreground site-transition"
                    >
                      {link.name}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground site-transition"
                    >
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="text-sm text-muted-foreground hover:text-foreground site-transition"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-sm text-muted-foreground hover:text-foreground site-transition"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
