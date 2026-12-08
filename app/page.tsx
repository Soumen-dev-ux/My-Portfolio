"use client"

import Navigation from "@/components/navigation"
import RulerNav from "@/components/ruler-nav"
import Hero from "@/components/hero"
import About from "@/components/about"
import Skills from "@/components/skills"
import Projects from "@/components/projects"
import ActivityHeatmaps from "@/components/activity-heatmaps"
import Achievements from "@/components/achievements"
import Education from "@/components/education"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import PageTransition from "@/components/page-transition"

export default function Home() {
  return (
    <div className="min-h-screen bg-transparent text-[#F4F2FF]">
      <Navigation />
      <RulerNav />
      <PageTransition>
        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <ActivityHeatmaps />
          <Achievements />
          <Education />
          <Contact />
        </main>
      </PageTransition>
      <Footer />
    </div>
  )
}
