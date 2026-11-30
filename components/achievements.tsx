"use client"

import { motion } from "framer-motion"
import Tilt from "@/components/tilt"

const achievements = [
  {
    title: "Freshers Talent",
    issuer: "ByteStorm",
    year: "2025",
    icon: "🏆",
    description: "Recognized as Best in Freshers during ByteStorm Hackathon and led team to win Freshers Talent.",
  },
  {
    title: "Participant at Hackazards",
    issuer: "NameSpace Community",
    year: "2025",
    icon: "⭐",
    description: "Led a 4-member team in an online National Hackathon.",
  },
  {
    title: "Winner at CodeSpark",
    issuer: "Government Engineering College, Siwan",
    year: "2025",
    icon: "🏆",
    description: "Won a Hackathon competing as a Solo Team.",
  },
  {
    title: "Organizer, Mentor & Host",
    issuer: "Gargi Memorial Institute of Technology",
    year: "2025",
    icon: "🎤",
    description: "Organized and mentored a two-day hackathon and hosted the final round.",
  },
  {
    title: "Intern at EngineNow",
    issuer: "EngineNow",
    year: "2026",
    icon: "🚀",
    description: "Successfully completed a 1-month Full Stack Development Program and Internship.",
  },
  {
    title: "Finalist at Build with Gemini",
    issuer: "IIT Kharagpur",
    year: "2026",
    icon: "🏆",
    description:
      "Cracked Round 1 and solved the Final Round challenge at Asia's largest techno-management fest at IIT KGP.",
  },
  {
    title: "Finalist at Source Code",
    issuer: "IIT Kharagpur",
    year: "2026",
    icon: "🧑🏻‍💻",
    description:
      "Cleared the midnight competitive coding competition and qualified for the Final Round at IIT KGP.",
  },
  {
    title: "Research Presenter at ATMAN AI",
    issuer: "Gargi Memorial Institute of Technology",
    year: "2026",
    icon: "🎤",
    description: "Presented first research paper at a National Conference on Artificial Intelligence.",
  },
  {
    title: "Research Presenter & Delegate at FOSET",
    issuer: "Forum of Scientists, Engineers and Technologists (FOSET)",
    year: "2026",
    icon: "🎤",
    description:
      "Presented research paper as delegate at Greater Kolkata College of Engineering and Management for the 16th academic meet of FOSET.",
  },
]

export default function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-heading" className="py-24 px-[16px] md:px-[32px]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-[32px]">
          <span className="lucid-pill inline-block mb-[12px]">05 · Recognition</span>
          <h2
            id="achievements-heading"
            className="font-display text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[#F4F2FF]"
          >
            Achievements &amp; Awards
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-[16px]">
          {achievements.map((achievement, index) => (
            <motion.div
              key={`${achievement.title}-${index}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.3) }}
            >
              <Tilt className="w-full h-full">
                <div className="lucid-surface p-[24px] h-full flex flex-col justify-between gap-[16px] group">
                  <div>
                    <div className="flex items-center justify-between gap-[12px] mb-[14px]">
                      <div
                        aria-hidden="true"
                        className="w-12 h-12 rounded-[14px] bg-[#545388]/50 border border-[#F4F2FF8C] flex items-center justify-center text-2xl group-hover:scale-105 transition-transform"
                      >
                        {achievement.icon}
                      </div>
                      <span className="px-[10px] py-[4px] rounded-full bg-[#FFFFFF14] border border-[#F4F2FF]/30 font-display text-[14px] font-bold uppercase tracking-wider text-[#F4F2FF]">
                        {achievement.year}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-extrabold uppercase tracking-wide text-[#F4F2FF] mb-[8px]">
                      {achievement.title}
                    </h3>
                    <p className="text-[15px] leading-relaxed text-[#F4F2FF]/80">
                      {achievement.description}
                    </p>
                  </div>

                  <div className="pt-[12px] border-t border-[#F4F2FF]/15 font-display text-[14px] font-semibold uppercase tracking-wider text-[#F4F2FF]/70">
                    {achievement.issuer}
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
