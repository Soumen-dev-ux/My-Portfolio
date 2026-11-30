"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react"
import Smooth3DSlideshow from "@/components/coverflow-gallery"

export interface ProjectItem {
  id: number
  number: string
  title: string
  category: string
  monogram: string
  description: string
  tech: string[]
  url?: string
  urlLabel?: string
  status?: string
  glowColor: string
  monogramColor: string
}

export const projects: ProjectItem[] = [
  {
    id: 1,
    number: "01",
    title: "AgriGuard",
    category: "AI · Agriculture",
    monogram: "AG",
    description:
      "An AI-assisted plant health companion that helps growers identify crop issues and explore practical, prevention-first care recommendations.",
    tech: ["React", "Gemini AI", "Computer Vision"],
    url: "https://agri-guard-tsou.vercel.app/",
    urlLabel: "Open AgriGuard",
    glowColor: "rgba(84, 83, 136, 0.48)",
    monogramColor: "#D8D4FF",
  },
  {
    id: 2,
    number: "02",
    title: "SANKALP",
    category: "Civic technology",
    monogram: "SK",
    description:
      "A civic-tech concept for organizing citizen requests and making local development needs easier to track and understand.",
    tech: ["FastAPI", "PostgreSQL", "Alembic"],
    status: "In progress",
    glowColor: "rgba(104, 96, 176, 0.42)",
    monogramColor: "#E5E1FF",
  },
  {
    id: 3,
    number: "03",
    title: "MediPulse",
    category: "Health technology",
    monogram: "MP",
    description:
      "A healthcare discovery and queue-management concept connecting people with nearby clinics, pharmacies, and live doctor availability.",
    tech: ["Firebase", "React", "Node.js"],
    url: "https://github.com/Soumen-dev-ux/MediPulse",
    urlLabel: "Open MediPulse",
    glowColor: "rgba(96, 198, 186, 0.28)",
    monogramColor: "#A5F3E8",
  },
  {
    id: 4,
    number: "04",
    title: "Fresh & Fast",
    category: "Full-stack web app",
    monogram: "F&F",
    description:
      "A canteen ordering experience designed to make browsing a menu and placing an order straightforward.",
    tech: ["JavaScript", "CSS", "Firebase"],
    url: "https://fresh-and-fast.netlify.app/",
    urlLabel: "Open Fresh & Fast",
    glowColor: "rgba(234, 198, 108, 0.28)",
    monogramColor: "#F9E28C",
  },
  {
    id: 5,
    number: "05",
    title: "DishCovery",
    category: "Food discovery",
    monogram: "DC",
    description:
      "A recipe discovery interface for exploring meal ideas and finding recipes from available ingredients.",
    tech: ["JavaScript", "Bootstrap", "TheMealDB"],
    url: "http://techie-sou.me/DishCovery/",
    urlLabel: "Open DishCovery",
    glowColor: "rgba(218, 152, 194, 0.3)",
    monogramColor: "#F5C6E8",
  },
]

export default function Projects() {
  const router = useRouter()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [cardSize, setCardSize] = useState({ width: 480, height: 320 })

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardSize({ width: 290, height: 210 })
      } else if (window.innerWidth < 1024) {
        setCardSize({ width: 400, height: 280 })
      } else {
        setCardSize({ width: 480, height: 320 })
      }
    }
    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const slides = projects.map((p) => ({
    title: p.title,
    number: p.number,
    category: p.category,
    monogram: p.monogram,
    monogramColor: p.monogramColor,
    glowColor: p.glowColor,
    status: p.status,
  }))

  const activeProject = projects[activeIndex] ?? projects[0]

  const handleCardClick = (index: number) => {
    router.push(`/project/${projects[index].id}`)
  }

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length)
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-24 px-[16px] md:px-[32px] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px] mb-[32px]">
          <div>
            <span className="lucid-pill inline-block mb-[12px]">04 · Selected Work 01 — 05</span>
            <h2
              id="projects-heading"
              className="font-display text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[#F4F2FF]"
            >
              Featured Projects
            </h2>
          </div>
          <p className="text-[16px] text-[#F4F2FF]/75 max-w-md">
            Rotate through the 3D carousel or use ← / → keys. Click the center card to inspect full details.
          </p>
        </div>

        {/* 3D Coverflow Carousel Stage */}
        <div className="lucid-stage p-[20px] md:p-[32px] overflow-hidden relative">
          <div className="absolute inset-0 dream-grid opacity-20 pointer-events-none" aria-hidden="true" />

          <div className="relative z-10 w-full flex items-center justify-center min-h-[260px] sm:min-h-[340px] md:min-h-[380px]">
            <Smooth3DSlideshow
              slides={slides}
              cardWidth={cardSize.width}
              cardHeight={cardSize.height}
              radius={6}
              tilt={8}
              sideTilt={8}
              gap={6}
              opacity={55}
              continuous={true}
              speed={0.26}
              paused={isPaused}
              activeIndex={activeIndex}
              onActiveChange={setActiveIndex}
              onCardClick={handleCardClick}
              titleFont={{
                fontFamily: "var(--font-family-primary)",
                fontSize: 30,
                fontWeight: 800,
                textTransform: "uppercase",
                letterSpacing: "0.02em",
              }}
            />
          </div>

          {/* Carousel Controls & Numbered Dots */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-[14px] mt-[20px] pt-[20px] border-t border-[#F4F2FF]/20">
            <div className="flex items-center gap-[10px]">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-[#000000]/45 border border-[#F4F2FF8C] text-[#F4F2FF] hover:bg-[#F4F2FF] hover:text-[#000000] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next project"
                className="w-10 h-10 rounded-full flex items-center justify-center bg-[#000000]/45 border border-[#F4F2FF8C] text-[#F4F2FF] hover:bg-[#F4F2FF] hover:text-[#000000] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-pressed={isPaused}
                aria-label={isPaused ? "Resume continuous carousel" : "Pause continuous carousel"}
                className="px-[14px] h-10 rounded-full flex items-center gap-[6px] bg-[#000000]/45 border border-[#F4F2FF8C] font-display text-[14px] font-bold uppercase tracking-wider text-[#F4F2FF] hover:bg-[#F4F2FF] hover:text-[#000000] transition-colors cursor-pointer"
              >
                {isPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Resume</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-[8px]" role="tablist" aria-label="Select project slide">
              {projects.map((p, idx) => {
                const isSelected = idx === activeIndex
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`${p.number} ${p.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`px-[12px] py-[4px] rounded-full font-display text-[15px] font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#F4F2FF] text-[#000000] border-[#F4F2FF]"
                        : "bg-[#000000]/40 text-[#F4F2FF]/80 border-[#F4F2FF]/35 hover:border-[#F4F2FF]"
                    }`}
                  >
                    {p.number}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Active Project Detail Readout */}
          <div
            aria-live="polite"
            className="relative z-10 mt-[20px] p-[20px] md:p-[28px] rounded-[22px] bg-[#000000]/55 border border-[#F4F2FF]/30 backdrop-blur-md flex flex-col lg:flex-row lg:items-center justify-between gap-[20px]"
          >
            <div className="space-y-[10px] max-w-2xl">
              <div className="flex flex-wrap items-center gap-[10px]">
                <span className="font-display text-[15px] font-bold uppercase tracking-widest text-[#F4F2FF]/70">
                  {activeProject.number} · {activeProject.category}
                </span>
                {activeProject.status && (
                  <span className="px-[10px] py-[2px] rounded-full bg-[#545388] border border-[#F4F2FF8C] font-display text-[13px] font-bold uppercase tracking-wider text-[#F4F2FF]">
                    {activeProject.status}
                  </span>
                )}
              </div>

              <h3 className="font-display text-3xl md:text-4xl font-extrabold uppercase tracking-wide text-[#F4F2FF]">
                {activeProject.title}
              </h3>

              <p className="text-[15px] md:text-[16px] leading-relaxed text-[#F4F2FF]/85">
                {activeProject.description}
              </p>

              <div className="flex flex-wrap gap-[8px] pt-[4px]">
                {activeProject.tech.map((t) => (
                  <span
                    key={t}
                    className="px-[12px] py-[4px] rounded-full bg-[#FFFFFF14] border border-[#F4F2FF]/30 font-display text-[13px] font-semibold uppercase tracking-wider text-[#F4F2FF]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-[12px] shrink-0">
              {activeProject.url && (
                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lucid-btn-primary"
                >
                  <span>{activeProject.urlLabel || `Open ${activeProject.title}`}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <Link href={`/project/${activeProject.id}`} className="lucid-btn-secondary">
                <span>View Details</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
