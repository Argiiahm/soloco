import * as React from "react"
import {
  PlayIcon,
  FireIcon,
  Flag01Icon,
  Award01Icon,
  TrophyIcon,
  CompassIcon,
  Target01Icon,
  ZapIcon,
} from "@hugeicons/core-free-icons"
import { COURSES } from "@/lib/data"

export type Course = (typeof COURSES)[number]

export type ProgressState = {
  lessons: Record<string, number>
  quiz: Record<string, number>
  challenge: Record<string, number>
  final: Record<string, number>
  certs: Record<string, string>
  days: string[]
  last: number | null
}

const KEY = "bks-progress-v1"
const empty: ProgressState = {
  lessons: {},
  quiz: {},
  challenge: {},
  final: {},
  certs: {},
  days: [],
  last: null,
}

function load(): ProgressState {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved) {
      const p = JSON.parse(saved)
      if (p && p.lessons) return { ...empty, ...p }
    }
  } catch {
    /* abaikan */
  }
  return empty
}

const Ctx = React.createContext<{
  state: ProgressState
  update: (fn: (s: ProgressState) => ProgressState) => void
}>({ state: empty, update: () => {} })

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<ProgressState>(load)
  const update = React.useCallback(
    (fn: (s: ProgressState) => ProgressState) => {
      setState((prev) => {
        const next = fn(prev)
        try {
          localStorage.setItem(KEY, JSON.stringify(next))
        } catch {
          /* abaikan */
        }
        return next
      })
    },
    []
  )
  return <Ctx.Provider value={{ state, update }}>{children}</Ctx.Provider>
}

export function useProgress() {
  return React.useContext(Ctx)
}

export function today() {
  return new Date().toISOString().slice(0, 10)
}

export function touchDay(s: ProgressState): ProgressState {
  const t = today()
  return s.days.includes(t) ? s : { ...s, days: [...s.days, t] }
}

export function streakOf(s: ProgressState) {
  if (!s.days.length) return 0
  const set = new Set(s.days)
  let n = 0
  const d = new Date()
  if (!set.has(d.toISOString().slice(0, 10))) d.setDate(d.getDate() - 1)
  while (set.has(d.toISOString().slice(0, 10))) {
    n++
    d.setDate(d.getDate() - 1)
  }
  return n
}

export function missions(c: Course) {
  return c.topics.length + 2
}

export function doneCount(s: ProgressState, c: Course) {
  let n = 0
  c.topics.forEach((_, i) => {
    if (s.lessons[`${c.id}:${i}`]) n++
  })
  if (s.challenge[c.id]) n++
  if (s.final[c.id]) n++
  return n
}

export function coursePct(s: ProgressState, c: Course) {
  return Math.round((doneCount(s, c) / missions(c)) * 100)
}

export function courseStatus(s: ProgressState, c: Course) {
  const d = doneCount(s, c)
  return d === 0 ? "belum" : d >= missions(c) ? "selesai" : "berjalan"
}

export function totalXP(s: ProgressState) {
  let xp = 0
  Object.keys(s.lessons).forEach(() => (xp += 120))
  Object.keys(s.quiz).forEach((k) => (xp += s.quiz[k] * 25))
  Object.keys(s.challenge).forEach(() => (xp += 200))
  Object.keys(s.final).forEach((k) => (xp += 280 + s.final[k] * 10))
  return xp
}

export function rankOf(xp: number) {
  const ranks: [number, string][] = [
    [0, "Pemula"],
    [500, "Penjelajah"],
    [1500, "Praktisi Muda"],
    [4000, "Analis"],
    [9000, "Defender"],
    [18000, "Spesialis"],
    [32000, "Ahli"],
    [50000, "Master"],
  ]
  let r = ranks[0][1]
  ranks.forEach(([min, name]) => {
    if (xp >= min) r = name
  })
  return r
}

export const BADGES: [string, string, (s: ProgressState) => boolean, any][] = [
  ["Langkah Pertama", "Selesaikan 1 lesson", (s) => Object.keys(s.lessons).length >= 1, PlayIcon],
  ["Rajin Belajar", "Selesaikan 10 lesson", (s) => Object.keys(s.lessons).length >= 10, FireIcon],
  ["Penakluk Challenge", "Lulus 1 field challenge", (s) => Object.keys(s.challenge).length >= 1, Flag01Icon],
  ["Course Pertama", "Selesaikan 1 course penuh", (s) => Object.keys(s.certs).length >= 1, Award01Icon],
  ["Lima Course", "Selesaikan 5 course", (s) => Object.keys(s.certs).length >= 5, TrophyIcon],
  [
    "Penjelajah Domain",
    "Mulai course di 5 kategori berbeda",
    (s) => {
      const cats = new Set<string>()
      Object.keys(s.lessons).forEach((k) => {
        const c = COURSES[+k.split(":")[0] - 1]
        if (c) cats.add(c.cat)
      })
      return cats.size >= 5
    },
    CompassIcon,
  ],
  [
    "Quiz Master",
    "Kumpulkan 30 jawaban quiz benar",
    (s) => Object.values(s.quiz).reduce((a, b) => a + b, 0) >= 30,
    Target01Icon,
  ],
  ["XP 5000", "Kumpulkan 5.000 XP", (s) => totalXP(s) >= 5000, ZapIcon],
]

export function unlocked(
  s: ProgressState,
  c: Course,
  kind: "lesson" | "challenge" | "final",
  idx = 0
) {
  if (kind === "lesson")
    return idx === 0 || !!s.lessons[`${c.id}:${idx - 1}`] || !!s.lessons[`${c.id}:${idx}`]
  if (kind === "challenge")
    return (
      c.topics.every((_, i) => s.lessons[`${c.id}:${i}`]) || !!s.challenge[c.id]
    )
  return !!s.challenge[c.id] || !!s.final[c.id]
}

export type Mission = { kind: "lesson" | "challenge" | "final"; idx: number; label: string }

export function nextMission(s: ProgressState, c: Course): Mission | null {
  for (let i = 0; i < c.topics.length; i++)
    if (!s.lessons[`${c.id}:${i}`])
      return { kind: "lesson", idx: i, label: c.topics[i] }
  if (!s.challenge[c.id])
    return { kind: "challenge", idx: 0, label: `Field Challenge: ${c.challenge}` }
  if (!s.final[c.id]) return { kind: "final", idx: 0, label: "Final Assessment" }
  return null
}

export function missionHref(c: Course, m: Mission) {
  return m.kind === "lesson"
    ? `#/lesson/${c.id}/${m.idx}`
    : m.kind === "challenge"
      ? `#/challenge/${c.id}`
      : `#/final/${c.id}`
}

export function diffLabel(d: number) {
  return ["", "Pemula", "Dasar", "Menengah", "Lanjutan", "Ahli"][d] || "Dasar"
}
