import * as React from "react"

/* Studi kasus (Fase Studi Kasus 1).
   Satu studi kasus utama per course, dipakai kedua jalur:
   Backend 26 course (kunci slug) dan Keamanan Siber course 1-30
   (kunci nomor course); course 31-90 menyusul fase berikutnya.
   Status selesai tersimpan terpisah di soloco-cases-v1 dan tidak
   mengubah progress lesson, challenge, final, maupun sertifikat. */

export type CaseEvidence = {
  judul: string
  isi?: string
  tabel?: { kolom: string[]; baris: string[][] }
}

export type CaseStep =
  | {
      kind: "pilih"
      judul: string
      soal: string
      opsi: { teks: string; benar?: boolean; bahas: string }[]
    }
  | {
      kind: "urut"
      judul: string
      soal: string
      /** Langkah dalam urutan yang benar; UI mengacak tampilannya. */
      langkah: string[]
      bahas: string
    }
  | {
      kind: "kode"
      judul: string
      soal: string
      lang: string
      starter: string
      checks: { label: string; pattern: string; flags?: string }[]
      hint: string
      solusi: string
      bahas: string
    }

export type CaseStudy = {
  judul: string
  /** Organisasi fiktif konteks Indonesia. */
  org: string
  latar: string[]
  masalah: string
  bukti: CaseEvidence[]
  tahapan: CaseStep[]
  pembahasan: {
    akar: string
    langkah: string[]
    hasil: string
    pelajaran: string[]
  }
}

export const CASE_XP = 150

type CasesState = { done: Record<string, string> }

const KEY = "soloco-cases-v1"
const empty: CasesState = { done: {} }

function load(): CasesState {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved) {
      const p = JSON.parse(saved)
      if (p && p.done) return { done: p.done }
    }
  } catch {
    /* abaikan */
  }
  return empty
}

const Ctx = React.createContext<{
  cases: CasesState
  completeCase: (key: string) => void
}>({ cases: empty, completeCase: () => {} })

export function CasesProvider({ children }: { children: React.ReactNode }) {
  const [cases, setCases] = React.useState<CasesState>(load)
  const completeCase = React.useCallback((key: string) => {
    setCases((prev) => {
      if (prev.done[key]) return prev
      const next: CasesState = {
        done: { ...prev.done, [key]: new Date().toISOString().slice(0, 10) },
      }
      try {
        localStorage.setItem(KEY, JSON.stringify(next))
      } catch {
        /* abaikan */
      }
      return next
    })
  }, [])
  return <Ctx.Provider value={{ cases, completeCase }}>{children}</Ctx.Provider>
}

export function useCases() {
  return React.useContext(Ctx)
}

export function caseKeyBackend(slug: string) {
  return `be:${slug}`
}

export function caseKeyCyber(id: number) {
  return `cyber:${id}`
}

export function casesDoneCount(
  cases: CasesState,
  prefix: "be:" | "cyber:"
) {
  return Object.keys(cases.done).filter((k) => k.startsWith(prefix)).length
}
