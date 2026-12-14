"use client"

import { motion, useReducedMotion } from "motion/react"
import { Reveal, RevealGroup, RevealItem, TextReveal } from "@/components/reveal"
import { brand } from "@/lib/brand"

const experience = [
  {
    role: "Full-Stack Web Developer",
    org: "Ree Tech SHPK",
    period: "2026 — Present",
    location: "Kosovo · Hybrid",
    description:
      "Building and maintaining full-stack production web applications with .NET, Vue.js, REST APIs, GitHub Actions, and Azure.",
  },
  {
    role: "Independent Web & Software Delivery",
    org: "20+ Local Business Clients",
    period: "2024 — Present",
    location: "Kosovo",
    description:
      "Designed, built, and deployed business websites, catalogs, and POS/order systems across hospitality, healthcare, construction, and legal sectors.",
  },
]

const certifications = [
  { name: "AWS Certified Cloud Practitioner", icon: "cloud" },
  { name: "Microsoft Azure Fundamentals (AZ-900)", icon: "azure" },
  { name: "Microsoft Azure Windows Server Hybrid Administrator (AZ-800 & AZ-801)", icon: "azure" },
  { name: "Compellio & Luxembourg Blockchain Lab", icon: "blockchain" },
]

export function Experience() {
  const reduced = useReducedMotion()

  return (
    <section id="experience" data-mood="edu" className="relative border-b border-border py-20 md:py-28">
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 right-1/4 size-[400px] rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 size-[300px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal variant="fade-up">
            <div>
              <TextReveal
                split="words"
                stagger={0.05}
                duration={0.5}
                as="p"
                className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
              >
                Track Record
              </TextReveal>
              <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground md:text-4xl">
                Experience &amp; credentials
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.08} variant="fade-up">
            <div className="max-w-2xl">
              {/* Timeline */}
              <ol className="flex flex-col gap-8 relative">
                {/* Timeline line */}
                <motion.div
                  className="absolute left-3 top-0 bottom-0 w-0.5 bg-border"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  style={{ transformOrigin: "top center" }}
                />
                {experience.map((item, index) => (
                  <RevealItem key={item.role} delay={index * 0.1} variant="slide-left" y={10}>
                    <motion.li
                      className="relative flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-6 pl-10"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    >
                      {/* Timeline dot */}
                      <motion.div
                        className="absolute left-3 top-2 size-3 rounded-full bg-brand border-4 border-background z-10"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 400, damping: 12, delay: 0.2 }}
                      />

                      <div className="flex-1">
                        <p className="text-base font-medium text-foreground">{item.role}</p>
                        <p className="text-sm text-muted-foreground">
                          {item.org} · {item.location}
                        </p>
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                      <motion.p
                        className="shrink-0 font-mono text-xs tracking-wide text-muted-foreground md:text-right"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                      >
                        {item.period}
                      </motion.p>
                    </motion.li>
                  </RevealItem>
                ))}
              </ol>

              {/* Certifications */}
              <RevealGroup className="mt-10" stagger={0.06}>
                <RevealItem variant="slide-up" y={10}>
                  <motion.div
                    className="border-t border-border pt-5"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase mb-4">
                      Founder Certifications
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {certifications.map((cert, i) => (
                        <RevealItem key={cert.name} delay={i * 0.04} variant="scale-up" duration={0.3}>
                          <motion.span
                            whileHover={{ y: -2, scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 400, damping: 17 }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-muted-foreground bg-secondary/50 rounded-lg hover:bg-secondary hover:text-foreground transition-colors"
                          >
                            {cert.icon === "cloud" && <CloudIcon className="size-3.5 text-brand" />}
                            {cert.icon === "azure" && <AzureIcon className="size-3.5 text-primary" />}
                            {cert.icon === "blockchain" && <BlockchainIcon className="size-3.5 text-amber-500" />}
                            {cert.name}
                          </motion.span>
                        </RevealItem>
                      ))}
                    </div>
                  </motion.div>
                </RevealItem>
              </RevealGroup>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// Inline icons
function CloudIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </svg>
  )
}

function AzureIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.18l8 4-8 4-8-4 8-4zm-1 8.82h2v2h-2v-2zm0-6h2v4h-2v-4z" />
    </svg>
  )
}

function BlockchainIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 2v20" />
      <path d="M17 7H7a4 4 0 0 0 0 8h10a4 4 0 0 0 0-8Z" />
      <path d="M7 7v10" />
      <path d="M17 7v10" />
    </svg>
  )
}