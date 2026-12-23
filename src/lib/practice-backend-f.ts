import type { BackendPracticeSpec } from "./practice"
import { beSesi, isi, pilih, tandai, term, urut } from "./practice-build"

/* Fase Praktik Backend 2 (bagian F): NestJS Database dan Prisma,
   Auth NestJS, Testing NestJS. Dua langkah workspace per lesson;
   langkah tantangan dari latihan ngoding lama lesson yang sama. */

export const PRACTICE_BACKEND_F: Record<string, BackendPracticeSpec[]> = {
  "nestjs-database": [
    beSesi(
      "PostgreSQL lokal untuk Prisma",
      "Tim toko online menyiapkan PostgreSQL lokal lewat Docker Compose sebelum Prisma menyentuh database sungguhan. DATABASE_URL tinggal di .env, bukan di kode.",
      "Kamu bisa menyusun service postgres dan menempatkan DATABASE_URL dengan aman.",
      [
        isi(
          "Susun compose-nya",
          "Pilih isi docker-compose.yml untuk PostgreSQL lokal pengembangan.",
          [
            {
              label: "Image database",
              terima: ["postgres"],
              opsi: ["postgres", "mysql", "node"],
            },
            {
              label: "Variabel kata sandi",
              terima: ["POSTGRES_PASSWORD dari environment"],
              opsi: [
                "POSTGRES_PASSWORD dari environment",
                "kata sandi produksi ditulis tetap",
                "tanpa kata sandi sama sekali",
              ],
            },
            {
              label: "DATABASE_URL disimpan di",
              terima: [".env yang tidak ter-commit"],
              opsi: [
                ".env yang tidak ter-commit",
                "kode service",
                "README publik",
              ],
            },
            {
              label: "Prisma 7 terhubung lewat",
              terima: ["driver adapter"],
              opsi: [
                "driver adapter",
                "koneksi ajaib tanpa adapter",
                "file teks",
              ],
            },
          ],
          "services:\n  postgres:\n    image: {0}\n    environment:\n      {1}\n# DATABASE_URL di {2}, Prisma memakai {3}",
          [
            "PostgreSQL lokal lewat Docker Compose untuk pengembangan.",
            "Prisma 7 memakai driver adapter untuk terhubung.",
          ],
          "Database lokal yang terisolasi membuat eksperimen aman dari data sungguhan.",
          "PostgreSQL lokal siap dan DATABASE_URL tersimpan di .env."
        ),
        term(
          "Nyalakan databasenya",
          "Ketik perintah Docker Compose untuk menyalakan service postgres di latar belakang.",
          "$ (folder proyek, ada docker-compose.yml)",
          ["^docker\\s+compose\\s+up\\s+-d(\\s+postgres)?$"],
          [
            "docker compose up dengan -d untuk latar belakang.",
            "docker compose up -d postgres",
          ],
          "Service database berjalan terpisah dari aplikasi Nest.",
          "Container postgres berjalan dan siap menerima koneksi.",
          [
            [
              "^docker\\s+run",
              "Proyek ini memakai Compose agar konfigurasi database tercatat di berkas.",
            ],
          ]
        ),
      ],
      "Setup Prisma dimulai dari database lokal yang aman dan alamat koneksi di environment."
    ),
    beSesi(
      "Schema dan migration pertama",
      "Model Produk pertama ditulis di schema.prisma untuk katalog toko. Migrate dan generate selalu berpasangan agar client mengenali tabel baru.",
      "Kamu bisa memasangkan model dengan tabel dan mengurutkan migrate serta generate.",
      [
        isi(
          "Tentukan schema-nya",
          "Pilih keputusan schema Produk dan generator client untuk NestJS.",
          [
            {
              label: "Model Produk menjadi",
              terima: ["tabel produk"],
              opsi: ["tabel produk", "berkas JSON", "route API"],
            },
            {
              label: "Field harga",
              terima: ["harga Int"],
              opsi: [
                "harga Int",
                "harga Float untuk uang",
                "harga String bebas",
              ],
            },
            {
              label: "Format module generator",
              terima: ["moduleFormat cjs untuk NestJS"],
              opsi: [
                "moduleFormat cjs untuk NestJS",
                "moduleFormat esm tanpa penyesuaian",
                "tanpa generator",
              ],
            },
            {
              label: "Id produk",
              terima: ["id Int @id @default(autoincrement())"],
              opsi: [
                "id Int @id @default(autoincrement())",
                "id String tanpa @id",
                "tanpa id",
              ],
            },
          ],
          "model Produk {\n  {3}\n  nama String\n  {1}\n}\n// model menjadi {0}, generator {2}",
          [
            "Model menjadi tabel, field menjadi kolom.",
            "Harga uang memakai Int, bukan Float.",
          ],
          "Schema adalah sumber kebenaran bentuk data yang dibaca Prisma.",
          "Schema Produk siap dimigrasikan menjadi tabel."
        ),
        urut(
          "Urutkan migrate dan generate",
          "Susun langkah setelah schema Produk selesai ditulis.",
          [
            "Tulis model Produk di schema.prisma",
            "Jalankan prisma migrate dev membuat tabel",
            "Jalankan prisma generate memperbarui client",
            "Pakai prisma.produk di service NestJS",
          ],
          [
            "Migrate mengubah database, generate mengubah client.",
            "Keduanya berpasangan setiap schema berubah.",
          ],
          "Migrate tanpa generate membuat client tidak mengenal model baru.",
          "Tabel produk ada dan client Prisma mengenalnya."
        ),
      ],
      "Schema, migrate, generate adalah ritme kerja Prisma yang tidak boleh dipisah."
    ),
    beSesi(
      "Satu PrismaService bersama",
      "Semua fitur toko memakai satu instance PrismaClient lewat PrismaService. Adapter PrismaPg membaca DATABASE_URL dan module mengekspornya untuk fitur lain.",
      "Kamu bisa menyusun PrismaService dan PrismaModule yang bisa diimpor fitur lain.",
      [
        isi(
          "Susun service dan module-nya",
          "Pilih potongan PrismaService dan PrismaModule yang benar.",
          [
            {
              label: "PrismaService mewarisi",
              terima: ["PrismaClient"],
              opsi: ["PrismaClient", "Controller", "ConfigService"],
            },
            {
              label: "Adapter koneksi",
              terima: ["PrismaPg membaca DATABASE_URL"],
              opsi: [
                "PrismaPg membaca DATABASE_URL",
                "alamat ditulis tetap di kode",
                "tanpa adapter di Prisma 7",
              ],
            },
            {
              label: "Agar fitur lain bisa memakai",
              terima: ["exports: [PrismaService] di PrismaModule"],
              opsi: [
                "exports: [PrismaService] di PrismaModule",
                "providers saja tanpa exports",
                "variabel global prisma",
              ],
            },
            {
              label: "Jumlah instance",
              terima: ["satu instance bersama"],
              opsi: [
                "satu instance bersama",
                "instance baru tiap request",
                "instance per method",
              ],
            },
          ],
          "class PrismaService extends {0} {\n  // adapter {1}\n}\n@Module({ providers: [PrismaService], {2} })\n// {3}",
          [
            "Satu instance PrismaClient bersama untuk seluruh aplikasi.",
            "Exports membuat service bisa diimpor modul lain.",
          ],
          "PrismaModule yang mengekspor PrismaService adalah pola standar Nest dan Prisma.",
          "Fitur produk dan pesanan berbagi satu PrismaService."
        ),
        pilih(
          "PrismaClient baru di tiap service",
          "Tiap fitur membuat PrismaClient sendiri agar mandiri. Apa yang terjadi saat fitur bertambah?",
          [
            [
              "Koneksi database berlipat dan sulit dikelola; satu PrismaService bersama adalah polanya",
              true,
              "Benar. Client adalah sumber daya bersama, bukan per fitur.",
            ],
            [
              "Database jadi lebih cepat karena banyak client",
              false,
              "Belum tepat. Koneksi berlebih justru membebani database.",
            ],
            [
              "Nest menolak module tanpa PrismaClient sendiri",
              false,
              "Belum tepat. Nest justru mendukung provider bersama lewat exports.",
            ],
          ],
          [
            "Pikirkan batas koneksi PostgreSQL.",
            "Provider bersama disuntikkan, bukan dibuat ulang.",
          ],
          "Satu instance bersama menjaga koneksi hemat dan konfigurasi terpusat.",
          "Semua fitur menyuntikkan PrismaService yang sama."
        ),
      ],
      "PrismaService bersama adalah jembatan tunggal NestJS ke database."
    ),
    beSesi(
      "CRUD produk dengan Prisma",
      "ProdukService toko kerajinan kini memakai Prisma Client: buat, daftar, detail, ubah. Hasil null harus diubah menjadi 404, bukan dibiarkan.",
      "Kamu bisa memasangkan operasi CRUD dengan method Prisma dan perlakuan null.",
      [
        isi(
          "Pasangkan method-nya",
          "Pilih method Prisma Client untuk tiap operasi produk.",
          [
            {
              label: "Buat produk",
              terima: ["prisma.produk.create"],
              opsi: [
                "prisma.produk.create",
                "prisma.produk.findMany",
                "prisma.produk.delete",
              ],
            },
            {
              label: "Daftar produk",
              terima: ["prisma.produk.findMany"],
              opsi: [
                "prisma.produk.findMany",
                "prisma.produk.create",
                "prisma.produk.update",
              ],
            },
            {
              label: "Detail satu produk",
              terima: ["prisma.produk.findUnique"],
              opsi: [
                "prisma.produk.findUnique",
                "prisma.produk.findMany semua",
                "prisma.produk.count",
              ],
            },
            {
              label: "Detail menghasilkan null",
              terima: ["lempar NotFoundException"],
              opsi: [
                "lempar NotFoundException",
                "kembalikan null sebagai 200",
                "buat produk kosong",
              ],
            },
          ],
          "buat: {0}({ data: dto })\ndaftar: {1}()\ndetail: {2}({ where: { id } })\nnull -> {3}",
          [
            "Method per model: create, findMany, findUnique, update.",
            "null diubah jadi NotFoundException agar client menerima 404.",
          ],
          "Tipe field diperiksa TypeScript, jadi salah nama kolom ketahuan di editor.",
          "CRUD produk berjalan di database dengan 404 yang benar."
        ),
        tandai(
          "Query yang salah tempat",
          "Tandai pemakaian Prisma yang bermasalah pada ProdukService.",
          ["Baris", "Maksud"],
          [
            ["prisma.produk.create({ data: dto })", "buat produk"],
            [
              "prisma.produk.findUnique({ where: { id } }) lalu null dikembalikan apa adanya",
              "detail hilang",
            ],
            [
              "prisma.produk.update({ where: { id }, data: dto })",
              "ubah produk",
            ],
            ["new PrismaClient() di tiap method", "client baru terus"],
            [
              'prisma.produk.findMany({ orderBy: { id: "desc" } })',
              "daftar terbaru",
            ],
          ],
          [1, 3],
          [
            "Null harus jadi 404 dan client tidak dibuat per method.",
            "create, update, findMany berurutan adalah pemakaian sehat.",
          ],
          "Dua kebiasaan buruk Prisma: membiarkan null dan membuat client berulang.",
          "Detail hilang membalas 404 dan client tetap satu bersama."
        ),
      ],
      "CRUD Prisma adalah CRUD memori yang sama, kini datanya awet di PostgreSQL."
    ),
    beSesi(
      "Relasi pengguna dan pesanan",
      "Pesanan milik seorang pengguna dan pengguna punya banyak pesanan. Relasi ditulis di kedua model dan dimuat dengan aman tanpa membocorkan password.",
      "Kamu bisa menyusun relasi dua arah, connect, dan include plus select yang aman.",
      [
        isi(
          "Susun relasinya",
          "Pilih potongan schema dan query relasi pengguna-pesanan.",
          [
            {
              label: "Di model Pesanan",
              terima: [
                "pengguna Pengguna @relation(fields: [penggunaId], references: [id])",
              ],
              opsi: [
                "pengguna Pengguna @relation(fields: [penggunaId], references: [id])",
                "penggunaId saja tanpa relasi",
                "pengguna String nama bebas",
              ],
            },
            {
              label: "Di model Pengguna",
              terima: ["pesanan Pesanan[]"],
              opsi: [
                "pesanan Pesanan[]",
                "pesanan Pesanan tunggal",
                "tanpa field balik",
              ],
            },
            {
              label: "Membuat pesanan untuk pengguna ada",
              terima: ["connect: { id: penggunaId }"],
              opsi: [
                "connect: { id: penggunaId }",
                "buat pengguna baru tiap pesanan",
                "isi nama pengguna sebagai teks",
              ],
            },
            {
              label: "Memuat relasi dengan aman",
              terima: ["include plus select tanpa passwordHash"],
              opsi: [
                "include plus select tanpa passwordHash",
                "include semua field pengguna",
                "muat password agar lengkap",
              ],
            },
          ],
          "model Pesanan { {0} }\nmodel Pengguna { {1} }\nbuat pesanan: {2}\nmuat relasi: {3}",
          [
            "Relasi ditulis di kedua model.",
            "connect menghubungkan baris yang sudah ada.",
          ],
          "include plus select memuat relasi tanpa membocorkan field sensitif.",
          "Pesanan terhubung ke pengguna dan relasinya termuat aman."
        ),
        pilih(
          "Include pengguna utuh",
          "Daftar pesanan meng-include pengguna utuh termasuk passwordHash agar frontend bebas memilih. Penilaianmu?",
          [
            [
              "Berbahaya; hash password bocor ke client, pilih field aman dengan select",
              true,
              "Benar. Yang tidak dikirim tidak bisa bocor.",
            ],
            [
              "Aman karena hash bukan password asli",
              false,
              "Belum tepat. Hash tetap bahan serangan offline.",
            ],
            [
              "Frontend akan menyembunyikannya dari tampilan",
              false,
              "Belum tepat. Data tetap terkirim dan bisa dibaca siapa pun.",
            ],
          ],
          [
            "Pikirkan apa yang benar-benar terkirim di response.",
            "select menentukan field yang keluar dari server.",
          ],
          "Relasi dimuat selektif: hanya field yang dibutuhkan client.",
          "Response pesanan berisi nama pengguna tanpa hash apa pun."
        ),
      ],
      "Relasi Prisma kuat, tetapi field yang dimuat harus dipilih dengan sadar keamanan."
    ),
    beSesi(
      "Transaksi pesanan Prisma",
      "Method pesan mengurangi stok dan membuat pesanan. Keduanya harus berhasil bersama atau batal bersama, memakai tx di semua query transaksi.",
      "Kamu bisa mengurutkan transaksi Prisma dan memilih decrement stok yang atomik.",
      [
        urut(
          "Urutkan transaksinya",
          "Susun langkah method pesan dalam satu transaksi Prisma.",
          [
            "Mulai prisma.$transaction dengan callback tx",
            "Periksa produk dan stok lewat tx",
            "Kurangi stok dengan decrement lewat tx",
            "Buat pesanan lewat tx",
            "Callback selesai dan transaksi commit",
          ],
          [
            "Semua query transaksi memakai tx, bukan prisma biasa.",
            "Error di tengah membatalkan semuanya.",
          ],
          "Satu query memakai prisma biasa di dalam transaksi akan lolos dari pembatalan.",
          "Stok dan pesanan berubah bersama atau tidak sama sekali."
        ),
        isi(
          "Tentukan detailnya",
          "Pilih cara mengurangi stok dan menangani kegagalan transaksi.",
          [
            {
              label: "Kurangi stok",
              terima: ["stok: { decrement: jumlah }"],
              opsi: [
                "stok: { decrement: jumlah }",
                "baca stok lalu tulis stok dikurangi di aplikasi",
                "stok: 0 selalu",
              ],
            },
            {
              label: "Stok tidak cukup",
              terima: ["lempar error agar transaksi rollback"],
              opsi: [
                "lempar error agar transaksi rollback",
                "tetap buat pesanan",
                "kurangi stok jadi negatif",
              ],
            },
            {
              label: "Query di dalam transaksi memakai",
              terima: ["tx untuk semuanya"],
              opsi: [
                "tx untuk semuanya",
                "prisma untuk yang mudah",
                "campuran bebas",
              ],
            },
          ],
          "await tx.produk.update({ data: { {0} } })\nstok kurang -> {1}\nquery transaksi: {2}",
          [
            "decrement atomik di database, bukan hitung di aplikasi.",
            "Error membatalkan seluruh transaksi.",
          ],
          "Decrement atomik mencegah dua pesanan bersamaan mengacaukan stok.",
          "Stok berkurang tepat sejumlah pesanan, kegagalan membatalkan semua."
        ),
      ],
      "Transaksi Prisma menjaga stok dan pesanan konsisten seperti transaksi SQL di jalur Go."
    ),
    beSesi(
      "Pagination dan pencarian katalog",
      "Katalog NestJS menampilkan produk per halaman dengan pencarian nama tidak peka huruf besar kecil. Response membawa data plus meta.",
      "Kamu bisa menghitung skip dan take serta memilih filter contains insensitive.",
      [
        isi(
          "Hitung halamannya",
          "Method daftar menerima halaman 3 dan batas 10. Pilih nilai dan filter yang benar.",
          [
            {
              label: "skip halaman 3 batas 10",
              terima: ["20"],
              opsi: ["20", "30", "3"],
            },
            {
              label: "take",
              terima: ["10"],
              opsi: ["10", "30", "tanpa batas"],
            },
            {
              label: "Pencarian nama kopi",
              terima: ['contains: q, mode: "insensitive"'],
              opsi: [
                'contains: q, mode: "insensitive"',
                "equals: q persis hurufnya",
                "startsWith huruf besar saja",
              ],
            },
            {
              label: "Response berisi",
              terima: ["data plus meta total dan halaman"],
              opsi: [
                "data plus meta total dan halaman",
                "array polos tanpa total",
                "seluruh tabel sekaligus",
              ],
            },
          ],
          "skip: {0}, take: {1}\nwhere: { nama: { {2} } }\nresponse: {3}",
          [
            "skip adalah (halaman - 1) dikali batas.",
            "contains insensitive untuk pencarian yang ramah pengguna.",
          ],
          "skip dan take menerjemahkan halaman menjadi jendela query yang terbatas.",
          "Halaman 3 katalog tampil berisi 10 produk yang tepat."
        ),
        pilih(
          "Mengambil semua lalu memotong di aplikasi",
          "Service mengambil seluruh produk lalu memotong halaman di memori. Kapan ini runtuh?",
          [
            [
              "Saat katalog membesar: query dan memori membengkak, padahal database bisa memotong dengan skip dan take",
              true,
              "Benar. Pagination dikerjakan database, bukan aplikasi.",
            ],
            [
              "Tidak pernah, memori selalu cukup",
              false,
              "Belum tepat. Katalog ribuan produk membuat cara ini mahal.",
            ],
            [
              "Hanya bila produknya bergambar",
              false,
              "Belum tepat. Jumlah baris yang menentukan, bukan gambar.",
            ],
          ],
          [
            "Pikirkan katalog yang tumbuh dari ratusan ke ratusan ribu.",
            "skip dan take membatasi baris yang berpindah.",
          ],
          "Pagination di database menjaga response kecil berapa pun ukuran katalog.",
          "Query katalog memakai skip dan take sejak awal."
        ),
      ],
      "Pagination dan filtering Prisma adalah keterampilan katalog yang dipakai di semua API daftar."
    ),
    beSesi(
      "Menerjemahkan error Prisma",
      "Email duplikat dan produk yang sudah hilang menghasilkan error Prisma berkode. Client harus menerima 409 dan 404, bukan 500 mentah.",
      "Kamu bisa memetakan kode P2002 dan P2025 ke exception HTTP yang tepat.",
      [
        isi(
          "Pasangkan kodenya",
          "Pilih terjemahan HTTP untuk tiap error Prisma.",
          [
            {
              label: "P2002 email sudah dipakai",
              terima: ["409 ConflictException"],
              opsi: [
                "409 ConflictException",
                "404 NotFoundException",
                "500 mentah",
              ],
            },
            {
              label: "P2025 baris tidak ditemukan saat update",
              terima: ["404 NotFoundException"],
              opsi: [
                "409 ConflictException",
                "404 NotFoundException",
                "201 Created",
              ],
            },
            {
              label: "Error tak dikenal",
              terima: ["diteruskan apa adanya"],
              opsi: [
                "diteruskan apa adanya",
                "diubah jadi 404 semua",
                "ditelan dan balas sukses",
              ],
            },
            {
              label: "Kode dibaca dari",
              terima: ["error.code pada PrismaClientKnownRequestError"],
              opsi: [
                "error.code pada PrismaClientKnownRequestError",
                "teks pesan error ditebak",
                "status HTTP dari database",
              ],
            },
          ],
          "P2002 -> {0}\nP2025 -> {1}\nlainnya -> {2}\ndibaca dari {3}",
          [
            "P2002 unik, P2025 tidak ditemukan.",
            "Terjemahkan ke exception HTTP, sisanya diteruskan.",
          ],
          "Memetakan kode error menjaga kontrak API stabil tanpa membocorkan detail database.",
          "Email duplikat membalas 409 dan produk hilang membalas 404."
        ),
        pilih(
          "Menelan semua error jadi 400",
          "Service menangkap semua error Prisma dan membalas 400 agar sederhana. Kerugiannya?",
          [
            [
              "Client tidak bisa membedakan konflik, tidak ditemukan, dan server rusak; debugging ikut buta",
              true,
              "Benar. Status yang jujur membantu client dan tim.",
            ],
            [
              "Tidak ada, 400 untuk semua itu konsisten",
              false,
              "Belum tepat. Konsisten tetapi salah tetap menyesatkan.",
            ],
            [
              "Database jadi lebih aman dari serangan",
              false,
              "Belum tepat. Keamanan datang dari tidak membocorkan detail, bukan status seragam.",
            ],
          ],
          [
            "Pikirkan keputusan client berdasarkan status.",
            "Error tak dikenal harus tetap terlihat sebagai 500 di log.",
          ],
          "Terjemahkan yang dikenal, teruskan yang tidak, jangan telan semuanya.",
          "Error Prisma terpetakan jujur per kode."
        ),
      ],
      "Menangani error Prisma dengan kode adalah batas antara API kasar dan API profesional."
    ),
  ],
  "nestjs-auth": [
    beSesi(
      "Hash password pendaftaran",
      "Aplikasi bimbel menyimpan password pengguna. Yang disimpan harus hash bcrypt cost 12, bukan teks asli, dan hash tidak boleh ikut response.",
      "Kamu bisa menentukan cost, batas panjang password, dan field yang boleh keluar.",
      [
        isi(
          "Atur hash-nya",
          "Pilih keputusan PasswordService yang aman.",
          [
            {
              label: "Cost bcrypt",
              terima: ["12"],
              opsi: ["12", "4 agar cepat", "tanpa cost"],
            },
            {
              label: "Salt",
              terima: ["otomatis dibuat bcrypt"],
              opsi: [
                "otomatis dibuat bcrypt",
                "satu salt sama untuk semua",
                "tanpa salt",
              ],
            },
            {
              label: "Password di atas 72 byte",
              terima: ["ditolak"],
              opsi: ["ditolak", "dipotong diam-diam", "disimpan apa adanya"],
            },
            {
              label: "passwordHash di response",
              terima: ["tidak pernah ikut"],
              opsi: [
                "tidak pernah ikut",
                "ikut agar frontend bisa memeriksa",
                "ikut untuk admin saja",
              ],
            },
          ],
          "bcrypt cost {0}, salt {1}\npassword > 72 byte: {2}\npasswordHash: {3}",
          [
            "bcrypt cost 12 dengan salt otomatis per password.",
            "Batas 72 byte adalah sifat bcrypt yang harus dihormati.",
          ],
          "Hash lambat dan bersalt membuat password bocor sulit dipecahkan.",
          "Password tersimpan sebagai hash aman dan tidak pernah keluar API."
        ),
        tandai(
          "Yang tidak boleh disimpan",
          "Tandai data yang tidak boleh tersimpan atau terkirim apa adanya.",
          ["Data", "Bentuk"],
          [
            ["password teks asli di database", "kolom password"],
            ["passwordHash bcrypt di database", "kolom passwordHash"],
            ["passwordHash di response JSON", "field response"],
            ["email pengguna di database", "kolom email"],
            ["password di log server", "baris log"],
          ],
          [0, 2, 4],
          [
            "Hash di database benar, teks asli dan hash di response salah.",
            "Log juga tempat bocor yang sering dilupakan.",
          ],
          "Password hanya hidup sebagai hash di database dan tidak pernah keluar.",
          "Tiga jalur bocor password tertutup."
        ),
      ],
      "Hash password yang benar adalah fondasi auth; semua langkah berikutnya bergantung padanya."
    ),
    beSesi(
      "Register dengan Prisma",
      "Pendaftaran pengguna toko online: hash sebelum simpan, email duplikat menjadi 409, response dipilih eksplisit dengan select.",
      "Kamu bisa mengurutkan register dan memilih field response yang aman.",
      [
        urut(
          "Urutkan pendaftarannya",
          "Susun langkah method daftar dari DTO sampai response.",
          [
            "Terima DTO email dan password",
            "Hash password dengan bcrypt",
            "Simpan pengguna lewat Prisma dengan passwordHash",
            "Tangkap P2002 menjadi 409 bila email duplikat",
            "Balas pengguna terpilih tanpa passwordHash",
          ],
          [
            "Hash sebelum simpan, tidak pernah sesudahnya.",
            "Select eksplisit menentukan field response.",
          ],
          "Urutan ini memastikan teks asli tidak pernah menyentuh database.",
          "Pengguna terdaftar aman dan email duplikat ditolak 409."
        ),
        isi(
          "Pilih detailnya",
          "Pilih potongan register yang benar.",
          [
            {
              label: "Yang disimpan",
              terima: ["email dan passwordHash"],
              opsi: [
                "email dan passwordHash",
                "email dan password asli",
                "hanya email",
              ],
            },
            {
              label: "Email duplikat P2002",
              terima: ["409 ConflictException"],
              opsi: ["409 ConflictException", "500 mentah", "201 tetap"],
            },
            {
              label: "Field response",
              terima: ["select id dan email saja"],
              opsi: [
                "select id dan email saja",
                "semua field termasuk hash",
                "tanpa select, percaya frontend",
              ],
            },
          ],
          "simpan: {0}\nduplikat: {1}\nresponse: {2}",
          [
            "P2002 menjadi 409 pada register.",
            "Response dipilih eksplisit dengan select.",
          ],
          "Select eksplisit adalah daftar putih field yang boleh keluar.",
          "Response register berisi id dan email, tanpa hash."
        ),
      ],
      "Register yang aman menggabungkan hash, penanganan duplikat, dan response selektif."
    ),
    beSesi(
      "Login menerbitkan JWT",
      "Login aplikasi klinik memeriksa password lalu menerbitkan access token 15 menit. Pesan gagal harus seragam agar tidak membocorkan email mana yang terdaftar.",
      "Kamu bisa menentukan umur token, pesan gagal, dan sumber secret.",
      [
        isi(
          "Atur login-nya",
          "Pilih keputusan method masuk yang aman.",
          [
            {
              label: "Umur access token",
              terima: ["15 menit"],
              opsi: ["15 menit", "30 hari", "tanpa kedaluwarsa"],
            },
            {
              label: "Email tidak terdaftar",
              terima: ["pesan gagal yang sama dengan password salah"],
              opsi: [
                "pesan gagal yang sama dengan password salah",
                "pesan email tidak ditemukan",
                "balas 404 khusus",
              ],
            },
            {
              label: "Secret penanda tangan",
              terima: ["dibaca ConfigService, gagal bila kosong"],
              opsi: [
                "dibaca ConfigService, gagal bila kosong",
                "ditulis tetap di kode",
                "diambil dari body request",
              ],
            },
            {
              label: "Pemeriksaan password",
              terima: ["bcrypt.compare dengan hash tersimpan"],
              opsi: [
                "bcrypt.compare dengan hash tersimpan",
                "bandingkan teks asli di database",
                "percaya password dari client",
              ],
            },
          ],
          "access token {0}\ngagal login: {1}\nsecret: {2}\nperiksa: {3}",
          [
            "Access token pendek membatasi jendela penyalahgunaan.",
            "Pesan gagal seragam mencegah penebakan email terdaftar.",
          ],
          "Login yang aman tidak memberi tahu penyerang bagian mana yang salah.",
          "Token 15 menit terbit hanya untuk kredensial yang benar."
        ),
        pilih(
          "Token tanpa kedaluwarsa",
          "Agar pengguna tidak perlu login lagi, access token dibuat tanpa kedaluwarsa. Risikonya?",
          [
            [
              "Token yang bocor berlaku selamanya dan tidak bisa dicabut; token pendek plus refresh adalah polanya",
              true,
              "Benar. Umur pendek membatasi kerusakan kebocoran.",
            ],
            [
              "Tidak ada risiko selama secret-nya kuat",
              false,
              "Belum tepat. Token bocor tetap sah meski secret kuat.",
            ],
            [
              "Server jadi lambat memeriksa token tua",
              false,
              "Belum tepat. Masalahnya keamanan, bukan kecepatan.",
            ],
          ],
          [
            "Pikirkan token yang tersalin dari perangkat hilang.",
            "Refresh token menangani sesi panjang dengan pencabutan.",
          ],
          "Access token pendek dan refresh token yang bisa dicabut adalah pasangan standar.",
          "Access token kembali 15 menit."
        ),
      ],
      "Login menerbitkan token pendek dengan pesan gagal yang tidak membocorkan apa pun."
    ),
    beSesi(
      "Strategi JWT Passport",
      "Route terproteksi memakai JwtStrategy Passport resmi NestJS. validate menentukan isi request.user dan guard menghasilkan 401 untuk token buruk.",
      "Kamu bisa menyusun ekstraksi token, secret, dan isi validate.",
      [
        isi(
          "Susun strateginya",
          "Pilih potongan JwtStrategy yang benar.",
          [
            {
              label: "Token diambil dari",
              terima: ["ExtractJwt.fromAuthHeaderAsBearerToken()"],
              opsi: [
                "ExtractJwt.fromAuthHeaderAsBearerToken()",
                "query string token",
                "body request",
              ],
            },
            {
              label: "Secret verifikasi",
              terima: ["dari ConfigService, sama dengan penanda tangan"],
              opsi: [
                "dari ConfigService, sama dengan penanda tangan",
                "secret berbeda tiap route",
                "tanpa secret, percaya isi token",
              ],
            },
            {
              label: "validate mengembalikan",
              terima: ["object pengguna untuk request.user"],
              opsi: [
                "object pengguna untuk request.user",
                "token mentah",
                "passwordHash pengguna",
              ],
            },
            {
              label: "Token kedaluwarsa",
              terima: ["401 dari guard"],
              opsi: ["401 dari guard", "200 dengan user kosong", "403 selalu"],
            },
          ],
          "jwtFromRequest: {0}\nsecretOrKey: {1}\nvalidate -> {2}\ntoken buruk -> {3}",
          [
            "Passport strategi jwt adalah cara resmi NestJS.",
            "validate menentukan request.user untuk handler berikutnya.",
          ],
          "Guard Passport memverifikasi tanda tangan dan kedaluwarsa sebelum handler.",
          "Hanya token sah yang mengisi request.user."
        ),
        pilih(
          "Membaca payload tanpa verifikasi",
          "Handler membelah token dan membaca payload-nya sendiri tanpa memeriksa tanda tangan agar cepat. Bahayanya?",
          [
            [
              "Siapa pun bisa memalsukan payload berisi peran admin; verifikasi tanda tangan wajib lewat guard",
              true,
              "Benar. Payload JWT mudah dibaca dan diubah, tanda tangan yang menjaganya.",
            ],
            [
              "Tidak bahaya karena payload terenkripsi",
              false,
              "Belum tepat. Payload JWT hanya ter-encode, bukan terenkripsi.",
            ],
            [
              "Hanya bahaya bila tokennya panjang",
              false,
              "Belum tepat. Pemalsuan tidak bergantung panjang token.",
            ],
          ],
          [
            "Ingat JWT bisa dibaca siapa pun yang memegangnya.",
            "Kepercayaan datang dari tanda tangan, bukan isi.",
          ],
          "Verifikasi lewat strategi Passport adalah satu-satunya pintu kepercayaan token.",
          "Pembacaan payload manual dihapus, guard yang memverifikasi."
        ),
      ],
      "JwtStrategy dan guard mengubah token menjadi identitas terverifikasi di request.user."
    ),
    beSesi(
      "Decorator pengguna saat ini",
      "Handler profil butuh pengguna yang login. Decorator PenggunaSaatIni mengambilnya dari request.user agar handler bersih dari detail HTTP.",
      "Kamu bisa menyusun createParamDecorator dan tipe pengguna yang konsisten.",
      [
        isi(
          "Susun decorator-nya",
          "Pilih potongan decorator PenggunaSaatIni yang benar.",
          [
            {
              label: "Pembuat decorator",
              terima: ["createParamDecorator"],
              opsi: ["createParamDecorator", "@Injectable()", "@Catch()"],
            },
            {
              label: "Sumber data",
              terima: ["request.user dari ExecutionContext"],
              opsi: [
                "request.user dari ExecutionContext",
                "body request",
                "query string id",
              ],
            },
            {
              label: "Pemakaian di handler",
              terima: ["@PenggunaSaatIni() pengguna: PenggunaToken"],
              opsi: [
                "@PenggunaSaatIni() pengguna: PenggunaToken",
                "@Body() pengguna dari client",
                "req.user dibaca manual tiap handler",
              ],
            },
            {
              label: "Tipe pengguna",
              terima: ["konsisten dengan hasil validate strategi"],
              opsi: [
                "konsisten dengan hasil validate strategi",
                "any bebas",
                "berbeda tiap handler",
              ],
            },
          ],
          "const PenggunaSaatIni = {0}((data, ctx) => {1})\n// handler: {2}, tipe {3}",
          [
            "request.user diisi guard Passport sebelum handler.",
            "Decorator membuat handler bersih dan bertipe.",
          ],
          "Satu decorator menggantikan pembacaan req.user yang tersalin di mana-mana.",
          "Handler profil menerima pengguna login dengan bersih."
        ),
        pilih(
          "Id pengguna dari body",
          "Handler ubah profil menerima id pengguna dari body agar fleksibel. Lubangnya?",
          [
            [
              "Pengguna bisa mengisi id orang lain dan mengubah profil mereka; identitas harus dari token",
              true,
              "Benar. Siapa kamu ditentukan token, bukan klaim body.",
            ],
            [
              "Tidak ada lubang selama id-nya angka",
              false,
              "Belum tepat. Angka id orang lain tetap bisa ditulis.",
            ],
            [
              "Frontend tidak akan mengirim id orang lain",
              false,
              "Belum tepat. Penyerang tidak memakai frontend-mu.",
            ],
          ],
          [
            "Bedakan identitas terverifikasi dan data kiriman client.",
            "Decorator mengambil dari request.user hasil guard.",
          ],
          "Identitas selalu dari token terverifikasi, tidak pernah dari body.",
          "Handler memakai PenggunaSaatIni dan mengabaikan id kiriman."
        ),
      ],
      "Decorator pengguna saat ini membuat identitas terverifikasi mudah dan aman dipakai handler."
    ),
    beSesi(
      "Role guard dengan metadata",
      "Route admin ditandai decorator Peran dan RolesGuard membacanya lewat Reflector. Pengguna login bukan admin menerima 403.",
      "Kamu bisa menyusun metadata peran, pembacaan Reflector, dan keputusan guard.",
      [
        isi(
          "Susun role guard-nya",
          "Pilih potongan decorator Peran dan RolesGuard.",
          [
            {
              label: "Decorator Peran memakai",
              terima: ["SetMetadata(PERAN_KEY, peran)"],
              opsi: [
                "SetMetadata(PERAN_KEY, peran)",
                "variabel global daftar admin",
                "komentar di atas handler",
              ],
            },
            {
              label: "Guard membaca metadata lewat",
              terima: ["Reflector.getAllAndOverride"],
              opsi: [
                "Reflector.getAllAndOverride",
                "request.body.peran",
                "process.env.PERAN",
              ],
            },
            {
              label: "Tanpa metadata peran",
              terima: ["request diizinkan lewat"],
              opsi: [
                "request diizinkan lewat",
                "semua ditolak 403",
                "server error",
              ],
            },
            {
              label: "Login tetapi peran kurang",
              terima: ["403 Forbidden"],
              opsi: ["403 Forbidden", "401 Unauthorized", "200 kosong"],
            },
          ],
          "Peran: {0}\nRolesGuard: {1}\ntanpa metadata: {2}\nperan kurang: {3}",
          [
            "Metadata menempelkan peran yang diizinkan pada route.",
            "403 untuk peran tidak cukup, 401 untuk belum login.",
          ],
          "Reflector membaca metadata route dan class untuk keputusan guard.",
          "Route admin hanya terbuka untuk peran yang ditandai."
        ),
        urut(
          "Alur pemeriksaan route admin",
          "Susun perjalanan request ke route admin sampai handler.",
          [
            "JwtAuthGuard memverifikasi token dan mengisi request.user",
            "RolesGuard membaca metadata peran route",
            "Peran pengguna dibandingkan dengan yang diizinkan",
            "Cocok: handler dijalankan, tidak cocok: 403",
          ],
          [
            "Auth dulu, baru role.",
            "Metadata dibaca sebelum perbandingan peran.",
          ],
          "Dua guard berurutan: identitas, lalu izin.",
          "Admin masuk, pengguna biasa berhenti di 403."
        ),
      ],
      "Role guard dengan metadata membuat otorisasi deklaratif di tiap route."
    ),
    beSesi(
      "Refresh token dan rotasi",
      "Sesi panjang aplikasi travel memakai refresh token acak yang hash-nya disimpan. Setiap pemakaian merotasi token dan pencabutan mematikan sesi.",
      "Kamu bisa menentukan penyimpanan, rotasi, dan pencabutan refresh token.",
      [
        isi(
          "Atur refresh token-nya",
          "Pilih keputusan refresh token yang aman.",
          [
            {
              label: "Token dibuat dari",
              terima: ["nilai acak kriptografis"],
              opsi: [
                "nilai acak kriptografis",
                "id pengguna ditambah tanggal",
                "password pengguna",
              ],
            },
            {
              label: "Yang disimpan di database",
              terima: ["hash refresh token"],
              opsi: [
                "hash refresh token",
                "refresh token asli",
                "access token",
              ],
            },
            {
              label: "Saat refresh dipakai",
              terima: ["rotasi: token lama mati, token baru terbit"],
              opsi: [
                "rotasi: token lama mati, token baru terbit",
                "token yang sama dipakai selamanya",
                "umur token diperpanjang diam-diam",
              ],
            },
            {
              label: "Logout",
              terima: ["cabut refresh token di database"],
              opsi: [
                "cabut refresh token di database",
                "hapus token di client saja",
                "ganti password semua pengguna",
              ],
            },
          ],
          "sumber: {0}\ndisimpan: {1}\npemakaian: {2}\nlogout: {3}",
          [
            "Refresh token acak, hash yang disimpan.",
            "Rotasi dan pencabutan mematikan sesi yang bocor.",
          ],
          "Hash di database membuat kebocoran database tidak langsung memberi sesi.",
          "Sesi bisa dicabut dan token lama tidak bisa dipakai ulang."
        ),
        pilih(
          "Refresh token asli di database",
          "Refresh token disimpan apa adanya agar mudah dibandingkan. Risiko bila database bocor?",
          [
            [
              "Penyerang memakai token asli untuk mengambil sesi semua pengguna; simpan hash-nya saja",
              true,
              "Benar. Sama seperti password, yang disimpan harus hash.",
            ],
            [
              "Tidak ada risiko, token bukan password",
              false,
              "Belum tepat. Refresh token adalah kunci sesi jangka panjang.",
            ],
            [
              "Risiko hilang bila database di-backup",
              false,
              "Belum tepat. Backup tidak mengubah isi yang bocor.",
            ],
          ],
          [
            "Samakan perlakuannya dengan password.",
            "Kedaluwarsa tercatat dan hash tersimpan di database.",
          ],
          "Hash refresh token membatasi kerusakan kebocoran database.",
          "Database hanya menyimpan hash refresh token."
        ),
      ],
      "Refresh token berotasi memberi sesi panjang yang tetap bisa dicabut."
    ),
    beSesi(
      "Secret yang gagal cepat",
      "Aplikasi akan deploy dengan JWT_SECRET yang harus panjang dan acak. Fungsi validate menolak startup bila secret lemah atau hilang.",
      "Kamu bisa menyusun validasi secret dan isi .env.example yang aman.",
      [
        isi(
          "Atur validasinya",
          "Pilih aturan validate konfigurasi auth.",
          [
            {
              label: "JWT_SECRET kosong",
              terima: ["lempar Error saat startup"],
              opsi: [
                "lempar Error saat startup",
                "pakai secret bawaan",
                "matikan auth sementara",
              ],
            },
            {
              label: "Panjang minimal secret",
              terima: ["32 karakter acak"],
              opsi: [
                "32 karakter acak",
                "6 karakter mudah diingat",
                "nama aplikasi",
              ],
            },
            {
              label: ".env.example berisi",
              terima: ["nama variabel tanpa nilai asli"],
              opsi: [
                "nama variabel tanpa nilai asli",
                "secret produksi agar mudah deploy",
                "kata sandi database asli",
              ],
            },
            {
              label: "Secret produksi disimpan di",
              terima: ["environment server atau secret manager"],
              opsi: [
                "environment server atau secret manager",
                "repo Git privat",
                "berkas yang di-commit",
              ],
            },
          ],
          "kosong: {0}\nminimal: {1}\n.env.example: {2}\nproduksi: {3}",
          [
            "Validate gagal cepat saat startup, bukan saat login pertama.",
            "Secret minimal 32 karakter acak.",
          ],
          "Validasi konfigurasi mengubah kesalahan deploy menjadi kegagalan yang terlihat.",
          "Aplikasi menolak jalan dengan secret lemah."
        ),
        tandai(
          "Secret yang harus diganti",
          "Tandai nilai JWT_SECRET yang tidak layak produksi.",
          ["Nilai", "Sumber"],
          [
            ["rahasia123", "ketikan manusia"],
            ["k7f9...acak 48 karakter dari generator", "generator acak"],
            ["nama-aplikasi-2026", "mudah ditebak"],
            ["secret", "contoh tutorial"],
            ["x9Q...acak 64 karakter dari secret manager", "secret manager"],
          ],
          [0, 2, 3],
          [
            "Acak dan panjang dari generator adalah layak.",
            "Kata yang bisa ditebak manusia tidak layak, seberapa pun familiarnya.",
          ],
          "Secret kuat tidak bisa ditebak dan tidak pernah ter-commit.",
          "Tiga secret lemah diganti hasil generator acak."
        ),
      ],
      "Konfigurasi secret yang divalidasi menutup celah auth paling memalukan: secret lemah yang lupa diganti."
    ),
  ],
  "nestjs-testing": [
    beSesi(
      "Unit test service pertama",
      "ProdukService toko oleh-oleh diuji dengan Jest tanpa database. Modul test dibangun, service diambil, satu perilaku diperiksa per test.",
      "Kamu bisa mengurutkan arrange, act, assert dan pembangunan modul test.",
      [
        urut(
          "Urutkan test-nya",
          "Susun langkah unit test ProdukService dari persiapan sampai pemeriksaan.",
          [
            "beforeEach membangun Test.createTestingModule",
            "compile modul dan ambil ProdukService",
            "Arrange: siapkan data dan mock yang dibutuhkan",
            "Act: panggil method service yang diuji",
            "Assert: periksa hasil dengan expect",
          ],
          [
            "Modul test dibangun sebelum service diambil.",
            "Arrange, act, assert adalah urutan di dalam test.",
          ],
          "Satu test satu perilaku membuat kegagalan mudah dibaca.",
          "Unit test pertama hijau dan membuktikan satu perilaku service."
        ),
        isi(
          "Pilih potongannya",
          "Pilih cara membangun modul test dan memeriksa hasil.",
          [
            {
              label: "Membangun modul",
              terima: [
                "Test.createTestingModule({ providers: [ProdukService] }).compile()",
              ],
              opsi: [
                "Test.createTestingModule({ providers: [ProdukService] }).compile()",
                "new ProdukService() tanpa modul",
                "NestFactory.create(AppModule) untuk unit test",
              ],
            },
            {
              label: "Mengambil service",
              terima: ["module.get(ProdukService)"],
              opsi: [
                "module.get(ProdukService)",
                "ProdukService.instance",
                "require service",
              ],
            },
            {
              label: "Memeriksa hasil",
              terima: ["expect(hasil).toEqual(...)"],
              opsi: [
                "expect(hasil).toEqual(...)",
                "console.log hasil",
                "percaya saja",
              ],
            },
          ],
          "const module = await {0}\nconst service = {1}\n{2}",
          [
            "Test.createTestingModule dan compile adalah pasangan Jest Nest.",
            "expect adalah assert-nya, bukan console.log.",
          ],
          "Modul test skala kecil menggantikan aplikasi utuh untuk unit test.",
          "Service terambil dari modul test dan hasilnya terperiksa."
        ),
      ],
      "Unit test service adalah fondasi testing NestJS: cepat, terisolasi, satu perilaku."
    ),
    beSesi(
      "Mock Prisma dengan useValue",
      "ProdukService.detail bergantung PrismaService. Test menggantinya dengan mock useValue berisi jest.fn yang mengembalikan produk tanpa database.",
      "Kamu bisa menyusun mock provider, mockResolvedValue, dan pemeriksaan panggilan.",
      [
        isi(
          "Susun mock-nya",
          "Pilih potongan mock PrismaService untuk test detail produk.",
          [
            {
              label: "Mengganti provider asli",
              terima: ["{ provide: PrismaService, useValue: prismaMock }"],
              opsi: [
                "{ provide: PrismaService, useValue: prismaMock }",
                "providers: [PrismaService] asli",
                "hapus PrismaService dari modul",
              ],
            },
            {
              label: "Method mock async",
              terima: ["findUnique: jest.fn().mockResolvedValue(produk)"],
              opsi: [
                "findUnique: jest.fn().mockResolvedValue(produk)",
                "findUnique: produk langsung",
                "findUnique: jest.fn().mockReturnValue(Promise)",
              ],
            },
            {
              label: "Memeriksa panggilan",
              terima: [
                "expect(prismaMock.produk.findUnique).toHaveBeenCalledWith({ where: { id: 1 } })",
              ],
              opsi: [
                "expect(prismaMock.produk.findUnique).toHaveBeenCalledWith({ where: { id: 1 } })",
                "expect(service).toBeDefined() saja",
                "console.log mock",
              ],
            },
          ],
          "providers: [ProdukService, {0}]\nprismaMock = { produk: { {1} } }\n{2}",
          [
            "useValue mengganti provider asli dengan tiruan.",
            "mockResolvedValue untuk method async yang mengembalikan Promise.",
          ],
          "toHaveBeenCalledWith memeriksa service memanggil database dengan benar.",
          "Detail produk teruji tanpa PostgreSQL menyala."
        ),
        pilih(
          "Mock mengembalikan nilai sinkron",
          "findUnique mock memakai mockReturnValue(produk) padahal service meng-await-nya. Apa yang terjadi?",
          [
            [
              "Await pada nilai bukan Promise tetap bekerja, tetapi mock tidak meniru kontrak async asli dan menyembunyikan bug penanganan Promise",
              true,
              "Benar. mockResolvedValue meniru perilaku async yang sebenarnya.",
            ],
            [
              "Test pasti gagal total",
              false,
              "Belum tepat. Await nilai biasa menghasilkan nilai itu juga.",
            ],
            [
              "Prisma asli akan terpanggil sebagai cadangan",
              false,
              "Belum tepat. Mock menggantikan provider sepenuhnya.",
            ],
          ],
          [
            "Bedakan nilai langsung dan Promise yang selesai.",
            "Mock yang setia pada kontrak menangkap lebih banyak bug.",
          ],
          "Mock async memakai mockResolvedValue agar sama dengan perilaku Prisma asli.",
          "Mock findUnique kembali memakai mockResolvedValue."
        ),
      ],
      "Mock provider membuat service bisa diuji terisolasi dengan perilaku database yang dikendalikan."
    ),
    beSesi(
      "Test controller dengan service mock",
      "ProdukController tipis: tugasnya meneruskan panggilan ke service. Test-nya memakai service mock dan memeriksa penerusan itu.",
      "Kamu bisa menyusun modul test controller skala kecil dan pemeriksaan penerusannya.",
      [
        isi(
          "Susun test controller-nya",
          "Pilih potongan test ProdukController dengan service mock.",
          [
            {
              label: "Service mock",
              terima: ["{ provide: ProdukService, useValue: serviceMock }"],
              opsi: [
                "{ provide: ProdukService, useValue: serviceMock }",
                "ProdukService asli dengan database",
                "tanpa service sama sekali",
              ],
            },
            {
              label: "Method mock detail",
              terima: ["detail: jest.fn().mockResolvedValue(produk)"],
              opsi: [
                "detail: jest.fn().mockResolvedValue(produk)",
                "detail: produk",
                "detail: jest.fn() tanpa hasil",
              ],
            },
            {
              label: "Pemeriksaan utama",
              terima: ["controller meneruskan id ke service.detail"],
              opsi: [
                "controller meneruskan id ke service.detail",
                "logika bisnis di controller",
                "query SQL yang dijalankan",
              ],
            },
          ],
          "controllers: [ProdukController], providers: [{0}]\nserviceMock = { {1} }\n// diperiksa: {2}",
          [
            "Controller tipis, logika di service.",
            "Mock service dan periksa penerusannya.",
          ],
          "Test controller membuktikan pemetaan HTTP ke service, bukan bisnisnya.",
          "Controller terbukti meneruskan id dengan benar ke service."
        ),
        pilih(
          "Menguji bisnis lewat controller",
          "Test controller memeriksa aturan diskon yang hidup di service dengan mock yang mengembalikan hasil akhir. Apa yang sebenarnya teruji?",
          [
            [
              "Hampir tidak ada; mock mengembalikan hasil karangan, aturan diskon harus diuji di test service",
              true,
              "Benar. Tiap lapis diuji pada tanggung jawabnya.",
            ],
            [
              "Aturan diskon teruji penuh lewat controller",
              false,
              "Belum tepat. Mock melewati logika aslinya.",
            ],
            [
              "Database ikut teruji",
              false,
              "Belum tepat. Tidak ada database dalam test ini.",
            ],
          ],
          [
            "Pikirkan kode asli mana yang benar-benar berjalan.",
            "Mock menggantikan logika yang ingin dibuktikan.",
          ],
          "Test yang baik tahu lapis mana yang sedang dibuktikan.",
          "Aturan diskon diuji di service, penerusan di controller."
        ),
      ],
      "Test controller dan service yang terpisah membuat kegagalan menunjuk lapis yang tepat."
    ),
    beSesi(
      "E2E dengan supertest",
      "Jalur kritis katalog diuji ujung ke ujung: aplikasi utuh ditembak HTTP dengan supertest, dari route sampai response.",
      "Kamu bisa mengurutkan init aplikasi, request supertest, dan penutupan aplikasi.",
      [
        urut(
          "Urutkan e2e-nya",
          "Susun langkah e2e test katalog dari pembangunan aplikasi sampai selesai.",
          [
            "beforeAll membangun modul dari AppModule",
            "createNestApplication lalu app.init()",
            "supertest menembak GET /produk",
            "Periksa status 200 dan bentuk body",
            "afterAll menutup aplikasi dengan app.close()",
          ],
          [
            "init di beforeAll, close di afterAll.",
            "Request HTTP sungguhan lewat supertest.",
          ],
          "E2E membuktikan rakitan utuh: route, pipe, guard, service, response.",
          "Jalur katalog terbukti bekerja ujung ke ujung."
        ),
        isi(
          "Pilih pemeriksaannya",
          "Pilih request dan assert e2e untuk katalog dan produk hilang.",
          [
            {
              label: "Request katalog",
              terima: [
                'request(app.getHttpServer()).get("/produk").expect(200)',
              ],
              opsi: [
                'request(app.getHttpServer()).get("/produk").expect(200)',
                'request("/produk") tanpa server',
                "controller.daftar() langsung disebut e2e",
              ],
            },
            {
              label: "Produk tidak ada",
              terima: ['.get("/produk/999").expect(404)'],
              opsi: [
                '.get("/produk/999").expect(404)',
                '.get("/produk/999").expect(200)',
                "tidak perlu diuji",
              ],
            },
            {
              label: "Jumlah e2e yang sehat",
              terima: ["sedikit, jalur kritis saja"],
              opsi: [
                "sedikit, jalur kritis saja",
                "semua kombinasi seperti unit test",
                "tanpa unit test sama sekali",
              ],
            },
          ],
          "{0}\nrequest(app.getHttpServer()){1}\n// e2e: {2}",
          [
            "Aplikasi utuh ditembak HTTP, bukan method dipanggil langsung.",
            "Sedikit e2e jalur kritis, sisanya unit test yang cepat.",
          ],
          "E2E mahal tetapi membuktikan rakitan; unit test murah membuktikan logika.",
          "Katalog 200 dan produk hilang 404 terbukti lewat HTTP."
        ),
      ],
      "E2E supertest adalah bukti akhir bahwa aplikasi terakit benar."
    ),
    beSesi(
      "Menguji RolesGuard",
      "RolesGuard diuji dengan context palsu secukupnya: peran cocok diizinkan, tidak cocok ditolak, tanpa metadata berarti lolos.",
      "Kamu bisa menyusun reflector mock dan context palsu untuk tiga kasus guard.",
      [
        isi(
          "Susun perlengkapan testnya",
          "Pilih mock dan helper context untuk test RolesGuard.",
          [
            {
              label: "Reflector mock",
              terima: ["getAllAndOverride: jest.fn()"],
              opsi: [
                "getAllAndOverride: jest.fn()",
                "Reflector asli tanpa metadata",
                "process.env peran",
              ],
            },
            {
              label: "Context palsu berisi",
              terima: ["getHandler, getClass, dan request.user.peran"],
              opsi: [
                "getHandler, getClass, dan request.user.peran",
                "seluruh aplikasi Nest",
                "database pengguna",
              ],
            },
            {
              label: "Metadata admin, peran admin",
              terima: ["true"],
              opsi: ["true", "false", "403 langsung"],
            },
            {
              label: "Metadata admin, peran pengguna",
              terima: ["false"],
              opsi: ["true", "false", "401 langsung"],
            },
            {
              label: "Metadata undefined",
              terima: ["true"],
              opsi: ["true", "false", "error"],
            },
          ],
          "reflector = { {0} }\nbuatContext(peran) -> {1}\nadmin/admin: {2}, admin/pengguna: {3}, tanpa metadata: {4}",
          [
            "Context palsu secukupnya untuk yang dibaca guard.",
            "Tanpa metadata berarti route tidak dibatasi peran.",
          ],
          "Uji izinkan dan tolak sama pentingnya pada guard.",
          "Tiga kasus RolesGuard terbukti: lolos, tolak, dan tanpa metadata."
        ),
        pilih(
          "Hanya menguji yang diizinkan",
          "Test guard hanya memeriksa admin diizinkan. Celah apa yang tersisa?",
          [
            [
              "Guard yang selalu true akan lolos test; kasus penolakan wajib ada",
              true,
              "Benar. Test satu arah tidak membuktikan gerbangnya bekerja.",
            ],
            [
              "Tidak ada, admin lolos berarti guard benar",
              false,
              "Belum tepat. Guard rusak yang meloloskan semua juga lolos test itu.",
            ],
            [
              "Kasus tolak cukup diuji manual sekali",
              false,
              "Belum tepat. Regresi butuh test otomatis yang selalu jalan.",
            ],
          ],
          [
            "Bayangkan guard yang selalu mengembalikan true.",
            "Kasus negatif adalah bukti gerbang menutup.",
          ],
          "Menguji penolakan sama wajibnya dengan menguji izin.",
          "Kasus pengguna ditolak ditambahkan ke test guard."
        ),
      ],
      "Test guard dengan context palsu membuktikan otorisasi tanpa menyalakan aplikasi."
    ),
    beSesi(
      "Menguji ParseIdPipe",
      "Pipe id kustom mengubah teks menjadi number positif. transform dipanggil langsung dengan nilai sah, nol, teks, dan negatif.",
      "Kamu bisa memilih hasil dan exception yang tepat untuk tiap nilai uji pipe.",
      [
        isi(
          "Pasangkan hasilnya",
          "Pilih hasil transform ParseIdPipe untuk tiap masukan.",
          [
            {
              label: 'transform("42")',
              terima: ["42 sebagai number"],
              opsi: [
                "42 sebagai number",
                '"42" sebagai string',
                "BadRequestException",
              ],
            },
            {
              label: 'transform("0")',
              terima: ["BadRequestException"],
              opsi: ["0 diterima", "BadRequestException", "1 otomatis"],
            },
            {
              label: 'transform("abc")',
              terima: ["BadRequestException"],
              opsi: ["NaN diteruskan", "BadRequestException", "0 diterima"],
            },
            {
              label: 'transform("-5")',
              terima: ["BadRequestException"],
              opsi: [
                "-5 diterima",
                "BadRequestException",
                "5 positif otomatis",
              ],
            },
          ],
          '"42" -> {0}\n"0" -> {1}\n"abc" -> {2}\n"-5" -> {3}',
          [
            "Nilai buruk melempar BadRequestException.",
            "Uji batas 0 dan negatif, bukan hanya yang sah.",
          ],
          "Pipe diuji langsung lewat transform tanpa perlu HTTP.",
          "Id sah menjadi number, tiga nilai buruk ditolak 400."
        ),
        tandai(
          "Kasus batas yang wajib ada",
          "Tandai masukan uji pipe yang termasuk kasus batas penting.",
          ["Masukan", "Alasan"],
          [
            ['"42"', "nilai sah biasa"],
            ['"0"', "batas bawah id"],
            ['"-1"', "negatif terdekat"],
            ['"1"', "id sah terkecil"],
            ['"abc"', "bukan angka"],
          ],
          [1, 2, 3, 4],
          [
            "Batas 0, negatif, dan id terkecil menentukan aturan.",
            "Nilai sah biasa tetap perlu, tetapi batas yang sering bocor.",
          ],
          "Kasus batas menemukan aturan yang tidak sengaja longgar.",
          "Pipe terbukti ketat tepat di batasnya."
        ),
      ],
      "Test pipe yang memanggil transform langsung adalah unit test terkecil dan tercepat."
    ),
    beSesi(
      "Coverage Jest dan ambangnya",
      "Tim menetapkan ambang coverage agar logika service dan controller tidak turun diam-diam. Branches menemukan jalur error yang belum teruji.",
      "Kamu bisa memilih cakupan collectCoverageFrom dan ambang lines serta branches.",
      [
        isi(
          "Atur coverage-nya",
          "Pilih konfigurasi Jest coverage yang fokus pada logika.",
          [
            {
              label: "Berkas yang dihitung",
              terima: ["**/*.service.ts dan **/*.controller.ts"],
              opsi: [
                "**/*.service.ts dan **/*.controller.ts",
                "semua berkas termasuk DTO dan module",
                "hanya berkas test",
              ],
            },
            {
              label: "Ambang lines",
              terima: ["80"],
              opsi: ["80", "20", "100 mutlak"],
            },
            {
              label: "Ambang branches",
              terima: ["70"],
              opsi: ["70", "0", "100 mutlak"],
            },
            {
              label: "Direktori laporan",
              terima: ["../coverage"],
              opsi: ["../coverage", "di dalam src", "tidak disimpan"],
            },
          ],
          'collectCoverageFrom: [{0}]\ncoverageThreshold global: lines {1}, branches {2}\ncoverageDirectory: "{3}"',
          [
            "collectCoverageFrom fokus logika, bukan berkas deklaratif.",
            "coverageThreshold menjaga regresi di CI.",
          ],
          "Branches menemukan jalur error yang lines saja tidak lihat.",
          "Coverage logika terjaga ambang lines 80 dan branches 70."
        ),
        pilih(
          "Mengejar 100 persen semua berkas",
          "Ambang 100 persen untuk semua berkas termasuk DTO dan module membuat tim menulis test hampa. Sikap yang sehat?",
          [
            [
              "Fokuskan coverage pada logika service dan controller dengan ambang realistis yang menjaga regresi",
              true,
              "Benar. Angka melayani kualitas, bukan sebaliknya.",
            ],
            [
              "Turunkan ambang ke 0 agar CI selalu hijau",
              false,
              "Belum tepat. Tanpa ambang, regresi tidak ketahuan.",
            ],
            [
              "Tulis test yang hanya memanggil kode tanpa assert",
              false,
              "Belum tepat. Baris terjalankan tanpa pemeriksaan adalah ilusi.",
            ],
          ],
          [
            "Bedakan berkas logika dan berkas deklaratif.",
            "Ambang menjaga penurunan, bukan memaksa kesempurnaan.",
          ],
          "Coverage yang difokuskan lebih jujur daripada 100 persen yang dipaksakan.",
          "Konfigurasi coverage fokus service dan controller."
        ),
      ],
      "Coverage Jest dengan ambang realistis menjaga logika tanpa mendorong test hampa."
    ),
    beSesi(
      "Test database yang aman di NestJS",
      "Test integrasi ProdukService memakai Prisma asli ke database test. Pagar nama test, deleteMany antar test, dan disconnect di afterAll menjaga keamanan dan kebersihan.",
      "Kamu bisa mengurutkan pagar database test dan pembersihan antar test.",
      [
        urut(
          "Urutkan kerangka testnya",
          "Susun langkah test integrasi Prisma yang aman.",
          [
            "beforeAll memeriksa DATABASE_URL mengandung test",
            "Bangun modul dengan ProdukService dan PrismaService asli",
            "Jalankan test membuat dan membaca produk",
            "afterEach menghapus data dengan deleteMany",
            "afterAll memutuskan koneksi dengan $disconnect",
          ],
          [
            "Pagar nama test diperiksa sebelum query apa pun.",
            "deleteMany antar test, disconnect di afterAll.",
          ],
          "Database test terpisah membuat integrasi asli tetap aman.",
          "Test integrasi jalan bersih dan data uji tidak menumpuk."
        ),
        isi(
          "Tentukan pagarnya",
          "Pilih pengaman dan pembersihan test database NestJS.",
          [
            {
              label: "DATABASE_URL tidak mengandung test",
              terima: ["lempar Error dan berhenti"],
              opsi: [
                "lempar Error dan berhenti",
                "tetap jalan, alamatnya mirip",
                "ganti nama database diam-diam",
              ],
            },
            {
              label: "Antar test",
              terima: ["prisma.produk.deleteMany()"],
              opsi: [
                "prisma.produk.deleteMany()",
                "biarkan data menumpuk",
                "restart database tiap test",
              ],
            },
            {
              label: "Selesai semua test",
              terima: ["prisma.$disconnect() di afterAll"],
              opsi: [
                "prisma.$disconnect() di afterAll",
                "biarkan koneksi menggantung",
                "hapus database produksi",
              ],
            },
          ],
          "pagar: {0}\nantar test: {1}\nselesai: {2}",
          [
            "Database test dengan pagar nama test adalah syarat mutlak.",
            "Koneksi ditutup agar Jest bisa selesai dengan bersih.",
          ],
          "Pagar, pembersihan, dan disconnect membuat test integrasi bisa dipercaya.",
          "Satu produk Kopi tercipta dan terbaca, lalu data dibersihkan."
        ),
      ],
      "Test database yang aman membuktikan Prisma sungguhan tanpa membahayakan data asli."
    ),
  ],
}
