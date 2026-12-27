import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { faqs } from "@/lib/faq"

export function FAQSection() {
  return (
    <section id="faq" className="scroll-mt-24 px-6 py-16 md:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <h2 className="mb-3.5 font-serif text-3xl font-normal text-balance text-ls-carbon-800 md:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mx-auto max-w-3xl leading-relaxed text-ls-carbon-500">
            Everything you need to know about LinkSight. Have a question not listed?{" "}
            <a
              href="mailto:support@linksightapp.com"
              className="whitespace-nowrap font-medium text-ls-carbon-800 underline decoration-ls-carbon-800/40 underline-offset-4 transition-colors hover:decoration-ls-carbon-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ls-carbon-800"
            >
              Contact our support
            </a>
            .
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-3 py-0 my-0">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-foreground/30"
            >
              <AccordionTrigger className="text-left text-base font-medium text-foreground hover:no-underline py-5">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5 leading-relaxed text-sm">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
