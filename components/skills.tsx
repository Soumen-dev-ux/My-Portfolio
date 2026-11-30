"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Magnetic from "@/components/magnetic"

export const skillCategories = [
  {
    title: "Frontend",
    code: "01",
    subtitle: "Reactive interfaces, design systems & expressive motion",
    skills: [
      { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" },
      { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
      { name: "Tailwind CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" },
      { name: "HTML5", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" },
      { name: "CSS3", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" },
      { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
      { name: "Vue.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vuejs/vuejs-original.svg" },
    ],
  },
  {
    title: "Backend",
    code: "02",
    subtitle: "Scalable APIs, real-time data pipelines & cloud storage",
    skills: [
      { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" },
      { name: "Express", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" },
      { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg" },
      { name: "Firebase", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg" },
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
    ],
  },
  {
    title: "Tools & Platforms",
    code: "03",
    subtitle: "Version control, developer environments & AI workflows",
    skills: [
      { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" },
      { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" },
      { name: "VS Code", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" },
      {
        name: "Google Antigravity",
        logo: "https://brandlogos.net/wp-content/uploads/2025/12/google_antigravity-logo_brandlogos.net_qu4jc-768x708.png",
      },
    ],
  },
]

export default function Skills() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const activeCategory = skillCategories[currentIndex]

  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-24 px-[16px] md:px-[32px] relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px] mb-[32px]">
          <div>
            <span className="lucid-pill inline-block mb-[12px]">03 · Capabilities</span>
            <h2
              id="skills-heading"
              className="font-display text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[#F4F2FF]"
            >
              Skills &amp; Expertise
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex flex-wrap gap-[10px]"
          >
            {skillCategories.map((category, index) => {
              const isSelected = index === currentIndex
              return (
                <button
                  key={category.title}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`skills-panel-${index}`}
                  id={`skills-tab-${index}`}
                  onClick={() => setCurrentIndex(index)}
                  className={`px-[16px] py-[8px] rounded-full font-display text-[17px] font-bold uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-[#545388] text-[#F4F2FF] border-[#F4F2FF]"
                      : "bg-[#FFFFFF14] text-[#F4F2FF]/75 border-[#F4F2FF]/25 hover:border-[#F4F2FF8C] hover:text-[#F4F2FF]"
                  }`}
                >
                  {category.code} · {category.title}
                </button>
              )
            })}
          </div>
        </div>

        <div className="lucid-surface p-[28px] md:p-[40px] relative overflow-hidden">
          <div className="absolute inset-0 dream-grid opacity-20 pointer-events-none" aria-hidden="true" />

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              role="tabpanel"
              id={`skills-panel-${currentIndex}`}
              aria-labelledby={`skills-tab-${currentIndex}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="relative z-10"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[12px] mb-[28px] pb-[16px] border-b border-[#F4F2FF]/15">
                <div>
                  <h3 className="font-display text-3xl md:text-4xl font-extrabold uppercase tracking-wide text-[#F4F2FF]">
                    {activeCategory.title}
                  </h3>
                  <p className="text-[15px] text-[#F4F2FF]/70 mt-1">{activeCategory.subtitle}</p>
                </div>
                <span className="font-display text-5xl font-extrabold text-[#F4F2FF]/20 select-none">
                  #{activeCategory.code}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-[16px]">
                {activeCategory.skills.map((skill, idx) => (
                  <Magnetic key={skill.name} intensity={0.25}>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.04, duration: 0.25 }}
                      className="group flex flex-col items-center justify-center gap-[12px] p-[16px] rounded-[22px] bg-[#000000]/50 border border-[#F4F2FF]/20 hover:border-[#F4F2FF] hover:bg-[#545388]/40 transition-all duration-200 h-full"
                    >
                      <div className="w-14 h-14 rounded-full flex items-center justify-center bg-[#FFFFFF14] border border-[#F4F2FF]/25 p-[10px] group-hover:scale-110 transition-transform duration-200">
                        <img
                          src={skill.logo}
                          alt={skill.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="font-display text-[16px] font-bold uppercase tracking-wider text-center text-[#F4F2FF]">
                        {skill.name}
                      </span>
                    </motion.div>
                  </Magnetic>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
