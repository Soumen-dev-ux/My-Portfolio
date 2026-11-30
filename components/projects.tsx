"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Smooth3DSlideshow from "@/components/coverflow-gallery"

export const projects = [
  {
    id: 1,
    title: "Cosmic Sanctum Dashboard",
    description:
      "A futuristic holographic control panel for tracking celestial anomalies, dimensional energy spikes, and spell status metrics in real-time.",
    image: "🔮",
    coverImage: "/cosmic_dashboard.png",
    tech: ["Next.js", "Three.js", "WebGL", "Framer Motion", "Tailwind CSS"],
  },
  {
    id: 2,
    title: "Mystic Energy Analytics",
    description:
      "An interactive analytics suite visualizing rune computation frequencies, mana dissipation graphs, and multi-dimensional portal logs.",
    image: "⚡",
    coverImage: "/mystic_analytics.png",
    tech: ["React", "Recharts", "Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    id: 3,
    title: "Sling Ring Portal Navigator",
    description:
      "A premium booking application mapping interdimensional sling ring portal routes to Kamar-Taj, the Mirror Dimension, and London.",
    image: "🌀",
    coverImage: "/portal_navigator.png",
    tech: ["React", "Lucide React", "Tailwind CSS", "Next.js", "WebAudio API"],
  },
]

export default function Projects() {
  const router = useRouter()
  const [cardSize, setCardSize] = useState({ width: 500, height: 350 })

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardSize({ width: 300, height: 210 })
      } else if (window.innerWidth < 1024) {
        setCardSize({ width: 420, height: 290 })
      } else {
        setCardSize({ width: 520, height: 350 })
      }
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const slides = projects.map((p) => ({
    image: { src: p.coverImage, alt: p.title },
    title: p.title,
  }))

  const handleCardClick = (index: number) => {
    router.push(`/project/${projects[index].id}`)
  }

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-24 px-[16px] md:px-[32px] relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px] mb-[32px]">
          <div>
            <span className="lucid-pill inline-block mb-[12px]">04 · Selected Work</span>
            <h2
              id="projects-heading"
              className="font-display text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[#F4F2FF]"
            >
              Featured Projects
            </h2>
          </div>
          <p className="text-[16px] text-[#F4F2FF]/75 max-w-md">
            A curated showcase of interactive WebGL applications, real-time analytics suites, and expressive interfaces.
          </p>
        </div>

        {/* 3D Coverflow Stage */}
        <div className="lucid-stage p-[20px] md:p-[32px] mb-[28px] overflow-hidden">
          <div className="w-full flex items-center justify-center min-h-[360px] md:min-h-[400px]">
            <Smooth3DSlideshow
              slides={slides}
              cardWidth={cardSize.width}
              cardHeight={cardSize.height}
              radius={6}
              tilt={8}
              sideTilt={8}
              gap={6}
              opacity={55}
              autoplay={false}
              onCardClick={handleCardClick}
            />
          </div>
          <p className="font-display text-[15px] font-semibold uppercase tracking-wider text-center text-[#F4F2FF]/80 mt-[14px]">
            Click active frame to inspect case study · Use ← / → arrow keys to rotate
          </p>
        </div>

        {/* Accessible Card Grid for Direct Keyboard & Mobile Navigation */}
        <div className="grid md:grid-cols-3 gap-[20px]">
          {projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="lucid-surface p-[24px] flex flex-col justify-between gap-[16px] group"
            >
              <div>
                <div className="flex items-center justify-between gap-[10px] mb-[12px]">
                  <span className="font-display text-[14px] font-bold uppercase tracking-widest text-[#F4F2FF]/65">
                    Case Study 0{project.id}
                  </span>
                  <span className="text-2xl" aria-hidden="true">
                    {project.image}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-extrabold uppercase tracking-wide text-[#F4F2FF] mb-[8px]">
                  {project.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#F4F2FF]/80 mb-[16px]">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-[6px]">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-[10px] py-[4px] rounded-full bg-[#545388]/45 border border-[#F4F2FF]/30 font-display text-[13px] font-semibold uppercase tracking-wider text-[#F4F2FF]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href={`/project/${project.id}`}
                className="inline-flex items-center justify-between pt-[12px] border-t border-[#F4F2FF]/15 font-display text-[16px] font-bold uppercase tracking-wider text-[#F4F2FF] hover:text-[#F4F2FF]/80"
              >
                <span>Open Case Study</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
