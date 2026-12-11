/* Dokumentasi lengkap jalur TypeScript lanjutan bagian 2
   (Fase BE-DOK-2): Testing NestJS, Arsitektur NestJS, Proyek Akhir
   NestJS. Urutan array sama dengan urutan lesson di backend-be4.ts
   dan backend-be5.ts. Materi parafrase original Bahasa Indonesia,
   grounded ke dokumentasi NestJS, Jest, dan Prisma. */
import type { BeDocs } from "./backend-data"

const NEST_TEST: [string, string] = [
  "NestJS, Testing",
  "https://docs.nestjs.com/fundamentals/testing",
]
const JEST: [string, string] = [
  "Jest, Getting Started",
  "https://jestjs.io/docs/getting-started",
]
const JEST_MOCK: [string, string] = [
  "Jest, Mock Functions",
  "https://jestjs.io/docs/mock-functions",
]
const NEST_MODULES: [string, string] = [
  "NestJS, Modules",
  "https://docs.nestjs.com/modules",
]
const NEST_PROVIDERS: [string, string] = [
  "NestJS, Custom providers",
  "https://docs.nestjs.com/fundamentals/custom-providers",
]
const NEST_INTERCEPT: [string, string] = [
  "NestJS, Interceptors",
  "https://docs.nestjs.com/interceptors",
]
const NEST_MIDDLEWARE: [string, string] = [
  "NestJS, Middleware",
  "https://docs.nestjs.com/middleware",
]
const NEST_EVENTS: [string, string] = [
  "NestJS, Events",
  "https://docs.nestjs.com/techniques/events",
]
const NEST_CONFIG: [string, string] = [
  "NestJS, Configuration",
  "https://docs.nestjs.com/techniques/configuration",
]
const NEST_LOGGER: [string, string] = [
  "NestJS, Logger",
  "https://docs.nestjs.com/techniques/logger",
]
const PRISMA_TX: [string, string] = [
  "Prisma Client, Transactions",
  "https://www.prisma.io/docs/orm/prisma-client/queries/transactions",
]

export const DOCS_TS3: Record<string, BeDocs[]> = {
  "nestjs-testing": [
    {
      definisi:
        "Unit test service NestJS memakai Test.createTestingModule untuk menyusun module khusus test, lalu mengambil instance service dari container. Dependensi seperti PrismaService diganti mock agar test cepat dan tidak menyentuh database. Jest adalah test runner bawaannya.",
      sintaks: {
        lang: "ts",
        code: `const moduleRef = await Test.createTestingModule({
  providers: [
    ProdukService,
    {
      provide: PrismaService,
      useValue: {
        produk: { findMany: jest.fn().mockResolvedValue([{ id: 1, nama: "Kopi" }]) },
      },
    },
  ],
}).compile();

const service = moduleRef.get(ProdukService);
await expect(service.daftar()).resolves.toHaveLength(1);`,
      },
      tabel: {
        judul: "Bagian unit test NestJS",
        kolom: ["Bagian", "Tugas", "Catatan"],
        baris: [
          [
            "Test.createTestingModule",
            "Module khusus test",
            "Hanya provider yang dibutuhkan.",
          ],
          [
            "useValue mock",
            "Mengganti dependensi asli",
            "Bentuknya meniru yang dipakai service.",
          ],
          [
            "moduleRef.get(Token)",
            "Ambil instance dari container",
            "Sama seperti injection sungguhan.",
          ],
          [
            "describe / it",
            "Kelompok dan kasus test",
            "Nama menyebut perilaku.",
          ],
          ["expect(...).resolves", "Periksa Promise", "Untuk method async."],
          [
            "beforeEach",
            "Susun ulang tiap test",
            "Test tidak saling mencemari.",
          ],
        ],
      },
      hasil:
        "Service teruji dalam milidetik. npm test menjalankan semua berkas .spec.ts dan melaporkan lulus atau gagal per kasus.",
      contoh: {
        lang: "bash",
        code: `npm test -- produk.service.spec.ts`,
        output: `PASS src/produk/produk.service.spec.ts
  ProdukService
    daftar mengembalikan produk dari prisma (4 ms)`,
      },
      error: [
        [
          "Nest can't resolve dependencies",
          "Provider dependensi belum didaftarkan di testing module. Tambahkan mock-nya.",
        ],
        [
          "Mock tidak terpanggil tapi test lulus",
          "Assertion kurang. Periksa hasil dan panggilan mock.",
        ],
        [
          "Test saling mempengaruhi",
          "Mock bersama tidak direset. Pakai beforeEach dan jest.clearAllMocks.",
        ],
      ],
      catatan: [
        "Uji perilaku service, bukan implementasi Prisma.",
        "Satu berkas spec di samping berkas yang diuji.",
        "Nama test dalam bahasa perilaku: menolak stok kurang.",
      ],
      refs: [NEST_TEST, JEST],
    },
    {
      definisi:
        "Mock provider dengan useValue mengganti provider asli dengan objek buatan, dan jest.fn membuat fungsi palsu yang mencatat panggilan serta bisa diatur nilai baliknya. Kombinasi ini menguji service dalam segala skenario, termasuk error dependensi, tanpa database.",
      sintaks: {
        lang: "ts",
        code: `const prismaMock = {
  produk: {
    findUnique: jest.fn(),
    create: jest.fn(),
  },
};

// di test
prismaMock.produk.findUnique.mockResolvedValue({ id: 1, nama: "Kopi", stok: 3 });
prismaMock.produk.findUnique.mockResolvedValueOnce(null);
prismaMock.produk.create.mockRejectedValue(new Error("database mati"));

expect(prismaMock.produk.findUnique).toHaveBeenCalledWith({
  where: { id: 1 },
});`,
      },
      tabel: {
        judul: "API mock Jest yang penting",
        kolom: ["API", "Kegunaan", "Catatan"],
        baris: [
          ["jest.fn()", "Fungsi palsu pencatat panggilan", "Dasar semua mock."],
          [
            "mockResolvedValue(x)",
            "Promise berhasil dengan x",
            "Untuk method async.",
          ],
          ["mockRejectedValue(err)", "Promise gagal", "Menguji jalur error."],
          [
            "mockResolvedValueOnce(x)",
            "Nilai untuk panggilan berikutnya saja",
            "Urutan skenario.",
          ],
          [
            "toHaveBeenCalledWith(...)",
            "Periksa argumen panggilan",
            "Memastikan query yang benar.",
          ],
          [
            "jest.clearAllMocks()",
            "Bersihkan catatan antar test",
            "Di beforeEach.",
          ],
          [
            "jest.spyOn(obj, 'method')",
            "Mengintip method asli",
            "Bila implementasi asli tetap dipakai.",
          ],
        ],
      },
      hasil:
        "Setiap skenario dependensi bisa disimulasikan: data ada, data kosong, dan database gagal, semua deterministik.",
      contoh: {
        lang: "ts",
        code: `it("melempar NotFound bila produk tidak ada", async () => {
  prismaMock.produk.findUnique.mockResolvedValue(null);
  await expect(service.detail(99)).rejects.toThrow(NotFoundException);
});`,
        output: `PASS detail melempar NotFound bila produk tidak ada`,
      },
      error: [
        [
          "Mock mengembalikan undefined",
          "Nilai balik belum diatur untuk method async. Pakai mockResolvedValue.",
        ],
        [
          "Assertion panggilan terlalu rapuh",
          "Memeriksa seluruh objek query raksasa. Periksa bagian pentingnya.",
        ],
        [
          "Mock bocor antar test",
          "clearAllMocks di beforeEach dan atur ulang nilai per test.",
        ],
      ],
      catatan: [
        "Mock hanya meniru permukaan yang dipakai, bukan seluruh Prisma.",
        "Helper buatPrismaMock dipakai bersama antar spec.",
        "Jangan mock yang sedang diuji; mock dependensinya.",
      ],
      refs: [JEST_MOCK, NEST_TEST],
    },
    {
      definisi:
        "Test controller memeriksa lapisan HTTP tipis: controller meneruskan parameter ke service dan mengembalikan hasilnya. Service diganti mock, sehingga yang diuji murni perilaku controller, termasuk pemetaan parameter dan exception yang diteruskan.",
      sintaks: {
        lang: "ts",
        code: `const moduleRef = await Test.createTestingModule({
  controllers: [ProdukController],
  providers: [
    {
      provide: ProdukService,
      useValue: {
        daftar: jest.fn().mockResolvedValue([{ id: 1, nama: "Kopi" }]),
        detail: jest.fn(),
      },
    },
  ],
}).compile();

const controller = moduleRef.get(ProdukController);
await expect(controller.daftar()).resolves.toHaveLength(1);`,
      },
      tabel: {
        judul: "Yang diuji di controller",
        kolom: ["Aspek", "Cara", "Catatan"],
        baris: [
          [
            "Parameter diteruskan",
            "Panggil method dengan argumen, periksa mock",
            "Id string menjadi number bila ada pipe.",
          ],
          [
            "Hasil service dikembalikan",
            "mockResolvedValue lalu expect",
            "Controller tidak mengubah bentuk tanpa alasan.",
          ],
          [
            "Exception diteruskan",
            "mockRejectedValue NotFoundException",
            "Filter global yang memetakan status.",
          ],
          [
            "Decorator route",
            "Tidak diuji di unit test",
            "Itu wilayah e2e test.",
          ],
        ],
      },
      hasil:
        "Controller terbukti tipis dan benar meneruskan. Aturan bisnis tetap teruji di service, bukan diulang di sini.",
      contoh: {
        lang: "ts",
        code: `service.detail.mockResolvedValue({ id: 1, nama: "Kopi" });
await expect(controller.detail(1)).resolves.toEqual({ id: 1, nama: "Kopi" });
expect(service.detail).toHaveBeenCalledWith(1);`,
        output: `PASS ProdukController detail meneruskan id ke service`,
      },
      error: [
        [
          "Menguji logika bisnis di controller test",
          "Logika itu milik service. Pindahkan testnya.",
        ],
        [
          "Controller mengambil Prisma langsung",
          "Tanda lapisan bocor. Controller hanya memanggil service.",
        ],
        [
          "Mock service tidak lengkap",
          "Method yang dipanggil controller belum ada di mock.",
        ],
      ],
      catatan: [
        "Bila controller sangat tipis, e2e test mungkin lebih bernilai daripada unit testnya.",
        "Tetap uji pemetaan parameter yang tidak sepele.",
        "Jangan menguji decorator dengan membaca metadata secara manual.",
      ],
      refs: [NEST_TEST],
    },
    {
      definisi:
        "E2E test menjalankan aplikasi NestJS utuh dan memanggilnya lewat HTTP sungguhan dengan supertest. Ia membuktikan route, pipe, guard, dan serialisasi bekerja bersama. Database diganti mock atau database test khusus agar tetap aman dan cepat.",
      sintaks: {
        lang: "ts",
        code: `const moduleRef = await Test.createTestingModule({
  imports: [AppModule],
})
  .overrideProvider(PrismaService)
  .useValue(prismaMock)
  .compile();

app = moduleRef.createNestApplication();
app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
await app.init();

await request(app.getHttpServer())
  .get("/produk")
  .expect(200)
  .expect((res) => {
    expect(res.body.data).toHaveLength(1);
  });`,
      },
      tabel: {
        judul: "Bagian e2e test",
        kolom: ["Bagian", "Tugas", "Catatan"],
        baris: [
          [
            "overrideProvider",
            "Ganti Prisma dengan mock",
            "Atau pakai database test sungguhan.",
          ],
          [
            "createNestApplication",
            "Aplikasi seperti produksi",
            "Pasang pipe dan filter global yang sama.",
          ],
          [
            "app.init()",
            "Siapkan tanpa listen port",
            "supertest memakai server internal.",
          ],
          [
            "request(server).get/post",
            "Panggilan HTTP",
            "Header dan body seperti klien.",
          ],
          [
            "expect(status)",
            "Periksa status dan body",
            "Termasuk jalur 400, 401, 403, 404.",
          ],
          [
            "app.close() di afterAll",
            "Tutup aplikasi",
            "Mencegah Jest menggantung.",
          ],
        ],
      },
      hasil:
        "Alur HTTP lengkap terbukti: request masuk, validasi, guard, service, respons JSON keluar dengan status benar.",
      contoh: {
        lang: "bash",
        code: `npm run test:e2e`,
        output: `PASS test/produk.e2e-spec.ts
  Produk (e2e)
    GET /produk mengembalikan daftar (38 ms)
    POST /produk tanpa token ditolak 401 (12 ms)`,
      },
      error: [
        [
          "Jest tidak selesai",
          "app.close belum dipanggil atau koneksi database terbuka.",
        ],
        [
          "Pipe global tidak terpasang di test",
          "Validasi lolos di test tapi gagal di produksi, atau sebaliknya. Samakan setup dengan main.",
        ],
        [
          "E2E menyentuh database produksi",
          "overrideProvider atau DATABASE_URL test khusus, selalu.",
        ],
      ],
      catatan: [
        "Fokus e2e pada alur kritis, bukan semua kombinasi; itu tugas unit test.",
        "Helper buatAplikasiTest menyamakan setup antar berkas e2e.",
        "Token test dibuat dengan secret test yang sama dengan konfigurasi aplikasi test.",
      ],
      refs: [NEST_TEST],
    },
    {
      definisi:
        "Test guard memeriksa keputusan canActivate secara langsung: konteks eksekusi palsu dibuat, metadata peran diatur, dan hasil boolean diperiksa. Untuk JwtAuthGuard, yang diuji adalah perilaku menolak tanpa token lewat e2e, sedangkan RolesGuard cocok diuji unit.",
      sintaks: {
        lang: "ts",
        code: `function konteksPalsu(peran: string | undefined): ExecutionContext {
  return {
    getHandler: () => () => undefined,
    getClass: () => class {},
    switchToHttp: () => ({
      getRequest: () => ({ user: peran ? { peran } : undefined }),
    }),
  } as unknown as ExecutionContext;
}

const reflector = { getAllAndOverride: jest.fn().mockReturnValue(["admin"]) };
const guard = new RolesGuard(reflector as unknown as Reflector);

expect(guard.canActivate(konteksPalsu("admin"))).toBe(true);
expect(guard.canActivate(konteksPalsu("pengguna"))).toBe(false);`,
      },
      tabel: {
        judul: "Skenario test RolesGuard",
        kolom: ["Metadata", "Peran pengguna", "Hasil"],
        baris: [
          ["Tidak ada", "pengguna", "true, route terbuka."],
          ["admin", "admin", "true"],
          ["admin", "pengguna", "false, menjadi 403."],
          ["admin", "Tidak ada user", "false"],
          ["admin, pengguna", "pengguna", "true"],
        ],
      },
      hasil:
        "Keputusan otorisasi terkunci tanpa perlu menjalankan HTTP. Kombinasi dengan e2e membuktikan guard terpasang di route yang benar.",
      contoh: {
        lang: "bash",
        code: `npm test -- roles.guard.spec.ts`,
        output: `PASS src/auth/roles.guard.spec.ts
  RolesGuard mengizinkan admin dan menolak pengguna biasa`,
      },
      error: [
        [
          "Konteks palsu tidak lengkap",
          "Guard memanggil method yang belum ada di mock. Tambahkan getHandler dan getClass.",
        ],
        [
          "Reflector asli tanpa metadata",
          "Mock getAllAndOverride agar skenario terkendali.",
        ],
        [
          "Hanya menguji guard, tidak pemasangannya",
          "Tambahkan e2e 403 pada route admin.",
        ],
      ],
      catatan: [
        "canActivate yang mengembalikan false diterjemahkan Nest menjadi 403.",
        "Guard yang melempar exception khusus diuji dengan expect throw.",
        "Jangan menguji Passport internal; uji keputusan guard milikmu.",
      ],
      refs: [NEST_TEST],
    },
    {
      definisi:
        "Test pipe memeriksa transform secara langsung: input masuk, output atau exception keluar. Pipe kustom seperti ParseIdPipe atau pipe validasi DTO diuji tanpa HTTP. ValidationPipe bawaan cukup dibuktikan lewat e2e 400.",
      sintaks: {
        lang: "ts",
        code: `const pipe = new ParseIdPipe();
expect(pipe.transform("42")).toBe(42);
expect(() => pipe.transform("abc")).toThrow(BadRequestException);
expect(() => pipe.transform("-1")).toThrow(BadRequestException);`,
      },
      tabel: {
        judul: "Kasus test pipe",
        kolom: ["Input", "Harapan", "Alasan"],
        baris: [
          ['"42"', "42 number", "Id sah dari path."],
          ['"abc"', "BadRequestException", "Bukan angka."],
          ['"-1" atau "0"', "BadRequestException", "Id harus positif."],
          ['"1.5"', "BadRequestException", "Id bilangan bulat."],
          [
            "undefined",
            "Sesuai kontrak pipe",
            "Tolak atau nilai bawaan, putuskan sadar.",
          ],
        ],
      },
      hasil:
        "Konversi dan penolakan input terkunci. Handler menerima number yang sudah bersih.",
      contoh: {
        lang: "bash",
        code: `npm test -- parse-id.pipe.spec.ts`,
        output: `PASS src/common/parse-id.pipe.spec.ts`,
      },
      error: [
        [
          "Pipe async tidak di-await",
          "transform bisa mengembalikan Promise. Gunakan rejects untuk exception async.",
        ],
        [
          "Metadata argumen diabaikan",
          "Pipe yang bergantung tipe DTO perlu metadata palsu yang sesuai.",
        ],
        [
          "Menguji ValidationPipe bawaan berlebihan",
          "Cukup e2e satu kasus 400; fokus pipe kustom.",
        ],
      ],
      catatan: [
        "ParseIntPipe bawaan sudah menangani banyak kasus; pipe kustom hanya bila aturan khusus.",
        "Pesan exception pipe muncul ke klien, buat yang membantu.",
        "Sertakan kasus batas nol dan negatif.",
      ],
      refs: [NEST_TEST],
    },
    {
      definisi:
        "Coverage Jest menunjukkan baris, cabang, dan function yang dijalankan test. Ambang batas di konfigurasi membuat CI gagal bila cakupan turun di bawah standar tim. Angka ini alat menemukan celah, bukan tujuan itu sendiri.",
      sintaks: {
        lang: "bash",
        code: `npm run test:cov`,
      },
      tabel: {
        judul: "Konfigurasi coverage Jest",
        kolom: ["Pengaturan", "Arti", "Panduan"],
        baris: [
          [
            "collectCoverageFrom",
            "Berkas yang dihitung",
            "src/**/*.ts tanpa main dan module.",
          ],
          [
            "coverageThreshold.global",
            "Ambang minimum",
            "Mulai dari capaian sekarang, naikkan bertahap.",
          ],
          [
            "branches",
            "Cakupan cabang if",
            "Sering paling mengungkap celah error.",
          ],
          ["coverageDirectory", "Folder laporan", "Di-gitignore."],
          [
            "testPathIgnorePatterns",
            "Yang tidak dijalankan",
            "Berkas e2e dipisah konfigurasinya.",
          ],
        ],
      },
      hasil:
        "Laporan HTML dan ringkasan terminal menunjukkan file mana yang belum tersentuh, dan CI menjaga ambangnya.",
      contoh: {
        lang: "bash",
        code: `npm run test:cov`,
        output: `File                | % Stmts | % Branch | % Funcs | % Lines
produk.service.ts   |   92.3  |   85.7   |  100    |  92.3
auth.service.ts     |   88.1  |   80.0   |  100    |  88.1`,
      },
      error: [
        [
          "Coverage menghitung berkas generate",
          "Kecualikan generated dan berkas module deklaratif.",
        ],
        [
          "Ambang terlalu tinggi sejak awal",
          "Tim mulai menulis test asal-asalan. Naikkan bertahap.",
        ],
        [
          "Baris tercakup tapi tidak diperiksa",
          "Assertion lemah. Coverage bukan bukti kebenaran.",
        ],
      ],
      catatan: [
        "Prioritaskan cabang error auth dan transaksi untuk dicakup.",
        "Laporan coverage di CI membantu peninjau melihat celah perubahan.",
        "Jangan menurunkan ambang diam-diam untuk meloloskan CI.",
      ],
      refs: [JEST],
    },
    {
      definisi:
        "Test database NestJS yang aman memakai PostgreSQL khusus test dengan nama berakhiran _test, migration dijalankan dari nol, dan data dibersihkan antar test. Test ini membuktikan query Prisma dan constraint sungguhan, melengkapi unit test bermock.",
      sintaks: {
        lang: "ts",
        code: `beforeAll(async () => {
  if (!process.env.DATABASE_URL?.includes("_test")) {
    throw new Error("DATABASE_URL test wajib berakhiran _test");
  }
  prisma = new PrismaService();
  await prisma.$connect();
});

beforeEach(async () => {
  await prisma.$executeRawUnsafe(
    'TRUNCATE TABLE "pesanan", "produk", "pengguna" RESTART IDENTITY CASCADE',
  );
});

afterAll(async () => {
  await prisma.$disconnect();
});`,
      },
      tabel: {
        judul: "Aturan test database aman",
        kolom: ["Aturan", "Cara", "Alasan"],
        baris: [
          [
            "Database _test terpisah",
            "DATABASE_URL khusus test",
            "Data pengembangan tidak tersentuh.",
          ],
          [
            "Penjaga nama database",
            "Periksa _test sebelum jalan",
            "Mencegah kecelakaan konfigurasi.",
          ],
          [
            "Migration dari nol",
            "prisma migrate deploy di setup",
            "Skema sama dengan produksi.",
          ],
          [
            "Bersihkan antar test",
            "TRUNCATE CASCADE",
            "Test mandiri dan deterministik.",
          ],
          [
            "Serial untuk berkas DB",
            "maxWorkers 1 pada konfigurasi e2e",
            "Menghindari tabrakan data.",
          ],
          [
            "Container di CI",
            "Service PostgreSQL GitHub Actions",
            "Versi sama dengan produksi.",
          ],
        ],
      },
      hasil:
        "Constraint unik, relasi, dan transaksi terbukti di PostgreSQL asli, tanpa risiko menghapus data siapa pun.",
      contoh: {
        lang: "bash",
        code: `DATABASE_URL=postgres://toko:rahasia@localhost:5433/toko_test npm run test:e2e`,
        output: `PASS test/pesanan.e2e-spec.ts
  transaksi stok rollback saat stok kurang`,
      },
      error: [
        [
          "Test menghapus data pengembangan",
          "Penjaga _test belum ada. Tambahkan sebelum test pertama.",
        ],
        [
          "Flaky karena test paralel berbagi tabel",
          "Jalankan berkas database secara serial atau skema per worker.",
        ],
        [
          "Skema test tertinggal",
          "Jalankan migrate deploy di setup CI dan lokal.",
        ],
      ],
      catatan: [
        "Seed data minimal per test, jangan bergantung data sisa.",
        "Test integrasi sedikit dan fokus jalur data kritis.",
        "Samakan versi PostgreSQL lokal, CI, produksi.",
      ],
      refs: [NEST_TEST],
    },
  ],
  "nestjs-arsitektur": [
    {
      definisi:
        "Batas module NestJS berarti tiap fitur punya module sendiri yang menyatakan provider, controller, dan apa yang diekspor untuk module lain. Provider yang tidak diekspor terkunci di dalam module, sehingga kopling antar fitur terlihat dan terkendali.",
      sintaks: {
        lang: "ts",
        code: `@Module({
  imports: [PrismaModule],
  controllers: [ProdukController],
  providers: [ProdukService],
  exports: [ProdukService],
})
export class ProdukModule {}

@Module({
  imports: [ProdukModule, PesananModule, AuthModule],
})
export class AppModule {}`,
      },
      tabel: {
        judul: "Bagian dekorator Module",
        kolom: ["Bagian", "Isi", "Catatan"],
        baris: [
          [
            "imports",
            "Module lain yang provider-nya dibutuhkan",
            "Hanya yang diekspor module itu yang tersedia.",
          ],
          ["controllers", "Controller fitur ini", "Route terdaftar dari sini."],
          [
            "providers",
            "Service dan provider internal",
            "Terkunci kecuali diekspor.",
          ],
          [
            "exports",
            "Yang boleh dipakai module lain",
            "Ekspor sesedikit mungkin.",
          ],
          [
            "@Global()",
            "Module tersedia di mana-mana",
            "Untuk config dan prisma, bukan semua fitur.",
          ],
        ],
      },
      hasil:
        "Struktur aplikasi terbaca dari AppModule: fitur-fitur dan hubungannya jelas. Mengubah internal fitur tidak merembet diam-diam.",
      contoh: {
        lang: "text",
        code: `src/
  produk/   produk.module.ts, controller, service, dto
  pesanan/  pesanan.module.ts, controller, service
  auth/     auth.module.ts, strategi, guard
  prisma/   prisma.module.ts, prisma.service.ts`,
        output: `satu folder per fitur, batas module ditegakkan Nest`,
      },
      error: [
        [
          "Nest can't resolve dependencies",
          "Provider belum diekspor module pemiliknya atau module belum diimpor.",
        ],
        [
          "Circular dependency antar module",
          "Dua fitur saling membutuhkan. Ekstrak bagian bersama atau pakai event.",
        ],
        [
          "Semua provider di AppModule",
          "Batas fitur hilang. Pindahkan ke module fiturnya.",
        ],
      ],
      catatan: [
        "Module per fitur, bukan per lapisan teknis global.",
        "Shared module hanya untuk yang benar-benar bersama, bukan tempat sampah.",
        "Ekspor service, bukan detail internal seperti repository mentah, bila bisa.",
      ],
      refs: [NEST_MODULES],
    },
    {
      definisi:
        "Custom provider memberi nilai, class pengganti, atau hasil factory untuk sebuah token injection. Dipakai untuk konfigurasi, klien eksternal, dan implementasi yang dipilih berdasarkan environment. Token bisa berupa string atau Symbol, disuntikkan dengan @Inject.",
      sintaks: {
        lang: "ts",
        code: `export const OPSI_TOKO = "OPSI_TOKO";

export const opsiTokoProvider = {
  provide: OPSI_TOKO,
  useFactory: (config: ConfigService): OpsiToko => ({
    namaToko: config.getOrThrow<string>("NAMA_TOKO"),
    mataUang: "IDR",
  }),
  inject: [ConfigService],
};

@Injectable()
export class ProdukService {
  constructor(@Inject(OPSI_TOKO) private readonly opsi: OpsiToko) {}
}`,
      },
      tabel: {
        judul: "Jenis custom provider",
        kolom: ["Jenis", "Kegunaan", "Contoh"],
        baris: [
          ["useValue", "Nilai tetap atau mock", "Konfigurasi, mock test."],
          [
            "useClass",
            "Class pengganti token",
            "Implementasi berbeda per environment.",
          ],
          [
            "useFactory",
            "Dibangun dari dependensi lain",
            "Klien API dari ConfigService.",
          ],
          [
            "useExisting",
            "Alias ke provider lain",
            "Nama lama menunjuk provider sama.",
          ],
          [
            "Token string/Symbol",
            "Kunci injection non-class",
            "@Inject(OPSI_TOKO).",
          ],
        ],
      },
      hasil:
        "Komponen menerima nilai siap pakai tanpa tahu cara membuatnya. Test mengganti provider yang sama dengan useValue.",
      contoh: {
        lang: "ts",
        code: `infoToko(): string {
  return \`\${this.opsi.namaToko} (\${this.opsi.mataUang})\`;
}`,
        output: `Toko Berkah (IDR)`,
      },
      error: [
        [
          "Token tidak ditemukan",
          "Provider belum didaftarkan atau token string berbeda. Pakai konstanta bersama.",
        ],
        [
          "Factory async tidak di-await Nest",
          "Nest menunggu factory async selesai sebelum injection. Pastikan mengembalikan Promise.",
        ],
        [
          "useValue berisi keadaan berubah bersama",
          "Objek yang sama dipakai semua. Bekukan atau buat factory.",
        ],
      ],
      catatan: [
        "Symbol token menghindari tabrakan nama string.",
        "Factory adalah tempat menyusun klien eksternal dengan konfigurasi.",
        "Jangan jadikan custom provider jalan pintas menghindari desain module.",
      ],
      refs: [NEST_PROVIDERS],
    },
    {
      definisi:
        "Interceptor membungkus eksekusi handler: sebelum dan sesudah, ia bisa mengubah respons, mengukur waktu, atau menangani error. Berbasis RxJS Observable, interceptor dipasang per handler, per controller, atau global lewat APP_INTERCEPTOR.",
      sintaks: {
        lang: "ts",
        code: `@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const request = context.switchToHttp().getRequest();
    const mulai = Date.now();
    return next.handle().pipe(
      tap(() => {
        this.logger.log(\`\${request.method} \${request.url} \${Date.now() - mulai}ms\`);
      }),
    );
  }
}`,
      },
      tabel: {
        judul: "Kegunaan interceptor",
        kolom: ["Kegunaan", "Operator RxJS", "Contoh"],
        baris: [
          ["Mengukur waktu", "tap", "Log durasi request."],
          ["Membungkus respons", "map", "Semua respons dalam { data: ... }."],
          ["Menangani error", "catchError", "Menerjemahkan error tak dikenal."],
          ["Timeout", "timeout", "Batas waktu handler."],
          ["Cache respons", "of dan tap", "Kembalikan cache tanpa handler."],
        ],
      },
      hasil:
        "Perilaku lintas endpoint konsisten tanpa mengulang kode di tiap handler. Respons dan log seragam di seluruh API.",
      contoh: {
        lang: "bash",
        code: `curl localhost:3000/produk`,
        output: `[LoggingInterceptor] GET /produk 12ms`,
      },
      error: [
        [
          "Lupa mengembalikan Observable",
          "Handler tidak berjalan. Selalu return next.handle().pipe(...).",
        ],
        [
          "Membungkus respons dua kali",
          "Interceptor global dan lokal bertumpuk. Pilih satu tingkat.",
        ],
        [
          "Error tertelan catchError",
          "Kembalikan throwError agar filter exception bekerja.",
        ],
      ],
      catatan: [
        "Interceptor berjalan setelah guard dan pipe, mengelilingi handler.",
        "Untuk mengubah bentuk respons, sepakati kontrak API sejak awal.",
        "Jangan taruh logika bisnis di interceptor.",
      ],
      refs: [NEST_INTERCEPT],
    },
    {
      definisi:
        "Middleware NestJS berjalan sebelum route ditentukan, mirip middleware Express. Ia cocok untuk hal yang berlaku semua request sejak awal, seperti request id, header keamanan, dan logging mentah. Module memasangnya lewat configure(consumer) dengan forRoutes.",
      sintaks: {
        lang: "ts",
        code: `@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const id = randomUUID();
    req.headers["x-request-id"] = id;
    res.setHeader("x-request-id", id);
    next();
  }
}

export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestIdMiddleware).forRoutes("*");
  }
}`,
      },
      tabel: {
        judul: "Middleware lawan interceptor dan guard",
        kolom: ["Alat", "Berjalan kapan", "Cocok untuk"],
        baris: [
          [
            "Middleware",
            "Paling awal, sebelum routing penuh",
            "Request id, header, logging mentah.",
          ],
          [
            "Guard",
            "Setelah middleware, sebelum handler",
            "Keputusan boleh atau tidak: auth dan peran.",
          ],
          [
            "Pipe",
            "Sebelum handler, per parameter",
            "Validasi dan transformasi input.",
          ],
          [
            "Interceptor",
            "Mengelilingi handler",
            "Waktu, bungkus respons, cache.",
          ],
          [
            "Filter exception",
            "Saat exception terlempar",
            "Bentuk respons error.",
          ],
        ],
      },
      hasil:
        "Setiap respons membawa x-request-id yang sama dengan log, sehingga satu request mudah ditelusuri dari ujung ke ujung.",
      contoh: {
        lang: "bash",
        code: `curl -si localhost:3000/produk | grep -i x-request-id`,
        output: `x-request-id: 9f2c1a4e-3b7d-4c1a-9e55-0123456789ab`,
      },
      error: [
        [
          "Lupa memanggil next()",
          "Request menggantung selamanya. Selalu next atau akhiri respons.",
        ],
        [
          "Middleware auth manual",
          "Guard adalah tempat keputusan akses. Middleware hanya persiapan.",
        ],
        [
          "forRoutes pola salah",
          "Middleware tidak jalan di route yang dimaksud. Uji dengan curl.",
        ],
      ],
      catatan: [
        "Hormati x-request-id dari klien atau proxy bila formatnya valid.",
        "Urutan apply menentukan urutan jalan middleware.",
        "Middleware bisa dibatasi per route dan method dengan RouteInfo.",
      ],
      refs: [NEST_MIDDLEWARE],
    },
    {
      definisi:
        "Event di dalam monolith memisahkan aksi utama dari efek sampingnya: pesanan dibuat memancarkan event, pendengar mengirim notifikasi atau memperbarui statistik. @nestjs/event-emitter menyediakan EventEmitter2 dan decorator @OnEvent. Queue dipakai bila pekerjaan harus bertahan dari restart dan bisa dicoba ulang.",
      sintaks: {
        lang: "ts",
        code: `// pemancar
this.events.emit("pesanan.dibuat", { pesananId: pesanan.id, total: pesanan.total });

// pendengar
@Injectable()
export class NotifikasiListener {
  @OnEvent("pesanan.dibuat")
  async tangani(payload: { pesananId: number; total: number }) {
    // kirim email atau catat statistik
  }
}`,
      },
      tabel: {
        judul: "Event lawan queue",
        kolom: ["Aspek", "Event dalam proses", "Queue (BullMQ/Redis)"],
        baris: [
          ["Ketahanan", "Hilang bila proses mati", "Tersimpan, dicoba ulang."],
          [
            "Kecepatan",
            "Langsung, tanpa infrastruktur",
            "Perlu Redis dan worker.",
          ],
          [
            "Cocok untuk",
            "Efek samping ringan",
            "Email, laporan, pekerjaan berat.",
          ],
          [
            "Kegagalan pendengar",
            "Tidak menggagalkan aksi utama bila ditangani",
            "Retry dengan backoff.",
          ],
          ["Urutan", "Tidak dijamin antar event", "Bisa diatur per antrean."],
        ],
      },
      hasil:
        "Service pesanan tidak tahu soal email dan statistik. Menambah pendengar baru tidak mengubah kode pesanan.",
      contoh: {
        lang: "bash",
        code: `curl -X POST localhost:3000/pesanan -H "Authorization: Bearer <redacted> -d '{"items":[{"produkId":1,"jumlah":1}]}' -H "Content-Type: application/json"`,
        output: `[NotifikasiListener] pesanan 100 dibuat, notifikasi terkirim`,
      },
      error: [
        [
          "Pendengar tidak terdaftar",
          "Class listener belum jadi provider di module mana pun.",
        ],
        [
          "Event dipakai untuk alur kritis",
          "Kehilangan event berarti data tidak konsisten. Gunakan transaksi atau queue.",
        ],
        [
          "Payload event berubah diam-diam",
          "Definisikan tipe payload dan jaga kompatibilitas.",
        ],
      ],
      catatan: [
        "Nama event konsisten: domain.kejadian, misalnya pesanan.dibuat.",
        "Tangani error pendengar agar tidak menjatuhkan request utama.",
        "Naik ke queue saat pekerjaan harus retry dan bertahan restart.",
      ],
      refs: [NEST_EVENTS],
    },
    {
      definisi:
        "Konfigurasi per environment memuat berkas .env yang sesuai NODE_ENV, memvalidasinya, dan mengelompokkannya dengan registerAs. ConfigService menjadi satu-satunya pintu membaca konfigurasi, sehingga nilai wajib gagal cepat dan tipe terjaga.",
      sintaks: {
        lang: "ts",
        code: `export const konfigurasiToko = registerAs("toko", () => ({
  namaToko: process.env.NAMA_TOKO,
  port: Number(process.env.PORT ?? 3000),
}));

ConfigModule.forRoot({
  isGlobal: true,
  envFilePath: \`.env.\${process.env.NODE_ENV ?? "development"}\`,
  validate,
  load: [konfigurasiToko],
})`,
      },
      tabel: {
        judul: "Bagian konfigurasi NestJS",
        kolom: ["Bagian", "Tugas", "Catatan"],
        baris: [
          [
            "envFilePath",
            "Pilih berkas per environment",
            ".env.development, .env.production.",
          ],
          ["validate", "Periksa variabel wajib", "Gagal cepat saat startup."],
          [
            "registerAs",
            "Kelompok konfigurasi bertipe",
            "config.get('toko.port').",
          ],
          [
            "isGlobal",
            "ConfigService di semua module",
            "Tanpa import berulang.",
          ],
          ["getOrThrow", "Ambil wajib atau error", "Untuk secret dan URL."],
          [
            "expandVariables",
            "Variabel merujuk variabel lain",
            "Aktifkan bila dipakai.",
          ],
        ],
      },
      hasil:
        "Kode yang sama berjalan di semua lingkungan. Konfigurasi kurang ketahuan saat startup dengan pesan yang menunjuk variabelnya.",
      contoh: {
        lang: "bash",
        code: `NODE_ENV=production npm run start:prod`,
        output: `memuat .env.production, server di port 3000`,
      },
      error: [
        [
          "process.env tersebar",
          "Tidak tervalidasi dan sulit diuji. Lewat ConfigService.",
        ],
        ["Angka terbaca string", "Urai Number di registerAs dan validasi."],
        [
          "Berkas .env produksi di-commit",
          "Environment produksi dari platform, bukan repositori.",
        ],
      ],
      catatan: [
        "Di platform deploy, variabel datang dari dashboard, berkas .env mungkin tidak ada.",
        "Dokumentasikan semua variabel di .env.example.",
        "Jangan log nilai secret saat menampilkan konfigurasi.",
      ],
      refs: [NEST_CONFIG],
    },
    {
      definisi:
        "Logging NestJS yang berguna memakai Logger bawaan dengan konteks nama class, level yang diatur environment, dan field yang membantu penelusuran seperti request id. Untuk produksi, format JSON dari library seperti pino memudahkan pengumpulan dan pencarian log.",
      sintaks: {
        lang: "ts",
        code: `@Injectable()
export class PesananService {
  private readonly logger = new Logger(PesananService.name);

  async buat(dto: BuatPesananDto) {
    const pesanan = await this.simpan(dto);
    this.logger.log(\`pesanan \${pesanan.id} dibuat total \${pesanan.total}\`);
    return pesanan;
  }
}`,
      },
      tabel: {
        judul: "Level log dan pemakaiannya",
        kolom: ["Level", "Dipakai untuk", "Contoh"],
        baris: [
          [
            "verbose/debug",
            "Rincian pengembangan",
            "Query dan payload non-sensitif.",
          ],
          [
            "log (info)",
            "Peristiwa normal penting",
            "Pesanan dibuat, server mulai.",
          ],
          ["warn", "Aneh tapi tertangani", "Retry, token hampir kedaluwarsa."],
          [
            "error",
            "Kegagalan butuh perhatian",
            "Database mati, exception tak dikenal.",
          ],
          ["Konteks class", "Sumber log", "Logger(PesananService.name)."],
        ],
      },
      hasil:
        "Log terbaca manusia di lokal dan bisa dicari mesin di produksi. Masalah bisa ditelusuri per request dan per fitur.",
      contoh: {
        lang: "text",
        code: `[Nest] LOG [PesananService] pesanan 100 dibuat total 170000`,
        output: `satu baris per peristiwa penting, dengan konteks sumbernya`,
      },
      error: [
        [
          "Password dan token terlog",
          "Saring DTO auth dan header Authorization.",
        ],
        ["console.log tersebar", "Tidak ada level dan konteks. Pakai Logger."],
        [
          "Log error tanpa stack",
          "Sertakan stack untuk exception tak dikenal di sisi server.",
        ],
      ],
      catatan: [
        "Sertakan request id dari middleware ke log penting.",
        "Atur level dari environment: debug lokal, info produksi.",
        "Pesan ke klien tetap umum; detail hanya di log.",
      ],
      refs: [NEST_LOGGER],
    },
    {
      definisi:
        "Struktur proyek NestJS yang siap tumbuh mengelompokkan berkas per fitur: module, controller, service, DTO, dan spec dalam satu folder. Folder common menampung guard, pipe, interceptor, dan decorator bersama. AppModule hanya menyusun fitur.",
      sintaks: {
        lang: "text",
        code: `src/
  main.ts
  app.module.ts
  common/
    guards/ pipes/ interceptors/ decorators/
  config/
  prisma/
  auth/
  produk/
    produk.module.ts
    produk.controller.ts
    produk.service.ts
    dto/
    produk.service.spec.ts
  pesanan/`,
      },
      tabel: {
        judul: "Folder dan isinya",
        kolom: ["Folder", "Isi", "Catatan"],
        baris: [
          [
            "src/<fitur>",
            "Module, controller, service, DTO, spec",
            "Satu fitur satu tempat.",
          ],
          [
            "src/common",
            "Guard, pipe, interceptor bersama",
            "Hanya yang benar-benar lintas fitur.",
          ],
          ["src/config", "registerAs dan validate", "Konfigurasi terpusat."],
          ["src/prisma", "PrismaService dan module", "Global bila disepakati."],
          [
            "test/",
            "E2E spec dan konfigurasi Jest e2e",
            "Terpisah dari unit test.",
          ],
          ["prisma/", "schema dan migrations", "Di root, konvensi Prisma."],
        ],
      },
      hasil:
        "Orang baru menebak letak berkas dengan benar. Fitur baru berarti folder baru, bukan menyebar ke folder teknis global.",
      contoh: {
        lang: "bash",
        code: `nest g module produk && nest g controller produk && nest g service produk`,
        output: `CREATE src/produk/produk.module.ts
CREATE src/produk/produk.controller.ts
CREATE src/produk/produk.service.ts`,
      },
      error: [
        [
          "Folder controllers/services global",
          "Fitur tersebar dan sulit dihapus. Kelompokkan per fitur.",
        ],
        [
          "common menjadi tempat sampah",
          "Hanya alat lintas fitur yang terbukti dipakai.",
        ],
        [
          "DTO di dalam controller",
          "Pisahkan ke folder dto agar bisa dipakai ulang dan diuji.",
        ],
      ],
      catatan: [
        "Generator Nest CLI menjaga konvensi penamaan.",
        "Spec di samping berkas yang diuji, e2e di folder test.",
        "README menjelaskan struktur dan cara menjalankan.",
      ],
      refs: [NEST_MODULES],
    },
  ],
  "nestjs-proyek-akhir": [
    {
      definisi:
        "Proyek akhir NestJS adalah API katalog dan pesanan lengkap: NestJS, Prisma, JWT dan role guard, pagination, transaksi, testing e2e, dan README portofolio. Dimulai dari rencana tertulis: fitur, endpoint, module, dan definisi selesai.",
      sintaks: {
        lang: "text",
        code: `Module: AuthModule, ProdukModule, PesananModule, PrismaModule
Endpoint:
  POST /auth/daftar     POST /auth/masuk     GET /auth/profil
  GET  /produk          GET  /produk/:id
  POST /produk (admin)  PATCH /produk/:id (admin)
  POST /pesanan         GET  /pesanan`,
      },
      tabel: {
        judul: "Isi rencana proyek",
        kolom: ["Bagian", "Keputusan", "Contoh"],
        baris: [
          ["Fitur inti", "Yang wajib jalan", "Katalog, auth, pesanan."],
          ["Module", "Satu per fitur", "Auth, Produk, Pesanan, Prisma."],
          [
            "Skema",
            "Model dan relasi",
            "Pengguna, Produk, Pesanan, ItemPesanan.",
          ],
          [
            "Di luar cakupan",
            "Sengaja tidak dikerjakan",
            "Pembayaran sungguhan.",
          ],
          [
            "Definisi selesai",
            "Kriteria terukur",
            "E2E hijau, README bisa diikuti dari clone.",
          ],
        ],
      },
      hasil:
        "Rencana menjadi peta pengerjaan dan bahan README. Lingkup terkendali sehingga proyek benar-benar selesai.",
      contoh: {
        lang: "bash",
        code: `nest new toko-api && cd toko-api
npm install @prisma/client && npm install -D prisma`,
        output: `proyek NestJS siap, Prisma terpasang`,
      },
      error: [
        [
          "Lingkup sebesar e-commerce penuh",
          "Potong ke inti yang membuktikan kemampuan.",
        ],
        ["Tanpa definisi selesai", "Tetapan kriteria sejak awal."],
        ["Module dirancang belakangan", "Tentukan batas fitur di rencana."],
      ],
      catatan: [
        "Commit kecil dan sering dengan pesan jelas.",
        "Keputusan desain dicatat saat diambil.",
        "Portofolio dinilai kelengkapan dan kerapian, bukan banyak fitur.",
      ],
      refs: [NEST_MODULES],
    },
    {
      definisi:
        "Skema Prisma proyek akhir memodelkan Pengguna, Produk, Pesanan, dan ItemPesanan. Harga disalin ke item agar riwayat stabil, uang sebagai Int rupiah, dan relasi many-to-many eksplisit lewat ItemPesanan karena membawa jumlah dan harga satuan.",
      sintaks: {
        lang: "prisma",
        code: `model ItemPesanan {
  pesananId   Int     @map("pesanan_id")
  produkId    Int     @map("produk_id")
  jumlah      Int
  hargaSatuan Int     @map("harga_satuan")
  pesanan     Pesanan @relation(fields: [pesananId], references: [id])
  produk      Produk  @relation(fields: [produkId], references: [id])

  @@id([pesananId, produkId])
  @@map("item_pesanan")
}`,
      },
      tabel: {
        judul: "Keputusan skema",
        kolom: ["Keputusan", "Alasan", "Catatan"],
        baris: [
          [
            "hargaSatuan di item",
            "Riwayat harga tidak berubah",
            "Disalin saat transaksi.",
          ],
          [
            "total di Pesanan",
            "Baca cepat dan konsisten",
            "Dihitung server dari item.",
          ],
          ["email @unique", "Satu akun per email", "P2002 menjadi 409."],
          [
            "peran String default pengguna",
            "Role guard sederhana",
            "Enum bila ingin lebih ketat.",
          ],
          [
            "@@index pengguna dan tanggal",
            "Daftar pesanan saya cepat",
            "Sesuaikan query nyata.",
          ],
          [
            "onDelete Restrict produk",
            "Riwayat pesanan tidak hilang",
            "Produk berpesanan tidak bisa dihapus.",
          ],
        ],
      },
      hasil:
        "Migration pertama membangun skema lengkap dan client bertipe siap dipakai semua module.",
      contoh: {
        lang: "bash",
        code: `npx prisma migrate dev --name awal`,
        output: `Applying migration awal, database in sync with schema`,
      },
      error: [
        ["Harga Float", "Galat pembulatan. Int rupiah."],
        ["Cascade menghapus riwayat", "Pilih onDelete sadar per relasi."],
        ["Tidak ada index relasi", "Query daftar melambat saat data tumbuh."],
      ],
      catatan: [
        "Seed data contoh terpisah dari migration.",
        "Gambar relasi di README.",
        "Status pesanan dibatasi enum atau validasi service.",
      ],
      refs: [PRISMA_TX],
    },
    {
      definisi:
        "Konfigurasi proyek divalidasi saat startup dan validasi global dipasang di main: ValidationPipe whitelist dan transform, sehingga DTO bersih dan tipe query benar. Secret dan DATABASE_URL wajib ada atau aplikasi menolak mulai.",
      sintaks: {
        lang: "ts",
        code: `async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  const config = app.get(ConfigService);
  await app.listen(config.getOrThrow<number>("PORT"));
}`,
      },
      tabel: {
        judul: "Pengaturan global proyek",
        kolom: ["Pengaturan", "Efek", "Alasan"],
        baris: [
          [
            "whitelist",
            "Buang field di luar DTO",
            "Mencegah mass assignment peran.",
          ],
          [
            "forbidNonWhitelisted",
            "Tolak field asing 400",
            "Klien tahu kesalahannya.",
          ],
          [
            "transform",
            "Query string menjadi number",
            "DTO pagination bertipe benar.",
          ],
          [
            "validate config",
            "Gagal cepat bila env kurang",
            "Secret tidak pernah kosong diam-diam.",
          ],
          [
            "enableShutdownHooks",
            "Lifecycle bersih saat SIGTERM",
            "Prisma disconnect terpanggil.",
          ],
        ],
      },
      hasil:
        "Semua input tervalidasi konsisten dan konfigurasi lengkap sebelum server menerima trafik.",
      contoh: {
        lang: "bash",
        code: `curl -i -X POST localhost:3000/auth/daftar -H "Content-Type: application/json" -d '{"email":"bukan-email","password":"pendek","peran":"admin"}'`,
        output: `HTTP/1.1 400 Bad Request
{"message":["email must be an email","password must be longer than or equal to 8 characters","property peran should not exist"]}`,
      },
      error: [
        [
          "DTO tanpa decorator class-validator",
          "Pipe tidak memeriksa apa pun. Pasang decorator per field.",
        ],
        [
          "transform lupa untuk query angka",
          "page terbaca string dan skip menjadi NaN.",
        ],
        [
          "Secret punya nilai bawaan",
          "Produksi jalan dengan secret publik. Tanpa bawaan.",
        ],
      ],
      catatan: [
        "Samakan setup pipe di e2e test dengan main.",
        ".env.example mendokumentasikan variabel.",
        "CORS diatur eksplisit bila frontend beda origin.",
      ],
      refs: [NEST_CONFIG],
    },
    {
      definisi:
        "Katalog proyek menyediakan daftar produk dengan pencarian, filter kategori, pagination, dan meta total. DTO query memvalidasi page dan limit, service menjalankan findMany dan count dalam satu transaksi Prisma.",
      sintaks: {
        lang: "ts",
        code: `export class QueryProdukDto {
  @IsOptional() @IsString() q?: string;
  @IsOptional() @IsString() kategori?: string;
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) page = 1;
  @IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(100) limit = 20;
}`,
      },
      tabel: {
        judul: "Parameter katalog",
        kolom: ["Parameter", "Bawaan", "Validasi"],
        baris: [
          ["q", "Tanpa pencarian", "String, contains insensitive."],
          ["kategori", "Semua", "String cocok persis."],
          ["page", "1", "Int minimal 1."],
          ["limit", "20", "Int 1 sampai 100."],
          ["meta.total", "count where sama", "Untuk jumlah halaman."],
        ],
      },
      hasil:
        "Respons data dan meta konsisten, input query yang salah ditolak 400 dengan pesan jelas.",
      contoh: {
        lang: "bash",
        code: `curl "localhost:3000/produk?q=kopi&limit=2"`,
        output: `{"data":[{"id":3,"nama":"Kopi Robusta","harga":65000}],"meta":{"page":1,"limit":2,"total":2}}`,
      },
      error: [
        ["limit tanpa batas atas", "Klien meminta semua baris. @Max(100)."],
        ["Urutan tidak stabil", "orderBy ditambah id penentu akhir."],
        ["count beda where", "Total tidak cocok. Where yang sama persis."],
      ],
      catatan: [
        "Index kategori dan dibuatPada untuk filter dan urutan.",
        "Select field publik saja pada respons katalog.",
        "Uji pagination halaman terakhir dan kosong.",
      ],
      refs: [PRISMA_TX],
    },
    {
      definisi:
        "Auth proyek menggabungkan register bcrypt, login JWT, JwtAuthGuard, decorator pengguna, dan RolesGuard admin. Matriks akses ditegakkan guard dan diuji e2e untuk 401, 403, dan sukses.",
      sintaks: {
        lang: "ts",
        code: `@Controller("produk")
export class ProdukController {
  @Get()
  daftar(@Query() query: QueryProdukDto) {
    return this.produk.daftar(query);
  }

  @Post()
  @Peran("admin")
  @UseGuards(JwtAuthGuard, RolesGuard)
  buat(@Body() dto: BuatProdukDto) {
    return this.produk.buat(dto);
  }
}`,
      },
      tabel: {
        judul: "Matriks akses",
        kolom: ["Endpoint", "Publik", "Pengguna", "Admin"],
        baris: [
          ["GET /produk", "Boleh", "Boleh", "Boleh"],
          ["POST /pesanan", "401", "Boleh", "Boleh"],
          ["GET /pesanan", "401", "Milik sendiri", "Milik sendiri"],
          ["POST /produk", "401", "403", "Boleh"],
        ],
      },
      hasil:
        "Setiap endpoint punya keputusan akses jelas yang ditegakkan server, bukan disembunyikan frontend.",
      contoh: {
        lang: "bash",
        code: `curl -i -X POST localhost:3000/produk -H "Authorization: Bearer <redacted> -H "Content-Type: application/json" -d '{"nama":"Teh","harga":25000,"stok":5}'`,
        output: `HTTP/1.1 403 Forbidden`,
      },
      error: [
        [
          "Register bisa memilih peran admin",
          "DTO whitelist dan peran awal selalu pengguna.",
        ],
        ["Guard terbalik urutannya", "JwtAuthGuard sebelum RolesGuard."],
        ["Pesanan orang lain terbaca", "Filter penggunaId dari token."],
      ],
      catatan: [
        "Admin pertama dibuat seed terdokumentasi.",
        "Rate limit endpoint auth.",
        "Token pendek, refresh token berotasi bila ditambah.",
      ],
      refs: [NEST_MODULES],
    },
    {
      definisi:
        "Pesanan dibuat dalam transaksi Prisma interaktif: tiap item mengurangi stok dengan updateMany bersyarat, harga diambil dari database, lalu pesanan dan item disimpan. Stok kurang melempar ConflictException dan seluruh transaksi rollback.",
      sintaks: {
        lang: "ts",
        code: `return this.prisma.$transaction(async (tx) => {
  let total = 0;
  const items = [];
  for (const item of dto.items) {
    const produk = await tx.produk.findUnique({ where: { id: item.produkId } });
    if (!produk) throw new NotFoundException("produk tidak ditemukan");
    const kurang = await tx.produk.updateMany({
      where: { id: item.produkId, stok: { gte: item.jumlah } },
      data: { stok: { decrement: item.jumlah } },
    });
    if (kurang.count === 0) throw new ConflictException("stok tidak cukup");
    total += produk.harga * item.jumlah;
    items.push({ produkId: item.produkId, jumlah: item.jumlah, hargaSatuan: produk.harga });
  }
  return tx.pesanan.create({
    data: { penggunaId, total, items: { create: items } },
    include: { items: true },
  });
});`,
      },
      tabel: {
        judul: "Jaminan transaksi pesanan",
        kolom: ["Langkah", "Jaminan", "Bila gagal"],
        baris: [
          [
            "Harga dari database",
            "Klien tidak mengarang harga",
            "Total dihitung server.",
          ],
          [
            "updateMany bersyarat stok",
            "Stok tidak negatif, atomik",
            "count 0 menjadi 409.",
          ],
          [
            "Nested create items",
            "Item dan pesanan satu transaksi",
            "Rollback semua.",
          ],
          [
            "Throw exception",
            "Rollback otomatis",
            "Tidak ada stok berubah sebagian.",
          ],
        ],
      },
      hasil:
        "Pesanan utuh tercipta dengan stok berkurang tepat, atau tidak terjadi apa-apa.",
      contoh: {
        lang: "bash",
        code: `curl -X POST localhost:3000/pesanan -H "Authorization: Bearer <redacted> -H "Content-Type: application/json" -d '{"items":[{"produkId":1,"jumlah":2}]}'`,
        output: `HTTP/1.1 201 Created
{"id":100,"total":170000,"status":"baru","items":[{"produkId":1,"jumlah":2,"hargaSatuan":85000}]}`,
      },
      error: [
        ["Harga dari body", "Selalu dari database."],
        [
          "Cek stok dan kurangi terpisah tanpa syarat",
          "Race condition. updateMany bersyarat.",
        ],
        [
          "Item produk duplikat",
          "Gabungkan jumlah per produk sebelum transaksi.",
        ],
      ],
      catatan: [
        "Urutkan item per produkId mengurangi deadlock.",
        "Idempotency key mencegah pesanan ganda.",
        "Uji dua pesanan bersamaan memperebutkan stok terakhir di test integrasi.",
      ],
      refs: [PRISMA_TX],
    },
    {
      definisi:
        "Testing e2e proyek menutup alur kritis lewat HTTP sungguhan: katalog, register dan login, matriks akses, dan pesanan. Prisma diganti mock untuk kecepatan, ditambah test integrasi database test untuk transaksi stok.",
      sintaks: {
        lang: "ts",
        code: `it("pengguna biasa tidak bisa membuat produk", async () => {
  const token = await loginSebagai("pengguna");
  await request(app.getHttpServer())
    .post("/produk")
    .set("Authorization", \`Bearer \${token}\`)
    .send({ nama: "Teh", harga: 25000, stok: 5 })
    .expect(403);
});`,
      },
      tabel: {
        judul: "Cakupan e2e proyek",
        kolom: ["Alur", "Kasus", "Status"],
        baris: [
          ["Katalog", "Daftar dan pagination", "200 dengan meta"],
          ["Register", "Email ganda", "409"],
          ["Login", "Password salah", "401 generik"],
          ["Akses admin", "Tanpa token, pengguna, admin", "401, 403, 201"],
          ["Pesanan", "Stok cukup dan kurang", "201 dan 409"],
          ["Validasi", "DTO salah", "400 dengan pesan field"],
        ],
      },
      hasil:
        "npm run test:e2e hijau memberi keyakinan deploy. Setup pipe dan guard di test sama persis dengan produksi.",
      contoh: {
        lang: "bash",
        code: `npm run test:e2e`,
        output: `PASS test/app.e2e-spec.ts
  katalog, auth, akses admin, dan pesanan sesuai matriks`,
      },
      error: [
        [
          "Setup test beda dari main",
          "Pipe global hilang. Helper bersama untuk bootstrap test.",
        ],
        [
          "Database produksi tersentuh",
          "Mock atau database _test dengan penjaga.",
        ],
        [
          "Token test kedaluwarsa",
          "Buat token segar per suite dengan secret test.",
        ],
      ],
      catatan: [
        "Unit test service tetap menutup cabang aturan secara rinci.",
        "CI menjalankan unit dan e2e pada tiap push.",
        "app.close di afterAll agar Jest selesai bersih.",
      ],
      refs: [NEST_TEST],
    },
    {
      definisi:
        "README portofolio NestJS menjelaskan masalah, fitur, arsitektur module, cara menjalankan dari clone bersih, contoh request, dan keputusan desain. Checklist rilis memastikan test hijau, tidak ada secret, dan migration siap.",
      sintaks: {
        lang: "markdown",
        code: `# toko-api

API katalog dan pesanan dengan NestJS, Prisma, dan PostgreSQL.

## Fitur
- Katalog pagination dan pencarian
- Auth JWT dan role guard admin
- Pesanan transaksional dengan penguncian stok

## Menjalankan
cp .env.example .env
docker compose up -d postgres
npx prisma migrate deploy
npm run start:dev

## Keputusan desain
Harga disalin ke item pesanan agar riwayat tidak berubah.`,
      },
      tabel: {
        judul: "Checklist rilis",
        kolom: ["Pemeriksaan", "Cara", "Standar"],
        baris: [
          [
            "Unit dan e2e hijau",
            "npm test dan npm run test:e2e",
            "Semua lulus.",
          ],
          [
            "Tidak ada secret",
            "Periksa git history",
            ".env tidak pernah ter-commit.",
          ],
          [
            "README dari clone bersih",
            "Ikuti langkahnya persis",
            "Berjalan tanpa bertanya.",
          ],
          [
            "Migration dari nol",
            "Database kosong lalu migrate deploy",
            "Skema lengkap.",
          ],
          ["Contoh request nyata", "curl di README dicoba", "Output sesuai."],
        ],
      },
      hasil:
        "Repositori siap dibagikan: peninjau bisa menjalankan, memahami arsitektur, dan menilai kualitas dari test serta dokumentasi.",
      contoh: {
        lang: "bash",
        code: `git clone <repo> && cd toko-api && cp .env.example .env
docker compose up -d && npx prisma migrate deploy && npm run start:dev`,
        output: `Nest application successfully started, katalog di /produk`,
      },
      error: [
        [
          "README hanya nama proyek",
          "Tulis fitur, arsitektur, cara jalan, keputusan.",
        ],
        ["Langkah tidak diuji dari nol", "Uji clone bersih sebelum dibagikan."],
        ["Versi tidak disebut", "Pin Node, NestJS, Prisma, PostgreSQL."],
      ],
      catatan: [
        "Sebutkan di luar cakupan dan rencana berikutnya.",
        "Diagram module sederhana membantu peninjau.",
        "Lisensi jelas di berkas LICENSE.",
      ],
      refs: [NEST_MODULES],
    },
  ],
}
