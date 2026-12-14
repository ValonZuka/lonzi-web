"use client"

import { useReducedMotion } from "motion/react"
import { useTheme } from "@/components/theme-provider"
import { Sun, Moon, Monitor } from "lucide-react"
import { useState, useCallback } from "react"

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const reduced = useReducedMotion()
  const [isTransitioning, setIsTransitioning] = useState(false)

  const themes: { value: "light" | "dark" | "system"; label: string; icon: React.ElementType }[] = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
  ]

  const getMascotPositions = useCallback(() => {
    // Find the COMPANION mascots (fixed-position, not the hero mascots)
    // Use data-companion attribute to distinguish from hero mascots
    const lynxEl = document.querySelector('[data-companion="lynx"]') as HTMLElement | null
    const eagleEl = document.querySelector('[data-companion="eagle"]') as HTMLElement | null

    return {
      lynx: lynxEl ? { x: lynxEl.getBoundingClientRect().left + lynxEl.getBoundingClientRect().width / 2, y: lynxEl.getBoundingClientRect().top + lynxEl.getBoundingClientRect().height / 2 } : null,
      eagle: eagleEl ? { x: eagleEl.getBoundingClientRect().left + eagleEl.getBoundingClientRect().width / 2, y: eagleEl.getBoundingClientRect().top + eagleEl.getBoundingClientRect().height / 2 } : null,
    }
  }, [])

  const handleThemeChange = async (newTheme: "light" | "dark" | "system") => {
    if (reduced || !document.startViewTransition) {
      setTheme(newTheme)
      return
    }

    setIsTransitioning(true)
    const positions = getMascotPositions()

    // Use View Transitions API
    const transition = document.startViewTransition(async () => {
      setTheme(newTheme)
    })

    try {
      await transition.ready

      // Animate TWO clip-path expanding circles from BOTH mascot positions
      if (positions.lynx && positions.eagle) {
        // Calculate max radius for each mascot to cover the full viewport
        const maxRadiusLynx = Math.max(
          Math.hypot(positions.lynx.x, positions.lynx.y),
          Math.hypot(positions.lynx.x - window.innerWidth, positions.lynx.y),
          Math.hypot(positions.lynx.x, positions.lynx.y - window.innerHeight),
          Math.hypot(positions.lynx.x - window.innerWidth, positions.lynx.y - window.innerHeight),
        ) * 1.5

        const maxRadiusEagle = Math.max(
          Math.hypot(positions.eagle.x, positions.eagle.y),
          Math.hypot(positions.eagle.x - window.innerWidth, positions.eagle.y),
          Math.hypot(positions.eagle.x, positions.eagle.y - window.innerHeight),
          Math.hypot(positions.eagle.x - window.innerWidth, positions.eagle.y - window.innerHeight),
        ) * 1.5

        const isDark = newTheme === "dark" || (newTheme === "system" && resolvedTheme === "dark")
        const bgColor = isDark ? "#000" : "#fff"

        // Create TWO overlay circles - one from each mascot
        const overlayLynx = document.createElement("div")
        overlayLynx.style.cssText = `
          position: fixed;
          inset: 0;
          z-index: 9999;
          pointer-events: none;
          background: ${bgColor};
          clip-path: circle(0 at ${positions.lynx.x}px ${positions.lynx.y}px);
          opacity: 0;
        `
        document.body.appendChild(overlayLynx)

        const overlayEagle = document.createElement("div")
        overlayEagle.style.cssText = `
          position: fixed;
          inset: 0;
          z-index: 9998;
          pointer-events: none;
          background: ${bgColor};
          clip-path: circle(0 at ${positions.eagle.x}px ${positions.eagle.y}px);
          opacity: 0;
        `
        document.body.appendChild(overlayEagle)

        // Animate BOTH circles expanding simultaneously
        await Promise.all([
          overlayLynx.animate(
            [
              { clipPath: `circle(0 at ${positions.lynx.x}px ${positions.lynx.y}px)`, opacity: 0 },
              { clipPath: `circle(${maxRadiusLynx}px at ${positions.lynx.x}px ${positions.lynx.y}px)`, opacity: 1 },
            ],
            {
              duration: 700,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              fill: "forwards",
            },
          ).finished,
          overlayEagle.animate(
            [
              { clipPath: `circle(0 at ${positions.eagle.x}px ${positions.eagle.y}px)`, opacity: 0 },
              { clipPath: `circle(${maxRadiusEagle}px at ${positions.eagle.x}px ${positions.eagle.y}px)`, opacity: 1 },
            ],
            {
              duration: 700,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              fill: "forwards",
            },
          ).finished,
        ])

        document.body.removeChild(overlayLynx)
        document.body.removeChild(overlayEagle)
      }
    } catch {
      // Fallback if view transition fails
    } finally {
      setIsTransitioning(false)
    }
  }

  const handleThemeChangeFallback = async (newTheme: "light" | "dark" | "system") => {
    setIsTransitioning(true)

    // Create overlay
    const overlay = document.createElement("div")
    const isDark = newTheme === "dark" || (newTheme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches)
    const bgColor = isDark ? "#000" : "#fff"

    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      z-index: 9999;
      pointer-events: none;
      background: ${bgColor};
      opacity: 0;
    `

    document.body.appendChild(overlay)

    // Animate opacity
    await overlay.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      {
        duration: 300,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        fill: "forwards",
      },
    ).finished

    // Change theme
    setTheme(newTheme)

    // Fade out
    await overlay.animate(
      [{ opacity: 1 }, { opacity: 0 }],
      {
        duration: 300,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        fill: "forwards",
      },
    ).finished

    document.body.removeChild(overlay)
    setIsTransitioning(false)
  }

  const handleChange = (newTheme: "light" | "dark" | "system") => {
    if (typeof document.startViewTransition === "function" && !reduced) {
      handleThemeChange(newTheme)
    } else {
      handleThemeChangeFallback(newTheme)
    }
  }

  return (
    <div className="relative flex items-center gap-1.5">
      <span className="sr-only">Theme</span>
      <div
        className="flex items-center gap-1 bg-background/50 backdrop-blur-sm border border-border rounded-lg p-1"
        role="radiogroup"
        aria-label="Color theme"
      >
        {themes.map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            role="radio"
            aria-checked={theme === value}
            aria-label={label}
            onClick={() => handleChange(value)}
            disabled={isTransitioning}
            className={`relative flex items-center justify-center size-9 rounded-md transition-all duration-200 ${
              theme === value
                ? "bg-brand text-brand-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-background"
            }`}
          >
            <Icon className="size-4" />
          </button>
        ))}
      </div>
    </div>
  )
}