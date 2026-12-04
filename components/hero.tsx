"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import { ArrowUpRight, Download, Mail, Sparkles } from "lucide-react"
import LucidEyes from "@/components/lucid-eyes"

const roles = [
  "Full-Stack Developer",
  "Tech Enthusiast",
  "Freelancer",
  "Researcher",
]

export default function Hero() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)
  const [boxSize, setBoxSize] = useState({ w: 1496, h: 752 })

  useEffect(() => {
    const updateSize = () => {
      setBoxSize({
        w: Math.round(window.innerWidth * 0.94),
        h: Math.max(620, Math.round(window.innerHeight * 0.84)),
      })
    }
    updateSize()
    window.addEventListener("resize", updateSize)
    return () => window.removeEventListener("resize", updateSize)
  }, [])

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const currentRole = roles[currentRoleIndex]
    const typeSpeed = isDeleting ? 45 : 90
    const delaySpeed = isDeleting ? typeSpeed : displayText === currentRole ? 1900 : typeSpeed

    if (!isDeleting && displayText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), delaySpeed)
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false)
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length)
    } else {
      timer = setTimeout(() => {
        setDisplayText(currentRole.substring(0, displayText.length + (isDeleting ? -1 : 1)))
      }, typeSpeed)
    }

    return () => clearTimeout(timer)
  }, [displayText, isDeleting, currentRoleIndex])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-screen pt-[96px] md:pt-[108px] pb-[32px] px-[16px] md:px-[32px] flex flex-col justify-center"
    >
      <div className="max-w-[1496px] w-full mx-auto">
        {/* Main #545388 Dream Stage Card matching spec radius 22px */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="badge lucid-stage relative w-full min-h-[640px] md:min-h-[752px] rounded-[22px] p-[24px] md:p-[48px] flex flex-col justify-between overflow-hidden shadow-[0_30px_90px_rgba(84,83,136,0.35)]"
        >
          {/* Faint dream blueprint grid inside stage */}
          <div className="absolute inset-0 dream-grid opacity-35 pointer-events-none" aria-hidden="true" />

          {/* Top Canvas Metadata Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-[14px]">
            <div className="flex items-center gap-[12px]">
              <LucidEyes />
            </div>

            <div className="flex items-center gap-[10px] text-[15px] font-display font-semibold uppercase tracking-wider text-[#F4F2FF]/85">
              <span className="px-[12px] py-[6px] rounded-full bg-[#000000]/30 border border-[#F4F2FF]/30">
                Kolkata, India
              </span>
              <span className="hidden sm:inline-block px-[12px] py-[6px] rounded-full bg-[#000000]/30 border border-[#F4F2FF]/30 tabular-nums">
                {boxSize.w} × {boxSize.h}
              </span>
            </div>
          </div>

          {/* Centerpiece with Figma-style Selection Frame */}
          <div className="relative z-10 my-auto py-[32px] md:py-[48px] flex flex-col lg:flex-row items-center justify-between gap-[32px] lg:gap-[48px]">
            {/* Figma Selection Box around Identity */}
            <div className="relative flex-1 w-full border border-[#F4F2FF]/75 rounded-[12px] p-[24px] md:p-[40px] bg-[#000000]/20 backdrop-blur-sm">
              {/* Frame Tag */}
              <div
                aria-hidden="true"
                className="absolute -top-7 left-0 flex items-center gap-2 font-display text-[14px] font-bold uppercase tracking-wider text-[#F4F2FF]/90"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Frame 01 / Identity</span>
              </div>

              {/* 4 Corner Selection Handles */}
              <span aria-hidden="true" className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-[#F4F2FF] border border-[#000000]" />
              <span aria-hidden="true" className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-[#F4F2FF] border border-[#000000]" />
              <span aria-hidden="true" className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-[#F4F2FF] border border-[#000000]" />
              <span aria-hidden="true" className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-[#F4F2FF] border border-[#000000]" />

              <p className="font-display text-[18px] md:text-[22px] font-bold uppercase tracking-[0.14em] text-[#F4F2FF]/85 mb-[10px]">
                Building Digital Dreams Into Production
              </p>

              <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-[7.25rem] font-extrabold uppercase leading-[0.88] tracking-[-0.02em] text-[#F4F2FF]">
                Soumen Pore
              </h1>

              <div className="mt-[16px] min-h-[36px] flex items-center gap-[10px]">
                <span className="font-display text-2xl md:text-3xl font-bold uppercase tracking-wide text-[#F4F2FF]/80">
                  I am a
                </span>
                <span
                  aria-live="polite"
                  className="font-display text-2xl md:text-3xl font-extrabold uppercase tracking-wide text-[#F4F2FF] bg-[#000000]/45 border border-[#F4F2FF8C] px-[14px] py-[4px] rounded-full"
                >
                  {displayText || "\u00A0"}
                  <span className="inline-block w-[2px] h-[1em] bg-[#F4F2FF] ml-1 align-middle animate-pulse" aria-hidden="true" />
                </span>
              </div>

              <p className="mt-[16px] max-w-2xl text-[16px] md:text-[17px] leading-relaxed text-[#F4F2FF]/90">
                Aspiring full-stack engineer and AI researcher crafting modern, accessible, and interactive web
                experiences with the MERN stack, Next.js, and expressive motion design.
              </p>

              <div className="mt-[28px] flex flex-wrap items-center gap-[14px]">
                <a
                  href="https://tech-city-tsou.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lucid-btn-primary"
                >
                  <span>View My Work</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  className="lucid-btn-secondary"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Get In Touch</span>
                </button>

                <a
                  href="/public/Soumen_Pore_Resume.pdf"
                  download
                  className="lucid-btn-secondary"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>

            {/* Portrait Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative shrink-0"
            >
              <div className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-[22px] p-[8px] bg-[#FFFFFF14] border border-[#F4F2FF8C] backdrop-blur-md shadow-2xl group">
                <div className="relative w-full h-full rounded-[16px] overflow-hidden bg-[#000000]">
                  <Image
                    src="/profile.webp"
                    alt="Portrait of Soumen Pore"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority
                  />
                </div>
                <div className="mt-[10px] flex items-center justify-between px-[6px] font-display text-[14px] font-bold uppercase tracking-wider text-[#F4F2FF]">
                  <span>FIG. 01</span>
                  <span className="text-[#F4F2FF]/75">B.TECH ECE · &apos;28</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom Stage Ruler & Scroll Cue */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-[16px] pt-[16px] border-t border-[#F4F2FF]/25">
            <div className="flex flex-wrap items-center gap-[10px]">
              <span className="lucid-pill">25+ Projects</span>
              <span className="lucid-pill">10+ Hackathons</span>
              <span className="lucid-pill">20+ Google Badges</span>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection("about")}
              className="font-display text-[16px] font-bold uppercase tracking-widest text-[#F4F2FF]/90 hover:text-[#F4F2FF] flex items-center gap-[8px] cursor-pointer"
            >
              <span>Scroll to Explore</span>
              <span aria-hidden="true" className="inline-block animate-bounce">
                ↓
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
