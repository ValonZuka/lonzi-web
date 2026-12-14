"use client"

import { motion, useReducedMotion } from "motion/react"
import { Reveal, RevealGroup, RevealItem, TextReveal } from "@/components/reveal"
import { brand } from "@/lib/brand"
import { cn } from "@/lib/utils"

const stackItems = [
  { text: ".NET 8, Vue.js, Next.js & TypeScript", icon: "code" },
  { text: "AWS & Azure cloud deployment, Docker, CI/CD", icon: "cloud" },
  { text: "Solidity, Polygon, Web3 & Smart Contract Security", icon: "shield" },
  { text: "Applied Python, ML & SOC Threat Detection", icon: "cpu" },
]

const values = [
  { title: "Engineering First", desc: "We write code we're proud to maintain. Clean architecture, tests, and documentation aren't optional — they're the baseline." },
  { title: "Learn by Building", desc: "Every course we teach is built on production patterns we use daily. No academic theory without real-world application." },
  { title: "Security by Default", desc: "Threat modeling, secure defaults, and automated scanning in every project. We don't ship vulnerabilities." },
  { title: "Local Roots, Global Reach", desc: "Built in Prishtina, serving clients worldwide. Kosovo talent delivering world-class software." },
]

export function About() {
  const reduced = useReducedMotion()

  return (
    <section id="about" data-mood="edu" className="relative border-b border-border py-24 md:py-32">
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-1/4 size-[400px] rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 size-[300px] rounded-full bg-primary/5 blur-3xl" />
        {/* Floating geometric shapes */}
        <motion.div
          className="absolute top-1/3 left-10 size-24 rounded-2xl border border-brand/20"
          animate={{ rotate: reduced ? 0 : 360, x: [0, 20, 0], y: [0, -20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          style={{ opacity: 0.3 }}
        />
        <motion.div
          className="absolute bottom-1/3 right-10 size-16 rounded-full border border-primary/20"
          animate={{ scale: [1, 1.2, 1], rotate: reduced ? 0 : -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          style={{ opacity: 0.3 }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <Reveal variant="fade-up">
          <TextReveal
            split="words"
            stagger={0.05}
            duration={0.5}
            as="p"
            className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
          >
            About {brand.name}
          </TextReveal>
        </Reveal>

        <Reveal delay={0.06} variant="slide-up" duration={0.8}>
          <p className="mt-6 max-w-3xl text-balance text-3xl font-medium leading-[1.15] tracking-tight text-foreground md:text-5xl">
            Engineering-first software studio and tech academy built in Prishtina.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-[0.62fr_0.38fr] lg:gap-20">
          <Reveal delay={0.1} variant="fade-up">
            <div className="max-w-2xl space-y-5 text-pretty text-[15px] leading-relaxed text-muted-foreground md:text-base">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Led by <span className="text-foreground">{brand.founder.name}</span> (
                {brand.founder.currentRole} &amp; Master&apos;s student in Software and Computer
                Engineering at UBT), {brand.name} brings practical production engineering to local
                businesses and aspiring developers alike.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                On the studio side, we have shipped 20+ websites and custom software systems for
                local companies — from construction and clinics to barbershops, restaurants, and
                legal consultancies.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                On the academy side, we teach only what we build in production: practical
                Blockchain, FinTech, and AWS Cloud cohorts with live browser labs, real testnet
                and mainnet deployments, and verifiable on-chain credentials.
              </motion.p>
            </div>
          </Reveal>

          <Reveal delay={0.16} variant="fade-up">
            <div className="flex flex-col gap-5 border-l border-border pl-7">
              <TextReveal
                split="words"
                stagger={0.04}
                duration={0.4}
                as="p"
                className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
              >
                Core stack &amp; focus
              </TextReveal>
              <ul className="flex flex-col gap-3.5 text-sm leading-relaxed text-foreground">
                {stackItems.map((item, i) => (
                  <RevealItem key={item.text} delay={i * 0.06} variant="slide-left" y={10}>
                    <motion.li
                      whileHover={{ x: 4 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      className="group flex items-center gap-3"
                    >
                      <motion.span
                        className="size-8 flex items-center justify-center rounded-lg bg-brand/10 text-brand group-hover:bg-brand group-hover:text-brand-foreground transition-colors"
                      >
                        {item.icon === "code" && <CodeIcon className="size-4" />}
                        {item.icon === "cloud" && <CloudIcon className="size-4" />}
                        {item.icon === "shield" && <ShieldIcon className="size-4" />}
                        {item.icon === "cpu" && <CpuIcon className="size-4" />}
                      </motion.span>
                      <span>{item.text}</span>
                    </motion.li>
                  </RevealItem>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Values section */}
        <RevealGroup className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
          {values.map((value, i) => (
            <RevealItem key={value.title} delay={i * 0.08} variant="scale-up">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="group p-6 border border-border bg-background/50 backdrop-blur-sm transition-all hover:border-foreground/20 hover:bg-background hover:shadow-xl hover:shadow-brand/5"
              >
                <motion.div
                  className="absolute top-0 left-0 right-0 h-1 bg-brand scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500"
                />
                <h4 className="mt-2 text-lg font-medium tracking-tight text-foreground group-hover:text-brand transition-colors">
                  {value.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.desc}</p>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Return to cool mood trigger - "E themeluar në Kosovë, nga një inxhinier që ndërton dhe mëson" */}
        <Reveal className="mt-16 text-center" variant="fade-up" delay={0.3}>
          <p id="mood-return-cool" className="text-lg font-medium text-muted-foreground italic max-w-2xl mx-auto">
            E themeluar në Kosovë, nga një inxhinier që ndërton dhe mëson.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

// Inline icons to avoid extra imports
function CodeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  )
}

function CloudIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
    </svg>
  )
}

function ShieldIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
}

function CpuIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M9 1h6v6H9z" />
      <path d="M15 17v6h-6v-6" />
    </svg>
  )
}