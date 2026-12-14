"use client"

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { LynxMotif } from "@/components/lynx-motif"

/**
 * A single lynx silhouette that drifts slowly and diagonally through the
 * page as the user scrolls, sitting behind all content at very low
 * opacity. It never appears more than once, never covers text (z-index
 * below content, pointer-events disabled), and is fully disabled when
 * the user prefers reduced motion.
 */
export function ScrollLynx() {
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()

  const x = useTransform(scrollYProgress, [0, 0.5, 1], ["4vw", "62vw", "12vw"])
  const y = useTransform(scrollYProgress, [0, 1], ["8vh", "540vh"])
  const rotate = useTransform(scrollYProgress, [0, 1], [-6, 4])
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.04, 0.5, 0.96, 1],
    [0, 0.07, 0.09, 0.07, 0],
  )

  if (reduced) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <motion.div
        style={{ x, y, rotate, opacity }}
        className="absolute size-[min(46vw,420px)] text-foreground"
      >
        <LynxMotif className="size-full" />
      </motion.div>
    </div>
  )
}
