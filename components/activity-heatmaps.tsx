"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight, RefreshCw } from "lucide-react"
import type { ActivityPayload, HeatmapDay } from "@/app/api/activity/route"

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "rgba(255, 255, 255, 0.06)",
  1: "rgba(84, 83, 136, 0.48)",
  2: "#545388",
  3: "#8E8CD4",
  4: "#F4F2FF",
}

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

function formatReadableDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number)
  if (!y || !m || !d) return dateStr
  const dt = new Date(Date.UTC(y, m - 1, d))
  return dt.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })
}

interface HeatmapGridProps {
  days: HeatmapDay[]
  unitLabel: string
  loading: boolean
  error?: string
  onRetry: () => void
  profileUrl: string
}

function HeatmapGrid({ days, unitLabel, loading, error, onRetry, profileUrl }: HeatmapGridProps) {
  const [hoveredDay, setHoveredDay] = useState<HeatmapDay | null>(null)

  const weeks = useMemo(() => {
    const cols: HeatmapDay[][] = []
    for (let i = 0; i < days.length; i += 7) {
      cols.push(days.slice(i, i + 7))
    }
    return cols
  }, [days])

  const monthLabels = useMemo(() => {
    const labels: Array<{ weekIndex: number; label: string }> = []
    let lastMonth = -1
    weeks.forEach((week, idx) => {
      const firstDay = week[0]
      if (!firstDay) return
      const month = Number(firstDay.date.slice(5, 7)) - 1
      if (month !== lastMonth && idx < weeks.length - 1) {
        labels.push({ weekIndex: idx, label: MONTH_NAMES[month] ?? "" })
        lastMonth = month
      }
    })
    return labels
  }, [weeks])

  if (loading) {
    return (
      <div className="space-y-[12px]" aria-busy="true" aria-label={`Loading ${unitLabel} heatmap`}>
        <div className="h-[118px] w-full rounded-[14px] bg-[#FFFFFF14] animate-pulse" />
        <div className="flex justify-between items-center">
          <div className="h-4 w-48 rounded-full bg-[#FFFFFF14] animate-pulse" />
          <div className="h-4 w-28 rounded-full bg-[#FFFFFF14] animate-pulse" />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-[20px] rounded-[16px] bg-[#000000]/55 border border-[#F4F2FF]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-[14px]">
        <p className="text-[15px] text-[#F4F2FF]/80">{error}</p>
        <div className="flex items-center gap-[10px]">
          <button type="button" onClick={onRetry} className="lucid-pill flex items-center gap-[6px] cursor-pointer">
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Retry</span>
          </button>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="lucid-pill flex items-center gap-[6px]"
          >
            <span>Open Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-[12px]">
      <div className="overflow-x-auto pb-[6px]">
        <div className="w-max mx-auto select-none">
          {/* Month labels */}
          <div className="relative h-[18px] ml-[34px] mb-[6px]">
            {monthLabels.map((m) => (
              <span
                key={`${m.label}-${m.weekIndex}`}
                className="absolute top-0 font-display text-[13px] font-bold uppercase tracking-wider text-[#F4F2FF]/60"
                style={{ left: `${m.weekIndex * 15}px` }}
              >
                {m.label}
              </span>
            ))}
          </div>

          <div className="flex items-start gap-[8px]">
            {/* Weekday labels */}
            <div
              aria-hidden="true"
              className="grid grid-rows-7 gap-[3px] w-[26px] shrink-0 font-display text-[12px] font-bold uppercase tracking-wider text-[#F4F2FF]/55"
            >
              <span className="h-[12px] leading-[12px]" />
              <span className="h-[12px] leading-[12px]">Mon</span>
              <span className="h-[12px] leading-[12px]" />
              <span className="h-[12px] leading-[12px]">Wed</span>
              <span className="h-[12px] leading-[12px]" />
              <span className="h-[12px] leading-[12px]">Fri</span>
              <span className="h-[12px] leading-[12px]" />
            </div>

            {/* 53-week heatmap matrix */}
            <div className="flex gap-[3px]" role="grid" aria-label={`${unitLabel} activity over the last year`}>
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="grid grid-rows-7 gap-[3px]" role="row">
                  {week.map((day) => {
                    const isFocused = hoveredDay?.date === day.date
                    return (
                      <button
                        key={day.date}
                        type="button"
                        role="gridcell"
                        aria-label={`${day.count} ${day.count === 1 ? unitLabel.replace(/s$/, "") : unitLabel} on ${formatReadableDate(day.date)}`}
                        onMouseEnter={() => setHoveredDay(day)}
                        onMouseLeave={() => setHoveredDay(null)}
                        onFocus={() => setHoveredDay(day)}
                        onBlur={() => setHoveredDay(null)}
                        className="w-[12px] h-[12px] rounded-[3px] transition-transform duration-150 hover:scale-125 focus-visible:scale-125 cursor-pointer"
                        style={{
                          backgroundColor: LEVEL_COLORS[day.level],
                          border: isFocused
                            ? "1px solid #F4F2FF"
                            : "1px solid rgba(244, 242, 255, 0.14)",
                          boxShadow:
                            day.level === 4 ? "0 0 8px rgba(244, 242, 255, 0.45)" : undefined,
                        }}
                      />
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Live readout & Legend */}
      <div className="flex flex-wrap items-center justify-between gap-[12px] pt-[6px] border-t border-[#F4F2FF]/15">
        <p aria-live="polite" className="font-display text-[15px] font-semibold uppercase tracking-wider text-[#F4F2FF]/80">
          {hoveredDay ? (
            <>
              <span className="text-[#F4F2FF] font-extrabold">{hoveredDay.count}</span>{" "}
              {hoveredDay.count === 1 ? unitLabel.replace(/s$/, "") : unitLabel} on{" "}
              <span className="text-[#F4F2FF]">{formatReadableDate(hoveredDay.date)}</span>
            </>
          ) : (
            <span>Hover or focus any cell to inspect daily activity</span>
          )}
        </p>

        <div className="flex items-center gap-[6px] font-display text-[13px] font-bold uppercase tracking-wider text-[#F4F2FF]/65">
          <span>Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <span
              key={lvl}
              aria-hidden="true"
              className="inline-block w-[12px] h-[12px] rounded-[3px] border border-[#F4F2FF]/20"
              style={{ backgroundColor: LEVEL_COLORS[lvl] }}
            />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  )
}

export default function ActivityHeatmaps() {
  const [data, setData] = useState<ActivityPayload | null>(null)
  const [loading, setLoading] = useState(true)
  const [fetchError, setFetchError] = useState<string | null>(null)

  const loadActivity = useCallback(async () => {
    setLoading(true)
    setFetchError(null)
    try {
      const res = await fetch("/api/activity")
      if (!res.ok) throw new Error("Failed to fetch activity")
      const json: ActivityPayload = await res.json()
      setData(json)
    } catch {
      setFetchError("Unable to load coding activity right now.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadActivity()
  }, [loadActivity])

  const gh = data?.github

  return (
    <section id="activity" aria-labelledby="activity-heading" className="py-24 px-[16px] md:px-[32px]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[16px] mb-[32px]">
          <div>
            <span className="lucid-pill inline-block mb-[12px]">05 · Daily Consistency</span>
            <h2
              id="activity-heading"
              className="font-display text-5xl md:text-6xl font-extrabold uppercase tracking-tight text-[#F4F2FF]"
            >
              Activity Heatmap
            </h2>
          </div>
          <p className="text-[16px] text-[#F4F2FF]/75 max-w-md">
            Live trailing 365-day engineering contribution cadence.
          </p>
        </div>

        <div className="space-y-[24px]">
          {/* GitHub Heatmap Card */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
            className="lucid-surface p-[24px] md:p-[32px]"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-[16px] mb-[20px]">
              <div className="flex items-center gap-[14px]">
                <div className="w-12 h-12 rounded-[14px] bg-[#545388] border border-[#F4F2FF8C] flex items-center justify-center shrink-0">
                  <img
                    src="https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/github.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-6 h-6 invert"
                  />
                </div>
                <div>
                  <h3 className="font-display text-3xl font-extrabold uppercase tracking-wide text-[#F4F2FF]">
                    GitHub Contributions
                  </h3>
                  <a
                    href={gh?.profileUrl ?? "https://github.com/Soumen-dev-ux"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-[4px] font-display text-[15px] font-bold uppercase tracking-wider text-[#F4F2FF]/75 hover:text-[#F4F2FF]"
                  >
                    <span>@{gh?.username ?? "Soumen-dev-ux"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-[8px]">
                <span className="lucid-pill">
                  {loading ? "…" : `${gh?.totalContributions ?? 0} Contributions (1Y)`}
                </span>
                {gh?.publicRepos !== null && gh?.publicRepos !== undefined && (
                  <span className="lucid-pill">{gh.publicRepos} Public Repos</span>
                )}
                {!loading && gh && !gh.error && (
                  <>
                    <span className="lucid-pill">{gh.currentStreak}d Current Streak</span>
                    <span className="lucid-pill">{gh.longestStreak}d Best Streak</span>
                  </>
                )}
              </div>
            </div>

            <HeatmapGrid
              days={gh?.days ?? []}
              unitLabel="contributions"
              loading={loading}
              error={fetchError ?? gh?.error}
              onRetry={loadActivity}
              profileUrl={gh?.profileUrl ?? "https://github.com/Soumen-dev-ux"}
            />
          </motion.article>

        </div>
      </div>
    </section>
  )
}
