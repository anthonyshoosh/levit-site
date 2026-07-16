import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/levit/header"
import { Footer } from "@/components/levit/footer"

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-40 pb-24 text-center px-6">
        <h1 className="font-serif text-5xl text-foreground mb-4">
          Page not found
        </h1>
        <p className="text-muted-foreground mb-8">
          That page doesn&apos;t exist. Head back home or browse the gallery.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-4 rounded-full text-sm"
          >
            Home
          </Link>
          <Link
            href="/gallery"
            className="inline-flex items-center justify-center border border-foreground/20 px-8 py-4 rounded-full text-sm"
          >
            Gallery
          </Link>
        </div>
      </div>
      <Footer />
    </main>
  )
}
