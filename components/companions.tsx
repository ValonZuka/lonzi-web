"use client"

import { useEffect, useRef, useState } from "react"
import { useTheme } from "@/components/theme-provider"

/**
 * Two realistic animated national animals — a Balkan lynx (Kosovo) and a black eagle
 * (Albania) — that travel down the page with the scroll and turn to watch the
 * work when the projects section is in view.
 *
 * Based on the AQUILYNX brand identity: Eagle Vision • Lynx Precision.
 * The mascots are interactive — they hover, flap wings, wag tails, pulse eyes,
 * and turn to face the Work section when you scroll to it. Click to toggle theme.
 */
export function Companions() {
  const [progress, setProgress] = useState(0)
  const [watching, setWatching] = useState(false)
  const [lynxHovered, setLynxHovered] = useState(false)
  const [eagleHovered, setEagleHovered] = useState(false)
  const frame = useRef(0)
  const { theme, setTheme, resolvedTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => {
      cancelAnimationFrame(frame.current)
      frame.current = requestAnimationFrame(() => {
        const max = document.body.scrollHeight - window.innerHeight
        setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(frame.current)
    }
  }, [])

  useEffect(() => {
    const target = document.getElementById("work")
    if (!target) return
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry) setWatching(entry.isIntersecting && entry.intersectionRatio > 0.15)
      },
      { threshold: [0, 0.15, 0.5] },
    )
    io.observe(target)
    return () => io.disconnect()
  }, [])

  // Travel from 46vh down to 74vh of the viewport as the page scrolls.
  const top = `calc(46vh + ${progress * 28}vh)`

  const handleLynxClick = () => {
    const newTheme = resolvedTheme === "dark" ? "light" : "dark"
    setTheme(newTheme)
  }

  const handleEagleClick = () => {
    const newTheme = resolvedTheme === "dark" ? "light" : "dark"
    setTheme(newTheme)
  }

  return (
    <div className="fixed inset-0 z-10 hidden xl:block">
      {/* Lynx — left rail */}
      <div
        className="absolute left-1 origin-bottom-left scale-90 transition-[top] duration-500 ease-out 2xl:left-4"
        style={{ top }}
        data-companion="lynx"
        onMouseEnter={() => setLynxHovered(true)}
        onMouseLeave={() => setLynxHovered(false)}
        onClick={handleLynxClick}
        role="button"
        tabIndex={0}
        aria-label="Toggle theme"
        onKeyDown={(e) => e.key === "Enter" && handleLynxClick()}
      >
        <div className={watching ? "animate-drift" : "animate-prowl"}>
          <Lynx watching={watching} hovered={lynxHovered} />
        </div>
      </div>

      {/* Eagle — right rail, gliding slightly ahead */}
      <div
        className="absolute right-1 origin-bottom-right scale-90 transition-[top] duration-700 ease-out 2xl:right-4"
        style={{ top: `calc(${top} - 14vh)` }}
        data-companion="eagle"
        onMouseEnter={() => setEagleHovered(true)}
        onMouseLeave={() => setEagleHovered(false)}
        onClick={handleEagleClick}
        role="button"
        tabIndex={0}
        aria-label="Toggle theme"
        onKeyDown={(e) => e.key === "Enter" && handleEagleClick()}
      >
        <div className="animate-drift">
          <Eagle watching={watching} hovered={eagleHovered} />
        </div>
      </div>
    </div>
  )
}

/* ---------- Lynx (Balkan lynx, Kosovo) ---------- */
function Lynx({ watching, hovered }: { watching: boolean; hovered: boolean }) {
  return (
    <svg
      width="128"
      height="108"
      viewBox="0 0 128 108"
      fill="none"
      data-mascot="lynx"
      className="drop-shadow-[0_14px_32px_rgba(0,0,0,0.6)] transition-transform duration-300"
      style={{
        transform: hovered ? "scale(1.08) rotate(-3deg)" : "none",
        transformOrigin: "center bottom",
        filter: hovered ? "drop-shadow(0 20px 40px rgba(0,0,0,0.7)) brightness(1.1)" : "drop-shadow(0 14px 32px rgba(0,0,0,0.6))",
      }}
    >
      {/* back leg */}
      <path d="M22 68 C20 78 32 90 44 84 C52 78 48 68 42 64 Z" fill="var(--surface-2)" stroke="var(--lynx-dark)" strokeWidth="2" />
      {/* body */}
      <path d="M28 52 C28 42 42 36 58 38 C74 40 84 48 86 60 C88 72 72 80 60 78 C48 76 40 68 28 64 Z" fill="var(--surface-2)" stroke="var(--lynx-dark)" strokeWidth="2" />
      {/* neck / chest fur */}
      <path d="M34 60 C30 66 42 70 50 64 C58 60 52 54 44 56 Z" fill="oklch(0.97 0.002 240)" stroke="var(--lynx-dark)" strokeWidth="1.5" />
      {/* front legs */}
      <path d="M42 74 C42 82 48 90 46 88" stroke="var(--lynx-dark)" strokeWidth="4" strokeLinecap="round" />
      <path d="M56 74 C56 82 60 90 58 88" stroke="var(--lynx-dark)" strokeWidth="4" strokeLinecap="round" />
      <path d="M46 88 C46 90 48 92 50 92 C52 92 54 90 54 88" stroke="var(--lynx-dark)" strokeWidth="4" strokeLinecap="round" />
      <path d="M58 88 C58 90 60 92 62 92 C64 92 66 90 66 88" stroke="var(--lynx-dark)" strokeWidth="4" strokeLinecap="round" />
      {/* spots on body */}
      <circle cx="62" cy="56" r="1.4" fill="var(--lynx-dark)" opacity="0.7" />
      <circle cx="70" cy="60" r="1.4" fill="var(--lynx-dark)" opacity="0.7" />
      <circle cx="58" cy="64" r="1.4" fill="var(--lynx-dark)" opacity="0.7" />
      <circle cx="46" cy="58" r="1.4" fill="var(--lynx-dark)" opacity="0.7" />
      <circle cx="38" cy="54" r="1.4" fill="var(--lynx-dark)" opacity="0.7" />
      {/* tail */}
      <g style={{ transformOrigin: "104px 64px", animationDuration: hovered ? "0.5s" : "1.8s" }} className="animate-tail">
        <path d="M104 62 C114 56 118 68 110 76 C102 84 94 78 100 70" fill="var(--surface-2)" stroke="var(--lynx-dark)" strokeWidth="2.5" />
      </g>
      {/* head */}
      <g
        className="transition-transform duration-500"
        style={{ transformOrigin: "74px 46px", transform: watching ? "rotate(-14deg)" : "none" }}
      >
        <path d="M30 42 C26 32 46 24 60 28 C74 32 80 40 78 52 C76 60 66 66 56 62 C46 58 36 52 30 46 Z" fill="var(--surface-2)" stroke="var(--lynx-dark)" strokeWidth="2.5" />
        {/* ears */}
        <path d="M42 24 L36 14 L48 20 Z" fill="var(--surface-2)" stroke="var(--lynx-dark)" strokeWidth="2.5" />
        <path d="M64 24 L70 14 L58 20 Z" fill="var(--surface-2)" stroke="var(--lynx-dark)" strokeWidth="2.5" />
        {/* ear tufts */}
        <path d="M36 14 L34 8 L38 12 Z" fill="var(--lynx-dark)" />
        <path d="M70 14 L68 8 L72 12 Z" fill="var(--lynx-dark)" />
        {/* forehead spots */}
        <circle cx="52" cy="32" r="1.2" fill="var(--lynx-dark)" opacity="0.8" />
        <circle cx="60" cy="30" r="1.2" fill="var(--lynx-dark)" opacity="0.8" />
        <circle cx="56" cy="26" r="1.2" fill="var(--lynx-dark)" opacity="0.8" />
        {/* cheeks */}
        <path d="M40 52 Q34 54 36 60" fill="none" stroke="var(--lynx-dark)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M70 52 Q76 54 74 60" fill="none" stroke="var(--lynx-dark)" strokeWidth="1.5" strokeLinecap="round" />
        {/* eyes */}
        <circle cx="50" cy="44" r="2.4" fill="var(--ember)" className="animate-pulse-slow" style={{ animationDuration: hovered ? "0.6s" : "3s" }} />
        <circle cx="62" cy="44" r="2.4" fill="var(--ember)" className="animate-pulse-slow" style={{ animationDuration: hovered ? "0.6s" : "3s" }} />
        <circle cx="50" cy="43" r="0.8" fill="#000" />
        <circle cx="62" cy="43" r="0.8" fill="#000" />
        {/* nose */}
        <path d="M54 50 Q56 54 58 50" fill="none" stroke="var(--lynx-dark)" strokeWidth="1.8" strokeLinecap="round" />
        {/* muzzle */}
        <path d="M46 56 Q54 62 62 56" fill="none" stroke="var(--lynx-dark)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M50 58 Q54 60 58 58" fill="none" stroke="var(--lynx-dark)" strokeWidth="1" />
      </g>
    </svg>
  )
}

/* ---------- Eagle (black eagle, Albania) ---------- */
function Eagle({ watching, hovered }: { watching: boolean; hovered: boolean }) {
  return (
    <svg
      width="132"
      height="102"
      viewBox="0 0 132 102"
      fill="none"
      data-mascot="eagle"
      className="drop-shadow-[0_14px_32px_rgba(0,0,0,0.6)] transition-transform duration-300"
      style={{
        transform: hovered ? "scale(1.08) rotate(3deg)" : "none",
        transformOrigin: "center bottom",
        filter: hovered ? "drop-shadow(0 20px 40px rgba(0,0,0,0.7)) brightness(1.1)" : "drop-shadow(0 14px 32px rgba(0,0,0,0.6))",
      }}
    >
      {/* left wing */}
      <path d="M52 42 C32 28 18 30 6 44 C2 50 10 60 24 58 C34 56 44 48 52 44 Z" fill="var(--surface-2)" stroke="var(--ember)" strokeWidth="2" />
      {/* right wing */}
      <path d="M80 42 C100 28 114 30 126 44 C130 50 122 60 108 58 C98 56 88 48 80 44 Z" fill="var(--surface-2)" stroke="var(--ember)" strokeWidth="2" />
      <g style={{ transformOrigin: "66px 44px", animationDuration: hovered ? "0.5s" : "1.2s" }} className="animate-flap">
        {/* inner wing details */}
        <path d="M52 42 C58 34 66 36 70 42" fill="none" stroke="var(--ember)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M80 42 C74 34 66 36 62 42" fill="none" stroke="var(--ember)" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      {/* body */}
      <path d="M64 38 C64 30 68 24 70 32 C74 40 70 50 66 58 C60 58 56 48 60 40 Z" fill="var(--surface-2)" stroke="var(--ember)" strokeWidth="2" />
      {/* tail */}
      <path d="M62 58 C56 66 56 76 64 72 C72 68 68 60 62 58 Z" fill="var(--surface-2)" stroke="var(--ember)" strokeWidth="2" />
      {/* twin heads */}
      <g
        className="transition-transform duration-500"
        style={{ transformOrigin: "66px 32px", transform: watching ? "rotate(10deg)" : "none" }}
      >
        <circle cx="54" cy="28" r="8" fill="var(--surface-2)" stroke="var(--ember)" strokeWidth="2.5" />
        <circle cx="78" cy="28" r="8" fill="var(--surface-2)" stroke="var(--ember)" strokeWidth="2.5" />
        {/* beaks */}
        <path d="M60 26 L66 30 L60 34 Z" fill="var(--gold)" stroke="var(--gold)" strokeWidth="1.5" />
        <path d="M72 26 L66 30 L72 34 Z" fill="var(--gold)" stroke="var(--gold)" strokeWidth="1.5" />
        {/* eyes */}
        <circle cx="52" cy="26" r="1.8" fill="var(--gold)" className="animate-pulse-slow" style={{ animationDuration: hovered ? "0.6s" : "3s" }} />
        <circle cx="76" cy="26" r="1.8" fill="var(--gold)" className="animate-pulse-slow" style={{ animationDuration: hovered ? "0.6s" : "3s" }} />
        <circle cx="52" cy="25" r="0.7" fill="#000" />
        <circle cx="76" cy="25" r="0.7" fill="#000" />
        {/* brow ridges */}
        <path d="M48 24 Q54 20 60 24" fill="none" stroke="var(--ember)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M72 24 Q66 20 60 24" fill="none" stroke="var(--ember)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M78 24 Q72 20 66 24" fill="none" stroke="var(--ember)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M84 24 Q78 20 72 24" fill="none" stroke="var(--ember)" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </svg>
  )
}