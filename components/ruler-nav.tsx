"use client"

import { useEffect, useState } from "react"

const sections = [
  { id: "home", code: "01", label: "Intro" },
  { id: "about", code: "02", label: "About" },
  { id: "skills", code: "03", label: "Skills" },
  { id: "projects", code: "04", label: "Work" },
  { id: "activity", code: "05", label: "Activity" },
  { id: "achievements", code: "06", label: "Honors" },
  { id: "education", code: "07", label: "Edu" },
  { id: "contact", code: "08", label: "Contact" },
]

export default function RulerNav() {
  const [activeId, setActiveId] = useState("home")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px" }
    )

    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <aside
      aria-label="Section ruler navigation"
      className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-[10px]"
    >
      <div className="flex flex-col items-end gap-[8px] py-3 px-2 rounded-[22px] bg-[#FFFFFF14]/70 border border-[#F4F2FF]/20 backdrop-blur-md">
        {sections.map((sec) => {
          const active = activeId === sec.id
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => scrollTo(sec.id)}
              aria-current={active ? "location" : undefined}
              className="group flex items-center gap-[8px] py-[2px] text-right cursor-pointer"
            >
              <span
                className={`font-display text-[13px] font-bold uppercase tracking-wider transition-all duration-200 ${
                  active
                    ? "text-[#F4F2FF] opacity-100 translate-x-0"
                    : "text-[#F4F2FF]/50 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 translate-x-1 group-hover:translate-x-0"
                }`}
              >
                {sec.code} · {sec.label}
              </span>
              <span
                aria-hidden="true"
                className={`block h-[2px] rounded-full transition-all duration-200 ${
                  active
                    ? "w-6 bg-[#F4F2FF] shadow-[0_0_8px_#F4F2FF]"
                    : "w-2.5 bg-[#F4F2FF]/35 group-hover:w-4 group-hover:bg-[#F4F2FF]/75"
                }`}
              />
            </button>
          )
        })}
      </div>
    </aside>
  )
}
