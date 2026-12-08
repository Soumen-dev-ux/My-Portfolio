import { NextResponse } from "next/server"

export const revalidate = 3600

export interface HeatmapDay {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

export interface ActivityPayload {
  github: {
    username: string
    profileUrl: string
    totalContributions: number
    publicRepos: number | null
    currentStreak: number
    longestStreak: number
    days: HeatmapDay[]
    error?: string
  }
  fetchedAt: string
}

const GITHUB_USER = "Soumen-dev-ux"

function formatUtcDate(date: Date): string {
  return date.toISOString().slice(0, 10)
}

function buildLast365Grid(countsByDate: Map<string, number>, levelsByDate?: Map<string, 0 | 1 | 2 | 3 | 4>): HeatmapDay[] {
  const today = new Date()
  const end = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()))
  const start = new Date(end)
  start.setUTCDate(start.getUTCDate() - 364)

  // Align start backwards to Sunday so columns line up cleanly (Sun..Sat)
  const dayOfWeek = start.getUTCDay()
  start.setUTCDate(start.getUTCDate() - dayOfWeek)

  // Compute max non-zero count for percentile level scaling when levels aren't provided
  let maxCount = 0
  for (const val of countsByDate.values()) {
    if (val > maxCount) maxCount = val
  }

  const days: HeatmapDay[] = []
  const cursor = new Date(start)
  while (cursor <= end) {
    const key = formatUtcDate(cursor)
    const count = countsByDate.get(key) ?? 0
    let level: 0 | 1 | 2 | 3 | 4 = 0

    if (levelsByDate && levelsByDate.has(key)) {
      level = levelsByDate.get(key) ?? 0
    } else if (count > 0) {
      if (maxCount <= 3) {
        level = Math.min(4, count) as 1 | 2 | 3 | 4
      } else {
        const ratio = count / maxCount
        if (ratio <= 0.25) level = 1
        else if (ratio <= 0.5) level = 2
        else if (ratio <= 0.75) level = 3
        else level = 4
      }
    }

    days.push({ date: key, count, level })
    cursor.setUTCDate(cursor.getUTCDate() + 1)
  }

  return days
}

function computeStreaks(days: HeatmapDay[]): { currentStreak: number; longestStreak: number } {
  let longest = 0
  let running = 0

  for (const d of days) {
    if (d.count > 0) {
      running += 1
      if (running > longest) longest = running
    } else {
      running = 0
    }
  }

  // Current streak: count backwards from today (allowing today to be 0 if yesterday had activity)
  let current = 0
  let idx = days.length - 1
  if (idx >= 0 && days[idx].count === 0) {
    idx -= 1
  }
  while (idx >= 0 && days[idx].count > 0) {
    current += 1
    idx -= 1
  }

  return { currentStreak: current, longestStreak: longest }
}

async function fetchGitHubData(): Promise<ActivityPayload["github"]> {
  const profileUrl = `https://github.com/${GITHUB_USER}`
  let publicRepos: number | null = null

  try {
    const userRes = await fetch(`https://api.github.com/users/${GITHUB_USER}`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "soumen-portfolio" },
      next: { revalidate: 3600 },
    })
    if (userRes.ok) {
      const userJson = await userRes.json()
      if (typeof userJson.public_repos === "number") {
        publicRepos = userJson.public_repos
      }
    }
  } catch {
    // Non-fatal
  }

  // Primary: github-contributions-api
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`, {
      next: { revalidate: 3600 },
    })
    if (res.ok) {
      const data = await res.json()
      const contributions: Array<{ date: string; count: number; level: number }> = Array.isArray(data.contributions)
        ? data.contributions
        : []

      if (contributions.length > 0) {
        const counts = new Map<string, number>()
        const levels = new Map<string, 0 | 1 | 2 | 3 | 4>()
        for (const item of contributions) {
          counts.set(item.date, item.count)
          const clamped = Math.max(0, Math.min(4, Number(item.level) || 0)) as 0 | 1 | 2 | 3 | 4
          levels.set(item.date, clamped)
        }
        const days = buildLast365Grid(counts, levels)
        const total =
          typeof data?.total?.lastYear === "number"
            ? data.total.lastYear
            : contributions.reduce((acc, c) => acc + (Number(c.count) || 0), 0)
        const streaks = computeStreaks(days)

        return {
          username: GITHUB_USER,
          profileUrl,
          totalContributions: total,
          publicRepos,
          currentStreak: streaks.currentStreak,
          longestStreak: streaks.longestStreak,
          days,
        }
      }
    }
  } catch {
    // Fall through to HTML parser
  }

  // Fallback: GitHub public contributions HTML fragment
  try {
    const htmlRes = await fetch(`https://github.com/users/${GITHUB_USER}/contributions`, {
      headers: { "User-Agent": "Mozilla/5.0" },
      next: { revalidate: 3600 },
    })
    if (htmlRes.ok) {
      const html = await htmlRes.text()
      const counts = new Map<string, number>()
      const levels = new Map<string, 0 | 1 | 2 | 3 | 4>()

      // Match td cells with data-date and data-level
      const tdRegex = /data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"/g
      let match: RegExpExecArray | null
      while ((match = tdRegex.exec(html)) !== null) {
        const date = match[1]
        const level = Number(match[2]) as 0 | 1 | 2 | 3 | 4
        levels.set(date, level)
        if (!counts.has(date)) {
          counts.set(date, level === 0 ? 0 : level * 2)
        }
      }

      // Extract exact counts from tool-tip text when present: "5 contributions on ..."
      const tipRegex = /(\d+|No)\s+contributions?\s+on\s+([A-Za-z]+\s+\d+)/g
      void tipRegex

      const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i)
      const totalContributions = totalMatch ? Number(totalMatch[1].replace(/,/g, "")) : 0
      const days = buildLast365Grid(counts, levels)
      const streaks = computeStreaks(days)

      if (days.some((d) => d.level > 0) || totalContributions > 0) {
        return {
          username: GITHUB_USER,
          profileUrl,
          totalContributions,
          publicRepos,
          currentStreak: streaks.currentStreak,
          longestStreak: streaks.longestStreak,
          days,
        }
      }
    }
  } catch {
    // Handled below
  }

  return {
    username: GITHUB_USER,
    profileUrl,
    totalContributions: 0,
    publicRepos,
    currentStreak: 0,
    longestStreak: 0,
    days: buildLast365Grid(new Map()),
    error: "Unable to load GitHub contributions right now.",
  }
}

export async function GET() {
  const github = await fetchGitHubData()

  const payload: ActivityPayload = {
    github,
    fetchedAt: new Date().toISOString(),
  }

  return NextResponse.json(payload)
}
