import type { BackendPracticeSpec } from "./practice"
import { beSesi, isi, pilih, tandai, term, urut } from "./practice-build"

/* Fase Praktik Backend 3 (bagian G): Arsitektur NestJS, Proyek Akhir
   NestJS, Database Lanjutan dan Redis. Dua langkah workspace per
   lesson; langkah tantangan dari latihan ngoding lama lesson sama. */

export const PRACTICE_BACKEND_G: Record<string, BackendPracticeSpec[]> = {
  "nestjs-arsitektur": [
    beSesi(
      "Batas module toko kerajinan",
      "Fitur pesanan toko kerajinan di Yogyakarta butuh ProdukService, tetapi Nest menolaknya karena provider itu belum diekspor dari ProdukModule.",
      "Kamu bisa menentukan exports sebagai API publik module dan mengimpor module, bukan mendaftarkan ulang provider.",
      [
        isi(
          "Tentukan API publiknya",
          "Pilih susunan ProdukModule dan PesananModule yang membuat ProdukService bisa dipakai lintas fitur.",
          [
            {
              label: "ProdukModule mengekspor",
              terima: ["ProdukService"],
              opsi: [
                "ProdukService",
                "ProdukController",
                "semua provider tanpa batas",
              ],
            },
            {
              label: "PesananModule mengimpor",
              terima: ["ProdukModule"],
              opsi: [
                "ProdukModule",
                "ProdukService langsung",
                "PrismaClient baru",
              ],
            },
            {
              label: "Provider tidak diekspor",
              terima: ["tetap privat di module-nya"],
              opsi: [
                "tetap privat di module-nya",
                "otomatis global",
                "terlihat lewat controller",
              ],
            },
          ],
          "@Module({ imports: [PrismaModule], controllers: [ProdukController], providers: [ProdukService], exports: [{0}] })\n@Module({ imports: [{1}], controllers: [PesananController], providers: [PesananService] })\n// provider lain {2}",
          [
            "Exports adalah pintu resmi keluar module.",
            "Impor module-nya, jangan daftar ulang service-nya.",
          ],
          "Batas module menjaga fitur tetap longgar: yang diekspor boleh dipakai, sisanya urusan internal.",
          "PesananService kini bisa menyuntikkan ProdukService tanpa duplikasi instance."
        ),
        pilih(
          "Daftarkan ulang saja?",
          "Rekanmu mengusulkan providers: [ProdukService] juga di PesananModule agar error hilang. Apa akibatnya?",
          [
            [
              "Ada dua instance ProdukService dan batas fitur kabur; impor ProdukModule adalah cara yang benar",
              true,
              "Benar. Satu pemilik provider, fitur lain mengimpor module-nya.",
            ],
            [
              "Nest menggabungkan kedua instance otomatis",
              false,
              "Belum tepat. Tiap module yang mendaftarkan provider membuat instance sendiri.",
            ],
            [
              "Controller pesanan jadi bisa diakses publik",
              false,
              "Belum tepat. Masalahnya kepemilikan provider, bukan route.",
            ],
          ],
          [
            "Pikirkan siapa pemilik ProdukService.",
            "Instance ganda berarti keadaan dan dependensi ikut ganda.",
          ],
          "Mendaftarkan ulang provider memecah kepemilikan dan menyembunyikan batas arsitektur.",
          "Error hilang dengan cara yang benar dan hanya ada satu ProdukService."
        ),
      ],
      "Exports adalah API publik module; impor module adalah cara memakai fitur lain."
    ),
    beSesi(
      "Custom provider opsi toko",
      "Nama toko dan mata uang untuk struk warung kopi di Bandung harus datang dari konfigurasi, bukan ditulis tetap di tiap service.",
      "Kamu bisa memakai token dan useFactory agar nilai konfigurasi disuntikkan dan mudah diganti saat test.",
      [
        isi(
          "Susun provider-nya",
          "Pilih token, factory, dan cara service menerima opsi toko.",
          [
            {
              label: "Token provider",
              terima: ["OPSI_TOKO"],
              opsi: ["OPSI_TOKO", "nama class controller", "route /opsi"],
            },
            {
              label: "Factory membaca",
              terima: ["ConfigService lewat inject"],
              opsi: [
                "ConfigService lewat inject",
                "berkas .env langsung di service",
                "query string request",
              ],
            },
            {
              label: "Service menerima lewat",
              terima: ["@Inject(OPSI_TOKO)"],
              opsi: ["@Inject(OPSI_TOKO)", "new OpsiToko()", "variabel global"],
            },
          ],
          'export const {0} = "OPSI_TOKO"\n{ provide: OPSI_TOKO, useFactory: (config) => ({ namaToko: config.getOrThrow("NAMA_TOKO"), mataUang: "IDR" }), inject: [ConfigService] } // {1}\nconstructor({2} private opsi: OpsiToko) {}',
          [
            "Yang bukan class butuh token sebagai kunci suntikan.",
            "useFactory cocok bila nilai dibangun dari provider lain.",
          ],
          "Token memisahkan kontrak dari cara nilai dibuat, sehingga test bisa menggantinya dengan useValue.",
          "Opsi toko tersuntik rapi dan bisa diganti mock saat pengujian."
        ),
        tandai(
          "Tandai provider yang sehat",
          "Klik baris provider yang tepat untuk kebutuhan di kolom tugas.",
          ["Kebutuhan", "Provider"],
          [
            ["Nilai tetap saat test", "useValue dengan opsi palsu"],
            ["Nilai dari ConfigService", "useFactory plus inject"],
            ["Ganti implementasi class", "useClass dengan class pengganti"],
            ["Baca .env di tiap method", "process.env tersebar di service"],
          ],
          [0, 1, 2],
          [
            "Tiga bentuk custom provider punya tugas masing-masing.",
            "Yang tersebar di service sulit diganti dan diuji.",
          ],
          "useValue, useFactory, dan useClass menutup kebutuhan nilai tetap, nilai turunan, dan penggantian implementasi.",
          "Tiga pola provider terpetakan ke kebutuhannya."
        ),
      ],
      "Custom provider membuat nilai non-class bisa disuntikkan, diganti, dan diuji."
    ),
    beSesi(
      "Interceptor pengukur waktu",
      "Endpoint katalog toko batik terasa lambat saat promo, tetapi tim belum tahu route mana yang memakan waktu paling lama.",
      "Kamu bisa memakai interceptor dengan tap untuk mencatat durasi tanpa mengubah response.",
      [
        urut(
          "Urutkan alur interceptor",
          "Susun perjalanan request yang dibungkus LoggingInterceptor.",
          [
            "Interceptor mencatat waktu mulai",
            "next.handle() menjalankan handler controller",
            "tap mengamati response yang lewat",
            "Logger mencatat method, url, dan durasi",
            "Response diteruskan utuh ke klien",
          ],
          [
            "Interceptor mengelilingi handler, sebelum dan sesudah.",
            "tap mengamati; map yang mengubah.",
          ],
          "Interceptor cocok untuk urusan lintas fitur seperti logging durasi karena membungkus handler.",
          "Log durasi muncul untuk tiap request tanpa mengubah isi response."
        ),
        pilih(
          "tap atau map?",
          "Kamu hanya ingin mencatat durasi, bukan mengubah bentuk response katalog. Operator mana yang tepat?",
          [
            [
              "tap, karena mengamati aliran tanpa mengubah nilainya",
              true,
              "Benar. Response lewat apa adanya, log tetap tercatat.",
            ],
            [
              "map, karena semua response harus dibungkus ulang",
              false,
              "Belum tepat. Membungkus ulang mengubah kontrak API tanpa kebutuhan.",
            ],
            [
              "catchError untuk semua request sukses",
              false,
              "Belum tepat. Itu jalur error, bukan pengamatan sukses.",
            ],
          ],
          [
            "Bedakan mengamati dan mengubah.",
            "Durasi adalah efek samping, bukan transformasi.",
          ],
          "tap untuk efek samping seperti logging, map untuk transformasi response yang disengaja.",
          "Durasi tercatat dan kontrak response katalog tidak berubah."
        ),
      ],
      "Interceptor membungkus handler; tap mengamati, map mengubah."
    ),
    beSesi(
      "Request id untuk semua route",
      "Keluhan pembeli di Surabaya sulit ditelusuri karena log pembayaran dan log pesanan tidak punya penanda bersama.",
      "Kamu bisa memasang middleware request id paling awal agar semua log satu request bisa disambungkan.",
      [
        isi(
          "Susun middleware-nya",
          "Pilih perilaku RequestIdMiddleware dan cara memasangnya.",
          [
            {
              label: "Id dibuat dengan",
              terima: ["randomUUID dari node:crypto"],
              opsi: [
                "randomUUID dari node:crypto",
                "Date.now saja",
                "id pengguna",
              ],
            },
            {
              label: "Id disimpan di",
              terima: ["header x-request-id request dan response"],
              opsi: [
                "header x-request-id request dan response",
                "database pesanan",
                "cookie sesi",
              ],
            },
            {
              label: "Middleware dipasang",
              terima: ["untuk semua route lewat configure"],
              opsi: [
                "untuk semua route lewat configure",
                "hanya di controller pembayaran",
                "di dalam service",
              ],
            },
          ],
          'const id = {0}()\nreq.headers["x-request-id"] = id; res.setHeader("x-request-id", id) // {1}\nconsumer.apply(RequestIdMiddleware).forRoutes("*") // {2}',
          [
            "Middleware berjalan paling awal, sebelum guard dan handler.",
            "next() wajib dipanggil agar request lanjut.",
          ],
          "Request id yang lahir di middleware bisa dipakai semua lapisan berikutnya untuk log yang menyambung.",
          "Satu id mengikuti request dari pintu masuk sampai response."
        ),
        pilih(
          "Lupa memanggil next",
          "Middleware sudah memasang header tetapi request menggantung sampai timeout. Apa penyebabnya?",
          [
            [
              "next() tidak dipanggil sehingga rantai berhenti di middleware",
              true,
              "Benar. Middleware harus meneruskan atau mengakhiri request.",
            ],
            [
              "randomUUID terlalu lambat",
              false,
              "Belum tepat. Pembuatan UUID bukan penyebab gantung.",
            ],
            [
              "Header response tidak boleh diawali x-",
              false,
              "Belum tepat. Header x-request-id lazim dipakai.",
            ],
          ],
          [
            "Middleware adalah rantai; tiap mata rantai meneruskan.",
            "Tanpa next, handler tidak pernah jalan.",
          ],
          "next() adalah kewajiban middleware yang tidak mengakhiri response sendiri.",
          "Request mengalir lagi setelah next() dipanggil."
        ),
      ],
      "Middleware request id memberi satu penanda untuk seluruh perjalanan request."
    ),
    beSesi(
      "Event pesanan di dalam monolith",
      "Setelah pesanan toko buku di Semarang dibuat, email konfirmasi dan pengurangan stok promosi harus bereaksi tanpa membuat PesananService gemuk.",
      "Kamu bisa memakai event dalam proses dan mengenali batas keandalannya.",
      [
        urut(
          "Urutkan alur event-nya",
          "Susun kejadian dari pesanan dibuat sampai email terkirim.",
          [
            "PesananService menyimpan pesanan",
            "Service meng-emit pesanan.dibuat berisi pesananId",
            "NotifikasiService menerima lewat @OnEvent",
            "Email konfirmasi dikirim ke pembeli",
          ],
          [
            "Event adalah fakta yang sudah terjadi, namanya lampau.",
            "Pendengar bereaksi; penerbit tidak tahu siapa pendengarnya.",
          ],
          "Event memisahkan penerbit dari pendengar sehingga fitur baru bisa ikut bereaksi tanpa mengubah PesananService.",
          "Email konfirmasi terkirim tanpa PesananService mengenal NotifikasiService."
        ),
        pilih(
          "Event hilang saat restart",
          "Server restart sesaat setelah pesanan tersimpan dan email tidak pernah terkirim. Apa pelajaran arsitekturnya?",
          [
            [
              "Event dalam proses bisa hilang; pekerjaan yang wajib terkirim butuh queue persisten",
              true,
              "Benar. Keandalan menentukan pilihan, bukan sekadar kerapian kode.",
            ],
            [
              "Emit harus dilakukan sebelum pesanan disimpan",
              false,
              "Belum tepat. Itu justru mengumumkan fakta yang belum terjadi.",
            ],
            [
              "Tambahkan pendengar kedua sebagai cadangan",
              false,
              "Belum tepat. Keduanya hilang bersama proses yang sama.",
            ],
          ],
          [
            "Tanya: boleh hilang atau tidak?",
            "Queue persisten menyimpan pekerjaan melewati restart.",
          ],
          "EventEmitter cukup untuk reaksi ringan dalam proses; queue persisten untuk pekerjaan yang tidak boleh hilang.",
          "Batas event dalam proses dikenali sebelum jadi insiden."
        ),
      ],
      "Event melonggarkan monolith, queue persisten menjaga pekerjaan yang wajib selesai."
    ),
    beSesi(
      "Konfigurasi per environment",
      "Aplikasi kasir UMKM di Malang gagal jalan di server karena DATABASE_URL kosong, dan errornya baru ketahuan saat pembeli pertama checkout.",
      "Kamu bisa memvalidasi konfigurasi saat start dan mengelompokkannya dengan registerAs.",
      [
        isi(
          "Susun konfigurasinya",
          "Pilih pola ConfigModule yang gagal cepat dan bertipe.",
          [
            {
              label: "Berkas env dipilih dari",
              terima: ["NODE_ENV"],
              opsi: ["NODE_ENV", "nama branch git", "header request"],
            },
            {
              label: "DATABASE_URL kosong",
              terima: ["validate melempar Error saat start"],
              opsi: [
                "validate melempar Error saat start",
                "dibiarkan sampai query pertama",
                "diganti nilai tebakan",
              ],
            },
            {
              label: "Namespace konfigurasi",
              terima: ["registerAs toko"],
              opsi: [
                "registerAs toko",
                "variabel global bebas",
                "konstanta di controller",
              ],
            },
          ],
          "ConfigModule.forRoot({ isGlobal: true, envFilePath: `.env.${process.env.{0}}`, validate, load: [konfigurasiToko] })\n// {1}; namespace {2}",
          [
            "Gagal saat start lebih murah daripada gagal saat checkout.",
            "registerAs memberi namespace dan tipe.",
          ],
          "Validasi awal mengubah kesalahan konfigurasi menjadi kegagalan start yang jelas.",
          "Server menolak start dengan pesan jelas bila DATABASE_URL kosong."
        ),
        term(
          "Jalankan dengan environment staging",
          "Ketik perintah menjalankan aplikasi dengan NODE_ENV staging agar .env.staging yang dibaca.",
          "$ (folder proyek NestJS, ada .env.staging)",
          ["^NODE_ENV=staging\\s+npm\\s+run\\s+start(:dev)?$"],
          [
            "Variabel environment ditulis sebelum perintah.",
            "NODE_ENV=staging npm run start",
          ],
          "NODE_ENV menentukan berkas env dan perilaku aplikasi per lingkungan.",
          "Aplikasi berjalan membaca konfigurasi staging.",
          [
            [
              "^npm\\s+run",
              "Tanpa NODE_ENV, berkas env staging tidak terpilih.",
            ],
          ]
        ),
      ],
      "Konfigurasi divalidasi saat start, dikelompokkan per namespace, dipilih per environment."
    ),
    beSesi(
      "Logging yang berguna dan aman",
      "Log API toko elektronik di Medan penuh kata sandi dan token, tetapi saat produk gagal dibuat tidak ada konteks class-nya.",
      "Kamu bisa memakai Logger berkonteks, level yang tepat, dan menyingkirkan data sensitif dari log.",
      [
        tandai(
          "Tandai baris log yang sehat",
          "Klik baris log yang aman dan berguna untuk ditelusuri.",
          ["Level", "Isi log"],
          [
            ["log", "ProdukService: produk 12 dibuat"],
            ["warn", "ProdukService: percobaan buat produk tanpa nama"],
            ["log", "login berhasil token=eyJhbGciOi..."],
            [
              "error",
              "PesananService: gagal simpan pesanan 88, stok tidak cukup",
            ],
            ["debug", "kata sandi pengguna: rahasia123"],
          ],
          [0, 1, 3],
          [
            "Log sehat menyebut konteks dan id, bukan rahasia.",
            "Token dan kata sandi tidak pernah masuk log.",
          ],
          "Log yang berguna menjawab apa, di mana, dan untuk id berapa, tanpa membocorkan kredensial.",
          "Log bisa dibagikan ke tim tanpa membocorkan token atau kata sandi."
        ),
        pilih(
          "Level untuk nama kosong",
          "Pengguna mengirim nama produk kosong dan API membalas 400. Level log yang tepat?",
          [
            [
              "warn, karena masukan buruk dari klien, bukan kerusakan server",
              true,
              "Benar. Error untuk kegagalan sistem yang perlu tindakan.",
            ],
            [
              "error, karena semua 400 adalah kerusakan",
              false,
              "Belum tepat. 400 adalah kesalahan klien yang tertangani.",
            ],
            [
              "Tidak perlu dicatat sama sekali",
              false,
              "Belum tepat. Pola masukan buruk berguna dipantau dengan warn.",
            ],
          ],
          [
            "Bedakan kesalahan klien dan kegagalan server.",
            "Level menentukan siapa yang dibangunkan.",
          ],
          "warn untuk kejadian tertangani yang patut dipantau, error untuk kegagalan yang butuh tindakan.",
          "Log warn tercatat tanpa memicu alarm palsu."
        ),
      ],
      "Logger berkonteks, level tepat, dan tanpa data sensitif membuat log bisa dipercaya."
    ),
    beSesi(
      "Struktur proyek yang siap tumbuh",
      "Proyek NestJS toko oleh-oleh di Makassar mulai punya auth, produk, pesanan, dan pembayaran; folder datar membuat file sulit ditemukan.",
      "Kamu bisa menyusun folder per fitur dengan common hanya untuk kode lintas fitur.",
      [
        isi(
          "Petakan foldernya",
          "Pilih tempat yang tepat untuk tiap bagian proyek.",
          [
            {
              label: "Fitur produk",
              terima: ["src/produk berisi module controller service dto"],
              opsi: [
                "src/produk berisi module controller service dto",
                "semua file di src root",
                "src/common/produk",
              ],
            },
            {
              label: "Guard lintas fitur",
              terima: ["src/common/guards"],
              opsi: [
                "src/common/guards",
                "src/produk/guards untuk semua",
                "folder test",
              ],
            },
            {
              label: "Konfigurasi",
              terima: ["src/config"],
              opsi: [
                "src/config",
                "src/common/config acak",
                "di tiap controller",
              ],
            },
          ],
          "{0}\n{1}\n{2} berisi toko.config.ts dan validate.ts",
          [
            "Folder mengikuti fitur, bukan jenis file semata.",
            "common hanya untuk yang benar-benar lintas fitur.",
          ],
          "Struktur per fitur membuat batas module terlihat dari pohon folder.",
          "File fitur mudah ditemukan dan common tetap ramping."
        ),
        pilih(
          "Langsung microservices?",
          "Tim dua orang ingin memecah proyek baru ini jadi enam service sejak hari pertama. Keputusan yang lebih sehat?",
          [
            [
              "Modular monolith dulu; pecah berdasarkan bukti beban dan batas tim",
              true,
              "Benar. Batas module yang rapi membuat pemecahan nanti mungkin.",
            ],
            [
              "Enam service agar terlihat senior",
              false,
              "Belum tepat. Biaya terdistribusi datang sebelum manfaatnya.",
            ],
            [
              "Satu folder tanpa module sama sekali",
              false,
              "Belum tepat. Tanpa batas, monolith jadi lumpur.",
            ],
          ],
          [
            "Pecah karena bukti, bukan gengsi.",
            "Module rapi adalah jalan keluar yang disiapkan.",
          ],
          "Modular monolith memberi kecepatan awal tanpa menutup jalan menuju service terpisah.",
          "Tim bergerak cepat dengan batas fitur yang jelas."
        ),
      ],
      "Folder per fitur dan modular monolith adalah fondasi proyek NestJS yang tumbuh."
    ),
  ],
  "nestjs-proyek-akhir": [
    beSesi(
      "Rencana module toko-api",
      "Kamu membangun toko-api NestJS untuk portofolio: katalog, pesanan, auth, dan Prisma harus terpisah sejak awal agar proyek tidak jadi satu file raksasa.",
      "Kamu bisa merencanakan struktur repo dengan satu module per fitur.",
      [
        isi(
          "Susun struktur reponya",
          "Pilih isi repo toko-api yang siap dikerjakan bertahap.",
          [
            {
              label: "Module fitur",
              terima: ["src/auth src/produk src/pesanan"],
              opsi: [
                "src/auth src/produk src/pesanan",
                "satu src/app saja",
                "folder per jenis file",
              ],
            },
            {
              label: "Akses database",
              terima: ["src/prisma module sendiri"],
              opsi: [
                "src/prisma module sendiri",
                "PrismaClient di tiap controller",
                "query di main.ts",
              ],
            },
            {
              label: "Contoh konfigurasi",
              terima: [".env.example tanpa rahasia"],
              opsi: [
                ".env.example tanpa rahasia",
                ".env asli ter-commit",
                "rahasia di README",
              ],
            },
          ],
          "src/main.ts\n{0}\n{1}\nprisma/schema.prisma\n{2}\nREADME.md",
          [
            "Satu module per fitur, Prisma punya rumah sendiri.",
            ".env.example menunjukkan nama variabel, bukan nilainya.",
          ],
          "Rencana struktur menentukan batas sebelum kode menulis dirinya sendiri jadi lumpur.",
          "Repo toko-api punya peta fitur yang jelas sejak commit pertama."
        ),
        urut(
          "Urutkan pengerjaan proyek",
          "Susun tahap membangun toko-api dari fondasi sampai rilis.",
          [
            "Rencanakan module dan skema Prisma",
            "Bangun katalog produk dengan pagination",
            "Tambahkan auth JWT dan role guard",
            "Bangun pesanan dengan transaksi",
            "Tulis test e2e dan README portofolio",
          ],
          [
            "Fondasi data dan module sebelum fitur.",
            "README dan test menutup, bukan membuka.",
          ],
          "Urutan bertahap membuat tiap tahap bisa diuji sebelum tahap berikutnya menumpuk.",
          "Proyek tumbuh tahap demi tahap tanpa lompatan rapuh."
        ),
      ],
      "Proyek akhir dimulai dari peta module, bukan dari controller pertama."
    ),
    beSesi(
      "Skema katalog dan pesanan",
      "Harga kopi di katalog toko berubah tiap musim, tetapi pesanan lama pembeli di Palembang harus tetap menunjukkan harga saat mereka membeli.",
      "Kamu bisa merancang relasi Prisma dengan snapshot harga dan index query yang sering.",
      [
        isi(
          "Tentukan skemanya",
          "Pilih keputusan schema Pesanan dan ItemPesanan.",
          [
            {
              label: "Harga di item pesanan",
              terima: ["snapshot harga saat beli"],
              opsi: [
                "snapshot harga saat beli",
                "selalu harga katalog terbaru",
                "tidak disimpan",
              ],
            },
            {
              label: "Relasi pesanan ke pengguna",
              terima: ["penggunaId plus @relation"],
              opsi: [
                "penggunaId plus @relation",
                "nama pengguna disalin bebas",
                "tanpa relasi",
              ],
            },
            {
              label: "Riwayat pesanan pengguna",
              terima: ["@@index penggunaId dan dibuatPada"],
              opsi: [
                "@@index penggunaId dan dibuatPada",
                "tanpa index sama sekali",
                "index di semua kolom",
              ],
            },
          ],
          "model ItemPesanan { harga Int } // {0}\nmodel Pesanan { {1}; items ItemPesanan[]; {2} }",
          [
            "Snapshot menjaga riwayat tetap jujur.",
            "Index mengikuti query riwayat yang sering.",
          ],
          "Denormalisasi snapshot harga adalah pengecualian sadar untuk data riwayat.",
          "Pesanan lama tetap akurat walau harga katalog berubah."
        ),
        pilih(
          "Total dihitung dari katalog?",
          "Total pesanan lama berubah sendiri setelah admin menaikkan harga. Apa akar masalahnya?",
          [
            [
              "Item pesanan tidak menyimpan snapshot harga, jadi riwayat mengikuti katalog",
              true,
              "Benar. Harga saat beli harus membeku di item.",
            ],
            [
              "Prisma menghitung ulang otomatis",
              false,
              "Belum tepat. Prisma hanya membaca yang tersimpan.",
            ],
            [
              "Index riwayat terlalu banyak",
              false,
              "Belum tepat. Index tidak mengubah nilai.",
            ],
          ],
          [
            "Riwayat tidak boleh berubah karena data hari ini.",
            "Snapshot adalah jawabannya.",
          ],
          "Data transaksional menyimpan fakta saat kejadian, bukan rujukan hidup ke katalog.",
          "Total pesanan lama stabil setelah snapshot ditambahkan."
        ),
      ],
      "Skema proyek akhir menjaga relasi, snapshot riwayat, dan index query nyata."
    ),
    beSesi(
      "Validasi global dan prefix api",
      "DTO produk toko menerima field isAdmin dari klien dan route tersebar tanpa versi; keduanya harus ditutup di bootstrap.",
      "Kamu bisa memasang ValidationPipe whitelist dan transform serta prefix api/v1.",
      [
        isi(
          "Susun bootstrap-nya",
          "Pilih pengaturan global di main.ts toko-api.",
          [
            {
              label: "Field asing dari klien",
              terima: ["whitelist true membuangnya"],
              opsi: [
                "whitelist true membuangnya",
                "diterima apa adanya",
                "disimpan ke database",
              ],
            },
            {
              label: "Query page sebagai angka",
              terima: ["transform true mengubah tipe"],
              opsi: [
                "transform true mengubah tipe",
                "tetap string selamanya",
                "diabaikan pipe",
              ],
            },
            {
              label: "Semua route diawali",
              terima: ["api/v1"],
              opsi: ["api/v1", "tanpa prefix", "nama controller saja"],
            },
          ],
          'app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true })) // {0}, {1}\napp.setGlobalPrefix("{2}")',
          [
            "Whitelist membuang field yang tidak ada di DTO.",
            "Transform mengubah string query menjadi tipe DTO.",
          ],
          "Pengaturan global menutup celah mass assignment dan memberi versi API sejak awal.",
          "Field isAdmin dari klien terbuang dan route berawalan /api/v1."
        ),
        pilih(
          "Secret di kode bootstrap?",
          "JWT secret ditulis tetap di main.ts agar cepat jalan. Apa yang harus dilakukan sebelum rilis?",
          [
            [
              "Pindahkan ke environment dan gagal start bila kosong",
              true,
              "Benar. Secret tinggal di environment, bukan repo.",
            ],
            [
              "Enkripsi secret dengan nama variabel lain",
              false,
              "Belum tepat. Mengganti nama tidak menyembunyikan nilai.",
            ],
            [
              "Biarkan, repo portofolio memang publik",
              false,
              "Belum tepat. Publik justru alasan secret tidak boleh di kode.",
            ],
          ],
          [
            "Repo publik berarti semua isi kode terlihat.",
            "Environment adalah rumah secret.",
          ],
          "Port dan secret datang dari environment agar repo aman dibagikan.",
          "Bootstrap membaca secret dari environment."
        ),
      ],
      "Validasi global, prefix versi, dan secret dari environment adalah gerbang masuk API."
    ),
    beSesi(
      "Katalog dengan pagination jujur",
      "Katalog 2.000 produk UMKM di Solo dimuat sekaligus membuat halaman lambat dan urutan berubah antar muatan.",
      "Kamu bisa membuat pagination dengan findMany dan count dalam satu transaksi baca serta orderBy stabil.",
      [
        isi(
          "Susun query katalognya",
          "Pilih potongan method list produk.",
          [
            {
              label: "Pencarian nama",
              terima: ["contains mode insensitive"],
              opsi: [
                "contains mode insensitive",
                "equals persis huruf besar",
                "tanpa saringan",
              ],
            },
            {
              label: "Urutan antar halaman",
              terima: ["orderBy id asc stabil"],
              opsi: [
                "orderBy id asc stabil",
                "tanpa orderBy",
                "acak tiap muatan",
              ],
            },
            {
              label: "Data dan total",
              terima: ["findMany dan count satu $transaction"],
              opsi: [
                "findMany dan count satu $transaction",
                "count ditebak dari data",
                "dua query tanpa kaitan",
              ],
            },
          ],
          "where: { nama: { {0}: q } }\n$transaction([findMany({ {1}, skip, take }), count({ where })]) // {2}",
          [
            "Pagination butuh urutan stabil dan total yang jujur.",
            "Skip dan take mengikuti page dan limit.",
          ],
          "findMany plus count dalam satu transaksi baca memberi data dan meta yang konsisten.",
          "Katalog menampilkan halaman stabil lengkap dengan total produk."
        ),
        term(
          "Uji halaman kedua katalog",
          "Ketik perintah curl mengambil halaman 2 katalog, 10 produk per halaman, mencari kopi.",
          "$ (API berjalan di localhost:3000, prefix /api/v1)",
          [
            "^curl\\s+.*localhost:3000/api/v1/produk\\?page=2&limit=10&q=kopi.*$",
          ],
          [
            "Query string membawa page, limit, dan q.",
            'curl "http://localhost:3000/api/v1/produk?page=2&limit=10&q=kopi"',
          ],
          "Menguji lewat HTTP membuktikan pagination bekerja dari sudut klien.",
          "Respons berisi 10 produk halaman kedua dan meta total.",
          [
            [
              "^curl\\s+.*\\/produk$",
              "Tanpa query page dan limit, pagination belum teruji.",
            ],
          ]
        ),
      ],
      "Pagination yang benar itu stabil, terbatas, dan totalnya jujur."
    ),
    beSesi(
      "Auth JWT dan role guard proyek",
      "Katalog toko boleh dilihat publik, tetapi menambah produk hanya untuk admin; pembeli biasa yang sudah login tetap harus ditolak.",
      "Kamu bisa membedakan 401 belum login dan 403 role kurang dengan guard berlapis.",
      [
        tandai(
          "Tandai respons yang benar",
          "Klik baris pasangan situasi dan status yang tepat.",
          ["Situasi", "Status"],
          [
            ["GET katalog tanpa token", "200 publik"],
            ["POST produk tanpa token", "401 belum login"],
            ["POST produk token pembeli", "403 role kurang"],
            ["POST produk token admin", "201 dibuat"],
            ["DELETE produk id bukan angka", "400 ParseIntPipe"],
          ],
          [0, 1, 2, 3, 4],
          [
            "401 soal identitas, 403 soal izin.",
            "Id bukan angka ditolak pipe sebelum service.",
          ],
          "Guard autentikasi dan otorisasi berlapis memberi status yang bisa dipahami klien.",
          "Matriks akses katalog dan admin terpetakan lengkap."
        ),
        urut(
          "Urutkan penjagaan route admin",
          "Susun perjalanan POST produk oleh admin.",
          [
            "JwtAuthGuard memeriksa token valid",
            "RolesGuard membaca metadata @Roles ADMIN",
            "ValidationPipe memeriksa DTO",
            "Controller memanggil service",
            "Produk tersimpan dan 201 kembali",
          ],
          [
            "Identitas dulu, izin kemudian.",
            "DTO divalidasi sebelum logika bisnis.",
          ],
          "Urutan guard menentukan pesan error yang benar untuk tiap kegagalan.",
          "Route admin terjaga berlapis dengan status yang tepat."
        ),
      ],
      "401 belum login, 403 role kurang, dan pipe menjaga bentuk masukan."
    ),
    beSesi(
      "Pesanan transaksi anti stok minus",
      "Dua pembeli di Denpasar menekan checkout produk terakhir bersamaan; stok tidak boleh minus dan pesanan gagal tidak boleh setengah tersimpan.",
      "Kamu bisa memakai transaksi Prisma interaktif dengan tx dan decrement bersyarat.",
      [
        isi(
          "Susun transaksinya",
          "Pilih potongan method create pesanan yang aman.",
          [
            {
              label: "Semua query memakai",
              terima: ["tx dari $transaction interaktif"],
              opsi: [
                "tx dari $transaction interaktif",
                "prisma global sebagian",
                "koneksi baru tiap query",
              ],
            },
            {
              label: "Stok kurang",
              terima: ["lempar BadRequestException stok tidak cukup"],
              opsi: [
                "lempar BadRequestException stok tidak cukup",
                "tetap buat pesanan",
                "stok dibiarkan minus",
              ],
            },
            {
              label: "Kurangi stok dengan",
              terima: ["decrement atomik"],
              opsi: [
                "decrement atomik",
                "baca lalu tulis manual",
                "hitung di klien",
              ],
            },
          ],
          'return this.prisma.$transaction(async (tx) => { const produk = await tx.produk.findUnique(...); if (!produk || produk.stok < dto.jumlah) throw new BadRequestException("stok tidak cukup"); await tx.produk.update({ data: { stok: { decrement: dto.jumlah } } }) }) // {0}, {1}, {2}',
          [
            "Exception di dalam transaksi berarti rollback.",
            "Decrement atomik menghindari hitung manual yang balapan.",
          ],
          "Transaksi menyatukan cek stok, pengurangan, dan pembuatan pesanan jadi satu kesatuan.",
          "Satu checkout berhasil, satunya ditolak, stok tidak minus."
        ),
        pilih(
          "Query di luar tx",
          "Pembuatan item pesanan memakai prisma global, bukan tx, lalu transaksi rollback. Apa yang tersisa?",
          [
            [
              "Item pesanan yatim tetap tersimpan karena di luar transaksi",
              true,
              "Benar. Hanya query lewat tx yang ikut rollback.",
            ],
            [
              "Semua ikut rollback otomatis",
              false,
              "Belum tepat. Transaksi hanya mencakup query tx-nya.",
            ],
            [
              "Database menolak item tanpa pesanan",
              false,
              "Belum tepat. Tanpa foreign key ketat, baris yatim bisa lolos.",
            ],
          ],
          [
            "tx adalah batas transaksi.",
            "Satu query di luar merusak kesatuan.",
          ],
          "Semua query dalam satu kesatuan bisnis wajib memakai tx yang sama.",
          "Item pesanan kembali memakai tx dan rollback bersih."
        ),
      ],
      "Transaksi Prisma menjaga stok dan pesanan sebagai satu kesatuan yang utuh."
    ),
    beSesi(
      "E2E supertest proyek akhir",
      "Unit test hijau tetapi route produksi memakai prefix /api/v1; test e2e harus menembak aplikasi utuh seperti klien sungguhan.",
      "Kamu bisa menulis e2e supertest dengan database test terpisah dan prefix yang sama.",
      [
        isi(
          "Susun e2e-nya",
          "Pilih keputusan test e2e toko-api.",
          [
            {
              label: "Request ditembak ke",
              terima: ["app.getHttpServer()"],
              opsi: [
                "app.getHttpServer()",
                "service langsung",
                "database produksi",
              ],
            },
            {
              label: "Database test",
              terima: ["terpisah dari database pengembangan"],
              opsi: [
                "terpisah dari database pengembangan",
                "sama dengan produksi",
                "tanpa database",
              ],
            },
            {
              label: "POST produk tanpa token",
              terima: ["expect 401"],
              opsi: ["expect 401", "expect 201", "tidak diuji"],
            },
          ],
          'await request({0}).post("/api/v1/produk").send({ nama: "Kopi", harga: 85000, stok: 10 }).{2} // database {1}',
          [
            "E2E menembak HTTP utuh, termasuk guard dan pipe.",
            "Prefix test sama seperti produksi.",
          ],
          "E2E membuktikan susunan module, guard, dan prefix bekerja bersama.",
          "Test 401 tanpa token lulus di aplikasi utuh."
        ),
        pilih(
          "E2E ke database produksi",
          "Agar realistis, e2e diarahkan ke database produksi toko. Apa risikonya?",
          [
            [
              "Test bisa menghapus atau mengotori data pembeli sungguhan",
              true,
              "Benar. Database test wajib terpisah dan boleh dikosongkan.",
            ],
            [
              "Test jadi terlalu cepat",
              false,
              "Belum tepat. Kecepatan bukan risikonya.",
            ],
            [
              "Supertest menolak database produksi",
              false,
              "Belum tepat. Supertest tidak tahu database mana yang dipakai.",
            ],
          ],
          [
            "Test harus bebas mengosongkan datanya.",
            "Data sungguhan tidak pernah jadi bahan test.",
          ],
          "Database test terpisah adalah syarat e2e yang aman diulang.",
          "E2E berjalan di database test yang bisa direset."
        ),
      ],
      "E2E supertest membuktikan aplikasi utuh, di database test yang aman."
    ),
    beSesi(
      "README portofolio dan rilis",
      "Perekrut membuka repo toko-api dari GitHub; tanpa README yang teruji, proyek bagusmu terlihat seperti folder misterius.",
      "Kamu bisa menulis README yang teruji dari clone bersih dan checklist rilis.",
      [
        urut(
          "Urutkan uji README dari clone bersih",
          "Susun langkah membuktikan README benar-benar bisa diikuti.",
          [
            "Clone repo ke folder baru",
            "Salin .env.example menjadi .env dan isi nilainya",
            "Jalankan npm install",
            "Jalankan npx prisma migrate dev",
            "Jalankan npm run start:dev dan buka endpoint katalog",
          ],
          [
            "README diuji seperti orang asing yang baru datang.",
            "Migration termasuk langkah menjalankan, bukan tebakan.",
          ],
          "README yang teruji dari clone bersih adalah bukti proyek bisa dijalankan orang lain.",
          "Orang baru bisa menjalankan toko-api hanya dari README."
        ),
        tandai(
          "Tandai isi README yang wajib",
          "Klik bagian README portofolio yang harus ada.",
          ["Bagian", "Isi"],
          [
            ["Fitur", "JWT, role guard, pagination, transaksi stok"],
            ["Menjalankan", "npm install, .env, migrate, start:dev"],
            ["Endpoint", "GET dan POST /api/v1/produk, POST /api/v1/pesanan"],
            ["Rahasia", "JWT secret produksi ditulis lengkap"],
            ["Test", "cara menjalankan unit dan e2e"],
          ],
          [0, 1, 2, 4],
          [
            "README menjual fitur dan membuktikan cara jalan.",
            "Secret tidak pernah masuk README.",
          ],
          "Fitur, cara menjalankan, endpoint, dan test adalah empat tiang README portofolio.",
          "README lengkap tanpa membocorkan secret."
        ),
      ],
      "README teruji dan checklist rilis menutup proyek akhir jadi portofolio."
    ),
  ],
  "database-lanjutan-redis": [
    beSesi(
      "Index dari query riwayat",
      "Halaman riwayat pesanan pembeli di Bogor melambat setelah pesanan melewati sejuta baris; query selalu menyaring pengguna dan mengurutkan tanggal.",
      "Kamu bisa membuat index komposit dan parsial dari query nyata tanpa memblokir penulisan.",
      [
        isi(
          "Tentukan index-nya",
          "Pilih index untuk riwayat dan antrean pesanan baru.",
          [
            {
              label: "Index riwayat",
              terima: ["pesanan pengguna_id dibuat_pada DESC"],
              opsi: [
                "pesanan pengguna_id dibuat_pada DESC",
                "pesanan total saja",
                "semua kolom pesanan",
              ],
            },
            {
              label: "Di produksi dibuat dengan",
              terima: ["CONCURRENTLY"],
              opsi: ["CONCURRENTLY", "kunci tabel jam sibuk", "tanpa index"],
            },
            {
              label: "Antrean status baru",
              terima: ["index parsial WHERE status baru"],
              opsi: [
                "index parsial WHERE status baru",
                "index seluruh status",
                "saringan di aplikasi",
              ],
            },
          ],
          "CREATE INDEX CONCURRENTLY idx_pesanan_pengguna_dibuat ON {0};\nCREATE INDEX idx_pesanan_baru ON pesanan (dibuat_pada) WHERE status = 'baru'; // {1}, {2}",
          [
            "Index lahir dari pola saringan dan urutan query.",
            "CONCURRENTLY tidak memblokir penulisan.",
          ],
          "Index komposit melayani saringan plus urutan sekaligus; index parsial ramping untuk subset yang sering disaring.",
          "Riwayat pesanan kembali cepat tanpa mengunci tabel saat promo."
        ),
        pilih(
          "Index di semua kolom",
          "Agar aman, semua kolom pesanan diberi index. Apa biayanya?",
          [
            [
              "Penulisan melambat dan ruang membengkak untuk index yang tidak dipakai query",
              true,
              "Benar. Index dibayar di tiap INSERT dan UPDATE.",
            ],
            [
              "Query otomatis memakai semua index",
              false,
              "Belum tepat. Planner memilih yang relevan saja.",
            ],
            [
              "Tidak ada biaya sama sekali",
              false,
              "Belum tepat. Index adalah struktur data yang dirawat.",
            ],
          ],
          [
            "Index membantu baca, membebani tulis.",
            "Buat dari bukti query lambat.",
          ],
          "Index adalah investasi: dibuat karena query nyata, bukan karena cemas.",
          "Hanya index yang terbukti dipakai yang dipertahankan."
        ),
      ],
      "Index yang baik lahir dari query nyata dan dibayar sadar di sisi penulisan."
    ),
    beSesi(
      "Membaca EXPLAIN ANALYZE",
      "Query riwayat pengguna 42 masih lambat; tim butuh bukti apakah planner memakai index atau memindai seluruh tabel pesanan.",
      "Kamu bisa membaca EXPLAIN ANALYZE dan mengenali Seq Scan besar sebagai tanda bahaya.",
      [
        tandai(
          "Tandai tanda bahaya di rencana query",
          "Klik baris bukti yang menunjukkan query bermasalah.",
          ["Bukti", "Nilai"],
          [
            ["Seq Scan on pesanan", "rows=1.200.000"],
            ["Index Scan idx_pesanan_pengguna_dibuat", "rows=20"],
            ["Rows Removed by Filter", "1.199.980"],
            ["Execution Time", "2.400 ms"],
            ["Buffers shared hit", "120"],
          ],
          [0, 2, 3],
          [
            "Seq Scan besar plus filter membuang hampir semua baris adalah masalah.",
            "Index Scan 20 baris adalah keadaan sehat.",
          ],
          "EXPLAIN ANALYZE memberi bukti nyata: baris dipindai, baris dibuang, dan waktu eksekusi.",
          "Sumber kelambatan teridentifikasi dari rencana query, bukan tebakan."
        ),
        term(
          "Perbarui statistik planner",
          "Ketik perintah PostgreSQL memperbarui statistik tabel pesanan setelah data besar masuk.",
          "psql> (database toko, tabel pesanan baru dimuat sejuta baris)",
          ["^ANALYZE\\s+pesanan;?$"],
          ["Satu kata perintah plus nama tabel.", "ANALYZE pesanan;"],
          "Statistik basi membuat planner salah memilih rencana; ANALYZE memperbaruinya.",
          "Planner kini memilih index berdasarkan statistik segar.",
          [
            [
              "^EXPLAIN",
              "EXPLAIN membaca rencana; statistik diperbarui dengan ANALYZE.",
            ],
          ]
        ),
      ],
      "EXPLAIN rencana, ANALYZE bukti nyata, statistik segar menjaga planner jujur."
    ),
    beSesi(
      "Membasmi N+1 item pesanan",
      "Daftar 50 pesanan toko sembako di Cirebon memicu 51 query karena item tiap pesanan diambil satu per satu di loop.",
      "Kamu bisa mengganti loop query dengan JOIN atau include sekaligus.",
      [
        isi(
          "Susun query sekali jalan",
          "Pilih potongan query pesanan beserta itemnya.",
          [
            {
              label: "Item digabung dengan",
              terima: ["JOIN item_pesanan ON pesanan_id"],
              opsi: [
                "JOIN item_pesanan ON pesanan_id",
                "query di dalam loop",
                "request HTTP per item",
              ],
            },
            {
              label: "Saringan pengguna",
              terima: ["WHERE pengguna_id 42"],
              opsi: [
                "WHERE pengguna_id 42",
                "saring di aplikasi",
                "tanpa saringan",
              ],
            },
            {
              label: "Di Prisma obatnya",
              terima: ["include items"],
              opsi: ["include items", "findUnique di loop", "cache manual"],
            },
          ],
          "SELECT p.id, p.total, i.produk_id, i.jumlah, i.harga FROM pesanan p JOIN item_pesanan i ON i.pesanan_id = p.id WHERE p.pengguna_id = 42 ORDER BY p.id; // {0}, {1}; Prisma: {2}",
          [
            "Satu query plus N query loop adalah pola N+1.",
            "JOIN dan include mengambil relasi sekaligus.",
          ],
          "Mengambil relasi sekaligus memangkas puluhan perjalanan ke database jadi satu.",
          "Daftar pesanan dimuat dengan satu query."
        ),
        pilih(
          "Cache menutupi N+1?",
          "Usulan: cache hasil loop agar N+1 tidak terasa. Kenapa itu bukan perbaikan utama?",
          [
            [
              "Query pertama tetap 51 kali dan cache bisa basi; perbaiki querynya dulu",
              true,
              "Benar. Cache melengkapi query sehat, bukan menambal query sakit.",
            ],
            [
              "Cache selalu lebih lambat dari database",
              false,
              "Belum tepat. Cache cepat, tetapi bukan obat pola query.",
            ],
            [
              "JOIN tidak bisa dipakai dengan Prisma",
              false,
              "Belum tepat. include adalah JOIN versi Prisma.",
            ],
          ],
          ["Perbaiki akar: jumlah query.", "Cache sesudah query sehat."],
          "N+1 dibasmi di query, bukan disembunyikan di cache.",
          "Satu query JOIN menggantikan loop 51 query."
        ),
      ],
      "JOIN atau include mengambil relasi sekaligus dan membasmi N+1."
    ),
    beSesi(
      "Locking stok yang benar",
      "Flash sale toko sepatu di Tangerang membuat dua transaksi mengurangi stok yang sama dan satu pesanan lolos padahal stok habis.",
      "Kamu bisa memakai FOR UPDATE dan update bersyarat atomik dengan urutan kunci konsisten.",
      [
        urut(
          "Urutkan transaksi aman",
          "Susun langkah pengurangan stok yang aman dari balapan.",
          [
            "BEGIN memulai transaksi",
            "SELECT produk FOR UPDATE mengunci baris",
            "Periksa stok cukup di dalam kunci",
            "UPDATE stok dengan syarat stok >= jumlah",
            "COMMIT melepas kunci",
          ],
          [
            "Kunci dulu, baru periksa dan ubah.",
            "Update bersyarat adalah pengaman kedua.",
          ],
          "FOR UPDATE membuat transaksi lain menunggu, sehingga pemeriksaan stok tidak basi.",
          "Hanya satu checkout produk terakhir yang berhasil."
        ),
        pilih(
          "Deadlock dua produk",
          "Transaksi A mengunci produk 1 lalu 2, transaksi B mengunci 2 lalu 1, keduanya berhenti. Pencegahannya?",
          [
            [
              "Kunci selalu dalam urutan id yang sama di semua transaksi",
              true,
              "Benar. Urutan konsisten menghilangkan lingkaran tunggu.",
            ],
            [
              "Tambahkan sleep acak di aplikasi",
              false,
              "Belum tepat. Itu mengurangi peluang, bukan menghilangkan sebab.",
            ],
            [
              "Matikan transaksi untuk checkout",
              false,
              "Belum tepat. Tanpa transaksi stok bisa minus.",
            ],
          ],
          [
            "Deadlock adalah lingkaran tunggu kunci.",
            "Urutan kunci yang sama memutus lingkaran.",
          ],
          "Urutan kunci konsisten adalah pencegahan deadlock yang standar.",
          "Checkout multi produk tidak lagi saling mengunci."
        ),
      ],
      "FOR UPDATE, update bersyarat, dan urutan kunci konsisten menjaga stok tetap benar."
    ),
    beSesi(
      "Normalisasi kategori produk",
      "Nama kategori ditulis bebas di tiap produk toko elektronik di Batam; ejaan berbeda membuat saringan kategori berantakan.",
      "Kamu bisa menormalisasi kategori jadi tabel sendiri dengan foreign key ber-index.",
      [
        isi(
          "Susun normalisasinya",
          "Pilih skema kategori dan hubungan produk ke kategori.",
          [
            {
              label: "Tabel kategori berisi",
              terima: ["id identity nama slug unik"],
              opsi: [
                "id identity nama slug unik",
                "nama bebas per produk",
                "daftar di kode saja",
              ],
            },
            {
              label: "Produk merujuk lewat",
              terima: ["kategori_id REFERENCES kategori"],
              opsi: [
                "kategori_id REFERENCES kategori",
                "teks kategori disalin",
                "tanpa hubungan",
              ],
            },
            {
              label: "Foreign key butuh",
              terima: ["index sendiri di kategori_id"],
              opsi: [
                "index sendiri di kategori_id",
                "tidak perlu index",
                "index di nama produk",
              ],
            },
          ],
          "CREATE TABLE kategori (id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY, nama TEXT NOT NULL, slug TEXT NOT NULL UNIQUE); // {0}\nALTER TABLE produk ADD COLUMN kategori_id BIGINT NOT NULL REFERENCES kategori(id); // {1}\nCREATE INDEX idx_produk_kategori ON produk (kategori_id); // {2}",
          [
            "Satu fakta satu tempat: nama kategori hidup di tabel kategori.",
            "Foreign key tidak otomatis ber-index di PostgreSQL.",
          ],
          "Normalisasi menghilangkan duplikasi fakta; index foreign key menjaga JOIN dan saringan cepat.",
          "Saringan kategori konsisten dan cepat."
        ),
        pilih(
          "Snapshot harga melanggar normalisasi?",
          "Harga item pesanan disalin dari katalog. Bukankah itu duplikasi yang harus dihapus?",
          [
            [
              "Bukan; snapshot adalah fakta riwayat yang sengaja dibekukan",
              true,
              "Benar. Denormalisasi sadar untuk riwayat berbeda dari duplikasi ceroboh.",
            ],
            [
              "Ya, hapus dan selalu baca katalog",
              false,
              "Belum tepat. Riwayat akan berubah mengikuti harga baru.",
            ],
            [
              "Normalisasi melarang semua penyalinan",
              false,
              "Belum tepat. Aturannya soal fakta yang sama, bukan fakta riwayat.",
            ],
          ],
          [
            "Bedakan fakta hidup dan fakta riwayat.",
            "Snapshot membekukan masa lalu.",
          ],
          "Normalisasi praktis tahu kapan menyalin adalah keputusan sadar.",
          "Kategori ternormalisasi, snapshot harga tetap dipertahankan."
        ),
      ],
      "Satu fakta satu tempat, kecuali snapshot riwayat yang disengaja."
    ),
    beSesi(
      "Cache-aside produk Redis",
      "Produk terlaris toko teh di Garut dibaca ribuan kali per menit dan database mulai kewalahan padahal datanya jarang berubah.",
      "Kamu bisa menerapkan cache-aside Redis dengan TTL dan nama key berawalan entitas.",
      [
        urut(
          "Urutkan alur cache-aside",
          "Susun perjalanan membaca produk 7 dengan cache.",
          [
            "Aplikasi GET produk:7 ke Redis",
            "Cache miss, aplikasi query database",
            "Aplikasi SET produk:7 dengan EX 300",
            "Request berikutnya hit dari Redis",
            "TTL habis, key kedaluwarsa dan dimuat ulang",
          ],
          [
            "Redis dulu, database saat miss.",
            "TTL wajib agar data tidak basi selamanya.",
          ],
          "Cache-aside menaruh kendali di aplikasi: baca cache, muat saat miss, simpan dengan TTL.",
          "Produk terlaris dilayani Redis dan database bernapas."
        ),
        term(
          "Simpan produk ke cache",
          "Ketik perintah Redis menyimpan produk 7 sebagai JSON dengan kedaluwarsa 300 detik.",
          "redis> (terhubung ke Redis lokal)",
          ["^SET\\s+produk:7\\s+.*EX\\s+300$"],
          [
            "SET key nilai EX detik.",
            'SET produk:7 {"id":7,"nama":"Teh Melati","harga":25000} EX 300',
          ],
          "SET dengan EX memasang nilai dan TTL dalam satu perintah atomik.",
          "produk:7 tersimpan di cache selama 300 detik.",
          [
            [
              "^SET\\s+produk:7(?!.*EX)",
              "Tanpa EX, key tidak pernah kedaluwarsa dan bisa basi selamanya.",
            ],
          ]
        ),
      ],
      "Cache-aside: Redis dulu, database saat miss, TTL selalu."
    ),
    beSesi(
      "Invalidasi dan rate limit Redis",
      "Harga produk berubah tetapi pembeli masih melihat harga lama dari cache, dan endpoint login toko diserang tebakan kata sandi.",
      "Kamu bisa menginvalidasi cache saat data berubah dan membatasi login dengan INCR atomik.",
      [
        isi(
          "Susun pertahanan Redis-nya",
          "Pilih perintah invalidasi dan rate limiting.",
          [
            {
              label: "Harga berubah, cache",
              terima: ["DEL produk:7"],
              opsi: [
                "DEL produk:7",
                "dibiarkan sampai TTL",
                "SET harga lama lagi",
              ],
            },
            {
              label: "Penghitung login",
              terima: ["INCR rate:login:ip atomik"],
              opsi: [
                "INCR rate:login:ip atomik",
                "baca lalu tulis manual",
                "hitung di klien",
              ],
            },
            {
              label: "Batas terlampaui",
              terima: ["balas 429"],
              opsi: ["balas 429", "balas 200 tetap", "matikan server"],
            },
          ],
          "{0} // invalidasi saat harga berubah\nMULTI; INCR rate:login:198.51.100.9; EXPIRE rate:login:198.51.100.9 60; EXEC // {1}\n// lewat batas: {2}",
          [
            "Ubah data, hapus cache-nya.",
            "INCR atomik aman dari balapan penghitung.",
          ],
          "Invalidasi menjaga kesegaran, rate limit menjaga endpoint sensitif dari banjir percobaan.",
          "Harga baru tampil dan tebakan login kena 429."
        ),
        pilih(
          "EXPIRE terpisah tanpa transaksi",
          "INCR jalan tetapi proses mati sebelum EXPIRE, key rate limit tidak pernah kedaluwarsa. Perbaikannya?",
          [
            [
              "Bungkus INCR dan EXPIRE dalam MULTI EXEC atau skrip atomik",
              true,
              "Benar. Keduanya harus berhasil sebagai satu kesatuan.",
            ],
            [
              "Hapus key manual tiap pagi",
              false,
              "Belum tepat. Pengguna sah terkunci sampai pagi.",
            ],
            [
              "Naikkan batas rate limit",
              false,
              "Belum tepat. Masalahnya key abadi, bukan batas.",
            ],
          ],
          [
            "Dua perintah yang harus bersama butuh transaksi.",
            "Key tanpa TTL adalah jebakan.",
          ],
          "MULTI EXEC menyatukan penghitung dan kedaluwarsanya.",
          "Rate limit selalu punya jendela waktu yang jelas."
        ),
      ],
      "Invalidasi saat berubah, INCR atomik untuk batas, 429 saat terlampaui."
    ),
    beSesi(
      "Antrean laporan Redis list",
      "Laporan penjualan harian toko grosir di Kediri memakan 40 detik dan membuat request admin timeout; pekerjaan itu harus keluar dari request.",
      "Kamu bisa memakai Redis list sebagai antrean FIFO dengan LPUSH dan BRPOP.",
      [
        urut(
          "Urutkan alur antrean laporan",
          "Susun perjalanan pekerjaan laporan dari request sampai selesai.",
          [
            "Admin meminta laporan, API LPUSH antrean:laporan",
            "API langsung membalas diterima",
            "Worker BRPOP mengambil pekerjaan tertua",
            "Worker menyusun laporan penjualan harian",
            "Hasil disimpan dan admin diberi tahu",
          ],
          [
            "LPUSH dan BRPOP berarti FIFO.",
            "Isi antrean cukup id atau parameter pekerjaan.",
          ],
          "Antrean memisahkan penerimaan pekerjaan dari pengerjaannya yang lambat.",
          "Request admin kembali seketika, laporan dikerjakan worker."
        ),
        term(
          "Periksa panjang antrean",
          "Ketik perintah Redis melihat berapa pekerjaan laporan menunggu.",
          "redis> (antrean:laporan sedang dipakai worker)",
          ["^LLEN\\s+antrean:laporan$"],
          ["LLEN menghitung isi list.", "LLEN antrean:laporan"],
          "Panjang antrean adalah metrik kesehatan worker yang paling dasar.",
          "Panjang antrean terlihat untuk dipantau.",
          [["^LRANGE", "LRANGE membaca isi; panjangnya cukup LLEN."]]
        ),
      ],
      "Pekerjaan lambat keluar dari request lewat antrean FIFO."
    ),
  ],
}
