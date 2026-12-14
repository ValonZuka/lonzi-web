"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "motion/react"

export function CursorGlow() {
  const reduced = useReducedMotion()
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced) return

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      setVisible(true)
    }

    const handleMouseLeave = () => {
      setVisible(false)
    }

    window.addEventListener("mousemove", handleMouseMove)
    window.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [reduced])

  if (reduced) return null

  return (
    <motion.div
      ref={glowRef}
      className="fixed inset-0 pointer-events-none z-[9998] overflow-hidden"
      style={{
        opacity: visible ? 1 : 0,
        transform: `translate(${position.x}px, ${position.y}px) translate(-50%, -50%)`,
      }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden="true"
    >
      <div
        className="size-[600px] rounded-full bg-brand/10 blur-[150px]"
        style={{
          filter: "blur(150px)",
        }}
      />
      <div
        className="absolute size-[300px] rounded-full bg-brand/20 blur-[100px]"
        style={{
          filter: "blur(100px)",
        }}
      />
    </motion.div>
  )
}

// Cursor follower for interactive elements
export function CursorFollower() {
  const reduced = useReducedMotion()
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [scale, setScale] = useState(1)
  const [mixing, setMixing] = useState(false)

  useEffect(() => {
    if (reduced) return

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [reduced])

  // Listen for hover on interactive elements
  useEffect(() => {
    if (reduced) return

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.matches('a, button, [role="button"], .group, .card, input, textarea, select')
      ) {
        setScale(1.5)
        setMixing(true)
      }
    }

    const handleMouseOut = () => {
      setScale(1)
      setMixing(false)
    }

    document.addEventListener("mouseover", handleMouseOver)
    document.addEventListener("mouseout", handleMouseOut)

    return () => {
      document.removeEventListener("mouseover", handleMouseOver)
      document.removeEventListener("mouseout", handleMouseOut)
    }
  }, [reduced])

  if (reduced) return null

  return (
    <motion.div
      className="fixed size-6 pointer-events-none z-[9999] rounded-full bg-brand/50 mix-blend-difference"
      style={{
        transform: `translate(${position.x}px, ${position.y}px) translate(-50%, -50%) scale(${scale})`,
      }}
      animate={{ scale }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden="true"
    />
  )
}