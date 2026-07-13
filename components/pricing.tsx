"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Check, Puzzle, Clock, Zap, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const scrollToContact = () => {
  const element = document.getElementById("contact")
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" })
  }
}

const freeOffer = [
  { label: "Website Build", value: "$0" },
  { label: "Hosting & Maintenance", value: "$100/month" },
  { label: "Minimum Commitment", value: "3 Months" },
  { label: "Ownership Transfer", value: "Included" },
]

const freeIncludes = [
  "Fully Custom Website",
  "Mobile Optimization",
  "Contact Forms",
  "Basic SEO Foundation",
  "Ongoing Support",
  "Performance Optimization",
]

const addOns = [
  { icon: Puzzle, title: "Add-On Services", subtitle: "Tailored extras" },
  { icon: Clock, title: "On-Time Delivery Guarantee", subtitle: "+$100" },
  { icon: Zap, title: "Sponsored SEO Upgrade", subtitle: "Premium add-on" },
]

export function Pricing() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })

  return (
    <section id="pricing" ref={containerRef} className="py-32 relative overflow-hidden">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.12)_0%,transparent_70%)] blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
        {/* ---- Free Website Program (centerpiece) ---- */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-widest bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
            Free Custom Website Program
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground text-balance">
            Apply For A Free{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Website
            </span>
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground text-balance">
            No upfront website development cost. You only pay for hosting,
            maintenance, and support.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto max-w-2xl rounded-3xl border border-violet-500/30 bg-card/50 backdrop-blur-xl p-8 sm:p-10 shadow-[0_0_60px_-20px_rgba(168,85,247,0.6)]"
        >
          <div className="divide-y divide-border/60">
            {freeOffer.map((row) => (
              <div key={row.label} className="flex items-center justify-between py-4">
                <span className="text-muted-foreground">{row.label}</span>
                <span className="text-lg font-semibold text-foreground">{row.value}</span>
              </div>
            ))}
          </div>

          <ul className="mt-8 grid sm:grid-cols-2 gap-3">
            {freeIncludes.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500/30 to-pink-500/30 border border-violet-500/30">
                  <Check className="h-3 w-3 text-violet-300" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <Button
            onClick={scrollToContact}
            size="lg"
            className="mt-10 w-full bg-gradient-to-r from-violet-500 to-pink-500 text-white hover:opacity-90 rounded-full py-6 text-base group shadow-[0_0_40px_-10px_rgba(168,85,247,0.6)]"
          >
            Apply For A Free Website
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </motion.div>

        {/* Add-on services bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 rounded-3xl border border-border/60 bg-card/50 backdrop-blur-xl p-8"
        >
          <div className="grid sm:grid-cols-3 gap-6">
            {addOns.map((addon) => (
              <div key={addon.title} className="flex items-center gap-4">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-secondary text-foreground shrink-0">
                  <addon.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{addon.title}</div>
                  <div className="text-xs text-muted-foreground">{addon.subtitle}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tailor message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-balance">
            Contact us and tell us exactly what you need and we can tailor it exactly for your business.
          </p>
          <Button
            onClick={scrollToContact}
            size="lg"
            className="mt-6 bg-foreground text-background hover:bg-foreground/90 px-8 py-6 text-base"
          >
            Contact Us
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
