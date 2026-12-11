/* Data jalur Backend Developer Fase BE-5: Proyek Akhir Go, Proyek Akhir
   NestJS, Database Lanjutan dan Redis, Docker dari Nol. Gaya sama:
   teori pendek, contoh kode, latihan ngoding tiap lesson, dicek pola
   toleran spasi. */
import type { BeCourse } from "./backend-data"

export const GO_PROYEK_AKHIR: BeCourse = {
  slug: "go-proyek-akhir",
  title: "Proyek Akhir Go",
  group: "go",
  level: "Ahli",
  desc: "Bangun API katalog dan pesanan lengkap dengan Gin dan PostgreSQL: skema, auth JWT dan role, pagination, transaksi stok, testing, dan README portofolio siap ditunjukkan ke recruiter.",
  refs: [
    [
      "Dokumentasi Gin, Grouping routes",
      "https://gin-gonic.com/en/docs/routing/grouping-routes/",
    ],
    [
      "Dokumentasi Gin, Middleware",
      "https://gin-gonic.com/en/docs/middleware/",
    ],
    [
      "Tutorial Go, Accessing a relational database",
      "https://go.dev/doc/tutorial/database-access",
    ],
  ],
  lessons: [
    {
      title: "Rencana proyek dan struktur repo",
      intro: [
        "Proyek akhir ini satu API utuh bernama toko-api: katalog produk yang bisa dibaca publik, pesanan untuk pengguna login, dan pengelolaan produk khusus admin. Semua yang sudah dipelajari di jalur Go dipakai di sini, bertahap per lesson.",
        "Struktur repo yang rapi adalah sinyal pertama untuk recruiter. Pisahkan titik masuk program di cmd, logika internal per fitur, dan berkas migrasi database. Jangan menaruh semua handler dalam satu berkas main.go raksasa.",
      ],
      example: {
        lang: "text",
        code: "toko-api/\n  cmd/api/main.go        titik masuk, wiring saja\n  internal/produk/       handler, service, repository produk\n  internal/pesanan/      handler, service, repository pesanan\n  internal/auth/         JWT, middleware role\n  internal/db/           koneksi dan pool PostgreSQL\n  migrations/            berkas SQL berurutan\n  .env.example           contoh konfigurasi tanpa secret\n  README.md",
        note: "Nama folder internal berarti package di dalamnya hanya bisa diimpor dari dalam modul ini. Itu batas yang sehat untuk proyek portofolio.",
      },
      exercise: {
        kind: "check",
        lang: "text",
        prompt:
          "Tulis struktur repo toko-api sebagai daftar path, satu per baris. Wajib ada: cmd/api/main.go, internal/produk, internal/pesanan, internal/auth, migrations, .env.example, dan README.md.",
        starter: "# satu path per baris\ntoko-api/\n  ...",
        solution:
          "toko-api/\n  cmd/api/main.go\n  internal/produk/\n  internal/pesanan/\n  internal/auth/\n  internal/db/\n  migrations/\n  .env.example\n  README.md",
        checks: [
          {
            label: "Titik masuk cmd/api/main.go",
            pattern: "cmd/api/main\\.go",
          },
          {
            label: "Package internal produk, pesanan, auth",
            pattern:
              "internal/produk/[\\s\\S]*internal/pesanan/[\\s\\S]*internal/auth/",
          },
          {
            label: "Migrasi, contoh env, README",
            pattern: "migrations/[\\s\\S]*\\.env\\.example[\\s\\S]*README\\.md",
          },
        ],
        hint: "Ikuti pola Go yang umum: cmd untuk binary, internal untuk logika yang tidak diekspor ke luar modul.",
        local:
          "Buat foldernya sungguhan, jalankan go mod init github.com/username-kamu/toko-api, lalu git init dan commit pertama berisi struktur kosong plus README.",
        explain:
          "Struktur ini membuat tiap fitur punya rumah sendiri. Recruiter bisa membaca proyekmu dalam hitungan menit.",
      },
      points: [
        "Satu proyek utuh: katalog, pesanan, admin",
        "cmd untuk titik masuk, internal per fitur",
        "Migrasi dan .env.example sejak awal",
      ],
    },
    {
      title: "Skema database dan migrasi pertama",
      intro: [
        "Rancang tabel dari kebutuhan API: pengguna dengan role, produk dengan stok, pesanan milik pengguna, dan item_pesanan sebagai rincian tiap pesanan. Harga di item_pesanan disimpan sebagai snapshot, karena harga produk bisa berubah setelah pesanan dibuat.",
        "Constraint adalah penjaga terakhir: stok tidak boleh negatif, email unik, foreign key menjaga relasi. Tulis sebagai berkas migrasi SQL bernomor supaya skema bisa dibangun ulang di komputer mana pun.",
      ],
      example: {
        lang: "sql",
        code: "CREATE TABLE pengguna (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  nama TEXT NOT NULL,\n  email TEXT NOT NULL UNIQUE,\n  password_hash TEXT NOT NULL,\n  role TEXT NOT NULL DEFAULT 'pengguna'\n    CHECK (role IN ('pengguna', 'admin'))\n);\n\nCREATE TABLE produk (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  nama TEXT NOT NULL,\n  harga INTEGER NOT NULL CHECK (harga >= 0),\n  stok INTEGER NOT NULL DEFAULT 0 CHECK (stok >= 0)\n);",
        note: "Harga memakai INTEGER rupiah utuh, bukan float. Uang tidak pernah disimpan sebagai bilangan pecahan biner.",
      },
      exercise: {
        kind: "check",
        lang: "sql",
        prompt:
          "Tulis migrasi untuk dua tabel. pengguna: id identity primary key, nama TEXT NOT NULL, email TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'pengguna' dengan CHECK role hanya 'pengguna' atau 'admin'. produk: id identity primary key, nama TEXT NOT NULL, harga INTEGER NOT NULL CHECK (harga >= 0), stok INTEGER NOT NULL DEFAULT 0 CHECK (stok >= 0).",
        starter:
          "-- migrations/0001_init.sql\nCREATE TABLE pengguna (\n  -- kolom di sini\n);",
        solution:
          "CREATE TABLE pengguna (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  nama TEXT NOT NULL,\n  email TEXT NOT NULL UNIQUE,\n  password_hash TEXT NOT NULL,\n  role TEXT NOT NULL DEFAULT 'pengguna'\n    CHECK (role IN ('pengguna', 'admin'))\n);\n\nCREATE TABLE produk (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  nama TEXT NOT NULL,\n  harga INTEGER NOT NULL CHECK (harga >= 0),\n  stok INTEGER NOT NULL DEFAULT 0 CHECK (stok >= 0)\n);",
        checks: [
          {
            label: "Email unik",
            pattern: "email\\s+TEXT\\s+NOT\\s+NULL\\s+UNIQUE",
          },
          {
            label: "Role dibatasi CHECK",
            pattern:
              "CHECK\\s*\\(\\s*role\\s+IN\\s*\\(\\s*'pengguna'\\s*,\\s*'admin'\\s*\\)\\s*\\)",
          },
          {
            label: "Harga dan stok tidak negatif",
            pattern:
              "harga\\s+INTEGER\\s+NOT\\s+NULL\\s+CHECK\\s*\\(\\s*harga\\s*>=\\s*0\\s*\\)[\\s\\S]*stok\\s+INTEGER\\s+NOT\\s+NULL\\s+DEFAULT\\s+0\\s+CHECK\\s*\\(\\s*stok\\s*>=\\s*0\\s*\\)",
          },
        ],
        hint: "CHECK di database tetap bekerja walau ada bug di kode aplikasi. Itu alasan constraint tidak cukup hanya di validasi handler.",
        local:
          "Jalankan migrasi ke PostgreSQL lokal dengan psql, lalu coba INSERT produk dengan stok -1 dan buktikan database menolaknya.",
        explain:
          "Skema ini fondasi seluruh proyek. Constraint yang benar membuat banyak bug mustahil terjadi.",
      },
      points: [
        "Harga INTEGER, bukan float",
        "Snapshot harga di item pesanan",
        "Constraint menjaga data di level database",
      ],
    },
    {
      title: "Konfigurasi dari environment dan koneksi pool",
      intro: [
        "Program portofolio tidak boleh berisi password database di dalam kode. Baca konfigurasi dari environment variable, gagal cepat dengan pesan jelas bila yang wajib tidak ada, dan sediakan .env.example sebagai dokumentasi.",
        "Koneksi PostgreSQL memakai pool pgx. Satu pool dipakai bersama oleh semua handler, bukan koneksi baru per request. Ping saat startup memastikan kegagalan database ketahuan sejak awal, bukan saat request pertama.",
      ],
      example: {
        lang: "go",
        code: 'type Config struct {\n\tDatabaseURL string\n\tJWTSecret   string\n\tPort        string\n}\n\nfunc LoadConfig() (Config, error) {\n\tcfg := Config{\n\t\tDatabaseURL: os.Getenv("DATABASE_URL"),\n\t\tJWTSecret:   os.Getenv("JWT_SECRET"),\n\t\tPort:        os.Getenv("PORT"),\n\t}\n\tif cfg.DatabaseURL == "" || cfg.JWTSecret == "" {\n\t\treturn Config{}, errors.New("DATABASE_URL dan JWT_SECRET wajib diisi")\n\t}\n\tif cfg.Port == "" {\n\t\tcfg.Port = "8080"\n\t}\n\treturn cfg, nil\n}',
        note: "Secret dibaca dari environment, tidak pernah ditulis di kode dan tidak ikut ter-commit. .env masuk .gitignore.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt:
          "Tulis fungsi NewPool(ctx context.Context, databaseURL string) (*pgxpool.Pool, error): buat pool dengan pgxpool.New(ctx, databaseURL), kembalikan error bila gagal, lalu pool.Ping(ctx) untuk memastikan koneksi hidup, tutup pool bila ping gagal, dan kembalikan pool.",
        starter:
          'package db\n\nimport (\n\t"context"\n\n\t"github.com/jackc/pgx/v5/pgxpool"\n)\n\n// tulis NewPool di sini\n',
        solution:
          'package db\n\nimport (\n\t"context"\n\n\t"github.com/jackc/pgx/v5/pgxpool"\n)\n\nfunc NewPool(ctx context.Context, databaseURL string) (*pgxpool.Pool, error) {\n\tpool, err := pgxpool.New(ctx, databaseURL)\n\tif err != nil {\n\t\treturn nil, err\n\t}\n\tif err := pool.Ping(ctx); err != nil {\n\t\tpool.Close()\n\t\treturn nil, err\n\t}\n\treturn pool, nil\n}\n',
        checks: [
          {
            label: "Membuat pool pgx",
            pattern: "pgxpool\\.New\\(\\s*ctx\\s*,\\s*databaseURL\\s*\\)",
          },
          {
            label: "Ping saat startup",
            pattern: "pool\\.Ping\\(\\s*ctx\\s*\\)",
          },
          {
            label: "Pool ditutup bila ping gagal",
            pattern: "pool\\.Close\\(\\)[\\s\\S]*return\\s+nil\\s*,\\s*err",
          },
        ],
        hint: "pgxpool.New belum tentu benar-benar terhubung. Ping yang membuktikannya.",
        local:
          "Jalankan aplikasi dengan DATABASE_URL salah dan pastikan program berhenti dengan pesan error yang jelas, bukan jalan lalu gagal belakangan.",
        explain:
          "Gagal cepat saat startup jauh lebih mudah didiagnosis daripada error misterius di request pertama.",
      },
      points: [
        "Konfigurasi dari environment, bukan kode",
        "Satu pool dipakai bersama",
        "Ping membuktikan koneksi hidup",
      ],
    },
    {
      title: "Katalog produk: pagination dan pencarian",
      intro: [
        "Endpoint daftar produk adalah wajah publik API ini. Dukung pencarian nama dengan parameter q, dan pagination page serta limit dengan batas maksimum supaya client tidak meminta sejuta baris sekaligus.",
        "Balas dengan format konsisten: data berisi daftar produk, meta berisi page, limit, dan total. Query memakai parameter $1, $2, dan seterusnya, tidak pernah menggabungkan input user ke string SQL.",
      ],
      example: {
        lang: "go",
        code: 'func (h *Handler) List(c *gin.Context) {\n\tpage, _ := strconv.Atoi(c.DefaultQuery("page", "1"))\n\tlimit, _ := strconv.Atoi(c.DefaultQuery("limit", "20"))\n\tif page < 1 {\n\t\tpage = 1\n\t}\n\tif limit < 1 || limit > 100 {\n\t\tlimit = 20\n\t}\n\tq := c.Query("q")\n\tproduk, total, err := h.repo.List(c.Request.Context(), q, limit, (page-1)*limit)\n\tif err != nil {\n\t\tc.JSON(http.StatusInternalServerError, gin.H{"error": "gagal membaca produk"})\n\t\treturn\n\t}\n\tc.JSON(http.StatusOK, gin.H{\n\t\t"data": produk,\n\t\t"meta": gin.H{"page": page, "limit": limit, "total": total},\n\t})\n}',
        note: "Offset dihitung dari page dan limit. Limit dibatasi 100 agar satu request tidak membebani database.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt:
          "Tulis query repository List untuk katalog: SELECT id, nama, harga, stok FROM produk WHERE nama ILIKE '%' || $1 || '%' ORDER BY id LIMIT $2 OFFSET $3. Lalu query hitung total: SELECT COUNT(*) FROM produk WHERE nama ILIKE '%' || $1 || '%'. Tulis dua query itu sebagai konstanta string Go bernama queryList dan queryTotal.",
        starter:
          "package produk\n\n// const queryList dan queryTotal di sini\n",
        solution:
          "package produk\n\nconst queryList = `\nSELECT id, nama, harga, stok\nFROM produk\nWHERE nama ILIKE '%' || $1 || '%'\nORDER BY id\nLIMIT $2 OFFSET $3`\n\nconst queryTotal = `\nSELECT COUNT(*)\nFROM produk\nWHERE nama ILIKE '%' || $1 || '%'`\n",
        checks: [
          {
            label: "Pencarian ILIKE berparameter",
            pattern: "nama\\s+ILIKE\\s+'%'\\s*\\|\\|\\s*\\$1\\s*\\|\\|\\s*'%'",
          },
          {
            label: "Pagination LIMIT dan OFFSET berparameter",
            pattern: "LIMIT\\s+\\$2\\s+OFFSET\\s+\\$3",
          },
          {
            label: "Query total COUNT",
            pattern: "SELECT\\s+COUNT\\(\\*\\)\\s+FROM\\s+produk",
          },
        ],
        hint: "ILIKE adalah LIKE yang tidak peka huruf besar kecil di PostgreSQL. Parameter tetap aman dari SQL injection.",
        local:
          "Isi 30 produk contoh, lalu uji GET /api/v1/produk?q=kopi&page=2&limit=10 dengan curl dan periksa meta totalnya.",
        explain:
          "Pagination plus pencarian adalah fitur katalog yang selalu ditanyakan. Di sini kamu membuktikannya bekerja.",
      },
      points: [
        "Limit dibatasi maksimum 100",
        "Response data plus meta",
        "Semua input lewat parameter query",
      ],
    },
    {
      title: "Auth JWT dan role admin",
      intro: [
        "Katalog boleh dibaca siapa pun, tetapi membuat, mengubah, dan menghapus produk hanya untuk admin. Polanya: grup route publik tanpa middleware, grup route admin dengan middleware auth lalu middleware role.",
        "Urutan middleware penting. Auth dulu untuk mengetahui siapa penggunanya, baru role untuk memutuskan boleh atau tidak. Tanpa token balas 401, token valid tapi bukan admin balas 403.",
      ],
      example: {
        lang: "go",
        code: 'func RequireRole(role string) gin.HandlerFunc {\n\treturn func(c *gin.Context) {\n\t\tif c.GetString("role") != role {\n\t\t\tc.AbortWithStatusJSON(http.StatusForbidden,\n\t\t\t\tgin.H{"error": "akses khusus " + role})\n\t\t\treturn\n\t\t}\n\t\tc.Next()\n\t}\n}',
        note: "Middleware role membaca role yang sudah ditaruh middleware auth di context. Ia tidak memverifikasi token sendiri.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt:
          'Tulis fungsi RegisterRoutes(r *gin.Engine, h *Handler, auth gin.HandlerFunc): grup /api/v1 dengan GET /produk dan GET /produk/:id publik. Lalu grup admin := r.Group("/api/v1", auth, RequireRole("admin")) berisi POST /produk, PATCH /produk/:id, DELETE /produk/:id.',
        starter:
          'package produk\n\nimport "github.com/gin-gonic/gin"\n\n// tulis RegisterRoutes di sini\n',
        solution:
          'package produk\n\nimport "github.com/gin-gonic/gin"\n\nfunc RegisterRoutes(r *gin.Engine, h *Handler, auth gin.HandlerFunc) {\n\tpublik := r.Group("/api/v1")\n\tpublik.GET("/produk", h.List)\n\tpublik.GET("/produk/:id", h.Detail)\n\n\tadmin := r.Group("/api/v1", auth, RequireRole("admin"))\n\tadmin.POST("/produk", h.Create)\n\tadmin.PATCH("/produk/:id", h.Update)\n\tadmin.DELETE("/produk/:id", h.Delete)\n}\n',
        checks: [
          {
            label: "Route publik GET katalog",
            pattern:
              'publik\\.GET\\(\\s*\\"/produk\\"\\s*,\\s*h\\.List\\s*\\)[\\s\\S]*publik\\.GET\\(\\s*\\"/produk/:id\\"',
          },
          {
            label: "Grup admin dengan auth dan role",
            pattern:
              'r\\.Group\\(\\s*\\"/api/v1\\"\\s*,\\s*auth\\s*,\\s*RequireRole\\(\\s*\\"admin\\"\\s*\\)\\s*\\)',
          },
          {
            label: "Tulis produk khusus admin",
            pattern:
              'admin\\.POST\\(\\s*\\"/produk\\"[\\s\\S]*admin\\.PATCH\\(\\s*\\"/produk/:id\\"[\\s\\S]*admin\\.DELETE\\(\\s*\\"/produk/:id\\"',
          },
        ],
        hint: "Dua grup dengan prefix sama itu sah di Gin. Yang membedakan adalah middleware-nya.",
        local:
          "Uji tiga skenario dengan curl: tanpa token POST produk harus 401, token pengguna biasa 403, token admin 201.",
        explain:
          "Memisahkan route publik dan admin secara eksplisit membuat aturan akses terbaca langsung dari kode routing.",
      },
      points: [
        "Auth dulu, baru role",
        "401 belum login, 403 bukan admin",
        "Route publik dan admin terpisah jelas",
      ],
    },
    {
      title: "Pesanan dengan transaksi dan penguncian stok",
      intro: [
        "Membuat pesanan menyentuh tiga hal sekaligus: cek dan kurangi stok, buat baris pesanan, buat item pesanan. Semuanya harus berhasil bersama atau batal bersama. Itulah transaksi.",
        "Di dalam transaksi, baca produk dengan SELECT ... FOR UPDATE supaya barisnya terkunci sampai transaksi selesai. Tanpa kunci, dua pembeli bisa sama-sama melihat stok 1 dan sama-sama berhasil memesan.",
      ],
      example: {
        lang: "sql",
        code: "BEGIN;\n\nSELECT id, harga, stok FROM produk\nWHERE id = $1\nFOR UPDATE;\n\n-- di kode: bila stok < jumlah, ROLLBACK dan balas 422\n\nUPDATE produk SET stok = stok - $2 WHERE id = $1;\n\nINSERT INTO pesanan (pengguna_id, total, status)\nVALUES ($3, $4, 'baru')\nRETURNING id;\n\nINSERT INTO item_pesanan (pesanan_id, produk_id, harga, jumlah)\nVALUES ($5, $1, $6, $2);\n\nCOMMIT;",
        note: "FOR UPDATE mengunci baris produk. Transaksi kedua yang menyentuh produk sama harus menunggu yang pertama selesai.",
      },
      exercise: {
        kind: "check",
        lang: "sql",
        prompt:
          "Tulis urutan SQL transaksi pesanan: BEGIN; SELECT id, harga, stok FROM produk WHERE id = $1 FOR UPDATE; UPDATE produk SET stok = stok - $2 WHERE id = $1; INSERT INTO pesanan (pengguna_id, total, status) VALUES ($3, $4, 'baru') RETURNING id; COMMIT;",
        starter: "-- transaksi pesanan di sini\n",
        solution:
          "BEGIN;\n\nSELECT id, harga, stok FROM produk\nWHERE id = $1\nFOR UPDATE;\n\nUPDATE produk SET stok = stok - $2 WHERE id = $1;\n\nINSERT INTO pesanan (pengguna_id, total, status)\nVALUES ($3, $4, 'baru')\nRETURNING id;\n\nCOMMIT;",
        checks: [
          {
            label: "Transaksi dibuka dan ditutup",
            pattern: "BEGIN;[\\s\\S]*COMMIT;",
          },
          {
            label: "Baris produk dikunci FOR UPDATE",
            pattern:
              "FROM\\s+produk\\s+WHERE\\s+id\\s*=\\s*\\$1\\s+FOR\\s+UPDATE",
          },
          {
            label: "Stok dikurangi di transaksi yang sama",
            pattern:
              "UPDATE\\s+produk\\s+SET\\s+stok\\s*=\\s*stok\\s*-\\s*\\$2",
          },
          {
            label: "Pesanan dibuat dengan RETURNING id",
            pattern: "INSERT\\s+INTO\\s+pesanan[\\s\\S]*RETURNING\\s+id",
          },
        ],
        hint: "Di kode Go, pola ini dibungkus tx, err := pool.Begin(ctx) dan defer tx.Rollback(ctx). Rollback setelah Commit tidak berpengaruh.",
        local:
          "Simulasikan dua pesanan bersamaan untuk produk stok 1 memakai dua sesi psql, dan buktikan hanya satu yang berhasil.",
        explain:
          "Transaksi plus FOR UPDATE adalah jawaban standar untuk soal stok dan pembayaran di wawancara backend.",
      },
      points: [
        "Semua langkah pesanan satu transaksi",
        "FOR UPDATE mencegah stok minus",
        "RETURNING id mengambil id baru",
      ],
    },
    {
      title: "Testing proyek: handler dan aturan akses",
      intro: [
        "Proyek portofolio tanpa test terlihat belum selesai. Uji yang paling bernilai: aturan akses. POST produk tanpa token harus 401, dan endpoint health harus 200. Keduanya bisa diuji dengan httptest tanpa database sungguhan bila handler dipisah rapi.",
        "Tulis test yang membaca seperti spesifikasi. Nama test menyebut skenario dan harapan, sehingga daftar test saja sudah mendokumentasikan perilaku API.",
      ],
      example: {
        lang: "go",
        code: 'func TestHealth(t *testing.T) {\n\tgin.SetMode(gin.TestMode)\n\tr := gin.New()\n\tr.GET("/health", func(c *gin.Context) {\n\t\tc.JSON(http.StatusOK, gin.H{"status": "ok"})\n\t})\n\trec := httptest.NewRecorder()\n\treq := httptest.NewRequest(http.MethodGet, "/health", nil)\n\tr.ServeHTTP(rec, req)\n\tif rec.Code != http.StatusOK {\n\t\tt.Errorf("status = %d, mau %d", rec.Code, http.StatusOK)\n\t}\n}',
        note: "httptest menjalankan router tanpa membuka port. Cepat, deterministik, cocok untuk CI.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt:
          "Tulis TestBuatProdukTanpaToken: gin.TestMode, router dengan middleware auth palsu yang selalu AbortWithStatusJSON 401, route POST /api/v1/produk dengan handler kosong yang membalas 201. Kirim request POST tanpa token lewat httptest, periksa rec.Code sama dengan http.StatusUnauthorized.",
        starter:
          'package produk\n\nimport (\n\t"net/http"\n\t"net/http/httptest"\n\t"testing"\n\n\t"github.com/gin-gonic/gin"\n)\n\n// tulis TestBuatProdukTanpaToken di sini\n',
        solution:
          'package produk\n\nimport (\n\t"net/http"\n\t"net/http/httptest"\n\t"testing"\n\n\t"github.com/gin-gonic/gin"\n)\n\nfunc TestBuatProdukTanpaToken(t *testing.T) {\n\tgin.SetMode(gin.TestMode)\n\tr := gin.New()\n\tauth := func(c *gin.Context) {\n\t\tc.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "token wajib"})\n\t}\n\tr.POST("/api/v1/produk", auth, func(c *gin.Context) {\n\t\tc.JSON(http.StatusCreated, gin.H{"ok": true})\n\t})\n\trec := httptest.NewRecorder()\n\treq := httptest.NewRequest(http.MethodPost, "/api/v1/produk", nil)\n\tr.ServeHTTP(rec, req)\n\tif rec.Code != http.StatusUnauthorized {\n\t\tt.Errorf("status = %d, mau %d", rec.Code, http.StatusUnauthorized)\n\t}\n}\n',
        checks: [
          {
            label: "Fungsi test aturan akses",
            pattern:
              "func\\s+TestBuatProdukTanpaToken\\(\\s*t\\s+\\*testing\\.T\\s*\\)",
          },
          {
            label: "Middleware menolak 401",
            pattern: "AbortWithStatusJSON\\(\\s*http\\.StatusUnauthorized",
          },
          {
            label: "Request POST lewat httptest",
            pattern:
              'httptest\\.NewRequest\\(\\s*http\\.MethodPost\\s*,\\s*\\"/api/v1/produk\\"',
          },
          {
            label: "Status diperiksa 401",
            pattern: "rec\\.Code\\s*!=\\s*http\\.StatusUnauthorized",
          },
        ],
        hint: "Handler di belakang middleware sengaja membalas 201. Bila middleware bocor, test langsung merah.",
        local:
          "Jalankan go test ./... lalu go test -cover ./... dan catat coverage-nya untuk ditulis di README.",
        explain:
          "Test aturan akses membuktikan keamanan API-mu, bukan sekadar mengklaimnya di README.",
      },
      points: [
        "Uji aturan akses, bukan hanya happy path",
        "httptest tanpa port dan database",
        "Nama test seperti spesifikasi",
      ],
    },
    {
      title: "README portofolio dan checklist rilis",
      intro: [
        "README adalah halaman pertama yang dibaca recruiter. Isinya: proyek ini apa, fitur, cara menjalankan dari nol, daftar endpoint, cara test, dan struktur folder. Orang asing harus bisa menjalankan proyekmu hanya dari README.",
        "Sebelum membagikan repo, jalankan checklist: tidak ada secret ter-commit, .env.example lengkap, migrasi bisa dari database kosong, test hijau, dan contoh curl untuk alur utama.",
      ],
      example: {
        lang: "markdown",
        code: "# toko-api\n\nAPI katalog dan pesanan dengan Go, Gin, dan PostgreSQL.\n\n## Fitur\n- Katalog produk publik dengan pencarian dan pagination\n- Auth JWT, pengelolaan produk khusus admin\n- Pesanan transaksional dengan penguncian stok\n\n## Menjalankan\n1. Salin .env.example menjadi .env dan isi nilainya\n2. Jalankan migrasi di folder migrations\n3. go run ./cmd/api\n\n## Testing\n    go test ./...",
        note: "Contoh perintah yang bisa disalin tempel lebih berharga daripada paragraf panjang tentang teknologi.",
      },
      exercise: {
        kind: "check",
        lang: "markdown",
        prompt:
          "Tulis README.md toko-api berisi judul # toko-api, bagian ## Fitur menyebut JWT dan pagination, bagian ## Menjalankan menyebut .env.example dan go run ./cmd/api, bagian ## Endpoint menyebut GET /api/v1/produk dan POST /api/v1/pesanan, bagian ## Testing menyebut go test ./...",
        starter: "# toko-api\n\n<!-- lengkapi bagian-bagiannya -->\n",
        solution:
          "# toko-api\n\nAPI katalog dan pesanan dengan Go, Gin, dan PostgreSQL.\n\n## Fitur\n- Katalog produk publik dengan pencarian dan pagination\n- Auth JWT, pengelolaan produk khusus admin\n- Pesanan transaksional dengan penguncian stok\n\n## Menjalankan\n1. Salin .env.example menjadi .env dan isi nilainya\n2. Jalankan migrasi di folder migrations\n3. go run ./cmd/api\n\n## Endpoint\n- GET /api/v1/produk\n- POST /api/v1/pesanan\n\n## Testing\n    go test ./...\n",
        checks: [
          {
            label: "Bagian fitur menyebut JWT dan pagination",
            pattern: "##\\s+Fitur[\\s\\S]*pagination[\\s\\S]*JWT",
          },
          {
            label: "Cara menjalankan dari nol",
            pattern:
              "##\\s+Menjalankan[\\s\\S]*\\.env\\.example[\\s\\S]*go\\s+run\\s+\\./cmd/api",
          },
          {
            label: "Daftar endpoint utama",
            pattern:
              "##\\s+Endpoint[\\s\\S]*GET\\s+/api/v1/produk[\\s\\S]*POST\\s+/api/v1/pesanan",
          },
          {
            label: "Cara menjalankan test",
            pattern: "##\\s+Testing[\\s\\S]*go\\s+test\\s+\\./\\.\\.\\.",
          },
        ],
        hint: "Bayangkan recruiter membuka repo jam 9 pagi tanpa konteks. README harus menjawab apa, bagaimana menjalankan, dan bagaimana membuktikan kualitasnya.",
        local:
          "Minta teman atau clone repo ke folder baru dan ikuti README persis. Setiap langkah yang membingungkan adalah bug dokumentasi yang harus diperbaiki.",
        explain:
          "README yang bisa diikuti orang asing adalah bukti proyek ini benar-benar selesai, bukan hanya berjalan di komputermu.",
      },
      points: [
        "README: fitur, menjalankan, endpoint, testing",
        "Tidak ada secret ter-commit",
        "Bisa dijalankan dari clone bersih",
      ],
    },
  ],
  final: {
    title: "Ujian praktik: rakit routing toko-api lengkap",
    intro:
      "Gabungkan seluruh proyek: katalog publik, admin, dan pesanan pengguna login dalam satu pendaftaran route.",
    kind: "check",
    lang: "go",
    prompt:
      'Tulis RegisterRoutes(r *gin.Engine, produk *ProdukHandler, pesanan *PesananHandler, auth gin.HandlerFunc). Route publik: GET /health, GET /api/v1/produk, GET /api/v1/produk/:id. Grup admin dengan auth dan RequireRole("admin"): POST, PATCH, DELETE /api/v1/produk. Grup pengguna dengan auth saja: POST /api/v1/pesanan dan GET /api/v1/pesanan.',
    starter:
      'package api\n\nimport "github.com/gin-gonic/gin"\n\n// tulis RegisterRoutes lengkap di sini\n',
    solution:
      'package api\n\nimport "github.com/gin-gonic/gin"\n\nfunc RegisterRoutes(r *gin.Engine, produk *ProdukHandler, pesanan *PesananHandler, auth gin.HandlerFunc) {\n\tr.GET("/health", Health)\n\tpublik := r.Group("/api/v1")\n\tpublik.GET("/produk", produk.List)\n\tpublik.GET("/produk/:id", produk.Detail)\n\n\tadmin := r.Group("/api/v1", auth, RequireRole("admin"))\n\tadmin.POST("/produk", produk.Create)\n\tadmin.PATCH("/produk/:id", produk.Update)\n\tadmin.DELETE("/produk/:id", produk.Delete)\n\n\tpengguna := r.Group("/api/v1", auth)\n\tpengguna.POST("/pesanan", pesanan.Create)\n\tpengguna.GET("/pesanan", pesanan.List)\n}\n',
    checks: [
      {
        label: "Route publik health dan katalog",
        pattern:
          'r\\.GET\\(\\s*\\"/health\\"[\\s\\S]*publik\\.GET\\(\\s*\\"/produk\\"[\\s\\S]*publik\\.GET\\(\\s*\\"/produk/:id\\"',
      },
      {
        label: "Admin khusus tulis produk",
        pattern:
          'RequireRole\\(\\s*\\"admin\\"\\s*\\)[\\s\\S]*admin\\.POST\\(\\s*\\"/produk\\"[\\s\\S]*admin\\.DELETE\\(\\s*\\"/produk/:id\\"',
      },
      {
        label: "Pesanan untuk pengguna login",
        pattern:
          'r\\.Group\\(\\s*\\"/api/v1\\"\\s*,\\s*auth\\s*\\)[\\s\\S]*pengguna\\.POST\\(\\s*\\"/pesanan\\"[\\s\\S]*pengguna\\.GET\\(\\s*\\"/pesanan\\"',
      },
    ],
    hint: "Tiga tingkat akses, tiga grup: publik, pengguna login, admin. Prefix sama, middleware beda.",
    local:
      "Pasang routing ini di proyekmu, jalankan go test ./..., lalu uji alur penuh dengan curl: daftar, login, buat pesanan, admin tambah produk. Push ke GitHub dan taruh link repo di CV.",
    explain:
      "Satu berkas routing ini merangkum seluruh proyek: siapa boleh apa, terbaca dalam sekali lihat. Ini proyek portofolio Go pertamamu yang utuh.",
  },
}

export const NESTJS_PROYEK_AKHIR: BeCourse = {
  slug: "nestjs-proyek-akhir",
  title: "Proyek Akhir NestJS",
  group: "ts",
  level: "Ahli",
  desc: "Bangun API katalog dan pesanan lengkap dengan NestJS dan Prisma: skema relasi, konfigurasi, auth JWT dan role guard, pagination, transaksi stok, testing e2e, dan README portofolio.",
  refs: [
    [
      "Prisma, How to use Prisma ORM with NestJS",
      "https://www.prisma.io/docs/guides/frameworks/nestjs",
    ],
    ["Dokumentasi NestJS, Guards", "https://docs.nestjs.com/guards"],
    [
      "Dokumentasi NestJS, Testing",
      "https://docs.nestjs.com/fundamentals/testing",
    ],
  ],
  lessons: [
    {
      title: "Rencana proyek dan struktur module",
      intro: [
        "Proyek akhir NestJS ini API yang sama dengan jalur Go, toko-api versi TypeScript: katalog publik, pesanan pengguna login, pengelolaan produk khusus admin. Satu module per fitur, mengikuti cara NestJS mengorganisasi aplikasi besar.",
        "Struktur yang konsisten membuat proyek mudah dibaca: tiap fitur punya module, controller, service, dan dto. Kode bersama seperti guard dan decorator masuk folder common, akses database lewat module prisma.",
      ],
      example: {
        lang: "text",
        code: "toko-api/\n  src/main.ts            bootstrap, pipe global\n  src/app.module.ts      merakit semua module\n  src/auth/              login, JWT, guard, decorator role\n  src/produk/            katalog dan pengelolaan produk\n  src/pesanan/           pembuatan dan daftar pesanan\n  src/prisma/            PrismaService dan module-nya\n  src/common/            guard, decorator, filter bersama\n  prisma/schema.prisma   model database\n  .env.example\n  README.md",
        note: "Satu fitur satu folder. Bila folder produk dihapus, fitur lain tetap utuh. Itu tanda batas module sehat.",
      },
      exercise: {
        kind: "check",
        lang: "text",
        prompt:
          "Tulis struktur repo toko-api NestJS sebagai daftar path, satu per baris. Wajib ada: src/main.ts, src/auth, src/produk, src/pesanan, src/prisma, prisma/schema.prisma, .env.example, README.md.",
        starter: "# satu path per baris\ntoko-api/\n  ...",
        solution:
          "toko-api/\n  src/main.ts\n  src/app.module.ts\n  src/auth/\n  src/produk/\n  src/pesanan/\n  src/prisma/\n  src/common/\n  prisma/schema.prisma\n  .env.example\n  README.md",
        checks: [
          {
            label: "Bootstrap dan module utama",
            pattern: "src/main\\.ts[\\s\\S]*src/app\\.module\\.ts",
          },
          {
            label: "Module fitur auth, produk, pesanan",
            pattern: "src/auth/[\\s\\S]*src/produk/[\\s\\S]*src/pesanan/",
          },
          {
            label: "Prisma, contoh env, README",
            pattern:
              "prisma/schema\\.prisma[\\s\\S]*\\.env\\.example[\\s\\S]*README\\.md",
          },
        ],
        hint: "Gunakan nest generate module, controller, dan service supaya struktur tiap fitur seragam sejak awal.",
        local:
          "Buat proyek dengan nest new toko-api, generate module auth, produk, pesanan, lalu commit struktur awalnya.",
        explain:
          "Struktur module yang rapi adalah hal pertama yang dinilai dari proyek NestJS portofolio.",
      },
      points: [
        "Satu module per fitur",
        "common untuk kode bersama",
        "Prisma punya module sendiri",
      ],
    },
    {
      title: "Skema Prisma katalog dan pesanan",
      intro: [
        "Model database ditulis sekali di schema.prisma, lalu Prisma menghasilkan client bertipe dan migrasi SQL. Relasi dinyatakan eksplisit: pesanan milik pengguna, item pesanan menghubungkan pesanan dan produk.",
        "Harga di item pesanan adalah snapshot saat pembelian. Tambahkan index pada kolom yang sering disaring, misalnya pesanan per pengguna dan produk per nama, supaya query katalog dan riwayat tetap cepat saat data tumbuh.",
      ],
      example: {
        lang: "prisma",
        code: "enum Role {\n  PENGGUNA\n  ADMIN\n}\n\nmodel Pengguna {\n  id           Int       @id @default(autoincrement())\n  nama         String\n  email        String    @unique\n  passwordHash String\n  role         Role      @default(PENGGUNA)\n  pesanan      Pesanan[]\n}\n\nmodel Produk {\n  id    Int    @id @default(autoincrement())\n  nama  String\n  harga Int\n  stok  Int    @default(0)\n}",
        note: "Enum Role membuat nilai role terbatas dan bertipe. Tidak ada lagi string bebas yang salah ketik.",
      },
      exercise: {
        kind: "check",
        lang: "prisma",
        prompt:
          'Tulis model Pesanan dan ItemPesanan di schema.prisma. Pesanan: id Int @id @default(autoincrement()), penggunaId Int, pengguna Pengguna @relation(fields: [penggunaId], references: [id]), total Int, status String @default("baru"), items ItemPesanan[], dan @@index([penggunaId]). ItemPesanan: id, pesananId dengan relasi ke Pesanan, produkId dengan relasi ke Produk, harga Int, jumlah Int.',
        starter:
          "// prisma/schema.prisma\n// model Pesanan dan ItemPesanan di sini\n",
        solution:
          'model Pesanan {\n  id         Int           @id @default(autoincrement())\n  penggunaId Int\n  pengguna   Pengguna      @relation(fields: [penggunaId], references: [id])\n  total      Int\n  status     String        @default("baru")\n  items      ItemPesanan[]\n\n  @@index([penggunaId])\n}\n\nmodel ItemPesanan {\n  id        Int     @id @default(autoincrement())\n  pesananId Int\n  pesanan   Pesanan @relation(fields: [pesananId], references: [id])\n  produkId  Int\n  produk    Produk  @relation(fields: [produkId], references: [id])\n  harga     Int\n  jumlah    Int\n}',
        checks: [
          {
            label: "Relasi pesanan ke pengguna",
            pattern:
              "pengguna\\s+Pengguna\\s+@relation\\(\\s*fields:\\s*\\[penggunaId\\]\\s*,\\s*references:\\s*\\[id\\]\\s*\\)",
          },
          {
            label: "Index pesanan per pengguna",
            pattern: "@@index\\(\\s*\\[penggunaId\\]\\s*\\)",
          },
          {
            label: "Item menghubungkan pesanan dan produk",
            pattern:
              "pesanan\\s+Pesanan\\s+@relation[\\s\\S]*produk\\s+Produk\\s+@relation",
          },
          {
            label: "Snapshot harga dan jumlah",
            pattern: "harga\\s+Int[\\s\\S]*jumlah\\s+Int",
          },
        ],
        hint: "Sisi relasi di model Pengguna dan Produk juga harus ada: pesanan Pesanan[] dan items ItemPesanan[]. Prisma akan mengingatkan bila kurang.",
        local:
          "Jalankan npx prisma migrate dev --name init lalu npx prisma studio untuk melihat tabel dan relasinya.",
        explain:
          "Skema ini adalah kontrak data proyekmu. Migrasi yang ter-commit membuat database bisa dibangun ulang di mana pun.",
      },
      points: [
        "Relasi eksplisit di schema",
        "Snapshot harga item pesanan",
        "Index untuk query yang sering",
      ],
    },
    {
      title: "Konfigurasi dan validasi global",
      intro: [
        "Aplikasi yang siap portofolio memvalidasi semua input di pintu masuk. ValidationPipe global dengan whitelist membuang field asing dari body, dan transform mengubah query string menjadi tipe yang benar di DTO.",
        "Konfigurasi dibaca lewat ConfigModule dari environment. Secret JWT dan DATABASE_URL tidak pernah ditulis di kode, dan .env.example mendokumentasikan variabel yang wajib ada.",
      ],
      example: {
        lang: "ts",
        code: "async function bootstrap() {\n  const app = await NestFactory.create(AppModule);\n  app.useGlobalPipes(\n    new ValidationPipe({\n      whitelist: true,\n      forbidNonWhitelisted: true,\n      transform: true,\n    }),\n  );\n  app.setGlobalPrefix('api/v1');\n  await app.listen(process.env.PORT ?? 3000);\n}\nbootstrap();",
        note: "forbidNonWhitelisted menolak request berisi field tak dikenal. Itu mencegah client menyelipkan role: ADMIN saat register.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt:
          "Tulis bootstrap di main.ts: buat app dari AppModule, pasang ValidationPipe global dengan whitelist: true dan transform: true, set prefix global 'api/v1', lalu listen di process.env.PORT ?? 3000.",
        starter:
          "import { NestFactory } from '@nestjs/core';\nimport { ValidationPipe } from '@nestjs/common';\nimport { AppModule } from './app.module';\n\n// tulis bootstrap di sini\n",
        solution:
          "import { NestFactory } from '@nestjs/core';\nimport { ValidationPipe } from '@nestjs/common';\nimport { AppModule } from './app.module';\n\nasync function bootstrap() {\n  const app = await NestFactory.create(AppModule);\n  app.useGlobalPipes(\n    new ValidationPipe({ whitelist: true, transform: true }),\n  );\n  app.setGlobalPrefix('api/v1');\n  await app.listen(process.env.PORT ?? 3000);\n}\nbootstrap();",
        checks: [
          {
            label: "ValidationPipe global whitelist dan transform",
            pattern:
              "useGlobalPipes\\([\\s\\S]*new\\s+ValidationPipe\\(\\s*\\{\\s*whitelist:\\s*true\\s*,\\s*transform:\\s*true\\s*\\}\\s*\\)",
          },
          {
            label: "Prefix global api/v1",
            pattern: "setGlobalPrefix\\(\\s*'api/v1'\\s*\\)",
          },
          {
            label: "Port dari environment",
            pattern:
              "app\\.listen\\(\\s*process\\.env\\.PORT\\s*\\?\\?\\s*3000\\s*\\)",
          },
        ],
        hint: "whitelist membuang field di luar DTO. Tanpa itu, body register bisa berisi role dan lolos ke database.",
        local:
          "Kirim POST register berisi field role ADMIN dan buktikan field itu tidak tersimpan.",
        explain:
          "Validasi global adalah garis pertahanan pertama API NestJS yang serius.",
      },
      points: [
        "ValidationPipe whitelist dan transform",
        "Prefix api/v1 untuk semua route",
        "Port dan secret dari environment",
      ],
    },
    {
      title: "Katalog produk: pagination dan pencarian",
      intro: [
        "Service katalog menerima page, limit, dan kata pencarian q. Prisma menjalankan dua query dalam satu transaksi baca: findMany untuk halaman ini dan count untuk total, supaya meta pagination selalu konsisten.",
        "Pencarian nama memakai contains dengan mode insensitive, setara ILIKE di SQL. Urutkan dengan orderBy yang stabil, misalnya id, supaya isi halaman tidak berubah-ubah antar request.",
      ],
      example: {
        lang: "ts",
        code: "async list(page = 1, limit = 20, q = '') {\n  const where = { nama: { contains: q, mode: 'insensitive' as const } };\n  const [data, total] = await this.prisma.$transaction([\n    this.prisma.produk.findMany({\n      where,\n      orderBy: { id: 'asc' },\n      skip: (page - 1) * limit,\n      take: limit,\n    }),\n    this.prisma.produk.count({ where }),\n  ]);\n  return { data, meta: { page, limit, total } };\n}",
        note: "skip dan take adalah OFFSET dan LIMIT versi Prisma. count dengan where yang sama memberi total hasil pencarian, bukan total semua produk.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt:
          "Tulis method list(page: number, limit: number, q: string) di ProdukService: where nama contains q mode insensitive, lalu $transaction berisi findMany dengan orderBy id asc, skip (page - 1) * limit, take limit, dan count dengan where sama. Kembalikan { data, meta: { page, limit, total } }.",
        starter:
          "import { Injectable } from '@nestjs/common';\nimport { PrismaService } from '../prisma/prisma.service';\n\n@Injectable()\nexport class ProdukService {\n  constructor(private readonly prisma: PrismaService) {}\n\n  // tulis method list di sini\n}\n",
        solution:
          "import { Injectable } from '@nestjs/common';\nimport { PrismaService } from '../prisma/prisma.service';\n\n@Injectable()\nexport class ProdukService {\n  constructor(private readonly prisma: PrismaService) {}\n\n  async list(page: number, limit: number, q: string) {\n    const where = {\n      nama: { contains: q, mode: 'insensitive' as const },\n    };\n    const [data, total] = await this.prisma.$transaction([\n      this.prisma.produk.findMany({\n        where,\n        orderBy: { id: 'asc' },\n        skip: (page - 1) * limit,\n        take: limit,\n      }),\n      this.prisma.produk.count({ where }),\n    ]);\n    return { data, meta: { page, limit, total } };\n  }\n}\n",
        checks: [
          {
            label: "Pencarian contains insensitive",
            pattern: "contains:\\s*q\\s*,\\s*mode:\\s*'insensitive'",
          },
          {
            label: "Pagination skip dan take",
            pattern:
              "skip:\\s*\\(\\s*page\\s*-\\s*1\\s*\\)\\s*\\*\\s*limit\\s*,\\s*take:\\s*limit",
          },
          {
            label: "Total dari count dengan where sama",
            pattern: "produk\\.count\\(\\s*\\{\\s*where\\s*\\}\\s*\\)",
          },
          {
            label: "Response data plus meta",
            pattern: "meta:\\s*\\{\\s*page\\s*,\\s*limit\\s*,\\s*total\\s*\\}",
          },
        ],
        hint: "Batasi limit maksimum di DTO, misalnya @Max(100), supaya client tidak meminta semua baris sekaligus.",
        local:
          "Seed 30 produk, lalu uji GET /api/v1/produk?q=kopi&page=2&limit=10 dan cocokkan meta totalnya.",
        explain:
          "Pagination yang benar plus meta yang jujur adalah fitur katalog kelas produksi.",
      },
      points: [
        "findMany dan count satu transaksi baca",
        "contains insensitive untuk pencarian",
        "orderBy stabil antar halaman",
      ],
    },
    {
      title: "Auth JWT dan role guard",
      intro: [
        "Katalog dibaca publik, pengelolaan produk khusus admin. Di NestJS polanya deklaratif: decorator @Roles('ADMIN') menandai kebutuhan role, JwtAuthGuard memastikan login, RolesGuard membandingkan role pengguna dengan tanda itu.",
        "Tanpa token balasannya 401 dari JwtAuthGuard. Token valid tetapi role kurang balasannya 403 dari RolesGuard. Dua kegagalan berbeda, dua status berbeda.",
      ],
      example: {
        lang: "ts",
        code: "@Controller('produk')\nexport class ProdukController {\n  constructor(private readonly produk: ProdukService) {}\n\n  @Get()\n  list(@Query() query: ListProdukDto) {\n    return this.produk.list(query.page, query.limit, query.q ?? '');\n  }\n\n  @Post()\n  @Roles('ADMIN')\n  @UseGuards(JwtAuthGuard, RolesGuard)\n  create(@Body() dto: CreateProdukDto) {\n    return this.produk.create(dto);\n  }\n}",
        note: "Route GET tanpa guard berarti publik. Guard hanya dipasang di route yang memang butuh perlindungan.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt:
          "Tulis ProdukController dengan route 'produk': GET list publik memakai @Query() ListProdukDto. POST create dengan @Roles('ADMIN') dan @UseGuards(JwtAuthGuard, RolesGuard), menerima @Body() CreateProdukDto. DELETE ':id' juga khusus admin dengan guard yang sama dan @Param('id', ParseIntPipe) id: number.",
        starter:
          "import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Query, UseGuards } from '@nestjs/common';\n\n// tulis ProdukController di sini\n",
        solution:
          "import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Query, UseGuards } from '@nestjs/common';\n\n@Controller('produk')\nexport class ProdukController {\n  constructor(private readonly produk: ProdukService) {}\n\n  @Get()\n  list(@Query() query: ListProdukDto) {\n    return this.produk.list(query.page, query.limit, query.q ?? '');\n  }\n\n  @Post()\n  @Roles('ADMIN')\n  @UseGuards(JwtAuthGuard, RolesGuard)\n  create(@Body() dto: CreateProdukDto) {\n    return this.produk.create(dto);\n  }\n\n  @Delete(':id')\n  @Roles('ADMIN')\n  @UseGuards(JwtAuthGuard, RolesGuard)\n  remove(@Param('id', ParseIntPipe) id: number) {\n    return this.produk.remove(id);\n  }\n}\n",
        checks: [
          {
            label: "Katalog publik tanpa guard",
            pattern:
              "@Get\\(\\)\\s*list\\(\\s*@Query\\(\\)\\s*query:\\s*ListProdukDto\\s*\\)",
          },
          {
            label: "Buat produk khusus admin",
            pattern:
              "@Post\\(\\)\\s*@Roles\\(\\s*'ADMIN'\\s*\\)\\s*@UseGuards\\(\\s*JwtAuthGuard\\s*,\\s*RolesGuard\\s*\\)",
          },
          {
            label: "Hapus produk khusus admin",
            pattern:
              "@Delete\\(\\s*':id'\\s*\\)\\s*@Roles\\(\\s*'ADMIN'\\s*\\)",
          },
          {
            label: "Id divalidasi ParseIntPipe",
            pattern:
              "@Param\\(\\s*'id'\\s*,\\s*ParseIntPipe\\s*\\)\\s*id:\\s*number",
          },
        ],
        hint: "Urutan guard penting: JwtAuthGuard dulu mengisi request.user, RolesGuard membaca role dari sana.",
        local:
          "Uji tiga skenario: POST produk tanpa token 401, token pengguna 403, token admin 201.",
        explain:
          "Aturan akses terbaca langsung di controller. Itulah kekuatan pola guard dan decorator NestJS.",
      },
      points: [
        "401 belum login, 403 role kurang",
        "Decorator Roles menandai kebutuhan",
        "ParseIntPipe menolak id bukan angka",
      ],
    },
    {
      title: "Pesanan dengan transaksi Prisma",
      intro: [
        "Membuat pesanan harus atomik: cek stok, kurangi stok, buat pesanan beserta itemnya. Transaksi interaktif Prisma memberi callback dengan client tx, dan semua query di dalamnya berhasil bersama atau batal bersama.",
        "Di dalam transaksi, baca produk, tolak bila stok kurang dengan BadRequestException, lalu update stok dengan decrement. Pengurangan relatif seperti decrement lebih aman daripada menulis nilai hasil hitungan di aplikasi.",
      ],
      example: {
        lang: "ts",
        code: "return this.prisma.$transaction(async (tx) => {\n  const produk = await tx.produk.findUnique({\n    where: { id: dto.produkId },\n  });\n  if (!produk || produk.stok < dto.jumlah) {\n    throw new BadRequestException('stok tidak cukup');\n  }\n  await tx.produk.update({\n    where: { id: produk.id },\n    data: { stok: { decrement: dto.jumlah } },\n  });\n  return tx.pesanan.create({\n    data: {\n      penggunaId,\n      total: produk.harga * dto.jumlah,\n      items: {\n        create: [\n          { produkId: produk.id, harga: produk.harga, jumlah: dto.jumlah },\n        ],\n      },\n    },\n    include: { items: true },\n  });\n});",
        note: "Melempar exception di dalam callback transaksi membuat Prisma melakukan rollback otomatis.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt:
          "Tulis method create(penggunaId: number, dto: CreatePesananDto) di PesananService memakai $transaction interaktif: tx.produk.findUnique berdasarkan dto.produkId, lempar BadRequestException('stok tidak cukup') bila produk tidak ada atau stok kurang, tx.produk.update dengan stok decrement dto.jumlah, lalu tx.pesanan.create dengan total produk.harga * dto.jumlah dan items create berisi produkId, harga snapshot, jumlah.",
        starter:
          "import { BadRequestException, Injectable } from '@nestjs/common';\nimport { PrismaService } from '../prisma/prisma.service';\n\n@Injectable()\nexport class PesananService {\n  constructor(private readonly prisma: PrismaService) {}\n\n  // tulis method create di sini\n}\n",
        solution:
          "import { BadRequestException, Injectable } from '@nestjs/common';\nimport { PrismaService } from '../prisma/prisma.service';\n\n@Injectable()\nexport class PesananService {\n  constructor(private readonly prisma: PrismaService) {}\n\n  async create(penggunaId: number, dto: CreatePesananDto) {\n    return this.prisma.$transaction(async (tx) => {\n      const produk = await tx.produk.findUnique({\n        where: { id: dto.produkId },\n      });\n      if (!produk || produk.stok < dto.jumlah) {\n        throw new BadRequestException('stok tidak cukup');\n      }\n      await tx.produk.update({\n        where: { id: produk.id },\n        data: { stok: { decrement: dto.jumlah } },\n      });\n      return tx.pesanan.create({\n        data: {\n          penggunaId,\n          total: produk.harga * dto.jumlah,\n          items: {\n            create: [\n              {\n                produkId: produk.id,\n                harga: produk.harga,\n                jumlah: dto.jumlah,\n              },\n            ],\n          },\n        },\n        include: { items: true },\n      });\n    });\n  }\n}\n",
        checks: [
          {
            label: "Transaksi interaktif Prisma",
            pattern: "\\$transaction\\(\\s*async\\s*\\(\\s*tx\\s*\\)\\s*=>",
          },
          {
            label: "Stok diperiksa di dalam transaksi",
            pattern:
              "produk\\.stok\\s*<\\s*dto\\.jumlah[\\s\\S]*BadRequestException\\(\\s*'stok tidak cukup'\\s*\\)",
          },
          {
            label: "Stok dikurangi dengan decrement",
            pattern: "stok:\\s*\\{\\s*decrement:\\s*dto\\.jumlah\\s*\\}",
          },
          {
            label: "Pesanan dan item dibuat bersama",
            pattern:
              "tx\\.pesanan\\.create\\([\\s\\S]*items:\\s*\\{\\s*create:",
          },
        ],
        hint: "Semua query di dalam callback harus memakai tx, bukan this.prisma. Satu query di luar tx merusak keatomikan.",
        local:
          "Buat produk stok 1, kirim dua request pesanan bersamaan, dan periksa stok akhir tidak negatif.",
        explain:
          "Transaksi interaktif adalah pola standar Prisma untuk operasi bisnis multi-langkah.",
      },
      points: [
        "Semua query memakai tx",
        "Exception berarti rollback",
        "decrement lebih aman dari hitung manual",
      ],
    },
    {
      title: "Testing e2e dengan supertest",
      intro: [
        "Test e2e menjalankan aplikasi NestJS utuh dan menembaknya seperti client sungguhan memakai supertest. Yang paling bernilai diuji: katalog publik bisa dibaca, dan membuat produk tanpa token ditolak 401.",
        "Test e2e memakai database khusus test, bukan database pengembangan. Pisahkan DATABASE_URL test supaya data contoh tidak mengotori data kerjamu dan test bisa diulang kapan pun.",
      ],
      example: {
        lang: "ts",
        code: "describe('Produk (e2e)', () => {\n  let app: INestApplication;\n\n  beforeAll(async () => {\n    const moduleRef = await Test.createTestingModule({\n      imports: [AppModule],\n    }).compile();\n    app = moduleRef.createNestApplication();\n    app.setGlobalPrefix('api/v1');\n    await app.init();\n  });\n\n  afterAll(async () => {\n    await app.close();\n  });\n\n  it('GET /api/v1/produk membalas 200', () => {\n    return request(app.getHttpServer())\n      .get('/api/v1/produk')\n      .expect(200);\n  });\n});",
        note: "Prefix global harus dipasang juga di test, sama seperti di main.ts, atau semua route test akan 404.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt:
          "Tambahkan test e2e kedua di dalam describe yang sama: it('POST /api/v1/produk tanpa token membalas 401', ...) yang mengirim request(app.getHttpServer()).post('/api/v1/produk').send({ nama: 'Kopi', harga: 85000, stok: 10 }).expect(401).",
        starter:
          "describe('Produk (e2e)', () => {\n  let app: INestApplication;\n  // beforeAll dan afterAll sudah ada\n\n  // tulis test POST tanpa token di sini\n});\n",
        solution:
          "describe('Produk (e2e)', () => {\n  let app: INestApplication;\n  // beforeAll dan afterAll sudah ada\n\n  it('POST /api/v1/produk tanpa token membalas 401', () => {\n    return request(app.getHttpServer())\n      .post('/api/v1/produk')\n      .send({ nama: 'Kopi', harga: 85000, stok: 10 })\n      .expect(401);\n  });\n});\n",
        checks: [
          {
            label: "Nama test menyebut skenario dan status",
            pattern: "it\\(\\s*'POST /api/v1/produk tanpa token membalas 401'",
          },
          {
            label: "Request POST lewat supertest",
            pattern:
              "request\\(\\s*app\\.getHttpServer\\(\\)\\s*\\)\\s*\\.post\\(\\s*'\\/api\\/v1\\/produk'\\s*\\)",
          },
          {
            label: "Body produk dikirim",
            pattern:
              "\\.send\\(\\s*\\{\\s*nama:\\s*'Kopi'\\s*,\\s*harga:\\s*85000",
          },
          {
            label: "Harapan status 401",
            pattern: "\\.expect\\(\\s*401\\s*\\)",
          },
        ],
        hint: "Body yang valid sengaja dikirim. Penolakan harus karena tidak ada token, bukan karena body rusak.",
        local:
          "Jalankan npm run test:e2e dengan database test, lalu npm test untuk unit test. Keduanya harus hijau sebelum push.",
        explain:
          "Test e2e membuktikan guard benar-benar terpasang di aplikasi utuh, bukan hanya di unit terpisah.",
      },
      points: [
        "e2e menembak aplikasi utuh",
        "Database test terpisah",
        "Prefix global sama seperti produksi",
      ],
    },
    {
      title: "README portofolio dan checklist rilis",
      intro: [
        "README proyek NestJS harus membuat orang asing bisa menjalankan API ini: kebutuhan Node dan PostgreSQL, langkah install, migrasi Prisma, menjalankan server, daftar endpoint, dan cara test.",
        "Checklist sebelum membagikan repo: .env tidak ter-commit, .env.example lengkap, migrasi dari database kosong berhasil, unit dan e2e test hijau, dan tidak ada kredensial contoh yang masih aktif.",
      ],
      example: {
        lang: "markdown",
        code: "# toko-api\n\nAPI katalog dan pesanan dengan NestJS, Prisma, dan PostgreSQL.\n\n## Fitur\n- Katalog produk publik dengan pencarian dan pagination\n- Auth JWT dan role guard khusus admin\n- Pesanan transaksional dengan Prisma\n\n## Menjalankan\n1. npm install\n2. Salin .env.example menjadi .env\n3. npx prisma migrate dev\n4. npm run start:dev\n\n## Testing\n    npm test\n    npm run test:e2e",
        note: "Urutan langkah menjalankan harus persis urutan yang bekerja dari clone bersih. Uji sendiri sebelum membagikan.",
      },
      exercise: {
        kind: "check",
        lang: "markdown",
        prompt:
          "Tulis README.md toko-api NestJS berisi judul # toko-api, bagian ## Fitur menyebut JWT dan pagination, bagian ## Menjalankan menyebut npm install, .env.example, npx prisma migrate dev, dan npm run start:dev, bagian ## Endpoint menyebut GET /api/v1/produk dan POST /api/v1/pesanan, bagian ## Testing menyebut npm test dan npm run test:e2e.",
        starter: "# toko-api\n\n<!-- lengkapi bagian-bagiannya -->\n",
        solution:
          "# toko-api\n\nAPI katalog dan pesanan dengan NestJS, Prisma, dan PostgreSQL.\n\n## Fitur\n- Katalog produk publik dengan pencarian dan pagination\n- Auth JWT dan role guard khusus admin\n- Pesanan transaksional dengan Prisma\n\n## Menjalankan\n1. npm install\n2. Salin .env.example menjadi .env\n3. npx prisma migrate dev\n4. npm run start:dev\n\n## Endpoint\n- GET /api/v1/produk\n- POST /api/v1/pesanan\n\n## Testing\n    npm test\n    npm run test:e2e\n",
        checks: [
          {
            label: "Bagian fitur menyebut JWT dan pagination",
            pattern: "##\\s+Fitur[\\s\\S]*pagination[\\s\\S]*JWT",
          },
          {
            label: "Langkah menjalankan lengkap",
            pattern:
              "##\\s+Menjalankan[\\s\\S]*npm\\s+install[\\s\\S]*\\.env\\.example[\\s\\S]*prisma\\s+migrate\\s+dev[\\s\\S]*start:dev",
          },
          {
            label: "Daftar endpoint utama",
            pattern:
              "##\\s+Endpoint[\\s\\S]*GET\\s+/api/v1/produk[\\s\\S]*POST\\s+/api/v1/pesanan",
          },
          {
            label: "Unit dan e2e test",
            pattern: "##\\s+Testing[\\s\\S]*npm\\s+test[\\s\\S]*test:e2e",
          },
        ],
        hint: "Sebut versi Node yang dipakai di README. Perbedaan versi adalah penyebab gagal jalan yang paling sering.",
        local:
          "Clone repo ke folder baru, ikuti README tanpa membuka kode, dan perbaiki setiap langkah yang tersendat.",
        explain:
          "README yang teruji dari clone bersih mengubah proyek latihan menjadi portofolio yang meyakinkan.",
      },
      points: [
        "README teruji dari clone bersih",
        "Migrasi Prisma termasuk langkah jalan",
        "Unit dan e2e test terdokumentasi",
      ],
    },
  ],
  final: {
    title: "Ujian praktik: controller pesanan berpenjaga lengkap",
    intro:
      "Gabungkan auth, role, dan transaksi: endpoint pesanan hanya untuk pengguna login, dan identitas pembeli diambil dari token, bukan dari body.",
    kind: "check",
    lang: "ts",
    prompt:
      "Tulis PesananController dengan route 'pesanan' dan @UseGuards(JwtAuthGuard) di level class. POST create menerima @Req() req dan @Body() dto: CreatePesananDto, lalu memanggil this.pesanan.create(req.user.sub, dto). GET list memanggil this.pesanan.listByPengguna(req.user.sub).",
    starter:
      "import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';\n\n// tulis PesananController di sini\n",
    solution:
      "import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';\n\n@Controller('pesanan')\n@UseGuards(JwtAuthGuard)\nexport class PesananController {\n  constructor(private readonly pesanan: PesananService) {}\n\n  @Post()\n  create(@Req() req, @Body() dto: CreatePesananDto) {\n    return this.pesanan.create(req.user.sub, dto);\n  }\n\n  @Get()\n  list(@Req() req) {\n    return this.pesanan.listByPengguna(req.user.sub);\n  }\n}\n",
    checks: [
      {
        label: "Guard di level class",
        pattern:
          "@Controller\\(\\s*'pesanan'\\s*\\)\\s*@UseGuards\\(\\s*JwtAuthGuard\\s*\\)",
      },
      {
        label: "Pembeli dari token, bukan body",
        pattern:
          "this\\.pesanan\\.create\\(\\s*req\\.user\\.sub\\s*,\\s*dto\\s*\\)",
      },
      {
        label: "Daftar pesanan milik sendiri",
        pattern: "listByPengguna\\(\\s*req\\.user\\.sub\\s*\\)",
      },
    ],
    hint: "penggunaId tidak boleh datang dari body. Client bisa mengisi id orang lain. Ambil selalu dari token yang terverifikasi.",
    local:
      "Pasang controller ini, jalankan npm run test:e2e, uji alur penuh register, login, pesan produk, lalu push repo dan taruh linknya di CV.",
    explain:
      "Mengambil identitas dari token adalah detail keamanan yang membedakan API latihan dari API yang siap dipakai orang.",
  },
}

export const DATABASE_LANJUTAN_REDIS: BeCourse = {
  slug: "database-lanjutan-redis",
  title: "Database Lanjutan dan Redis",
  group: "lanjut",
  level: "Lanjutan",
  desc: "Naik kelas dari SQL dasar: index dari query nyata, membaca EXPLAIN, membasmi N+1, transaksi dan locking, normalisasi praktis, lalu caching Redis, invalidasi, rate limiting, dan antrean sederhana.",
  refs: [
    [
      "PostgreSQL, dokumentasi SELECT",
      "https://www.postgresql.org/docs/19/sql-select.html",
    ],
    [
      "Redis, cache-aside dengan ioredis",
      "https://redis.io/docs/latest/develop/use-cases/cache-aside/ioredis/",
    ],
    [
      "Redis, perintah INCR dan pola rate limiter",
      "https://redis.io/docs/staging/DOC-5746/commands/incr/",
    ],
  ],
  lessons: [
    {
      title: "Index dari query nyata",
      intro: [
        "Index adalah struktur data tambahan yang membuat pencarian baris jauh lebih cepat, dengan bayaran ruang disk dan penulisan yang sedikit lebih lambat. Index yang baik lahir dari query nyata yang lambat, bukan dari menebak semua kolom.",
        "Query riwayat pesanan per pengguna yang diurutkan terbaru adalah kandidat klasik: index gabungan pada pengguna_id dan dibuat_pada. Di tabel besar yang sedang dipakai, buat index dengan CONCURRENTLY supaya penulisan tidak terblokir selama index dibangun.",
      ],
      example: {
        lang: "sql",
        code: "-- query yang lambat:\nSELECT id, total, status, dibuat_pada\nFROM pesanan\nWHERE pengguna_id = 42\nORDER BY dibuat_pada DESC\nLIMIT 20;\n\n-- index yang menjawab query itu:\nCREATE INDEX CONCURRENTLY idx_pesanan_pengguna_dibuat\n  ON pesanan (pengguna_id, dibuat_pada DESC);",
        note: "Urutan kolom penting: kolom saringan persis dulu, kolom urutan sesudahnya. Index ini juga melayani query pengguna_id saja.",
      },
      exercise: {
        kind: "check",
        lang: "sql",
        prompt:
          "Tulis dua index. Pertama idx_pesanan_pengguna_dibuat pada pesanan (pengguna_id, dibuat_pada DESC) dengan CONCURRENTLY. Kedua index parsial idx_pesanan_baru pada pesanan (dibuat_pada) WHERE status = 'baru', untuk antrean pesanan baru yang selalu disaring status itu.",
        starter: "-- dua CREATE INDEX di sini\n",
        solution:
          "CREATE INDEX CONCURRENTLY idx_pesanan_pengguna_dibuat\n  ON pesanan (pengguna_id, dibuat_pada DESC);\n\nCREATE INDEX CONCURRENTLY idx_pesanan_baru\n  ON pesanan (dibuat_pada)\n  WHERE status = 'baru';",
        checks: [
          {
            label: "Index gabungan concurrent",
            pattern:
              "CREATE\\s+INDEX\\s+CONCURRENTLY\\s+idx_pesanan_pengguna_dibuat\\s+ON\\s+pesanan\\s*\\(\\s*pengguna_id\\s*,\\s*dibuat_pada\\s+DESC\\s*\\)",
          },
          {
            label: "Index parsial pesanan baru",
            pattern:
              "idx_pesanan_baru\\s+ON\\s+pesanan\\s*\\(\\s*dibuat_pada\\s*\\)\\s+WHERE\\s+status\\s*=\\s*'baru'",
          },
        ],
        hint: "Index parsial hanya memuat baris status baru, jadi kecil dan cepat walau tabel pesanan keseluruhan raksasa.",
        local:
          "Buat tabel pesanan berisi 100 ribu baris contoh dengan generate_series, ukur query sebelum dan sesudah index memakai EXPLAIN ANALYZE.",
        explain:
          "Index bukan hiasan skema. Setiap index harus bisa menunjuk query yang ia percepat.",
      },
      points: [
        "Index lahir dari query lambat",
        "CONCURRENTLY tidak memblokir penulisan",
        "Index parsial untuk subset yang sering disaring",
      ],
    },
    {
      title: "Membaca EXPLAIN dan EXPLAIN ANALYZE",
      intro: [
        "EXPLAIN menunjukkan rencana PostgreSQL menjalankan query tanpa menjalankannya. EXPLAIN ANALYZE benar-benar menjalankan query dan melaporkan waktu serta jumlah baris sebenarnya. Di sinilah kamu membuktikan index bekerja, bukan mengira-ngira.",
        "Yang dicari: Seq Scan pada tabel besar untuk hasil sedikit berarti index belum ada atau tidak terpakai. Index Scan berarti index dipakai. Selisih besar antara perkiraan rows dan actual rows berarti statistik tabel basi, jalankan ANALYZE.",
      ],
      example: {
        lang: "sql",
        code: "EXPLAIN (ANALYZE, BUFFERS)\nSELECT id, total, status\nFROM pesanan\nWHERE pengguna_id = 42\nORDER BY dibuat_pada DESC\nLIMIT 20;\n\n-- contoh hasil sehat:\n-- Limit  (actual time=0.041..0.052 rows=20 loops=1)\n--   ->  Index Scan using idx_pesanan_pengguna_dibuat on pesanan\n--         Index Cond: (pengguna_id = 42)",
        note: "BUFFERS menunjukkan berapa halaman data dibaca dari cache dan disk. Query sehat untuk 20 baris membaca sangat sedikit halaman.",
      },
      exercise: {
        kind: "check",
        lang: "sql",
        prompt:
          "Tulis perintah untuk memeriksa query riwayat pesanan pengguna 42: EXPLAIN (ANALYZE, BUFFERS) SELECT id, total, status FROM pesanan WHERE pengguna_id = 42 ORDER BY dibuat_pada DESC LIMIT 20; lalu perintah ANALYZE pesanan; untuk memperbarui statistik.",
        starter: "-- perintah pemeriksaan di sini\n",
        solution:
          "EXPLAIN (ANALYZE, BUFFERS)\nSELECT id, total, status\nFROM pesanan\nWHERE pengguna_id = 42\nORDER BY dibuat_pada DESC\nLIMIT 20;\n\nANALYZE pesanan;",
        checks: [
          {
            label: "EXPLAIN ANALYZE dengan BUFFERS",
            pattern: "EXPLAIN\\s*\\(\\s*ANALYZE\\s*,\\s*BUFFERS\\s*\\)",
          },
          {
            label: "Query riwayat per pengguna",
            pattern:
              "FROM\\s+pesanan\\s+WHERE\\s+pengguna_id\\s*=\\s*42\\s+ORDER\\s+BY\\s+dibuat_pada\\s+DESC\\s+LIMIT\\s+20",
          },
          {
            label: "Statistik diperbarui",
            pattern: "ANALYZE\\s+pesanan\\s*;",
          },
        ],
        hint: "Hati-hati: EXPLAIN ANALYZE pada UPDATE atau DELETE benar-benar mengubah data. Bungkus dalam transaksi lalu ROLLBACK bila hanya ingin mengukur.",
        local:
          "Jalankan perintah ini sebelum dan sesudah membuat index di lesson sebelumnya, bandingkan Seq Scan melawan Index Scan dan waktu eksekusinya.",
        explain:
          "Kemampuan membaca rencana query adalah pembeda backend menengah dan senior saat database mulai lambat.",
      },
      points: [
        "EXPLAIN rencana, ANALYZE bukti nyata",
        "Seq Scan besar adalah tanda bahaya",
        "Statistik basi menyesatkan planner",
      ],
    },
    {
      title: "Membasmi query N+1",
      intro: [
        "N+1 adalah pola lambat yang menyamar sebagai kode rapi: satu query mengambil daftar pesanan, lalu loop menjalankan satu query tambahan per pesanan untuk mengambil itemnya. Seratus pesanan berarti 101 query.",
        "Obatnya mengambil data terkait sekaligus: JOIN untuk menggabungkan tabel, atau satu query dengan WHERE pesanan_id = ANY(array id). ORM seperti Prisma melakukannya lewat include, tetapi kamu harus paham query di baliknya.",
      ],
      example: {
        lang: "sql",
        code: "-- buruk: 1 query pesanan + N query item di loop aplikasi\n-- baik: satu query JOIN\nSELECT p.id, p.total, i.produk_id, i.jumlah, i.harga\nFROM pesanan p\nJOIN item_pesanan i ON i.pesanan_id = p.id\nWHERE p.pengguna_id = 42\nORDER BY p.id;\n\n-- atau ambil item untuk banyak pesanan sekaligus:\nSELECT * FROM item_pesanan\nWHERE pesanan_id = ANY($1);",
        note: "ANY dengan array id mengubah N query menjadi satu. Di aplikasi, kelompokkan hasilnya per pesanan_id di memori.",
      },
      exercise: {
        kind: "check",
        lang: "sql",
        prompt:
          "Tulis query satu kali jalan: ambil id dan total pesanan beserta produk_id, jumlah, harga dari itemnya, untuk pengguna_id 42, memakai JOIN item_pesanan i ON i.pesanan_id = p.id, diurutkan p.id.",
        starter: "-- satu query JOIN di sini\n",
        solution:
          "SELECT p.id, p.total, i.produk_id, i.jumlah, i.harga\nFROM pesanan p\nJOIN item_pesanan i ON i.pesanan_id = p.id\nWHERE p.pengguna_id = 42\nORDER BY p.id;",
        checks: [
          {
            label: "JOIN pesanan dan item",
            pattern:
              "FROM\\s+pesanan\\s+p\\s+JOIN\\s+item_pesanan\\s+i\\s+ON\\s+i\\.pesanan_id\\s*=\\s*p\\.id",
          },
          {
            label: "Saringan pengguna",
            pattern: "WHERE\\s+p\\.pengguna_id\\s*=\\s*42",
          },
          {
            label: "Kolom item diambil sekaligus",
            pattern: "i\\.produk_id\\s*,\\s*i\\.jumlah\\s*,\\s*i\\.harga",
          },
        ],
        hint: "Di Prisma, include: { items: true } menghasilkan pola ambil sekaligus yang sama. Tanpa include, mengakses relasi di loop adalah N+1.",
        local:
          "Aktifkan log query Prisma atau PostgreSQL, jalankan endpoint daftar pesanan, dan hitung query yang keluar sebelum dan sesudah perbaikan.",
        explain:
          "N+1 jarang terasa di data contoh kecil dan meledak di produksi. Mengenali polanya adalah keterampilan wajib.",
      },
      points: [
        "N+1: satu query plus N query loop",
        "JOIN atau ANY mengambil sekaligus",
        "include Prisma adalah obat yang sama",
      ],
    },
    {
      title: "Transaksi dan locking yang benar",
      intro: [
        "Transaksi menjaga sekumpulan perubahan berhasil atau batal bersama. Locking menjaga dua transaksi tidak saling merusak data yang sama. Keduanya bertemu di soal klasik: mengurangi stok dan saldo.",
        "Pola aman ada dua. Kunci baris dengan SELECT ... FOR UPDATE lalu ubah, atau update bersyarat yang atomik seperti UPDATE ... SET stok = stok - 2 WHERE id = 1 AND stok >= 2 lalu periksa jumlah baris yang berubah. Pola kedua lebih singkat dan tidak menahan kunci lama.",
      ],
      example: {
        lang: "sql",
        code: "-- pola update bersyarat atomik:\nUPDATE produk\nSET stok = stok - 2\nWHERE id = 1 AND stok >= 2;\n-- bila 0 baris berubah, stok tidak cukup\n\n-- pola kunci baris di dalam transaksi:\nBEGIN;\nSELECT stok FROM produk WHERE id = 1 FOR UPDATE;\nUPDATE produk SET stok = stok - 2 WHERE id = 1;\nCOMMIT;",
        note: "Syarat stok >= 2 di WHERE membuat pemeriksaan dan pengurangan terjadi sebagai satu langkah atomik.",
      },
      exercise: {
        kind: "check",
        lang: "sql",
        prompt:
          "Tulis transaksi pengurangan stok yang aman: BEGIN; SELECT id, stok FROM produk WHERE id = $1 FOR UPDATE; UPDATE produk SET stok = stok - $2 WHERE id = $1 AND stok >= $2; COMMIT;",
        starter: "-- transaksi stok aman di sini\n",
        solution:
          "BEGIN;\n\nSELECT id, stok FROM produk\nWHERE id = $1\nFOR UPDATE;\n\nUPDATE produk\nSET stok = stok - $2\nWHERE id = $1 AND stok >= $2;\n\nCOMMIT;",
        checks: [
          {
            label: "Transaksi dibuka dan ditutup",
            pattern: "BEGIN;[\\s\\S]*COMMIT;",
          },
          {
            label: "Baris dikunci FOR UPDATE",
            pattern:
              "FROM\\s+produk\\s+WHERE\\s+id\\s*=\\s*\\$1\\s+FOR\\s+UPDATE",
          },
          {
            label: "Update bersyarat anti stok minus",
            pattern:
              "SET\\s+stok\\s*=\\s*stok\\s*-\\s*\\$2\\s+WHERE\\s+id\\s*=\\s*\\$1\\s+AND\\s+stok\\s*>=\\s*\\$2",
          },
        ],
        hint: "Kunci selalu diambil dalam urutan yang sama di semua kode yang menyentuh banyak baris. Urutan acak adalah resep deadlock.",
        local:
          "Buka dua sesi psql, kunci baris yang sama di sesi pertama, dan amati sesi kedua menunggu sampai COMMIT.",
        explain:
          "Locking yang benar adalah alasan stok dan saldo tidak pernah minus di sistem yang ramai.",
      },
      points: [
        "FOR UPDATE mengunci baris",
        "Update bersyarat atomik",
        "Urutan kunci konsisten anti deadlock",
      ],
    },
    {
      title: "Normalisasi praktis dan denormalisasi sadar",
      intro: [
        "Normalisasi berarti satu fakta disimpan di satu tempat. Nama kategori tidak disalin ke setiap produk, cukup kategori_id yang menunjuk tabel kategori. Mengubah nama kategori cukup satu baris, tidak ada salinan yang tertinggal basi.",
        "Denormalisasi yang sadar juga sah: harga snapshot di item pesanan memang disalin, karena riwayat transaksi tidak boleh berubah mengikuti harga hari ini. Bedanya, penyalinan itu keputusan yang disengaja dan terdokumentasi, bukan kecelakaan.",
      ],
      example: {
        lang: "sql",
        code: "CREATE TABLE kategori (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  nama TEXT NOT NULL,\n  slug TEXT NOT NULL UNIQUE\n);\n\nALTER TABLE produk\n  ADD COLUMN kategori_id BIGINT NOT NULL\n  REFERENCES kategori(id);\n\nCREATE INDEX idx_produk_kategori ON produk (kategori_id);",
        note: "Foreign key tidak otomatis membuat index di PostgreSQL. Kolom kategori_id perlu index sendiri untuk JOIN dan saringan per kategori.",
      },
      exercise: {
        kind: "check",
        lang: "sql",
        prompt:
          "Tulis tabel kategori dengan id identity primary key, nama TEXT NOT NULL, slug TEXT NOT NULL UNIQUE. Lalu ALTER TABLE produk ADD COLUMN kategori_id BIGINT NOT NULL REFERENCES kategori(id), dan CREATE INDEX idx_produk_kategori ON produk (kategori_id).",
        starter: "-- tabel kategori dan relasinya di sini\n",
        solution:
          "CREATE TABLE kategori (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  nama TEXT NOT NULL,\n  slug TEXT NOT NULL UNIQUE\n);\n\nALTER TABLE produk\n  ADD COLUMN kategori_id BIGINT NOT NULL\n  REFERENCES kategori(id);\n\nCREATE INDEX idx_produk_kategori ON produk (kategori_id);",
        checks: [
          {
            label: "Slug kategori unik",
            pattern: "slug\\s+TEXT\\s+NOT\\s+NULL\\s+UNIQUE",
          },
          {
            label: "Foreign key ke kategori",
            pattern:
              "kategori_id\\s+BIGINT\\s+NOT\\s+NULL\\s+REFERENCES\\s+kategori\\(id\\)",
          },
          {
            label: "Index kolom foreign key",
            pattern:
              "CREATE\\s+INDEX\\s+idx_produk_kategori\\s+ON\\s+produk\\s*\\(\\s*kategori_id\\s*\\)",
          },
        ],
        hint: "Aturan praktis: data yang berubah dan dipakai bersama dinormalisasi, data riwayat yang harus membeku disnapshot.",
        local:
          "Di proyek toko-api-mu, pisahkan kategori dari produk dan buktikan mengganti nama kategori cukup satu UPDATE.",
        explain:
          "Normalisasi mencegah data basi, snapshot menjaga riwayat. Backend senior tahu kapan memakai masing-masing.",
      },
      points: [
        "Satu fakta satu tempat",
        "Snapshot riwayat adalah pengecualian sadar",
        "Foreign key butuh index sendiri",
      ],
    },
    {
      title: "Redis dan pola cache-aside",
      intro: [
        "Redis adalah penyimpanan key-value di memori, jauh lebih cepat daripada query database. Pola cache-aside: aplikasi memeriksa Redis dulu, bila kosong ambil dari database lalu simpan ke Redis dengan TTL, dan request berikutnya dilayani dari memori.",
        "Setiap key cache wajib punya TTL, waktu kedaluwarsa. TTL adalah jaring pengaman: data basi paling lama hidup selama TTL, dan memori tidak tumbuh tanpa batas. Nama key dibuat berawalan jelas seperti produk:42.",
      ],
      example: {
        lang: "redis",
        code: '# simpan produk 42 selama 300 detik\nSET produk:42 \'{"id":42,"nama":"Kopi Arabika","harga":85000}\' EX 300\n\n# baca cache\nGET produk:42\n\n# sisa waktu hidup key dalam detik\nTTL produk:42',
        note: "EX 300 memasang kedaluwarsa 300 detik sejak key ditulis. Tanpa EX, key hidup selamanya sampai dihapus manual.",
      },
      exercise: {
        kind: "check",
        lang: "redis",
        prompt:
          "Tulis perintah Redis cache-aside untuk produk 7: SET produk:7 dengan nilai JSON berisi id 7, nama Teh Melati, harga 25000 dan EX 300. Lalu GET produk:7 dan TTL produk:7.",
        starter: "# perintah Redis di sini\n",
        solution:
          'SET produk:7 \'{"id":7,"nama":"Teh Melati","harga":25000}\' EX 300\nGET produk:7\nTTL produk:7',
        checks: [
          {
            label: "Simpan cache dengan TTL 300",
            pattern:
              "SET\\s+produk:7\\s+'\\{[^']*\\\"id\\\":7[^']*\\}'\\s+EX\\s+300",
          },
          {
            label: "Baca cache",
            pattern: "GET\\s+produk:7",
          },
          {
            label: "Periksa sisa TTL",
            pattern: "TTL\\s+produk:7",
          },
        ],
        hint: "Di kode aplikasi urutannya: GET dulu, bila kosong query database, lalu SET dengan EX. Jangan menulis cache sebelum data database terbukti ada.",
        local:
          "Jalankan Redis lokal, misalnya docker run --rm -p 6379:6379 redis:alpine, lalu masuk redis-cli dan coba perintah ini. Tunggu atau percepat dengan EXPIRE produk:7 5 dan amati key hilang.",
        explain:
          "Cache-aside adalah pola caching yang paling umum di backend. TTL dan nama key yang jelas membuatnya aman.",
      },
      points: [
        "Redis dulu, database saat miss",
        "TTL wajib di setiap key cache",
        "Nama key berawalan entitas",
      ],
    },
    {
      title: "Invalidasi cache dan rate limiting Redis",
      intro: [
        "Cache yang tidak pernah dibuang adalah bug yang menunggu waktu. Saat produk diubah, hapus key cache-nya dengan DEL. Request berikutnya akan miss, membaca database, dan mengisi cache dengan data baru. Menghapus lebih aman daripada menulis nilai baru ke cache karena tidak ada dua sumber kebenaran.",
        "Redis juga penjaga rate limit yang alami. INCR menaikkan penghitung secara atomik, EXPIRE memberi jendela waktu. Sepuluh percobaan login per menit per IP adalah contoh klasiknya, dibungkus MULTI dan EXEC supaya kedua perintah tidak terpisah oleh crash di tengah.",
      ],
      example: {
        lang: "redis",
        code: "# produk 42 berubah di database, buang cache-nya\nDEL produk:42\n\n# rate limit login: maksimal 10 per menit per IP\nMULTI\nINCR rate:login:203.0.113.7\nEXPIRE rate:login:203.0.113.7 60\nEXEC\n# bila hasil INCR lebih dari 10, balas 429",
        note: "INCR atomik berarti dua server aplikasi yang menaikkan penghitung bersamaan tidak akan kehilangan hitungan.",
      },
      exercise: {
        kind: "check",
        lang: "redis",
        prompt:
          "Tulis perintah Redis: DEL produk:7 untuk invalidasi. Lalu rate limit dalam satu transaksi: MULTI, INCR rate:login:198.51.100.9, EXPIRE rate:login:198.51.100.9 60, EXEC.",
        starter: "# invalidasi dan rate limit di sini\n",
        solution:
          "DEL produk:7\n\nMULTI\nINCR rate:login:198.51.100.9\nEXPIRE rate:login:198.51.100.9 60\nEXEC",
        checks: [
          {
            label: "Invalidasi dengan DEL",
            pattern: "DEL\\s+produk:7",
          },
          {
            label: "Transaksi Redis MULTI EXEC",
            pattern:
              "MULTI\\s+INCR\\s+rate:login:198\\.51\\.100\\.9[\\s\\S]*EXEC",
          },
          {
            label: "Penghitung dan jendela 60 detik",
            pattern:
              "INCR\\s+rate:login:198\\.51\\.100\\.9\\s+EXPIRE\\s+rate:login:198\\.51\\.100\\.9\\s+60",
          },
        ],
        hint: "Di aplikasi, periksa hasil INCR. Melebihi batas berarti balas 429 Too Many Requests, jangan proses loginnya.",
        local:
          "Di redis-cli, jalankan blok rate limit sebelas kali dan lihat penghitungnya melewati 10, lalu tunggu 60 detik sampai key kedaluwarsa sendiri.",
        explain:
          "Invalidasi dengan DEL dan rate limit INCR plus EXPIRE adalah dua pola Redis yang paling sering dipakai di produksi.",
      },
      points: [
        "Ubah data, hapus cache",
        "INCR atomik untuk penghitung",
        "429 saat batas terlampaui",
      ],
    },
    {
      title: "Antrean sederhana dengan Redis list",
      intro: [
        "Pekerjaan lambat seperti mengirim email, membuat laporan, dan memproses gambar tidak boleh menahan request HTTP. Taruh pekerjaan di antrean, balas client segera, dan worker terpisah mengerjakannya di latar belakang.",
        "Redis list cukup untuk antrean sederhana: LPUSH memasukkan pekerjaan, BRPOP mengambil dengan menunggu sampai ada isi. Untuk kebutuhan serius seperti retry terjadwal dan prioritas, nanti ada message queue khusus di course microservices.",
      ],
      example: {
        lang: "redis",
        code: '# API memasukkan pekerjaan email, lalu langsung membalas 201\nLPUSH antrean:email \'{"jenis":"selamat-datang","penggunaId":42}\'\n\n# worker menunggu dan mengambil pekerjaan tertua\nBRPOP antrean:email 0\n\n# panjang antrean saat ini\nLLEN antrean:email',
        note: "LPUSH di kiri dan BRPOP di kanan membuat urutan FIFO: yang masuk duluan dikerjakan duluan. Angka 0 berarti menunggu tanpa batas.",
      },
      exercise: {
        kind: "check",
        lang: "redis",
        prompt:
          "Tulis perintah antrean laporan: LPUSH antrean:laporan dengan JSON jenis penjualan-harian dan tanggal 2026-12-11. Lalu BRPOP antrean:laporan 0 untuk worker, dan LLEN antrean:laporan untuk memeriksa panjangnya.",
        starter: "# perintah antrean di sini\n",
        solution:
          'LPUSH antrean:laporan \'{"jenis":"penjualan-harian","tanggal":"2026-12-11"}\'\nBRPOP antrean:laporan 0\nLLEN antrean:laporan',
        checks: [
          {
            label: "Pekerjaan masuk antrean",
            pattern:
              "LPUSH\\s+antrean:laporan\\s+'\\{[^']*penjualan-harian[^']*\\}'",
          },
          {
            label: "Worker mengambil dengan BRPOP",
            pattern: "BRPOP\\s+antrean:laporan\\s+0",
          },
          {
            label: "Panjang antrean diperiksa",
            pattern: "LLEN\\s+antrean:laporan",
          },
        ],
        hint: "Isi antrean cukup berisi id dan jenis pekerjaan. Data lengkap diambil worker dari database supaya selalu versi terbaru.",
        local:
          "Buka dua redis-cli: satu menjalankan BRPOP yang menunggu, satu LPUSH pekerjaan, dan amati yang menunggu langsung menerima.",
        explain:
          "Memindahkan pekerjaan lambat ke antrean membuat API terasa cepat dan tahan lonjakan beban.",
      },
      points: [
        "Pekerjaan lambat keluar dari request",
        "LPUSH dan BRPOP berarti FIFO",
        "Isi antrean cukup id pekerjaan",
      ],
    },
  ],
  final: {
    title: "Ujian praktik: percepat katalog dan jaga login",
    intro:
      "Gabungkan index, cache, dan rate limit dalam satu jawaban seperti yang akan kamu tulis saat menangani API yang mulai lambat dan diserang percobaan login.",
    kind: "check",
    lang: "sql",
    prompt:
      "Tulis empat bagian. (1) CREATE INDEX CONCURRENTLY idx_produk_nama ON produk (nama). (2) EXPLAIN (ANALYZE, BUFFERS) SELECT id, nama, harga FROM produk WHERE nama = 'Kopi Arabika'. (3) Perintah Redis SET produk:42 dengan JSON id 42 dan EX 300, lalu DEL produk:42. (4) Rate limit MULTI, INCR rate:login:203.0.113.7, EXPIRE rate:login:203.0.113.7 60, EXEC.",
    starter: "-- index, explain, cache, rate limit di sini\n",
    solution:
      'CREATE INDEX CONCURRENTLY idx_produk_nama ON produk (nama);\n\nEXPLAIN (ANALYZE, BUFFERS)\nSELECT id, nama, harga FROM produk\nWHERE nama = \'Kopi Arabika\';\n\nSET produk:42 \'{"id":42,"nama":"Kopi Arabika","harga":85000}\' EX 300\nDEL produk:42\n\nMULTI\nINCR rate:login:203.0.113.7\nEXPIRE rate:login:203.0.113.7 60\nEXEC',
    checks: [
      {
        label: "Index nama produk concurrent",
        pattern:
          "CREATE\\s+INDEX\\s+CONCURRENTLY\\s+idx_produk_nama\\s+ON\\s+produk\\s*\\(\\s*nama\\s*\\)",
      },
      {
        label: "Bukti dengan EXPLAIN ANALYZE",
        pattern:
          "EXPLAIN\\s*\\(\\s*ANALYZE\\s*,\\s*BUFFERS\\s*\\)[\\s\\S]*WHERE\\s+nama\\s*=\\s*'Kopi Arabika'",
      },
      {
        label: "Cache dengan TTL lalu invalidasi",
        pattern:
          "SET\\s+produk:42\\s+'\\{[^']*\\}'\\s+EX\\s+300\\s+DEL\\s+produk:42",
      },
      {
        label: "Rate limit login atomik",
        pattern:
          "MULTI\\s+INCR\\s+rate:login:203\\.0\\.113\\.7\\s+EXPIRE\\s+rate:login:203\\.0\\.113\\.7\\s+60\\s+EXEC",
      },
    ],
    hint: "Urutan berpikirnya: ukur dengan EXPLAIN, perbaiki dengan index, ringankan dengan cache, jaga dengan rate limit.",
    local:
      "Terapkan keempatnya di proyek toko-api-mu dan catat waktu response katalog sebelum dan sesudah. Angka itu bahan cerita yang bagus di wawancara.",
    explain:
      "Kamu baru saja memakai perangkat lengkap backend lanjutan: index, bukti rencana query, cache, dan rate limit.",
  },
}

export const DOCKER_DARI_NOL: BeCourse = {
  slug: "docker-dari-nol",
  title: "Docker dari Nol",
  group: "lanjut",
  level: "Menengah",
  desc: "Container dari nol: image dan container, Dockerfile multi-stage untuk Go dan NestJS, .dockerignore, Docker Compose app plus PostgreSQL dan Redis, volume, network, environment, healthcheck, dan debug container.",
  refs: [
    [
      "Docker, multi-stage builds",
      "http://docs.docker.com/learn/content/shrink-your-image-with-multi-stage-builds/",
    ],
    [
      "Docker Compose, quickstart",
      "https://docs.docker.com/compose/gettingstarted",
    ],
    [
      "Docker Compose, urutan startup dan healthcheck",
      "https://docs.docker.com/compose/how-tos/startup-order",
    ],
  ],
  lessons: [
    {
      title: "Image, container, dan perintah dasar",
      intro: [
        "Image adalah cetakan beku berisi aplikasi dan dependensinya. Container adalah image yang sedang berjalan, terisolasi dari komputer host. Satu image bisa menjalankan banyak container, dan container yang dihapus tidak mengubah image-nya.",
        "Docker menyelesaikan masalah klasik berjalan di komputerku: lingkungan yang sama persis di laptop, CI, dan server. Mulai dari menjalankan PostgreSQL dan Redis tanpa memasangnya langsung di sistem operasi.",
      ],
      example: {
        lang: "bash",
        code: "# unduh image Redis\n# jalankan sebagai container bernama redis-lokal\n# port 6379 host diteruskan ke 6379 container\ndocker run -d --name redis-lokal -p 6379:6379 redis:alpine\n\ndocker ps            # container yang berjalan\ndocker logs redis-lokal\ndocker stop redis-lokal\ndocker rm redis-lokal",
        note: "Flag -d menjalankan di latar belakang. Tanpa -p, port container tidak bisa diakses dari host.",
      },
      exercise: {
        kind: "check",
        lang: "bash",
        prompt:
          "Tulis perintah menjalankan PostgreSQL dalam container: docker run -d --name postgres-lokal -e POSTGRES_PASSWORD=rahasia-lokal -e POSTGRES_DB=toko -p 5432:5432 postgres:alpine. Lalu docker ps dan docker logs postgres-lokal.",
        starter: "# perintah docker di sini\n",
        solution:
          "docker run -d --name postgres-lokal -e POSTGRES_PASSWORD=rahasia-lokal -e POSTGRES_DB=toko -p 5432:5432 postgres:alpine\ndocker ps\ndocker logs postgres-lokal",
        checks: [
          {
            label: "Container PostgreSQL berjalan di latar",
            pattern: "docker\\s+run\\s+-d\\s+--name\\s+postgres-lokal",
          },
          {
            label: "Environment dan port diteruskan",
            pattern:
              "-e\\s+POSTGRES_PASSWORD=\\S+\\s+-e\\s+POSTGRES_DB=toko\\s+-p\\s+5432:5432\\s+postgres:alpine",
          },
          {
            label: "Status dan log diperiksa",
            pattern: "docker\\s+ps\\s+docker\\s+logs\\s+postgres-lokal",
          },
        ],
        hint: "Password contoh ini hanya untuk lokal. Di server sungguhan, secret datang dari environment yang aman, bukan ditulis di perintah yang tercatat riwayat shell.",
        local:
          "Jalankan perintah ini, sambungkan psql ke localhost 5432 database toko, lalu hentikan dan hapus container-nya. Perhatikan data hilang karena belum ada volume, itu topik lesson berikutnya.",
        explain:
          "Image cetakan, container yang berjalan. Dua konsep ini fondasi semua materi Docker berikutnya.",
      },
      points: [
        "Image cetakan, container yang berjalan",
        "-p meneruskan port ke host",
        "-e mengisi environment container",
      ],
    },
    {
      title: "Dockerfile Go dengan multi-stage build",
      intro: [
        "Dockerfile adalah resep membangun image aplikasimu. Multi-stage build memakai image besar berisi compiler Go untuk membangun binary, lalu menyalin binary saja ke image runtime kecil. Image akhir tidak membawa compiler, source code, dan cache build.",
        "Urutkan layer dari yang jarang berubah: salin go.mod dan go.sum dulu, unduh dependensi, baru salin source. Mengubah satu berkas Go tidak mengunduh ulang semua dependensi. Jalankan sebagai user non-root.",
      ],
      example: {
        lang: "dockerfile",
        code: 'FROM golang:1.26-alpine AS build\nWORKDIR /app\nCOPY go.mod go.sum ./\nRUN go mod download\nCOPY . .\nRUN CGO_ENABLED=0 go build -o /toko-api ./cmd/api\n\nFROM alpine:3.22\nRUN adduser -D appuser\nUSER appuser\nCOPY --from=build /toko-api /toko-api\nEXPOSE 8080\nCMD ["/toko-api"]',
        note: "CGO_ENABLED=0 menghasilkan binary statis yang berjalan di image Alpine polos tanpa library C.",
      },
      exercise: {
        kind: "check",
        lang: "dockerfile",
        prompt:
          'Tulis Dockerfile Go multi-stage: stage build dari golang:1.26-alpine, WORKDIR /app, COPY go.mod go.sum, RUN go mod download, COPY . ., RUN CGO_ENABLED=0 go build -o /toko-api ./cmd/api. Stage runtime dari alpine:3.22, COPY --from=build /toko-api /toko-api, EXPOSE 8080, CMD ["/toko-api"].',
        starter: "# Dockerfile Go di sini\n",
        solution:
          'FROM golang:1.26-alpine AS build\nWORKDIR /app\nCOPY go.mod go.sum ./\nRUN go mod download\nCOPY . .\nRUN CGO_ENABLED=0 go build -o /toko-api ./cmd/api\n\nFROM alpine:3.22\nCOPY --from=build /toko-api /toko-api\nEXPOSE 8080\nCMD ["/toko-api"]',
        checks: [
          {
            label: "Stage build Go",
            pattern: "FROM\\s+golang:1\\.26-alpine\\s+AS\\s+build",
          },
          {
            label: "Dependensi diunduh sebelum source",
            pattern:
              "COPY\\s+go\\.mod\\s+go\\.sum\\s+\\./\\s+RUN\\s+go\\s+mod\\s+download\\s+COPY\\s+\\.\\s+\\.",
          },
          {
            label: "Binary statis dibangun",
            pattern:
              "CGO_ENABLED=0\\s+go\\s+build\\s+-o\\s+/toko-api\\s+\\./cmd/api",
          },
          {
            label: "Runtime kecil hanya membawa binary",
            pattern:
              "FROM\\s+alpine:3\\.22\\s+COPY\\s+--from=build\\s+/toko-api\\s+/toko-api\\s+EXPOSE\\s+8080",
          },
        ],
        hint: "Bandingkan ukuran image hasil docker images dengan image golang utuh. Selisihnya sering ratusan megabyte.",
        local:
          "Di proyek toko-api Go, docker build -t toko-api . lalu docker run --rm -p 8080:8080 toko-api dan uji endpoint health dengan curl.",
        explain:
          "Multi-stage membuat image Go akhir kecil, cepat diunduh, dan permukaan serangannya sempit.",
      },
      points: [
        "Compiler tidak ikut ke image akhir",
        "Layer dependensi sebelum source",
        "Binary statis untuk runtime polos",
      ],
    },
    {
      title: "Dockerfile NestJS dengan multi-stage build",
      intro: [
        "Aplikasi NestJS dibangun dengan npm run build menjadi JavaScript di folder dist. Image runtime hanya butuh Node, dist, dan dependensi produksi. TypeScript, Jest, dan dev dependency lain tinggal di stage build.",
        "npm ci memasang persis versi di package-lock.json, berbeda dengan npm install yang boleh mengubahnya. Di Docker dan CI, selalu npm ci supaya build bisa diulang dengan hasil sama.",
      ],
      example: {
        lang: "dockerfile",
        code: 'FROM node:22-alpine AS build\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci\nCOPY . .\nRUN npx prisma generate && npm run build\n\nFROM node:22-alpine\nENV NODE_ENV=production\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci --omit=dev\nCOPY --from=build /app/dist ./dist\nUSER node\nEXPOSE 3000\nCMD ["node", "dist/main.js"]',
        note: "USER node memakai user bawaan image Node yang bukan root. Container yang dibobol tidak langsung berkuasa penuh.",
      },
      exercise: {
        kind: "check",
        lang: "dockerfile",
        prompt:
          'Tulis Dockerfile NestJS multi-stage: stage build node:22-alpine, COPY package.json package-lock.json, RUN npm ci, COPY . ., RUN npm run build. Stage runtime node:22-alpine dengan ENV NODE_ENV=production, npm ci --omit=dev, COPY --from=build /app/dist ./dist, USER node, EXPOSE 3000, CMD ["node", "dist/main.js"].',
        starter: "# Dockerfile NestJS di sini\n",
        solution:
          'FROM node:22-alpine AS build\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM node:22-alpine\nENV NODE_ENV=production\nWORKDIR /app\nCOPY package.json package-lock.json ./\nRUN npm ci --omit=dev\nCOPY --from=build /app/dist ./dist\nUSER node\nEXPOSE 3000\nCMD ["node", "dist/main.js"]',
        checks: [
          {
            label: "Stage build memasang semua dependensi",
            pattern:
              "FROM\\s+node:22-alpine\\s+AS\\s+build[\\s\\S]*RUN\\s+npm\\s+ci\\s+COPY\\s+\\.\\s+\\.\\s+RUN\\s+npm\\s+run\\s+build",
          },
          {
            label: "Runtime hanya dependensi produksi",
            pattern: "NODE_ENV=production[\\s\\S]*npm\\s+ci\\s+--omit=dev",
          },
          {
            label: "Hanya dist yang disalin",
            pattern: "COPY\\s+--from=build\\s+/app/dist\\s+\\./dist",
          },
          {
            label: "Berjalan sebagai user node",
            pattern:
              'USER\\s+node\\s+EXPOSE\\s+3000\\s+CMD\\s+\\[\\s*\\"node\\"\\s*,\\s*\\"dist/main\\.js\\"\\s*\\]',
          },
        ],
        hint: "Bila memakai Prisma, jalankan npx prisma generate di stage build dan pastikan client hasil generate ikut ke runtime sesuai setup proyekmu.",
        local:
          "Build image toko-api NestJS, jalankan dengan DATABASE_URL mengarah ke PostgreSQL container, dan uji GET /api/v1/produk.",
        explain:
          "Pola multi-stage yang sama untuk Go dan NestJS: bangun di image besar, jalankan di image kecil.",
      },
      points: [
        "npm ci untuk build yang bisa diulang",
        "--omit=dev membuang dev dependency",
        "USER node, bukan root",
      ],
    },
    {
      title: ".dockerignore dan cache layer",
      intro: [
        "Perintah COPY . . menyalin semua isi folder ke konteks build, termasuk node_modules raksasa, folder .git, dan berkas .env berisi secret. .dockerignore adalah daftar yang tidak boleh ikut, setara .gitignore untuk Docker.",
        "Selain keamanan, konteks build yang kecil membuat build jauh lebih cepat. Secret yang terlanjur masuk image bisa dibaca siapa pun yang mengunduh image itu, jadi .env wajib ada di daftar ini.",
      ],
      example: {
        lang: "text",
        code: "# .dockerignore\nnode_modules\ndist\n.git\n.env\ncoverage\n*.log\nDockerfile\ndocker-compose.yml",
        note: "node_modules di host bisa berisi binary untuk sistem operasi yang salah. Di dalam image, dependensi dipasang ulang dengan npm ci.",
      },
      exercise: {
        kind: "check",
        lang: "text",
        prompt:
          "Tulis isi .dockerignore untuk proyek NestJS: node_modules, dist, .git, .env, coverage, dan *.log, satu per baris.",
        starter: "# .dockerignore di sini\n",
        solution: "node_modules\ndist\n.git\n.env\ncoverage\n*.log",
        checks: [
          {
            label: "Dependensi dan hasil build lokal dikecualikan",
            pattern: "node_modules\\s+dist",
          },
          {
            label: "Git dan secret tidak masuk image",
            pattern: "\\.git\\s+\\.env",
          },
          {
            label: "Laporan dan log dikecualikan",
            pattern: "coverage\\s+\\*\\.log",
          },
        ],
        hint: "Periksa dengan docker build dan perhatikan ukuran konteks yang dikirim. Setelah .dockerignore benar, ukurannya turun drastis.",
        local:
          "Tambahkan .dockerignore ke kedua proyek toko-api, build ulang, dan buktikan .env tidak ada di dalam image dengan docker run --rm toko-api ls -a.",
        explain:
          ".dockerignore menjaga secret tetap di luar image dan build tetap cepat. Berkas kecil, dampak besar.",
      },
      points: [
        ".env tidak pernah masuk image",
        "node_modules dipasang ulang di image",
        "Konteks build kecil berarti build cepat",
      ],
    },
    {
      title: "Docker Compose: app, PostgreSQL, Redis",
      intro: [
        "Aplikasi sungguhan jarang satu container. Docker Compose mendeklarasikan semua service dalam satu berkas YAML: app yang dibangun dari Dockerfile, db PostgreSQL, dan redis. Satu perintah docker compose up menyalakan semuanya dalam network yang sama.",
        "Di dalam network Compose, service saling memanggil memakai nama service sebagai hostname. App menyambung ke db:5432 dan redis:6379, bukan localhost. Localhost di dalam container berarti container itu sendiri.",
      ],
      example: {
        lang: "yaml",
        code: 'services:\n  app:\n    build: .\n    ports:\n      - "8080:8080"\n    environment:\n      DATABASE_URL: postgres://toko:rahasia-lokal@db:5432/toko\n      REDIS_URL: redis://redis:6379\n    depends_on:\n      - db\n      - redis\n  db:\n    image: postgres:alpine\n    environment:\n      POSTGRES_USER: toko\n      POSTGRES_PASSWORD: rahasia-lokal\n      POSTGRES_DB: toko\n    volumes:\n      - pgdata:/var/lib/postgresql/data\n  redis:\n    image: redis:alpine\nvolumes:\n  pgdata:',
        note: "Nama service db dan redis menjadi nama DNS di network Compose. Itulah sebabnya DATABASE_URL memakai host db.",
      },
      exercise: {
        kind: "check",
        lang: "yaml",
        prompt:
          "Tulis compose.yaml dengan tiga service. app: build ., ports 8080:8080, environment DATABASE_URL postgres://toko:rahasia-lokal@db:5432/toko dan REDIS_URL redis://redis:6379, depends_on db dan redis. db: image postgres:alpine, environment POSTGRES_USER toko, POSTGRES_PASSWORD rahasia-lokal, POSTGRES_DB toko, volumes pgdata:/var/lib/postgresql/data. redis: image redis:alpine. Terakhir volumes pgdata di level atas.",
        starter: "# compose.yaml di sini\n",
        solution:
          'services:\n  app:\n    build: .\n    ports:\n      - "8080:8080"\n    environment:\n      DATABASE_URL: postgres://toko:rahasia-lokal@db:5432/toko\n      REDIS_URL: redis://redis:6379\n    depends_on:\n      - db\n      - redis\n  db:\n    image: postgres:alpine\n    environment:\n      POSTGRES_USER: toko\n      POSTGRES_PASSWORD: rahasia-lokal\n      POSTGRES_DB: toko\n    volumes:\n      - pgdata:/var/lib/postgresql/data\n  redis:\n    image: redis:alpine\nvolumes:\n  pgdata:',
        checks: [
          {
            label: "Service app dibangun dari Dockerfile",
            pattern: 'app:\\s+build:\\s+\\.[\\s\\S]*\\"8080:8080\\"',
          },
          {
            label: "App menyambung lewat nama service",
            pattern:
              "DATABASE_URL:\\s*postgres://toko:rahasia-lokal@db:5432/toko[\\s\\S]*REDIS_URL:\\s*redis://redis:6379",
          },
          {
            label: "Database dengan volume bernama",
            pattern:
              "db:\\s+image:\\s*postgres:alpine[\\s\\S]*pgdata:/var/lib/postgresql/data",
          },
          {
            label: "Redis dan deklarasi volume",
            pattern: "redis:\\s+image:\\s*redis:alpine\\s+volumes:\\s+pgdata:",
          },
        ],
        hint: "depends_on bentuk daftar hanya mengatur urutan start, bukan kesiapan. App tetap harus tahan database yang belum siap, atau pakai healthcheck di lesson berikutnya.",
        local:
          "Jalankan docker compose up --build, uji API di localhost:8080, lalu docker compose down dan up lagi. Data produk harus tetap ada berkat volume pgdata.",
        explain:
          "Compose mengubah tumpukan app, database, dan cache menjadi satu perintah yang bisa diulang siapa pun.",
      },
      points: [
        "Nama service adalah hostname",
        "Satu berkas untuk seluruh tumpukan",
        "Volume menjaga data database",
      ],
    },
    {
      title: "Volume, network, dan environment",
      intro: [
        "Container bersifat sementara, data penting tidak boleh tinggal di dalamnya. Named volume seperti pgdata dikelola Docker dan bertahan melewati penghapusan container. Bind mount menghubungkan folder host ke container, berguna saat pengembangan supaya perubahan kode langsung terlihat.",
        "Environment variable adalah cara konfigurasi masuk ke container tanpa membangun ulang image. Compose membaca berkas .env di samping compose.yaml untuk interpolasi seperti ${POSTGRES_PASSWORD}, sehingga secret tidak tertulis di berkas yang ter-commit.",
      ],
      example: {
        lang: "yaml",
        code: "services:\n  db:\n    image: postgres:alpine\n    environment:\n      POSTGRES_USER: ${POSTGRES_USER:-toko}\n      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}\n      POSTGRES_DB: ${POSTGRES_DB:-toko}\n    volumes:\n      - pgdata:/var/lib/postgresql/data\nvolumes:\n  pgdata:",
        note: "Sintaks ${POSTGRES_PASSWORD} mengambil nilai dari .env. Tanpa nilai bawaan, Compose memperingatkan variabel kosong, itu pengaman yang bagus untuk secret.",
      },
      exercise: {
        kind: "check",
        lang: "yaml",
        prompt:
          "Tulis potongan compose untuk service db: image postgres:alpine, environment POSTGRES_PASSWORD dari ${POSTGRES_PASSWORD} dan POSTGRES_DB dari ${POSTGRES_DB:-toko}, volumes pgdata:/var/lib/postgresql/data, lalu deklarasi volumes pgdata di level atas.",
        starter: "# potongan compose db di sini\n",
        solution:
          "services:\n  db:\n    image: postgres:alpine\n    environment:\n      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}\n      POSTGRES_DB: ${POSTGRES_DB:-toko}\n    volumes:\n      - pgdata:/var/lib/postgresql/data\nvolumes:\n  pgdata:",
        checks: [
          {
            label: "Secret dari interpolasi environment",
            pattern: "POSTGRES_PASSWORD:\\s*\\$\\{POSTGRES_PASSWORD\\}",
          },
          {
            label: "Nilai bawaan untuk nama database",
            pattern: "POSTGRES_DB:\\s*\\$\\{POSTGRES_DB:-toko\\}",
          },
          {
            label: "Data di named volume",
            pattern:
              "pgdata:/var/lib/postgresql/data[\\s\\S]*volumes:\\s+pgdata:",
          },
        ],
        hint: "docker compose down menghapus container tetapi mempertahankan volume. Tambahan --volumes menghapus data juga, gunakan hanya bila memang ingin mulai dari nol.",
        local:
          "Pindahkan password compose proyekmu ke .env, pastikan .env ada di .gitignore, lalu docker compose config untuk melihat hasil interpolasinya.",
        explain:
          "Volume untuk data, environment untuk konfigurasi, network untuk komunikasi. Tiga konsep ini menyelesaikan hampir semua kebutuhan Compose.",
      },
      points: [
        "Named volume bertahan melewati container",
        "Secret lewat .env, bukan berkas ter-commit",
        "down --volumes menghapus data, hati-hati",
      ],
    },
    {
      title: "Healthcheck dan urutan startup",
      intro: [
        "depends_on biasa hanya menunggu container db dimulai, bukan PostgreSQL siap menerima koneksi. App yang start terlalu cepat akan gagal menyambung dan mati. Healthcheck memberi tahu Compose kapan service benar-benar sehat.",
        "Untuk PostgreSQL, perintah pg_isready memeriksa kesiapan server. Untuk Redis, redis-cli ping. App memakai depends_on dengan condition service_healthy supaya start setelah keduanya sehat.",
      ],
      example: {
        lang: "yaml",
        code: 'services:\n  app:\n    build: .\n    depends_on:\n      db:\n        condition: service_healthy\n      redis:\n        condition: service_healthy\n  db:\n    image: postgres:alpine\n    environment:\n      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}\n    healthcheck:\n      test: ["CMD-SHELL", "pg_isready -U toko -d toko"]\n      interval: 5s\n      timeout: 3s\n      retries: 5\n  redis:\n    image: redis:alpine\n    healthcheck:\n      test: ["CMD", "redis-cli", "ping"]\n      interval: 5s\n      timeout: 3s\n      retries: 5',
        note: "interval, timeout, dan retries menentukan kesabaran Compose. Lima kali gagal berturut-turut berarti container ditandai unhealthy.",
      },
      exercise: {
        kind: "check",
        lang: "yaml",
        prompt:
          "Tulis potongan compose: app depends_on db dan redis dengan condition service_healthy. db memakai healthcheck test CMD-SHELL pg_isready -U toko -d toko dengan interval 5s dan retries 5. redis memakai healthcheck test CMD redis-cli ping.",
        starter: "# healthcheck dan depends_on di sini\n",
        solution:
          'services:\n  app:\n    build: .\n    depends_on:\n      db:\n        condition: service_healthy\n      redis:\n        condition: service_healthy\n  db:\n    image: postgres:alpine\n    healthcheck:\n      test: ["CMD-SHELL", "pg_isready -U toko -d toko"]\n      interval: 5s\n      timeout: 3s\n      retries: 5\n  redis:\n    image: redis:alpine\n    healthcheck:\n      test: ["CMD", "redis-cli", "ping"]\n      interval: 5s\n      timeout: 3s\n      retries: 5',
        checks: [
          {
            label: "App menunggu service sehat",
            pattern:
              "depends_on:\\s+db:\\s+condition:\\s*service_healthy\\s+redis:\\s+condition:\\s*service_healthy",
          },
          {
            label: "Healthcheck PostgreSQL pg_isready",
            pattern:
              'test:\\s*\\[\\s*\\"CMD-SHELL\\"\\s*,\\s*\\"pg_isready -U toko -d toko\\"\\s*\\]',
          },
          {
            label: "Healthcheck Redis ping",
            pattern:
              'test:\\s*\\[\\s*\\"CMD\\"\\s*,\\s*\\"redis-cli\\"\\s*,\\s*\\"ping\\"\\s*\\]',
          },
        ],
        hint: "Healthcheck bukan pengganti retry di aplikasi. Database bisa restart di tengah jalan, app tetap harus menangani koneksi putus dengan anggun.",
        local:
          "Tambahkan healthcheck ke compose proyekmu, jalankan docker compose up, dan amati status healthy di docker compose ps sebelum app start.",
        explain:
          "Urutan startup yang benar menghilangkan kelas bug gagal sambung yang muncul acak saat deploy.",
      },
      points: [
        "service_healthy menunggu kesiapan nyata",
        "pg_isready dan redis-cli ping",
        "App tetap butuh retry koneksi",
      ],
    },
    {
      title: "Debug container yang bermasalah",
      intro: [
        "Container gagal start adalah kejadian harian. Urutan debug yang tenang: docker compose ps melihat status dan kode keluar, docker compose logs membaca alasan aplikasi mati, docker compose exec masuk ke container yang berjalan untuk memeriksa environment dan konektivitas.",
        "Kesalahan paling umum: app menyambung ke localhost padahal database di service db, environment kosong, dan port host sudah dipakai program lain. Ketiganya terlihat dari log dan pemeriksaan environment.",
      ],
      example: {
        lang: "bash",
        code: "docker compose ps                 # status semua service\ndocker compose logs -f app        # ikuti log aplikasi\ndocker compose exec app sh        # masuk ke container app\ndocker compose exec app env       # periksa environment\ndocker compose exec db pg_isready # database siap?\ndocker inspect toko-api-app-1     # detail konfigurasi container",
        note: "logs -f mengikuti log secara langsung. Tekan Ctrl+C untuk berhenti mengikuti, container tetap berjalan.",
      },
      exercise: {
        kind: "check",
        lang: "bash",
        prompt:
          "Tulis urutan perintah debug: docker compose ps, docker compose logs -f app, docker compose exec app env, dan docker compose exec db pg_isready.",
        starter: "# perintah debug di sini\n",
        solution:
          "docker compose ps\ndocker compose logs -f app\ndocker compose exec app env\ndocker compose exec db pg_isready",
        checks: [
          {
            label: "Status service diperiksa",
            pattern: "docker\\s+compose\\s+ps",
          },
          {
            label: "Log aplikasi diikuti",
            pattern: "docker\\s+compose\\s+logs\\s+-f\\s+app",
          },
          {
            label: "Environment di dalam container",
            pattern: "docker\\s+compose\\s+exec\\s+app\\s+env",
          },
          {
            label: "Kesiapan database diperiksa",
            pattern: "docker\\s+compose\\s+exec\\s+db\\s+pg_isready",
          },
        ],
        hint: "Bila exec gagal karena container mati, baca logs dulu. Container yang sudah keluar tidak bisa dimasuki, tetapi lognya tetap tersimpan.",
        local:
          "Sengaja buat app gagal dengan DATABASE_URL salah, lalu temukan penyebabnya hanya memakai empat perintah ini.",
        explain:
          "Debug container adalah keterampilan membaca status, log, dan environment secara berurutan, bukan menebak.",
      },
      points: [
        "ps, logs, exec, inspect berurutan",
        "Localhost di container bukan host",
        "Log menyimpan alasan container mati",
      ],
    },
  ],
  final: {
    title: "Ujian praktik: compose toko-api siap jalan",
    intro:
      "Rakit tumpukan lengkap proyek akhir: app, PostgreSQL dengan volume dan healthcheck, Redis, dan environment dari berkas .env.",
    kind: "check",
    lang: "yaml",
    prompt:
      'Tulis compose.yaml lengkap. app: build ., ports "3000:3000", environment DATABASE_URL postgres://toko:${POSTGRES_PASSWORD}@db:5432/toko dan REDIS_URL redis://redis:6379, depends_on db dan redis condition service_healthy. db: image postgres:alpine, environment POSTGRES_USER toko, POSTGRES_PASSWORD ${POSTGRES_PASSWORD}, POSTGRES_DB toko, volumes pgdata:/var/lib/postgresql/data, healthcheck pg_isready -U toko -d toko. redis: image redis:alpine, healthcheck redis-cli ping. Deklarasi volumes pgdata di level atas.',
    starter: "# compose.yaml lengkap di sini\n",
    solution:
      'services:\n  app:\n    build: .\n    ports:\n      - "3000:3000"\n    environment:\n      DATABASE_URL: postgres://toko:${POSTGRES_PASSWORD}@db:5432/toko\n      REDIS_URL: redis://redis:6379\n    depends_on:\n      db:\n        condition: service_healthy\n      redis:\n        condition: service_healthy\n  db:\n    image: postgres:alpine\n    environment:\n      POSTGRES_USER: toko\n      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}\n      POSTGRES_DB: toko\n    volumes:\n      - pgdata:/var/lib/postgresql/data\n    healthcheck:\n      test: ["CMD-SHELL", "pg_isready -U toko -d toko"]\n      interval: 5s\n      timeout: 3s\n      retries: 5\n  redis:\n    image: redis:alpine\n    healthcheck:\n      test: ["CMD", "redis-cli", "ping"]\n      interval: 5s\n      timeout: 3s\n      retries: 5\nvolumes:\n  pgdata:',
    checks: [
      {
        label: "App dengan environment antar service",
        pattern:
          "DATABASE_URL:\\s*postgres://toko:\\$\\{POSTGRES_PASSWORD\\}@db:5432/toko[\\s\\S]*REDIS_URL:\\s*redis://redis:6379",
      },
      {
        label: "App menunggu db dan redis sehat",
        pattern:
          "depends_on:\\s+db:\\s+condition:\\s*service_healthy\\s+redis:\\s+condition:\\s*service_healthy",
      },
      {
        label: "Database bervolume dan berhealthcheck",
        pattern:
          "pgdata:/var/lib/postgresql/data[\\s\\S]*pg_isready -U toko -d toko",
      },
      {
        label: "Redis berhealthcheck dan volume terdeklarasi",
        pattern: 'redis-cli\\"\\s*,\\s*\\"ping\\"[\\s\\S]*volumes:\\s+pgdata:',
      },
    ],
    hint: "Satu berkas ini menjalankan seluruh proyek akhir di komputer mana pun yang punya Docker. Itulah nilai portofolionya.",
    local:
      "Taruh compose.yaml ini di proyek toko-api, jalankan docker compose up --build dari clone bersih, dan buktikan API menjawab. Tulis perintah itu di README.",
    explain:
      "Kamu bisa mengemas aplikasi, database, dan cache menjadi satu tumpukan yang jalan di mana pun. Berikutnya CI/CD akan membangun dan mengujinya otomatis.",
  },
}
