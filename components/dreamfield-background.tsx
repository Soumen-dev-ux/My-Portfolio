"use client"

import { useEffect, useRef } from "react"

interface Star {
  x: number
  y: number
  r: number
  alpha: number
  vx: number
  vy: number
  twinkleSpeed: number
  phase: number
  tint: string
}

export default function DreamfieldBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)
    let animationId = 0
    const mouse = { x: width / 2, y: height / 2 }

    const starCount = Math.min(110, Math.floor((width * height) / 14000))
    const stars: Star[] = Array.from({ length: starCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.4,
      alpha: Math.random() * 0.65 + 0.2,
      vx: (Math.random() - 0.5) * 0.14,
      vy: (Math.random() - 0.5) * 0.14,
      twinkleSpeed: Math.random() * 0.02 + 0.008,
      phase: Math.random() * Math.PI * 2,
      tint: i % 3 === 0 ? "132, 130, 210" : "244, 242, 255",
    }))

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    window.addEventListener("resize", handleResize)
    window.addEventListener("mousemove", handleMouseMove, { passive: true })

    let tick = 0
    const render = () => {
      tick += 1
      ctx.clearRect(0, 0, width, height)

      // Subtle twilight glow following cursor gently
      const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 380)
      grad.addColorStop(0, "rgba(84, 83, 136, 0.14)")
      grad.addColorStop(0.5, "rgba(42, 38, 80, 0.05)")
      grad.addColorStop(1, "rgba(0, 0, 0, 0)")
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i]
        if (!reducedMotion) {
          s.x += s.vx
          s.y += s.vy
          if (s.x < 0) s.x = width
          if (s.x > width) s.x = 0
          if (s.y < 0) s.y = height
          if (s.y > height) s.y = 0
        }

        const twinkle = reducedMotion
          ? s.alpha
          : s.alpha * (0.65 + 0.35 * Math.sin(tick * s.twinkleSpeed + s.phase))

        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${s.tint}, ${twinkle})`
        ctx.fill()
      }

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(render)
      }
    }

    render()

    return () => {
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("mousemove", handleMouseMove)
      if (animationId) window.cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <div className="fixed inset-0 -z-20 pointer-events-none bg-[#000000]">
      <div className="absolute inset-0 dream-grid opacity-30" />
      <canvas ref={canvasRef} className="w-full h-full block" aria-hidden="true" />
    </div>
  )
}
