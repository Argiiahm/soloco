import * as React from "react"
import type { BeCourse, BeLang } from "@/lib/backend-data"

/* State jalur Backend terpisah dari cybersec.
   Progress cybersec tetap di bks-progress-v1 dan tidak disentuh di sini. */

export type Track = "cybersec" | "backend"

export type BackendState = {
  lang: BeLang | null
  lessons: Record<string, number>
  finals: Record<string, number>
  certs: Record<string, string>
  code: Record<string, string>
  days: string[]
  last: string | null
}

const TRACK_KEY = "soloco-track-v1"
const BE_KEY = "soloco-backend-progress-v1"

const emptyBe: BackendState = {
  lang: null,
  lessons: {},
  finals: {},
  certs: {},
  code: {},
  days: [],
  last: null,
}

function loadTrack(): Track {
  try {
    return localStorage.getItem(TRACK_KEY) === "backend" ? "backend" : "cybersec"
  } catch {
    return "cybersec"
  }
}

function loadBe(): BackendState {
  try {
    const saved = localStorage.getItem(BE_KEY)
    if (saved) {
      const p = JSON.parse(saved)
      if (p && p.lessons) return { ...emptyBe, ...p }
    }
  } catch {
    /* abaikan */
  }
  return emptyBe
}

const Ctx = React.createContext<{
  track: Track
  setTrack: (t: Track) => void
  be: BackendState
  updateBe: (fn: (s: BackendState) => BackendState) => void
}>({ track: "cybersec", setTrack: () => {}, be: emptyBe, updateBe: () => {} })

export function BackendProvider({ children }: { children: React.ReactNode }) {
  const [track, setTrackState] = React.useState<Track>(loadTrack)
  const [be, setBe] = React.useState<BackendState>(loadBe)

  const setTrack = React.useCallback((t: Track) => {
    setTrackState(t)
    try {
      localStorage.setItem(TRACK_KEY, t)
    } catch {
      /* abaikan */
    }
  }, [])

  const updateBe = React.useCallback(
    (fn: (s: BackendState) => BackendState) => {
      setBe((prev) => {
        const next = fn(prev)
        try {
          localStorage.setItem(BE_KEY, JSON.stringify(next))
        } catch {
          /* abaikan */
        }
        return next
      })
    },
    []
  )

  return (
    <Ctx.Provider value={{ track, setTrack, be, updateBe }}>
      {children}
    </Ctx.Provider>
  )
}

export function useBackend() {
  return React.useContext(Ctx)
}

export function beToday() {
  return new Date().toISOString().slice(0, 10)
}

export function beTouchDay(s: BackendState): BackendState {
  const t = beToday()
  return s.days.includes(t) ? s : { ...s, days: [...s.days, t] }
}

export function beStreak(s: BackendState) {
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

export function beXP(s: BackendState) {
  return (
    Object.keys(s.lessons).length * 120 + Object.keys(s.finals).length * 280
  )
}

export function beDoneCount(s: BackendState, c: BeCourse) {
  let n = 0
  c.lessons.forEach((_, i) => {
    if (s.lessons[`${c.slug}:${i}`]) n++
  })
  if (s.finals[c.slug]) n++
  return n
}

export function beMissions(c: BeCourse) {
  return c.lessons.length + 1
}

export function bePct(s: BackendState, c: BeCourse) {
  return Math.round((beDoneCount(s, c) / beMissions(c)) * 100)
}

export function beStatus(s: BackendState, c: BeCourse) {
  const d = beDoneCount(s, c)
  return d === 0 ? "belum" : d >= beMissions(c) ? "selesai" : "berjalan"
}

export function beUnlocked(s: BackendState, c: BeCourse, idx: number) {
  return (
    idx === 0 ||
    !!s.lessons[`${c.slug}:${idx - 1}`] ||
    !!s.lessons[`${c.slug}:${idx}`]
  )
}

export function beFinalUnlocked(s: BackendState, c: BeCourse) {
  return (
    c.lessons.every((_, i) => s.lessons[`${c.slug}:${i}`]) ||
    !!s.finals[c.slug]
  )
}

export function beNext(
  s: BackendState,
  c: BeCourse
): { kind: "lesson" | "final"; idx: number; label: string } | null {
  for (let i = 0; i < c.lessons.length; i++)
    if (!s.lessons[`${c.slug}:${i}`])
      return { kind: "lesson", idx: i, label: c.lessons[i].title }
  if (!s.finals[c.slug])
    return { kind: "final", idx: 0, label: c.final.title }
  return null
}

export function beNextHref(c: BeCourse, m: { kind: string; idx: number }) {
  return m.kind === "lesson"
    ? `#/lesson/${c.slug}/${m.idx}`
    : `#/final/${c.slug}`
}
