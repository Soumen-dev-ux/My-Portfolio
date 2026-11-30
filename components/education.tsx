"use client"

import { motion } from "framer-motion"

const education = [
  {
    degree: "Bachelor in Technology (ECE)",
    institution: "Gargi Memorial Institute of Technology",
    year: "2024 – 2028",
    description: "Enrolled in B.Tech in Electronics and Communication Engineering under MAKAUT University.",
    icon: "💻",
    badge: "CURRENT",
  },
  {
    degree: "Higher Secondary (WBCHSE)",
    institution: "Anantapur Siddheswari High School",
    year: "2022 – 2024",
    description: "Passed Higher Secondary boards under WBCHSE with 66%.",
    icon: "🎓",
    badge: "COMPLETED",
  },
]

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="py-24 px-[16px] md:px-[32px]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-[32px]">
          <span className="lucid-pill inline-block mb-[12px]">06 · Academic Path</span>
          <h2
            id="education-heading"
            className="font-display text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[#F4F2FF]"
          >
            Education
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-[28px]">
          {education.map((item, index) => (
            <motion.article
              key={item.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="lucid-surface p-[28px] md:p-[32px] flex flex-col justify-between gap-[20px]"
            >
              <div>
                <div className="flex items-center justify-between gap-[12px] mb-[16px]">
                  <span
                    aria-hidden="true"
                    className="w-12 h-12 rounded-[14px] bg-[#545388] border border-[#F4F2FF8C] flex items-center justify-center text-2xl"
                  >
                    {item.icon}
                  </span>
                  <span className="px-[12px] py-[4px] rounded-full bg-[#FFFFFF14] border border-[#F4F2FF8C] font-display text-[14px] font-bold uppercase tracking-wider text-[#F4F2FF]">
                    {item.badge} · {item.year}
                  </span>
                </div>

                <h3 className="font-display text-3xl font-extrabold uppercase tracking-wide text-[#F4F2FF] mb-[6px]">
                  {item.degree}
                </h3>
                <p className="font-display text-[18px] font-bold uppercase tracking-wider text-[#F4F2FF]/80 mb-[12px]">
                  {item.institution}
                </p>
                <p className="text-[15px] leading-relaxed text-[#F4F2FF]/80">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
