"use client"

import Link from "next/link"
import { ArrowUpRight, Mail, MapPin, Clock } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/icons"
import { Reveal, RevealGroup, RevealItem, TextReveal } from "@/components/reveal"
import { brand } from "@/lib/brand"
import { cn } from "@/lib/utils"
import { motion, useReducedMotion } from "motion/react"

const channels = [
  {
    label: "valonzuka1@gmail.com",
    href: "mailto:valonzuka1@gmail.com",
    icon: Mail,
    external: false,
    desc: "Fastest response — I read every message",
  },
  {
    label: "linkedin.com/in/valonzuka",
    href: "https://www.linkedin.com/in/valonzuka",
    icon: LinkedinIcon,
    external: true,
    desc: "Professional network & updates",
  },
  {
    label: "github.com/ValonZuka",
    href: "https://github.com/ValonZuka",
    icon: GithubIcon,
    external: true,
    desc: "Open source & project repos",
  },
]

const infoCards = [
  { icon: MapPin, label: "Based in", value: "Prishtinë, Kosovë", desc: "Remote-friendly worldwide" },
  { icon: Clock, label: "Availability", value: "UTC+1 / UTC+2", desc: "Flexible for global clients" },
  { icon: Mail, label: "Response time", value: "< 24 hours", desc: "Direct email, no bots" },
]

export function Contact() {
  const reduced = useReducedMotion()

  return (
    <section id="contact" data-mood="cool" className="relative py-20 md:py-28">
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-1/4 size-[400px] rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 size-[300px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal variant="fade-up">
            <div>
              <TextReveal
                split="words"
                stagger={0.05}
                duration={0.5}
                as="p"
                className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
              >
                Contact
              </TextReveal>
              <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground md:text-4xl">
                Let&apos;s work together
              </h2>
              <p className="mt-4 max-w-sm text-pretty leading-relaxed text-muted-foreground">
                Have a project, an infrastructure question, or a security review in mind? The
                fastest way to reach me is a direct email — I read and respond to every message
                myself.
              </p>
            </div>
          </Reveal>

          {/* Info cards */}
          <RevealGroup className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3" stagger={0.06}>
            {infoCards.map((card, i) => (
              <RevealItem key={card.label} delay={i * 0.06} variant="scale-up">
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="group p-5 border border-border bg-background/50 backdrop-blur-sm transition-colors hover:border-foreground/20 hover:bg-background"
                >
                  <div className="flex items-center gap-3">
                    <span className={cn("size-10 flex items-center justify-center rounded-xl bg-brand/10 text-brand", card.icon === Clock && "bg-primary/10 text-primary")}>
                      <card.icon className="size-5" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{card.label}</p>
                      <p className="text-sm font-medium text-foreground">{card.value}</p>
                      <p className="text-xs text-muted-foreground">{card.desc}</p>
                    </div>
                  </div>
                </motion.div>
              </RevealItem>
            ))}
          </RevealGroup>

          <RevealGroup className="flex flex-col gap-4" stagger={0.08}>
            {channels.map(({ label, href, icon: Icon, external, desc }) => (
              <RevealItem key={href} variant="fade-up" y={10}>
                <motion.div
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Link
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group relative flex items-center justify-between gap-4 border border-border p-5 transition-colors hover:border-foreground/30 hover:bg-secondary/60"
                  >
                    {/* Animated left border */}
                    <motion.div
                      className="absolute left-0 top-0 bottom-0 w-1 bg-brand scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500"
                    />
                    <span className="relative inline-flex items-center gap-3 text-sm font-medium text-foreground">
                      <motion.span
                        className="size-10 flex items-center justify-center rounded-lg bg-secondary/50 group-hover:bg-brand group-hover:text-brand-foreground transition-colors"
                        whileHover={{ scale: 1.1, rotate: reduced ? 0 : 6 }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      >
                        <Icon className={cn("size-4 shrink-0", external ? "text-muted-foreground" : "text-brand")} />
                      </motion.span>
                      {label}
                    </span>
                    <motion.div
                      className="flex items-center gap-2 text-xs text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <span>{desc}</span>
                      {external && <ArrowUpRight className="size-3.5" />}
                    </motion.div>
                    <motion.span
                      className="size-8 flex items-center justify-center rounded-lg bg-secondary/50 text-muted-foreground group-hover:bg-brand group-hover:text-brand-foreground transition-colors"
                      whileHover={{ scale: 1.1, rotate: reduced ? 0 : 90 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      <ArrowUpRight className="size-4" />
                    </motion.span>
                  </Link>
                </motion.div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>

        {/* CTA */}
        <Reveal className="mt-20 text-center" variant="fade-up" delay={0.3}>
          <div className="max-w-xl mx-auto p-8 border border-border bg-background/50 backdrop-blur-sm">
            <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
              Ready to start?
            </p>
            <h3 className="mt-3 text-2xl font-medium tracking-tight text-foreground md:text-3xl">
              Send a brief — I&apos;ll reply with a plan and timeline within 24 hours.
            </h3>
            <motion.div
              className="mt-6 inline-flex"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Link
                href="mailto:valonzuka1@gmail.com?subject=Project%20Inquiry&body=Hi%20Valon%2C%0A%0AI%27d%20like%20to%20discuss%3A%0A%0A-%20Project%20type%3A%20%5Bwebsite%20%2F%20web%20app%20%2F%20POS%20%2F%20API%20%2F%20security%20review%20%2F%20other%5D%0A-%20Timeline%3A%20%5Basap%20%2F%201%20month%20%2F%20flexible%5D%0A-%20Budget%20range%3A%20%5Boptional%5D%0A%0AThanks!"
                className="inline-flex items-center gap-2 px-6 py-3 bg-brand text-brand-foreground rounded-lg font-medium hover:bg-brand/90 transition-colors"
              >
                Start a conversation
                <ArrowUpRight className="size-4" />
              </Link>
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}