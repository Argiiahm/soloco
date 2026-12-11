/* Dokumentasi lengkap jalur TypeScript lanjutan (Fase BE-DOK-2):
   NestJS Database dan Prisma, Auth NestJS, Testing NestJS,
   Arsitektur NestJS, Proyek Akhir NestJS. Urutan array sama dengan
   urutan lesson di backend-be3.ts, backend-be4.ts, backend-be5.ts.
   Materi parafrase original Bahasa Indonesia, grounded ke
   dokumentasi NestJS, Prisma, PostgreSQL, Jest, dan OWASP. */
import type { BeDocs } from "./backend-data"

const PRISMA_SCHEMA: [string, string] = [
  "Prisma, Prisma Schema",
  "https://www.prisma.io/docs/orm/prisma-schema",
]
const PRISMA_MIGRATE: [string, string] = [
  "Prisma, Migrate",
  "https://www.prisma.io/docs/orm/prisma-migrate",
]
const PRISMA_CRUD: [string, string] = [
  "Prisma Client, CRUD",
  "https://www.prisma.io/docs/orm/prisma-client/queries/crud",
]
const PRISMA_REL: [string, string] = [
  "Prisma Client, Relation queries",
  "https://www.prisma.io/docs/orm/prisma-client/queries/relation-queries",
]
const PRISMA_TX: [string, string] = [
  "Prisma Client, Transactions",
  "https://www.prisma.io/docs/orm/prisma-client/queries/transactions",
]
const PRISMA_ERR: [string, string] = [
  "Prisma, Error reference",
  "https://www.prisma.io/docs/orm/reference/error-reference",
]
const NEST_PRISMA: [string, string] = [
  "NestJS, Database dan Prisma",
  "https://docs.nestjs.com/recipes/prisma",
]
const NEST_AUTH: [string, string] = [
  "NestJS, Authentication",
  "https://docs.nestjs.com/techniques/authentication",
]
const NEST_GUARDS: [string, string] = [
  "NestJS, Guards",
  "https://docs.nestjs.com/guards",
]
const NEST_CONFIG: [string, string] = [
  "NestJS, Configuration",
  "https://docs.nestjs.com/techniques/configuration",
]
const OWASP_PW: [string, string] = [
  "OWASP, Password Storage Cheat Sheet",
  "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html",
]
const RFC7519: [string, string] = [
  "RFC 7519, JSON Web Token",
  "https://www.rfc-editor.org/rfc/rfc7519",
]

export const DOCS_TS2: Record<string, BeDocs[]> = {
  "nestjs-database": [
    {
      definisi:
        "Prisma adalah ORM TypeScript: skema ditulis deklaratif, Prisma Client dihasilkan dengan tipe penuh, dan migration mengelola perubahan database. Setup Prisma 7 memasang prisma dan @prisma/client, menginisialisasi folder prisma, dan menghubungkan PostgreSQL lewat DATABASE_URL di environment.",
      sintaks: {
        lang: "bash",
        code: `npm install @prisma/client
npm install -D prisma
npx prisma init --datasource-provider postgresql`,
      },
      tabel: {
        judul: "Hasil setup Prisma",
        kolom: ["Berkas / variabel", "Isi", "Catatan"],
        baris: [
          [
            "prisma/schema.prisma",
            "Model dan datasource",
            "Sumber kebenaran skema.",
          ],
          [
            ".env DATABASE_URL",
            "Connection string PostgreSQL",
            "Tidak di-commit; .env.example tanpa nilai.",
          ],
          [
            "prisma.config.ts",
            "Konfigurasi Prisma 7",
            "Menunjuk schema dan migration.",
          ],
          [
            "@prisma/client",
            "Client hasil generate",
            "Regenerate tiap skema berubah.",
          ],
          [
            "prisma (dev)",
            "CLI migrate dan generate",
            "Hanya alat pengembangan dan deploy.",
          ],
        ],
      },
      hasil:
        "Proyek siap mendefinisikan model. npx prisma generate menghasilkan client bertipe sesuai skema, dan editor memberi autocomplete query.",
      contoh: {
        lang: "bash",
        code: `npx prisma validate
npx prisma generate`,
        output: `The schema at prisma/schema.prisma is valid
Generated Prisma Client to ./generated/prisma`,
      },
      error: [
        [
          "Environment variable not found: DATABASE_URL",
          ".env belum ada atau variabel salah nama. Periksa .env di root proyek.",
        ],
        [
          "Can't reach database server",
          "PostgreSQL belum jalan atau port salah. Uji dengan psql memakai URL yang sama.",
        ],
        [
          "Client tidak mengenal model baru",
          "Lupa npx prisma generate setelah mengubah skema.",
        ],
      ],
      catatan: [
        "Samakan versi prisma dan @prisma/client agar tidak ada peringatan mismatch.",
        "Connection string produksi datang dari secret manager platform.",
        "Folder generated biasanya di-gitignore dan dibuat ulang di CI.",
      ],
      refs: [PRISMA_SCHEMA, NEST_PRISMA],
    },
    {
      definisi:
        "Schema Prisma mendeskripsikan model, field, tipe, dan relasi. Migration pertama mengubah schema menjadi SQL, menerapkannya ke database, dan mencatatnya di folder prisma/migrations. Setiap perubahan skema berikutnya menjadi migration baru, tidak mengedit yang lama.",
      sintaks: {
        lang: "prisma",
        code: `model Pengguna {
  id           Int       @id @default(autoincrement())
  nama         String
  email        String    @unique
  passwordHash String    @map("password_hash")
  peran        String    @default("pengguna")
  pesanan      Pesanan[]
  dibuatPada   DateTime  @default(now()) @map("dibuat_pada")

  @@map("pengguna")
}`,
      },
      tabel: {
        judul: "Atribut schema yang sering dipakai",
        kolom: ["Atribut", "Arti", "Contoh"],
        baris: [
          ["@id", "Primary key", "id Int @id @default(autoincrement())"],
          ["@unique", "Nilai tidak boleh ganda", "email String @unique"],
          [
            "@default(...)",
            "Nilai bawaan database atau client",
            "@default(now()), @default(0)",
          ],
          [
            "@map / @@map",
            "Nama kolom atau tabel di database",
            "camelCase di kode, snake_case di SQL.",
          ],
          ["String?", "Boleh null", "catatan String?"],
          [
            "@relation",
            "Relasi antar model",
            "pengguna Pengguna @relation(fields: [penggunaId], references: [id])",
          ],
          ["@@index", "Index gabungan", "@@index([penggunaId, dibuatPada])"],
        ],
      },
      hasil:
        "npx prisma migrate dev --name awal membuat berkas SQL migration, menerapkannya, dan meng-generate ulang client.",
      contoh: {
        lang: "bash",
        code: `npx prisma migrate dev --name awal`,
        output: `Applying migration 20261212000500_awal
Your database is now in sync with your schema.`,
      },
      error: [
        [
          "Migration gagal karena data lama",
          "Kolom NOT NULL baru tanpa default pada tabel berisi. Beri @default atau isi bertahap.",
        ],
        [
          "Mengedit migration yang sudah diterapkan",
          "Riwayat jadi tidak konsisten. Buat migration perbaikan baru.",
        ],
        [
          "Nama model dan tabel membingungkan",
          "Gunakan @@map agar tabel snake_case dan model PascalCase.",
        ],
      ],
      catatan: [
        "Di produksi gunakan prisma migrate deploy, bukan migrate dev.",
        "Tinjau SQL hasil generate sebelum commit; migration adalah kode.",
        "Uang simpan Int rupiah, waktu DateTime, status bisa enum Prisma.",
      ],
      refs: [PRISMA_MIGRATE, PRISMA_SCHEMA],
    },
    {
      definisi:
        "PrismaService membungkus PrismaClient sebagai provider NestJS agar bisa disuntikkan ke service mana pun. PrismaModule mengekspornya, biasanya global, dan lifecycle hook menghubungkan serta menutup koneksi mengikuti aplikasi.",
      sintaks: {
        lang: "ts",
        code: `import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "../../generated/prisma/client";

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}`,
      },
      tabel: {
        judul: "Bagian PrismaService dan module",
        kolom: ["Bagian", "Tugas", "Catatan"],
        baris: [
          [
            "extends PrismaClient",
            "Semua model jadi properti service",
            "this.prisma.pengguna.findMany().",
          ],
          [
            "onModuleInit $connect",
            "Sambung saat aplikasi mulai",
            "Gagal cepat bila database mati.",
          ],
          [
            "onModuleDestroy $disconnect",
            "Tutup pool saat berhenti",
            "Penting untuk test dan shutdown bersih.",
          ],
          [
            "@Global() PrismaModule",
            "Tersedia tanpa import berulang",
            "Praktis; tetap eksplisit di proyek besar.",
          ],
          [
            "exports: [PrismaService]",
            "Boleh disuntikkan module lain",
            "Tanpa exports, provider terkunci.",
          ],
        ],
      },
      hasil:
        "Service mana pun menerima PrismaService lewat constructor dan langsung bisa query dengan tipe penuh.",
      contoh: {
        lang: "ts",
        code: `@Injectable()
export class ProdukService {
  constructor(private readonly prisma: PrismaService) {}

  daftar() {
    return this.prisma.produk.findMany({ orderBy: { id: "desc" } });
  }
}`,
        output: `GET /produk -> [{"id":3,"nama":"Kopi Robusta","harga":65000}]`,
      },
      error: [
        [
          "Nest can't resolve dependencies of PrismaService",
          "PrismaModule belum diimpor atau service belum diekspor.",
        ],
        [
          "Terlalu banyak koneksi saat hot reload",
          "Instance client berlipat di pengembangan. Satu PrismaService bersama mengatasinya.",
        ],
        [
          "Test menggantung tidak selesai",
          "$disconnect belum dipanggil di afterAll.",
        ],
      ],
      catatan: [
        "Jangan membuat PrismaClient baru di tiap service.",
        "Atur log query hanya di pengembangan: log: ['query'] bising di produksi.",
        "Batas connection pool diatur lewat parameter connection_limit di DATABASE_URL bila perlu.",
      ],
      refs: [NEST_PRISMA],
    },
    {
      definisi:
        "Prisma Client menyediakan method CRUD bertipe untuk tiap model: create, findUnique, findMany, update, delete, dan varian upsert serta count. Argumen where, data, select, dan orderBy diperiksa TypeScript, sehingga salah nama field ketahuan saat compile, bukan runtime.",
      sintaks: {
        lang: "ts",
        code: `const produk = await this.prisma.produk.create({
  data: { nama: "Kopi Arabika 250g", harga: 85000, stok: 12 },
});

const satu = await this.prisma.produk.findUnique({ where: { id: 1 } });

const daftar = await this.prisma.produk.findMany({
  where: { harga: { gte: 50000 } },
  orderBy: { harga: "asc" },
  select: { id: true, nama: true, harga: true },
});

await this.prisma.produk.update({
  where: { id: 1 },
  data: { stok: { decrement: 1 } },
});`,
      },
      tabel: {
        judul: "Method CRUD Prisma Client",
        kolom: ["Method", "Hasil", "Catatan"],
        baris: [
          ["create({ data })", "Baris baru", "Field wajib diperiksa tipe."],
          [
            "findUnique({ where })",
            "Satu baris atau null",
            "where harus field unik atau id.",
          ],
          [
            "findFirst({ where })",
            "Baris pertama yang cocok atau null",
            "Dengan orderBy untuk kepastian.",
          ],
          [
            "findMany({ where, orderBy })",
            "Array baris",
            "Tambahkan take dan skip untuk halaman.",
          ],
          [
            "update({ where, data })",
            "Baris terubah",
            "Error P2025 bila tidak ada.",
          ],
          [
            "delete({ where })",
            "Baris terhapus",
            "Perhatikan relasi dan cascade.",
          ],
          ["count({ where })", "Jumlah baris", "Untuk meta pagination."],
          ["upsert", "Buat atau ubah", "Berguna untuk seed dan sinkronisasi."],
        ],
      },
      hasil:
        "Query terbaca seperti bahasa domain dan hasilnya bertipe. select membatasi kolom agar respons tidak membawa field sensitif.",
      contoh: {
        lang: "ts",
        code: `const murah = await this.prisma.produk.findMany({
  where: { harga: { lt: 50000 }, stok: { gt: 0 } },
  orderBy: { harga: "asc" },
  take: 5,
});
console.log(murah.map((p) => p.nama));`,
        output: `[ 'Teh Melati', 'Gula Aren 500g' ]`,
      },
      error: [
        [
          "P2025 Record to update not found",
          "update atau delete pada id yang tidak ada. Tangkap dan petakan ke 404.",
        ],
        [
          "Unknown argument namaa",
          "Salah eja field; TypeScript dan Prisma menolak. Perbaiki sesuai schema.",
        ],
        [
          "Mengembalikan passwordHash",
          "findMany tanpa select membawa semua kolom. Gunakan select eksplisit untuk pengguna.",
        ],
      ],
      catatan: [
        "findUnique mengembalikan null, bukan error; tangani null sebagai 404 di service.",
        "Operator filter: equals, contains, gt, gte, lt, lte, in, notIn.",
        "Mode insensitive untuk pencarian contains yang tidak peka huruf.",
      ],
      refs: [PRISMA_CRUD],
    },
    {
      definisi:
        "Relasi Prisma menghubungkan model, misalnya Pengguna punya banyak Pesanan dan Pesanan milik satu Pengguna. Query relasi memakai include untuk mengambil data terkait, atau select bersarang untuk memilih field tertentu. Menulis relasi memakai connect atau create bersarang dalam satu operasi.",
      sintaks: {
        lang: "prisma",
        code: `model Pesanan {
  id         Int      @id @default(autoincrement())
  penggunaId Int      @map("pengguna_id")
  pengguna   Pengguna @relation(fields: [penggunaId], references: [id])
  total      Int
  status     String   @default("baru")

  @@map("pesanan")
}`,
      },
      tabel: {
        judul: "Pola query dan tulis relasi",
        kolom: ["Pola", "Kegunaan", "Contoh"],
        baris: [
          [
            "include: { pesanan: true }",
            "Ambil relasi utuh",
            "Pengguna beserta pesanannya.",
          ],
          [
            "select bersarang",
            "Pilih field relasi",
            "pesanan: { select: { id: true, total: true } }",
          ],
          [
            "connect: { id }",
            "Hubungkan ke baris yang ada",
            "pengguna: { connect: { id: 7 } }",
          ],
          [
            "create bersarang",
            "Buat relasi sekalian",
            "items: { create: [...] } dalam satu transaksi implisit.",
          ],
          [
            "where relasi some/every/none",
            "Saring berdasarkan relasi",
            "Pengguna yang punya pesanan selesai.",
          ],
          [
            "_count",
            "Hitung relasi tanpa mengambilnya",
            "include: { _count: { select: { pesanan: true } } }",
          ],
        ],
      },
      hasil:
        "Data terkait diambil dalam query yang efisien dan bertipe, tanpa menulis JOIN manual dan tanpa N+1 yang tidak disadari.",
      contoh: {
        lang: "ts",
        code: `const pengguna = await this.prisma.pengguna.findUnique({
  where: { id: 7 },
  select: {
    nama: true,
    pesanan: {
      orderBy: { id: "desc" },
      take: 3,
      select: { id: true, total: true, status: true },
    },
  },
});`,
        output: `{"nama":"Budi","pesanan":[{"id":100,"total":170000,"status":"baru"}]}`,
      },
      error: [
        [
          "Foreign key constraint failed",
          "connect ke id yang tidak ada. Periksa keberadaan dulu atau tangkap P2003.",
        ],
        [
          "include semua relasi tanpa batas",
          "Respons membengkak. Gunakan select dan take pada relasi daftar.",
        ],
        [
          "Relasi dua arah tidak lengkap",
          "Prisma meminta field relasi di kedua model. Tambahkan sisi sebaliknya.",
        ],
      ],
      catatan: [
        "onDelete: Cascade atau Restrict diputuskan sadar di schema, bukan bawaan diam-diam.",
        "Untuk daftar besar, _count lebih ringan daripada include penuh.",
        "Relasi many-to-many eksplisit lewat model penghubung bila butuh kolom tambahan seperti jumlah dan harga_satuan.",
      ],
      refs: [PRISMA_REL, PRISMA_SCHEMA],
    },
    {
      definisi:
        "Transaksi Prisma mengelompokkan beberapa operasi agar semua berhasil atau semua batal. Bentuk interaktif $transaction(async (tx) => ...) memberi client transaksi untuk logika bercabang, misalnya membaca stok lalu mengurangi dan membuat pesanan. Bentuk array cocok untuk operasi yang sudah diketahui.",
      sintaks: {
        lang: "ts",
        code: `const pesanan = await this.prisma.$transaction(async (tx) => {
  const produk = await tx.produk.updateMany({
    where: { id: produkId, stok: { gte: jumlah } },
    data: { stok: { decrement: jumlah } },
  });
  if (produk.count === 0) {
    throw new ConflictException("stok tidak cukup");
  }
  return tx.pesanan.create({
    data: { penggunaId, total: harga * jumlah },
  });
});`,
      },
      tabel: {
        judul: "Bentuk transaksi Prisma",
        kolom: ["Bentuk", "Kapan dipakai", "Catatan"],
        baris: [
          [
            "$transaction([a, b])",
            "Operasi tetap, tanpa cabang",
            "Semua jalan atau semua batal.",
          ],
          [
            "$transaction(async (tx) => ...)",
            "Perlu membaca lalu memutuskan",
            "Semua query wajib lewat tx.",
          ],
          [
            "throw di dalam callback",
            "Membatalkan transaksi",
            "Error diteruskan ke pemanggil.",
          ],
          [
            "timeout dan maxWait",
            "Batas waktu transaksi",
            "Atur bila transaksi memang panjang.",
          ],
          [
            "isolationLevel",
            "Level isolasi PostgreSQL",
            "Serializable untuk kasus sangat ketat.",
          ],
        ],
      },
      hasil:
        "Stok dan pesanan berubah bersama atau tidak sama sekali. Melempar exception di dalam callback otomatis me-rollback.",
      contoh: {
        lang: "ts",
        code: `await this.prisma.$transaction([
  this.prisma.produk.update({ where: { id: 1 }, data: { stok: { decrement: 2 } } }),
  this.prisma.pesanan.create({ data: { penggunaId: 7, total: 170000 } }),
]);`,
        output: `pesanan 100 dibuat, stok produk 1 berkurang 2`,
      },
      error: [
        [
          "Query lewat this.prisma di dalam callback",
          "Operasi itu di luar transaksi. Selalu pakai tx.",
        ],
        [
          "Transaction already closed",
          "Transaksi melewati timeout. Persingkat, jangan panggil API luar di dalamnya.",
        ],
        [
          "Deadlock atau write conflict",
          "Urutan akses baris tidak konsisten. Samakan urutan dan siapkan retry terbatas.",
        ],
      ],
      catatan: [
        "updateMany bersyarat stok membuat pengurangan atomik tanpa membaca dulu.",
        "Jangan menahan transaksi selama panggilan jaringan eksternal.",
        "Nested create Prisma sudah transaksional untuk satu operasi.",
      ],
      refs: [PRISMA_TX],
    },
    {
      definisi:
        "Pagination dan filtering membatasi daftar yang dikembalikan: take dan skip untuk halaman, where untuk saringan, orderBy untuk urutan stabil. Total dihitung dengan count memakai where yang sama, lalu respons membawa data dan meta.",
      sintaks: {
        lang: "ts",
        code: `const halaman = Math.max(1, query.page ?? 1);
const perHalaman = Math.min(100, Math.max(1, query.limit ?? 20));
const where = {
  ...(query.q ? { nama: { contains: query.q, mode: "insensitive" as const } } : {}),
  ...(query.kategori ? { kategori: query.kategori } : {}),
};

const [data, total] = await this.prisma.$transaction([
  this.prisma.produk.findMany({
    where,
    orderBy: [{ dibuatPada: "desc" }, { id: "desc" }],
    skip: (halaman - 1) * perHalaman,
    take: perHalaman,
  }),
  this.prisma.produk.count({ where }),
]);

return { data, meta: { page: halaman, limit: perHalaman, total } };`,
      },
      tabel: {
        judul: "Parameter daftar produk",
        kolom: ["Parameter", "Padanan Prisma", "Validasi"],
        baris: [
          ["page", "skip = (page - 1) * limit", "Minimal 1."],
          ["limit", "take", "1 sampai 100."],
          ["q", "nama contains insensitive", "Panjang wajar."],
          [
            "kategori",
            "where kategori equals",
            "Nilai dari daftar yang dikenal.",
          ],
          ["sort", "orderBy dari daftar putih", "terbaru, termurah, termahal."],
          ["meta.total", "count dengan where sama", "Untuk jumlah halaman."],
        ],
      },
      hasil:
        "Klien menerima satu halaman data dan meta yang benar. Query data dan count berjalan dalam satu transaksi agar konsisten.",
      contoh: {
        lang: "bash",
        code: `curl "localhost:3000/produk?q=kopi&page=1&limit=2"`,
        output: `{"data":[{"id":3,"nama":"Kopi Robusta"}],"meta":{"page":1,"limit":2,"total":2}}`,
      },
      error: [
        [
          "skip negatif dari page 0",
          "Jepit page minimal 1 sebelum menghitung skip.",
        ],
        [
          "Urutan berubah antar halaman",
          "orderBy tidak unik. Tambahkan id sebagai penentu akhir.",
        ],
        [
          "count tanpa where",
          "Total tidak cocok dengan saringan. Pakai where yang sama persis.",
        ],
      ],
      catatan: [
        "Validasi query dengan DTO dan class-transformer agar angka benar-benar number.",
        "Cursor pagination lebih stabil untuk data yang sangat sering berubah.",
        "Index pada kolom filter dan urutan menjaga query tetap cepat.",
      ],
      refs: [PRISMA_CRUD],
    },
    {
      definisi:
        "Error Prisma membawa kode yang stabil, misalnya P2002 untuk pelanggaran unik dan P2025 untuk data tidak ditemukan. Service menangkap PrismaClientKnownRequestError, membaca kodenya, dan menerjemahkannya menjadi exception HTTP NestJS yang tepat, bukan membocorkan detail database.",
      sintaks: {
        lang: "ts",
        code: `import { Prisma } from "../../generated/prisma/client";

try {
  return await this.prisma.pengguna.create({ data });
} catch (error) {
  if (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    error.code === "P2002"
  ) {
    throw new ConflictException("email sudah terdaftar");
  }
  throw error;
}`,
      },
      tabel: {
        judul: "Kode error Prisma yang umum",
        kolom: ["Kode", "Arti", "Status HTTP"],
        baris: [
          ["P2002", "Pelanggaran unique", "409 Conflict"],
          ["P2025", "Record tidak ditemukan", "404 Not Found"],
          ["P2003", "Pelanggaran foreign key", "422 atau 400"],
          ["P2014", "Relasi wajib dilanggar", "422"],
          [
            "P2024",
            "Timeout mengambil koneksi pool",
            "503, periksa pool dan query lambat",
          ],
          ["P1001", "Database tidak terjangkau", "503, periksa koneksi"],
        ],
      },
      hasil:
        "Klien menerima status dan pesan yang bisa ditindaklanjuti. Error tak dikenal tetap naik sebagai 500 dan tercatat di log.",
      contoh: {
        lang: "bash",
        code: `curl -i -X POST localhost:3000/auth/daftar -d '{"email":"budi@contoh.id","password":"rahasia123"}' -H "Content-Type: application/json"`,
        output: `HTTP/1.1 409 Conflict
{"statusCode":409,"message":"email sudah terdaftar"}`,
      },
      error: [
        [
          "Menangkap semua error jadi 400",
          "Menyembunyikan bug. Petakan kode yang dikenal, sisanya lempar ulang.",
        ],
        [
          "Pesan Prisma mentah ke klien",
          "Membocorkan nama tabel dan kolom. Balas pesan domain.",
        ],
        [
          "instanceof gagal",
          "Import Prisma dari paket yang berbeda dengan client. Ambil dari generated client yang sama.",
        ],
      ],
      catatan: [
        "Filter exception global bisa memetakan kode Prisma secara terpusat.",
        "Catat kode dan target error di log server untuk penelusuran.",
        "Constraint database tetap penjaga terakhir walau validasi aplikasi sudah ada.",
      ],
      refs: [PRISMA_ERR],
    },
  ],
  "nestjs-auth": [
    {
      definisi:
        "Hash password di NestJS memakai bcrypt yang sengaja lambat dan bersalt. PasswordService membungkus hash dan compare agar seluruh aplikasi memakai cost yang sama. Password asli tidak pernah disimpan atau dicatat.",
      sintaks: {
        lang: "ts",
        code: `import { Injectable } from "@nestjs/common";
import * as bcrypt from "bcrypt";

@Injectable()
export class PasswordService {
  private readonly cost = 12;

  hash(password: string): Promise<string> {
    return bcrypt.hash(password, this.cost);
  }

  cek(hash: string, password: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }
}`,
      },
      tabel: {
        judul: "Fungsi bcrypt di Node",
        kolom: ["Fungsi", "Hasil", "Catatan"],
        baris: [
          [
            "bcrypt.hash(pw, cost)",
            "Hash 60 karakter bersalt",
            "Asinkron, jangan versi Sync di request.",
          ],
          [
            "bcrypt.compare(pw, hash)",
            "boolean kecocokan",
            "Urutan: password dulu, lalu hash.",
          ],
          [
            "cost 12",
            "Sekitar 250 ms di server umum",
            "Ukur dan sesuaikan perangkat.",
          ],
          [
            "bcrypt.genSalt(cost)",
            "Salt terpisah",
            "hash sudah mengurus salt sendiri.",
          ],
          ["Alternatif", "argon2 (Argon2id)", "Pilihan OWASP pertama."],
        ],
      },
      hasil:
        "Kolom passwordHash berisi hash yang tidak bisa dibalik. Login membandingkan tanpa pernah mengetahui password asli dari database.",
      contoh: {
        lang: "ts",
        code: `const hash = await password.hash("rahasia123");
console.log(hash);
console.log(await password.cek(hash, "rahasia123"));`,
        output: `$2b$12$LJ3m4y9cLYpQapfLpJk9uOe8kQ0sF1nZ2xY3wV4uT5sR6qP7oN8mL
true`,
      },
      error: [
        [
          "compare selalu false",
          "Urutan argumen terbalik atau hash terpotong kolom. Periksa keduanya.",
        ],
        [
          "hashSync memblokir event loop",
          "Pakai versi asinkron agar request lain tidak tertahan.",
        ],
        [
          "Cost terlalu tinggi",
          "Login lambat dan mudah diserang DoS. Ukur di server produksi.",
        ],
      ],
      catatan: [
        "Jangan log password, hash, atau DTO auth utuh.",
        "Validasi panjang password di DTO, minimal 8 dan batas atas wajar.",
        "Naikkan cost berkala; hash lama diperbarui saat login berhasil.",
      ],
      refs: [OWASP_PW, NEST_AUTH],
    },
    {
      definisi:
        "Register NestJS memvalidasi DTO, meng-hash password, lalu membuat pengguna lewat Prisma dengan select aman. Email ganda ditangkap dari kode P2002 dan menjadi ConflictException 409. Respons tidak pernah membawa passwordHash.",
      sintaks: {
        lang: "ts",
        code: `async daftar(dto: DaftarDto) {
  const passwordHash = await this.password.hash(dto.password);
  try {
    return await this.prisma.pengguna.create({
      data: { nama: dto.nama, email: dto.email.toLowerCase(), passwordHash },
      select: { id: true, nama: true, email: true, peran: true },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      throw new ConflictException("email sudah terdaftar");
    }
    throw error;
  }
}`,
      },
      tabel: {
        judul: "Langkah register dan hasilnya",
        kolom: ["Langkah", "Pemeriksaan", "Status gagal"],
        baris: [
          ["ValidationPipe pada DTO", "Email valid, password minimal 8", "400"],
          ["Normalisasi email", "toLowerCase dan trim", "Mencegah akun ganda."],
          ["Hash bcrypt", "Cost sesuai", "500 bila internal"],
          ["Prisma create + select", "UNIQUE email", "409"],
          ["Respons", "Tanpa passwordHash", "201"],
        ],
      },
      hasil:
        "Akun tercipta aman dan klien menerima data publik saja. Percobaan email sama menghasilkan 409 yang jelas.",
      contoh: {
        lang: "bash",
        code: `curl -i -X POST localhost:3000/auth/daftar \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Budi","email":"budi@contoh.id","password":"rahasia123"}'`,
        output: `HTTP/1.1 201 Created
{"id":7,"nama":"Budi","email":"budi@contoh.id","peran":"pengguna"}`,
      },
      error: [
        [
          "passwordHash ikut terkirim",
          "create tanpa select. Selalu select field publik.",
        ],
        [
          "Dua register bersamaan lolos",
          "Mengandalkan cek manual. Constraint UNIQUE dan P2002 adalah penjaga.",
        ],
        [
          "DTO menerima field peran",
          "Pengguna mengangkat dirinya jadi admin. Whitelist DTO dan buang field asing.",
        ],
      ],
      catatan: [
        "Aktifkan whitelist dan forbidNonWhitelisted pada ValidationPipe global.",
        "Peran awal selalu pengguna; admin dibuat lewat seed atau perintah khusus.",
        "Rate limit endpoint daftar dan masuk.",
      ],
      refs: [NEST_AUTH, PRISMA_ERR],
    },
    {
      definisi:
        "Login memeriksa email dan password, lalu menerbitkan JWT access token lewat JwtService. Modul JWT dikonfigurasi asinkron dari ConfigService agar secret datang dari environment. Pesan gagal selalu generik agar tidak membocorkan keberadaan akun.",
      sintaks: {
        lang: "ts",
        code: `JwtModule.registerAsync({
  inject: [ConfigService],
  useFactory: (config: ConfigService) => ({
    secret: config.getOrThrow<string>("JWT_SECRET"),
    signOptions: { expiresIn: "15m" },
  }),
})

async masuk(dto: MasukDto) {
  const pengguna = await this.prisma.pengguna.findUnique({
    where: { email: dto.email.toLowerCase() },
  });
  if (!pengguna || !(await this.password.cek(pengguna.passwordHash, dto.password))) {
    throw new UnauthorizedException("email atau password salah");
  }
  return {
    accessToken: await this.jwt.signAsync({
      sub: pengguna.id,
      email: pengguna.email,
      peran: pengguna.peran,
    }),
  };
}`,
      },
      tabel: {
        judul: "Klaim dan opsi token",
        kolom: ["Klaim / opsi", "Isi", "Catatan"],
        baris: [
          ["sub", "Id pengguna", "Identitas utama."],
          ["peran", "pengguna atau admin", "Untuk role guard."],
          [
            "expiresIn 15m",
            "Umur access token",
            "Pendek, refresh token yang panjang.",
          ],
          ["secret dari env", "Kunci HMAC", "Minimal 32 karakter acak."],
          [
            "signAsync",
            "Tanda tangani klaim",
            "exp dan iat ditambah otomatis.",
          ],
        ],
      },
      hasil:
        "Login benar menghasilkan accessToken. Email tidak ada dan password salah menghasilkan 401 dengan pesan yang sama persis.",
      contoh: {
        lang: "bash",
        code: `curl -X POST localhost:3000/auth/masuk \\
  -H "Content-Type: application/json" \\
  -d '{"email":"budi@contoh.id","password":"rahasia123"}'`,
        output: `{"accessToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjcsInBlcmFuIjoicGVuZ2d1bmEifQ.tanda-tangan"}`,
      },
      error: [
        [
          "getOrThrow melempar saat startup",
          "JWT_SECRET belum diatur. Itu memang diinginkan: gagal cepat.",
        ],
        [
          "Pesan beda untuk email tidak ada",
          "Membocorkan akun. Samakan pesan dan status.",
        ],
        [
          "Payload berisi data sensitif",
          "JWT bisa dibaca siapa pun. Hanya klaim identitas.",
        ],
      ],
      catatan: [
        "Pertimbangkan membandingkan hash dummy saat pengguna tidak ada agar waktu respons seragam.",
        "Access token dikirim header Authorization Bearer, bukan query string.",
        "Catat login gagal untuk deteksi serangan, tanpa password.",
      ],
      refs: [NEST_AUTH, RFC7519],
    },
    {
      definisi:
        "JwtStrategy Passport memverifikasi token dari header Authorization dan mengubah payload menjadi request.user. JwtAuthGuard adalah AuthGuard('jwt') yang dipasang per route atau global. Token rusak, kedaluwarsa, atau tidak ada menghasilkan 401 sebelum handler berjalan.",
      sintaks: {
        lang: "ts",
        code: `@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(config: ConfigService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.getOrThrow<string>("JWT_SECRET"),
    });
  }

  validate(payload: { sub: number; email: string; peran: string }) {
    return { id: payload.sub, email: payload.email, peran: payload.peran };
  }
}

@Injectable()
export class JwtAuthGuard extends AuthGuard("jwt") {}`,
      },
      tabel: {
        judul: "Bagian strategi dan guard JWT",
        kolom: ["Bagian", "Tugas", "Catatan"],
        baris: [
          [
            "jwtFromRequest",
            "Ambil token dari header Bearer",
            "Jangan dari query string.",
          ],
          ["secretOrKey", "Kunci verifikasi", "Sama dengan kunci penerbit."],
          [
            "ignoreExpiration false",
            "Token kedaluwarsa ditolak",
            "Jangan pernah true di produksi.",
          ],
          [
            "validate(payload)",
            "Payload menjadi request.user",
            "Bentuk user ditentukan di sini.",
          ],
          [
            "@UseGuards(JwtAuthGuard)",
            "Lindungi route",
            "Atau APP_GUARD global plus decorator publik.",
          ],
        ],
      },
      hasil:
        "Handler terlindungi menerima request.user yang sudah terverifikasi. Tanpa token sah, respons 401 dan handler tidak jalan.",
      contoh: {
        lang: "bash",
        code: `curl -i localhost:3000/auth/profil
curl -i localhost:3000/auth/profil -H "Authorization: Bearer <redacted>`,
        output: `HTTP/1.1 401 Unauthorized
{"statusCode":401,"message":"Unauthorized"}

HTTP/1.1 200 OK
{"id":7,"email":"budi@contoh.id","peran":"pengguna"}`,
      },
      error: [
        [
          "Strategy tidak terdaftar",
          "JwtStrategy belum masuk providers AuthModule.",
        ],
        [
          "secretOrKey kosong",
          "ConfigModule belum global atau env belum dimuat.",
        ],
        [
          "Semua route termasuk login kena guard",
          "Pasang guard per route, atau tandai route publik bila global.",
        ],
      ],
      catatan: [
        "validate bisa memeriksa pengguna masih ada dan aktif di database bila perlu pencabutan cepat.",
        "Bentuk request.user konsisten: id, email, peran.",
        "Uji token kedaluwarsa dan token tanda tangan salah, bukan hanya tanpa token.",
      ],
      refs: [NEST_AUTH, NEST_GUARDS],
    },
    {
      definisi:
        "Decorator parameter kustom mengambil pengguna saat ini dari request dengan rapi. createParamDecorator membaca request.user yang diisi guard, sehingga handler menulis @PenggunaSaatIni() pengguna alih-alih mengakses request mentah di mana-mana.",
      sintaks: {
        lang: "ts",
        code: `export const PenggunaSaatIni = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): PenggunaToken => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);

@Get("profil")
@UseGuards(JwtAuthGuard)
profil(@PenggunaSaatIni() pengguna: PenggunaToken) {
  return pengguna;
}`,
      },
      tabel: {
        judul: "Bagian decorator parameter",
        kolom: ["Bagian", "Arti", "Catatan"],
        baris: [
          [
            "createParamDecorator",
            "Membuat decorator parameter",
            "Dari @nestjs/common.",
          ],
          [
            "ExecutionContext",
            "Akses request saat ini",
            "switchToHttp untuk REST.",
          ],
          [
            "request.user",
            "Diisi JwtStrategy.validate",
            "Hanya ada setelah guard jalan.",
          ],
          ["Tipe PenggunaToken", "Kontrak bentuk user", "Handler bebas any."],
          [
            "Data decorator",
            "Argumen opsional decorator",
            "Misalnya @PenggunaSaatIni('id').",
          ],
        ],
      },
      hasil:
        "Handler bersih dan bertipe. Kepemilikan data diperiksa memakai pengguna.id dari token, bukan dari body atau query.",
      contoh: {
        lang: "ts",
        code: `@Get("pesanan")
@UseGuards(JwtAuthGuard)
pesananSaya(@PenggunaSaatIni() pengguna: PenggunaToken) {
  return this.pesanan.milikPengguna(pengguna.id);
}`,
        output: `GET /pesanan -> hanya pesanan milik pengguna token`,
      },
      error: [
        [
          "pengguna undefined di handler",
          "Guard belum dipasang pada route itu. Decorator tidak menggantikan guard.",
        ],
        [
          "Mengambil id pengguna dari query",
          "Bisa dipalsukan. Selalu dari token terverifikasi.",
        ],
        [
          "Tipe any menyebar",
          "Definisikan PenggunaToken dan pakai di semua handler.",
        ],
      ],
      catatan: [
        "Decorator yang sama bisa mengambil satu field: @PenggunaSaatIni('peran').",
        "Untuk GraphQL, konteksnya berbeda; decorator ini khusus HTTP.",
        "Uji decorator lewat test handler dengan user palsu.",
      ],
      refs: [NEST_GUARDS, NEST_AUTH],
    },
    {
      definisi:
        "Role guard membaca metadata peran yang dipasang decorator @Peran pada handler, lalu membandingkannya dengan peran di request.user. Reflector mengambil metadata dari handler atau class. Tanpa metadata, route terbuka bagi pengguna terautentikasi; peran kurang menghasilkan 403.",
      sintaks: {
        lang: "ts",
        code: `export const PERAN_KEY = "peran";
export const Peran = (...peran: string[]) => SetMetadata(PERAN_KEY, peran);

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const diizinkan = this.reflector.getAllAndOverride<string[]>(PERAN_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!diizinkan) return true;
    const request = context.switchToHttp().getRequest();
    return diizinkan.includes(request.user?.peran);
  }
}

@Delete(":id")
@Peran("admin")
@UseGuards(JwtAuthGuard, RolesGuard)
hapus() { return { terhapus: true }; }`,
      },
      tabel: {
        judul: "Urutan dan hasil guard",
        kolom: ["Keadaan", "Guard yang menolak", "Status"],
        baris: [
          ["Tanpa token", "JwtAuthGuard", "401"],
          ["Pengguna biasa ke route admin", "RolesGuard", "403"],
          ["Admin ke route admin", "Tidak ada", "Berhasil"],
          [
            "Route tanpa @Peran",
            "RolesGuard melewatkan",
            "Pengguna terautentikasi boleh",
          ],
          [
            "Metadata di class",
            "Berlaku semua handler",
            "Handler bisa menimpa dengan @Peran sendiri",
          ],
        ],
      },
      hasil:
        "Otorisasi deklaratif di atas handler. Urutan guard penting: autentikasi dulu, baru peran.",
      contoh: {
        lang: "bash",
        code: `curl -i -X DELETE localhost:3000/produk/1 -H "Authorization: Bearer <redacted>`,
        output: `HTTP/1.1 403 Forbidden
{"statusCode":403,"message":"Forbidden resource"}`,
      },
      error: [
        [
          "RolesGuard jalan sebelum JwtAuthGuard",
          "request.user kosong, semua ditolak. Urutkan UseGuards dengan benar.",
        ],
        ["Peran dari body dipercaya", "Ambil hanya dari token."],
        [
          "Metadata tidak terbaca",
          "Kunci SetMetadata dan Reflector berbeda. Pakai konstanta PERAN_KEY yang sama.",
        ],
      ],
      catatan: [
        "Selain peran, periksa kepemilikan data di service.",
        "Untuk izin halus, naik ke permission seperti produk:hapus.",
        "Uji matriks 401, 403, sukses untuk endpoint admin.",
      ],
      refs: [NEST_GUARDS],
    },
    {
      definisi:
        "Refresh token NestJS adalah token acak berumur panjang yang hash-nya disimpan di database per perangkat. Endpoint refresh memeriksa hash dan kedaluwarsa, mencabut token lama, lalu menerbitkan pasangan access dan refresh baru. Rotasi ini membuat token curian cepat ketahuan saat dipakai ulang.",
      sintaks: {
        lang: "ts",
        code: `async refresh(mentah: string) {
  const hash = createHash("sha256").update(mentah).digest("hex");
  const baris = await this.prisma.refreshToken.findUnique({ where: { hash } });
  if (!baris || baris.kedaluwarsaPada < new Date() || baris.dicabutPada) {
    throw new UnauthorizedException("sesi tidak valid");
  }
  await this.prisma.refreshToken.update({
    where: { id: baris.id },
    data: { dicabutPada: new Date() },
  });
  return this.terbitkanPasangan(baris.penggunaId);
}`,
      },
      tabel: {
        judul: "Kolom tabel refresh token",
        kolom: ["Kolom", "Isi", "Catatan"],
        baris: [
          ["hash", "SHA-256 token acak, unik", "Token mentah tidak disimpan."],
          ["penggunaId", "Pemilik sesi", "Relasi ke pengguna."],
          [
            "kedaluwarsaPada",
            "Batas umur, misalnya 30 hari",
            "Periksa tiap refresh.",
          ],
          [
            "dicabutPada",
            "Waktu dicabut atau null",
            "Rotasi dan logout mengisinya.",
          ],
          [
            "perangkat",
            "Label perangkat opsional",
            "Untuk daftar sesi pengguna.",
          ],
        ],
      },
      hasil:
        "Sesi panjang tanpa login ulang, tetapi bisa dicabut per perangkat. Token lama yang dipakai lagi ditolak.",
      contoh: {
        lang: "bash",
        code: `curl -X POST localhost:3000/auth/refresh \\
  -H "Content-Type: application/json" \\
  -d '{"refreshToken":"token-acak-panjang"}'`,
        output: `{"accessToken":"eyJ...baru","refreshToken":"token-acak-baru"}`,
      },
      error: [
        ["Token lama masih berlaku", "Rotasi belum mencabut baris lama."],
        [
          "Token mentah di database",
          "Simpan hash saja; kebocoran database tidak membocorkan sesi.",
        ],
        [
          "Logout tidak mencabut",
          "Endpoint logout wajib menandai dicabutPada.",
        ],
      ],
      catatan: [
        "Pemakaian ulang token tercabut adalah tanda pencurian: cabut semua sesi pengguna.",
        "Untuk web, cookie httpOnly lebih aman daripada localStorage.",
        "Bersihkan baris kedaluwarsa berkala agar tabel tidak membengkak.",
      ],
      refs: [NEST_AUTH, RFC7519],
    },
    {
      definisi:
        "Konfigurasi secret NestJS memakai ConfigModule global dengan fungsi validate yang memeriksa variabel wajib saat startup. JWT_SECRET dan DATABASE_URL yang kurang atau terlalu pendek membuat aplikasi gagal mulai dengan pesan jelas, bukan error aneh saat request pertama.",
      sintaks: {
        lang: "ts",
        code: `export function validate(config: Record<string, unknown>) {
  const secret = config.JWT_SECRET;
  if (typeof secret !== "string" || secret.length < 32) {
    throw new Error("JWT_SECRET wajib ada dan minimal 32 karakter");
  }
  if (!config.DATABASE_URL) {
    throw new Error("DATABASE_URL wajib ada");
  }
  return config;
}

ConfigModule.forRoot({ isGlobal: true, validate })`,
      },
      tabel: {
        judul: "Aturan secret dan konfigurasi",
        kolom: ["Aturan", "Alasan", "Contoh"],
        baris: [
          [
            "Validate saat startup",
            "Gagal cepat dan jelas",
            "Fungsi validate ConfigModule.",
          ],
          [
            "getOrThrow untuk wajib",
            "Tidak ada undefined diam-diam",
            "config.getOrThrow('JWT_SECRET')",
          ],
          [
            ".env tidak di-commit",
            "Git mengingat selamanya",
            ".env.example tanpa nilai.",
          ],
          [
            "Secret beda per lingkungan",
            "Bocor dev tidak kena produksi",
            "Nilai staging dan produksi terpisah.",
          ],
          ["Panjang minimal 32", "Sulit ditebak", "openssl rand -hex 32"],
        ],
      },
      hasil:
        "Aplikasi hanya berjalan dengan konfigurasi lengkap. Repositori bersih dan tiap lingkungan memakai secret sendiri.",
      contoh: {
        lang: "bash",
        code: `npm run start:prod`,
        output: `Error: JWT_SECRET wajib ada dan minimal 32 karakter`,
      },
      error: [
        [
          "Secret ter-commit",
          "Anggap bocor, rotasi segera, jangan hanya menghapus berkas.",
        ],
        [
          "process.env tersebar di kode",
          "Sulit divalidasi dan diuji. Lewat ConfigService.",
        ],
        [
          "Nilai bawaan secret di kode",
          "Produksi bisa jalan dengan secret yang diketahui publik. Tanpa bawaan.",
        ],
      ],
      catatan: [
        "Di platform deploy, isi environment lewat dashboard atau secret manager.",
        "Rotasi JWT secret membatalkan token lama; access token pendek membuat transisi singkat.",
        "Dokumentasikan nama variabel di .env.example dan README.",
      ],
      refs: [NEST_CONFIG],
    },
  ],
}
