import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/levit/header"
import { Footer } from "@/components/levit/footer"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of service for ${siteConfig.name} in Massapequa Park, NY.`,
}

export default function TermsPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <article className="pt-28 pb-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
            Terms of Service
          </h1>
          <p className="text-sm text-muted-foreground mb-10">
            Last updated: July 16, 2026
          </p>

          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              Welcome to the website for {siteConfig.name}, located at{" "}
              {siteConfig.addressLine}. By using this site, you agree to these
              terms.
            </p>

            <h2 className="font-serif text-2xl text-foreground pt-4">
              Informational website
            </h2>
            <p>
              This website is for information and store discovery only. We do
              not sell jewelry online through this site. Pricing, availability,
              and custom work are confirmed in person or by phone.
            </p>

            <h2 className="font-serif text-2xl text-foreground pt-4">
              Gallery images
            </h2>
            <p>
              Images in our gallery show design examples and craftsmanship.
              Individual pieces, stones, and finishes may vary. Visit the store
              to view current inventory and discuss custom options.
            </p>

            <h2 className="font-serif text-2xl text-foreground pt-4">
              Accuracy
            </h2>
            <p>
              We aim to keep hours, contact details, and service descriptions
              accurate. If anything looks out of date, please call{" "}
              <a
                href={siteConfig.phoneHref}
                className="text-foreground underline underline-offset-4"
              >
                {siteConfig.phone}
              </a>{" "}
              to confirm.
            </p>

            <h2 className="font-serif text-2xl text-foreground pt-4">
              Contact
            </h2>
            <p>
              For questions about these terms, email{" "}
              <a
                href={siteConfig.emailHref}
                className="text-foreground underline underline-offset-4"
              >
                {siteConfig.email}
              </a>{" "}
              or visit us in Massapequa Park.
            </p>

            <p className="pt-6">
              <Link
                href="/"
                className="text-foreground underline underline-offset-4"
              >
                Back to home
              </Link>
            </p>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  )
}
