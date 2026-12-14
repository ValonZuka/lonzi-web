"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, ExternalLink, Building2, CheckCircle2 } from "lucide-react"
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react"
import { Badge } from "@/components/ui/badge"
import { GithubIcon } from "@/components/icons"
import { featuredProjects, localBusinessSectors, otherProjects } from "@/lib/projects"
import type { Project } from "@/lib/projects"
import { Reveal, RevealGroup, RevealItem, TextReveal } from "@/components/reveal"
import { cn } from "@/lib/utils"

function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()

  // Parallax on scroll for images
  const imageY = useTransform(scrollY, [index * 1000 - 500, index * 1000 + 500], [-80, 80])
  const imageScale = useTransform(scrollY, [index * 1000 - 500, index * 1000 + 500], [1.15, 1])

  const reversed = index % 2 === 1

  return (
    <Reveal className={cn(index > 0 && "mt-20 md:mt-28")} variant="fade-up" duration={0.8}>
      <article className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-6">
        {project.image && (
          <div
            className={cn(
              "relative col-span-1 aspect-[4/3] overflow-hidden border border-border md:col-span-7",
              reversed ? "md:order-2" : "md:order-1",
            )}
          >
            <motion.div
              className="size-full"
              initial={{ scale: 1.08, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.03 }}
              style={{
                y: reduced ? 0 : imageY,
                scale: reduced ? 1 : imageScale,
              }}
            >
              <Image
                src={project.image}
                alt={`Abstract visual representing ${project.name}`}
                fill
                className="object-cover transition-transform duration-700"
              />
            </motion.div>

            {/* Overlay on hover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 pointer-events-none"
            >
              <div className="w-full flex items-center justify-between">
                <div>
                  <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                    {project.category}
                  </p>
                  <p className="mt-1 text-lg font-medium text-foreground">{project.name}</p>
                </div>
                {project.liveUrl && (
                  <MagneticLink href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium">
                      <ExternalLink className="size-4" />
                      Live Demo
                    </span>
                  </MagneticLink>
                )}
              </div>
            </motion.div>
          </div>
        )}

        <div
          className={cn(
            "col-span-1 md:col-span-5",
            reversed ? "md:order-1" : "md:order-2",
            !project.image && "md:col-span-12",
          )}
        >
          <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
            {String(index + 1).padStart(2, "0")}
          </span>
          <p className="mt-3 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
            {project.category}
          </p>
          <div className="mt-3 flex items-center gap-3">
            <h3 className="text-2xl font-medium tracking-tight text-foreground md:text-3xl">
              {project.name}
            </h3>
            {project.status && (
              <Badge variant="secondary" className="font-mono text-[11px]">
                {project.status}
              </Badge>
            )}
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Problem
              </p>
              <p className="mt-1.5 text-pretty text-[15px] leading-relaxed text-foreground">
                {project.problem}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                What I built
              </p>
              <p className="mt-1.5 text-pretty text-[15px] leading-relaxed text-foreground">
                {project.built}
              </p>
            </div>
            {project.note && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-sm italic leading-relaxed text-muted-foreground"
              >
                {project.note}
              </motion.p>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.stack.map((tech, i) => (
              <RevealItem key={tech} delay={i * 0.03} variant="scale-up" duration={0.3}>
                <motion.span
                  whileHover={{ y: -2, scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Badge variant="secondary" className="font-mono text-[11px]">
                    {tech}
                  </Badge>
                </motion.span>
              </RevealItem>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-5">
            <MagneticLink href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <span className="inline-flex items-center gap-1.5 text-sm text-foreground underline-offset-4 hover:underline">
                <GithubIcon className="size-4" />
                View source
              </span>
            </MagneticLink>
            {project.liveUrl && (
              <MagneticLink href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <span className="inline-flex items-center gap-1.5 text-sm text-foreground underline-offset-4 hover:underline">
                  Live demo
                  <ArrowUpRight className="size-3.5" />
                </span>
              </MagneticLink>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

function CompactProject({ project, offset }: { project: Project; offset: boolean }) {
  return (
    <RevealItem className={cn(offset && "md:mt-8")} variant="fade-up" y={20}>
      <motion.article
        className="group relative flex h-full flex-col border border-border p-7 transition-all duration-300 hover:border-foreground/25 hover:shadow-lg hover:shadow-brand/5"
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Subtle top accent bar */}
        <motion.div
          className="absolute top-0 left-0 right-0 h-1 bg-brand scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
        />

        <p className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
          {project.category}
        </p>
        <div className="mt-3 flex items-center gap-3">
          <h3 className="text-xl font-medium tracking-tight text-foreground group-hover:text-brand transition-colors">
            {project.name}
          </h3>
          {project.status && (
            <Badge variant="secondary" className="font-mono text-[11px]">
              {project.status}
            </Badge>
          )}
        </div>
        <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
          {project.problem}
        </p>
        <p className="mt-3 text-pretty text-[15px] leading-relaxed text-foreground">
          {project.built}
        </p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech, i) => (
            <RevealItem key={tech} delay={i * 0.03} variant="scale-up" duration={0.3}>
              <motion.span
                whileHover={{ y: -2, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <Badge variant="secondary" className="font-mono text-[11px]">
                  {tech}
                </Badge>
              </motion.span>
            </RevealItem>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-5 pt-1 border-t border-border">
          <MagneticLink href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            <span className="inline-flex items-center gap-1.5 text-sm text-foreground underline-offset-4 hover:underline">
              <GithubIcon className="size-4" />
              View source
            </span>
          </MagneticLink>
          {project.liveUrl && (
            <MagneticLink href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <span className="inline-flex items-center gap-1.5 text-sm text-foreground underline-offset-4 hover:underline">
                Live demo
                <ArrowUpRight className="size-3.5" />
              </span>
            </MagneticLink>
          )}
        </div>
      </motion.article>
    </RevealItem>
  )
}

function SectorCard({ item }: { item: { sector: string; scope: string } }) {
  return (
    <RevealItem variant="fade-up" y={16}>
      <motion.div
        whileHover={{ y: -4, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        className="group border border-border p-5 transition-colors hover:border-foreground/25 hover:bg-background/50 hover:shadow-md"
      >
        <motion.div
          className="absolute top-0 left-0 right-0 h-1 bg-brand scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
        />
        <p className="text-sm font-medium text-foreground group-hover:text-brand transition-colors">
          {item.sector}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.scope}</p>
      </motion.div>
    </RevealItem>
  )
}

export function Work() {
  return (
    <section id="work" data-mood="tech" className="relative border-b border-border py-24 md:py-32">
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 left-1/4 size-[400px] rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 size-[300px] rounded-full bg-primary/5 blur-3xl" />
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
              Studio &amp; Labs
            </TextReveal>
            <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground md:text-4xl">
              Products &amp; client systems
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Full-stack business software, security &amp; Web3 engineering, plus 20+ production
              websites delivered for local businesses across Kosovo.
            </p>
          </div>
        </Reveal>

        <div className="mt-16">
          {featuredProjects.map((project, index) => (
            <FeaturedProject key={project.slug} project={project} index={index} />
          ))}
        </div>

        <RevealGroup className="mt-24 grid grid-cols-1 gap-5 md:mt-32 md:grid-cols-2" stagger={0.08}>
          {otherProjects.map((project, index) => (
            <CompactProject key={project.slug} project={project} offset={index % 2 === 1} />
          ))}
        </RevealGroup>

        <Reveal className="mt-20 border-t border-border pt-14" variant="fade-up">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <TextReveal
                split="words"
                stagger={0.04}
                duration={0.4}
                as="p"
                className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
              >
                20+ Webfaqe Biznesi të Dorëzuara
              </TextReveal>
              <h3 className="mt-2 text-xl font-medium tracking-tight text-foreground md:text-2xl">
                Sektorët lokalë ku kemi ndërtuar prezencë digjitale
              </h3>
            </div>
            <MagneticLink href="#contact">
              <span className="inline-flex items-center gap-1.5 text-sm text-foreground underline-offset-4 hover:underline">
                Kërko shembuj live / ofertë
                <ArrowUpRight className="size-3.5" />
              </span>
            </MagneticLink>
          </div>

          <RevealGroup className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {localBusinessSectors.map((item) => (
              <SectorCard key={item.sector} item={item} />
            ))}
          </RevealGroup>
        </Reveal>

        <Reveal className="mt-10" variant="slide-up">
          <MagneticLink href="https://github.com/ValonZuka" target="_blank" rel="noopener noreferrer">
            <span className="inline-flex items-center gap-1.5 text-sm text-foreground underline-offset-4 hover:underline">
              View all repositories on GitHub
              <ArrowUpRight className="size-3.5" />
            </span>
          </MagneticLink>
        </Reveal>

        {/* Software Business section */}
        <Reveal className="mt-20 border-t border-border pt-14" variant="fade-up">
          <div>
            <TextReveal
              split="words"
              stagger={0.04}
              duration={0.4}
              as="p"
              className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
            >
              Software Business &amp; Client Work
            </TextReveal>
            <h3 className="mt-2 text-xl font-medium tracking-tight text-foreground md:text-2xl">
              Products built for clients &amp; internal ventures
            </h3>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Custom business software delivered with full ownership. Client projects shown with permission.
            </p>
          </div>

          <RevealGroup className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {/* Client work cards */}
            {[
              {
                name: "Atlas Fizioterapi",
                desc: "Clinic management system — appointments, patient records, treatment plans, billing.",
                status: "Launched",
                statusColor: "bg-green-500/10 text-green-500",
                icon: Building2,
              },
              {
                name: "AS Sokoli GmbH",
                desc: "Construction portfolio & procurement platform — project tracking, tender management, document vault.",
                status: "Launched",
                statusColor: "bg-green-500/10 text-green-500",
                icon: Building2,
              },
              {
                name: "dhe shumë të tjera",
                desc: "20+ local business websites across hospitality, healthcare, legal, and retail sectors.",
                status: "Launched",
                statusColor: "bg-green-500/10 text-green-500",
                icon: Building2,
              },
            ].map((client, i) => (
              <RevealItem key={client.name} delay={i * 0.08} variant="fade-up" y={20}>
                <motion.article
                  className="group relative flex h-full flex-col border border-border p-7 transition-all duration-300 hover:border-foreground/25 hover:shadow-lg hover:shadow-brand/5"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.div
                    className="absolute top-0 left-0 right-0 h-1 bg-brand scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />
                  <div className="flex items-center gap-3 mb-4">
                    <span className={cn("size-10 flex items-center justify-center rounded-xl bg-brand/10 text-brand", client.icon === Building2 && "text-brand")}>
                      <client.icon className="size-5" />
                    </span>
                    <Badge variant="secondary" className={cn("font-mono text-[11px]", client.statusColor)}>
                      {client.status}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-medium tracking-tight text-foreground group-hover:text-brand transition-colors">
                    {client.name}
                  </h3>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {client.desc}
                  </p>
                </motion.article>
              </RevealItem>
            ))}

            {/* Suggested products */}
            {[
              {
                name: "Rent-A-Car",
                desc: "Booking + fleet management system for vehicle rentals.",
                status: "In progress",
                statusColor: "bg-amber-500/10 text-amber-500",
              },
              {
                name: "Auto Import Listings",
                desc: "Korean vehicle listings & import management platform.",
                status: "Prototype",
                statusColor: "bg-blue-500/10 text-blue-500",
              },
              {
                name: "Pharmacy & Clinic Suite",
                desc: "Records, stock management, and appointment reminders.",
                status: "Coming soon",
                statusColor: "bg-purple-500/10 text-purple-500",
              },
              {
                name: "Restaurant Ordering",
                desc: "Whisk-Takers — role-based order, product, and staff workflows.",
                status: "Release",
                statusColor: "bg-green-500/10 text-green-500",
              },
            ].map((product, i) => (
              <RevealItem key={product.name} delay={(i + 3) * 0.08} variant="fade-up" y={20}>
                <motion.article
                  className="group relative flex h-full flex-col border border-border p-7 transition-all duration-300 hover:border-foreground/25 hover:shadow-lg hover:shadow-brand/5"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.div
                    className="absolute top-0 left-0 right-0 h-1 bg-brand scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />
                  <div className="flex items-center gap-3 mb-4">
                    <span className="size-10 flex items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <CheckCircle2 className="size-5" />
                    </span>
                    <Badge variant="secondary" className={cn("font-mono text-[11px]", product.statusColor)}>
                      {product.status}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-medium tracking-tight text-foreground group-hover:text-brand transition-colors">
                    {product.name}
                  </h3>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {product.desc}
                  </p>
                </motion.article>
              </RevealItem>
            ))}
          </RevealGroup>
        </Reveal>

      </div>
    </section>
  )
}

function MagneticLink({
  children,
  ...props
}: {
  children: React.ReactNode
  href: string
  target?: string
  rel?: string
}) {
  return (
    <motion.a
      {...props}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="inline-flex"
    >
      {children}
    </motion.a>
  )
}