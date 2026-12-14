"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useReducedMotion, useInView } from "motion/react"
import { cn } from "@/lib/utils"

interface AnimatedCounterProps {
  value: number
  duration?: number
  delay?: number
  className?: string
  prefix?: string
  suffix?: string
  decimals?: number
}

export function AnimatedCounter({
  value,
  duration = 2,
  delay = 0,
  className,
  prefix = "",
  suffix = "",
  decimals = 0,
}: AnimatedCounterProps) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!isInView || reduced) {
      setDisplayValue(value)
      return
    }

    const startTime = Date.now()
    const endValue = value

    const animate = () => {
      const elapsed = Date.now() - startTime - delay * 1000
      if (elapsed <= 0) {
        requestAnimationFrame(animate)
        return
      }

      const progress = Math.min(elapsed / (duration * 1000), 1)
      // Ease out cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3)
      const currentValue = easedProgress * endValue

      setDisplayValue(currentValue)

      if (progress < 1) {
        requestAnimationFrame(animate)
      } else {
        setDisplayValue(endValue)
      }
    }

    const frameId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameId)
  }, [isInView, value, duration, delay, reduced])

  const formattedValue = prefix + displayValue.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }) + suffix

  return (
    <div ref={ref} className={cn("inline-block", className)}>
      {formattedValue}
    </div>
  )
}

// Stat counter with label
export function StatCounter({
  value,
  label,
  duration = 2,
  delay = 0,
  className,
  prefix = "",
  suffix = "",
}: {
  value: number
  label: string
  duration?: number
  delay?: number
  className?: string
  prefix?: string
  suffix?: string
}) {
  return (
    <div className={cn("flex flex-col items-start gap-1", className)}>
      <AnimatedCounter
        value={value}
        duration={duration}
        delay={delay}
        prefix={prefix}
        suffix={suffix}
        className="text-3xl font-mono font-medium tracking-tight text-foreground"
      />
      <span className="text-sm text-muted-foreground">{label}</span>
    </div>
  )
}