"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { Menu, X } from "lucide-react"

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#projects" },
  { label: "Honors", href: "#achievements" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [soundOn, setSoundOn] = useState(false)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const masterGainRef = useRef<GainNode | null>(null)
  const oscillatorsRef = useRef<OscillatorNode[]>([])

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 32)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  useEffect(() => {
    return () => {
      oscillatorsRef.current.forEach((osc) => {
        try {
          osc.stop()
        } catch {
          // ignore
        }
      })
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {})
      }
    }
  }, [])

  const toggleSound = useCallback(async () => {
    if (!soundOn) {
      try {
        const AudioContextCtor =
          window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
        if (!audioCtxRef.current) {
          const ctx = new AudioContextCtor()
          const master = ctx.createGain()
          const filter = ctx.createBiquadFilter()
          filter.type = "lowpass"
          filter.frequency.value = 540
          master.gain.value = 0.001

          filter.connect(master)
          master.connect(ctx.destination)

          // Dreamy Am9 twilight pad frequencies
          const freqs = [110, 164.81, 220, 261.63, 329.63]
          const oscs = freqs.map((freq, idx) => {
            const osc = ctx.createOscillator()
            const oscGain = ctx.createGain()
            osc.type = idx % 2 === 0 ? "sine" : "triangle"
            osc.frequency.value = freq
            osc.detune.value = (idx - 2) * 4
            oscGain.gain.value = 0.06 / freqs.length
            osc.connect(oscGain)
            oscGain.connect(filter)
            osc.start()
            return osc
          })

          audioCtxRef.current = ctx
          masterGainRef.current = master
          oscillatorsRef.current = oscs
        }

        if (audioCtxRef.current.state === "suspended") {
          await audioCtxRef.current.resume()
        }
        if (masterGainRef.current && audioCtxRef.current) {
          masterGainRef.current.gain.cancelScheduledValues(audioCtxRef.current.currentTime)
          masterGainRef.current.gain.linearRampToValueAtTime(0.45, audioCtxRef.current.currentTime + 0.6)
        }
        setSoundOn(true)
      } catch {
        setSoundOn(false)
      }
    } else {
      if (masterGainRef.current && audioCtxRef.current) {
        masterGainRef.current.gain.cancelScheduledValues(audioCtxRef.current.currentTime)
        masterGainRef.current.gain.linearRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 0.35)
      }
      setSoundOn(false)
    }
  }, [soundOn])

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsOpen(false)
    }
  }

  return (
    <>
      <header className={`top ${isScrolled ? "is-scrolled" : ""}`}>
        <div className="brand">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick("#home")
            }}
            className="focus-visible:outline-2 focus-visible:outline-[#F4F2FF] rounded-sm"
          >
            <span className="who">Soumen Pore</span>
          </a>
          <span className="status hidden sm:flex" aria-label="Availability status: Open to collaborate">
            <span
              className="inline-block w-2 h-2 rounded-full bg-[#F4F2FF] shadow-[0_0_8px_#F4F2FF] animate-pulse-dot"
              aria-hidden="true"
            />
            <span>Open to Collab</span>
          </span>
        </div>

        <nav className="nav hidden md:flex" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault()
                handleNavClick(item.href)
              }}
              className="relative py-1 text-[#F4F2FF]/80 hover:text-[#F4F2FF] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#F4F2FF] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-[14px]">
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? "Mute ambient dream audio" : "Play ambient dream audio"}
            className="sound invite nudge group hover:opacity-85"
          >
            <span className="flex items-end gap-[3px] h-4 w-5 justify-center" aria-hidden="true">
              <span
                className={`w-[2px] rounded-full bg-[#F4F2FF] origin-bottom transition-all ${
                  soundOn ? "h-3.5 animate-eq-1" : "h-1.5 opacity-60"
                }`}
              />
              <span
                className={`w-[2px] rounded-full bg-[#F4F2FF] origin-bottom transition-all ${
                  soundOn ? "h-4 animate-eq-2" : "h-2.5 opacity-60"
                }`}
              />
              <span
                className={`w-[2px] rounded-full bg-[#F4F2FF] origin-bottom transition-all ${
                  soundOn ? "h-3 animate-eq-3" : "h-1.5 opacity-60"
                }`}
              />
              <span
                className={`w-[2px] rounded-full bg-[#F4F2FF] origin-bottom transition-all ${
                  soundOn ? "h-3.5 animate-eq-4" : "h-2 opacity-60"
                }`}
              />
            </span>
            <span className="sound-label">{soundOn ? "Sound On" : "Sound Off"}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full bg-[#FFFFFF14] border border-[#F4F2FF8C] text-[#F4F2FF]"
            aria-expanded={isOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {isOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-[#000000]/95 backdrop-blur-xl flex flex-col justify-center items-center gap-[28px] p-[32px] md:hidden"
        >
          <span className="status mb-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#F4F2FF] animate-pulse-dot" aria-hidden="true" />
            <span>Open to Collab</span>
          </span>
          <nav className="flex flex-col items-center gap-[16px]" aria-label="Mobile Menu">
            {navItems.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavClick(item.href)}
                className="font-display text-4xl font-extrabold uppercase tracking-wider text-[#F4F2FF]/85 hover:text-[#F4F2FF] py-1 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </>
  )
}
