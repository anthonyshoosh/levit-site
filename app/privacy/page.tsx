import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/levit/header"
import { Footer } from "@/components/levit/footer"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${siteConfig.name} in Massapequa Park, NY.`,
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <article className="pt-28 pb-20">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground mb-10">
            Last updated: July 16, 2026
          </p>

          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              {siteConfig.name} (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or
              &ldquo;our&rdquo;) operates a local jewelry store at{" "}
              {siteConfig.addressLine}. This policy explains how we handle
              information when you visit our website.
            </p>

            <h2 className="font-serif text-2xl text-foreground pt-4">
              Information we collect
            </h2>
            <p>
              Our website does not include online shopping, account signups, or
              email newsletter forms. If you contact us by phone or email, we
              use the details you share only to respond and provide store
              services.
            </p>

            <h2 className="font-serif text-2xl text-foreground pt-4">
              Analytics
            </h2>
            <p>
              We may use privacy-conscious website analytics (such as Vercel
              Analytics) to understand general traffic patterns. These tools
              help us improve the site and do not require you to create an
              account.
            </p>

            <h2 className="font-serif text-2xl text-foreground pt-4">
              Third-party links
            </h2>
            <p>
              Our site may link to Google Maps, Facebook, Yelp, or other
              external services. Their privacy practices are governed by their
              own policies.
            </p>

            <h2 className="font-serif text-2xl text-foreground pt-4">
              Contact
            </h2>
            <p>
              Questions about this policy? Call{" "}
              <a
                href={siteConfig.phoneHref}
                className="text-foreground underline underline-offset-4"
              >
                {siteConfig.phone}
              </a>{" "}
              or email{" "}
              <a
                href={siteConfig.emailHref}
                className="text-foreground underline underline-offset-4"
              >
                {siteConfig.email}
              </a>
              .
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
