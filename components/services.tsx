"use client"

import { Cloud, Code2, GraduationCap, Server, Shield, Zap } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { Reveal, RevealGroup, RevealItem, TextReveal } from "@/components/reveal"
import { brand } from "@/lib/brand"
import { cn } from "@/lib/utils"

const services = [
  {
    icon: Code2,
    iconBg: "bg-brand/10 text-brand",
    title: `${brand.subBrands.studio} — Web & Software`,
    description:
      "Business websites, booking & catalog platforms, POS/inventory systems, and custom full-stack applications (.NET, Vue.js, Next.js) built to ship fast and scale cleanly.",
    items: ["20+ Local business websites", "POS & restaurant systems", "Custom dashboards & APIs", "SEO & cloud hosting"],
    stats: ["99.9%", "uptime SLA", "<100ms", "avg response"],
  },
  {
    icon: GraduationCap,
    iconBg: "bg-primary/10 text-primary",
    title: `${brand.subBrands.academy} — Tech Training`,
    description:
      "Live online cohorts in Albanian with interactive browser labs, weekly quizzes, real deployments, and on-chain verified certification.",
    items: ["Blockchain Fundamentals (40h)", "FinTech & Blockchain (24h)", "AWS Cloud Engineering (40h)", "Corporate workshops"],
    stats: ["40+", "hours per course", "9", "live tools"],
  },
  {
    icon: Cloud,
    iconBg: "bg-amber-500/10 text-amber-500",
    title: `${brand.subBrands.labs} — Cloud, Security & Web3`,
    description:
      "AWS & Azure infrastructure setup, application hardening, smart contract security reviews, and applied AI/Web3 product R&D.",
    items: ["AWS & Azure deployment", "CI/CD with GitHub Actions", "Smart contract audits & PoCs", "AI/SOC & FinTech prototypes"],
    stats: ["2", "cloud providers", "29", "passing tests"],
  },
]

export function Services() {
  const reduced = useReducedMotion()

  return (
    <section id="services" data-mood="tech" className="relative border-b border-border py-24 md:py-32">
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 right-1/4 size-[400px] rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 size-[300px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <Reveal variant="fade-up">
          <div className="max-w-xl">
            <TextReveal
              split="words"
              stagger={0.05}
              duration={0.5}
              as="p"
              className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
            >
              Services
            </TextReveal>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground md:text-4xl">
              Three pillars under one roof
            </h2>
          </div>
        </Reveal>

        <RevealGroup className="mt-14 space-y-4" stagger={0.1}>
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <RevealItem key={service.title} delay={index * 0.1} variant="fade-up" y={20}>
                <ServiceCard service={service} Icon={Icon} index={index} />
              </RevealItem>
            )
          })}
        </RevealGroup>

        {/* Cross-pillar highlight */}
        <Reveal className="mt-16" variant="fade-up" delay={0.3}>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { icon: Server, label: "Full-Stack Delivery", desc: "From database schema to deployed URL — we own the whole stack." },
              { icon: Shield, label: "Security-First", desc: "Threat modeling, secure defaults, and automated scanning in every project." },
              { icon: Zap, label: "Ship Fast, Iterate Faster", desc: "CI/CD, feature flags, and observability baked in from day one." },
            ].map((pillar, i) => (
              <RevealItem key={pillar.label} delay={i * 0.06} variant="slide-up">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="group p-6 border border-border bg-background/50 backdrop-blur-sm transition-colors hover:border-foreground/20 hover:bg-background"
                >
                  <div className="flex items-center gap-3">
                    <span className={cn("size-10 flex items-center justify-center rounded-xl", pillar.icon === Server && "bg-brand/10 text-brand", pillar.icon === Shield && "bg-primary/10 text-primary", pillar.icon === Zap && "bg-amber-500/10 text-amber-500")}>
                      <pillar.icon className="size-5" strokeWidth={1.75} />
                    </span>
                    <div>
                      <p className="font-medium text-foreground group-hover:text-brand transition-colors">{pillar.label}</p>
                      <p className="text-sm text-muted-foreground">{pillar.desc}</p>
                    </div>
                  </div>
                </motion.div>
              </RevealItem>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ServiceCard({
  service,
  Icon,
  index,
}: {
  service: (typeof services)[0]
  Icon: React.ElementType
  index: number
}) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      className="group relative grid grid-cols-1 gap-5 border border-border py-8 transition-colors hover:border-foreground/20"
      whileHover={{ y: -2 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Animated left accent bar */}
      <motion.div
        className="absolute left-0 top-0 bottom-0 w-1 bg-brand scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500 ease-out"
      />

      <div className="flex items-start gap-4 md:col-span-5 md:items-baseline md:gap-6">
        <span className="font-mono text-xs text-muted-foreground shrink-0 mt-1">
          {String(index + 1).padStart(2, "0")}
        </span>
        <motion.div
          className={cn("size-12 flex items-center justify-center rounded-xl shrink-0", service.iconBg)}
          whileHover={{ rotate: reduced ? 0 : 6, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 400, damping: 17 }}
        >
          <Icon className="size-6" strokeWidth={1.75} />
        </motion.div>
        <h3 className="text-xl font-medium tracking-tight text-foreground mt-1 md:text-2xl group-hover:text-brand transition-colors">
          {service.title}
        </h3>
      </div>

      <div className="md:col-span-7 pt-1">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-lg text-pretty text-sm leading-relaxed text-muted-foreground md:text-base"
        >
          {service.description}
        </motion.p>

        <div className="mt-5 flex flex-wrap gap-x-2 gap-y-2 text-xs text-foreground/80">
          {service.items.map((item, i) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.04, type: "spring", stiffness: 400, damping: 17 }}
              className="inline-flex items-center"
            >
              {item}
              {i < service.items.length - 1 && (
                <span className="mx-2 text-muted-foreground">·</span>
              )}
            </motion.span>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-mono text-muted-foreground"
        >
          {service.stats.map((stat, i) => (
            <span key={i} className={i % 2 === 0 ? "font-medium text-foreground" : ""}>
              {stat}
            </span>
          ))}
        </motion.div>
      </div>
    </motion.div>
  )
}