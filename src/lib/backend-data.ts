/* Data jalur Backend Developer (Fase BE-1 sampai BE-5, BE-DOK-1,
   BE-DOK-2). Gaya docs resmi digabung W3Schools: penjelasan, seksi
   Dokumentasi lengkap per lesson, lalu latihan ngoding. Seluruh
   26 course dan 208 lesson kini terdokumentasi: 10 course
   fundamental (80 lesson) di backend-docs-fondasi.ts,
   backend-docs-go.ts, dan backend-docs-ts.ts; 12 course berikutnya
   (96 lesson) di backend-docs-go2.ts, backend-docs-go3.ts,
   backend-docs-ts2.ts, backend-docs-ts3.ts, dan
   backend-docs-lanjut.ts; 4 course terakhir yang dibangun langsung
   terdokumentasi (32 lesson, materi di backend-be6.ts) di
   backend-docs-be6a.ts dan backend-docs-be6b.ts. Semua digabungkan
   ke lesson lewat BE_DOCS di bawah tanpa mengubah slug dan format
   progress. Materi BE-2 ada di backend-be2.ts, BE-3 di
   backend-be3.ts, BE-4 di backend-be4.ts, BE-5 di backend-be5.ts. */

import {
  GO_GIN_API,
  GO_LANJUTAN,
  NESTJS_DARI_NOL,
  NODE_DASAR,
} from "./backend-be2"
import {
  GO_AUTH,
  GO_DATABASE,
  NESTJS_AUTH,
  NESTJS_DATABASE,
} from "./backend-be3"
import {
  GO_ARSITEKTUR,
  GO_TESTING,
  NESTJS_ARSITEKTUR,
  NESTJS_TESTING,
} from "./backend-be4"
import {
  DATABASE_LANJUTAN_REDIS,
  DOCKER_DARI_NOL,
  GO_PROYEK_AKHIR,
  NESTJS_PROYEK_AKHIR,
} from "./backend-be5"
import {
  CICD_GITHUB_ACTIONS,
  DEPLOY_OBSERVABILITY,
  MICROSERVICES_QUEUE,
  SYSTEM_DESIGN,
} from "./backend-be6"
import { DOCS_FONDASI } from "./backend-docs-fondasi"
import { DOCS_GO } from "./backend-docs-go"
import { DOCS_TS } from "./backend-docs-ts"
import { DOCS_GO2 } from "./backend-docs-go2"
import { DOCS_GO3 } from "./backend-docs-go3"
import { DOCS_TS2 } from "./backend-docs-ts2"
import { DOCS_TS3 } from "./backend-docs-ts3"
import { DOCS_LANJUT } from "./backend-docs-lanjut"
import { DOCS_BE6A } from "./backend-docs-be6a"
import { DOCS_BE6B } from "./backend-docs-be6b"

export type BeGroup = "fondasi" | "go" | "ts" | "lanjut"
export type BeLang = "go" | "ts"

export type BeCheck = { label: string; pattern: string; flags?: string }

export type BeExercise = {
  kind: "run" | "check"
  lang: string
  prompt: string
  starter: string
  solution: string
  expected?: string
  checks?: BeCheck[]
  hint: string
  local: string
  explain: string
}

/* Seksi Dokumentasi per lesson, pola halaman docs resmi:
   definisi dan kapan dipakai, sintaks, tabel parameter/opsi/properti,
   nilai balik atau hasil, contoh lengkap plus output, error umum,
   catatan/jebakan, dan tautan dokumentasi resmi spesifik topik. */
export type BeDocs = {
  definisi: string
  sintaks: { lang: string; code: string }
  tabel: { judul: string; kolom: string[]; baris: string[][] }
  hasil: string
  contoh: { lang: string; code: string; output: string }
  error: string[][]
  catatan: string[]
  refs: [string, string][]
}

export type BeLesson = {
  title: string
  intro: string[]
  example: { lang: string; code: string; note: string }
  exercise: BeExercise
  points: string[]
  docs?: BeDocs
}

export type BeCourse = {
  slug: string
  title: string
  group: BeGroup
  level: string
  desc: string
  refs: [string, string][]
  lessons: BeLesson[]
  final: BeExercise & { title: string; intro: string }
}

export type RoadmapItem = {
  slug: string
  title: string
  group: BeGroup
  level: string
  desc: string
  ready: boolean
}

export const GROUP_LABEL: Record<BeGroup, string> = {
  fondasi: "Fondasi bersama",
  go: "Jalur Go",
  ts: "Jalur TypeScript",
  lanjut: "Lanjutan bersama",
}

export const GROUP_COLOR: Record<BeGroup, string> = {
  fondasi: "#1a73e8",
  go: "#00add8",
  ts: "#3178c6",
  lanjut: "#9334e6",
}

/* Peta kurikulum lengkap beginner sampai senior.
   ready=true berarti materi sudah jadi dan bisa dikerjakan. */
export const ROADMAP: RoadmapItem[] = [
  {
    slug: "web-http",
    title: "Cara Kerja Web dan HTTP",
    group: "fondasi",
    level: "Pemula",
    desc: "Client, server, URL, method, status code, header, JSON, cookie, dan curl.",
    ready: true,
  },
  {
    slug: "git-terminal",
    title: "Git dan Terminal",
    group: "fondasi",
    level: "Pemula",
    desc: "Perintah terminal dasar dan alur Git: commit, branch, remote, undo, konflik.",
    ready: true,
  },
  {
    slug: "database-sql",
    title: "Database dan SQL dari Nol",
    group: "fondasi",
    level: "Pemula",
    desc: "PostgreSQL dari nol: tabel, INSERT, SELECT, JOIN, dan agregasi.",
    ready: true,
  },
  {
    slug: "desain-rest-api",
    title: "Desain REST API",
    group: "fondasi",
    level: "Dasar",
    desc: "Resource, CRUD, format response dan error, pagination, versioning, auth header.",
    ready: true,
  },
  {
    slug: "go-dari-nol",
    title: "Go dari Nol",
    group: "go",
    level: "Pemula",
    desc: "Sintaks Go: variabel, kontrol alur, function, slice, map, struct, method.",
    ready: true,
  },
  {
    slug: "go-lanjutan",
    title: "Go Lanjutan dan Concurrency",
    group: "go",
    level: "Menengah",
    desc: "Interface, error handling, goroutine, channel, context, dan package.",
    ready: true,
  },
  {
    slug: "go-gin-api",
    title: "HTTP API dengan Gin",
    group: "go",
    level: "Menengah",
    desc: "Routing, handler, binding JSON, validasi, dan middleware dengan Gin.",
    ready: true,
  },
  {
    slug: "go-database",
    title: "Database dengan Go",
    group: "go",
    level: "Menengah",
    desc: "database/sql, pgx, query aman, transaksi, dan migrasi.",
    ready: true,
  },
  {
    slug: "go-auth",
    title: "Auth dan Keamanan API Go",
    group: "go",
    level: "Lanjutan",
    desc: "Hash password, JWT, refresh token, rate limit, dan header keamanan.",
    ready: true,
  },
  {
    slug: "go-testing",
    title: "Testing Go",
    group: "go",
    level: "Lanjutan",
    desc: "Table-driven test, test handler Gin httptest, mock repository, benchmark, coverage, test integrasi aman.",
    ready: true,
  },
  {
    slug: "go-arsitektur",
    title: "Arsitektur Go",
    group: "go",
    level: "Ahli",
    desc: "Layered architecture, DI manual, konfigurasi, graceful shutdown, slog, dan domain bebas framework.",
    ready: true,
  },
  {
    slug: "go-proyek-akhir",
    title: "Proyek Akhir Go",
    group: "go",
    level: "Ahli",
    desc: "API katalog dan pesanan lengkap: Gin, PostgreSQL, JWT dan role, pagination, transaksi stok, testing, README portofolio.",
    ready: true,
  },
  {
    slug: "typescript-dari-nol",
    title: "TypeScript dari Nol",
    group: "ts",
    level: "Pemula",
    desc: "Tipe, function, array, interface, union, async, class, dan generics. Kode jalan langsung di browser.",
    ready: true,
  },
  {
    slug: "node-dasar",
    title: "Node.js Dasar",
    group: "ts",
    level: "Dasar",
    desc: "Runtime Node, module, fs, path, env, dan HTTP server bawaan.",
    ready: true,
  },
  {
    slug: "nestjs-dari-nol",
    title: "NestJS dari Nol",
    group: "ts",
    level: "Menengah",
    desc: "Module, controller, service, DTO, pipe, dan guard di NestJS.",
    ready: true,
  },
  {
    slug: "nestjs-database",
    title: "NestJS Database dan Prisma",
    group: "ts",
    level: "Menengah",
    desc: "Prisma schema, migrasi, relasi, dan query dari service NestJS.",
    ready: true,
  },
  {
    slug: "nestjs-auth",
    title: "Auth NestJS",
    group: "ts",
    level: "Lanjutan",
    desc: "JWT, guard, strategi Passport, dan role based access.",
    ready: true,
  },
  {
    slug: "nestjs-testing",
    title: "Testing NestJS",
    group: "ts",
    level: "Lanjutan",
    desc: "Jest unit test, mock provider, test controller, e2e supertest, guard, pipe, dan coverage.",
    ready: true,
  },
  {
    slug: "nestjs-arsitektur",
    title: "Arsitektur NestJS",
    group: "ts",
    level: "Ahli",
    desc: "Batas module, custom provider, interceptor, middleware, event, konfigurasi, dan logging.",
    ready: true,
  },
  {
    slug: "nestjs-proyek-akhir",
    title: "Proyek Akhir NestJS",
    group: "ts",
    level: "Ahli",
    desc: "API katalog dan pesanan lengkap: NestJS, Prisma, JWT dan role guard, pagination, transaksi, testing e2e, README portofolio.",
    ready: true,
  },
  {
    slug: "database-lanjutan-redis",
    title: "Database Lanjutan dan Redis",
    group: "lanjut",
    level: "Lanjutan",
    desc: "Index dan EXPLAIN, N+1, transaksi dan locking, normalisasi, caching Redis, invalidasi, rate limiting, antrean.",
    ready: true,
  },
  {
    slug: "docker-dari-nol",
    title: "Docker dari Nol",
    group: "lanjut",
    level: "Menengah",
    desc: "Image, container, Dockerfile multi-stage Go dan NestJS, Compose app plus PostgreSQL dan Redis, volume, healthcheck.",
    ready: true,
  },
  {
    slug: "cicd-github-actions",
    title: "CI/CD GitHub Actions",
    group: "lanjut",
    level: "Lanjutan",
    desc: "Workflow test, cache, service container, secret, build image, dan deploy otomatis tiap push.",
    ready: true,
  },
  {
    slug: "deploy-observability",
    title: "Deploy dan Observability",
    group: "lanjut",
    level: "Lanjutan",
    desc: "Deploy container ke server, migration aman, log terstruktur, metrics Prometheus, Grafana, tracing, dan alert.",
    ready: true,
  },
  {
    slug: "microservices-queue",
    title: "Microservices dan Message Queue",
    group: "lanjut",
    level: "Ahli",
    desc: "Kapan memecah monolith, batas service, RabbitMQ, Kafka, outbox, saga, dan API gateway.",
    ready: true,
  },
  {
    slug: "system-design",
    title: "System Design untuk Backend",
    group: "lanjut",
    level: "Ahli",
    desc: "Merancang sistem skala besar: estimasi, load balancer, cache, scaling database, antrean, dan konsistensi.",
    ready: true,
  },
]

const MDN_OVERVIEW: [string, string] = [
  "MDN, Overview of HTTP",
  "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview",
]
const MDN_MESSAGES: [string, string] = [
  "MDN, HTTP messages",
  "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages",
]
const MDN_SESSION: [string, string] = [
  "MDN, A typical HTTP session",
  "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Session",
]

export const WEB_HTTP: BeCourse = {
  slug: "web-http",
  title: "Cara Kerja Web dan HTTP",
  group: "fondasi",
  level: "Pemula",
  desc: "Client, server, URL, method, status code, header, JSON, cookie, dan curl. Fondasi sebelum menulis API apa pun.",
  refs: [MDN_OVERVIEW, MDN_MESSAGES, MDN_SESSION],
  lessons: [
    {
      title: "Client, server, dan URL",
      intro: [
        "Backend adalah program di server yang menjawab request dari client, misalnya browser atau aplikasi mobile. Bahasa percakapannya HTTP.",
        "Satu request HTTP dimulai dari request line: method, path, versi HTTP. Baris berikutnya header, salah satunya Host.",
      ],
      example: {
        lang: "http",
        code: "GET /produk HTTP/1.1\nHost: toko.contoh.id\nAccept: application/json",
        note: "Client meminta daftar produk. Server membalas dengan status dan body, biasanya JSON.",
      },
      exercise: {
        kind: "check",
        lang: "http",
        prompt:
          "Tulis request untuk mengambil detail produk dengan id 42 dari host toko.contoh.id. Sertakan header Accept application/json.",
        starter:
          "# Lengkapi request line dan header di bawah\nGET ... HTTP/1.1\nHost: ...\nAccept: ...",
        solution:
          "GET /produk/42 HTTP/1.1\nHost: toko.contoh.id\nAccept: application/json",
        checks: [
          {
            label: "Request line GET /produk/42 HTTP/1.1",
            pattern: "GET\\s+/produk/42\\s+HTTP/1\\.1",
          },
          {
            label: "Header Host toko.contoh.id",
            pattern: "Host:\\s*toko\\.contoh\\.id",
          },
          {
            label: "Header Accept application/json",
            pattern: "Accept:\\s*application/json",
          },
        ],
        hint: "Path detail biasanya /produk/42, bukan /produk?id=42.",
        local:
          "Di komputermu, jalankan: curl -v https://example.com lalu baca request line dan header yang dikirim curl.",
        explain:
          "Request line memberi tahu server apa yang diminta, Host memberi tahu domain tujuan, Accept memberi tahu format balasan yang diinginkan client.",
      },
      points: [
        "Client mengirim request, server membalas response",
        "Request line berisi method, path, versi HTTP",
        "Header adalah metadata request",
      ],
    },
    {
      title: "Method: GET, POST, PUT, PATCH, DELETE",
      intro: [
        "Method menyatakan maksud request. GET membaca, POST membuat, PUT mengganti seluruh data, PATCH mengubah sebagian, DELETE menghapus.",
        "GET tidak boleh mengubah data di server. Kalau tombol hapus memakai GET, crawler atau prefetch browser bisa ikut menghapus.",
      ],
      example: {
        lang: "http",
        code: "GET    /produk        daftar produk\nPOST   /produk        buat produk baru\nGET    /produk/42     detail produk 42\nPATCH  /produk/42     ubah sebagian produk 42\nDELETE /produk/42     hapus produk 42",
        note: "URL menyebut benda (resource), method menyebut aksi. Inilah pola dasar REST.",
      },
      exercise: {
        kind: "check",
        lang: "http",
        prompt:
          "Tulis lima baris endpoint untuk resource pesanan: daftar, buat baru, detail id 7, ubah sebagian id 7, hapus id 7.",
        starter: "# Satu endpoint per baris: METHOD /path\nGET /pesanan\n...",
        solution:
          "GET /pesanan\nPOST /pesanan\nGET /pesanan/7\nPATCH /pesanan/7\nDELETE /pesanan/7",
        checks: [
          { label: "GET /pesanan", pattern: "GET\\s+/pesanan(?!/)" },
          { label: "POST /pesanan", pattern: "POST\\s+/pesanan(?!/)" },
          { label: "GET /pesanan/7", pattern: "GET\\s+/pesanan/7" },
          { label: "PATCH /pesanan/7", pattern: "PATCH\\s+/pesanan/7" },
          { label: "DELETE /pesanan/7", pattern: "DELETE\\s+/pesanan/7" },
        ],
        hint: "Detail, ubah, dan hapus memakai path yang sama, method-nya yang beda.",
        local:
          "Coba di terminal: curl -X DELETE https://httpbin.org/delete lalu lihat method yang diterima server contoh itu.",
        explain:
          "Satu resource bisa punya banyak aksi tanpa URL baru. Method yang membedakan maksudnya.",
      },
      points: [
        "GET membaca dan aman diulang",
        "POST membuat data baru",
        "PATCH sebagian, PUT seluruhnya",
      ],
    },
    {
      title: "Status code",
      intro: [
        "Status code adalah ringkasan hasil request dalam tiga digit. 2xx berhasil, 3xx diarahkan, 4xx salah client, 5xx salah server.",
        "Yang paling sering dipakai backend: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 422 Unprocessable Entity, 500 Internal Server Error.",
      ],
      example: {
        lang: "http",
        code: 'HTTP/1.1 201 Created\nContent-Type: application/json\n\n{"id": 42, "nama": "Kopi Arabika"}',
        note: "Setelah POST berhasil membuat data, balas 201, bukan 200. Client bisa membedakan dibuat vs sekadar berhasil.",
      },
      exercise: {
        kind: "check",
        lang: "http",
        prompt:
          "Tulis status line yang tepat untuk empat skenario ini, satu per baris dengan format HTTP/1.1 KODE Nama: (1) produk baru berhasil dibuat, (2) produk id 999 tidak ada, (3) request tanpa token login, (4) server error karena database mati.",
        starter:
          "# 1 dibuat\nHTTP/1.1 ...\n# 2 tidak ada\nHTTP/1.1 ...\n# 3 tanpa token\nHTTP/1.1 ...\n# 4 server error\nHTTP/1.1 ...",
        solution:
          "HTTP/1.1 201 Created\nHTTP/1.1 404 Not Found\nHTTP/1.1 401 Unauthorized\nHTTP/1.1 500 Internal Server Error",
        checks: [
          { label: "201 Created", pattern: "201\\s+Created" },
          { label: "404 Not Found", pattern: "404\\s+Not Found" },
          { label: "401 Unauthorized", pattern: "401\\s+Unauthorized" },
          {
            label: "500 Internal Server Error",
            pattern: "500\\s+Internal Server Error",
          },
        ],
        hint: "401 artinya belum login, 403 artinya sudah login tapi tidak boleh.",
        local:
          "Jalankan curl -I https://example.com/tidak-ada dan lihat status code yang kembali.",
        explain:
          "Status code yang tepat membuat client dan tim lain paham hasil request tanpa membaca body.",
      },
      points: [
        "201 untuk data baru dibuat",
        "4xx salah client, 5xx salah server",
        "401 belum login, 403 tidak diizinkan",
      ],
    },
    {
      title: "Header request dan response",
      intro: [
        "Header membawa metadata: format body, token auth, cache, dan lain-lain. Formatnya Nama: nilai, satu per baris.",
        "Content-Type memberi tahu format body yang dikirim. Authorization membawa token. Accept memberi tahu format balasan yang diinginkan.",
      ],
      example: {
        lang: "http",
        code: 'POST /pesanan HTTP/1.1\nHost: toko.contoh.id\nContent-Type: application/json\nAuthorization: Bearer TOKEN_RAHASIA\n\n{"produkId": 42, "jumlah": 2}',
        note: "Baris kosong memisahkan header dari body. Tanpa baris kosong, server bingung membaca request.",
      },
      exercise: {
        kind: "check",
        lang: "http",
        prompt:
          "Lengkapi request POST /pesanan ke toko.contoh.id dengan header Content-Type JSON, Authorization Bearer token-abc, lalu body JSON berisi produkId 7 dan jumlah 3.",
        starter:
          "POST /pesanan HTTP/1.1\nHost: toko.contoh.id\nContent-Type: ...\nAuthorization: ...\n\n{ ... }",
        solution:
          'POST /pesanan HTTP/1.1\nHost: toko.contoh.id\nContent-Type: application/json\nAuthorization: Bearer token-abc\n\n{"produkId": 7, "jumlah": 3}',
        checks: [
          {
            label: "Content-Type application/json",
            pattern: "Content-Type:\\s*application/json",
          },
          {
            label: "Authorization Bearer token-abc",
            pattern: "Authorization:\\s*Bearer\\s+token-abc",
          },
          { label: "Body berisi produkId 7", pattern: '"produkId"\\s*:\\s*7' },
          { label: "Body berisi jumlah 3", pattern: '"jumlah"\\s*:\\s*3' },
        ],
        hint: "Token ditulis setelah kata Bearer dan satu spasi.",
        local:
          'Coba curl -H "Authorization: Bearer token-abc" https://httpbin.org/headers dan lihat header yang diterima server.',
        explain:
          "Header auth dan content type adalah dua header yang paling sering kamu tulis dan baca sebagai backend developer.",
      },
      points: [
        "Content-Type menjelaskan format body",
        "Authorization: Bearer TOKEN untuk auth",
        "Baris kosong memisahkan header dan body",
      ],
    },
    {
      title: "Body JSON",
      intro: [
        "JSON adalah format data utama API modern: object dengan key string, value bisa string, number, boolean, null, array, atau object lain.",
        "Kesalahan pemula yang sering: key tanpa tanda kutip, koma terakhir sebelum kurung tutup, dan angka ditulis sebagai string.",
      ],
      example: {
        lang: "json",
        code: '{\n  "id": 42,\n  "nama": "Kopi Arabika",\n  "harga": 85000,\n  "stok": 12,\n  "aktif": true,\n  "tags": ["kopi", "arabika"]\n}',
        note: "harga dan stok angka tanpa kutip, aktif boolean tanpa kutip, tags array of string.",
      },
      exercise: {
        kind: "check",
        lang: "json",
        prompt:
          'Tulis JSON pengguna dengan field: id 1, nama "Budi", email "budi@contoh.id", umur 25, aktif true, dan peran array berisi "admin" dan "editor".',
        starter: '{\n  "id": 1,\n  ...\n}',
        solution:
          '{\n  "id": 1,\n  "nama": "Budi",\n  "email": "budi@contoh.id",\n  "umur": 25,\n  "aktif": true,\n  "peran": ["admin", "editor"]\n}',
        checks: [
          { label: "nama Budi", pattern: '"nama"\\s*:\\s*"Budi"' },
          {
            label: "email budi@contoh.id",
            pattern: '"email"\\s*:\\s*"budi@contoh\\.id"',
          },
          { label: "umur angka 25", pattern: '"umur"\\s*:\\s*25' },
          { label: "aktif boolean true", pattern: '"aktif"\\s*:\\s*true' },
          {
            label: "peran array admin dan editor",
            pattern: '"peran"\\s*:\\s*\\[\\s*"admin"\\s*,\\s*"editor"\\s*\\]',
          },
        ],
        hint: "Boolean dan angka tidak memakai tanda kutip.",
        local:
          "Simpan JSON ke file data.json lalu validasi dengan: python3 -m json.tool data.json",
        explain:
          "JSON yang valid dan tipenya benar menghemat banyak bug saat frontend dan backend bertukar data.",
      },
      points: [
        "Key selalu string berkutip ganda",
        "Angka dan boolean tanpa kutip",
        "Tidak ada koma terakhir",
      ],
    },
    {
      title: "Query string dan path param",
      intro: [
        "Path param mengidentifikasi resource tertentu: /produk/42. Query string memberi opsi tambahan: pencarian, filter, pagination.",
        "Query string diawali tanda tanya, pasangan key=value dipisah tanda &. Nilai yang mengandung spasi harus di-encode, misalnya kopi%20arabika.",
      ],
      example: {
        lang: "http",
        code: "GET /produk?q=kopi&kategori=minuman&page=2&limit=10 HTTP/1.1\nHost: toko.contoh.id",
        note: "Server membaca q, kategori, page, limit dari query string untuk menyaring dan membagi hasil.",
      },
      exercise: {
        kind: "check",
        lang: "http",
        prompt:
          "Tulis request line untuk mencari pesanan dengan status selesai, halaman 3, 20 data per halaman. Path-nya /pesanan.",
        starter: "GET /pesanan?... HTTP/1.1",
        solution: "GET /pesanan?status=selesai&page=3&limit=20 HTTP/1.1",
        checks: [
          { label: "Query status=selesai", pattern: "[?&]status=selesai" },
          { label: "Query page=3", pattern: "[?&]page=3" },
          { label: "Query limit=20", pattern: "[?&]limit=20" },
        ],
        hint: "Parameter pertama setelah ?, berikutnya setelah &.",
        local:
          'Jalankan curl "https://httpbin.org/get?status=selesai&page=3" dan lihat args yang diterima server.',
        explain:
          "Filter dan pagination lewat query string adalah pola yang akan kamu pakai di hampir semua endpoint list.",
      },
      points: [
        "Path param untuk identitas resource",
        "Query string untuk filter dan pagination",
        "Spasi di URL di-encode jadi %20",
      ],
    },
    {
      title: "Cookie dan session",
      intro: [
        "HTTP itu stateless: server tidak mengingat request sebelumnya. Cookie adalah cara server menitipkan data kecil di client untuk dikirim balik tiap request.",
        "Cookie sesi wajib memakai HttpOnly agar tidak bisa dibaca JavaScript, Secure agar hanya lewat HTTPS, dan SameSite untuk mengurangi risiko CSRF.",
      ],
      example: {
        lang: "http",
        code: "HTTP/1.1 200 OK\nSet-Cookie: session=abc123; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=86400",
        note: "Server mengirim Set-Cookie saat login. Request berikutnya client otomatis mengirim Cookie: session=abc123.",
      },
      exercise: {
        kind: "check",
        lang: "http",
        prompt:
          "Tulis header Set-Cookie untuk cookie bernama session bernilai xyz789 yang aman: HttpOnly, Secure, SameSite=Lax, Path=/, dan Max-Age 3600.",
        starter: "Set-Cookie: session=...; ...",
        solution:
          "Set-Cookie: session=xyz789; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=3600",
        checks: [
          { label: "Nilai session=xyz789", pattern: "session=xyz789" },
          { label: "Flag HttpOnly", pattern: "HttpOnly" },
          { label: "Flag Secure", pattern: "Secure" },
          { label: "SameSite=Lax", pattern: "SameSite=Lax" },
          { label: "Max-Age=3600", pattern: "Max-Age=3600" },
        ],
        hint: "Atribut cookie dipisah titik koma dan spasi.",
        local:
          "Jalankan curl -c cookies.txt https://httpbin.org/cookies/set/session/xyz789 lalu baca isi cookies.txt.",
        explain:
          "Tiga flag keamanan cookie ini adalah standar minimum untuk cookie sesi di aplikasi nyata.",
      },
      points: [
        "HTTP stateless, cookie membawa ingatan",
        "HttpOnly, Secure, SameSite wajib untuk sesi",
        "Max-Age mengatur umur cookie",
      ],
    },
    {
      title: "curl untuk menguji API",
      intro: [
        "curl adalah alat terminal untuk mengirim request HTTP. Backend developer memakainya tiap hari untuk menguji endpoint tanpa frontend.",
        "Flag penting: -X method, -H header, -d body, -i tampilkan header response, -v verbose.",
      ],
      example: {
        lang: "bash",
        code: 'curl -i -X POST https://toko.contoh.id/pesanan \\\n  -H "Content-Type: application/json" \\\n  -H "Authorization: Bearer token-abc" \\\n  -d \'{"produkId": 42, "jumlah": 2}\'',
        note: "Body JSON ditulis di dalam kutip tunggal agar kutip ganda di dalamnya tidak perlu di-escape.",
      },
      exercise: {
        kind: "check",
        lang: "bash",
        prompt:
          'Tulis perintah curl untuk POST ke https://toko.contoh.id/produk dengan header Content-Type JSON dan body {"nama": "Teh Melati", "harga": 25000}. Tampilkan juga header response.',
        starter: "curl -i -X POST ...",
        solution:
          'curl -i -X POST https://toko.contoh.id/produk \\\n  -H "Content-Type: application/json" \\\n  -d \'{"nama": "Teh Melati", "harga": 25000}\'',
        checks: [
          { label: "Method POST", pattern: "-X\\s+POST" },
          {
            label: "URL /produk",
            pattern: "https://toko\\.contoh\\.id/produk",
          },
          {
            label: "Header Content-Type JSON",
            pattern: '-H\\s+"Content-Type:\\s*application/json"',
          },
          {
            label: "Body berisi nama Teh Melati",
            pattern: '"nama"\\s*:\\s*"Teh Melati"',
          },
          {
            label: "Body berisi harga 25000",
            pattern: '"harga"\\s*:\\s*25000',
          },
        ],
        hint: "Flag -d otomatis membuat method jadi POST, tapi menulis -X POST tetap jelas dan aman.",
        local:
          "Ganti URL dengan https://httpbin.org/post dan jalankan perintahmu untuk melihat body yang diterima server.",
        explain:
          "Dengan curl kamu bisa membuktikan endpoint bekerja sebelum frontend selesai dibuat.",
      },
      points: [
        "-X method, -H header, -d body",
        "-i menampilkan status dan header response",
        "Body JSON aman di kutip tunggal",
      ],
    },
  ],
  final: {
    title: "Ujian praktik: request dan response lengkap",
    intro:
      "Gabungkan semua materi course ini dalam satu tulisan: request membuat pesanan dan response suksesnya.",
    kind: "check",
    lang: "http",
    prompt:
      'Tulis dua bagian. Pertama request POST /pesanan ke toko.contoh.id dengan Content-Type JSON, Authorization Bearer token-abc, body produkId 42 dan jumlah 2. Kedua response HTTP/1.1 201 Created dengan Content-Type JSON dan body berisi id 100 dan status "dibuat".',
    starter:
      "# Request\nPOST /pesanan HTTP/1.1\n...\n\n# Response\nHTTP/1.1 ...",
    solution:
      'POST /pesanan HTTP/1.1\nHost: toko.contoh.id\nContent-Type: application/json\nAuthorization: Bearer token-abc\n\n{"produkId": 42, "jumlah": 2}\n\nHTTP/1.1 201 Created\nContent-Type: application/json\n\n{"id": 100, "status": "dibuat"}',
    checks: [
      {
        label: "Request POST /pesanan",
        pattern: "POST\\s+/pesanan\\s+HTTP/1\\.1",
      },
      {
        label: "Authorization Bearer",
        pattern: "Authorization:\\s*Bearer\\s+token-abc",
      },
      {
        label: "Body produkId 42 jumlah 2",
        pattern: '"produkId"\\s*:\\s*42[\\s\\S]*"jumlah"\\s*:\\s*2',
      },
      {
        label: "Response 201 Created",
        pattern: "HTTP/1\\.1\\s+201\\s+Created",
      },
      {
        label: "Body response id 100 status dibuat",
        pattern: '"id"\\s*:\\s*100[\\s\\S]*"status"\\s*:\\s*"dibuat"',
      },
    ],
    hint: "Susun urut: request line, header, baris kosong, body. Lalu status line, header, baris kosong, body.",
    local:
      "Tulis ulang request ini sebagai perintah curl dan kirim ke https://httpbin.org/post.",
    explain:
      "Kamu baru saja menulis percakapan HTTP lengkap yang terjadi di balik setiap tombol simpan di aplikasi web.",
  },
}

const PRO_GIT: [string, string] = [
  "Pro Git, buku resmi Git (git-scm.com)",
  "http://git-scm.com/book/en/v2.html",
]
const GIT_DATA: [string, string] = [
  "Dokumentasi Git, model data Git",
  "https://git-scm.com/docs/gitdatamodel",
]

export const GIT_TERMINAL: BeCourse = {
  slug: "git-terminal",
  title: "Git dan Terminal",
  group: "fondasi",
  level: "Pemula",
  desc: "Perintah terminal dasar dan alur Git: commit, branch, remote, undo, dan menyelesaikan konflik.",
  refs: [PRO_GIT, GIT_DATA],
  lessons: [
    {
      title: "Terminal dasar: pwd, ls, cd, mkdir",
      intro: [
        "Backend developer hidup di terminal: menjalankan server, membaca log, dan memakai Git semuanya dari sini.",
        "Empat perintah pertama: pwd melihat posisi, ls melihat isi folder, cd pindah folder, mkdir membuat folder.",
      ],
      example: {
        lang: "bash",
        code: "pwd\nls -la\nmkdir proyek-api\ncd proyek-api\ntouch main.go README.md\nls",
        note: "touch membuat file kosong. ls -la menampilkan semua file termasuk yang tersembunyi seperti .git.",
      },
      exercise: {
        kind: "check",
        lang: "bash",
        prompt:
          "Tulis perintah berurutan: buat folder toko-api, masuk ke dalamnya, buat file main.go dan README.md, lalu tampilkan isi folder.",
        starter: "# Satu perintah per baris\nmkdir ...",
        solution: "mkdir toko-api\ncd toko-api\ntouch main.go README.md\nls",
        checks: [
          { label: "mkdir toko-api", pattern: "mkdir\\s+toko-api" },
          { label: "cd toko-api", pattern: "cd\\s+toko-api" },
          {
            label: "touch main.go README.md",
            pattern: "touch\\s+main\\.go\\s+README\\.md",
          },
          { label: "ls di akhir", pattern: "(^|\\n)\\s*ls\\s*$", flags: "m" },
        ],
        hint: "touch bisa membuat beberapa file sekaligus dipisah spasi.",
        local:
          "Jalankan persis perintah ini di terminal komputermu, lalu hapus foldernya dengan rm -rf toko-api bila hanya latihan.",
        explain:
          "Urutan mkdir, cd, touch adalah awal hampir semua proyek backend yang akan kamu buat.",
      },
      points: [
        "pwd posisi, ls isi folder",
        "cd pindah, mkdir buat folder",
        "touch membuat file kosong",
      ],
    },
    {
      title: "Baca dan ubah file: cat, echo, grep",
      intro: [
        "cat menampilkan isi file, echo menulis teks, tanda > menimpa file, >> menambah di akhir file.",
        "grep mencari teks di dalam file. Ini alat utama saat membaca log server yang panjang.",
      ],
      example: {
        lang: "bash",
        code: 'echo "PORT=3000" > .env\necho "DATABASE_URL=postgres://localhost/toko" >> .env\ncat .env\ngrep -n "PORT" .env',
        note: "Hati-hati: > menimpa seluruh isi file, >> menambah baris baru. Salah pilih bisa menghapus konfigurasi.",
      },
      exercise: {
        kind: "check",
        lang: "bash",
        prompt:
          "Tulis perintah: buat file .env berisi baris PORT=8080, tambahkan baris APP_ENV=development di bawahnya, tampilkan isi file, lalu cari baris yang mengandung PORT.",
        starter: 'echo "PORT=8080" > .env\n...',
        solution:
          'echo "PORT=8080" > .env\necho "APP_ENV=development" >> .env\ncat .env\ngrep "PORT" .env',
        checks: [
          {
            label: "Tulis PORT=8080 dengan >",
            pattern: 'echo\\s+"PORT=8080"\\s*>\\s*\\.env',
          },
          {
            label: "Tambah APP_ENV dengan >>",
            pattern: 'echo\\s+"APP_ENV=development"\\s*>>\\s*\\.env',
          },
          { label: "cat .env", pattern: "cat\\s+\\.env" },
          { label: "grep PORT di .env", pattern: 'grep\\s+"?PORT"?\\s+\\.env' },
        ],
        hint: "Baris kedua wajib >> agar baris pertama tidak tertimpa.",
        local:
          'Coba juga grep -r "TODO" . untuk mencari semua TODO di folder proyekmu.',
        explain:
          "File .env menyimpan konfigurasi dan rahasia. Nanti file ini tidak boleh ikut ter-commit ke Git.",
      },
      points: [
        "> menimpa, >> menambah",
        "cat membaca file",
        "grep mencari teks, andalan membaca log",
      ],
    },
    {
      title: "Git pertama: init, status, add, commit",
      intro: [
        "Git mencatat riwayat perubahan kode. Tiga area penting: working directory, staging area, dan repository.",
        "Alurnya selalu sama: ubah file, git add untuk memilih yang masuk, git commit untuk menyimpan snapshot dengan pesan.",
      ],
      example: {
        lang: "bash",
        code: 'git init\ngit status\ngit add main.go\ngit commit -m "feat: server HTTP pertama"\ngit log --oneline',
        note: "Pesan commit yang jelas membantu tim memahami riwayat. Awalan feat, fix, docs adalah konvensi yang umum dipakai.",
      },
      exercise: {
        kind: "check",
        lang: "bash",
        prompt:
          'Tulis alur Git pertama di folder proyek: inisialisasi repo, lihat status, stage semua file, lalu commit dengan pesan "feat: inisialisasi proyek toko api".',
        starter: "git init\n...",
        solution:
          'git init\ngit status\ngit add .\ngit commit -m "feat: inisialisasi proyek toko api"',
        checks: [
          { label: "git init", pattern: "git\\s+init" },
          { label: "git status", pattern: "git\\s+status" },
          { label: "git add .", pattern: "git\\s+add\\s+\\." },
          {
            label: "git commit dengan pesan",
            pattern:
              'git\\s+commit\\s+-m\\s+"feat: inisialisasi proyek toko api"',
          },
        ],
        hint: "git add . men-stage semua perubahan di folder ini.",
        local:
          "Jalankan di folder latihanmu, lalu git log --oneline untuk melihat commit pertamamu.",
        explain:
          "Empat perintah ini adalah 80 persen pemakaian Git sehari-hari.",
      },
      points: [
        "add memilih, commit menyimpan",
        "status menunjukkan keadaan repo",
        "Pesan commit harus menjelaskan perubahan",
      ],
    },
    {
      title: ".gitignore dan melihat riwayat",
      intro: [
        "Tidak semua file boleh masuk Git: folder dependensi, file .env berisi rahasia, dan hasil build harus diabaikan lewat .gitignore.",
        "git diff melihat perubahan yang belum di-stage, git log melihat riwayat commit.",
      ],
      example: {
        lang: "text",
        code: "node_modules/\ndist/\n.env\n*.log",
        note: "Satu pola per baris. Folder diakhiri garis miring, *.log berarti semua file berakhiran .log.",
      },
      exercise: {
        kind: "check",
        lang: "text",
        prompt:
          "Tulis isi .gitignore untuk proyek backend: abaikan node_modules, folder dist, file .env, dan semua file .log.",
        starter: "# Satu pola per baris\nnode_modules/\n...",
        solution: "node_modules/\ndist/\n.env\n*.log",
        checks: [
          { label: "node_modules/ diabaikan", pattern: "node_modules/" },
          { label: "dist/ diabaikan", pattern: "(^|\\n)dist/", flags: "m" },
          {
            label: ".env diabaikan",
            pattern: "(^|\\n)\\.env\\s*($|\\n)",
            flags: "m",
          },
          { label: "*.log diabaikan", pattern: "\\*\\.log" },
        ],
        hint: "File .env berisi rahasia, jadi namanya ditulis persis .env.",
        local:
          "Setelah membuat .gitignore, jalankan git status dan pastikan file-file itu tidak muncul lagi.",
        explain:
          ".gitignore yang benar mencegah rahasia dan file sampah masuk repository sejak hari pertama.",
      },
      points: [
        ".env tidak pernah di-commit",
        "node_modules dan dist hasil install/build",
        "git diff dan git log untuk memeriksa",
      ],
    },
    {
      title: "Branch dan merge",
      intro: [
        "Branch adalah jalur kerja terpisah. Fitur baru dikerjakan di branch sendiri agar branch main selalu stabil.",
        "git switch -c membuat dan pindah branch baru. Setelah selesai, kembali ke main lalu git merge menggabungkan.",
      ],
      example: {
        lang: "bash",
        code: 'git switch -c feat/login\ngit add .\ngit commit -m "feat: endpoint login"\ngit switch main\ngit merge feat/login',
        note: "Nama branch yang deskriptif seperti feat/login atau fix/harga-negatif memudahkan tim membaca riwayat.",
      },
      exercise: {
        kind: "check",
        lang: "bash",
        prompt:
          'Tulis alur branch: buat branch feat/produk, stage semua, commit pesan "feat: endpoint produk", kembali ke main, lalu merge branch tersebut.',
        starter: "git switch -c feat/produk\n...",
        solution:
          'git switch -c feat/produk\ngit add .\ngit commit -m "feat: endpoint produk"\ngit switch main\ngit merge feat/produk',
        checks: [
          {
            label: "Buat branch feat/produk",
            pattern: "git\\s+switch\\s+-c\\s+feat/produk",
          },
          {
            label: "Commit endpoint produk",
            pattern: 'git\\s+commit\\s+-m\\s+"feat: endpoint produk"',
          },
          { label: "Kembali ke main", pattern: "git\\s+switch\\s+main" },
          {
            label: "Merge feat/produk",
            pattern: "git\\s+merge\\s+feat/produk",
          },
        ],
        hint: "Merge dilakukan dari branch tujuan, yaitu main.",
        local:
          "Lihat semua branch dengan git branch, branch aktif ditandai bintang.",
        explain:
          "Branch membuat eksperimen aman: kalau gagal, main tidak ikut rusak.",
      },
      points: [
        "Satu fitur satu branch",
        "Merge dari branch tujuan",
        "main dijaga selalu stabil",
      ],
    },
    {
      title: "Remote: clone, push, pull",
      intro: [
        "Remote adalah salinan repo di server seperti GitHub. clone mengunduh repo, push mengirim commit, pull mengambil commit terbaru.",
        "Sebelum push pertama, hubungkan repo lokal ke remote dengan git remote add origin URL.",
      ],
      example: {
        lang: "bash",
        code: "git remote add origin https://github.com/argiiahm/toko-api.git\ngit branch -M main\ngit push -u origin main",
        note: "Flag -u mengingat pasangan branch lokal dan remote, push berikutnya cukup git push.",
      },
      exercise: {
        kind: "check",
        lang: "bash",
        prompt:
          "Tulis perintah: clone repo https://github.com/argiiahm/toko-api.git, masuk ke folder toko-api, ambil perubahan terbaru dari origin main, lalu kirim commit lokal ke origin main.",
        starter: "git clone ...\n...",
        solution:
          "git clone https://github.com/argiiahm/toko-api.git\ncd toko-api\ngit pull origin main\ngit push origin main",
        checks: [
          {
            label: "git clone URL repo",
            pattern:
              "git\\s+clone\\s+https://github\\.com/argiiahm/toko-api\\.git",
          },
          { label: "cd toko-api", pattern: "cd\\s+toko-api" },
          {
            label: "git pull origin main",
            pattern: "git\\s+pull\\s+origin\\s+main",
          },
          {
            label: "git push origin main",
            pattern: "git\\s+push\\s+origin\\s+main",
          },
        ],
        hint: "pull sebelum push mengurangi konflik dengan pekerjaan orang lain.",
        local:
          "Cek remote yang terhubung dengan git remote -v di repo mana pun milikmu.",
        explain:
          "clone, pull, push adalah tiga perintah kolaborasi yang dipakai setiap hari di tim.",
      },
      points: [
        "origin nama remote bawaan",
        "pull dulu sebelum push",
        "-u mengingat pasangan branch",
      ],
    },
    {
      title: "Undo dengan aman: restore dan revert",
      intro: [
        "Salah ubah file yang belum di-commit? git restore mengembalikannya ke versi commit terakhir.",
        "Commit yang sudah ter-push dan ternyata salah dibatalkan dengan git revert, yang membuat commit pembatal baru. Riwayat tetap utuh dan aman untuk tim.",
      ],
      example: {
        lang: "bash",
        code: "git restore main.go\ngit restore --staged main.go\ngit revert HEAD",
        note: "Hindari git reset --hard pada branch bersama. Perintah itu menghapus riwayat dan menyusahkan rekan tim.",
      },
      exercise: {
        kind: "check",
        lang: "bash",
        prompt:
          "Tulis perintah aman untuk: (1) membatalkan perubahan file config.go yang belum di-stage, (2) membatalkan commit terakhir yang sudah ter-push tanpa menghapus riwayat.",
        starter:
          "# 1 batalkan perubahan file\n...\n# 2 batalkan commit ter-push\n...",
        solution: "git restore config.go\ngit revert HEAD",
        checks: [
          {
            label: "git restore config.go",
            pattern: "git\\s+restore\\s+config\\.go",
          },
          { label: "git revert HEAD", pattern: "git\\s+revert\\s+HEAD" },
        ],
        hint: "HEAD menunjuk commit terakhir di branch aktif.",
        local:
          "Ubah satu file di repo latihan, lalu restore dan buktikan perubahannya hilang dengan git status.",
        explain:
          "restore untuk perubahan lokal, revert untuk commit yang sudah dibagikan. Dua alat undo yang aman.",
      },
      points: [
        "restore membatalkan perubahan file",
        "revert membatalkan commit dengan commit baru",
        "Jauhi reset --hard di branch bersama",
      ],
    },
    {
      title: "Konflik merge dan stash",
      intro: [
        "Konflik terjadi saat dua branch mengubah baris yang sama. Git menandai bagian konflik dengan <<<<<<<, =======, >>>>>>>.",
        "Selesaikan dengan mengedit file memilih isi yang benar, hapus penandanya, lalu git add dan git commit. git stash menyimpan pekerjaan sementara saat harus pindah branch mendadak.",
      ],
      example: {
        lang: "bash",
        code: "git stash\ngit switch main\ngit pull origin main\ngit switch feat/produk\ngit stash pop",
        note: "stash menyimpan perubahan belum commit, pop mengembalikannya setelah kamu kembali ke branch semula.",
      },
      exercise: {
        kind: "check",
        lang: "bash",
        prompt:
          "Kamu sedang mengerjakan fitur belum selesai dan harus pindah ke main untuk perbaikan darurat. Tulis perintah: simpan pekerjaan sementara, pindah ke main, lalu setelah selesai kembali dan ambil lagi pekerjaanmu. Untuk langkah kembali cukup tulis stash pop setelah switch main.",
        starter: "git stash\n...",
        solution: "git stash\ngit switch main\ngit stash pop",
        checks: [
          { label: "git stash", pattern: "git\\s+stash(?!\\s+pop)" },
          { label: "git switch main", pattern: "git\\s+switch\\s+main" },
          { label: "git stash pop", pattern: "git\\s+stash\\s+pop" },
        ],
        hint: "stash menyimpan, stash pop mengambil kembali.",
        local:
          "Buat konflik sungguhan di repo latihan: ubah baris yang sama di dua branch lalu merge, selesaikan penandanya.",
        explain:
          "Konflik bukan error menakutkan. Itu Git meminta keputusanmu karena dua versi sama-sama masuk akal.",
      },
      points: [
        "Penanda konflik harus dihapus manual",
        "Setelah edit: add lalu commit",
        "stash untuk pindah branch mendadak",
      ],
    },
  ],
  final: {
    title: "Ujian praktik: alur fitur dari nol sampai push",
    intro: "Satu alur kerja lengkap seperti di tim sungguhan.",
    kind: "check",
    lang: "bash",
    prompt:
      'Tulis urutan lengkap: buat folder toko-api, masuk, inisialisasi Git, buat branch feat/produk, stage semua file, commit pesan "feat: endpoint produk", push branch ke origin, lalu kembali ke main dan merge branch tersebut.',
    starter: "mkdir toko-api\n...",
    solution:
      'mkdir toko-api\ncd toko-api\ngit init\ngit switch -c feat/produk\ngit add .\ngit commit -m "feat: endpoint produk"\ngit push -u origin feat/produk\ngit switch main\ngit merge feat/produk',
    checks: [
      {
        label: "mkdir dan cd toko-api",
        pattern: "mkdir\\s+toko-api[\\s\\S]*cd\\s+toko-api",
      },
      { label: "git init", pattern: "git\\s+init" },
      {
        label: "Branch feat/produk",
        pattern: "git\\s+switch\\s+-c\\s+feat/produk",
      },
      {
        label: "Commit endpoint produk",
        pattern: 'git\\s+commit\\s+-m\\s+"feat: endpoint produk"',
      },
      {
        label: "Push branch ke origin",
        pattern: "git\\s+push\\s+(-u\\s+)?origin\\s+feat/produk",
      },
      {
        label: "Merge ke main",
        pattern: "git\\s+switch\\s+main[\\s\\S]*git\\s+merge\\s+feat/produk",
      },
    ],
    hint: "Urutan penting: branch dibuat sebelum commit, merge dilakukan dari main.",
    local:
      "Jalankan alur ini di komputermu dengan repo GitHub kosong milikmu sebagai origin.",
    explain:
      "Ini persis alur yang kamu ulang untuk setiap fitur di pekerjaan backend nanti.",
  },
}

const PG_SELECT: [string, string] = [
  "Dokumentasi PostgreSQL, SELECT",
  "https://www.postgresql.org/docs/19/sql-select.html",
]

export const DATABASE_SQL: BeCourse = {
  slug: "database-sql",
  title: "Database dan SQL dari Nol",
  group: "fondasi",
  level: "Pemula",
  desc: "PostgreSQL dari nol: tabel, INSERT, SELECT, WHERE, JOIN, dan agregasi. Bahasa yang dipakai semua backend.",
  refs: [PG_SELECT],
  lessons: [
    {
      title: "Tabel, baris, kolom: CREATE TABLE",
      intro: [
        "Database relasional menyimpan data dalam tabel. Kolom adalah jenis data, baris adalah satu data utuh, misalnya satu produk.",
        "Setiap kolom punya tipe: BIGINT untuk id, TEXT untuk teks, INTEGER untuk angka bulat, BOOLEAN, TIMESTAMPTZ untuk waktu.",
      ],
      example: {
        lang: "sql",
        code: "CREATE TABLE produk (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  nama TEXT NOT NULL,\n  harga INTEGER NOT NULL,\n  stok INTEGER NOT NULL DEFAULT 0,\n  dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT now()\n);",
        note: "PRIMARY KEY adalah identitas unik tiap baris. GENERATED ALWAYS AS IDENTITY membuat id naik otomatis.",
      },
      exercise: {
        kind: "check",
        lang: "sql",
        prompt:
          "Buat tabel pengguna dengan kolom: id BIGINT primary key yang naik otomatis, nama TEXT NOT NULL, email TEXT NOT NULL, umur INTEGER, dan aktif BOOLEAN NOT NULL DEFAULT true.",
        starter: "CREATE TABLE pengguna (\n  ...\n);",
        solution:
          "CREATE TABLE pengguna (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  nama TEXT NOT NULL,\n  email TEXT NOT NULL,\n  umur INTEGER,\n  aktif BOOLEAN NOT NULL DEFAULT true\n);",
        checks: [
          {
            label: "CREATE TABLE pengguna",
            pattern: "CREATE\\s+TABLE\\s+pengguna",
            flags: "i",
          },
          {
            label: "id primary key otomatis",
            pattern: "id\\s+BIGINT[^,]*PRIMARY\\s+KEY",
            flags: "i",
          },
          {
            label: "nama TEXT NOT NULL",
            pattern: "nama\\s+TEXT\\s+NOT\\s+NULL",
            flags: "i",
          },
          {
            label: "email TEXT NOT NULL",
            pattern: "email\\s+TEXT\\s+NOT\\s+NULL",
            flags: "i",
          },
          {
            label: "aktif BOOLEAN DEFAULT true",
            pattern: "aktif\\s+BOOLEAN[^,]*DEFAULT\\s+true",
            flags: "i",
          },
        ],
        hint: "Kolom dipisah koma, kolom terakhir tanpa koma.",
        local:
          "Install PostgreSQL, jalankan psql, buat database latihan dengan CREATE DATABASE toko; lalu jalankan query ini.",
        explain:
          "Skema tabel adalah kontrak data. Tipe dan NOT NULL yang tepat mencegah data rusak masuk sejak awal.",
      },
      points: [
        "Tabel berisi baris dan kolom bertipe",
        "Primary key identitas unik baris",
        "NOT NULL dan DEFAULT menjaga kualitas data",
      ],
    },
    {
      title: "INSERT: menambah data",
      intro: [
        "INSERT INTO menambah baris baru. Sebutkan kolom yang diisi, lalu VALUES berisi nilainya dengan urutan yang sama.",
        "Teks memakai kutip tunggal di SQL. RETURNING id meminta database mengembalikan id yang baru dibuat, sangat berguna untuk API.",
      ],
      example: {
        lang: "sql",
        code: "INSERT INTO produk (nama, harga, stok)\nVALUES ('Kopi Arabika', 85000, 12)\nRETURNING id;",
        note: "id tidak diisi manual karena dibuat otomatis oleh database.",
      },
      exercise: {
        kind: "check",
        lang: "sql",
        prompt:
          "Masukkan dua pengguna sekaligus ke tabel pengguna: Budi dengan email budi@contoh.id umur 25, dan Sari dengan email sari@contoh.id umur 28. Kembalikan id keduanya.",
        starter:
          "INSERT INTO pengguna (nama, email, umur)\nVALUES ...\nRETURNING id;",
        solution:
          "INSERT INTO pengguna (nama, email, umur)\nVALUES ('Budi', 'budi@contoh.id', 25),\n       ('Sari', 'sari@contoh.id', 28)\nRETURNING id;",
        checks: [
          {
            label: "INSERT INTO pengguna",
            pattern:
              "INSERT\\s+INTO\\s+pengguna\\s*\\(\\s*nama\\s*,\\s*email\\s*,\\s*umur\\s*\\)",
            flags: "i",
          },
          {
            label: "Baris Budi",
            pattern:
              "\\(\\s*'Budi'\\s*,\\s*'budi@contoh\\.id'\\s*,\\s*25\\s*\\)",
            flags: "i",
          },
          {
            label: "Baris Sari",
            pattern:
              "\\(\\s*'Sari'\\s*,\\s*'sari@contoh\\.id'\\s*,\\s*28\\s*\\)",
            flags: "i",
          },
          { label: "RETURNING id", pattern: "RETURNING\\s+id", flags: "i" },
        ],
        hint: "Beberapa baris dipisah koma setelah VALUES.",
        local:
          "Jalankan di psql lalu SELECT * FROM pengguna; untuk melihat hasilnya.",
        explain:
          "INSERT banyak baris dalam satu query jauh lebih cepat daripada satu-satu dari aplikasi.",
      },
      points: [
        "Teks SQL memakai kutip tunggal",
        "VALUES bisa berisi banyak baris",
        "RETURNING mengambil id baru",
      ],
    },
    {
      title: "SELECT dan WHERE",
      intro: [
        "SELECT membaca data. Sebut kolom yang dibutuhkan, jangan selalu SELECT * di aplikasi nyata karena boros dan rapuh saat skema berubah.",
        "WHERE menyaring baris dengan kondisi. Operatornya: =, <>, <, >, <=, >=, AND, OR, LIKE untuk pola teks.",
      ],
      example: {
        lang: "sql",
        code: "SELECT id, nama, harga\nFROM produk\nWHERE harga < 100000 AND stok > 0;",
        note: "Hanya produk di bawah seratus ribu yang masih ada stoknya yang kembali.",
      },
      exercise: {
        kind: "check",
        lang: "sql",
        prompt:
          "Ambil kolom id, nama, dan email dari pengguna yang aktif dan berumur minimal 21 tahun.",
        starter: "SELECT ...\nFROM pengguna\nWHERE ...;",
        solution:
          "SELECT id, nama, email\nFROM pengguna\nWHERE aktif = true AND umur >= 21;",
        checks: [
          {
            label: "SELECT id, nama, email",
            pattern: "SELECT\\s+id\\s*,\\s*nama\\s*,\\s*email",
            flags: "i",
          },
          { label: "FROM pengguna", pattern: "FROM\\s+pengguna", flags: "i" },
          {
            label: "WHERE aktif = true",
            pattern: "aktif\\s*=\\s*true",
            flags: "i",
          },
          {
            label: "umur >= 21 dengan AND",
            pattern: "AND\\s+umur\\s*>=\\s*21",
            flags: "i",
          },
        ],
        hint: "Dua kondisi digabung dengan AND.",
        local: "Coba juga WHERE nama LIKE 'B%' untuk mencari nama berawalan B.",
        explain:
          "SELECT dengan WHERE adalah query yang paling sering ditulis backend developer, ribuan kali.",
      },
      points: [
        "Sebut kolom, hindari SELECT *",
        "WHERE menyaring baris",
        "AND dan OR menggabung kondisi",
      ],
    },
    {
      title: "ORDER BY, LIMIT, OFFSET",
      intro: [
        "Tanpa ORDER BY, urutan hasil tidak dijamin. Selalu urutkan bila urutan penting, misalnya produk termurah dulu.",
        "LIMIT membatasi jumlah baris, OFFSET melewati sejumlah baris. Kombinasinya adalah pagination di API.",
      ],
      example: {
        lang: "sql",
        code: "SELECT id, nama, harga\nFROM produk\nORDER BY harga ASC\nLIMIT 10 OFFSET 20;",
        note: "Ini halaman ketiga bila satu halaman berisi 10 produk: lewati 20, ambil 10 berikutnya.",
      },
      exercise: {
        kind: "check",
        lang: "sql",
        prompt:
          "Ambil id, nama, umur dari pengguna, urutkan umur dari yang tertua, tampilkan halaman kedua dengan 5 data per halaman.",
        starter:
          "SELECT id, nama, umur\nFROM pengguna\nORDER BY ...\nLIMIT ... OFFSET ...;",
        solution:
          "SELECT id, nama, umur\nFROM pengguna\nORDER BY umur DESC\nLIMIT 5 OFFSET 5;",
        checks: [
          {
            label: "ORDER BY umur DESC",
            pattern: "ORDER\\s+BY\\s+umur\\s+DESC",
            flags: "i",
          },
          { label: "LIMIT 5", pattern: "LIMIT\\s+5", flags: "i" },
          { label: "OFFSET 5", pattern: "OFFSET\\s+5", flags: "i" },
        ],
        hint: "Halaman kedua berarti melewati 5 data pertama. DESC artinya menurun, terbesar dulu.",
        local:
          "Masukkan 12 pengguna contoh lalu buktikan halaman 1, 2, 3 tidak tumpang tindih.",
        explain:
          "Pagination yang benar selalu butuh ORDER BY yang stabil, idealnya diakhiri id sebagai penentu seri.",
      },
      points: [
        "ORDER BY menjamin urutan",
        "LIMIT dan OFFSET untuk pagination",
        "ASC menaik, DESC menurun",
      ],
    },
    {
      title: "UPDATE dan DELETE yang aman",
      intro: [
        "UPDATE mengubah baris, DELETE menghapus baris. Keduanya tanpa WHERE akan mengenai semua baris di tabel.",
        "Kebiasaan aman: tulis WHERE dulu, jalankan SELECT dengan WHERE yang sama untuk memastikan baris yang kena, baru UPDATE atau DELETE.",
      ],
      example: {
        lang: "sql",
        code: "UPDATE produk\nSET harga = 90000, stok = stok - 1\nWHERE id = 42\nRETURNING id, harga, stok;",
        note: "stok = stok - 1 mengurangi stok secara atomik, aman dari dua request bersamaan yang saling menimpa.",
      },
      exercise: {
        kind: "check",
        lang: "sql",
        prompt:
          "Tulis dua query: (1) ubah email pengguna id 1 menjadi budi.baru@contoh.id, (2) hapus pengguna id 2. Keduanya wajib memakai WHERE id.",
        starter:
          "UPDATE pengguna SET ... WHERE ...;\nDELETE FROM pengguna WHERE ...;",
        solution:
          "UPDATE pengguna\nSET email = 'budi.baru@contoh.id'\nWHERE id = 1;\n\nDELETE FROM pengguna\nWHERE id = 2;",
        checks: [
          {
            label: "UPDATE email pengguna",
            pattern:
              "UPDATE\\s+pengguna\\s+SET\\s+email\\s*=\\s*'budi\\.baru@contoh\\.id'",
            flags: "i",
          },
          {
            label: "WHERE id = 1",
            pattern: "WHERE\\s+id\\s*=\\s*1",
            flags: "i",
          },
          {
            label: "DELETE FROM pengguna",
            pattern: "DELETE\\s+FROM\\s+pengguna",
            flags: "i",
          },
          {
            label: "WHERE id = 2",
            pattern: "WHERE\\s+id\\s*=\\s*2",
            flags: "i",
          },
        ],
        hint: "DELETE tidak menyebut kolom, langsung FROM nama tabel.",
        local:
          "Di psql, bungkus latihan berbahaya dengan BEGIN; lalu ROLLBACK; agar bisa dibatalkan.",
        explain:
          "Satu WHERE yang terlupa bisa mengubah atau menghapus seluruh tabel. Ini kecelakaan klasik yang harus dihindari.",
      },
      points: [
        "UPDATE dan DELETE wajib WHERE",
        "Cek dulu dengan SELECT",
        "RETURNING menunjukkan hasil perubahan",
      ],
    },
    {
      title: "Constraint: UNIQUE, CHECK, NOT NULL",
      intro: [
        "Constraint adalah aturan yang ditegakkan database sendiri, bukan hanya aplikasi. Email unik, harga tidak negatif, nama tidak kosong.",
        "Menaruh aturan di database adalah pertahanan terakhir saat ada bug atau jalur lain yang menulis data.",
      ],
      example: {
        lang: "sql",
        code: "CREATE TABLE produk (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  sku TEXT NOT NULL UNIQUE,\n  nama TEXT NOT NULL,\n  harga INTEGER NOT NULL CHECK (harga >= 0)\n);",
        note: "Insert sku yang sama dua kali akan ditolak database, walaupun aplikasi lupa memeriksa.",
      },
      exercise: {
        kind: "check",
        lang: "sql",
        prompt:
          "Buat tabel akun dengan: id primary key otomatis, email TEXT NOT NULL UNIQUE, saldo INTEGER NOT NULL DEFAULT 0 dengan CHECK saldo >= 0.",
        starter: "CREATE TABLE akun (\n  ...\n);",
        solution:
          "CREATE TABLE akun (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  email TEXT NOT NULL UNIQUE,\n  saldo INTEGER NOT NULL DEFAULT 0 CHECK (saldo >= 0)\n);",
        checks: [
          {
            label: "email UNIQUE",
            pattern: "email\\s+TEXT\\s+NOT\\s+NULL\\s+UNIQUE",
            flags: "i",
          },
          {
            label: "saldo DEFAULT 0",
            pattern: "saldo\\s+INTEGER[^,]*DEFAULT\\s+0",
            flags: "i",
          },
          {
            label: "CHECK saldo >= 0",
            pattern: "CHECK\\s*\\(\\s*saldo\\s*>=\\s*0\\s*\\)",
            flags: "i",
          },
        ],
        hint: "UNIQUE ditulis setelah tipe dan NOT NULL pada kolom yang sama.",
        local:
          "Coba insert email yang sama dua kali dan baca pesan error dari PostgreSQL.",
        explain:
          "Constraint membuat data mustahil rusak, bukan sekadar diharapkan benar.",
      },
      points: [
        "UNIQUE mencegah duplikat",
        "CHECK menegakkan aturan nilai",
        "Aturan di database adalah pertahanan terakhir",
      ],
    },
    {
      title: "Relasi dan JOIN",
      intro: [
        "Data dipecah ke banyak tabel agar tidak berulang. Tabel pesanan menyimpan pengguna_id yang menunjuk ke pengguna, ini foreign key.",
        "JOIN menggabungkan baris dari dua tabel berdasarkan hubungan itu saat membaca.",
      ],
      example: {
        lang: "sql",
        code: "SELECT p.id, u.nama, p.total\nFROM pesanan p\nJOIN pengguna u ON u.id = p.pengguna_id\nWHERE p.status = 'selesai';",
        note: "Alias p dan u membuat query pendek. ON menjelaskan cara kedua tabel berhubungan.",
      },
      exercise: {
        kind: "check",
        lang: "sql",
        prompt:
          "Ambil id pesanan, nama pengguna, dan total dari tabel pesanan yang digabung ke pengguna lewat pengguna_id, hanya pesanan berstatus 'dibayar'.",
        starter:
          "SELECT p.id, u.nama, p.total\nFROM pesanan p\nJOIN ...\nWHERE ...;",
        solution:
          "SELECT p.id, u.nama, p.total\nFROM pesanan p\nJOIN pengguna u ON u.id = p.pengguna_id\nWHERE p.status = 'dibayar';",
        checks: [
          {
            label: "JOIN pengguna",
            pattern: "JOIN\\s+pengguna\\s+u",
            flags: "i",
          },
          {
            label: "ON u.id = p.pengguna_id",
            pattern: "ON\\s+u\\.id\\s*=\\s*p\\.pengguna_id",
            flags: "i",
          },
          {
            label: "WHERE status dibayar",
            pattern: "WHERE\\s+p\\.status\\s*=\\s*'dibayar'",
            flags: "i",
          },
        ],
        hint: "Foreign key di pesanan menunjuk primary key di pengguna.",
        local:
          "Buat kedua tabel di psql, isi data, dan jalankan query ini sampai hasilnya masuk akal.",
        explain:
          "JOIN adalah jantung database relasional. Hampir semua laporan dan halaman detail memakainya.",
      },
      points: [
        "Foreign key menunjuk primary key tabel lain",
        "JOIN menggabungkan saat membaca",
        "Alias membuat query ringkas",
      ],
    },
    {
      title: "Agregasi: COUNT, SUM, GROUP BY",
      intro: [
        "Fungsi agregat merangkum banyak baris jadi satu angka: COUNT menghitung, SUM menjumlah, AVG rata-rata, MAX dan MIN nilai ekstrem.",
        "GROUP BY membuat rangkuman per kelompok, misalnya total penjualan per status. HAVING menyaring hasil kelompok.",
      ],
      example: {
        lang: "sql",
        code: "SELECT status, COUNT(*) AS jumlah, SUM(total) AS pendapatan\nFROM pesanan\nGROUP BY status\nORDER BY pendapatan DESC;",
        note: "AS memberi nama kolom hasil. Setiap status jadi satu baris rangkuman.",
      },
      exercise: {
        kind: "check",
        lang: "sql",
        prompt:
          "Hitung jumlah pesanan dan total pendapatan per pengguna_id dari tabel pesanan, hanya kelompok dengan lebih dari 3 pesanan, urutkan pendapatan terbesar dulu.",
        starter:
          "SELECT pengguna_id, COUNT(*) AS jumlah, SUM(total) AS pendapatan\nFROM pesanan\nGROUP BY ...\nHAVING ...\nORDER BY ...;",
        solution:
          "SELECT pengguna_id, COUNT(*) AS jumlah, SUM(total) AS pendapatan\nFROM pesanan\nGROUP BY pengguna_id\nHAVING COUNT(*) > 3\nORDER BY pendapatan DESC;",
        checks: [
          {
            label: "COUNT dan SUM",
            pattern:
              "COUNT\\s*\\(\\s*\\*\\s*\\)[\\s\\S]*SUM\\s*\\(\\s*total\\s*\\)",
            flags: "i",
          },
          {
            label: "GROUP BY pengguna_id",
            pattern: "GROUP\\s+BY\\s+pengguna_id",
            flags: "i",
          },
          {
            label: "HAVING COUNT(*) > 3",
            pattern: "HAVING\\s+COUNT\\s*\\(\\s*\\*\\s*\\)\\s*>\\s*3",
            flags: "i",
          },
          {
            label: "ORDER BY pendapatan DESC",
            pattern: "ORDER\\s+BY\\s+pendapatan\\s+DESC",
            flags: "i",
          },
        ],
        hint: "WHERE menyaring baris sebelum dikelompokkan, HAVING menyaring kelompok sesudahnya.",
        local:
          "Buat data pesanan contoh dan bandingkan hasil GROUP BY dengan hitungan manualmu.",
        explain:
          "Agregasi mengubah data mentah jadi angka bisnis: pendapatan, pengguna teraktif, produk terlaris.",
      },
      points: [
        "COUNT, SUM, AVG merangkum baris",
        "GROUP BY rangkuman per kelompok",
        "HAVING menyaring kelompok",
      ],
    },
  ],
  final: {
    title: "Ujian praktik: skema toko mini",
    intro:
      "Rancang dua tabel yang berhubungan, isi data, lalu baca dengan JOIN.",
    kind: "check",
    lang: "sql",
    prompt:
      "Tulis SQL lengkap: (1) tabel pengguna dengan id primary key otomatis, nama TEXT NOT NULL, email TEXT NOT NULL UNIQUE. (2) tabel pesanan dengan id primary key otomatis, pengguna_id BIGINT NOT NULL REFERENCES pengguna(id), total INTEGER NOT NULL CHECK (total >= 0), status TEXT NOT NULL DEFAULT 'baru'. (3) INSERT satu pengguna Budi budi@contoh.id. (4) SELECT nama pengguna dan total pesanan dengan JOIN.",
    starter:
      "CREATE TABLE pengguna (...);\nCREATE TABLE pesanan (...);\nINSERT INTO pengguna ...;\nSELECT ... JOIN ...;",
    solution:
      "CREATE TABLE pengguna (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  nama TEXT NOT NULL,\n  email TEXT NOT NULL UNIQUE\n);\n\nCREATE TABLE pesanan (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  pengguna_id BIGINT NOT NULL REFERENCES pengguna(id),\n  total INTEGER NOT NULL CHECK (total >= 0),\n  status TEXT NOT NULL DEFAULT 'baru'\n);\n\nINSERT INTO pengguna (nama, email)\nVALUES ('Budi', 'budi@contoh.id');\n\nSELECT u.nama, p.total\nFROM pesanan p\nJOIN pengguna u ON u.id = p.pengguna_id;",
    checks: [
      {
        label: "Tabel pengguna dengan email UNIQUE",
        pattern:
          "CREATE\\s+TABLE\\s+pengguna[\\s\\S]*email\\s+TEXT\\s+NOT\\s+NULL\\s+UNIQUE",
        flags: "i",
      },
      {
        label: "Foreign key REFERENCES pengguna(id)",
        pattern:
          "pengguna_id\\s+BIGINT\\s+NOT\\s+NULL\\s+REFERENCES\\s+pengguna\\s*\\(\\s*id\\s*\\)",
        flags: "i",
      },
      {
        label: "CHECK total >= 0",
        pattern: "CHECK\\s*\\(\\s*total\\s*>=\\s*0\\s*\\)",
        flags: "i",
      },
      {
        label: "INSERT pengguna Budi",
        pattern: "INSERT\\s+INTO\\s+pengguna[\\s\\S]*'Budi'",
        flags: "i",
      },
      {
        label: "SELECT dengan JOIN",
        pattern:
          "SELECT[\\s\\S]*JOIN\\s+pengguna\\s+u\\s+ON\\s+u\\.id\\s*=\\s*p\\.pengguna_id",
        flags: "i",
      },
    ],
    hint: "REFERENCES ditulis di kolom foreign key, menunjuk tabel dan kolom tujuannya.",
    local:
      "Jalankan seluruh SQL ini di PostgreSQL komputermu dari atas ke bawah tanpa error.",
    explain:
      "Kamu baru saja merancang fondasi data aplikasi toko: identitas, relasi, dan aturan integritasnya.",
  },
}

export const DESAIN_REST: BeCourse = {
  slug: "desain-rest-api",
  title: "Desain REST API",
  group: "fondasi",
  level: "Dasar",
  desc: "Resource, CRUD, format response dan error, pagination, versioning, dan auth header yang konsisten.",
  refs: [MDN_OVERVIEW, MDN_MESSAGES],
  lessons: [
    {
      title: "Resource dan URL yang bersih",
      intro: [
        "REST menamai benda, bukan aksi. URL berisi kata benda jamak: /produk, /pesanan, /pengguna. Aksi dinyatakan method HTTP.",
        "Hindari URL seperti /ambilProduk atau /produk/hapus/42. Itu mencampur aksi ke alamat dan sulit ditebak polanya.",
      ],
      example: {
        lang: "http",
        code: "GET /produk\nGET /produk/42\nGET /pengguna/7/pesanan\nGET /pesanan/100/item",
        note: "Resource bersarang menunjukkan hubungan: pesanan milik pengguna 7, item di dalam pesanan 100.",
      },
      exercise: {
        kind: "check",
        lang: "http",
        prompt:
          "Tulis empat URL resource yang benar, satu per baris dengan method GET: daftar kategori, detail kategori 3, daftar produk dalam kategori 3, dan detail ulasan 9 pada produk 42.",
        starter: "GET /kategori\n...",
        solution:
          "GET /kategori\nGET /kategori/3\nGET /kategori/3/produk\nGET /produk/42/ulasan/9",
        checks: [
          { label: "GET /kategori", pattern: "GET\\s+/kategori(?!/)" },
          { label: "GET /kategori/3", pattern: "GET\\s+/kategori/3(?!/)" },
          {
            label: "GET /kategori/3/produk",
            pattern: "GET\\s+/kategori/3/produk",
          },
          {
            label: "GET /produk/42/ulasan/9",
            pattern: "GET\\s+/produk/42/ulasan/9",
          },
        ],
        hint: "Semua kata benda jamak, id mengikuti bendanya.",
        local:
          "Lihat API publik yang kamu pakai dan nilai URL-nya: benda atau aksi?",
        explain:
          "URL yang konsisten membuat API bisa ditebak. Pengembang lain langsung paham tanpa membaca dokumentasi panjang.",
      },
      points: [
        "URL kata benda jamak",
        "Method menyatakan aksi",
        "Sarang menunjukkan hubungan",
      ],
    },
    {
      title: "CRUD dan status code yang tepat",
      intro: [
        "Setiap operasi CRUD punya pasangan method dan status sukses: buat 201, baca dan ubah 200, hapus 204 tanpa body.",
        "204 No Content artinya berhasil dan tidak ada yang perlu dikembalikan. Client cukup tahu penghapusan sukses.",
      ],
      example: {
        lang: "http",
        code: "POST   /produk      -> 201 Created\nGET    /produk/42   -> 200 OK\nPATCH  /produk/42   -> 200 OK\nDELETE /produk/42   -> 204 No Content",
        note: "Pola ini sama di hampir semua API REST yang baik. Konsistensi adalah fitur.",
      },
      exercise: {
        kind: "check",
        lang: "http",
        prompt:
          "Tulis empat baris pasangan endpoint dan status sukses untuk resource ulasan, format: METHOD /path -> KODE Nama. Buat ulasan, baca detail ulasan 9, ubah ulasan 9, hapus ulasan 9.",
        starter: "POST /ulasan -> ...\n...",
        solution:
          "POST /ulasan -> 201 Created\nGET /ulasan/9 -> 200 OK\nPATCH /ulasan/9 -> 200 OK\nDELETE /ulasan/9 -> 204 No Content",
        checks: [
          {
            label: "POST 201 Created",
            pattern: "POST\\s+/ulasan\\s*->\\s*201\\s+Created",
          },
          {
            label: "GET 200 OK",
            pattern: "GET\\s+/ulasan/9\\s*->\\s*200\\s+OK",
          },
          {
            label: "PATCH 200 OK",
            pattern: "PATCH\\s+/ulasan/9\\s*->\\s*200\\s+OK",
          },
          {
            label: "DELETE 204 No Content",
            pattern: "DELETE\\s+/ulasan/9\\s*->\\s*204\\s+No Content",
          },
        ],
        hint: "Hapus yang berhasil dan tanpa body memakai 204.",
        local:
          "Uji API contoh dengan curl -i dan cocokkan statusnya dengan pola ini.",
        explain:
          "Status yang tepat membuat client tidak perlu menebak apakah operasi berhasil.",
      },
      points: [
        "Buat 201, baca dan ubah 200",
        "Hapus 204 tanpa body",
        "Konsistensi di semua resource",
      ],
    },
    {
      title: "Format response yang konsisten",
      intro: [
        "Response yang konsisten memudahkan frontend: data utama selalu di field data, info tambahan seperti pagination di meta.",
        "Untuk satu resource, data berisi object. Untuk daftar, data berisi array dan meta berisi page, limit, total.",
      ],
      example: {
        lang: "json",
        code: '{\n  "data": [\n    { "id": 42, "nama": "Kopi Arabika", "harga": 85000 }\n  ],\n  "meta": { "page": 1, "limit": 10, "total": 57 }\n}',
        note: "Frontend selalu membaca data dan meta dengan cara yang sama di semua endpoint list.",
      },
      exercise: {
        kind: "check",
        lang: "json",
        prompt:
          'Tulis response JSON daftar pesanan: data array berisi satu pesanan id 100 total 170000 status "dibayar", meta page 2 limit 5 total 23.',
        starter: '{\n  "data": [...],\n  "meta": {...}\n}',
        solution:
          '{\n  "data": [\n    { "id": 100, "total": 170000, "status": "dibayar" }\n  ],\n  "meta": { "page": 2, "limit": 5, "total": 23 }\n}',
        checks: [
          {
            label: "data array berisi pesanan 100",
            pattern: '"data"\\s*:\\s*\\[[\\s\\S]*"id"\\s*:\\s*100',
          },
          {
            label: "total 170000 dan status dibayar",
            pattern:
              '"total"\\s*:\\s*170000[\\s\\S]*"status"\\s*:\\s*"dibayar"',
          },
          {
            label: "meta page 2 limit 5 total 23",
            pattern:
              '"meta"\\s*:\\s*\\{[^}]*"page"\\s*:\\s*2[^}]*"limit"\\s*:\\s*5[^}]*"total"\\s*:\\s*23',
          },
        ],
        hint: "data untuk isi, meta untuk info pagination.",
        local:
          "Terapkan format ini pada API pertamamu nanti dan jangan berubah-ubah antar endpoint.",
        explain:
          "Satu format untuk semua endpoint menghemat banyak kode frontend dan mengurangi bug integrasi.",
      },
      points: [
        "data berisi isi utama",
        "meta berisi pagination",
        "Format sama di semua endpoint",
      ],
    },
    {
      title: "Format error yang membantu",
      intro: [
        "Error yang baik memberi tahu apa yang salah dan di field mana. Status 400 untuk request rusak, 422 untuk data tidak valid, 404 untuk tidak ditemukan.",
        "Sertakan code yang stabil untuk dibaca program dan message yang enak dibaca manusia. Jangan bocorkan stack trace ke client.",
      ],
      example: {
        lang: "json",
        code: '{\n  "error": {\n    "code": "VALIDATION_ERROR",\n    "message": "Data tidak valid",\n    "details": [\n      { "field": "email", "message": "Format email tidak benar" }\n    ]\n  }\n}',
        note: "Frontend bisa menandai field email yang salah persis di formulir, bukan hanya menampilkan pesan umum.",
      },
      exercise: {
        kind: "check",
        lang: "json",
        prompt:
          'Tulis body error untuk validasi gagal: error.code "VALIDATION_ERROR", error.message "Data tidak valid", details array berisi satu item field "harga" message "Harga tidak boleh negatif".',
        starter: '{\n  "error": {\n    ...\n  }\n}',
        solution:
          '{\n  "error": {\n    "code": "VALIDATION_ERROR",\n    "message": "Data tidak valid",\n    "details": [\n      { "field": "harga", "message": "Harga tidak boleh negatif" }\n    ]\n  }\n}',
        checks: [
          {
            label: "code VALIDATION_ERROR",
            pattern: '"code"\\s*:\\s*"VALIDATION_ERROR"',
          },
          {
            label: "message Data tidak valid",
            pattern: '"message"\\s*:\\s*"Data tidak valid"',
          },
          {
            label: "details field harga",
            pattern: '"details"\\s*:\\s*\\[[\\s\\S]*"field"\\s*:\\s*"harga"',
          },
          {
            label: "message harga negatif",
            pattern: '"message"\\s*:\\s*"Harga tidak boleh negatif"',
          },
        ],
        hint: "details adalah array agar banyak field bisa dilaporkan sekaligus.",
        local:
          "Kirim data invalid ke API yang kamu buat nanti dan pastikan errornya sejelas ini.",
        explain:
          "Error yang jelas mempercepat debugging frontend dan membuat API terasa profesional.",
      },
      points: [
        "code stabil untuk program",
        "message untuk manusia",
        "details per field, tanpa stack trace",
      ],
    },
    {
      title: "Pagination, filtering, sorting",
      intro: [
        "Endpoint list wajib punya pagination. Tanpa itu, satu request bisa menarik sejuta baris dan melumpuhkan server.",
        "Pola query yang umum: page dan limit untuk halaman, filter seperti status dan kategori, sort untuk urutan, q untuk pencarian.",
      ],
      example: {
        lang: "http",
        code: "GET /produk?kategori=minuman&q=kopi&sort=harga_asc&page=2&limit=20 HTTP/1.1",
        note: "Semua opsi list lewat query string. Batasi limit maksimum di server, misalnya 100.",
      },
      exercise: {
        kind: "check",
        lang: "http",
        prompt:
          "Tulis request line daftar pesanan: filter status dibayar, urutkan terbaru dulu dengan sort=dibuat_desc, halaman 1, 10 per halaman.",
        starter: "GET /pesanan?... HTTP/1.1",
        solution:
          "GET /pesanan?status=dibayar&sort=dibuat_desc&page=1&limit=10 HTTP/1.1",
        checks: [
          { label: "status=dibayar", pattern: "[?&]status=dibayar" },
          { label: "sort=dibuat_desc", pattern: "[?&]sort=dibuat_desc" },
          { label: "page=1", pattern: "[?&]page=1" },
          { label: "limit=10", pattern: "[?&]limit=10" },
        ],
        hint: "Nama parameter yang jelas lebih baik daripada singkatan misterius.",
        local:
          "Rancang query untuk halaman produk toko online favoritmu, tulis semua parameternya.",
        explain:
          "Pagination, filter, dan sort adalah trio yang selalu diminta frontend pada endpoint list.",
      },
      points: [
        "List wajib pagination",
        "Batasi limit maksimum",
        "Filter dan sort lewat query",
      ],
    },
    {
      title: "Versioning API",
      intro: [
        "API yang sudah dipakai client tidak boleh berubah sembarangan. Versioning memberi jalan keluar saat format harus berubah.",
        "Cara paling umum dan jelas: prefix versi di URL, misalnya /api/v1/produk. Versi lama tetap jalan selama masa transisi.",
      ],
      example: {
        lang: "http",
        code: "GET /api/v1/produk HTTP/1.1\nGET /api/v2/produk HTTP/1.1",
        note: "v2 bisa mengubah format response tanpa merusak aplikasi lama yang masih memakai v1.",
      },
      exercise: {
        kind: "check",
        lang: "http",
        prompt:
          "Tulis dua request line: daftar produk versi 1 dan detail produk 42 versi 2, keduanya di bawah prefix /api.",
        starter: "GET /api/v1/...\nGET /api/v2/...",
        solution: "GET /api/v1/produk HTTP/1.1\nGET /api/v2/produk/42 HTTP/1.1",
        checks: [
          {
            label: "GET /api/v1/produk",
            pattern: "GET\\s+/api/v1/produk\\s+HTTP/1\\.1",
          },
          {
            label: "GET /api/v2/produk/42",
            pattern: "GET\\s+/api/v2/produk/42\\s+HTTP/1\\.1",
          },
        ],
        hint: "Versi ditaruh sebelum nama resource.",
        local:
          "Perhatikan URL API publik yang kamu kenal, hampir semuanya memakai /v1 atau sejenisnya.",
        explain:
          "Versioning sejak awal jauh lebih murah daripada memaksa semua client berubah bersamaan.",
      },
      points: [
        "Prefix /api/v1 paling umum",
        "Versi lama tetap jalan saat transisi",
        "Perubahan format butuh versi baru",
      ],
    },
    {
      title: "Auth header: Bearer token",
      intro: [
        "Endpoint yang butuh login memeriksa header Authorization: Bearer TOKEN. Tanpa token balas 401, token valid tapi hak kurang balas 403.",
        "Token tidak boleh ditaruh di URL karena URL tercatat di log dan riwayat browser.",
      ],
      example: {
        lang: "http",
        code: "GET /api/v1/profil HTTP/1.1\nHost: toko.contoh.id\nAuthorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
        note: "Token contoh dipotong. Di dunia nyata token JWT panjang dan ditandatangani server.",
      },
      exercise: {
        kind: "check",
        lang: "http",
        prompt:
          "Tulis request GET /api/v1/pesanan/saya ke toko.contoh.id dengan Authorization Bearer token-xyz dan Accept application/json.",
        starter: "GET /api/v1/pesanan/saya HTTP/1.1\n...",
        solution:
          "GET /api/v1/pesanan/saya HTTP/1.1\nHost: toko.contoh.id\nAuthorization: Bearer token-xyz\nAccept: application/json",
        checks: [
          {
            label: "Request line benar",
            pattern: "GET\\s+/api/v1/pesanan/saya\\s+HTTP/1\\.1",
          },
          {
            label: "Authorization Bearer token-xyz",
            pattern: "Authorization:\\s*Bearer\\s+token-xyz",
          },
          {
            label: "Accept application/json",
            pattern: "Accept:\\s*application/json",
          },
        ],
        hint: "Token selalu di header, tidak pernah di query string.",
        local:
          'Uji endpoint ber-token dengan curl -H "Authorization: Bearer TOKEN" dan tanpa header itu, bandingkan statusnya.',
        explain:
          "401 dan 403 yang dibedakan dengan benar membantu client tahu harus login ulang atau berhenti mencoba.",
      },
      points: [
        "Bearer token di header Authorization",
        "401 belum login, 403 hak kurang",
        "Token tidak di URL",
      ],
    },
    {
      title: "Idempotency: aman diulang",
      intro: [
        "Request idempotent menghasilkan keadaan akhir yang sama walau diulang. GET, PUT, DELETE idempotent. POST umumnya tidak: dua kali POST membuat dua pesanan.",
        "Untuk POST penting seperti pembayaran, client mengirim Idempotency-Key unik. Server mengingat kunci itu dan tidak memproses ulang.",
      ],
      example: {
        lang: "http",
        code: 'POST /api/v1/pembayaran HTTP/1.1\nIdempotency-Key: 9f2c1a7e-3b4d-4e5f-8a9b-0c1d2e3f4a5b\nContent-Type: application/json\n\n{"pesananId": 100, "jumlah": 170000}',
        note: "Jaringan putus lalu client mengulang dengan kunci sama: server mengembalikan hasil pertama, bukan menagih dua kali.",
      },
      exercise: {
        kind: "check",
        lang: "http",
        prompt:
          "Tulis request POST /api/v1/pesanan dengan header Idempotency-Key kunci-123, Content-Type JSON, dan body produkId 42 jumlah 1.",
        starter: "POST /api/v1/pesanan HTTP/1.1\nIdempotency-Key: ...\n...",
        solution:
          'POST /api/v1/pesanan HTTP/1.1\nIdempotency-Key: kunci-123\nContent-Type: application/json\n\n{"produkId": 42, "jumlah": 1}',
        checks: [
          {
            label: "POST /api/v1/pesanan",
            pattern: "POST\\s+/api/v1/pesanan\\s+HTTP/1\\.1",
          },
          {
            label: "Idempotency-Key kunci-123",
            pattern: "Idempotency-Key:\\s*kunci-123",
          },
          {
            label: "Body produkId 42 jumlah 1",
            pattern: '"produkId"\\s*:\\s*42[\\s\\S]*"jumlah"\\s*:\\s*1',
          },
        ],
        hint: "Kunci dibuat client sekali per operasi, dipakai ulang saat retry.",
        local:
          "Pikirkan tombol bayar yang diklik dua kali. Di mana idempotency menyelamatkanmu?",
        explain:
          "Idempotency adalah pembeda API mainan dan API yang berani menangani uang sungguhan.",
      },
      points: [
        "GET, PUT, DELETE idempotent",
        "POST pembayaran butuh Idempotency-Key",
        "Retry jaringan tidak boleh menggandakan data",
      ],
    },
  ],
  final: {
    title: "Ujian praktik: desain endpoint pesanan",
    intro:
      "Rancang satu resource lengkap dengan konvensi yang sudah dipelajari.",
    kind: "check",
    lang: "http",
    prompt:
      'Tulis desain API pesanan versi 1: (1) lima baris endpoint CRUD dengan status suksesnya, format METHOD /api/v1/pesanan... -> KODE. (2) Contoh response sukses membuat pesanan: JSON data berisi id 100, total 170000, status "baru".',
    starter:
      'POST /api/v1/pesanan -> ...\nGET /api/v1/pesanan -> ...\n...\n\n{\n  "data": {...}\n}',
    solution:
      'POST /api/v1/pesanan -> 201 Created\nGET /api/v1/pesanan -> 200 OK\nGET /api/v1/pesanan/100 -> 200 OK\nPATCH /api/v1/pesanan/100 -> 200 OK\nDELETE /api/v1/pesanan/100 -> 204 No Content\n\n{\n  "data": { "id": 100, "total": 170000, "status": "baru" }\n}',
    checks: [
      { label: "POST 201", pattern: "POST\\s+/api/v1/pesanan\\s*->\\s*201" },
      { label: "GET list 200", pattern: "GET\\s+/api/v1/pesanan\\s*->\\s*200" },
      {
        label: "GET detail 200",
        pattern: "GET\\s+/api/v1/pesanan/100\\s*->\\s*200",
      },
      {
        label: "PATCH 200",
        pattern: "PATCH\\s+/api/v1/pesanan/100\\s*->\\s*200",
      },
      {
        label: "DELETE 204",
        pattern: "DELETE\\s+/api/v1/pesanan/100\\s*->\\s*204",
      },
      {
        label: "Response data pesanan",
        pattern:
          '"data"\\s*:\\s*\\{[^}]*"id"\\s*:\\s*100[^}]*"status"\\s*:\\s*"baru"',
      },
    ],
    hint: "Semua endpoint di bawah /api/v1, status mengikuti pola CRUD.",
    local:
      "Tulis desain yang sama untuk resource produk di catatanmu tanpa melihat contoh.",
    explain:
      "Desain ini siap diimplementasikan di Gin maupun NestJS pada fase berikutnya.",
  },
}

const GO_TOUR: [string, string] = [
  "A Tour of Go, tutorial resmi Go",
  "https://go.dev/tour/list",
]
const TS_HANDBOOK: [string, string] = [
  "TypeScript Handbook, dokumentasi resmi",
  "https://www.typescriptlang.org/docs/handbook/",
]

export const GO_DARI_NOL: BeCourse = {
  slug: "go-dari-nol",
  title: "Go dari Nol",
  group: "go",
  level: "Pemula",
  desc: "Sintaks Go dari program pertama sampai struct dan method. Latihan dicek otomatis, jalankan juga di komputermu dengan go run.",
  refs: [GO_TOUR],
  lessons: [
    {
      title: "Program pertama: package main",
      intro: [
        "Program Go yang bisa dijalankan berada di package main dan mulai dari func main. Package fmt dipakai untuk mencetak teks.",
        "Simpan sebagai main.go lalu jalankan dengan go run main.go. Kurung kurawal pembuka harus sebaris dengan func.",
      ],
      example: {
        lang: "go",
        code: 'package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Halo, backend!")\n}',
        note: "fmt.Println mencetak teks lalu pindah baris. Titik koma tidak wajib di Go.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt:
          'Tulis program Go lengkap yang mencetak dua baris: "Halo, Go!" lalu "Siap jadi backend developer".',
        starter:
          'package main\n\nimport "fmt"\n\nfunc main() {\n\t// cetak dua baris di sini\n}',
        solution:
          'package main\n\nimport "fmt"\n\nfunc main() {\n\tfmt.Println("Halo, Go!")\n\tfmt.Println("Siap jadi backend developer")\n}',
        checks: [
          { label: "package main", pattern: "package\\s+main" },
          { label: "import fmt", pattern: 'import\\s+"fmt"' },
          { label: "func main", pattern: "func\\s+main\\s*\\(\\s*\\)" },
          {
            label: "Cetak Halo, Go!",
            pattern: 'fmt\\.Println\\(\\s*"Halo, Go!"\\s*\\)',
          },
          {
            label: "Cetak baris kedua",
            pattern: 'fmt\\.Println\\(\\s*"Siap jadi backend developer"\\s*\\)',
          },
        ],
        hint: "Setiap baris dicetak dengan fmt.Println sendiri.",
        local:
          "Install Go dari go.dev, simpan sebagai main.go, jalankan: go run main.go",
        explain:
          "Struktur package, import, func main ini akan kamu lihat di setiap program Go.",
      },
      points: [
        "package main dan func main titik mulai",
        "fmt.Println mencetak baris",
        "go run menjalankan program",
      ],
    },
    {
      title: "Variabel, tipe, dan const",
      intro: [
        "Go bertipe statis: setiap variabel punya tipe yang jelas. Tanda := membuat variabel baru dan Go menebak tipenya dari nilai.",
        "const untuk nilai tetap yang tidak boleh berubah, misalnya nama aplikasi atau batas maksimum.",
      ],
      example: {
        lang: "go",
        code: 'nama := "Budi"\numur := 25\ntinggi := 170.5\naktif := true\nconst MaksStok = 1000\nfmt.Println(nama, umur, tinggi, aktif, MaksStok)',
        note: "umur ditebak int, tinggi float64, aktif bool. Variabel yang dibuat tapi tidak dipakai membuat Go menolak compile.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt:
          'Di dalam func main, buat variabel produk berisi "Kopi Arabika", harga 85000, stok 12, dan const PajakPersen bernilai 11. Cetak semuanya dengan satu fmt.Println.',
        starter:
          'package main\n\nimport "fmt"\n\nfunc main() {\n\tproduk := ...\n\t// lengkapi\n}',
        solution:
          'package main\n\nimport "fmt"\n\nfunc main() {\n\tproduk := "Kopi Arabika"\n\tharga := 85000\n\tstok := 12\n\tconst PajakPersen = 11\n\tfmt.Println(produk, harga, stok, PajakPersen)\n}',
        checks: [
          {
            label: "produk Kopi Arabika",
            pattern: 'produk\\s*:=\\s*"Kopi Arabika"',
          },
          { label: "harga 85000", pattern: "harga\\s*:=\\s*85000" },
          { label: "stok 12", pattern: "stok\\s*:=\\s*12" },
          {
            label: "const PajakPersen 11",
            pattern: "const\\s+PajakPersen\\s*=\\s*11",
          },
          {
            label: "Cetak semua variabel",
            pattern:
              "fmt\\.Println\\(\\s*produk\\s*,\\s*harga\\s*,\\s*stok\\s*,\\s*PajakPersen\\s*\\)",
          },
        ],
        hint: "const memakai tanda =, bukan :=",
        local:
          "Jalankan dengan go run main.go dan coba ubah harga jadi teks untuk melihat error tipenya.",
        explain:
          "Tipe yang jelas sejak awal membuat banyak bug tertangkap saat compile, bukan saat aplikasi jalan.",
      },
      points: [
        ":= membuat variabel dengan tipe tebakan",
        "const tidak bisa diubah",
        "Variabel tidak terpakai adalah error",
      ],
    },
    {
      title: "if, else, dan switch",
      intro: [
        "if di Go tidak memakai kurung di kondisi, tapi kurung kurawal wajib. Kondisi harus boolean, tidak ada nilai truthy seperti di JavaScript.",
        "switch cocok untuk banyak cabang dari satu nilai, dan tidak butuh break di tiap case.",
      ],
      example: {
        lang: "go",
        code: 'stok := 0\nif stok > 0 {\n\tfmt.Println("Tersedia")\n} else {\n\tfmt.Println("Habis")\n}\n\nstatus := "dibayar"\nswitch status {\ncase "baru":\n\tfmt.Println("Menunggu pembayaran")\ncase "dibayar":\n\tfmt.Println("Siap dikirim")\ndefault:\n\tfmt.Println("Status tidak dikenal")\n}',
        note: "else harus sebaris dengan kurung kurawal penutup if. Ini aturan format Go, dibantu gofmt.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt:
          'Buat variabel umur bernilai 20. Jika umur >= 17 cetak "Boleh daftar", selain itu cetak "Belum cukup umur". Lalu switch pada variabel peran bernilai "admin": case admin cetak "Akses penuh", default cetak "Akses terbatas".',
        starter:
          'package main\n\nimport "fmt"\n\nfunc main() {\n\tumur := 20\n\t// if else di sini\n\tperan := "admin"\n\t// switch di sini\n}',
        solution:
          'package main\n\nimport "fmt"\n\nfunc main() {\n\tumur := 20\n\tif umur >= 17 {\n\t\tfmt.Println("Boleh daftar")\n\t} else {\n\t\tfmt.Println("Belum cukup umur")\n\t}\n\tperan := "admin"\n\tswitch peran {\n\tcase "admin":\n\t\tfmt.Println("Akses penuh")\n\tdefault:\n\t\tfmt.Println("Akses terbatas")\n\t}\n}',
        checks: [
          { label: "if umur >= 17", pattern: "if\\s+umur\\s*>=\\s*17\\s*\\{" },
          { label: "Cetak Boleh daftar", pattern: '"Boleh daftar"' },
          {
            label: "else Belum cukup umur",
            pattern: 'else\\s*\\{[\\s\\S]*"Belum cukup umur"',
          },
          {
            label: "switch peran case admin",
            pattern: 'switch\\s+peran\\s*\\{[\\s\\S]*case\\s+"admin"\\s*:',
          },
          {
            label: "default Akses terbatas",
            pattern: 'default\\s*:[\\s\\S]*"Akses terbatas"',
          },
        ],
        hint: "case diakhiri titik dua, bukan kurung kurawal.",
        local:
          'Ubah umur jadi 15 dan peran jadi "tamu", jalankan lagi, perhatikan cabang yang berubah.',
        explain:
          "Percabangan seperti ini adalah logika bisnis paling dasar: cek stok, cek hak akses, cek status.",
      },
      points: [
        "Kondisi if harus boolean",
        "switch tanpa break",
        "gofmt merapikan format otomatis",
      ],
    },
    {
      title: "for loop dan range",
      intro: [
        "Go hanya punya satu kata loop: for. Bentuknya bisa seperti while, bisa tiga bagian, bisa range untuk mengitari slice dan map.",
        "range memberi index dan nilai. Pakai _ bila index tidak dibutuhkan.",
      ],
      example: {
        lang: "go",
        code: 'total := 0\nfor i := 1; i <= 5; i++ {\n\ttotal += i\n}\nfmt.Println(total) // 15\n\nbuah := []string{"apel", "mangga"}\nfor _, b := range buah {\n\tfmt.Println(b)\n}',
        note: "total += i sama dengan total = total + i. Loop tiga bagian: awal, kondisi, langkah.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt:
          "Hitung jumlah angka 1 sampai 10 dengan for loop ke variabel total, lalu cetak total. Hasilnya harus 55 bila dijalankan.",
        starter:
          'package main\n\nimport "fmt"\n\nfunc main() {\n\ttotal := 0\n\tfor ... {\n\t\ttotal += i\n\t}\n\tfmt.Println(total)\n}',
        solution:
          'package main\n\nimport "fmt"\n\nfunc main() {\n\ttotal := 0\n\tfor i := 1; i <= 10; i++ {\n\t\ttotal += i\n\t}\n\tfmt.Println(total)\n}',
        checks: [
          {
            label: "for i dari 1 sampai 10",
            pattern:
              "for\\s+i\\s*:=\\s*1\\s*;\\s*i\\s*<=\\s*10\\s*;\\s*i\\+\\+",
          },
          { label: "total += i", pattern: "total\\s*\\+=\\s*i" },
          { label: "Cetak total", pattern: "fmt\\.Println\\(\\s*total\\s*\\)" },
        ],
        hint: "Kondisi i <= 10 agar angka 10 ikut terhitung.",
        local:
          "Jalankan dan buktikan keluarannya 55. Lalu ubah batasnya jadi 100, hasilnya 5050.",
        explain:
          "Loop penghitung seperti ini dipakai untuk menjumlah harga, memproses daftar pesanan, dan banyak hal lain.",
      },
      points: [
        "for satu-satunya loop di Go",
        "range mengitari slice dan map",
        "_ membuang nilai yang tidak dipakai",
      ],
    },
    {
      title: "Function dan error sebagai nilai",
      intro: [
        "Function Go bisa mengembalikan banyak nilai. Pola paling khas Go: hasil dan error, misalnya (int, error).",
        "Error dicek eksplisit dengan if err != nil. Tidak ada exception yang melompat diam-diam.",
      ],
      example: {
        lang: "go",
        code: 'func bagi(a, b int) (int, error) {\n\tif b == 0 {\n\t\treturn 0, fmt.Errorf("pembagi tidak boleh nol")\n\t}\n\treturn a / b, nil\n}\n\nhasil, err := bagi(10, 2)\nif err != nil {\n\tfmt.Println("Error:", err)\n} else {\n\tfmt.Println(hasil)\n}',
        note: "nil berarti tidak ada error. fmt.Errorf membuat error dengan pesan.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt:
          'Tulis function luasPersegiPanjang(panjang, lebar int) (int, error) yang mengembalikan error "ukuran tidak boleh negatif" bila salah satu negatif, selain itu hasil kali keduanya. Di main, panggil dengan 5 dan 4, cek error, cetak hasil.',
        starter:
          'package main\n\nimport "fmt"\n\nfunc luasPersegiPanjang(panjang, lebar int) (int, error) {\n\t// lengkapi\n}\n\nfunc main() {\n\thasil, err := luasPersegiPanjang(5, 4)\n\t// cek err lalu cetak hasil\n}',
        solution:
          'package main\n\nimport "fmt"\n\nfunc luasPersegiPanjang(panjang, lebar int) (int, error) {\n\tif panjang < 0 || lebar < 0 {\n\t\treturn 0, fmt.Errorf("ukuran tidak boleh negatif")\n\t}\n\treturn panjang * lebar, nil\n}\n\nfunc main() {\n\thasil, err := luasPersegiPanjang(5, 4)\n\tif err != nil {\n\t\tfmt.Println("Error:", err)\n\t} else {\n\t\tfmt.Println(hasil)\n\t}\n}',
        checks: [
          {
            label: "Signature function benar",
            pattern:
              "func\\s+luasPersegiPanjang\\s*\\(\\s*panjang\\s*,\\s*lebar\\s+int\\s*\\)\\s*\\(\\s*int\\s*,\\s*error\\s*\\)",
          },
          {
            label: "Cek negatif dengan ||",
            pattern: "if\\s+panjang\\s*<\\s*0\\s*\\|\\|\\s*lebar\\s*<\\s*0",
          },
          {
            label: "Return error",
            pattern:
              'return\\s+0\\s*,\\s*fmt\\.Errorf\\(\\s*"ukuran tidak boleh negatif"\\s*\\)',
          },
          {
            label: "Return hasil kali dan nil",
            pattern: "return\\s+panjang\\s*\\*\\s*lebar\\s*,\\s*nil",
          },
          {
            label: "Cek err != nil di main",
            pattern: "if\\s+err\\s*!=\\s*nil",
          },
        ],
        hint: "Dua parameter bertipe sama ditulis panjang, lebar int.",
        local: "Panggil dengan -5 dan 4 untuk melihat jalur errornya bekerja.",
        explain:
          "Pola (hasil, error) ini akan kamu temui di semua library Go, dari database sampai HTTP.",
      },
      points: [
        "Function bisa return banyak nilai",
        "Error dicek dengan if err != nil",
        "nil berarti tidak ada error",
      ],
    },
    {
      title: "Slice: daftar yang bisa tumbuh",
      intro: [
        "Slice adalah daftar dinamis, mirip array yang bisa bertambah. append menambah elemen dan mengembalikan slice baru.",
        "len memberi jumlah elemen. Index mulai dari 0, elemen pertama slice[0].",
      ],
      example: {
        lang: "go",
        code: "harga := []int{85000, 25000, 12000}\nharga = append(harga, 50000)\nfmt.Println(len(harga)) // 4\nfmt.Println(harga[0])   // 85000\n\ntotal := 0\nfor _, h := range harga {\n\ttotal += h\n}\nfmt.Println(total)",
        note: "append wajib ditampung kembali: harga = append(harga, ...). Tanpa itu elemen baru hilang.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt:
          'Buat slice produk berisi "Kopi" dan "Teh", tambahkan "Susu" dengan append, lalu cetak jumlah produk dengan len dan cetak semua produk memakai for range.',
        starter:
          'package main\n\nimport "fmt"\n\nfunc main() {\n\tproduk := []string{"Kopi", "Teh"}\n\t// append, len, range\n}',
        solution:
          'package main\n\nimport "fmt"\n\nfunc main() {\n\tproduk := []string{"Kopi", "Teh"}\n\tproduk = append(produk, "Susu")\n\tfmt.Println(len(produk))\n\tfor _, p := range produk {\n\t\tfmt.Println(p)\n\t}\n}',
        checks: [
          {
            label: "Slice awal Kopi dan Teh",
            pattern:
              'produk\\s*:=\\s*\\[\\]string\\{\\s*"Kopi"\\s*,\\s*"Teh"\\s*\\}',
          },
          {
            label: "append Susu ditampung kembali",
            pattern: 'produk\\s*=\\s*append\\(\\s*produk\\s*,\\s*"Susu"\\s*\\)',
          },
          {
            label: "Cetak len produk",
            pattern: "fmt\\.Println\\(\\s*len\\(\\s*produk\\s*\\)\\s*\\)",
          },
          {
            label: "for range produk",
            pattern: "for\\s+_\\s*,\\s*p\\s*:=\\s*range\\s+produk",
          },
        ],
        hint: "Tipe slice string ditulis []string{...}.",
        local: "Cetak juga produk[1] dan buktikan index mulai dari nol.",
        explain:
          "Slice adalah wadah daftar utama di Go: daftar produk, daftar pesanan, daftar hasil query.",
      },
      points: [
        "append menambah dan harus ditampung",
        "len jumlah elemen",
        "Index mulai dari 0",
      ],
    },
    {
      title: "Map: pasangan kunci dan nilai",
      intro: [
        'Map menyimpan pasangan kunci ke nilai, misalnya stok per nama produk. Akses dengan kurung siku: stok["Kopi"].',
        "Membaca kunci yang tidak ada memberi nilai nol tipenya. Bentuk dua nilai memeriksa keberadaan kunci.",
      ],
      example: {
        lang: "go",
        code: 'stok := map[string]int{\n\t"Kopi": 12,\n\t"Teh":  30,\n}\nstok["Susu"] = 8\nfmt.Println(stok["Kopi"]) // 12\n\njumlah, ada := stok["Gula"]\nfmt.Println(jumlah, ada) // 0 false',
        note: "map[string]int berarti kunci string, nilai int. Urutan iterasi map tidak dijamin.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt:
          "Buat map harga dari nama produk ke harga: Kopi 85000, Teh 25000. Tambahkan Susu 18000. Cetak harga Kopi, lalu periksa harga Gula dengan bentuk dua nilai dan cetak hasilnya.",
        starter:
          'package main\n\nimport "fmt"\n\nfunc main() {\n\tharga := map[string]int{\n\t\t"Kopi": 85000,\n\t\t"Teh":  25000,\n\t}\n\t// lengkapi\n}',
        solution:
          'package main\n\nimport "fmt"\n\nfunc main() {\n\tharga := map[string]int{\n\t\t"Kopi": 85000,\n\t\t"Teh":  25000,\n\t}\n\tharga["Susu"] = 18000\n\tfmt.Println(harga["Kopi"])\n\th, ada := harga["Gula"]\n\tfmt.Println(h, ada)\n}',
        checks: [
          {
            label: "Map harga dibuat",
            pattern: "harga\\s*:=\\s*map\\[string\\]int\\{",
          },
          {
            label: "Tambah Susu 18000",
            pattern: 'harga\\[\\s*"Susu"\\s*\\]\\s*=\\s*18000',
          },
          {
            label: "Cetak harga Kopi",
            pattern: 'fmt\\.Println\\(\\s*harga\\[\\s*"Kopi"\\s*\\]\\s*\\)',
          },
          {
            label: "Cek kunci Gula dua nilai",
            pattern: 'h\\s*,\\s*ada\\s*:=\\s*harga\\[\\s*"Gula"\\s*\\]',
          },
        ],
        hint: "Bentuk dua nilai: nilai, ada := map[kunci].",
        local:
          "Iterasi map dengan for nama, h := range harga dan lihat urutannya berubah antar run.",
        explain:
          "Map cocok untuk pencarian cepat berdasarkan kunci, misalnya cache harga atau konfigurasi.",
      },
      points: [
        "map[Kunci]Nilai",
        "Kunci tidak ada memberi nilai nol",
        "Bentuk dua nilai memeriksa keberadaan",
      ],
    },
    {
      title: "Struct dan method",
      intro: [
        "Struct mengelompokkan data yang berhubungan, misalnya Produk dengan Nama, Harga, Stok. Huruf besar di awal berarti bisa diakses package lain.",
        "Method adalah function yang menempel pada struct. Receiver (p Produk) membuat method bisa membaca field-nya.",
      ],
      example: {
        lang: "go",
        code: 'type Produk struct {\n\tNama  string\n\tHarga int\n\tStok  int\n}\n\nfunc (p Produk) NilaiStok() int {\n\treturn p.Harga * p.Stok\n}\n\nkopi := Produk{Nama: "Kopi Arabika", Harga: 85000, Stok: 12}\nfmt.Println(kopi.Nama, kopi.NilaiStok())',
        note: "Struct literal dengan nama field lebih aman daripada urutan posisi, apalagi saat field bertambah.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt:
          'Buat struct Pengguna dengan field Nama string dan Umur int, method Sapa() string yang mengembalikan "Halo, " + Nama. Di main buat pengguna Budi umur 25 dan cetak hasil Sapa().',
        starter:
          'package main\n\nimport "fmt"\n\ntype Pengguna struct {\n\t// field\n}\n\n// method Sapa\n\nfunc main() {\n\t// buat pengguna dan cetak sapaannya\n}',
        solution:
          'package main\n\nimport "fmt"\n\ntype Pengguna struct {\n\tNama string\n\tUmur int\n}\n\nfunc (p Pengguna) Sapa() string {\n\treturn "Halo, " + p.Nama\n}\n\nfunc main() {\n\tbudi := Pengguna{Nama: "Budi", Umur: 25}\n\tfmt.Println(budi.Sapa())\n}',
        checks: [
          {
            label: "Struct Pengguna dengan field",
            pattern:
              "type\\s+Pengguna\\s+struct\\s*\\{[\\s\\S]*Nama\\s+string[\\s\\S]*Umur\\s+int",
          },
          {
            label: "Method Sapa dengan receiver",
            pattern:
              "func\\s*\\(\\s*p\\s+Pengguna\\s*\\)\\s+Sapa\\s*\\(\\s*\\)\\s+string",
          },
          {
            label: "Return Halo dan Nama",
            pattern: 'return\\s+"Halo,\\s*"\\s*\\+\\s*p\\.Nama',
          },
          {
            label: "Buat pengguna Budi",
            pattern:
              'Pengguna\\{\\s*Nama:\\s*"Budi"\\s*,\\s*Umur:\\s*25\\s*\\}',
          },
          {
            label: "Cetak budi.Sapa()",
            pattern: "fmt\\.Println\\(\\s*budi\\.Sapa\\(\\s*\\)\\s*\\)",
          },
        ],
        hint: "Receiver ditulis sebelum nama method: func (p Pengguna) Sapa().",
        local:
          "Tambahkan method BolehDaftar() bool yang memeriksa Umur >= 17, lalu uji dengan dua pengguna.",
        explain:
          "Struct dan method adalah cara Go memodelkan data bisnis. Nanti struct yang sama jadi bentuk JSON API dan baris database.",
      },
      points: [
        "Struct mengelompokkan field terkait",
        "Method menempel lewat receiver",
        "Huruf besar berarti exported",
      ],
    },
  ],
  final: {
    title: "Ujian praktik: kasir mini",
    intro: "Gabungkan struct, slice, function, dan loop dalam satu program.",
    kind: "check",
    lang: "go",
    prompt:
      "Tulis program Go lengkap: struct Item dengan Nama string dan Harga int. Function totalBelanja(items []Item) int menjumlahkan semua Harga dengan for range. Di main buat slice berisi Kopi 85000 dan Teh 25000, lalu cetak totalBelanja hasilnya.",
    starter:
      'package main\n\nimport "fmt"\n\ntype Item struct {\n\t// field\n}\n\nfunc totalBelanja(items []Item) int {\n\t// jumlahkan\n}\n\nfunc main() {\n\t// buat slice dan cetak total\n}',
    solution:
      'package main\n\nimport "fmt"\n\ntype Item struct {\n\tNama  string\n\tHarga int\n}\n\nfunc totalBelanja(items []Item) int {\n\ttotal := 0\n\tfor _, item := range items {\n\t\ttotal += item.Harga\n\t}\n\treturn total\n}\n\nfunc main() {\n\titems := []Item{\n\t\t{Nama: "Kopi", Harga: 85000},\n\t\t{Nama: "Teh", Harga: 25000},\n\t}\n\tfmt.Println(totalBelanja(items))\n}',
    checks: [
      {
        label: "Struct Item",
        pattern:
          "type\\s+Item\\s+struct\\s*\\{[\\s\\S]*Nama\\s+string[\\s\\S]*Harga\\s+int",
      },
      {
        label: "Function totalBelanja",
        pattern:
          "func\\s+totalBelanja\\s*\\(\\s*items\\s+\\[\\]Item\\s*\\)\\s+int",
      },
      {
        label: "Loop menjumlah Harga",
        pattern:
          "for\\s+_\\s*,\\s*item\\s*:=\\s*range\\s+items[\\s\\S]*total\\s*\\+=\\s*item\\.Harga",
      },
      {
        label: "Slice berisi Kopi dan Teh",
        pattern:
          '\\[\\]Item\\{[\\s\\S]*"Kopi"[\\s\\S]*85000[\\s\\S]*"Teh"[\\s\\S]*25000',
      },
      {
        label: "Cetak totalBelanja",
        pattern: "fmt\\.Println\\(\\s*totalBelanja\\(\\s*items\\s*\\)\\s*\\)",
      },
    ],
    hint: "Di dalam slice literal, tipe Item boleh tidak ditulis ulang di tiap elemen.",
    local: "Jalankan dengan go run main.go, keluarannya harus 110000.",
    explain:
      "Program kecil ini memakai pola yang sama dengan service keranjang belanja sungguhan, hanya datanya masih di memori.",
  },
}

export const TS_DARI_NOL: BeCourse = {
  slug: "typescript-dari-nol",
  title: "TypeScript dari Nol",
  group: "ts",
  level: "Pemula",
  desc: "Tipe, function, array, interface, union, async, class, dan generics. Semua latihan berjalan langsung di browser.",
  refs: [TS_HANDBOOK],
  lessons: [
    {
      title: "Variabel dan tipe dasar",
      intro: [
        "TypeScript adalah JavaScript ditambah tipe. Anotasi tipe ditulis setelah nama variabel dengan titik dua.",
        "Tipe dasar: string, number, boolean. const untuk nilai tetap, let untuk yang berubah. Hindari var.",
      ],
      example: {
        lang: "ts",
        code: 'const nama: string = "Budi";\nlet umur: number = 25;\nconst aktif: boolean = true;\nconsole.log(nama, umur, aktif);',
        note: "Editor akan protes bila umur diisi teks. Kesalahan ketahuan sebelum program jalan.",
      },
      exercise: {
        kind: "run",
        lang: "ts",
        prompt:
          'Buat const produk bertipe string berisi "Kopi Arabika", let harga bertipe number berisi 85000, lalu cetak dengan format: Kopi Arabika seharga 85000. Pakai template literal.',
        starter:
          'const produk: string = "Kopi Arabika";\nlet harga: number = 85000;\n// cetak di sini',
        solution:
          'const produk: string = "Kopi Arabika";\nlet harga: number = 85000;\nconsole.log(`${produk} seharga ${harga}`);',
        expected: "Kopi Arabika seharga 85000",
        hint: "Template literal memakai backtick dan ${variabel}.",
        local:
          "Install Node.js, simpan sebagai main.ts, jalankan dengan npx tsx main.ts.",
        explain:
          "Kode TypeScript-mu benar-benar dijalankan di browser dan outputnya cocok. Tipe membantu editor, hasil akhirnya tetap JavaScript.",
      },
      points: [
        "Anotasi tipe setelah titik dua",
        "const tetap, let berubah",
        "Template literal untuk merangkai teks",
      ],
    },
    {
      title: "Function bertipe",
      intro: [
        "Parameter dan nilai balik function diberi tipe. Pemanggil yang salah tipe langsung ketahuan.",
        "Arrow function adalah bentuk singkat yang sering dipakai di NestJS dan callback.",
      ],
      example: {
        lang: "ts",
        code: "function luas(panjang: number, lebar: number): number {\n  return panjang * lebar;\n}\nconst keliling = (p: number, l: number): number => 2 * (p + l);\nconsole.log(luas(5, 4), keliling(5, 4));",
        note: "Tipe return ditulis setelah kurung parameter. Arrow function satu baris tidak butuh return.",
      },
      exercise: {
        kind: "run",
        lang: "ts",
        prompt:
          "Tulis function totalHarga(harga: number, jumlah: number): number yang mengembalikan hasil kali keduanya. Cetak totalHarga(85000, 3).",
        starter:
          "function totalHarga(harga: number, jumlah: number): number {\n  // kembalikan hasil kali\n}\nconsole.log(totalHarga(85000, 3));",
        solution:
          "function totalHarga(harga: number, jumlah: number): number {\n  return harga * jumlah;\n}\nconsole.log(totalHarga(85000, 3));",
        expected: "255000",
        hint: "Isi function cukup satu baris return.",
        local:
          'Coba panggil totalHarga("85000", 3) di editor komputermu dan baca error tipenya.',
        explain:
          "Function bertipe adalah kontrak: masuk number, keluar number. Kontrak ini menjaga service NestJS tetap rapi.",
      },
      points: [
        "Tipe parameter dan return",
        "Arrow function bentuk singkat",
        "Salah tipe ketahuan di editor",
      ],
    },
    {
      title: "Array, map, dan filter",
      intro: [
        "Array bertipe ditulis number[] atau string[]. Method map mengubah tiap elemen, filter menyaring, reduce merangkum.",
        "Tiga method ini menggantikan banyak loop manual dan membuat kode backend lebih ringkas.",
      ],
      example: {
        lang: "ts",
        code: "const harga: number[] = [85000, 25000, 12000];\nconst mahal = harga.filter((h) => h > 20000);\nconst denganPajak = mahal.map((h) => h * 1.11);\nconsole.log(mahal.length, denganPajak.length);",
        note: "filter dan map mengembalikan array baru, array asal tidak berubah.",
      },
      exercise: {
        kind: "run",
        lang: "ts",
        prompt:
          "Dari array nilai [80, 45, 90, 60, 75], saring yang lulus (minimal 60) ke array lulus, lalu cetak jumlahnya dan cetak isinya dipisah koma tanpa spasi memakai join.",
        starter:
          "const nilai: number[] = [80, 45, 90, 60, 75];\nconst lulus = nilai.filter((n) => n >= 60);\n// cetak jumlah dan isi",
        solution:
          'const nilai: number[] = [80, 45, 90, 60, 75];\nconst lulus = nilai.filter((n) => n >= 60);\nconsole.log(lulus.length);\nconsole.log(lulus.join(","));',
        expected: "4\n80,90,60,75",
        hint: 'join(",") menggabungkan array jadi satu teks.',
        local: "Tambahkan reduce untuk menghitung rata-rata nilai yang lulus.",
        explain:
          "filter, map, reduce adalah alat harian mengolah daftar data dari database sebelum dikirim sebagai response.",
      },
      points: [
        "number[] array bertipe",
        "filter menyaring, map mengubah",
        "Array asal tidak berubah",
      ],
    },
    {
      title: "Interface dan object",
      intro: [
        "Interface menjelaskan bentuk object: field apa saja dan tipenya. Ini cara TypeScript memodelkan data bisnis.",
        "Tanda tanya membuat field opsional. Interface yang sama nanti jadi bentuk DTO dan response API.",
      ],
      example: {
        lang: "ts",
        code: 'interface Produk {\n  id: number;\n  nama: string;\n  harga: number;\n  diskon?: number;\n}\nconst kopi: Produk = { id: 42, nama: "Kopi Arabika", harga: 85000 };\nconsole.log(kopi.nama, kopi.harga);',
        note: "diskon opsional boleh tidak ada. Field wajib yang hilang membuat editor protes.",
      },
      exercise: {
        kind: "run",
        lang: "ts",
        prompt:
          "Buat interface Pengguna dengan id number, nama string, email string. Buat object budi id 1 nama Budi email budi@contoh.id. Cetak dengan format: Budi <budi@contoh.id>.",
        starter:
          'interface Pengguna {\n  id: number;\n  nama: string;\n  email: string;\n}\nconst budi: Pengguna = { id: 1, nama: "Budi", email: "budi@contoh.id" };\n// cetak di sini',
        solution:
          'interface Pengguna {\n  id: number;\n  nama: string;\n  email: string;\n}\nconst budi: Pengguna = { id: 1, nama: "Budi", email: "budi@contoh.id" };\nconsole.log(`${budi.nama} <${budi.email}>`);',
        expected: "Budi <budi@contoh.id>",
        hint: "Akses field dengan titik: budi.nama.",
        local:
          "Hapus field email dari object dan lihat error yang muncul di editor.",
        explain:
          "Interface membuat bentuk data eksplisit. Di NestJS, pola ini berkembang jadi DTO dan entity.",
      },
      points: [
        "Interface menjelaskan bentuk object",
        "Tanda tanya field opsional",
        "Field wajib tidak boleh hilang",
      ],
    },
    {
      title: "Union dan literal type",
      intro: [
        "Union type berarti nilai boleh salah satu dari beberapa tipe. Literal type membatasi ke nilai persis, misalnya status pesanan.",
        'Ini mencegah status typo seperti "dibayarr" lolos ke database.',
      ],
      example: {
        lang: "ts",
        code: 'type StatusPesanan = "baru" | "dibayar" | "dikirim" | "selesai";\nfunction labelStatus(status: StatusPesanan): string {\n  if (status === "baru") return "Menunggu pembayaran";\n  if (status === "dibayar") return "Siap dikirim";\n  return "Dalam perjalanan atau selesai";\n}\nconsole.log(labelStatus("dibayar"));',
        note: 'Memanggil labelStatus("lunas") akan ditolak karena tidak ada di union.',
      },
      exercise: {
        kind: "run",
        lang: "ts",
        prompt:
          'Buat type Peran berisi "admin" | "editor" | "tamu". Tulis function bolehEdit(peran: Peran): boolean yang true untuk admin dan editor. Cetak bolehEdit("editor") lalu bolehEdit("tamu").',
        starter:
          'type Peran = "admin" | "editor" | "tamu";\nfunction bolehEdit(peran: Peran): boolean {\n  // lengkapi\n}\nconsole.log(bolehEdit("editor"));\nconsole.log(bolehEdit("tamu"));',
        solution:
          'type Peran = "admin" | "editor" | "tamu";\nfunction bolehEdit(peran: Peran): boolean {\n  return peran === "admin" || peran === "editor";\n}\nconsole.log(bolehEdit("editor"));\nconsole.log(bolehEdit("tamu"));',
        expected: "true\nfalse",
        hint: "Dua perbandingan digabung dengan ||.",
        local:
          'Coba panggil bolehEdit("superadmin") dan baca penolakan tipenya.',
        explain:
          "Union literal adalah cara murah dan kuat memodelkan status dan peran di backend.",
      },
      points: [
        "Union membatasi pilihan nilai",
        "Literal type mencegah typo status",
        "Cocok untuk status dan peran",
      ],
    },
    {
      title: "Async dan await",
      intro: [
        "Operasi backend hampir semua async: query database, panggil API lain, baca file. Promise mewakili hasil yang belum datang.",
        "async function selalu mengembalikan Promise. await menunggu hasilnya dengan gaya kode berurutan yang enak dibaca.",
      ],
      example: {
        lang: "ts",
        code: "async function ambilHarga(id: number): Promise<number> {\n  return 85000;\n}\nconst harga = await ambilHarga(42);\nconsole.log(harga);",
        note: "Di sini await di tingkat atas. Di NestJS, method service async dan controller mengembalikan Promise-nya.",
      },
      exercise: {
        kind: "run",
        lang: "ts",
        prompt:
          'Tulis async function ambilStok(produk: string): Promise<number> yang mengembalikan 12. Panggil dengan await untuk "Kopi", simpan ke stok, cetak dengan format: Stok Kopi: 12.',
        starter:
          'async function ambilStok(produk: string): Promise<number> {\n  return 12;\n}\nconst stok = await ambilStok("Kopi");\n// cetak di sini',
        solution:
          'async function ambilStok(produk: string): Promise<number> {\n  return 12;\n}\nconst stok = await ambilStok("Kopi");\nconsole.log(`Stok Kopi: ${stok}`);',
        expected: "Stok Kopi: 12",
        hint: "Tipe return async function dibungkus Promise<...>.",
        local:
          "Ganti return dengan await new Promise untuk merasakan jeda seperti query database sungguhan.",
        explain:
          "Memahami Promise dan await adalah syarat mutlak sebelum masuk NestJS dan Prisma.",
      },
      points: [
        "async function return Promise",
        "await menunggu hasil",
        "Query database selalu async",
      ],
    },
    {
      title: "Class dan method",
      intro: [
        "Class mengelompokkan data dan perilaku. NestJS dibangun di atas class: controller, service, dan module semuanya class.",
        "Constructor mengisi field saat object dibuat. Kata private membatasi akses dari luar class.",
      ],
      example: {
        lang: "ts",
        code: "class Keranjang {\n  private items: number[] = [];\n  tambah(harga: number): void {\n    this.items.push(harga);\n  }\n  total(): number {\n    return this.items.reduce((a, b) => a + b, 0);\n  }\n}\nconst k = new Keranjang();\nk.tambah(85000);\nk.tambah(25000);\nconsole.log(k.total());",
        note: "this menunjuk object itu sendiri. reduce menjumlahkan semua harga mulai dari 0.",
      },
      exercise: {
        kind: "run",
        lang: "ts",
        prompt:
          "Buat class Penghitung dengan field private nilai mulai 0, method naik() menambah 1, method sekarang(): number mengembalikan nilai. Buat object, panggil naik tiga kali, cetak sekarang().",
        starter:
          "class Penghitung {\n  private nilai = 0;\n  naik(): void {\n    // tambah satu\n  }\n  sekarang(): number {\n    return this.nilai;\n  }\n}\nconst p = new Penghitung();\n// panggil naik tiga kali lalu cetak",
        solution:
          "class Penghitung {\n  private nilai = 0;\n  naik(): void {\n    this.nilai += 1;\n  }\n  sekarang(): number {\n    return this.nilai;\n  }\n}\nconst p = new Penghitung();\np.naik();\np.naik();\np.naik();\nconsole.log(p.sekarang());",
        expected: "3",
        hint: "Di dalam method, field diakses lewat this.nilai.",
        local:
          "Coba akses p.nilai dari luar dan lihat penolakan karena private.",
        explain:
          "Class dengan state private dan method publik adalah pola service di NestJS dalam skala kecil.",
      },
      points: [
        "Class data plus perilaku",
        "private membatasi akses",
        "this menunjuk object sendiri",
      ],
    },
    {
      title: "Generics",
      intro: [
        "Generics membuat function dan tipe yang bekerja untuk banyak tipe tanpa kehilangan keamanan tipe.",
        "Parameter tipe ditulis dalam kurung sudut, misalnya function pertama<T>(items: T[]): T.",
      ],
      example: {
        lang: "ts",
        code: 'function pertama<T>(items: T[]): T {\n  return items[0];\n}\nconsole.log(pertama<string>(["kopi", "teh"]));\nconsole.log(pertama<number>([10, 20]));',
        note: "Satu function melayani string dan number, dan tipe hasilnya tetap diketahui editor.",
      },
      exercise: {
        kind: "run",
        lang: "ts",
        prompt:
          'Tulis function terakhir<T>(items: T[]): T yang mengembalikan elemen terakhir. Cetak terakhir(["kopi", "teh", "susu"]) lalu terakhir([10, 20, 30]).',
        starter:
          'function terakhir<T>(items: T[]): T {\n  // kembalikan elemen terakhir\n}\nconsole.log(terakhir(["kopi", "teh", "susu"]));\nconsole.log(terakhir([10, 20, 30]));',
        solution:
          'function terakhir<T>(items: T[]): T {\n  return items[items.length - 1];\n}\nconsole.log(terakhir(["kopi", "teh", "susu"]));\nconsole.log(terakhir([10, 20, 30]));',
        expected: "susu\n30",
        hint: "Index terakhir adalah length dikurangi satu.",
        local:
          "Buat interface Hasil<T> berisi data: T untuk membungkus response API generik.",
        explain:
          "Generics muncul di mana-mana: Promise<T>, Array<T>, dan response API yang terbungkus rapi.",
      },
      points: [
        "Parameter tipe dalam kurung sudut",
        "Satu kode banyak tipe aman",
        "Promise<T> adalah generics",
      ],
    },
  ],
  final: {
    title: "Ujian praktik: total keranjang belanja",
    intro:
      "Gabungkan interface, array, dan function dalam satu program yang berjalan.",
    kind: "run",
    lang: "ts",
    prompt:
      "Buat interface Item dengan nama string, harga number, jumlah number. Buat array keranjang berisi Kopi harga 85000 jumlah 2 dan Teh harga 25000 jumlah 1. Tulis function totalBelanja(items: Item[]): number memakai reduce. Cetak hasilnya.",
    starter:
      'interface Item {\n  nama: string;\n  harga: number;\n  jumlah: number;\n}\nconst keranjang: Item[] = [\n  { nama: "Kopi", harga: 85000, jumlah: 2 },\n  { nama: "Teh", harga: 25000, jumlah: 1 },\n];\nfunction totalBelanja(items: Item[]): number {\n  // pakai reduce\n}\nconsole.log(totalBelanja(keranjang));',
    solution:
      'interface Item {\n  nama: string;\n  harga: number;\n  jumlah: number;\n}\nconst keranjang: Item[] = [\n  { nama: "Kopi", harga: 85000, jumlah: 2 },\n  { nama: "Teh", harga: 25000, jumlah: 1 },\n];\nfunction totalBelanja(items: Item[]): number {\n  return items.reduce((total, item) => total + item.harga * item.jumlah, 0);\n}\nconsole.log(totalBelanja(keranjang));',
    expected: "195000",
    hint: "reduce mulai dari 0, tiap item menambah harga kali jumlah.",
    local:
      "Jalankan dengan npx tsx main.ts di komputermu dan ubah jumlahnya untuk menguji.",
    explain:
      "Ini logika keranjang belanja sungguhan dalam bentuk terkecilnya, siap dipindah ke service NestJS nanti.",
  },
}

/* Dokumentasi per course, urutan array sama dengan urutan lesson.
   BE-DOK-1: 10 course fundamental, 80 lesson. BE-DOK-2: 12 course
   berikutnya, 96 lesson, plus 4 course terakhir, 32 lesson. Total
   26 course dan 208 lesson semuanya punya seksi Dokumentasi. */
const BE_DOCS: Record<string, BeDocs[]> = {
  ...DOCS_FONDASI,
  ...DOCS_GO,
  ...DOCS_TS,
  ...DOCS_GO2,
  ...DOCS_GO3,
  ...DOCS_TS2,
  ...DOCS_TS3,
  ...DOCS_LANJUT,
  ...DOCS_BE6A,
  ...DOCS_BE6B,
}

const BE_COURSES_RAW: BeCourse[] = [
  WEB_HTTP,
  GIT_TERMINAL,
  DATABASE_SQL,
  DESAIN_REST,
  GO_DARI_NOL,
  GO_LANJUTAN,
  GO_GIN_API,
  GO_DATABASE,
  GO_AUTH,
  GO_TESTING,
  GO_ARSITEKTUR,
  GO_PROYEK_AKHIR,
  TS_DARI_NOL,
  NODE_DASAR,
  NESTJS_DARI_NOL,
  NESTJS_DATABASE,
  NESTJS_AUTH,
  NESTJS_TESTING,
  NESTJS_ARSITEKTUR,
  NESTJS_PROYEK_AKHIR,
  DATABASE_LANJUTAN_REDIS,
  DOCKER_DARI_NOL,
  CICD_GITHUB_ACTIONS,
  DEPLOY_OBSERVABILITY,
  MICROSERVICES_QUEUE,
  SYSTEM_DESIGN,
]

export const BE_COURSES: BeCourse[] = BE_COURSES_RAW.map((course) => {
  const docs = BE_DOCS[course.slug]
  if (!docs) return course
  return {
    ...course,
    lessons: course.lessons.map((lesson, i) =>
      docs[i] ? { ...lesson, docs: docs[i] } : lesson
    ),
  }
})

export function beCourse(slug: string) {
  return BE_COURSES.find((c) => c.slug === slug)
}
