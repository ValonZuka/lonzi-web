"use client"

import Link from "next/link"
import { ArrowUpRight, CheckCircle2, ShieldCheck, Users, Award, BookOpen, Cloud, Globe, BadgeCheck } from "lucide-react"
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Reveal, RevealGroup, RevealItem, TextReveal } from "@/components/reveal"
import { bundles, courses } from "@/lib/courses"
import { brand } from "@/lib/brand"
import { cn } from "@/lib/utils"
import { AnimatedCounter } from "@/components/animated-counter"

const courseIcons = [
  { icon: BookOpen, color: "text-brand" },
  { icon: Users, color: "text-primary" },
  { icon: Award, color: "text-amber-500" },
]

export function Academy() {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()

  return (
    <section id="academy" data-mood="tech" className="relative border-b border-border py-24 md:py-32">
      {/* Ambient background */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-0 right-1/4 size-[400px] rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 size-[300px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <Reveal variant="fade-up">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <TextReveal
                split="words"
                stagger={0.05}
                duration={0.5}
                as="p"
                className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
              >
                {brand.subBrands.academy}
              </TextReveal>

              <Reveal delay={0.06} variant="slide-up" duration={0.7}>
                <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground md:text-4xl">
                  Kurse praktike online me laboratorë live &amp; certifikim në Polygon
                </h2>
              </Reveal>

              <Reveal delay={0.12} variant="fade-up">
                <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
                  Jo vetëm teori dhe slides — çdo javë ka laborator praktik në platformën tonë
                  interaktive me 9 mjete live, detyra javore dhe projekt final të mbrojtur.
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.18} variant="slide-up" className="shrink-0 md:mt-0">
              <MagneticButton>
                <Button variant="outline" render={<Link href="#contact" />} nativeButton={false} ripple>
                  Rezervo vendin (Early Bird)
                  <ArrowUpRight className="size-4" data-icon="inline-end" />
                </Button>
              </MagneticButton>
            </Reveal>
          </div>
        </Reveal>

        {/* Course Stats Bar */}
        <RevealGroup delayChildren={0.15} stagger={0.06} className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { value: 40, label: "orë", desc: "per kurs", icon: BookOpen, color: "text-brand" },
            { value: 9, label: "mjete", desc: "live", icon: Users, color: "text-primary" },
            { value: 2, label: "nivele", desc: "certifikimi", icon: Award, color: "text-amber-500" },
          ].map((stat, i) => (
            <RevealItem key={stat.label} delay={i * 0.06} variant="scale-up">
              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="flex items-center gap-4 p-5 border border-border bg-background/50 backdrop-blur-sm transition-colors hover:border-foreground/20 hover:bg-background"
              >
                <span className={cn("size-10 flex items-center justify-center rounded-xl bg-brand/10", stat.color)}>
                  <stat.icon className="size-5" />
                </span>
                <div>
                  <AnimatedCounter
                    value={stat.value}
                    duration={1.5}
                    delay={i * 0.2}
                    className="text-2xl font-mono font-medium tracking-tight text-foreground"
                    suffix={`+ ${stat.label}`}
                  />
                  <p className="text-xs text-muted-foreground">{stat.desc}</p>
                </div>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>

        <RevealGroup className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {courses.map((course, courseIndex) => (
            <RevealItem key={course.id} delay={courseIndex * 0.08} variant="fade-up" y={20}>
              <CourseCard course={course} iconConfig={courseIcons[courseIndex % courseIcons.length]} />
            </RevealItem>
          ))}
        </RevealGroup>

        {/* Bundles + 2-Tier Certification Callout */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7" variant="fade-up" delay={0.1}>
            <div className="h-full border border-border p-7">
              <TextReveal
                split="words"
                stagger={0.04}
                duration={0.4}
                as="p"
                className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
              >
                Paketat e kombinuara
              </TextReveal>
              <div className="mt-5 divide-y divide-border">
                {bundles.map((bundle, i) => (
                  <RevealItem key={bundle.name} delay={i * 0.05} variant="slide-left" y={10}>
                    <motion.div
                      whileHover={{ x: 4 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      className="flex flex-wrap items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0 group"
                    >
                      <div>
                        <p className="text-sm font-medium text-foreground group-hover:text-brand transition-colors">
                          {bundle.name}
                        </p>
                        <p className="font-mono text-xs text-muted-foreground">{bundle.savings}</p>
                      </div>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs text-muted-foreground line-through transition-opacity group-hover:opacity-50">
                          {bundle.regularPrice}
                        </span>
                        <motion.span
                          initial={{ scale: 0.95 }}
                          whileHover={{ scale: 1.05 }}
                          transition={{ type: "spring", stiffness: 400, damping: 17 }}
                          className="text-base font-medium text-foreground"
                        >
                          {bundle.bundlePrice}
                        </motion.span>
                      </div>
                    </motion.div>
                  </RevealItem>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-5" variant="fade-up">
            <div className="flex h-full flex-col justify-between border border-border bg-secondary/40 p-7 relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-brand/5 to-transparent opacity-0"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 300 }}
              />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">
                  <ShieldCheck className="size-4 text-brand" />
                  Certifikim me 2 Nivele
                </div>
                <h3 className="mt-3 text-lg font-medium tracking-tight text-foreground">
                  E verifikueshme në Polygon PoS
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  <strong>Standard (≥50%):</strong> Certifikatë përfundimi me projekt final.{" "}
                  <strong>Polygon Verified Honors (≥80%):</strong> Soulbound smart contract në
                  Polygon me link verifikimi publik për punëdhënësit.
                </p>
              </div>
              <div className="relative z-10">
                <p className="mt-5 font-mono text-xs text-muted-foreground">
                  Prezenca min. 75% · Projekti final (40%) + Laboratorët (25%) + Provimi (15%)
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Platform (Academy) Directories */}
        <Reveal className="mt-20 border-t border-border pt-14" variant="fade-up">
          <div>
            <TextReveal
              split="words"
              stagger={0.04}
              duration={0.4}
              as="p"
              className="font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase"
            >
              Platform Directories
            </TextReveal>
            <h3 className="mt-2 text-xl font-medium tracking-tight text-foreground md:text-2xl">
              Growing the Academy ecosystem
            </h3>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              New learning paths and verification tools under development.
            </p>
          </div>

          <RevealGroup className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {[
              {
                name: "AWS Cloud Practitioner Prep",
                desc: "Focused prep for AWS Certified Cloud Practitioner — practice exams, lab scenarios, and exam-day strategy.",
                status: "Coming soon",
                statusColor: "bg-blue-500/10 text-blue-500",
                icon: Cloud,
              },
              {
                name: "FinTech & Blockchain",
                desc: "Follow-up to Blockchain Fundamentals — DeFi protocols, stablecoins, tokenization, and MiCA compliance.",
                status: "In progress",
                statusColor: "bg-amber-500/10 text-amber-500",
                icon: Globe,
              },
              {
                name: "Certificate Verification",
                desc: "Public verification page for on-chain credentials — Polygon soulbound tokens with employer-facing lookup.",
                status: "Planned",
                statusColor: "bg-purple-500/10 text-purple-500",
                icon: BadgeCheck,
              },
            ].map((directory, i) => (
              <RevealItem key={directory.name} delay={i * 0.08} variant="fade-up" y={20}>
                <motion.article
                  className="group relative flex h-full flex-col border border-border p-7 transition-all duration-300 hover:border-foreground/25 hover:shadow-lg hover:shadow-brand/5"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.div
                    className="absolute top-0 left-0 right-0 h-1 bg-brand scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300"
                  />
                  <div className="flex items-center gap-3 mb-4">
                    <span className={cn("size-10 flex items-center justify-center rounded-xl bg-brand/10 text-brand")}>
                      <directory.icon className="size-5" />
                    </span>
                    <Badge variant="secondary" className={cn("font-mono text-[11px]", directory.statusColor)}>
                      {directory.status}
                    </Badge>
                  </div>
                  <h3 className="text-xl font-medium tracking-tight text-foreground group-hover:text-brand transition-colors">
                    {directory.name}
                  </h3>
                  <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                    {directory.desc}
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

function CourseCard({
  course,
  iconConfig,
}: {
  course: (typeof courses)[0]
  iconConfig: { icon: React.ElementType; color: string }
}) {
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  const tiltX = useTransform(scrollY, [-200, 200], [-3, 3])
  const tiltY = useTransform(scrollY, [-200, 200], [3, -3])

  const Icon = iconConfig.icon

  return (
    <motion.article
      className="group relative flex h-full flex-col justify-between border border-border p-7 transition-all duration-300 hover:border-foreground/25 hover:shadow-xl hover:shadow-brand/5"
      whileHover={{
        y: -8,
        boxShadow: "0 25px 50px -12px rgb(0 0 0 / 0.15)",
      }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      style={{
        transformStyle: "preserve-3d",
        perspective: 1000,
        rotateX: reduced ? 0 : tiltX,
        rotateY: reduced ? 0 : tiltY,
      }}
    >
      {/* Floating icon background */}
      <motion.div
        className="absolute top-7 right-7 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 0.05 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.5 }}
        style={{ zIndex: -1 }}
      >
        <Icon className={cn("size-24", iconConfig.color)} />
      </motion.div>

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground">
            {course.code}
          </span>
          <Badge
            variant={course.status === "Enrolling · Jan 2027" ? "default" : "secondary"}
            className="font-mono text-[11px]"
          >
            {course.status}
          </Badge>
        </div>

        <h3 className="mt-4 text-2xl font-medium tracking-tight text-foreground group-hover:text-brand transition-colors">
          {course.title}
        </h3>
        <p className="mt-1.5 font-mono text-xs text-muted-foreground">
          {course.duration} · {course.hours} orë · {course.format}
        </p>

        <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">
          {course.summary}
        </p>

        <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
          {course.highlights.map((item, i) => (
            <RevealItem key={item} delay={i * 0.04} variant="slide-left" y={8}>
              <motion.li
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className="flex items-start gap-2.5 text-sm leading-snug text-foreground/90 group"
              >
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 400, damping: 12, delay: i * 0.05 }}
                  className="mt-0.5 size-4 shrink-0 text-brand flex-shrink-0"
                >
                  <CheckCircle2 className="size-4" />
                </motion.span>
                <span>{item}</span>
              </motion.li>
            </RevealItem>
          ))}
        </ul>
      </div>

      <div className="mt-7 flex items-baseline justify-between border-t border-border pt-5 relative z-10">
        <div>
          <p className="text-2xl font-medium tracking-tight text-foreground">
            {course.price}
          </p>
          {course.earlyBird && (
            <p className="font-mono text-xs text-muted-foreground">{course.earlyBird}</p>
          )}
        </div>
        <MagneticLink href={`#contact?course=${course.id}`}>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground underline-offset-4 hover:underline">
            Apliko
            <ArrowUpRight className="size-3.5" />
          </span>
        </MagneticLink>
      </div>
    </motion.article>
  )
}

function MagneticButton({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="inline-block"
    >
      {children}
    </motion.div>
  )
}

function MagneticLink({
  children,
  ...props
}: {
  children: React.ReactNode
  href: string
}) {
  return (
    <motion.a
      {...props}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="inline-flex"
    >
      {children}
    </motion.a>
  )
}