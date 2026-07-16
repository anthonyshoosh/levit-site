"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Phone } from "lucide-react"
import { Logo } from "@/components/levit/logo"
import { siteConfig } from "@/lib/site"

const navLinks = [
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/visit", label: "Visit" },
  { href: "/faq", label: "FAQ" },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <nav
        className="max-w-7xl mx-auto px-6 lg:px-8 backdrop-blur-md rounded-lg py-0 my-0 animate-scale-fade-in bg-[rgba(255,255,255,0.4)] border border-[rgba(255,255,255,0.32)]"
        style={{ boxShadow: "rgba(0, 0, 0, 0.1) 0px 10px 50px" }}
      >
        <div className="flex items-center justify-between h-[68px]">
          <button
            type="button"
            className="lg:hidden p-2 text-foreground/80 hover:text-foreground site-transition"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm tracking-wide text-foreground/70 hover:text-foreground site-transition"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="absolute left-1/2 -translate-x-1/2 max-w-[calc(100%-7rem)] flex justify-center">
            <Logo
              variant="wordmark"
              priority
              className="h-8 w-auto sm:h-9 md:h-10"
            />
          </div>

          <div className="flex items-center gap-4">
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 p-2 text-foreground/70 hover:text-foreground site-transition"
              aria-label={`Call ${siteConfig.name}`}
            >
              <Phone className="w-5 h-5" />
              <span className="hidden lg:inline text-sm tracking-wide">
                {siteConfig.phone}
              </span>
            </a>
          </div>
        </div>

        <div
          className={`lg:hidden overflow-hidden site-transition ${
            isMenuOpen ? "max-h-80 pb-6" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-4 pt-4 border-t border-border/50">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="text-sm tracking-wide text-foreground/70 hover:text-foreground site-transition"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  )
}
