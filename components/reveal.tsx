"use client"

import type { ReactNode } from "react"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  duration?: number
  ease?: [number, number, number, number]
  as?: "div" | "span"
  variant?: "fade-up" | "fade-in" | "slide-up" | "scale-up" | "slide-left" | "slide-right"
  viewportMargin?: string
}

/**
 * Scroll-entrance wrapper with multiple animation variants.
 * Fully skipped (renders children with no motion) when user prefers reduced motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  duration = 0.7,
  ease = [0.16, 1, 0.3, 1],
  as: Component = "div",
  variant = "fade-up",
  viewportMargin = "-80px",
}: RevealProps) {
  const reduced = useReducedMotion()

  const variants = {
    "fade-up": { initial: { opacity: 0, y }, animate: { opacity: 1, y: 0 } },
    "fade-in": { initial: { opacity: 0 }, animate: { opacity: 1 } },
    "slide-up": { initial: { opacity: 0, y: y + 10 }, animate: { opacity: 1, y: 0 } },
    "scale-up": { initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 } },
    "slide-left": { initial: { opacity: 0, x: -y }, animate: { opacity: 1, x: 0 } },
    "slide-right": { initial: { opacity: 0, x: y }, animate: { opacity: 1, x: 0 } },
  }

  const { initial, animate } = variants[variant]

  if (reduced) {
    return <Component className={className}>{children}</Component>
  }

  return (
    <motion.div
      className={cn(className)}
      initial={initial}
      animate={animate}
      viewport={{ once: true, margin: viewportMargin }}
      transition={{ duration, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Staggered group — wrap a list of children (e.g. cards) to have them
 * reveal in sequence rather than all at once.
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.09,
  delayChildren = 0,
}: {
  children: ReactNode
  className?: string
  stagger?: number
  delayChildren?: number
}) {
  const reduced = useReducedMotion()

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren } },
      }}
    >
      {children}
    </motion.div>
  )
}

export function RevealItem({
  children,
  className,
  y = 16,
  variant = "fade-up",
  duration = 0.6,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  y?: number
  variant?: "fade-up" | "fade-in" | "slide-up" | "scale-up" | "slide-left" | "slide-right"
  duration?: number
  delay?: number
}) {
  const reduced = useReducedMotion()
  const itemEase: [number, number, number, number] = [0.16, 1, 0.3, 1]

  const variants = {
    "fade-up": { hidden: { opacity: 0, y }, visible: { opacity: 1, y: 0, transition: { duration, delay, ease: itemEase } } },
    "fade-in": { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration, delay, ease: itemEase } } },
    "slide-up": { hidden: { opacity: 0, y: y + 10 }, visible: { opacity: 1, y: 0, transition: { duration, delay, ease: itemEase } } },
    "scale-up": { hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1, transition: { duration, delay, ease: itemEase } } },
    "slide-left": { hidden: { opacity: 0, x: -y }, visible: { opacity: 1, x: 0, transition: { duration, delay, ease: itemEase } } },
    "slide-right": { hidden: { opacity: 0, x: y }, visible: { opacity: 1, x: 0, transition: { duration, delay, ease: itemEase } } },
  }

  if (reduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={cn(className)}
      variants={variants[variant]}
    >
      {children}
    </motion.div>
  )
}

/**
 * Text reveal - splits text by characters, words, or lines for staggered entrance
 */
export function TextReveal({
  children,
  className,
  split = "words",
  delay = 0,
  stagger = 0.03,
  duration = 0.5,
  as: Component = "p",
  variant = "fade-up",
}: {
  children: ReactNode
  className?: string
  split?: "chars" | "words" | "lines"
  delay?: number
  stagger?: number
  duration?: number
  as?: "p" | "span" | "h1" | "h2" | "h3"
  variant?: "fade-up" | "fade-in" | "slide-up"
}) {
  const reduced = useReducedMotion()

  if (reduced) {
    return <Component className={className}>{children}</Component>
  }

  // Extract text content from children
  const text = typeof children === "string" ? children : String(children)

  const splitText = (text: string) => {
    switch (split) {
      case "chars":
        return text.split("")
      case "words":
        return text.split(" ").map((word, i, arr) => (i === arr.length - 1 ? word : word + " "))
      case "lines":
        return text.split("\n").map((line, i, arr) => (i === arr.length - 1 ? line : line + "\n"))
      default:
        return [text]
    }
  }

  const parts = splitText(text)

  const variants = {
    "fade-up": { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } },
    "fade-in": { hidden: { opacity: 0 }, visible: { opacity: 1 } },
    "slide-up": { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } },
  }

  return (
    <Component className={cn("inline-block", className)}>
      <motion.span
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {parts.map((part, i) => (
          <motion.span key={i} variants={variants[variant]} transition={{ duration, ease: [0.16, 1, 0.3, 1] }}>
            {part}
          </motion.span>
        ))}
      </motion.span>
    </Component>
  )
}