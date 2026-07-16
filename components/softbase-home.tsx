"use client"

import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  Clock3,
  Code2,
  Gauge,
  Globe2,
  FlaskConical,
  Layers3,
  Mail,
  MapPin,
  Menu,
  MonitorSmartphone,
  Palette,
  Search,
  ShieldCheck,
  Sprout,
  Star,
  TreePine,
  TrendingUp,
  X,
  Zap,
} from "lucide-react"
import { FormEvent, Fragment, useEffect, useState } from "react"
import { toast } from "sonner"
import { sendContactInquiryAction } from "@/lib/email"

const projects = [
  {
    site: "elitelandscapesllc.com",
    name: "Elite Landscaping",
    category: "Lawncare",
    description: "A polished service site with online booking, automated follow-ups, and a conversion-first customer journey.",
    image: "https://i.postimg.cc/nzGt3JZx/Screenshot-2026-05-13-at-8-48-49-PM.png",
    href: "https://elitelandscapesllc.com",
  },
  {
    site: "trullcontracting.com",
    name: "Trull Contracting",
    category: "Construction",
    description: "A confident digital presence for a heavy civil contractor built around capabilities, trust, and clear inquiries.",
    image: "https://i.postimg.cc/3wngHyKQ/trull-contracting-cropped.png",
    href: "#contact",
  },
  {
    site: "smithlawnscapes.com",
    name: "Smith Lawnscapes",
    category: "Landscaping",
    description: "A responsive local-services website that makes the company easy to discover, trust, and contact.",
    image: "https://i.postimg.cc/rspFWmW6/Screenshot-2026-05-13-at-9-13-50-PM.png",
    href: "https://smithlawnscapes.com",
  },
  {
    site: "omisushimi.com",
    name: "Omi Sushi",
    category: "Restaurant",
    description: "A vibrant restaurant experience designed for fast menu discovery and effortless online ordering.",
    image: "https://i.postimg.cc/tJvWBKTM/Screenshot-2026-05-13-at-10-15-18-PM.png",
    href: "https://omisushimi.com",
  },
  {
    site: "kabbamobile.com",
    name: "Kabba Mobile",
    category: "Mobile Mechanic",
    description: "A direct-response website that turns urgent repair searches into qualified service requests.",
    image: "https://i.postimg.cc/TYZWhq5B/Screenshot-2026-05-15-at-6-15-06-PM.png",
    href: "#contact",
  },
]

const services = [
  {
    title: "Web Development",
    description: "Fast, scalable websites and platforms engineered to load instantly and turn attention into action.",
    tags: ["Next.js", "React", "Headless CMS"],
    icon: Code2,
  },
  {
    title: "App Development",
    description: "Thoughtful web and mobile products with strong foundations, useful interfaces, and room to scale.",
    tags: ["Web apps", "Mobile apps", "APIs"],
    icon: MonitorSmartphone,
  },
  {
    title: "Product Design",
    description: "Distinctive brands and interfaces that make complex products feel clear, credible, and easy to use.",
    tags: ["UI/UX", "Brand identity", "Design systems"],
    icon: Palette,
  },
  {
    title: "Automation & AI",
    description: "Practical automations and AI workflows that remove busywork and help your team operate faster.",
    tags: ["AI integration", "Chatbots", "Workflows"],
    icon: Bot,
    featured: true,
  },
  {
    title: "SEO & Analytics",
    description: "A search-ready foundation and clear performance data that help visibility compound over time.",
    tags: ["Technical SEO", "Analytics", "A/B testing"],
    icon: Search,
  },
  {
    title: "Care & Optimization",
    description: "Ongoing monitoring, maintenance, and conversion improvements that keep your digital presence sharp.",
    tags: ["Maintenance", "CRO", "Monitoring"],
    icon: Gauge,
  },
]

const industries = [
  "Landscaping",
  "Contractors",
  "Restaurants",
  "Barbershops",
  "Home Services",
  "Retail & E-commerce",
  "Professional Services",
  "Growing Startups",
]

const processSteps = [
  ["01", "Discover", "We get clear on your business, customer, offer, and the outcome the project needs to create."],
  ["02", "Design", "We shape the strategy into a distinctive, conversion-focused experience before code begins."],
  ["03", "Build", "We engineer a fast, responsive product with a clean foundation and thoughtful interactions."],
  ["04", "Launch", "We test the full experience, connect the essentials, and launch with confidence."],
  ["05", "Grow", "We support, optimize, and evolve the product as your business and opportunities expand."],
]

const reviews = [
  {
    quote: "They listened to what we actually needed and delivered on time. Our new site is getting us good leads.",
    initials: "EL",
    role: "Owner, Elite Landscape",
  },
  {
    quote: "Softbase Labs listened to exactly what I needed and delivered something beautiful. New members tell me they signed up because of how professional we look online.",
    initials: "SL",
    role: "Owner, Smith Landscaping",
  },
  {
    quote: "They took our outdated website and turned it into something we are actually proud to show off. The booking system has saved us hours every week.",
    initials: "SF",
    role: "Slick Fades Barbershop",
  },
]

const trustedLogos = [
  {
    key: "elite",
    node: (
      <span className="sbl-logo sbl-logo--stacked">
        <TreePine aria-hidden="true" size={14} />
        <b>ELITE</b>
        <small>LANDSCAPING</small>
      </span>
    ),
  },
  {
    key: "trull",
    node: (
      <span className="sbl-logo sbl-logo--condensed">
        <b>TRULL</b>
        <small>CONTRACTING</small>
      </span>
    ),
  },
  {
    key: "smith",
    node: (
      <span className="sbl-logo sbl-logo--mark">
        <Sprout aria-hidden="true" size={19} />
        <b>Smith Lawnscapes</b>
      </span>
    ),
  },
  {
    key: "omi",
    node: (
      <span className="sbl-logo sbl-logo--spaced">
        <b>OMI</b>
        <small>SUSHI</small>
      </span>
    ),
  },
  {
    key: "kabba",
    node: (
      <span className="sbl-logo sbl-logo--italic">
        <b>KABBA</b>
        <small>MOBILE</small>
      </span>
    ),
  },
]

interface QuoteButtonProps {
  compact?: boolean
  onClick: () => void
}

function QuoteButton({ compact = false, onClick }: QuoteButtonProps) {
  return (
    <button className={compact ? "sbl-button sbl-button--compact" : "sbl-button"} onClick={onClick} type="button">
      Start a project <ArrowRight aria-hidden="true" size={18} strokeWidth={2.4} />
    </button>
  )
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className={compact ? "sbl-brand sbl-brand--compact" : "sbl-brand"}>
      <FlaskConical aria-hidden="true" className="sbl-brand__icon" size={24} strokeWidth={2.5} />
      <span>SOFTBASELABS</span>
    </span>
  )
}

function Header({ onQuote }: { onQuote: () => void }) {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24)
    updateHeader()
    window.addEventListener("scroll", updateHeader, { passive: true })
    return () => window.removeEventListener("scroll", updateHeader)
  }, [])

  useEffect(() => {
    document.body.classList.toggle("sbl-lock-scroll", drawerOpen)
    return () => document.body.classList.remove("sbl-lock-scroll")
  }, [drawerOpen])

  const closeDrawer = () => setDrawerOpen(false)

  return (
    <>
      <header className={scrolled ? "sbl-header sbl-header--scrolled" : "sbl-header"}>
        <div className="sbl-header__inner">
          <Link aria-label="Softbase Labs home" href="#top"><Brand compact /></Link>
          <nav aria-label="Primary navigation" className="sbl-nav">
            <div className="sbl-nav__group">
              <a href="#services">Services <ChevronDown size={14} /></a>
              <div className="sbl-nav__menu">
                {services.map((service) => <a href="#services" key={service.title}>{service.title}</a>)}
              </div>
            </div>
            <a href="#industries">Industries</a>
            <a href="#work">Our Work</a>
            <a href="#process">Process</a>
            <Link href="/blog">Blog</Link>
          </nav>
          <div className="sbl-header__cta">
            <a className="sbl-email" href="mailto:softbaselabs@gmail.com"><Mail size={15} />softbaselabs@gmail.com</a>
            <QuoteButton compact onClick={onQuote} />
          </div>
          <button aria-expanded={drawerOpen} aria-label="Open navigation" className="sbl-menu-button" onClick={() => setDrawerOpen(true)} type="button"><Menu size={26} /></button>
        </div>
      </header>
      <div aria-hidden={!drawerOpen} className={drawerOpen ? "sbl-scrim sbl-scrim--open" : "sbl-scrim"} onClick={closeDrawer} />
      <aside aria-hidden={!drawerOpen} className={drawerOpen ? "sbl-drawer sbl-drawer--open" : "sbl-drawer"}>
        <button aria-label="Close navigation" className="sbl-drawer__close" onClick={closeDrawer} type="button"><X size={20} /></button>
        <Brand />
        <nav aria-label="Mobile navigation" className="sbl-drawer__nav">
          {[["Services", "#services"], ["Industries", "#industries"], ["Our Work", "#work"], ["Process", "#process"], ["Free Website", "#pricing"]].map(([label, href]) => (
            <a href={href} key={label} onClick={closeDrawer}>{label}</a>
          ))}
          <Link href="/blog" onClick={closeDrawer}>Blog</Link>
        </nav>
        <a className="sbl-drawer__email" href="mailto:softbaselabs@gmail.com"><Mail size={17} />softbaselabs@gmail.com</a>
        <QuoteButton onClick={() => { closeDrawer(); onQuote() }} />
      </aside>
    </>
  )
}

function Hero({ onQuote }: { onQuote: () => void }) {
  const [activeProject, setActiveProject] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const rotation = window.setInterval(() => setActiveProject((current) => (current + 1) % projects.length), 4200)
    return () => window.clearInterval(rotation)
  }, [paused])

  const project = projects[activeProject]

  return (
    <section className="sbl-hero" id="top">
      <div className="sbl-hero__glow" />
      <div className="sbl-hero__inner">
        <div className="sbl-hero__copy">
          <p className="sbl-eyebrow"><span />WEB · APPS · DESIGN · AUTOMATION</p>
          <h1>Digital experiences, <span>built to convert.</span></h1>
          <p className="sbl-hero__lede">Softbase Labs designs and engineers high-performance websites, applications, CRMs, and AI-powered automations for companies ready to operate smarter and grow faster.</p>
          <div className="sbl-hero__actions">
            <QuoteButton onClick={onQuote} />
            <a className="sbl-button sbl-button--ghost" href="#work">See our work</a>
          </div>
          <div className="sbl-hero__trust">
            <span className="sbl-stars" aria-label="Five stars">{Array.from({ length: 5 }, (_, index) => <Star fill="currentColor" key={index} size={18} />)}</span>
            <span><strong>Built for growth</strong> · Fully custom · Fast by default</span>
          </div>
        </div>
        <div className="sbl-showcase" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <div className="sbl-browser">
            <div className="sbl-browser__bar">
              <span className="sbl-browser__dots"><i /><i /><i /></span>
              <span className="sbl-browser__url"><ShieldCheck size={12} />{project.site}</span>
            </div>
            <div className="sbl-browser__screen">
              {projects.map((item, index) => (
                <Image alt={`${item.name} website by Softbase Labs`} className={index === activeProject ? "sbl-browser__shot sbl-browser__shot--active" : "sbl-browser__shot"} fill key={item.site} priority={index === 0} sizes="(max-width: 860px) 86vw, 520px" src={item.image} unoptimized />
              ))}
            </div>
          </div>
          <p className="sbl-showcase__caption"><span /> <strong>{project.name}</strong> · {project.category}</p>
          <p className="sbl-performance"><Zap size={14} />conversion-focused build <b>FAST</b><strong>Softbase Labs</strong></p>
        </div>
      </div>
    </section>
  )
}

function TrustWall() {
  const logos = Array.from({ length: 6 }, () => trustedLogos).flat()
  return (
    <section aria-label="Selected Softbase Labs clients" className="sbl-trust-wall">
      <p>SELECTED WORK FOR AMBITIOUS LOCAL BUSINESSES</p>
      <div className="sbl-trust-track">
        {logos.map((logo, index) => <Fragment key={`${logo.key}-${index}`}>{logo.node}</Fragment>)}
      </div>
    </section>
  )
}

function Services({ onQuote }: { onQuote: () => void }) {
  return (
    <section className="sbl-section" id="services">
      <div className="sbl-container">
        <SectionHeading eyebrow="SERVICES" title="Web, apps, design & automation — all under one roof." copy="One flexible team for strategy, product design, engineering, automation, launch, and growth." />
        <div className="sbl-services-grid">
          {services.map((service) => {
            const ServiceIcon = service.icon
            return (
              <button className="sbl-service-card" key={service.title} onClick={onQuote} type="button">
                <span className="sbl-service-card__icon"><ServiceIcon size={22} /></span>
                <span className="sbl-service-card__title"><h3>{service.title}</h3>{service.featured ? <small>MOST REQUESTED</small> : null}</span>
                <span className="sbl-service-card__description">{service.description}</span>
                <span className="sbl-service-card__tags">{service.tags.join(" · ")}</span>
                <ArrowRight className="sbl-service-card__arrow" size={19} />
              </button>
            )
          })}
        </div>
        <article className="sbl-service-callout">
          <span className="sbl-service-card__icon"><Layers3 size={22} /></span>
          <div><h3>Not sure what your project needs?</h3><p>Tell us where you are trying to go and we will recommend the clearest route.</p></div>
          <QuoteButton compact onClick={onQuote} />
        </article>
      </div>
    </section>
  )
}

function SectionHeading({ copy, eyebrow, title }: { copy: string; eyebrow: string; title: string }) {
  return (
    <div className="sbl-section-heading">
      <p className="sbl-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{copy}</p>
    </div>
  )
}

function Difference({ onQuote }: { onQuote: () => void }) {
  return (
    <section className="sbl-section sbl-section--difference">
      <div className="sbl-container sbl-difference">
        <div className="sbl-difference__visual">
          <div className="sbl-workbench__top"><span>softbase / delivery-system</span><span>LIVE</span></div>
          <div className="sbl-workbench__grid">
            {[['01', 'Strategy', TrendingUp], ['02', 'Design', Palette], ['03', 'Build', Code2], ['04', 'Optimize', Gauge]].map(([number, label, Icon]) => {
              const WorkIcon = Icon as typeof TrendingUp
              return <div key={label as string}><span>{number as string}</span><WorkIcon size={23} /><strong>{label as string}</strong></div>
            })}
          </div>
          <div className="sbl-workbench__footer"><span><span /> One accountable team</span><strong>4× CONNECTED</strong></div>
        </div>
        <div className="sbl-difference__copy">
          <p className="sbl-eyebrow">WHY SOFTBASE</p>
          <h2>A product partner — not a vendor that disappears after launch.</h2>
          <p>We connect strategy, design, engineering, and growth so every decision supports the same business outcome. You get direct communication, clear thinking, and a product built for the long run.</p>
          <ul>
            <li><Check size={18} /><span><strong>One connected team</strong> — fewer handoffs, faster decisions, and a more coherent product.</span></li>
            <li><Check size={18} /><span><strong>Built around outcomes</strong> — every screen and feature earns its place.</span></li>
            <li><Check size={18} /><span><strong>Modern by default</strong> — responsive, accessible, performant, and ready to evolve.</span></li>
          </ul>
          <QuoteButton onClick={onQuote} />
        </div>
      </div>
    </section>
  )
}

function Discovery({ onQuote }: { onQuote: () => void }) {
  return (
    <div className="sbl-light-band">
      <section className="sbl-section" id="industries">
        <div className="sbl-container">
          <SectionHeading eyebrow="INDUSTRIES" title="Built for businesses that win on trust." copy="From the first search to the final click, we create digital experiences that make the next step feel obvious." />
          <div className="sbl-industries-grid">
            {industries.map((industry, index) => <a href="#contact" key={industry}><span>{String(index + 1).padStart(2, "0")}</span>{industry}<ArrowRight size={18} /></a>)}
          </div>
        </div>
      </section>
      <section className="sbl-section sbl-offer-section" id="pricing">
        <div className="sbl-container sbl-offer">
          <div>
            <p className="sbl-eyebrow">FREE CUSTOM WEBSITE PROGRAM</p>
            <h2>A premium website. Zero build fee.</h2>
            <p>Selected local businesses receive a fully custom website at no upfront design or development cost. Hosting, support, and growth services keep everything running after launch.</p>
            <button className="sbl-text-link" onClick={onQuote} type="button">See if you qualify <ArrowRight size={17} /></button>
          </div>
          <div className="sbl-offer__card">
            <span>SPONSORED BUILD</span>
            <strong>$0</strong>
            <small>UPFRONT DESIGN + DEVELOPMENT</small>
            <ul>
              <li><Check size={16} />Fully custom build</li>
              <li><Check size={16} />Mobile optimized</li>
              <li><Check size={16} />SEO foundation</li>
              <li><Check size={16} />Contact forms included</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="sbl-section" id="process">
        <div className="sbl-container">
          <SectionHeading eyebrow="HOW IT WORKS" title="A clear path from idea to impact." copy="Five focused stages, one accountable team, and no mystery around what happens next." />
          <ol className="sbl-process">
            {processSteps.map(([number, title, description]) => <li key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div></li>)}
          </ol>
        </div>
      </section>
    </div>
  )
}

function Work() {
  return (
    <section className="sbl-section sbl-section--light" id="work">
      <div className="sbl-container">
        <SectionHeading eyebrow="OUR WORK" title="Digital products built to do a job." copy="Responsive, fast, and designed around real customer behavior — a selection of recent Softbase Labs work." />
        <div className="sbl-work-grid">
          {projects.map((project) => (
            <a className="sbl-work-card" href={project.href} key={project.name} rel={project.href.startsWith("http") ? "noreferrer" : undefined} target={project.href.startsWith("http") ? "_blank" : undefined}>
              <div className="sbl-work-card__image"><Image alt={`${project.name} website by Softbase Labs`} fill sizes="(max-width: 560px) 100vw, (max-width: 860px) 50vw, 33vw" src={project.image} unoptimized /></div>
              <div className="sbl-work-card__meta"><span>{project.category}</span><h3>{project.name}</h3><p>{project.description}</p><b>{project.href.startsWith("http") ? "Visit website" : "Start a similar project"} <ArrowRight size={16} /></b></div>
            </a>
          ))}
        </div>
        <p className="sbl-work-cta"><Link className="sbl-button" href="/book">Book a project call <ArrowRight size={18} /></Link></p>
      </div>
    </section>
  )
}

function Reviews() {
  return (
    <section className="sbl-section">
      <div className="sbl-container">
        <SectionHeading eyebrow="CLIENT FEEDBACK" title="Built together. Remembered for results." copy="Straightforward collaboration and digital work our clients are proud to put in front of customers." />
        <div className="sbl-reviews-grid">
          {reviews.map((review) => <blockquote className="sbl-review" key={review.role}><div className="sbl-review__stars">{Array.from({ length: 5 }, (_, index) => <Star fill="currentColor" key={index} size={15} />)}</div><p>“{review.quote}”</p><footer><span>{review.initials}</span><cite>{review.role}<small>Softbase Labs client</small></cite></footer></blockquote>)}
        </div>
      </div>
    </section>
  )
}

interface InquiryFormProps {
  compact?: boolean
  onSuccess?: () => void
}

function InquiryForm({ compact = false, onSuccess }: InquiryFormProps) {
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get("name") || "").trim()
    const email = String(formData.get("email") || "").trim()
    const company = String(formData.get("company") || "").trim()
    const service = String(formData.get("service") || "").trim()
    const details = String(formData.get("details") || "").trim()

    if (!name || !email || !details) {
      toast.error("Please add your name, email, and project details.")
      return
    }

    setSubmitting(true)
    const result = await sendContactInquiryAction({ name, email, company: company || undefined, message: `${service ? `Project type: ${service}\n\n` : ""}${details}` })
    setSubmitting(false)

    if (!result.success) {
      toast.error(result.error || "Something went wrong. Please email us directly.")
      return
    }

    form.reset()
    setSubmitted(true)
    toast.success("Message sent. We will reply within 24 hours.")
    window.setTimeout(() => setSubmitted(false), 3500)
    onSuccess?.()
  }

  return (
    <form className={compact ? "sbl-form sbl-form--compact" : "sbl-form"} onSubmit={handleSubmit}>
      <label>NAME<input autoComplete="name" name="name" placeholder="Jane Smith" /></label>
      <label>COMPANY<input autoComplete="organization" name="company" placeholder="Acme Co." /></label>
      <label className="sbl-form__wide">EMAIL<input autoComplete="email" name="email" placeholder="jane@acme.com" type="email" /></label>
      <label className="sbl-form__wide">WHAT DO YOU NEED?<select defaultValue="Website Design" name="service"><option>Website Design</option><option>Web or Mobile App</option><option>Automation & AI</option><option>SEO & Analytics</option><option>Free Website Program</option><option>Not sure yet</option></select></label>
      <label className="sbl-form__wide">PROJECT DETAILS<textarea name="details" placeholder="Tell us about your business, goals, and timeline..." /></label>
      <button className="sbl-button sbl-form__submit sbl-form__wide" disabled={submitting || submitted} type="submit">{submitting ? "Sending..." : submitted ? "Message sent" : "Send project details"}<ArrowRight size={18} /></button>
    </form>
  )
}

function Contact({ onQuote }: { onQuote: () => void }) {
  return (
    <section className="sbl-contact" id="contact">
      <div className="sbl-contact__glow" />
      <div className="sbl-container sbl-contact__inner">
        <div className="sbl-contact__copy">
          <p className="sbl-eyebrow">START A PROJECT</p>
          <h2>Let’s build the next version of your business.</h2>
          <p>Share the opportunity, problem, or ambitious idea. We will come back with honest thinking and a clear next step, usually within one business day.</p>
          <ul className="sbl-contact-details">
            <li><Mail size={18} /><span><strong>Email</strong><small><a href="mailto:softbaselabs@gmail.com">softbaselabs@gmail.com</a></small></span></li>
            <li><Globe2 size={18} /><span><strong>Service area</strong><small>Remote-first · Serving businesses across the U.S.</small></span></li>
            <li><Clock3 size={18} /><span><strong>Response time</strong><small>Within one business day</small></span></li>
          </ul>
        </div>
        <InquiryForm />
        <div className="sbl-network" aria-label="Softbase Labs serves businesses across the United States">
          <div className="sbl-network__grid" />
          <span className="sbl-network__marker sbl-network__marker--one"><MapPin size={18} /></span>
          <span className="sbl-network__marker sbl-network__marker--two"><MapPin size={18} /></span>
          <span className="sbl-network__marker sbl-network__marker--three"><MapPin size={18} /></span>
          <span className="sbl-network__line sbl-network__line--one" />
          <span className="sbl-network__line sbl-network__line--two" />
          <p><Globe2 size={14} />Remote-first collaboration · U.S. wide</p>
        </div>
      </div>
      <button className="sbl-contact__modal-trigger" onClick={onQuote} type="button">Open project form</button>
    </section>
  )
}

function QuoteModal({ onClose, open }: { onClose: () => void; open: boolean }) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") onClose() }
    if (open) window.addEventListener("keydown", closeOnEscape)
    return () => window.removeEventListener("keydown", closeOnEscape)
  }, [onClose, open])

  if (!open) return null

  return (
    <div aria-modal="true" className="sbl-modal" onMouseDown={onClose} role="dialog">
      <div className="sbl-modal__card" onMouseDown={(event) => event.stopPropagation()}>
        <button aria-label="Close project form" className="sbl-modal__close" onClick={onClose} type="button"><X size={21} /></button>
        <aside className="sbl-modal__aside">
          <p className="sbl-eyebrow">LET’S BUILD SOMETHING</p>
          <h2>Start a project.</h2>
          <p>One accountable partner for strategy, design, development, automation, and growth.</p>
          <ul className="sbl-contact-details">
            <li><Check size={18} /><span><strong>Clear recommendations</strong><small>Built around your goals, not a generic package.</small></span></li>
            <li><Check size={18} /><span><strong>Fast response</strong><small>Usually within one business day.</small></span></li>
            <li><Check size={18} /><span><strong>No-pressure first step</strong><small>Honest fit, scope, and next steps.</small></span></li>
          </ul>
          <a className="sbl-modal__email" href="mailto:softbaselabs@gmail.com"><Mail size={16} />softbaselabs@gmail.com</a>
        </aside>
        <div className="sbl-modal__form"><InquiryForm compact onSuccess={onClose} /></div>
      </div>
    </div>
  )
}

function Footer() {
  const footerColumns = [
    ["SERVICES", ["Web Development", "App Development", "Product Design", "Automation & AI", "SEO & Analytics"]],
    ["INDUSTRIES", ["Landscaping", "Contractors", "Restaurants", "Home Services", "Startups"]],
    ["EXPLORE", ["Our Work", "Process", "Free Website", "Blog", "Book a Call"]],
  ] as const

  return (
    <footer className="sbl-footer">
      <div className="sbl-footer__top">
        <div className="sbl-footer__brand">
          <Brand />
          <p>Web, apps, design, automation, and growth systems for businesses ready to move forward.</p>
          <a href="mailto:softbaselabs@gmail.com"><Mail size={16} />softbaselabs@gmail.com</a>
        </div>
        <div className="sbl-footer__links">
          {footerColumns.map(([title, links]) => <div key={title}><h3>{title}</h3>{links.map((link) => <a href={link === "Blog" ? "/blog" : link === "Book a Call" ? "/book" : link === "Our Work" ? "#work" : link === "Process" ? "#process" : link === "Free Website" ? "#pricing" : "#contact"} key={link}>{link}</a>)}</div>)}
        </div>
      </div>
      <div className="sbl-footer__bottom"><span>© {new Date().getFullYear()} Softbase Labs. All rights reserved.</span><span>Beautifully engineered for real business outcomes.</span></div>
    </footer>
  )
}

export function SoftbaseHome() {
  const [quoteOpen, setQuoteOpen] = useState(false)

  useEffect(() => {
    document.body.classList.toggle("sbl-lock-scroll", quoteOpen)
    return () => document.body.classList.remove("sbl-lock-scroll")
  }, [quoteOpen])

  return (
    <main className="sbl-page">
      <Header onQuote={() => setQuoteOpen(true)} />
      <Hero onQuote={() => setQuoteOpen(true)} />
      <TrustWall />
      <Services onQuote={() => setQuoteOpen(true)} />
      <Difference onQuote={() => setQuoteOpen(true)} />
      <Discovery onQuote={() => setQuoteOpen(true)} />
      <Work />
      <Reviews />
      <Contact onQuote={() => setQuoteOpen(true)} />
      <Footer />
      <QuoteModal onClose={() => setQuoteOpen(false)} open={quoteOpen} />
    </main>
  )
}
