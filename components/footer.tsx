"use client"

import Link from "next/link"
import { Mail } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/icons"
import { brand } from "@/lib/brand"
import { motion, useReducedMotion } from "motion/react"
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal"

export function Footer() {
  const reduced = useReducedMotion()

  return (
    <footer className="relative border-t border-border">
      {/* Subtle ambient glow */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 size-[600px] rounded-full bg-brand/3 blur-3xl" style={{ opacity: reduced ? 0 : 0.5 }} />
      </div>

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <Reveal variant="fade-up">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-foreground">
              {brand.name} {brand.legalSuffix}
            </p>
            <p className="text-sm text-muted-foreground">{brand.tagline}</p>
            <motion.p
              className="text-xs text-muted-foreground/70"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Built in Prishtina · Serving worldwide
            </motion.p>
          </div>
        </Reveal>

        <RevealGroup className="flex items-center gap-5 text-sm text-muted-foreground" stagger={0.06}>
          <RevealItem variant="slide-up" y={10}>
            <Link
              href={brand.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <motion.span
                whileHover={{ scale: 1.1, rotate: reduced ? 0 : 6 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="size-8 flex items-center justify-center rounded-lg bg-secondary/50 group-hover:bg-brand group-hover:text-brand-foreground transition-colors"
              >
                <GithubIcon className="size-4" />
              </motion.span>
              <span className="hidden sm:inline">GitHub</span>
            </Link>
          </RevealItem>
          <RevealItem variant="slide-up" y={10}>
            <Link
              href={brand.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <motion.span
                whileHover={{ scale: 1.1, rotate: reduced ? 0 : 6 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="size-8 flex items-center justify-center rounded-lg bg-secondary/50 group-hover:bg-brand group-hover:text-brand-foreground transition-colors"
              >
                <LinkedinIcon className="size-4" />
              </motion.span>
              <span className="hidden sm:inline">LinkedIn</span>
            </Link>
          </RevealItem>
          <RevealItem variant="slide-up" y={10}>
            <Link
              href={`mailto:${brand.email}`}
              className="group inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <motion.span
                whileHover={{ scale: 1.1, rotate: reduced ? 0 : 6 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="size-8 flex items-center justify-center rounded-lg bg-secondary/50 group-hover:bg-brand group-hover:text-brand-foreground transition-colors"
              >
                <Mail className="size-4" />
              </motion.span>
              <span className="hidden sm:inline">Email</span>
            </Link>
          </RevealItem>
        </RevealGroup>

        <Reveal variant="fade-up" delay={0.2}>
          <p className="text-sm text-muted-foreground text-right md:text-left">
            © {new Date().getFullYear()} {brand.name} {brand.legalSuffix}
          </p>
        </Reveal>
      </div>
    </footer>
  )
}