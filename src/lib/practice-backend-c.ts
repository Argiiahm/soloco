import type { BackendPracticeSpec } from "./practice"
import { beSesi, isi, pilih, tandai, term, urut } from "./practice-build"

/* Fase Praktik Backend 1 (bagian C): HTTP API dengan Gin, Database
   dengan Go, Auth dan Keamanan API Go. */

export const PRACTICE_BACKEND_C: Record<string, BackendPracticeSpec[]> = {
  "go-gin-api": [
    beSesi(
      "Route sehat pertama",
      "API Gin baru harus punya endpoint GET /sehat yang membalas JSON status ok agar pemantau tahu server hidup.",
      "Kamu bisa membuat router Gin, route, dan menjalankan server.",
      [
        isi(
          "Susun route-nya",
          "Pilih potongan Gin untuk endpoint sehat.",
          [
            {
              label: "Router",
              terima: ["r := gin.Default()"],
              opsi: ["r := gin.Default()", "r := gin.NewRouter()"],
            },
            {
              label: "Route sehat",
              terima: ['r.GET("/sehat", func(c *gin.Context) {'],
              opsi: [
                'r.GET("/sehat", func(c *gin.Context) {',
                'r.Route("GET /sehat")',
              ],
            },
            {
              label: "Balas JSON ok",
              terima: ['c.JSON(http.StatusOK, gin.H{"status": "ok"})'],
              opsi: [
                'c.JSON(http.StatusOK, gin.H{"status": "ok"})',
                'fmt.Println("ok")',
              ],
            },
          ],
          '{0}\n{1}\n  {2}\n})\nr.Run(":8080")',
          [
            "gin.Default memberi router dengan logger dan recovery.",
            "c.JSON membalas status dan body JSON.",
          ],
          "Router Gin memetakan method dan path ke handler yang membalas JSON.",
          'GET /sehat membalas 200 {"status":"ok"}.'
        ),
        term(
          "Uji endpoint sehat",
          "Server jalan di port 8080. Ketik curl untuk menguji endpoint sehat lokal.",
          "$ (server Gin berjalan di :8080)",
          ["^curl\\s+(http://)?(localhost|127\\.0\\.0\\.1):8080/sehat$"],
          [
            "curl ke localhost port 8080 path /sehat.",
            "curl http://localhost:8080/sehat",
          ],
          "curl menguji endpoint lokal sebelum aplikasi client disambungkan.",
          'Terminal menampilkan {"status":"ok"}.'
        ),
      ],
      "Gin mempercepat API Go: router, handler, dan JSON dalam beberapa baris."
    ),
    beSesi(
      "Param dan query pengguna",
      "Detail pengguna diambil dari /pengguna/:id, daftar pengguna bisa disaring lewat query peran. Keduanya harus dibaca dengan cara yang benar.",
      "Kamu bisa membaca path param dengan c.Param dan query dengan c.Query.",
      [
        isi(
          "Baca param dan query",
          "Pilih cara Gin membaca id dan peran.",
          [
            {
              label: "Route detail",
              terima: ['r.GET("/pengguna/:id", func(c *gin.Context) {'],
              opsi: [
                'r.GET("/pengguna/:id", func(c *gin.Context) {',
                'r.GET("/pengguna/id", func(c *gin.Context) {',
              ],
            },
            {
              label: "Ambil id",
              terima: ['id := c.Param("id")'],
              opsi: ['id := c.Param("id")', 'id := c.Query("id")'],
            },
            {
              label: "Ambil peran",
              terima: ['peran := c.Query("peran")'],
              opsi: ['peran := c.Query("peran")', 'peran := c.Param("peran")'],
            },
          ],
          '{0}\n  {1}\n  c.JSON(http.StatusOK, gin.H{"id": id})\n})\n// daftar: {2}',
          [
            "Tanda :id di route adalah path param.",
            "Query dibaca c.Query, param dibaca c.Param.",
          ],
          "Path param mengidentifikasi resource, query menyaring daftar.",
          "Detail dan daftar pengguna membaca masukan dengan benar."
        ),
        pilih(
          "Id bukan angka",
          "Pengguna membuka /pengguna/abc padahal id seharusnya angka. Balasan yang benar?",
          [
            [
              "400 Bad Request karena id tidak valid, setelah ParseInt gagal",
              true,
              "Benar. Masukan tidak valid adalah kesalahan client.",
            ],
            [
              "500 karena server bingung",
              false,
              "Belum tepat. Ini kesalahan masukan, bukan server.",
            ],
            [
              "200 dengan data kosong",
              false,
              "Belum tepat. Id rusak harus ditolak jelas.",
            ],
          ],
          [
            "Salah siapa id bukan angka?",
            "Client mengirim masukan tidak valid: 400.",
          ],
          "Validasi param di awal handler memberi error yang jujur dan murah.",
          "Request id rusak dibalas 400."
        ),
      ],
      "c.Param dan c.Query adalah pintu masuk data URL di Gin."
    ),
    beSesi(
      "Binding dan validasi JSON",
      "Pendaftaran pengguna menerima JSON nama dan email. Keduanya wajib, email harus berformat benar, dan JSON rusak harus ditolak 400.",
      "Kamu bisa memakai struct tag binding dan ShouldBindJSON.",
      [
        isi(
          "Susun binding-nya",
          "Pilih tag dan pemanggilan binding yang benar.",
          [
            {
              label: "Field nama wajib",
              terima: ['Nama string `json:"nama" binding:"required"`'],
              opsi: [
                'Nama string `json:"nama" binding:"required"`',
                "Nama string",
              ],
            },
            {
              label: "Field email wajib berformat",
              terima: ['Email string `json:"email" binding:"required,email"`'],
              opsi: [
                'Email string `json:"email" binding:"required,email"`',
                'Email string `json:"email"`',
              ],
            },
            {
              label: "Bind body",
              terima: ["if err := c.ShouldBindJSON(&req); err != nil {"],
              opsi: [
                "if err := c.ShouldBindJSON(&req); err != nil {",
                "c.BindJSON(req)",
              ],
            },
          ],
          'type BuatPengguna struct {\n  {0}\n  {1}\n}\nvar req BuatPengguna\n{2}\n  c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})\n  return\n}',
          [
            "Tag binding menyatakan aturan validasi.",
            "ShouldBindJSON mengembalikan error yang kamu tangani sendiri.",
          ],
          "Binding Gin membaca JSON sekaligus memvalidasi aturan di struct tag.",
          "JSON tidak valid dibalas 400, yang valid lanjut diproses."
        ),
        tandai(
          "Body yang ditolak validasi",
          "Tandai body pendaftaran yang gagal binding nama wajib dan email valid.",
          ["Body", "Keterangan"],
          [
            ['{"email": "budi@contoh.id"}', "nama kosong"],
            ['{"nama": "Budi", "email": "bukan-email"}', "email rusak"],
            ['{"nama": "Budi", "email": "budi@contoh.id"}', "lengkap valid"],
          ],
          [0, 1],
          [
            "required dan email adalah aturannya.",
            "Body lengkap dengan email benar lolos.",
          ],
          "Validasi di pintu masuk menolak data buruk sebelum menyentuh logika bisnis.",
          "Hanya pendaftaran valid yang tersimpan."
        ),
      ],
      "Binding dan validasi Gin menjaga handler hanya menerima data berbentuk benar."
    ),
    beSesi(
      "Middleware hanya admin",
      "Endpoint hapus produk hanya untuk admin. Middleware memeriksa header X-Peran dan menghentikan request bukan admin dengan 403.",
      "Kamu bisa menulis middleware Gin dengan Abort dan Next.",
      [
        isi(
          "Susun middleware-nya",
          "Pilih potongan middleware hanyaAdmin.",
          [
            {
              label: "Baca header peran",
              terima: ['if c.GetHeader("X-Peran") != "admin" {'],
              opsi: [
                'if c.GetHeader("X-Peran") != "admin" {',
                'if c.Query("peran") != "admin" {',
              ],
            },
            {
              label: "Hentikan bukan admin",
              terima: [
                'c.AbortWithStatusJSON(http.StatusForbidden, gin.H{"error": "khusus admin"})',
              ],
              opsi: [
                'c.AbortWithStatusJSON(http.StatusForbidden, gin.H{"error": "khusus admin"})',
                "c.JSON(http.StatusOK, gin.H{})",
              ],
            },
            {
              label: "Lanjutkan admin",
              terima: ["c.Next()"],
              opsi: ["c.Next()", "c.Abort()"],
            },
          ],
          "func hanyaAdmin(c *gin.Context) {\n  {0}\n    {1}\n    return\n  }\n  {2}\n}",
          [
            "Header dibaca dengan GetHeader.",
            "Abort menghentikan rantai, Next melanjutkannya.",
          ],
          "Middleware adalah penjaga sebelum handler: lolos lanjut, gagal berhenti.",
          "Bukan admin dibalas 403, admin mencapai handler."
        ),
        urut(
          "Rantai request Gin",
          "Urutkan perjalanan request melewati middleware menuju handler.",
          [
            "Request masuk ke router Gin",
            "Middleware memeriksa peran",
            "c.Next() meneruskan ke handler",
            "Handler menjalankan logika dan membalas JSON",
          ],
          [
            "Middleware berjalan sebelum handler.",
            "Next adalah jembatan ke handler.",
          ],
          "Rantai Gin berjalan berurutan: router, middleware, handler, response.",
          "Request terproteksi melewati penjaga sebelum diproses."
        ),
      ],
      "Middleware memusatkan penjagaan lintas endpoint: auth, peran, logging."
    ),
    beSesi(
      "Grup route /api/v1",
      "Semua endpoint produk tinggal di bawah /api/v1. Grup route mencegah pengulangan prefix di tiap route.",
      "Kamu bisa memakai r.Group untuk prefix dan middleware bersama.",
      [
        isi(
          "Susun grup-nya",
          "Pilih potongan grup v1 dan route produk di dalamnya.",
          [
            {
              label: "Grup v1",
              terima: ['v1 := r.Group("/api/v1")'],
              opsi: ['v1 := r.Group("/api/v1")', 'v1 := r.Group("v1")'],
            },
            {
              label: "Daftar produk",
              terima: ['v1.GET("/produk", daftarProduk)'],
              opsi: [
                'v1.GET("/produk", daftarProduk)',
                'r.GET("/produk", daftarProduk)',
              ],
            },
            {
              label: "Buat produk",
              terima: ['v1.POST("/produk", buatProduk)'],
              opsi: [
                'v1.POST("/produk", buatProduk)',
                'v1.GET("/buat-produk", buatProduk)',
              ],
            },
          ],
          "{0}\n{1}\n{2}",
          [
            "Prefix grup menempel ke semua route di dalamnya.",
            "Route didaftarkan ke v1, bukan r.",
          ],
          "Group memberi prefix dan middleware bersama untuk sekumpulan route.",
          "Endpoint hidup di /api/v1/produk untuk GET dan POST."
        ),
        pilih(
          "Middleware per grup",
          "Semua endpoint v1 butuh login, tetapi /sehat tidak. Cara paling rapi?",
          [
            [
              "Pasang middleware auth pada grup v1 saja, /sehat di luar grup tetap terbuka",
              true,
              "Benar. Grup adalah batas penerapan middleware.",
            ],
            [
              "Periksa login manual di tiap handler",
              false,
              "Belum tepat. Pengulangan mudah terlewat satu endpoint.",
            ],
            [
              "Pasang auth global termasuk /sehat",
              false,
              "Belum tepat. Pemantau kesehatan tidak punya token.",
            ],
          ],
          [
            "Grup bisa membawa middleware sendiri.",
            "Batas grup menentukan siapa yang dijaga.",
          ],
          "Middleware grup menjaga sekumpulan route tanpa mengulang kode.",
          "v1 terproteksi, /sehat tetap bisa dipantau."
        ),
      ],
      "Grouping route menjaga API berversi rapi dan middleware terarah."
    ),
    beSesi(
      "Error response konsisten di Gin",
      'Handler Gin membalas error dengan bentuk berbeda-beda. Satu function balasError menyamakan bentuk {"error": pesan} untuk semua.',
      "Kamu bisa membuat helper error dan memakainya di handler.",
      [
        isi(
          "Susun helper-nya",
          "Pilih potongan function balasError dan pemakaiannya.",
          [
            {
              label: "Tanda tangan helper",
              terima: [
                "func balasError(c *gin.Context, status int, pesan string) {",
              ],
              opsi: [
                "func balasError(c *gin.Context, status int, pesan string) {",
                "func balasError(pesan string) {",
              ],
            },
            {
              label: "Bentuk error",
              terima: ['c.JSON(status, gin.H{"error": pesan})'],
              opsi: [
                'c.JSON(status, gin.H{"error": pesan})',
                "c.String(status, pesan)",
              ],
            },
            {
              label: "Pakai untuk tidak ditemukan",
              terima: [
                'balasError(c, http.StatusNotFound, "produk tidak ditemukan")',
              ],
              opsi: [
                'balasError(c, http.StatusNotFound, "produk tidak ditemukan")',
                'c.JSON(200, gin.H{"error": "hilang"})',
              ],
            },
          ],
          "{0}\n  {1}\n}\n// di handler:\n{2}",
          [
            "Helper menerima context, status, dan pesan.",
            "Semua error berbentuk objek error yang sama.",
          ],
          "Satu helper error menjamin bentuk response gagal yang konsisten.",
          "Client membaca error dari satu bentuk di semua endpoint."
        ),
        tandai(
          "Status error yang tepat",
          "Tandai pasangan kejadian dan status yang benar.",
          ["Kejadian", "Status"],
          [
            ["Produk tidak ada", "404"],
            ["JSON rusak", "400"],
            ["Belum login", "401"],
            ["Produk berhasil dibuat", "404"],
          ],
          [0, 1, 2],
          [
            "Tidak ada 404, rusak 400, belum login 401.",
            "Berhasil dibuat bukan 404.",
          ],
          "Status error yang tepat memberi tahu client jenis kegagalannya.",
          "Error API terbaca jelas oleh client dan pemantau."
        ),
      ],
      "Konsistensi error sama pentingnya dengan konsistensi response sukses."
    ),
    beSesi(
      "Struktur proyek Gin rapi",
      "Proyek Gin membesar: handler produk dipindah ke internal/produk, main.go hanya merakit router dan menjalankan server.",
      "Kamu bisa memisahkan package handler dari main.",
      [
        isi(
          "Susun dua berkasnya",
          "Pilih potongan berkas handler dan main.",
          [
            {
              label: "Package handler",
              terima: ["package produk"],
              opsi: ["package produk", "package main"],
            },
            {
              label: "Handler diekspor",
              terima: ["func Daftar(c *gin.Context) {"],
              opsi: [
                "func Daftar(c *gin.Context) {",
                "func daftar(c *gin.Context) {",
              ],
            },
            {
              label: "Daftarkan di main",
              terima: ['r.GET("/produk", produk.Daftar)'],
              opsi: [
                'r.GET("/produk", produk.Daftar)',
                'r.GET("/produk", Daftar)',
              ],
            },
          ],
          '// internal/produk/handler.go\n{0}\n{1}\n  c.JSON(http.StatusOK, gin.H{"data": []string{}})\n}\n// main.go\n{2}',
          [
            "Nama package mengikuti foldernya.",
            "Huruf besar agar handler bisa dipakai main.",
          ],
          "Struktur package memisahkan tanggung jawab: handler di internal, perakitan di main.",
          "Proyek terorganisasi dan mudah ditambah fitur."
        ),
        pilih(
          "Semua di main.go",
          "Semua handler, query, dan konfigurasi menumpuk di main.go 2000 baris. Risiko utamanya?",
          [
            [
              "Sulit dirawat dan diuji; pisahkan per fitur ke package internal",
              true,
              "Benar. Batas package adalah batas tanggung jawab.",
            ],
            [
              "Program berjalan lebih lambat",
              false,
              "Belum tepat. Masalahnya perawatan, bukan kecepatan.",
            ],
            [
              "Go menolak berkas besar",
              false,
              "Belum tepat. Go mengompilasi, manusia yang kesulitan.",
            ],
          ],
          [
            "Siapa yang membaca kode ini enam bulan lagi?",
            "Struktur per fitur memudahkan perubahan dan pengujian.",
          ],
          "Struktur proyek yang rapi adalah investasi perawatan jangka panjang.",
          "Fitur produk terisolasi di package-nya sendiri."
        ),
      ],
      "Package per fitur membuat proyek Gin tumbuh tanpa menjadi bola lumpur."
    ),
    beSesi(
      "CRUD produk di memori",
      "Sebelum database, CRUD produk berjalan di memori: GET membalas semua, POST binding JSON lalu menambah produk dengan id baru.",
      "Kamu bisa menggabungkan route, binding, dan penyimpanan slice.",
      [
        urut(
          "Alur POST produk",
          "Urutkan handler buat produk dari request sampai response.",
          [
            "Binding JSON ke struct produk",
            "Validasi gagal dibalas 400",
            "Beri id baru dan append ke slice",
            "Balas 201 berisi produk yang dibuat",
          ],
          [
            "Data divalidasi sebelum disimpan.",
            "201 membalas resource yang baru lahir.",
          ],
          "Handler CRUD mengikuti pola bind, validasi, simpan, balas status tepat.",
          "Produk baru tersimpan di memori dan dibalas 201."
        ),
        pilih(
          "Data hilang saat restart",
          "Produk di slice hilang setiap server restart. Kapan ini jadi masalah?",
          [
            [
              "Saat data harus bertahan dan dipakai banyak instance; pindah ke database",
              true,
              "Benar. Memori proses bersifat sementara.",
            ],
            [
              "Tidak pernah, slice cukup selamanya",
              false,
              "Belum tepat. Restart dan skala horizontal membutuhkannya persisten.",
            ],
            [
              "Sejak awal untuk belajar CRUD",
              false,
              "Belum tepat. Di memori cocok untuk belajar pola handler.",
            ],
          ],
          [
            "Apa yang terjadi pada slice saat proses mati?",
            "Data memori hilang bersama proses.",
          ],
          "Penyimpanan memori untuk belajar pola; database untuk data sungguhan.",
          "CRUD siap dipindah ke repository database."
        ),
      ],
      "CRUD di memori mengajarkan pola handler sebelum kompleksitas database masuk."
    ),
  ],
  "go-database": [
    beSesi(
      "Koneksi PostgreSQL dari Go",
      "API Go membuka koneksi PostgreSQL lewat driver pgx dan DATABASE_URL dari environment, lalu memastikan koneksi hidup dengan Ping.",
      "Kamu bisa membuka sql.DB dan memverifikasinya.",
      [
        isi(
          "Susun koneksinya",
          "Pilih potongan bukaDB yang benar.",
          [
            {
              label: "Buka koneksi pgx",
              terima: ['db, err := sql.Open("pgx", os.Getenv("DATABASE_URL"))'],
              opsi: [
                'db, err := sql.Open("pgx", os.Getenv("DATABASE_URL"))',
                'db := sql.Open("postgres", "password123")',
              ],
            },
            {
              label: "Periksa error buka",
              terima: ["if err != nil { return nil, err }"],
              opsi: ["if err != nil { return nil, err }", "// abaikan error"],
            },
            {
              label: "Pastikan hidup",
              terima: ["if err := db.Ping(); err != nil { return nil, err }"],
              opsi: [
                "if err := db.Ping(); err != nil { return nil, err }",
                "db.Ping() tanpa periksa",
              ],
            },
          ],
          "func bukaDB() (*sql.DB, error) {\n  {0}\n  {1}\n  {2}\n  return db, nil\n}",
          [
            "URL koneksi dari environment, bukan tertanam di kode.",
            "sql.Open belum tentu tersambung; Ping membuktikannya.",
          ],
          "database/sql dengan driver pgx membuka pool koneksi yang diverifikasi Ping.",
          "API terhubung ke PostgreSQL dan gagal cepat bila URL salah."
        ),
        pilih(
          "Password di kode",
          "DATABASE_URL berisi password ditulis langsung di main.go dan ter-commit. Tindakan benar?",
          [
            [
              "Pindah ke environment variable dan ganti password yang sudah bocor di riwayat Git",
              true,
              "Benar. Secret di kode adalah secret bocor.",
            ],
            [
              "Biarkan, hanya tim yang membaca repo",
              false,
              "Belum tepat. Repo bisa tersebar dan riwayat menyimpan secret.",
            ],
            [
              "Samarkan dengan komentar",
              false,
              "Belum tepat. Komentar tidak menyembunyikan nilai.",
            ],
          ],
          [
            "Di mana secret seharusnya tinggal?",
            "Di environment, dan yang bocor harus dirotasi.",
          ],
          "Konfigurasi rahasia datang dari environment, bukan dari kode sumber.",
          "Koneksi memakai DATABASE_URL dari environment."
        ),
      ],
      "Koneksi database yang sehat dimulai dari konfigurasi environment dan verifikasi Ping."
    ),
    beSesi(
      "Query berparameter anti injeksi",
      "Mencari nama produk berdasarkan id dari pengguna. Id tidak boleh ditempel ke string SQL; placeholder $1 menjaga query tetap aman.",
      "Kamu bisa memakai QueryRowContext dengan parameter.",
      [
        isi(
          "Susun query aman",
          "Pilih potongan query berparameter.",
          [
            {
              label: "Query dengan placeholder",
              terima: [
                'db.QueryRowContext(ctx, "SELECT nama FROM produk WHERE id = $1", id)',
              ],
              opsi: [
                'db.QueryRowContext(ctx, "SELECT nama FROM produk WHERE id = $1", id)',
                'db.QueryRowContext(ctx, "SELECT nama FROM produk WHERE id = " + id)',
              ],
            },
            {
              label: "Baca hasil",
              terima: ["err := row.Scan(&nama)"],
              opsi: ["err := row.Scan(&nama)", "nama := row"],
            },
          ],
          "row := {0}\nvar nama string\n{1}",
          [
            "$1 adalah placeholder parameter PostgreSQL.",
            "Scan menyalin kolom ke variabel lewat pointer.",
          ],
          "Parameter terpisah dari teks SQL sehingga masukan tidak bisa mengubah query.",
          "Nama produk terbaca tanpa celah SQL injection."
        ),
        tandai(
          "Query yang bisa diinjeksi",
          "Tandai query yang menempel masukan pengguna ke string SQL.",
          ["Query", "Keterangan"],
          [
            [
              '"SELECT * FROM pengguna WHERE email = \'" + email + "\'"',
              "tempel string",
            ],
            [
              'fmt.Sprintf("SELECT * FROM produk WHERE id = %s", id)',
              "format string",
            ],
            ['"SELECT * FROM produk WHERE id = $1", id', "parameter"],
          ],
          [0, 1],
          [
            "Menempel dan memformat masukan ke SQL berbahaya.",
            "Placeholder $1 adalah cara aman.",
          ],
          "SQL injection lahir dari masukan yang menjadi bagian teks query.",
          "Semua query memakai parameter."
        ),
      ],
      "Query berparameter adalah pertahanan utama melawan SQL injection."
    ),
    beSesi(
      "Repository produk",
      "Akses data produk dipusatkan di ProdukRepo: Buat memakai INSERT RETURNING id, Hapus memakai DELETE berparameter.",
      "Kamu bisa menyusun pola repository dengan method Buat dan Hapus.",
      [
        isi(
          "Susun repository-nya",
          "Pilih potongan method Buat dan Hapus.",
          [
            {
              label: "Insert dan ambil id",
              terima: [
                "INSERT INTO produk (nama, harga) VALUES ($1, $2) RETURNING id",
              ],
              opsi: [
                "INSERT INTO produk (nama, harga) VALUES ($1, $2) RETURNING id",
                "INSERT INTO produk VALUES (nama, harga)",
              ],
            },
            {
              label: "Scan id baru",
              terima: ["err := row.Scan(&id)"],
              opsi: ["err := row.Scan(&id)", "id := row"],
            },
            {
              label: "Hapus berparameter",
              terima: ["DELETE FROM produk WHERE id = $1"],
              opsi: ["DELETE FROM produk WHERE id = $1", "DELETE FROM produk"],
            },
          ],
          'func (r *ProdukRepo) Buat(ctx context.Context, p Produk) (int64, error) {\n  row := r.db.QueryRowContext(ctx, "{0}", p.Nama, p.Harga)\n  var id int64\n  {1}\n  return id, err\n}\n// Hapus: {2}',
          [
            "RETURNING id mengembalikan id yang baru dibuat.",
            "DELETE selalu dibatasi WHERE berparameter.",
          ],
          "Repository memusatkan SQL satu entitas di satu tempat yang bisa diuji.",
          "Handler memanggil repo tanpa menulis SQL sendiri."
        ),
        pilih(
          "SQL tersebar di handler",
          "Query produk ditulis di lima handler berbeda dengan bentuk tidak sama. Manfaat repository?",
          [
            [
              "Satu tempat akses data yang konsisten, mudah diubah dan diuji dengan mock",
              true,
              "Benar. Handler fokus ke HTTP, repo fokus ke data.",
            ],
            [
              "Tidak ada manfaat, SQL di handler lebih cepat",
              false,
              "Belum tepat. Kecepatan sama, perawatan jauh berbeda.",
            ],
            [
              "Repository membuat query otomatis aman",
              false,
              "Belum tepat. Keamanan tetap dari parameter, repo soal organisasi.",
            ],
          ],
          [
            "Berapa tempat yang harus diubah saat skema berubah?",
            "Satu repository, bukan lima handler.",
          ],
          "Pola repository memisahkan urusan HTTP dari urusan database.",
          "Akses produk terpusat di ProdukRepo."
        ),
      ],
      "Repository adalah batas rapi antara handler HTTP dan database."
    ),
    beSesi(
      "Produk tidak ditemukan",
      "Mengambil produk id yang tidak ada menghasilkan sql.ErrNoRows. Repository mengubahnya menjadi sentinel ErrProdukTidakAda agar handler membalas 404.",
      "Kamu bisa menangani ErrNoRows dengan errors.Is.",
      [
        isi(
          "Susun penanganan kosong",
          "Pilih potongan sentinel dan pemeriksaannya.",
          [
            {
              label: "Sentinel tidak ada",
              terima: [
                'var ErrProdukTidakAda = errors.New("produk tidak ditemukan")',
              ],
              opsi: [
                'var ErrProdukTidakAda = errors.New("produk tidak ditemukan")',
                "const ErrProdukTidakAda = 404",
              ],
            },
            {
              label: "Kenali ErrNoRows",
              terima: ["if errors.Is(err, sql.ErrNoRows) {"],
              opsi: [
                "if errors.Is(err, sql.ErrNoRows) {",
                'if err.Error() == "no rows" {',
              ],
            },
            {
              label: "Kembalikan sentinel",
              terima: ["return Produk{}, ErrProdukTidakAda"],
              opsi: [
                "return Produk{}, ErrProdukTidakAda",
                "return Produk{}, nil",
              ],
            },
          ],
          "{0}\n// di Ambil:\n{1}\n  {2}\n}",
          [
            "ErrNoRows adalah sinyal baris kosong dari database/sql.",
            "Sentinel domain membuat handler tidak bergantung detail SQL.",
          ],
          "ErrNoRows diterjemahkan menjadi error domain yang dikenali handler sebagai 404.",
          "Produk hilang dibalas 404, bukan 500."
        ),
        pilih(
          "Semua error jadi 500",
          "Produk tidak ada dibalas 500 Internal Server Error. Dampaknya?",
          [
            [
              "Client dan pemantau mengira server rusak padahal resource memang tidak ada; balas 404",
              true,
              "Benar. Status harus mencerminkan jenis kegagalan.",
            ],
            [
              "Tidak berdampak selama body jelas",
              false,
              "Belum tepat. Alarm pemantau ikut berbunyi palsu.",
            ],
            [
              "500 membuat client mencoba lagi dengan benar",
              false,
              "Belum tepat. Mencoba lagi tidak akan menemukan produk hilang.",
            ],
          ],
          [
            "Salah siapa produk tidak ada?",
            "Bukan server: resource tidak ditemukan, 404.",
          ],
          "Membedakan tidak ditemukan dari error server menjaga status tetap jujur.",
          "Handler membalas 404 untuk produk hilang."
        ),
      ],
      "ErrNoRows adalah kejadian normal yang diterjemahkan menjadi 404."
    ),
    beSesi(
      "Transaksi buat pesanan",
      "Membuat pesanan mengurangi stok dan mencatat pesanan. Keduanya harus berhasil bersama atau batal bersama.",
      "Kamu bisa memakai BeginTx, Commit, dan Rollback tertunda.",
      [
        urut(
          "Alur transaksi",
          "Urutkan transaksi pembuatan pesanan yang aman.",
          [
            "tx, err := db.BeginTx(ctx, nil)",
            "defer tx.Rollback()",
            "Kurangi stok dan insert pesanan lewat tx",
            "tx.Commit()",
          ],
          [
            "Rollback tertunda menjadi pengaman bila commit tidak tercapai.",
            "Semua query memakai tx yang sama.",
          ],
          "Transaksi menjamin semua perubahan berhasil bersama atau tidak sama sekali.",
          "Stok dan pesanan selalu konsisten."
        ),
        pilih(
          "Query di luar transaksi",
          "Insert pesanan memakai db, pengurangan stok memakai tx. Apa yang rusak?",
          [
            [
              "Insert tidak ikut batal saat transaksi rollback, data menjadi tidak konsisten; semua harus lewat tx",
              true,
              "Benar. Satu transaksi, satu jalur query.",
            ],
            [
              "Tidak rusak, db dan tx sama saja",
              false,
              "Belum tepat. Query db berada di luar transaksi.",
            ],
            [
              "Hanya lebih lambat",
              false,
              "Belum tepat. Masalahnya konsistensi data.",
            ],
          ],
          ["Query mana yang ikut rollback?", "Hanya yang dijalankan lewat tx."],
          "Semua langkah satu kesatuan kerja harus memakai transaksi yang sama.",
          "Pesanan dan stok berubah atomik."
        ),
      ],
      "Transaksi menjaga data yang berubah bersama tetap konsisten."
    ),
    beSesi(
      "Migrasi tercatat",
      "Skema database berubah lewat migrasi yang tercatat di tabel schema_migrations agar tidak dijalankan dua kali dan urutannya jelas.",
      "Kamu bisa membuat tabel pencatat dan memeriksa migrasi yang sudah jalan.",
      [
        isi(
          "Susun pencatat migrasi",
          "Pilih potongan function migrasi sederhana.",
          [
            {
              label: "Tabel pencatat",
              terima: [
                "CREATE TABLE IF NOT EXISTS schema_migrations (nama TEXT PRIMARY KEY)",
              ],
              opsi: [
                "CREATE TABLE IF NOT EXISTS schema_migrations (nama TEXT PRIMARY KEY)",
                "CREATE TABLE migrasi (isi TEXT)",
              ],
            },
            {
              label: "Catat migrasi selesai",
              terima: ["INSERT INTO schema_migrations (nama) VALUES ($1)"],
              opsi: [
                "INSERT INTO schema_migrations (nama) VALUES ($1)",
                "DELETE FROM schema_migrations",
              ],
            },
          ],
          "{0};\n// setelah migrasi jalan:\n{1}",
          [
            "IF NOT EXISTS membuat pembuatan tabel aman diulang.",
            "Nama migrasi dicatat setelah berhasil.",
          ],
          "Migrasi tercatat membuat perubahan skema berurutan dan tidak berulang.",
          "Skema semua lingkungan berubah dengan cara yang sama."
        ),
        pilih(
          "Ubah skema manual di produksi",
          "Kolom ditambah manual lewat psql di produksi tanpa catatan. Risiko berikutnya?",
          [
            [
              "Lingkungan lain tidak punya kolom itu dan tidak ada yang tahu urutan perubahannya; pakai migrasi tercatat",
              true,
              "Benar. Skema harus bisa direproduksi dari kode.",
            ],
            [
              "Tidak ada risiko selama aplikasi jalan",
              false,
              "Belum tepat. Deploy berikutnya bisa gagal di lingkungan lain.",
            ],
            [
              "Manual lebih cepat jadi lebih baik",
              false,
              "Belum tepat. Kecepatan sesaat dibayar kekacauan skema.",
            ],
          ],
          [
            "Bisakah skema produksi dibuat ulang dari nol?",
            "Migrasi tercatat membuat jawabannya ya.",
          ],
          "Perubahan skema adalah kode: berurutan, tercatat, bisa diulang di mana saja.",
          "Semua lingkungan mengikuti migrasi yang sama."
        ),
      ],
      "Migrasi tercatat mengubah skema secara berurutan dan dapat direproduksi."
    ),
    beSesi(
      "Pool koneksi yang sehat",
      "API ramai membuka koneksi tanpa batas sampai database menolak. Pool diatur: maksimal 25 terbuka, 5 menganggur, umur koneksi 30 menit.",
      "Kamu bisa mengatur SetMaxOpenConns, SetMaxIdleConns, dan SetConnMaxLifetime.",
      [
        isi(
          "Atur pool-nya",
          "Pilih pengaturan pool yang sehat.",
          [
            {
              label: "Maksimal terbuka",
              terima: ["db.SetMaxOpenConns(25)"],
              opsi: ["db.SetMaxOpenConns(25)", "db.SetMaxOpenConns(0)"],
            },
            {
              label: "Maksimal menganggur",
              terima: ["db.SetMaxIdleConns(5)"],
              opsi: ["db.SetMaxIdleConns(5)", "db.SetMaxIdleConns(100)"],
            },
            {
              label: "Umur koneksi",
              terima: ["db.SetConnMaxLifetime(30 * time.Minute)"],
              opsi: [
                "db.SetConnMaxLifetime(30 * time.Minute)",
                "db.SetConnMaxLifetime(0)",
              ],
            },
          ],
          "{0}\n{1}\n{2}",
          [
            "Batas terbuka melindungi database dari serbuan koneksi.",
            "Umur maksimum menyegarkan koneksi secara berkala.",
          ],
          "Pool membatasi dan mendaur ulang koneksi agar database tidak kewalahan.",
          "API ramai tetap stabil di bawah batas koneksi."
        ),
        pilih(
          "Pool tanpa batas",
          "SetMaxOpenConns dibiarkan 0 alias tanpa batas saat trafik melonjak. Akibatnya?",
          [
            [
              "Koneksi membanjiri database sampai ditolak dan semua request gagal; beri batas yang sehat",
              true,
              "Benar. Antrean di aplikasi lebih baik daripada database tumbang.",
            ],
            [
              "Semakin banyak koneksi semakin cepat",
              false,
              "Belum tepat. Database punya batas sumber daya.",
            ],
            [
              "Go membatasi otomatis sesuai CPU",
              false,
              "Belum tepat. Tanpa batas berarti benar-benar tanpa batas.",
            ],
          ],
          [
            "Sumber daya apa yang habis di database?",
            "Koneksi dan memori per koneksi.",
          ],
          "Batas pool adalah katup pengaman antara aplikasi dan database.",
          "Lonjakan trafik mengantre rapi di pool."
        ),
      ],
      "Connection pool yang diatur menjaga database tetap bernapas saat ramai."
    ),
    beSesi(
      "Handler memakai repository",
      "Handler ambilProduk membaca id dari URL, memanggil repository, dan menerjemahkan hasilnya: id rusak 400, tidak ada 404, sukses 200.",
      "Kamu bisa merangkai handler Gin dengan repository dan sentinel error.",
      [
        urut(
          "Alur handler ambil produk",
          "Urutkan langkah handler dari param sampai response.",
          [
            'ParseInt c.Param("id"), gagal dibalas 400',
            "repo.Ambil(ctx, id)",
            "ErrProdukTidakAda dibalas 404",
            "Sukses dibalas 200 berisi produk",
          ],
          [
            "Validasi masukan sebelum menyentuh database.",
            "Sentinel error diterjemahkan menjadi status.",
          ],
          "Handler menerjemahkan HTTP ke repository dan error domain ke status.",
          "Endpoint produk membalas status yang tepat untuk tiap hasil."
        ),
        isi(
          "Terjemahkan error-nya",
          "Pilih pemetaan error repository ke status HTTP.",
          [
            {
              label: "Produk tidak ada",
              terima: ["http.StatusNotFound"],
              opsi: ["http.StatusNotFound", "http.StatusInternalServerError"],
            },
            {
              label: "Id bukan angka",
              terima: ["http.StatusBadRequest"],
              opsi: ["http.StatusBadRequest", "http.StatusNotFound"],
            },
            {
              label: "Error database lain",
              terima: ["http.StatusInternalServerError"],
              opsi: ["http.StatusInternalServerError", "http.StatusBadRequest"],
            },
          ],
          "tidak ada -> {0}\nid rusak -> {1}\ndatabase gagal -> {2}",
          [
            "404 tidak ditemukan, 400 masukan rusak.",
            "500 hanya untuk kegagalan server sungguhan.",
          ],
          "Pemetaan error ke status yang tepat membuat API bisa dipercaya client.",
          "Client membedakan salah masukan, tidak ada, dan server gagal."
        ),
      ],
      "Handler dan repository bertemu lewat error domain yang diterjemahkan ke status."
    ),
  ],
  "go-auth": [
    beSesi(
      "Hash password bcrypt",
      "Password pengguna tidak boleh disimpan apa adanya. bcrypt meng-hash dengan cost yang wajar dan menolak password lebih dari 72 byte.",
      "Kamu bisa memakai bcrypt.GenerateFromPassword dengan pemeriksaan panjang.",
      [
        isi(
          "Susun hash-nya",
          "Pilih potongan function hashPassword.",
          [
            {
              label: "Tolak terlalu panjang",
              terima: ["if len(password) > 72 {"],
              opsi: ["if len(password) > 72 {", "if len(password) > 8 {"],
            },
            {
              label: "Hash bcrypt",
              terima: [
                "hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)",
              ],
              opsi: [
                "hash, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)",
                "hash := md5.Sum([]byte(password))",
              ],
            },
            {
              label: "Kembalikan string hash",
              terima: ["return string(hash), err"],
              opsi: ["return string(hash), err", "return password, nil"],
            },
          ],
          'func hashPassword(password string) (string, error) {\n  {0}\n    return "", errors.New("password terlalu panjang")\n  }\n  {1}\n  {2}\n}',
          [
            "bcrypt hanya memakai 72 byte pertama.",
            "Hash lambat yang disengaja menyulitkan tebakan massal.",
          ],
          "bcrypt menyimpan hash bergaram yang lambat ditebak, bukan password asli.",
          "Database hanya menyimpan hash password."
        ),
        pilih(
          "Hash cepat MD5",
          "Password di-hash MD5 agar login cepat. Masalah keamanannya?",
          [
            [
              "MD5 terlalu cepat sehingga jutaan tebakan per detik mungkin; gunakan bcrypt",
              true,
              "Benar. Hash password harus lambat dan bergaram.",
            ],
            [
              "MD5 terlalu lambat untuk login",
              false,
              "Belum tepat. Justru MD5 berbahaya karena terlalu cepat.",
            ],
            [
              "Tidak masalah asal password panjang",
              false,
              "Belum tepat. Kecepatan tebakan tetap mengancam.",
            ],
          ],
          [
            "Berapa tebakan per detik yang bisa dicoba penyerang?",
            "Hash cepat menguntungkan penyerang.",
          ],
          "Hash password dirancang lambat: bcrypt, bukan hash umum yang cepat.",
          "Password terlindungi bcrypt dengan cost wajar."
        ),
      ],
      "Password disimpan sebagai hash bcrypt, tidak pernah sebagai teks asli."
    ),
    beSesi(
      "Register pengguna aman",
      "Handler daftar memvalidasi email dan password, meng-hash password, lalu menyimpan pengguna. Email yang sudah terdaftar dibalas 409.",
      "Kamu bisa merangkai binding, hash, dan simpan dengan status tepat.",
      [
        urut(
          "Alur register",
          "Urutkan handler pendaftaran dari request sampai tersimpan.",
          [
            "Binding dan validasi email serta password",
            "Hash password dengan bcrypt",
            "Simpan pengguna lewat repository",
            "Email ganda dibalas 409, sukses dibalas 201",
          ],
          [
            "Validasi dulu, hash sebelum simpan.",
            "Konflik email ganda adalah 409.",
          ],
          "Register yang aman memvalidasi, meng-hash, lalu menyimpan dengan status jujur.",
          "Pengguna baru terdaftar tanpa password asli tersimpan."
        ),
        tandai(
          "Yang tidak boleh dibalas",
          "Tandai field yang tidak boleh muncul di response register.",
          ["Field response", "Keterangan"],
          [
            ["password", "rahasia pengguna"],
            ["password_hash", "hash internal"],
            ["id", "identitas publik"],
            ["email", "data akun"],
          ],
          [0, 1],
          [
            "Password dan hash-nya tidak pernah keluar API.",
            "Id dan email aman dibalas.",
          ],
          "Response API tidak pernah membawa password atau hash-nya.",
          "Register membalas id dan email saja."
        ),
      ],
      "Register yang aman tidak menyimpan dan tidak membalas rahasia password."
    ),
    beSesi(
      "Login dan access token JWT",
      "Login berhasil menerbitkan JWT access token berumur 15 menit berisi subject id pengguna dan peran, ditandatangani HS256 dengan secret server.",
      "Kamu bisa membuat klaim JWT dan menandatanganinya.",
      [
        isi(
          "Susun token-nya",
          "Pilih potongan pembuatan access token.",
          [
            {
              label: "Klaim subject dan kedaluwarsa",
              terima: ["Subject: strconv.FormatInt(penggunaID, 10)"],
              opsi: [
                "Subject: strconv.FormatInt(penggunaID, 10)",
                "Subject: email",
              ],
            },
            {
              label: "Umur 15 menit",
              terima: [
                "ExpiresAt: jwt.NewNumericDate(time.Now().Add(15 * time.Minute))",
              ],
              opsi: [
                "ExpiresAt: jwt.NewNumericDate(time.Now().Add(15 * time.Minute))",
                "ExpiresAt: jwt.NewNumericDate(time.Now().Add(30 * 24 * time.Hour))",
              ],
            },
            {
              label: "Tandatangani HS256",
              terima: ["token.SignedString(secret)"],
              opsi: ["token.SignedString(secret)", "token.String()"],
            },
          ],
          "klaim := klaim{Peran: peran, RegisteredClaims: jwt.RegisteredClaims{\n  {0},\n  {1},\n}}\ntoken := jwt.NewWithClaims(jwt.SigningMethodHS256, klaim)\nreturn {2}",
          [
            "Subject adalah id pengguna sebagai string.",
            "Access token berumur pendek membatasi dampak bocor.",
          ],
          "JWT access token membawa identitas dan peran dengan tanda tangan dan kedaluwarsa pendek.",
          "Client menerima token 15 menit untuk request berikutnya."
        ),
        pilih(
          "Rahasia di payload JWT",
          "Ada usul menaruh password hash di payload JWT agar praktis. Kenapa berbahaya?",
          [
            [
              "Payload JWT hanya di-encode, siapa pun bisa membacanya; jangan taruh rahasia di sana",
              true,
              "Benar. Tanda tangan mencegah ubah, bukan membaca.",
            ],
            [
              "Payload terenkripsi otomatis",
              false,
              "Belum tepat. JWT ditandatangani, bukan dienkripsi.",
            ],
            [
              "Aman asal token pendek",
              false,
              "Belum tepat. Isi payload tetap terbaca siapa pun.",
            ],
          ],
          [
            "Bisakah payload JWT dibaca tanpa secret?",
            "Ya, base64 bukan enkripsi.",
          ],
          "JWT membuktikan keaslian klaim, bukan menyembunyikan isinya.",
          "Payload hanya berisi id, peran, dan kedaluwarsa."
        ),
      ],
      "Access token JWT berumur pendek membawa identitas yang terverifikasi tanda tangan."
    ),
    beSesi(
      "Middleware wajib login",
      "Endpoint terproteksi memeriksa header Authorization Bearer, memverifikasi token, dan menyimpan id serta peran ke context Gin. Token tidak ada atau rusak dibalas 401.",
      "Kamu bisa menulis middleware auth Gin yang lengkap.",
      [
        urut(
          "Alur middleware auth",
          "Urutkan pemeriksaan token di middleware.",
          [
            "Ambil header Authorization dan pastikan awalan Bearer",
            "Parse dan verifikasi tanda tangan serta kedaluwarsa token",
            "Gagal dibalas 401 dan Abort",
            "Simpan id dan peran ke context lalu Next",
          ],
          [
            "Token diverifikasi sebelum dipercaya.",
            "Identitas hasil verifikasi diteruskan ke handler.",
          ],
          "Middleware auth adalah gerbang identitas untuk endpoint terproteksi.",
          "Handler menerima id dan peran yang sudah terverifikasi."
        ),
        isi(
          "Tolak yang tidak sah",
          "Pilih balasan untuk token hilang dan token rusak.",
          [
            {
              label: "Tanpa header Authorization",
              terima: ["401 Unauthorized"],
              opsi: ["401 Unauthorized", "403 Forbidden"],
            },
            {
              label: "Tanda tangan token salah",
              terima: ["401 Unauthorized"],
              opsi: ["401 Unauthorized", "200 OK"],
            },
            {
              label: "Token kedaluwarsa",
              terima: ["401 Unauthorized"],
              opsi: ["401 Unauthorized", "404 Not Found"],
            },
          ],
          "tanpa token -> {0}\ntanda tangan salah -> {1}\nkedaluwarsa -> {2}",
          [
            "Belum terbukti siapa: 401.",
            "403 untuk yang sudah login tetapi tidak berhak.",
          ],
          "Kegagalan autentikasi selalu 401; otorisasi yang gagal 403.",
          "Request tanpa identitas sah berhenti di middleware."
        ),
      ],
      "Middleware auth memverifikasi token sekali untuk semua endpoint terproteksi."
    ),
    beSesi(
      "Peran dan otorisasi",
      "Menghapus produk hanya untuk admin, melihat laporan untuk admin dan manajer. Middleware wajibPeran memeriksa peran dari context.",
      "Kamu bisa membedakan autentikasi 401 dan otorisasi 403.",
      [
        isi(
          "Susun wajibPeran",
          "Pilih potongan middleware peran.",
          [
            {
              label: "Baca peran context",
              terima: ['peran := c.GetString("peran")'],
              opsi: [
                'peran := c.GetString("peran")',
                'peran := c.Query("peran")',
              ],
            },
            {
              label: "Peran tidak cocok",
              terima: [
                'c.AbortWithStatusJSON(http.StatusForbidden, gin.H{"error": "tidak berhak"})',
              ],
              opsi: [
                'c.AbortWithStatusJSON(http.StatusForbidden, gin.H{"error": "tidak berhak"})',
                "c.Next()",
              ],
            },
            {
              label: "Peran cocok",
              terima: ["c.Next()"],
              opsi: ["c.Next()", "c.Abort()"],
            },
          ],
          "func wajibPeran(peran ...string) gin.HandlerFunc {\n  return func(c *gin.Context) {\n    {0}\n    // bila peran tidak ada di daftar:\n    {1}\n    {2}\n  }\n}",
          [
            "Peran datang dari token terverifikasi di context.",
            "Sudah login tetapi tidak berhak adalah 403.",
          ],
          "Otorisasi memeriksa hak setelah identitas terbukti.",
          "Hanya peran yang diizinkan mencapai handler."
        ),
        pilih(
          "Peran dari body request",
          'Client mengirim {"peran": "admin"} di body dan server memercayainya. Lubangnya?',
          [
            [
              "Siapa pun bisa mengklaim admin; peran harus datang dari token atau database server",
              true,
              "Benar. Klaim client bukan bukti hak.",
            ],
            [
              "Aman asal body JSON valid",
              false,
              "Belum tepat. Valid bentuknya, bukan kebenarannya.",
            ],
            [
              "Aman asal lewat HTTPS",
              false,
              "Belum tepat. HTTPS melindungi perjalanan, bukan kejujuran klaim.",
            ],
          ],
          [
            "Siapa yang menentukan peran pengguna?",
            "Server, lewat token terverifikasi atau database.",
          ],
          "Hak akses ditentukan server, tidak pernah diklaim client.",
          "Peran hanya dibaca dari token."
        ),
      ],
      "Autentikasi menjawab siapa, otorisasi menjawab boleh apa."
    ),
    beSesi(
      "Refresh token yang bisa dicabut",
      "Sesi panjang memakai refresh token acak 32 byte. Server hanya menyimpan hash-nya agar kebocoran database tidak membocorkan token asli, dan token bisa dicabut saat logout.",
      "Kamu bisa membuat refresh token acak dan menyimpan hash-nya.",
      [
        isi(
          "Susun refresh token",
          "Pilih potongan pembuatan refresh token aman.",
          [
            {
              label: "Byte acak kriptografis",
              terima: ["crypto/rand"],
              opsi: ["crypto/rand", "math/rand"],
            },
            {
              label: "Ukuran token",
              terima: ["32 byte"],
              opsi: ["32 byte", "4 byte"],
            },
            {
              label: "Yang disimpan server",
              terima: ["hash token"],
              opsi: ["hash token", "token asli"],
            },
          ],
          "sumber acak: {0}\nukuran: {1}\ndisimpan di database: {2}",
          [
            "Token keamanan butuh acak kriptografis.",
            "Hash di database membuat bocor tidak langsung bisa dipakai.",
          ],
          "Refresh token acak panjang disimpan sebagai hash dan bisa dicabut server.",
          "Logout mencabut refresh token dan sesi benar-benar berakhir."
        ),
        pilih(
          "Access token 30 hari",
          "Agar tidak perlu refresh token, access token dibuat berumur 30 hari. Risikonya?",
          [
            [
              "Token bocor berlaku sebulan dan tidak bisa dicabut; access pendek plus refresh yang bisa dicabut lebih aman",
              true,
              "Benar. Umur token adalah jendela penyalahgunaan.",
            ],
            [
              "Tidak ada risiko, JWT aman",
              false,
              "Belum tepat. JWT yang bocor bisa dipakai sampai kedaluwarsa.",
            ],
            [
              "Hanya boros bandwidth",
              false,
              "Belum tepat. Risiko utamanya penyalahgunaan token bocor.",
            ],
          ],
          [
            "Berapa lama token bocor bisa dipakai?",
            "Sampai kedaluwarsa, karena JWT tidak bisa dicabut.",
          ],
          "Access token pendek membatasi bocor; refresh token memberi sesi panjang yang terkendali.",
          "Sesi panjang berjalan lewat refresh token yang bisa dicabut."
        ),
      ],
      "Refresh token memisahkan sesi panjang dari access token pendek yang tidak bisa dicabut."
    ),
    beSesi(
      "Rate limit dan header keamanan",
      "Endpoint login diserang tebakan password beruntun. Rate limit membatasi percobaan, header keamanan melindungi response dari penyalahgunaan browser.",
      "Kamu bisa memasang header keamanan dan membatasi laju request.",
      [
        isi(
          "Pasang header aman",
          "Pilih header keamanan response API.",
          [
            {
              label: "Cegah tebak tipe isi",
              terima: ["X-Content-Type-Options: nosniff"],
              opsi: [
                "X-Content-Type-Options: nosniff",
                "X-Content-Type-Options: tebak",
              ],
            },
            {
              label: "Cegah dibingkai situs lain",
              terima: ["X-Frame-Options: DENY"],
              opsi: ["X-Frame-Options: DENY", "X-Frame-Options: ALLOW"],
            },
            {
              label: "Batasi referrer",
              terima: ["Referrer-Policy: no-referrer"],
              opsi: [
                "Referrer-Policy: no-referrer",
                "Referrer-Policy: unsafe-url",
              ],
            },
          ],
          "{0}\n{1}\n{2}",
          [
            "nosniff dan DENY adalah nilai aman baku.",
            "Referrer dibatasi agar URL tidak bocor ke situs lain.",
          ],
          "Header keamanan memberi instruksi perlindungan ke browser pada tiap response.",
          "Response API membawa header keamanan baku."
        ),
        pilih(
          "Login tanpa batas percobaan",
          "Endpoint login menerima tebakan password tanpa batas. Pertahanan yang tepat?",
          [
            [
              "Rate limit per IP dan akun, ditambah jeda atau kunci sementara setelah gagal beruntun",
              true,
              "Benar. Tebakan massal harus dibuat mahal dan lambat.",
            ],
            [
              "Password panjang saja cukup",
              false,
              "Belum tepat. Tanpa batas, tebakan tetap bisa jutaan.",
            ],
            [
              "Sembunyikan endpoint login",
              false,
              "Belum tepat. Endpoint tetap bisa ditemukan.",
            ],
          ],
          [
            "Berapa tebakan per menit yang wajar untuk manusia?",
            "Batasi laju agar mesin tebakan tidak leluasa.",
          ],
          "Rate limit adalah rem untuk penyalahgunaan endpoint sensitif.",
          "Percobaan login beruntun dibatasi dan tercatat."
        ),
      ],
      "Rate limit dan header keamanan adalah pagar dasar API produksi."
    ),
    beSesi(
      "Secret dari environment",
      "Aplikasi membaca DATABASE_URL dan JWT_SECRET dari environment dan menolak jalan bila kosong, agar tidak memakai secret bawaan yang diketahui publik.",
      "Kamu bisa memuat config dari environment dengan validasi wajib.",
      [
        isi(
          "Susun muatConfig",
          "Pilih potongan pembacaan config yang aman.",
          [
            {
              label: "Baca DATABASE_URL",
              terima: ['os.Getenv("DATABASE_URL")'],
              opsi: [
                'os.Getenv("DATABASE_URL")',
                '"postgres://localhost/toko"',
              ],
            },
            {
              label: "Baca JWT_SECRET",
              terima: ['os.Getenv("JWT_SECRET")'],
              opsi: ['os.Getenv("JWT_SECRET")', '"rahasia"'],
            },
            {
              label: "Tolak bila kosong",
              terima: ['if cfg.DatabaseURL == "" || cfg.JWTSecret == "" {'],
              opsi: [
                'if cfg.DatabaseURL == "" || cfg.JWTSecret == "" {',
                "// pakai bawaan saja",
              ],
            },
          ],
          'cfg := config{DatabaseURL: {0}, JWTSecret: {1}}\n{2}\n  return config{}, errors.New("config wajib belum diisi")\n}',
          [
            "Secret datang dari environment proses.",
            "Kosong berarti gagal cepat, bukan secret bawaan.",
          ],
          "Config rahasia dari environment dan divalidasi sejak aplikasi mulai.",
          "Aplikasi menolak jalan tanpa secret yang benar."
        ),
        tandai(
          "Secret yang bocor di repo",
          "Tandai hal yang tidak boleh masuk repo Git.",
          ["Berkas atau isi", "Keterangan"],
          [
            [".env berisi JWT_SECRET asli", "secret produksi"],
            ["password database di README", "kredensial tertulis"],
            [".env.example berisi nama variabel kosong", "contoh aman"],
            ["daftar nama environment variable", "dokumentasi"],
          ],
          [0, 1],
          [
            "Nilai secret asli tidak pernah masuk repo.",
            "Contoh kosong dan nama variabel aman dibagikan.",
          ],
          "Repo menyimpan contoh config, environment menyimpan nilai rahasianya.",
          "Secret hanya hidup di environment server."
        ),
      ],
      "Secret dari environment menjaga kode tetap bisa dibagikan tanpa membocorkan kunci."
    ),
  ],
}
