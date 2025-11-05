import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { Certificates } from "@/components/certificates"
import { Skills } from "@/components/skills"
import { Teknofest } from "@/components/teknofest"
import { Contact } from "@/components/contact"
import { Navigation } from "@/components/navigation"
import { VisitorCounter } from "@/components/visitor-counter"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Certificates />
      <Teknofest />
      <Contact />
      <VisitorCounter />
      <Footer />
    </main>
  )
}
