import Link from "next/link"
import { Header } from "@/components/levit/header"
import { Footer } from "@/components/levit/footer"
import { PageCta } from "@/components/levit/page-cta"

type Breadcrumb = {
  label: string
  href?: string
}

type SeoArticleProps = {
  title: string
  intro: string
  breadcrumbs?: Breadcrumb[]
  children: React.ReactNode
  related?: { href: string; label: string }[]
  showCta?: boolean
}

export function SeoArticle({
  title,
  intro,
  breadcrumbs,
  children,
  related,
  showCta = true,
}: SeoArticleProps) {
  return (
    <main className="min-h-screen">
      <Header />
      <article className="pt-28 pb-16">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          {breadcrumbs && breadcrumbs.length > 0 ? (
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                {breadcrumbs.map((crumb, index) => (
                  <li key={crumb.label} className="flex items-center gap-2">
                    {index > 0 ? <span aria-hidden>/</span> : null}
                    {crumb.href ? (
                      <Link
                        href={crumb.href}
                        className="hover:text-foreground site-transition"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-foreground/80">{crumb.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-6 text-balance">
            {title}
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-12">
            {intro}
          </p>

          <div className="space-y-6 text-muted-foreground leading-relaxed [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:md:text-3xl [&_h2]:text-foreground [&_h2]:pt-6 [&_h2]:mb-2 [&_h3]:font-serif [&_h3]:text-xl [&_h3]:text-foreground [&_h3]:pt-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-2 [&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4">
            {children}
          </div>

          {related && related.length > 0 ? (
            <aside className="mt-14 pt-10 border-t border-border/50">
              <h2 className="font-serif text-2xl text-foreground mb-4">
                Related
              </h2>
              <ul className="space-y-3">
                {related.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-muted-foreground hover:text-foreground site-transition underline-offset-4 hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          ) : null}
        </div>
      </article>
      {showCta ? <PageCta /> : null}
      <Footer />
    </main>
  )
}
