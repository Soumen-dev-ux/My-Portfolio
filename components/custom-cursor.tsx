"use client"

import { useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"

export default function CustomCursor() {
  const pointerRef = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isPressed, setIsPressed] = useState(false)
  const [isTextField, setIsTextField] = useState(false)

  useEffect(() => {
    setMounted(true)
    const finePointer =
      window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(any-pointer: fine)").matches
    if (!finePointer) return

    setEnabled(true)
    document.documentElement.classList.add("custom-cursor-active")

    const updatePosition = (e: MouseEvent) => {
      if (pointerRef.current) {
        // Offset so the top-left pointer tip sits directly on (clientX, clientY)
        pointerRef.current.style.transform = `translate3d(${e.clientX - 7}px, ${e.clientY - 3}px, 0)`
      }
      setVisible(true)
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return

      const tag = target.tagName.toLowerCase()
      if (tag === "input" || tag === "textarea") {
        setIsTextField(true)
        setIsHovering(false)
        return
      }
      setIsTextField(false)

      if (
        tag === "a" ||
        tag === "button" ||
        target.closest("a") ||
        target.closest("button") ||
        target.getAttribute("role") === "tab" ||
        target.classList.contains("cursor-pointer") ||
        target.closest(".cursor-pointer")
      ) {
        setIsHovering(true)
      } else {
        setIsHovering(false)
      }
    }

    const handleMouseDown = () => setIsPressed(true)
    const handleMouseUp = () => setIsPressed(false)
    const handleMouseLeave = () => setVisible(false)
    const handleMouseEnter = () => setVisible(true)

    window.addEventListener("mousemove", updatePosition, { passive: true })
    window.addEventListener("mouseover", handleMouseOver, { passive: true })
    window.addEventListener("mousedown", handleMouseDown, { passive: true })
    window.addEventListener("mouseup", handleMouseUp, { passive: true })
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseenter", handleMouseEnter)

    return () => {
      document.documentElement.classList.remove("custom-cursor-active")
      window.removeEventListener("mousemove", updatePosition)
      window.removeEventListener("mouseover", handleMouseOver)
      window.removeEventListener("mousedown", handleMouseDown)
      window.removeEventListener("mouseup", handleMouseUp)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseenter", handleMouseEnter)
    }
  }, [])

  if (!mounted || !enabled) return null

  const scale = isPressed ? 0.88 : isHovering ? 1.15 : 1

  return createPortal(
    <div
      ref={pointerRef}
      aria-hidden="true"
      className="hidden md:block will-change-transform"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 2147483647,
        pointerEvents: "none",
        isolation: "isolate",
        opacity: visible && !isTextField ? 1 : 0,
        transition: "opacity 140ms ease",
      }}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "28% 12%",
          transition: "transform 150ms cubic-bezier(0.22, 1, 0.36, 1)",
          filter: "drop-shadow(0 3px 10px rgba(0, 0, 0, 0.65))",
        }}
      >
        <path
          d="M28 16 C28 9, 34 8, 39 12 L85 48 C91 53, 89 62, 81 62 L65 62 C56 62, 51 66, 45 74 L39 82 C34 89, 28 87, 28 79 Z"
          fill={isHovering ? "#545388" : "#000000"}
          stroke="#F4F2FF"
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>,
    document.body
  )
}
