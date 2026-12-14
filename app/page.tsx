import { Nav } from "@/components/nav"
import { Hero } from "@/components/hero"
import { SkillsMarquee } from "@/components/skills-marquee"
import { Academy } from "@/components/academy"
import { Work } from "@/components/work"
import { Services } from "@/components/services"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { ScrollLynx } from "@/components/scroll-lynx"
import { Companions } from "@/components/companions"

export default function Page() {
  return (
    <>
      <ScrollLynx />
      <Nav />
      <Companions />
      <main className="relative">
        <Hero />
        <SkillsMarquee />
        <Academy />
        <Work />
        <Services />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
