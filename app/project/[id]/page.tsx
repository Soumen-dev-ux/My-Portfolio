"use client"

import { projects } from "@/components/projects"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import PageTransition from "@/components/page-transition"
import Navigation from "@/components/navigation"
import { useParams } from "next/navigation"

export default function ProjectPage() {
  const params = useParams()
  const idStr = params.id as string
  const project = projects.find((p) => p.id === parseInt(idStr, 10))

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center p-[16px]">
        <div className="text-center lucid-surface p-[32px] max-w-md w-full">
          <h1 className="font-display text-4xl font-extrabold uppercase mb-[12px] text-[#F4F2FF]">
            Project Not Found
          </h1>
          <p className="text-[#F4F2FF]/75 mb-[24px] text-[15px]">
            The project you are looking for doesn&apos;t exist or has been removed.
          </p>
          <Link href="/" className="lucid-btn-primary w-full">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <PageTransition>
      <Navigation />
      <main id="main-content" className="min-h-screen pt-[112px] pb-[48px] px-[16px] md:px-[32px]">
        <div className="max-w-5xl mx-auto">
          <Link href="/#projects" className="lucid-btn-secondary mb-[28px]">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <article className="lucid-stage p-[28px] md:p-[48px] relative overflow-hidden">
            <div className="absolute inset-0 dream-grid opacity-25 pointer-events-none" aria-hidden="true" />

            <div className="relative z-10 grid md:grid-cols-12 gap-[28px] items-start">
              <div className="md:col-span-5">
                <div
                  className="rounded-[22px] overflow-hidden border border-[#F4F2FF8C] bg-[#000000]/80 aspect-[4/3] p-[20px] flex flex-col justify-between"
                  style={{
                    backgroundImage: `radial-gradient(ellipse 75% 70% at 50% 55%, ${project.glowColor}, transparent 75%)`,
                  }}
                >
                  <div className="flex items-center justify-between font-display text-[15px] font-bold uppercase tracking-wider text-[#F4F2FF]/75">
                    <span>{project.number}</span>
                    <span>{project.category}</span>
                  </div>
                  <div className="my-auto flex items-center justify-center">
                    <div className="w-52 h-28 rounded-[100%] border border-[#F4F2FF]/25 flex items-center justify-center">
                      <span
                        className="font-display text-6xl font-extrabold tracking-tight"
                        style={{ color: project.monogramColor }}
                      >
                        {project.monogram}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="md:col-span-7">
                <div className="flex flex-wrap items-center gap-[10px] mb-[12px]">
                  <span className="lucid-pill">Project {project.number} · {project.category}</span>
                  {project.status && (
                    <span className="px-[12px] py-[4px] rounded-full bg-[#000000]/45 border border-[#F4F2FF8C] font-display text-[14px] font-bold uppercase tracking-wider text-[#F4F2FF]">
                      {project.status}
                    </span>
                  )}
                </div>

                <h1 className="font-display text-4xl md:text-6xl font-extrabold uppercase tracking-tight text-[#F4F2FF] mb-[16px]">
                  {project.title}
                </h1>

                <div className="flex flex-wrap gap-[8px] mb-[20px]">
                  {project.tech.map((tech: string) => (
                    <span
                      key={tech}
                      className="px-[12px] py-[4px] rounded-full bg-[#000000]/45 border border-[#F4F2FF8C] font-display text-[14px] font-semibold uppercase tracking-wider text-[#F4F2FF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <p className="text-[17px] text-[#F4F2FF]/90 leading-relaxed mb-[28px]">
                  {project.description}
                </p>

                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lucid-btn-primary mb-[28px]"
                  >
                    <span>{project.urlLabel || `Open ${project.title}`}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                <div className="space-y-[20px] pt-[20px] border-t border-[#F4F2FF]/20">
                  <div>
                    <h2 className="font-display text-2xl font-extrabold uppercase tracking-wide text-[#F4F2FF] mb-[6px]">
                      Stack &amp; Focus
                    </h2>
                    <p className="text-[15px] leading-relaxed text-[#F4F2FF]/80">
                      Built with {project.tech.join(", ")}, focusing on intuitive user workflows, clear visual hierarchy,
                      and reliable engineering within the {project.category.toLowerCase()} domain.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </main>
    </PageTransition>
  )
}
