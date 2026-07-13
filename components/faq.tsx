"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"

const faqs = [
  {
    question: "How long does it take to build my website?",
    answer:
      "Timelines depend on the scope, design, integrations, and number of pages. We'll give you a clear schedule before we start.",
  },
  {
    question: "How does the monthly website program work?",
    answer:
      "Your website build has no upfront development cost. You pay $100 per month for hosting, maintenance, and support, with a three-month minimum commitment.",
  },
  {
    question: "Can you tailor the website to my business?",
    answer:
      "Absolutely. Tell us what your business needs and we'll tailor the website, features, and support around your goals.",
  },
  {
    question: "Will my website work on mobile?",
    answer:
      "Yes. Every website we build is fully responsive and optimized for phones, tablets, and desktops out of the box.",
  },
  {
    question: "Do you handle SEO?",
    answer:
      "Yes. Every website includes an SEO foundation, and our Sponsored SEO upgrade adds advanced optimization to help you rank higher and get found.",
  },
  {
    question: "What happens after my site launches?",
    answer:
      "We provide ongoing updates, maintenance, and support so your site stays fast, secure, and current. We're also here whenever you need changes or have questions.",
  },
]

export function FAQ() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })

  return (
    <section id="faq" ref={containerRef} className="py-32 relative">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-widest bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
            FAQ
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground text-balance">
            Frequently asked questions
          </h2>
          <p className="mt-6 text-lg text-muted-foreground text-balance">
            Everything you need to know. Still curious? Just reach out.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`item-${index}`}
                className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl px-6 mb-4 last:mb-0"
              >
                <AccordionTrigger className="text-base font-semibold text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
