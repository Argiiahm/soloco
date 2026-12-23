import type {
  BackendPracticeSpec,
  PracticeSession,
  PracticeStep,
} from "./practice"

/* Pembangun ringkas data praktik agar tiap sesi tetap spesifik
   tanpa boilerplate. Urutan argumen konsisten di semua jenis:
   judul, instruksi, payload workspace, petunjuk, bahas, hasil. */

type Hints = [string, string]

export const sesi = (
  judul: string,
  konteks: string,
  tujuan: string,
  langkah: [PracticeStep, PracticeStep, PracticeStep],
  pembahasan: string,
  pelajaran: string[]
): PracticeSession => ({
  judul,
  konteks,
  tujuan,
  langkah,
  pembahasan,
  pelajaran,
})

export const term = (
  judul: string,
  instruksi: string,
  bukti: string,
  terima: string[],
  petunjuk: Hints,
  bahas: string,
  hasil: string,
  salah?: [string, string][]
): PracticeStep => ({
  kind: "terminal",
  judul,
  instruksi,
  bukti,
  terima,
  petunjuk,
  bahas,
  hasil,
  salah,
})

export const pilih = (
  judul: string,
  instruksi: string,
  opsi: [string, boolean, string][],
  petunjuk: Hints,
  bahas: string,
  hasil: string
): PracticeStep => ({
  kind: "pilih",
  judul,
  instruksi,
  opsi: opsi.map(([teks, benar, akibat]) => ({ teks, benar, akibat })),
  petunjuk,
  bahas,
  hasil,
})

export const tandai = (
  judul: string,
  instruksi: string,
  kolom: string[],
  baris: string[][],
  benar: number[],
  petunjuk: Hints,
  bahas: string,
  hasil: string
): PracticeStep => ({
  kind: "tandai",
  judul,
  instruksi,
  kolom,
  baris,
  benar,
  petunjuk,
  bahas,
  hasil,
})

export const urut = (
  judul: string,
  instruksi: string,
  langkah: string[],
  petunjuk: Hints,
  bahas: string,
  hasil: string
): PracticeStep => ({
  kind: "urut",
  judul,
  instruksi,
  langkah,
  petunjuk,
  bahas,
  hasil,
})

export const isi = (
  judul: string,
  instruksi: string,
  fields: {
    label: string
    terima: string[]
    opsi?: string[]
    placeholder?: string
  }[],
  template: string,
  petunjuk: Hints,
  bahas: string,
  hasil: string
): PracticeStep => ({
  kind: "isi",
  judul,
  instruksi,
  fields,
  template,
  petunjuk,
  bahas,
  hasil,
})

export const kode = (
  judul: string,
  instruksi: string,
  lang: string,
  starter: string,
  checks: [string, string, string?][],
  solusi: string,
  petunjuk: Hints,
  bahas: string,
  hasil: string
): PracticeStep => ({
  kind: "kode",
  judul,
  instruksi,
  lang,
  starter,
  checks: checks.map(([label, pattern, flags]) => ({ label, pattern, flags })),
  solusi,
  petunjuk,
  bahas,
  hasil,
})

export const beSesi = (
  judul: string,
  konteks: string,
  tujuan: string,
  langkah: [PracticeStep, PracticeStep],
  pembahasan: string
): BackendPracticeSpec => ({ judul, konteks, tujuan, langkah, pembahasan })
