"use client"

import { useReducedMotion } from "motion/react"
import { Reveal } from "@/components/reveal"

const skills = [
  "Solidity",
  "Foundry",
  "Hardhat",
  "React",
  "TypeScript",
  "Node.js",
  "Python",
  "Threat Modeling",
  "CI/CD",
  "AWS",
  "Terraform",
  "Docker",
  ".NET",
  "Vue",
  "Azure",
  "GitHub Actions",
]

export function SkillsMarquee() {
  const reduced = useReducedMotion()

  if (reduced) {
    return (
      <section className="border-b border-border py-8 overflow-hidden" aria-label="Skills">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <div className="flex flex-wrap gap-3 justify-center" role="list">
            {skills.map((skill) => (
              <span key={skill} role="listitem" className="px-4 py-1.5 text-sm font-mono text-muted-foreground border border-border rounded-full bg-background/50 backdrop-blur-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative border-b border-border py-8 overflow-hidden" aria-label="Skills">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <Reveal variant="fade-up">
          <div className="overflow-hidden">
            <div
              className="flex gap-4 animate-marquee"
              role="list"
              aria-label="Technologies and skills"
              style={{
                animation: "marquee 30s linear infinite",
                width: "max-content",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.animationPlayState = "paused"
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.animationPlayState = "running"
              }}
            >
              {skills.map((skill) => (
                <span
                  key={skill}
                  role="listitem"
                  className="flex items-center gap-2 whitespace-nowrap px-5 py-2 text-sm font-mono text-foreground/80 border border-border/50 rounded-full bg-background/60 backdrop-blur-sm hover:bg-brand/10 hover:border-brand/30 hover:text-brand transition-all duration-300"
                >
                  {skill}
                </span>
              ))}
              {/* Duplicate for seamless loop */}
              {skills.map((skill) => (
                <span
                  key={`${skill}-duplicate`}
                  role="listitem"
                  className="flex items-center gap-2 whitespace-nowrap px-5 py-2 text-sm font-mono text-foreground/80 border border-border/50 rounded-full bg-background/60 backdrop-blur-sm hover:bg-brand/10 hover:border-brand/30 hover:text-brand transition-all duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  )
}