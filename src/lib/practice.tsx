import * as React from "react"

/* Praktik learning-by-doing (Fase Praktik 1).
   Satu sesi praktik per lesson: konteks kerja Indonesia, tujuan yang
   bisa diamati, workspace simulasi, 3 langkah bertahap (terbimbing,
   mandiri, tantangan kecil), umpan balik seketika, petunjuk bertingkat,
   bintang 1-3 dan XP praktik.
   Status tersimpan terpisah di soloco-practice-v1 dan tidak mengubah
   progress lesson (bks-progress-v1), Backend, maupun studi kasus
   (soloco-cases-v1). Kunci: cyber:{courseId}:{lessonIdx} untuk
   Keamanan Siber dan be:{slug}:{lessonIdx} untuk Backend nanti.
   Jenis langkah sengaja menampung kebutuhan Backend: kode (editor),
   terminal, isi (request builder / parameter database), tandai
   (baris log/tabel), urut (alur proses), pilih (keputusan operasional
   dengan konsekuensi). */

export type PracticeStepBase = {
  judul: string
  instruksi: string
  /** Petunjuk bertingkat: [ringan, lebih spesifik]. */
  petunjuk: [string, string]
  /** Kenapa jawaban benar itu benar. */
  bahas: string
  /** Keadaan workspace setelah langkah berhasil (hasil terlihat). */
  hasil: string
}

export type PracticeStep = PracticeStepBase &
  (
    | {
        kind: "terminal"
        /** Bukti/keadaan awal yang tampil di terminal simulasi. */
        bukti: string
        /** Pola regex perintah yang diterima (case-insensitive). */
        terima: string[]
        /** Umpan balik spesifik untuk kesalahan yang umum: [pola, pesan]. */
        salah?: [string, string][]
      }
    | {
        kind: "pilih"
        opsi: { teks: string; benar?: boolean; akibat: string }[]
      }
    | {
        kind: "tandai"
        kolom: string[]
        baris: string[][]
        /** Indeks baris yang harus ditandai. */
        benar: number[]
      }
    | {
        kind: "urut"
        /** Langkah dalam urutan yang benar; UI mengacak tampilannya. */
        langkah: string[]
      }
    | {
        kind: "isi"
        fields: {
          label: string
          /** Nilai yang diterima (dibandingkan tanpa peduli huruf besar/kecil dan spasi tepi). */
          terima: string[]
          /** Bila ada, field tampil sebagai pilihan. */
          opsi?: string[]
          placeholder?: string
        }[]
        /** Pratinjau hasil simulasi, {0} {1} diganti nilai field. */
        template: string
      }
    | {
        kind: "kode"
        lang: string
        starter: string
        checks: { label: string; pattern: string; flags?: string }[]
        solusi: string
        /** Latihan run lama: kode dijalankan di worker, output dicek. */
        run?: boolean
        expected?: string
      }
  )

/* Spesifikasi praktik Backend: dua langkah workspace spesifik lesson.
   Langkah ketiga (tantangan) dibangun di practice-data.ts dari latihan
   ngoding lama lesson yang sama, jadi checker, solusi, dan progress
   kode lama menyatu ke alur praktik, bukan latihan kedua. */
export type BackendPracticeSpec = {
  judul: string
  konteks: string
  tujuan: string
  langkah: [PracticeStep, PracticeStep]
  pembahasan: string
}

export type PracticeSession = {
  judul: string
  /** Konteks kerja Indonesia yang singkat dan konkret. */
  konteks: string
  /** Tujuan yang bisa diamati setelah sesi selesai. */
  tujuan: string
  langkah: [PracticeStep, PracticeStep, PracticeStep]
  pembahasan: string
  pelajaran: string[]
}

export function practiceKeyCyber(courseId: number, idx: number) {
  return `cyber:${courseId}:${idx}`
}

export function practiceKeyBackend(slug: string, idx: number) {
  return `be:${slug}:${idx}`
}

/* Bintang dari total kesalahan + petunjuk yang dipakai. */
export function starsFor(mistakes: number, hints: number) {
  const penalti = mistakes + hints
  return penalti <= 1 ? 3 : penalti <= 4 ? 2 : 1
}

export function xpForStars(stars: number) {
  return [0, 30, 45, 60][stars] ?? 30
}

const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, " ")

export function checkTerminal(
  step: Extract<PracticeStep, { kind: "terminal" }>,
  input: string
): { ok: boolean; pesan?: string } {
  const cmd = input.trim()
  if (!cmd)
    return {
      ok: false,
      pesan: "Perintahnya masih kosong. Ketik perintahmu lalu jalankan.",
    }
  if (step.terima.some((p) => new RegExp(p, "i").test(cmd))) return { ok: true }
  const khusus = step.salah?.find(([p]) => new RegExp(p, "i").test(cmd))
  return {
    ok: false,
    pesan:
      khusus?.[1] ??
      "Perintah itu belum menjawab tugasnya. Periksa lagi bukti di atas dan tujuan langkah ini, lalu coba lagi.",
  }
}

export function checkIsi(
  step: Extract<PracticeStep, { kind: "isi" }>,
  values: string[]
): { ok: boolean; pesan?: string } {
  const kosong = values.findIndex((v) => !v.trim())
  if (kosong >= 0)
    return {
      ok: false,
      pesan: `Field "${step.fields[kosong].label}" masih kosong.`,
    }
  const cocok = (terima: string, nilai: string) => {
    const t = norm(terima)
    const v = norm(nilai)
    // Persis, atau nilai pilihan yang diawali frasa terima
    // (mis. terima "vlan 20" untuk pilihan "VLAN 20 tamu").
    return (
      v === t ||
      new RegExp(
        `^${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![a-z0-9])`
      ).test(v)
    )
  }
  const salah = step.fields.findIndex(
    (f, i) => !f.terima.some((t) => cocok(t, values[i]))
  )
  if (salah >= 0)
    return {
      ok: false,
      pesan: `Nilai "${step.fields[salah].label}" belum tepat. Lihat pratinjau hasilnya dan petunjuk bila perlu, lalu coba lagi.`,
    }
  return { ok: true }
}

export function checkKode(
  step: Extract<PracticeStep, { kind: "kode" }>,
  code: string
): { ok: boolean; hasil: boolean[] } {
  const hasil = step.checks.map((c) =>
    new RegExp(c.pattern, c.flags ?? "im").test(code)
  )
  return { ok: hasil.length > 0 && hasil.every(Boolean), hasil }
}

export function checkTandai(
  step: Extract<PracticeStep, { kind: "tandai" }>,
  dipilih: number[]
): { ok: boolean; pesan?: string } {
  const benar = new Set(step.benar)
  const pilih = new Set(dipilih)
  const kurang = step.benar.filter((i) => !pilih.has(i)).length
  const lebih = dipilih.filter((i) => !benar.has(i)).length
  if (kurang === 0 && lebih === 0) return { ok: true }
  if (dipilih.length === 0)
    return {
      ok: false,
      pesan: "Belum ada baris yang ditandai. Klik baris yang menjadi bukti.",
    }
  const bagian: string[] = []
  if (kurang > 0) bagian.push(`${kurang} bukti belum ditandai`)
  if (lebih > 0) bagian.push(`${lebih} baris yang ditandai bukan bukti`)
  return {
    ok: false,
    pesan: `Tandaanmu belum pas: ${bagian.join(" dan ")}. Periksa lagi tiap baris terhadap tugasnya.`,
  }
}

/* ---------- Penyimpanan progres praktik ---------- */

export type PracticeDone = { stars: number; xp: number; date: string }
export type PracticeDraft = { step: number; mistakes: number; hints: number }

type PracticeState = {
  done: Record<string, PracticeDone>
  draft: Record<string, PracticeDraft>
  last: { key: string; label: string; href: string } | null
}

const KEY = "soloco-practice-v1"
const empty: PracticeState = { done: {}, draft: {}, last: null }

function load(): PracticeState {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved) {
      const p = JSON.parse(saved)
      if (p && p.done) return { ...empty, ...p }
    }
  } catch {
    /* abaikan */
  }
  return empty
}

const Ctx = React.createContext<{
  practice: PracticeState
  recordDraft: (
    key: string,
    draft: PracticeDraft,
    label: string,
    href: string
  ) => void
  finishPractice: (key: string, stars: number) => void
  resetPractice: (key: string) => void
}>({
  practice: empty,
  recordDraft: () => {},
  finishPractice: () => {},
  resetPractice: () => {},
})

export function PracticeProvider({ children }: { children: React.ReactNode }) {
  const [practice, setPractice] = React.useState<PracticeState>(load)

  const save = React.useCallback((next: PracticeState) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      /* abaikan */
    }
    return next
  }, [])

  const recordDraft = React.useCallback(
    (key: string, draft: PracticeDraft, label: string, href: string) => {
      setPractice((prev) =>
        save({
          ...prev,
          draft: { ...prev.draft, [key]: draft },
          last: { key, label, href },
        })
      )
    },
    [save]
  )

  const finishPractice = React.useCallback(
    (key: string, stars: number) => {
      setPractice((prev) => {
        const lama = prev.done[key]
        const best = Math.max(stars, lama?.stars ?? 0)
        const draft = { ...prev.draft }
        delete draft[key]
        return save({
          done: {
            ...prev.done,
            [key]: {
              stars: best,
              xp: xpForStars(best),
              date: new Date().toISOString().slice(0, 10),
            },
          },
          draft,
          last: prev.last?.key === key ? null : prev.last,
        })
      })
    },
    [save]
  )

  const resetPractice = React.useCallback(
    (key: string) => {
      setPractice((prev) => {
        const draft = { ...prev.draft }
        delete draft[key]
        return save({
          ...prev,
          draft,
          last: prev.last?.key === key ? null : prev.last,
        })
      })
    },
    [save]
  )

  return (
    <Ctx.Provider
      value={{ practice, recordDraft, finishPractice, resetPractice }}
    >
      {children}
    </Ctx.Provider>
  )
}

export function usePractice() {
  return React.useContext(Ctx)
}

export function practiceXpTotal(p: PracticeState) {
  return Object.values(p.done).reduce((a, d) => a + d.xp, 0)
}

export function practiceCourseStats(
  p: PracticeState,
  courseId: number,
  total: number
) {
  let selesai = 0
  let bintang = 0
  for (let i = 0; i < total; i++) {
    const d = p.done[practiceKeyCyber(courseId, i)]
    if (d) {
      selesai++
      bintang += d.stars
    }
  }
  return { selesai, bintang, maksBintang: total * 3 }
}
