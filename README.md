# soloco

Platform belajar Bahasa Indonesia dengan dua jalur. Klik logo soloco
di navbar atau sidebar untuk membuka dropdown switch jalur:
Keamanan Siber atau Backend Developer. Dashboard, katalog, progress,
dan sertifikat terpisah per jalur, pilihan jalur terakhir disimpan.

## Jalur Keamanan Siber

90 course, 721 lesson, field challenge interaktif, final assessment,
dan sertifikat. Materi ditulis original dalam Bahasa Indonesia
berdasarkan sumber resmi (NIST, OWASP, CISA, MITRE ATT&CK, RFC,
FIRST CVSS, dan lainnya), dengan referensi di tiap course. Materi
pentest dan CTF bersifat edukasi defensif dan lab legal: izin
tertulis, scope, dan etika selalu ditekankan.

## Jalur Backend Developer

Belajar backend gaya docs resmi digabung W3Schools: penjelasan,
seksi Dokumentasi lengkap per lesson, lalu latihan ngoding langsung
di halaman. Pilih bahasa Go (framework lanjutan Gin) atau TypeScript
(framework lanjutan NestJS). Fondasi bersama untuk keduanya, roadmap
lengkap beginner sampai senior termasuk database, Docker, dan CI/CD.

Seluruh Backend kini terdokumentasi. Fase BE-DOK-1 mendokumentasikan
10 course fundamental (80 lesson), lalu fase BE-DOK-2
mendokumentasikan 12 course berikutnya (96 lesson) dan membangun
4 course terakhir langsung dengan standar yang sama (32 lesson).
Total 26 dari 26 course jadi dan 208 dari 208 lesson punya seksi
Dokumentasi sebelum latihan: definisi dan kapan dipakai, sintaks,
tabel parameter/opsi/properti, nilai balik atau hasil, contoh
lengkap plus output, error umum dan cara memperbaikinya, catatan
penting, dan tautan dokumentasi resmi spesifik topik (MDN, git-scm,
PostgreSQL, Redis, go.dev, pkg.go.dev, Gin, TypeScript, Node.js,
NestJS, Prisma, Jest, Docker, GitHub Actions, Prometheus, Grafana,
OpenTelemetry, RabbitMQ, Kafka). Materi parafrase original Bahasa
Indonesia.

Seluruh 26 course sudah jadi dan bisa dikerjakan, masing-masing
8 lesson plus ujian praktik dan sertifikat:

- Cara Kerja Web dan HTTP
- Git dan Terminal
- Database dan SQL dari Nol (PostgreSQL)
- Desain REST API
- Go dari Nol
- Go Lanjutan dan Concurrency
- HTTP API dengan Gin
- Database dengan Go (PostgreSQL, database/sql, pgx)
- Auth dan Keamanan API Go (bcrypt, JWT, refresh token)
- TypeScript dari Nol
- Node.js Dasar
- NestJS dari Nol
- NestJS Database dan Prisma (Prisma 7, PostgreSQL)
- Auth NestJS (Passport, JWT, role guard)
- Testing Go (table-driven, httptest Gin, mock, benchmark, coverage)
- Arsitektur Go (layered, DI manual, graceful shutdown, slog)
- Testing NestJS (Jest, mock provider, e2e supertest, guard, pipe)
- Arsitektur NestJS (module, custom provider, interceptor, middleware, event)
- Proyek Akhir Go (API katalog dan pesanan Gin dan PostgreSQL, JWT dan
  role, pagination, transaksi stok, testing, README portofolio)
- Proyek Akhir NestJS (API katalog dan pesanan NestJS dan Prisma, JWT
  dan role guard, pagination, transaksi, testing e2e, README portofolio)
- Database Lanjutan dan Redis (index dan EXPLAIN, N+1, transaksi dan
  locking, normalisasi, cache-aside, invalidasi, rate limiting, antrean)
- Docker dari Nol (image dan container, Dockerfile multi-stage Go dan
  NestJS, Compose app plus PostgreSQL dan Redis, volume, healthcheck)
- CI/CD GitHub Actions (trigger, matrix, cache, service container
  PostgreSQL, secret, build dan push image, deploy bergerbang)
- Deploy dan Observability (strategi deploy, migration
  expand-contract, log terstruktur, Prometheus, Grafana RED, tracing
  OpenTelemetry, alert dan runbook)
- Microservices dan Message Queue (batas service, RabbitMQ, ack dan
  DLQ, Kafka, outbox, saga, API gateway)
- System Design untuk Backend (estimasi kapasitas, load balancer,
  caching berlapis, scaling database, antrean, konsistensi, studi
  desain lengkap)
Latihan TypeScript dan JavaScript dijalankan sungguhan di browser
lewat Web Worker terisolasi dan outputnya dicek. Latihan Go, SQL,
HTTP, Git, dan JSON dicek otomatis dengan pola toleran spasi, plus
instruksi menjalankan di komputer sendiri. Editor punya nomor baris,
tombol Jalankan, Reset, Petunjuk, dan Lihat Solusi. Kode pengguna
tersimpan per lesson.

Progress belajar tersimpan lokal di browser: Keamanan Siber di
localStorage kunci `bks-progress-v1`, Backend terpisah di
`soloco-backend-progress-v1`, jalur terakhir di `soloco-track-v1`.
Tidak ada server dan tidak ada data yang dikirim ke mana pun.

## Studi kasus

Fase Studi Kasus 1, 2, dan 3 (tuntas) menambahkan studi kasus interaktif
bertahap di kedua jalur. Setiap course mendapat satu studi kasus utama yang
tampil di halaman course (tab Studi Kasus di Keamanan Siber, seksi
Studi Kasus di Backend): latar dan masalah konteks Indonesia
(organisasi fiktif realistis), bukti berupa log/data/kode/tabel,
tiga tahap keputusan interaktif yang terbuka berurutan (pilihan
keputusan dengan pembahasan benar dan salah, urutan langkah, dan
perbaikan kode yang dicek otomatis), lalu pembahasan lengkap:
akar masalah, langkah penyelesaian, hasil terukur, pelajaran, dan
referensi resmi course. Status selesai studi kasus tersimpan
terpisah di localStorage kunci `soloco-cases-v1` (150 XP per studi
kasus) tanpa mengubah progress lesson, challenge, final, maupun
sertifikat.

- Backend: 26 studi kasus, satu per course, misalnya pesanan ganda
  karena POST tidak idempotent, .env bocor ke repo publik, fan-out
  JOIN, deadlock channel Go, N+1 query, JWT bocor, stok minus race
  condition, cache basi dan stampede, container tidak mau start,
  pipeline CI gagal, antrean menumpuk dan pesan beracun, sampai
  system design flash sale UMKM.
- Keamanan Siber: seluruh 90 course punya studi kasus defensif.
  Course 1-30 misalnya audit fondasi, diagnosis DNS, SYN flood,
  exfiltrasi lewat DNS, MFA fatigue, SQL injection dan XSS di
  aplikasi sendiri, BOLA API, bucket publik, sampai VPN vendor.
  Course 31-60 (Fase Studi Kasus 2) misalnya alert EDR yang
  tenggelam kebisingan, SIEM tanpa log kritis, ransomware double
  extortion, akun layanan Domain Admin, evil twin Wi-Fi, DMARC,
  bucket S3 publik, dependency confusion, GraphQL bersarang,
  sampai OAuth implicit flow. Course 61-90 (Fase Studi Kasus 3,
  penutup) misalnya sertifikat kedaluwarsa dan root CA online,
  harvest now decrypt later, aturan deteksi tanpa pengujian,
  chatbot LLM membocorkan data, ekstensi browser berizin luas,
  tautan berbagi bisa ditebak, beaconing C2 di PCAP, MFA fatigue,
  sampai kepemimpinan insiden ransomware. Dengan ini tidak ada lagi
  label Segera untuk studi kasus di kedua jalur.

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
- Cover ilustrasi khas per kategori cybersec dan per course Backend
  (gopher Go, blok modul NestJS, container Docker, dan seterusnya),
  logo rubah soloco
- Switch jalur di logo: Keamanan Siber dan Backend Developer
- Studi kasus interaktif bertahap: 26 di Backend (semua course) dan
  90 di Keamanan Siber (semua course), status tersimpan terpisah
  dari progress lesson
- Jalur Backend full latihan ngoding, pilih Go atau TypeScript,
  roadmap beginner sampai senior 26 course dan 208 lesson semuanya
  terdokumentasi lengkap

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
                     final, progress, sertifikat, backend (semua
                     halaman jalur Backend Developer)
  components/        Komponen aplikasi, mesin latihan ngoding
                     code-exercise.tsx, mesin studi kasus
                     case-study.tsx, ilustrasi cover Backend per
                     course backend-cover.tsx, dan ui/ (shadcn/ui)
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
    backend-data.ts  Roadmap dan materi jalur Backend (Fase BE-1)
    backend-be2.ts   Materi Backend Fase BE-2 (Go Lanjutan, Gin,
                     Node.js Dasar, NestJS dari Nol)
    backend-be3.ts   Materi Backend Fase BE-3 (Database Go, Auth Go,
                     NestJS Prisma, Auth NestJS)
    backend-be4.ts   Materi Backend Fase BE-4 (Testing Go, Arsitektur
                     Go, Testing NestJS, Arsitektur NestJS)
    backend-be5.ts   Materi Backend Fase BE-5 (Proyek Akhir Go,
                     Proyek Akhir NestJS, Database Lanjutan dan
                     Redis, Docker dari Nol)
    backend-be6.ts   Materi Backend Fase BE-DOK-2 (CI/CD GitHub
                     Actions, Deploy dan Observability,
                     Microservices dan Message Queue, System Design)
    backend-docs-*.ts Dokumentasi lengkap per lesson Fase BE-DOK-1
                     dan BE-DOK-2 (seluruh 26 course, 208 lesson)
    backend-store.tsx State jalur, bahasa, dan progress Backend
    cases.tsx        Tipe dan state studi kasus (soloco-cases-v1)
    cases-backend.ts 26 studi kasus Backend, satu per course
    cases-cyber.ts   30 studi kasus Keamanan Siber course 1-30
    cases-cyber-b.ts 30 studi kasus Keamanan Siber course 31-60
    cases-cyber-c.ts 30 studi kasus Keamanan Siber course 61-90
    code-runner.ts   Strip tipe TypeScript dan pemeriksa latihan
    store.tsx        State progress cybersec dan localStorage
  hooks/             Hook pendukung (mis. deteksi mobile)
public/assets/       Logo soloco
scripts/extract.py   Ekstraksi data Batch 1 dari versi vanilla
vanilla-index.html   Versi vanilla awal, sumber data Batch 1
```

Pendalaman materi cybersec berjalan per batch 10 course dan tuntas
di Batch 9: seluruh 721 lesson adalah deep lesson. Pola berkas
`batchN.ts` yang digabungkan di `src/lib/data.ts` tetap menjadi
cara menambah materi tanpa mengubah ID course dan format progress.

Jalur Backend dibangun per fase mengikuti ROADMAP di
`src/lib/backend-data.ts` dan kini tuntas: seluruh 26 course
`ready: true`, masing-masing BeCourse di BE_COURSES dengan seksi
Dokumentasi di tiap lesson-nya.

## Praktik learning by doing

Fase Praktik 1 selesai: mesin praktik bertahap dipakai kedua jalur
dengan sesi per lesson berisi konteks kerja Indonesia, tujuan yang
bisa diamati, workspace simulasi (terminal, tandai bukti log/tabel,
urut proses, isi field yang mengubah hasil, perbaiki kode atau
konfigurasi, keputusan operasional dengan konsekuensi), 3 langkah
dari terbimbing sampai tantangan kecil, umpan balik seketika,
petunjuk bertingkat, bintang 1-3 dan XP praktik. Keamanan Siber
course 1-90 sudah terisi penuh, total 721 sesi praktik (Fase 1:
course 1-10, Fase 2: course 11-20, Fase 3: course 21-30 session,
API, secure coding, JavaScript, cloud, container, DevSecOps,
network, firewall, dan VPN, Fase 4: course 31-40 security
monitoring, SIEM, log analysis, incident response, digital
forensics, malware analysis fundamentals, threat intelligence,
social engineering awareness, security architecture, dan zero
trust, Fase 5: course 41-50 security operations, penetration
testing fundamentals, vulnerability assessment, security testing,
mobile security, IoT security, privacy dan data protection, secure
software development, CTF fundamentals, dan cybersecurity career
lab, Fase 6: course 51-60 wireless security, email security,
ransomware defense, Active Directory security, Kubernetes security,
AWS security, Entra ID dan Azure security, software supply chain
security, GraphQL security, dan OAuth dan OIDC deep dive, Fase 7:
course 61-70 PKI dan certificate management, post-quantum
cryptography, detection engineering, threat hunting, memory
forensics, cloud incident response, ICS dan OT security, AI dan
LLM security, bug bounty, dan purple team operations, Fase 8:
course 71-80 secrets management, backup dan recovery, endpoint
hardening, macOS security, risk management dan GRC, GDPR dan
privacy compliance, ISO 27001 dan SOC 2, security awareness
programs, OSINT, dan DDoS defense; defensif lab legal, pentest
dan CTF hanya lab berizin dan target simulasi dengan fokus
metodologi, scope, bukti, dan remediasi, konfigurasi aman,
deteksi, hardening, pengelolaan token, bug bounty hanya scope
berizin, emulasi purple team terkendali, dan OSINT hanya sumber
publik dengan etika privasi, Fase 9 penutup Keamanan Siber:
course 81-90 protective DNS, browser security, threat modeling,
reverse engineering hanya sampel lab aman dan sah, vulnerability
management program, SOC analyst bootcamp, network traffic
analysis, secure authentication design, privacy engineering, dan
security leadership). Praktik Keamanan Siber lengkap course 1-90.
Fase Praktik Backend 1 selesai: Backend course 1-9 seluruh 72
lesson (Cara Kerja Web dan HTTP, Git dan Terminal, Database dan
SQL dari Nol, Desain REST API, Go dari Nol, Go Lanjutan dan
Concurrency, HTTP API dengan Gin, Database dengan Go, Auth dan
Keamanan API Go) di src/lib/practice-backend-a.ts sampai -c.ts.
Tiap sesi dua langkah workspace spesifik lesson (request builder,
terminal, tabel database, keputusan operasional, urutan proses)
dan langkah tantangan berupa latihan ngoding lama lesson yang sama
dengan checker, solusi, petunjuk, penjelasan, dan kode tersimpan
yang dipertahankan, jadi satu alur praktik sesudah
materi/dokumentasi, bukan latihan kedua.
Fase Praktik Backend 2 selesai: Backend course 10-18 seluruh 72
lesson (Testing Go, Arsitektur Go, Proyek Akhir Go, TypeScript
dari Nol, Node.js Dasar, NestJS dari Nol, NestJS Database dan
Prisma, Auth NestJS, Testing NestJS) di
src/lib/practice-backend-d.ts sampai -f.ts, pola yang sama dua
langkah workspace spesifik lesson plus tantangan latihan ngoding
lama lesson yang sama.
Fase Praktik Backend 3 (penutup) selesai: Backend course 19-26
seluruh 64 lesson (Arsitektur NestJS, Proyek Akhir NestJS,
Database Lanjutan dan Redis, Docker dari Nol, CI/CD GitHub
Actions, Deploy dan Observability, Microservices dan Message
Queue, System Design untuk Backend) di
src/lib/practice-backend-g.ts sampai -i.ts, pola yang sama.
Praktik learning by doing kini lengkap di kedua jalur:
Keamanan Siber 90 course 721 sesi, Backend 26 course 208 sesi,
total 116 course 929 sesi praktik, tanpa course yang tertinggal.
Status praktik
tersimpan terpisah di soloco-practice-v1, bisa dilanjutkan setelah
reload dan diulang untuk memperbaiki bintang, tanpa mengubah
progress lesson, Backend, maupun studi kasus.
