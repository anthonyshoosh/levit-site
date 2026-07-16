import type { FaqItem } from "@/lib/faqs"
import { FaqJsonLd } from "@/components/levit/json-ld"

type FaqSectionProps = {
  faqs: FaqItem[]
  heading?: string
  includeSchema?: boolean
}

export function FaqSection({
  faqs,
  heading = "Frequently asked questions",
  includeSchema = true,
}: FaqSectionProps) {
  return (
    <section className="pt-4" aria-labelledby="faq-heading">
      {includeSchema ? <FaqJsonLd faqs={faqs} /> : null}
      <h2 id="faq-heading" className="font-serif text-2xl md:text-3xl text-foreground pt-6 mb-6">
        {heading}
      </h2>
      <div className="space-y-6">
        {faqs.map((faq) => (
          <div key={faq.question}>
            <h3 className="font-serif text-xl text-foreground mb-2">
              {faq.question}
            </h3>
            <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
