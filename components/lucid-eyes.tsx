"use client"

import { useEffect, useRef, useState } from "react"

export default function LucidEyes() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [blink, setBlink] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reducedMotion) return

    const handleMouseMove = (e: MouseEvent) => {
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const angle = Math.atan2(dy, dx)
      const dist = Math.min(5.5, Math.hypot(dx, dy) / 45)
      setOffset({
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
      })
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })

    const blinkInterval = window.setInterval(() => {
      setBlink(true)
      window.setTimeout(() => setBlink(false), 150)
    }, 4200)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.clearInterval(blinkInterval)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="inline-flex items-center gap-[6px] px-[10px] py-[6px] rounded-full bg-[#000000]/35 border border-[#F4F2FF8C] backdrop-blur-sm"
      title="Lucid observers"
    >
      {[0, 1].map((idx) => (
        <div
          key={idx}
          className="relative w-6 h-4 rounded-full bg-[#F4F2FF] flex items-center justify-center overflow-hidden shadow-inner transition-transform duration-100"
          style={{ transform: blink ? "scaleY(0.12)" : "scaleY(1)" }}
        >
          <div
            className="w-2.5 h-2.5 rounded-full bg-[#000000] relative transition-transform duration-75 ease-out"
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px)`,
            }}
          >
            <div className="w-1 h-1 rounded-full bg-[#F4F2FF] absolute top-[2px] left-[2px]" />
          </div>
        </div>
      ))}
    </div>
  )
}
