# soloco

Belajar Keamanan Siber dalam Bahasa Indonesia: 90 course, 721 lesson,
field challenge interaktif, final assessment, dan sertifikat. Materi
ditulis original dalam Bahasa Indonesia berdasarkan sumber resmi
(NIST, OWASP, CISA, MITRE ATT&CK, RFC, FIRST CVSS, dan lainnya),
dengan referensi di tiap course. Materi pentest dan CTF bersifat
edukasi defensif dan lab legal: izin tertulis, scope, dan etika
selalu ditekankan.

Progress belajar (XP, streak, badge, sertifikat) tersimpan lokal di
browser lewat localStorage kunci `bks-progress-v1`. Tidak ada backend
dan tidak ada data yang dikirim ke server.

## Fitur

- 90 course terbuka semua dalam 13 kategori, 721 lesson
- Seluruh 721 dari 721 lesson sudah diperdalam per batch (course
  1-90, Batch 1-9 tuntas): contoh konkret Indonesia, tabel
  perbandingan, miskonsepsi, checklist, ringkasan, dan quiz
  skenario dengan pembahasan
- Quiz 3 soal per lesson, field challenge per course (Classify,
  Sequence, skenario log/kode), final assessment 6 soal unik,
  sertifikat penyelesaian
- Katalog dengan pencarian dan filter, command search Ctrl+K,
  sidebar desktop, bottom nav dan sheet mobile
- Cover ilustrasi khas per kategori, logo rubah soloco

## Teknologi

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- shadcn/ui asli (Radix primitives, CVA) dengan preset favorit
  `--preset b1Z5aAwts` (style Vega, base neutral, chart blue,
  font Inter, ikon HugeIcons, radius default, menu subtle)
- HugeIcons untuk ikon antarmuka

## Menjalankan

Butuh Node.js dan npm.

```bash
npm install
npm run dev
```

Lalu buka alamat yang ditampilkan Vite di terminal.

## Build

```bash
npm run build
```

Hasil build ada di `dist/`: satu file `app.js` (IIFE klasik),
satu file `app.css`, `index.html`, dan aset publik termasuk
`assets/logo.svg`. Logo rubah disimpan sebagai SVG berisi PNG
tertanam agar tetap satu berkas teks yang mudah dibawa.

Untuk melihat hasil build:

```bash
npm run preview
```

## Struktur

```text
src/
  App.tsx            Kerangka aplikasi, sidebar, navigasi
  pages/             Beranda, katalog, course, lesson, challenge,
                     final, progress, sertifikat
  components/        Komponen aplikasi dan ui/ (shadcn/ui)
  lib/
    data.ts          Data 90 course, mesin quiz/challenge/final,
                     materi Batch 1 (course 1-10)
    batch2.ts        Materi mendalam course 11-20
    batch3.ts        Materi mendalam course 21-30
    batch4.ts        Materi mendalam course 31-40
    batch5.ts        Materi mendalam course 41-50
    batch6.ts        Materi mendalam course 51-60
    batch7.ts        Materi mendalam course 61-70
    batch8.ts        Materi mendalam course 71-80
    batch9.ts        Materi mendalam course 81-90 (batch terakhir)
    store.tsx        State progress dan localStorage
  hooks/             Hook pendukung (mis. deteksi mobile)
public/assets/       Logo soloco
scripts/extract.py   Ekstraksi data Batch 1 dari versi vanilla
vanilla-index.html   Versi vanilla awal, sumber data Batch 1
```

Pendalaman materi berjalan per batch 10 course dan tuntas di
Batch 9: seluruh 721 lesson adalah deep lesson. Pola berkas
`batchN.ts` yang digabungkan di `src/lib/data.ts` tetap menjadi
cara menambah materi tanpa mengubah ID course dan format progress.
