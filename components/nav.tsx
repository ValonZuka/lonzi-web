"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react"
import { Button } from "@/components/ui/button"
import { brand } from "@/lib/brand"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/theme-toggle"

const links = [
  { href: "#academy", label: "Academy" },
  { href: "#work", label: "Studio & Labs" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()

  // Scroll progress for progress bar
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 z-50 h-0.5 bg-brand origin-left"
        style={{ scaleX: progressWidth, transformOrigin: "left center" }}
        aria-hidden="true"
      />

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          scrolled || open
            ? "bg-background/90 backdrop-blur-md border-b border-border"
            : "bg-transparent border-b border-transparent",
        )}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:h-20 md:px-8">
          <Link
            href="#top"
            className="inline-flex items-baseline gap-2 text-[15px] font-medium tracking-tight text-foreground"
            onClick={() => setOpen(false)}
          >
            <motion.span
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              {brand.name}
            </motion.span>
            <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
              {brand.legalSuffix}
            </span>
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {links.map((link, index) => (
              <MagneticNavItem key={link.href} index={index}>
                <Link
                  href={link.href}
                  className="relative text-sm text-muted-foreground transition-colors hover:text-foreground after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:w-0 after:bg-brand after:origin-bottom-left after:transition-transform hover:after:w-full hover:after:scale-x-100"
                >
                  {link.label}
                </Link>
              </MagneticNavItem>
            ))}
          </ul>

          <div className="hidden md:block">
            <MagneticButton>
              <Button
                size="sm"
                variant="outline"
                className="gap-1.5"
                render={<Link href="#contact" />}
                nativeButton={false}
              >
                Let&apos;s talk
                <ArrowUpRight className="size-3.5" data-icon="inline-end" />
              </Button>
            </MagneticButton>
            <ThemeToggle />
          </div>

          <motion.button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex size-9 items-center justify-center text-foreground md:hidden"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <motion.div
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </motion.div>
          </motion.button>
        </nav>

        <AnimatePresence mode="wait">
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 30, duration: 0.4 }}
              className="border-t border-border bg-background px-6 py-6 md:hidden overflow-hidden"
            >
              <ul className="flex flex-col gap-1">
                {links.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: index * 0.05, type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block py-3 text-base text-foreground"
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: links.length * 0.05 + 0.1, type: "spring", stiffness: 400, damping: 25 }}
              >
                <MagneticButton>
                  <Button
                    className="mt-4 w-full gap-1.5"
                    onClick={() => setOpen(false)}
                    render={<Link href="#contact" />}
                    nativeButton={false}
                  >
                    Let&apos;s talk
                    <ArrowUpRight className="size-3.5" data-icon="inline-end" />
                  </Button>
                </MagneticButton>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}

function MagneticNavItem({ children, index }: { children: React.ReactNode; index: number }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="inline-block"
      style={{ transitionDelay: `${index * 0.02}s` }}
    >
      {children}
    </motion.div>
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