"use client"

import { createContext, useContext, useEffect, useState, ReactNode } from "react"

type Mood = "cool" | "tech" | "edu"

interface MoodContextType {
  currentMood: Mood
}

const MoodContext = createContext<MoodContextType | undefined>(undefined)

export function MoodProvider({ children }: { children: ReactNode }) {
  const [currentMood, setCurrentMood] = useState<Mood>("cool")

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('[data-mood]')
    const returnTrigger = document.getElementById("mood-return-cool")

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Check if it's the return-to-cool trigger
            if (entry.target.id === "mood-return-cool") {
              setCurrentMood("cool")
              return
            }
            const mood = entry.target.getAttribute("data-mood") as Mood
            if (mood && (mood === "cool" || mood === "tech" || mood === "edu")) {
              setCurrentMood(mood)
            }
          }
        })
      },
      {
        root: null,
        rootMargin: "-20% 0px -60% 0px", // Trigger when section is roughly in the middle of viewport
        threshold: 0,
      },
    )

    sections.forEach((section) => observer.observe(section))
    if (returnTrigger) observer.observe(returnTrigger)

    return () => {
      sections.forEach((section) => observer.unobserve(section))
      if (returnTrigger) observer.unobserve(returnTrigger)
    }
  }, [])

  // Apply mood CSS variables to document root
  useEffect(() => {
    const root = document.documentElement
    root.removeAttribute("data-mood")
    root.setAttribute("data-mood", currentMood)
  }, [currentMood])

  return <MoodContext.Provider value={{ currentMood }}>{children}</MoodContext.Provider>
}

export function useMood() {
  const context = useContext(MoodContext)
  if (context === undefined) {
    throw new Error("useMood must be used within a MoodProvider")
  }
  return context
}