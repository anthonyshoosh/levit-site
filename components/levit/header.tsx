"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Phone } from "lucide-react"
import { siteConfig } from "@/lib/site"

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
            <Link
              href="/gallery"
              className="text-sm tracking-wide text-foreground/70 hover:text-foreground site-transition"
            >
              Gallery
            </Link>
            <Link
              href="/#about"
              className="text-sm tracking-wide text-foreground/70 hover:text-foreground site-transition"
            >
              About
            </Link>
            <Link
              href="/#services"
              className="text-sm tracking-wide text-foreground/70 hover:text-foreground site-transition"
            >
              Services
            </Link>
            <Link
              href="/#visit"
              className="text-sm tracking-wide text-foreground/70 hover:text-foreground site-transition"
            >
              Visit
            </Link>
          </div>

          <Link href="/" className="absolute left-1/2 -translate-x-1/2 max-w-[calc(100%-7rem)]">
            <h1 className="font-serif text-2xl xl:text-3xl tracking-wider text-foreground whitespace-nowrap text-center">
              <span className="md:hidden">{siteConfig.name}</span>
              <span className="hidden md:inline">
                {siteConfig.name}, Massapequa Park.
              </span>
            </h1>
          </Link>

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
            isMenuOpen ? "max-h-64 pb-6" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-4 pt-4 border-t border-border/50">
            <Link
              href="/gallery"
              onClick={closeMenu}
              className="text-sm tracking-wide text-foreground/70 hover:text-foreground site-transition"
            >
              Gallery
            </Link>
            <Link
              href="/#about"
              onClick={closeMenu}
              className="text-sm tracking-wide text-foreground/70 hover:text-foreground site-transition"
            >
              About
            </Link>
            <Link
              href="/#services"
              onClick={closeMenu}
              className="text-sm tracking-wide text-foreground/70 hover:text-foreground site-transition"
            >
              Services
            </Link>
            <Link
              href="/#visit"
              onClick={closeMenu}
              className="text-sm tracking-wide text-foreground/70 hover:text-foreground site-transition"
            >
              Visit
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}
