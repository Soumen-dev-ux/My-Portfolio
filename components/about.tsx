"use client"

import { motion } from "framer-motion"

const stats = [
  { value: "5+", label: "Client Projects Completed", tag: "PRODUCTION & LABS" },
  { value: "20+", label: "Hackathons", tag: "IIT KGP · NATIONAL" },
  { value: "20+", label: "Google Badges Collected", tag: "CLOUD & GEMINI" },
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-24 px-[16px] md:px-[32px]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-[32px]"
        >
          <span className="lucid-pill inline-block mb-[12px]">02 · About Me</span>
          <h2
            id="about-heading"
            className="font-display text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[#F4F2FF]"
          >
            Engineering Meets Surreal Craft
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-[28px] items-stretch">
          <motion.div
            className="lg:col-span-7 lucid-surface p-[28px] md:p-[32px] flex flex-col justify-between space-y-[16px]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
          >
            <div className="space-y-[16px] text-[16px] md:text-[17px] leading-relaxed text-[#F4F2FF]/90">
              <p>
                I am an aspiring full-stack developer with a strong interest in building modern, responsive, and
                user-focused web applications. I enjoy transforming ideas into functional digital solutions using clean
                and efficient code.
              </p>
              <p>
                My technical expertise includes HTML, CSS, JavaScript, and the MERN stack, along with experience in
                UI/UX design, animations, and client-side state management. I focus on performance, scalability, and
                accessibility while following modern development best practices.
              </p>
              <p>
                In addition to development, I bring a creative mindset and leadership skills that help me collaborate
                effectively and deliver impactful digital experiences. I am continuously learning and evolving to stay
                aligned with emerging technologies.
              </p>
            </div>

            <div className="pt-[16px] border-t border-[#F4F2FF]/15 flex flex-wrap gap-[8px]">
              {["MERN Stack", "Next.js", "UI/UX & Motion", "Accessibility", "AI Research"].map((pill) => (
                <span
                  key={pill}
                  className="chip px-[12px] py-[6px] rounded-full bg-[#545388]/45 border border-[#F4F2FF8C] text-[15px] font-semibold uppercase tracking-wider"
                >
                  {pill}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="lg:col-span-5 grid gap-[16px]">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="lucid-surface p-[28px] flex items-center justify-between gap-[16px] group"
              >
                <div>
                  <span className="font-display text-[14px] font-bold uppercase tracking-widest text-[#F4F2FF]/65 block mb-[4px]">
                    {stat.tag}
                  </span>
                  <div className="font-display text-2xl font-bold uppercase tracking-wide text-[#F4F2FF]">
                    {stat.label}
                  </div>
                </div>
                <div className="font-display text-5xl md:text-6xl font-extrabold text-[#F4F2FF] bg-[#545388] border border-[#F4F2FF8C] rounded-[22px] px-[20px] py-[10px] shrink-0 group-hover:scale-105 transition-transform duration-300">
                  {stat.value}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
