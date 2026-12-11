/* Data jalur Backend Developer Fase BE-4: Testing Go, Arsitektur Go,
   Testing NestJS, Arsitektur NestJS. Gaya sama: teori pendek, contoh
   kode, latihan ngoding tiap lesson, dicek pola toleran spasi. */
import type { BeCourse } from "./backend-data"

export const GO_TESTING: BeCourse = {
  slug: "go-testing",
  title: "Testing Go",
  group: "go",
  level: "Lanjutan",
  desc: "Test bawaan Go dari nol: test pertama, table-driven test, test handler Gin dengan httptest, mock repository, test service, benchmark, coverage, dan test integrasi database yang aman.",
  refs: [
    ["Tutorial Go, Add a test", "https://go.dev/doc/tutorial/add-a-test"],
    ["Dokumentasi package testing, Go Packages", "https://pkg.go.dev/testing"],
    ["Dokumentasi package httptest, Go Packages", "https://pkg.go.dev/net/http/httptest"],
  ],
  lessons: [
    {
      title: "Test pertama dan perintah go test",
      intro: ["Go punya framework test bawaan. Berkas test bernama akhiran _test.go, fungsi test bernama TestXxx dengan parameter t *testing.T, dan dijalankan dengan go test. Tidak perlu library tambahan untuk mulai.", "Di dalam test kamu membandingkan hasil dengan harapan. Bila tidak cocok, panggil t.Errorf dengan pesan yang menyebut input, hasil, dan harapan, supaya kegagalan langsung terbaca."],
      example: {
        lang: "go",
        code: "func TestTambah(t *testing.T) {\n\tgot := Tambah(2, 3)\n\tif got != 5 {\n\t\tt.Errorf(\"Tambah(2, 3) = %d, mau 5\", got)\n\t}\n}",
        note: "Nama test harus diawali Test lalu huruf kapital. Berkas ini tidak ikut masuk binary produksi.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt: "Fungsi HitungDiskon(harga, persen int) int sudah ada. Tulis TestHitungDiskon yang memeriksa HitungDiskon(100000, 10) menghasilkan 90000, dan laporkan dengan t.Errorf berisi hasil dan harapan bila tidak cocok. Sertakan import testing.",
        starter: "package produk\n\nimport \"testing\"\n\nfunc HitungDiskon(harga, persen int) int {\n\treturn harga - harga*persen/100\n}\n\n// tulis TestHitungDiskon di sini\n",
        solution: "package produk\n\nimport \"testing\"\n\nfunc HitungDiskon(harga, persen int) int {\n\treturn harga - harga*persen/100\n}\n\nfunc TestHitungDiskon(t *testing.T) {\n\tgot := HitungDiskon(100000, 10)\n\tif got != 90000 {\n\t\tt.Errorf(\"HitungDiskon(100000, 10) = %d, mau 90000\", got)\n\t}\n}\n",
        checks: [
          {
            label: "Fungsi test dengan *testing.T",
            pattern: "func TestHitungDiskon\\(t \\*testing\\.T\\)",
          },
          {
            label: "Memanggil HitungDiskon(100000, 10)",
            pattern: "HitungDiskon\\(\\s*100000\\s*,\\s*10\\s*\\)",
          },
          {
            label: "Membandingkan dengan 90000",
            pattern: "got\\s*!=\\s*90000",
          },
          {
            label: "Melaporkan dengan t.Errorf",
            pattern: "t\\.Errorf\\(",
          },
        ],
        hint: "Pola got dan mau membuat pesan gagal mudah dibaca. Sertakan keduanya di t.Errorf.",
        local: "Simpan sebagai diskon.go dan diskon_test.go dalam satu folder, jalankan go mod init contoh, lalu go test -v. Ubah harapan jadi 80000 dan lihat pesan gagalnya.",
        explain: "Test pertama yang hijau membuktikan rantai go test bekerja. Pesan error yang jelas adalah separuh nilai test.",
      },
      points: ["Berkas _test.go, fungsi TestXxx", "t.Errorf menyebut hasil dan harapan", "go test -v menjalankan semuanya"],
    },
    {
      title: "Table-driven test dan subtest",
      intro: ["Satu fungsi biasanya punya banyak kasus: normal, nol, batas, dan input aneh. Table-driven test menulis kasus sebagai slice struct, lalu satu loop menjalankannya semua. Menambah kasus cukup menambah satu baris tabel.", "t.Run membuat subtest bernama per kasus. Saat gagal, nama kasusnya muncul di output, dan kamu bisa menjalankan satu kasus saja dengan go test -run."],
      example: {
        lang: "go",
        code: "tests := []struct {\n\tname string\n\tharga, persen, mau int\n}{\n\t{\"diskon sepuluh persen\", 100000, 10, 90000},\n\t{\"tanpa diskon\", 50000, 0, 50000},\n}\nfor _, tt := range tests {\n\tt.Run(tt.name, func(t *testing.T) {\n\t\tif got := HitungDiskon(tt.harga, tt.persen); got != tt.mau {\n\t\t\tt.Errorf(\"got %d, mau %d\", got, tt.mau)\n\t\t}\n\t})\n}",
        note: "Kolom name wajib ada. Nama kasus yang deskriptif menghemat waktu saat test merah di CI.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt: "Tulis TestHitungDiskon versi table-driven dengan kolom name, harga, persen, mau. Kasus: diskon sepuluh persen (100000, 10, 90000), tanpa diskon (50000, 0, 50000), diskon penuh (75000, 100, 0), harga nol (0, 10, 0). Jalankan tiap kasus sebagai subtest t.Run(tt.name, ...).",
        starter: "package produk\n\nimport \"testing\"\n\nfunc TestHitungDiskon(t *testing.T) {\n\t// tabel kasus dan loop subtest di sini\n}\n",
        solution: "package produk\n\nimport \"testing\"\n\nfunc TestHitungDiskon(t *testing.T) {\n\ttests := []struct {\n\t\tname          string\n\t\tharga, persen int\n\t\tmau           int\n\t}{\n\t\t{\"diskon sepuluh persen\", 100000, 10, 90000},\n\t\t{\"tanpa diskon\", 50000, 0, 50000},\n\t\t{\"diskon penuh\", 75000, 100, 0},\n\t\t{\"harga nol\", 0, 10, 0},\n\t}\n\tfor _, tt := range tests {\n\t\tt.Run(tt.name, func(t *testing.T) {\n\t\t\tif got := HitungDiskon(tt.harga, tt.persen); got != tt.mau {\n\t\t\t\tt.Errorf(\"HitungDiskon(%d, %d) = %d, mau %d\", tt.harga, tt.persen, got, tt.mau)\n\t\t\t}\n\t\t})\n\t}\n}\n",
        checks: [
          {
            label: "Tabel struct dengan kolom name dan mau",
            pattern: "\\[\\]struct \\{[\\s\\S]*name\\s+string[\\s\\S]*mau\\s+int",
          },
          {
            label: "Empat kasus termasuk diskon penuh dan harga nol",
            pattern: "\\\"diskon penuh\\\"[\\s\\S]*75000[\\s\\S]*\\\"harga nol\\\"",
          },
          {
            label: "Subtest t.Run per kasus",
            pattern: "t\\.Run\\(\\s*tt\\.name\\s*,\\s*func\\(t \\*testing\\.T\\)",
          },
          {
            label: "Perbandingan got dan tt.mau",
            pattern: "got\\s*!=\\s*tt\\.mau",
          },
        ],
        hint: "Urutan nilai di tiap baris mengikuti urutan kolom struct. Kasus batas seperti 0 dan 100 persen sering menemukan bug.",
        local: "Jalankan go test -v untuk melihat subtest, lalu go test -run 'TestHitungDiskon/diskon_penuh' untuk satu kasus saja.",
        explain: "Table-driven test adalah idiom Go yang paling sering dipakai. Satu loop, banyak kasus, nama jelas.",
      },
      points: ["Kasus sebagai tabel struct bernama", "t.Run membuat subtest per kasus", "Kasus batas 0 dan 100 wajib ada"],
    },
    {
      title: "Test handler Gin dengan httptest",
      intro: ["Handler HTTP diuji tanpa membuka port sungguhan. Package net/http/httptest menyediakan ResponseRecorder untuk merekam response dan NewRequest untuk membuat request palsu. Router Gin menerima keduanya lewat ServeHTTP.", "Di test, set gin.SetMode(gin.TestMode) agar log debug Gin diam. Periksa status code dan body JSON, bukan hanya status."],
      example: {
        lang: "go",
        code: "gin.SetMode(gin.TestMode)\nrouter := gin.New()\nrouter.GET(\"/ping\", func(c *gin.Context) {\n\tc.JSON(http.StatusOK, gin.H{\"status\": \"ok\"})\n})\nrec := httptest.NewRecorder()\nreq := httptest.NewRequest(http.MethodGet, \"/ping\", nil)\nrouter.ServeHTTP(rec, req)\n// rec.Code harus 200",
        note: "Tidak ada server dan tidak ada port. Test handler berjalan secepat test fungsi biasa.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt: "Tulis TestPingHandler: set gin.TestMode, buat router dengan GET /ping membalas JSON {\"status\": \"ok\"} status 200, kirim request lewat httptest.NewRecorder dan httptest.NewRequest, lalu periksa rec.Code sama dengan http.StatusOK dan body mengandung \"ok\".",
        starter: "package produk\n\nimport (\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n\t\"testing\"\n\n\t\"github.com/gin-gonic/gin\"\n)\n\nfunc TestPingHandler(t *testing.T) {\n\t// router, request, dan pemeriksaan di sini\n}\n",
        solution: "package produk\n\nimport (\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n\t\"testing\"\n\n\t\"github.com/gin-gonic/gin\"\n)\n\nfunc TestPingHandler(t *testing.T) {\n\tgin.SetMode(gin.TestMode)\n\trouter := gin.New()\n\trouter.GET(\"/ping\", func(c *gin.Context) {\n\t\tc.JSON(http.StatusOK, gin.H{\"status\": \"ok\"})\n\t})\n\trec := httptest.NewRecorder()\n\treq := httptest.NewRequest(http.MethodGet, \"/ping\", nil)\n\trouter.ServeHTTP(rec, req)\n\tif rec.Code != http.StatusOK {\n\t\tt.Errorf(\"status = %d, mau %d\", rec.Code, http.StatusOK)\n\t}\n\tif !strings.Contains(rec.Body.String(), \"\\\"ok\\\"\") {\n\t\tt.Errorf(\"body = %s, mau mengandung ok\", rec.Body.String())\n\t}\n}\n",
        checks: [
          {
            label: "Mode test Gin",
            pattern: "gin\\.SetMode\\(\\s*gin\\.TestMode\\s*\\)",
          },
          {
            label: "Recorder dan request httptest",
            pattern: "httptest\\.NewRecorder\\(\\)[\\s\\S]*httptest\\.NewRequest\\(\\s*http\\.MethodGet\\s*,\\s*\\\"/ping\\\"",
          },
          {
            label: "Router melayani request",
            pattern: "router\\.ServeHTTP\\(\\s*rec\\s*,\\s*req\\s*\\)",
          },
          {
            label: "Status dan body diperiksa",
            pattern: "rec\\.Code\\s*!=\\s*http\\.StatusOK[\\s\\S]*strings\\.Contains\\(\\s*rec\\.Body\\.String\\(\\)",
          },
        ],
        hint: "ServeHTTP adalah method yang sama yang dipanggil server sungguhan. Bedanya hanya recorder menggantikan koneksi jaringan.",
        local: "Di proyek Gin-mu, tambahkan test untuk satu route yang sudah ada, termasuk kasus 404. Jalankan go test ./... dan pastikan tidak ada port yang terbuka.",
        explain: "httptest membuat test HTTP cepat dan deterministik. Pola ini dipakai untuk semua handler Gin.",
      },
      points: ["gin.TestMode di test", "ResponseRecorder tanpa port sungguhan", "Periksa status dan body"],
    },
    {
      title: "Mock repository dengan interface",
      intro: ["Service yang bergantung pada interface bisa diuji tanpa database. Buat fake repository: struct yang memenuhi interface, berisi data yang sudah ditentukan dan error yang ingin disimulasikan. Ini mock manual, tanpa library.", "Karena service menerima interface, bukan struct database konkret, test menyuntikkan fake dan produksi menyuntikkan repository PostgreSQL. Inilah alasan arsitektur berlapis memudahkan testing."],
      example: {
        lang: "go",
        code: "type ProdukRepository interface {\n\tByID(ctx context.Context, id int) (Produk, error)\n}\n\ntype fakeRepo struct {\n\tproduk Produk\n\terr    error\n}\n\nfunc (f fakeRepo) ByID(ctx context.Context, id int) (Produk, error) {\n\treturn f.produk, f.err\n}",
        note: "Fake cukup mengembalikan nilai yang diatur test. Method-nya harus persis sama tanda tangannya dengan interface.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt: "Definisikan interface ProdukRepository dengan ByID(ctx context.Context, id int) (Produk, error). Buat fakeRepo berisi field produk Produk dan err error, dengan method ByID mengembalikan keduanya. Produk adalah struct berisi ID int dan Nama string.",
        starter: "package produk\n\nimport \"context\"\n\ntype Produk struct {\n\tID   int\n\tNama string\n}\n\n// interface dan fakeRepo di sini\n",
        solution: "package produk\n\nimport \"context\"\n\ntype Produk struct {\n\tID   int\n\tNama string\n}\n\ntype ProdukRepository interface {\n\tByID(ctx context.Context, id int) (Produk, error)\n}\n\ntype fakeRepo struct {\n\tproduk Produk\n\terr    error\n}\n\nfunc (f fakeRepo) ByID(ctx context.Context, id int) (Produk, error) {\n\treturn f.produk, f.err\n}\n",
        checks: [
          {
            label: "Interface repository",
            pattern: "type ProdukRepository interface \\{[\\s\\S]*ByID\\(ctx context\\.Context, id int\\) \\(Produk, error\\)",
          },
          {
            label: "Fake berisi produk dan err",
            pattern: "type fakeRepo struct \\{[\\s\\S]*produk Produk[\\s\\S]*err\\s+error",
          },
          {
            label: "Method fake memenuhi interface",
            pattern: "func \\(f fakeRepo\\) ByID\\(ctx context\\.Context, id int\\) \\(Produk, error\\) \\{\\s*return f\\.produk, f\\.err\\s*\\}",
          },
        ],
        hint: "Kalau tanda tangan method beda sedikit saja, fake tidak memenuhi interface dan compiler menolak saat disuntikkan ke service.",
        local: "Tambahkan field panggilan int pada fake yang bertambah tiap ByID dipanggil, lalu periksa di test bahwa repository dipanggil tepat sekali.",
        explain: "Interface kecil plus fake manual adalah mock paling sederhana di Go, dan biasanya cukup.",
      },
      points: ["Interface di sisi pemakai", "Fake manual cukup jadi mock", "Service tidak tahu database asli"],
    },
    {
      title: "Test service: sukses dan error",
      intro: ["Service berisi aturan bisnis, jadi di sinilah test paling berharga. Uji jalur sukses dan jalur error: data tidak ditemukan, validasi gagal, dan error dari repository diteruskan terbungkus.", "Error sentinel seperti ErrProdukTidakDitemukan diperiksa dengan errors.Is, bukan membandingkan teks pesan. Teks boleh berubah, sentinel adalah kontrak."],
      example: {
        lang: "go",
        code: "var ErrProdukTidakDitemukan = errors.New(\"produk tidak ditemukan\")\n\nfunc TestServiceDetailTidakAda(t *testing.T) {\n\tsvc := NewService(fakeRepo{err: ErrProdukTidakDitemukan})\n\t_, err := svc.Detail(context.Background(), 999)\n\tif !errors.Is(err, ErrProdukTidakDitemukan) {\n\t\tt.Errorf(\"err = %v, mau ErrProdukTidakDitemukan\", err)\n\t}\n}",
        note: "errors.Is menembus error terbungkus fmt.Errorf %w, jadi service bebas menambah konteks.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt: "Service.Detail(ctx, id) memanggil repo.ByID dan membungkus error dengan fmt.Errorf(\"detail produk %d: %w\", id, err). Tulis dua test: TestServiceDetailSukses dengan fakeRepo berisi Produk{ID: 1, Nama: \"Kopi\"} memeriksa nama hasil, dan TestServiceDetailTidakAda dengan fakeRepo err ErrProdukTidakDitemukan memeriksa errors.Is.",
        starter: "package produk\n\nimport (\n\t\"context\"\n\t\"errors\"\n\t\"testing\"\n)\n\n// dua test service di sini\n",
        solution: "package produk\n\nimport (\n\t\"context\"\n\t\"errors\"\n\t\"testing\"\n)\n\nfunc TestServiceDetailSukses(t *testing.T) {\n\tsvc := NewService(fakeRepo{produk: Produk{ID: 1, Nama: \"Kopi\"}})\n\tgot, err := svc.Detail(context.Background(), 1)\n\tif err != nil {\n\t\tt.Fatalf(\"err tidak terduga: %v\", err)\n\t}\n\tif got.Nama != \"Kopi\" {\n\t\tt.Errorf(\"Nama = %q, mau Kopi\", got.Nama)\n\t}\n}\n\nfunc TestServiceDetailTidakAda(t *testing.T) {\n\tsvc := NewService(fakeRepo{err: ErrProdukTidakDitemukan})\n\t_, err := svc.Detail(context.Background(), 999)\n\tif !errors.Is(err, ErrProdukTidakDitemukan) {\n\t\tt.Errorf(\"err = %v, mau ErrProdukTidakDitemukan\", err)\n\t}\n}\n",
        checks: [
          {
            label: "Test sukses menyuntikkan fake berisi Kopi",
            pattern: "fakeRepo\\{produk: Produk\\{ID: 1, Nama: \\\"Kopi\\\"\\}\\}",
          },
          {
            label: "Error tak terduga memakai t.Fatalf",
            pattern: "t\\.Fatalf\\(",
          },
          {
            label: "Hasil sukses diperiksa",
            pattern: "got\\.Nama\\s*!=\\s*\\\"Kopi\\\"",
          },
          {
            label: "Error diperiksa dengan errors.Is",
            pattern: "errors\\.Is\\(\\s*err\\s*,\\s*ErrProdukTidakDitemukan\\s*\\)",
          },
        ],
        hint: "t.Fatalf menghentikan test saat prasyarat gagal, t.Errorf melanjutkan. Pakai Fatalf bila langkah berikutnya tidak masuk akal.",
        local: "Tambahkan kasus repository mengembalikan error umum dan buktikan errors.Is terhadap sentinel false, tapi pesan konteksnya ada.",
        explain: "Test service yang baik mencakup sukses dan tiap cabang error, semuanya tanpa database.",
      },
      points: ["Uji sukses dan tiap cabang error", "errors.Is untuk sentinel", "t.Fatalf untuk prasyarat gagal"],
    },
    {
      title: "Benchmark dasar",
      intro: ["Benchmark mengukur kecepatan kode: fungsi BenchmarkXxx menerima *testing.B dan menjalankan kode target sebanyak b.N kali. Go menyesuaikan b.N sampai pengukuran stabil. Jalankan dengan go test -bench=.", "Hasilnya berupa ns/op dan, dengan b.ReportAllocs, alokasi per operasi. Simpan hasil ke variabel paket agar compiler tidak mengoptimasi kode yang diukur sampai hilang."],
      example: {
        lang: "go",
        code: "var hasilBenchmark int\n\nfunc BenchmarkHitungDiskon(b *testing.B) {\n\tb.ReportAllocs()\n\tfor i := 0; i < b.N; i++ {\n\t\thasilBenchmark = HitungDiskon(100000, 10)\n\t}\n}",
        note: "Benchmark bukan test kebenaran. Ia menjawab seberapa cepat, dan berguna membandingkan sebelum dan sesudah optimasi.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt: "Tulis BenchmarkHitungDiskon dengan b.ReportAllocs, loop for i := 0; i < b.N; i++, memanggil HitungDiskon(100000, 10) dan menyimpan hasilnya ke variabel paket hasilBenchmark. Akhiri dengan komentar perintah menjalankannya: go test -bench=. -benchmem",
        starter: "package produk\n\nimport \"testing\"\n\nvar hasilBenchmark int\n\n// benchmark di sini\n",
        solution: "package produk\n\nimport \"testing\"\n\nvar hasilBenchmark int\n\nfunc BenchmarkHitungDiskon(b *testing.B) {\n\tb.ReportAllocs()\n\tfor i := 0; i < b.N; i++ {\n\t\thasilBenchmark = HitungDiskon(100000, 10)\n\t}\n}\n\n// go test -bench=. -benchmem\n",
        checks: [
          {
            label: "Fungsi benchmark",
            pattern: "func BenchmarkHitungDiskon\\(b \\*testing\\.B\\)",
          },
          {
            label: "ReportAllocs dipanggil",
            pattern: "b\\.ReportAllocs\\(\\)",
          },
          {
            label: "Loop sebanyak b.N",
            pattern: "for i := 0; i < b\\.N; i\\+\\+",
          },
          {
            label: "Hasil disimpan ke variabel paket",
            pattern: "hasilBenchmark\\s*=\\s*HitungDiskon\\(100000, 10\\)",
          },
          {
            label: "Perintah benchmark ditulis",
            pattern: "go test -bench=\\. -benchmem",
          },
        ],
        hint: "Tanpa menyimpan hasil, compiler bisa membuang panggilan yang hasilnya tidak dipakai dan benchmark mengukur kehampaan.",
        local: "Jalankan benchmark-nya, catat ns/op, lalu ubah HitungDiskon memakai float64 dan bandingkan. Kembalikan ke int setelahnya.",
        explain: "Benchmark menjaga optimasi tetap jujur: ukur dulu, baru ubah kode.",
      },
      points: ["BenchmarkXxx dan loop b.N", "ReportAllocs untuk alokasi", "Simpan hasil agar tidak dioptimasi hilang"],
    },
    {
      title: "Coverage dan perintah go test yang penting",
      intro: ["Coverage menunjukkan persentase statement yang tersentuh test. go test -cover mencetak ringkasannya, -coverprofile menulis berkas profil, dan go tool cover -html membukanya sebagai halaman berwarna per baris.", "Coverage tinggi bukan tujuan. Ia alat menemukan cabang yang belum pernah diuji, misalnya jalur error. Perintah lain yang wajib dikenal: -run untuk memilih test, -v untuk detail, -race untuk mendeteksi data race, dan -count=1 untuk melewati cache hasil."],
      example: {
        lang: "bash",
        code: "go test ./...\ngo test -run TestHitungDiskon -v\ngo test -race ./...\ngo test -coverprofile=cover.out ./...\ngo tool cover -func=cover.out\ngo tool cover -html=cover.out",
        note: "go tool cover -func menunjukkan coverage per fungsi, cara tercepat menemukan fungsi yang belum teruji sama sekali.",
      },
      exercise: {
        kind: "check",
        lang: "bash",
        prompt: "Tulis urutan perintah: jalankan semua test dengan race detector, buat profil coverage cover.out untuk semua paket, tampilkan coverage per fungsi, lalu buka laporan HTML. Satu perintah per baris.",
        starter: "# perintah go test di sini\n",
        solution: "go test -race ./...\ngo test -coverprofile=cover.out ./...\ngo tool cover -func=cover.out\ngo tool cover -html=cover.out\n",
        checks: [
          {
            label: "Semua test dengan race detector",
            pattern: "go test -race \\./\\.\\.\\.",
          },
          {
            label: "Profil coverage dibuat",
            pattern: "go test -coverprofile=cover\\.out \\./\\.\\.\\.",
          },
          {
            label: "Coverage per fungsi",
            pattern: "go tool cover -func=cover\\.out",
          },
          {
            label: "Laporan HTML coverage",
            pattern: "go tool cover -html=cover\\.out",
          },
        ],
        hint: "Profil harus dibuat dulu sebelum go tool cover bisa membacanya. Nama berkasnya bebas, cover.out adalah kebiasaan umum.",
        local: "Jalankan keempat perintah di proyekmu. Di laporan HTML, cari baris merah pada jalur error dan tulis test untuknya.",
        explain: "Coverage memandu ke cabang yang belum diuji. Angka akhirnya kurang penting daripada cabang yang ditemukan.",
      },
      points: ["-coverprofile lalu go tool cover", "-race mendeteksi data race", "Coverage mencari cabang belum teruji"],
    },
    {
      title: "Test integrasi database yang aman",
      intro: ["Test integrasi membuktikan query SQL sungguhan bekerja terhadap PostgreSQL. Aturan amannya tegas: database khusus test, terpisah dari data pengembangan apalagi produksi, dan test dilewati (t.Skip) bila variabel lingkungannya tidak diset.", "Setiap test membersihkan datanya sendiri, misalnya menghapus baris yang dibuatnya lewat t.Cleanup, supaya test bisa dijalankan berulang dan paralel tanpa saling mengganggu. Nama database test sebaiknya mengandung kata test sebagai pagar terakhir."],
      example: {
        lang: "go",
        code: "dsn := os.Getenv(\"DATABASE_URL_TEST\")\nif dsn == \"\" {\n\tt.Skip(\"DATABASE_URL_TEST tidak diset, lewati test integrasi\")\n}\nif !strings.Contains(dsn, \"test\") {\n\tt.Fatal(\"DATABASE_URL_TEST harus menunjuk database test\")\n}",
        note: "t.Skip membuat test integrasi opsional di mesin yang tidak punya database, tapi tetap jalan di CI yang menyiapkannya.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt: "Tulis TestRepositoryIntegrasi(t *testing.T): baca DATABASE_URL_TEST, t.Skip bila kosong, t.Fatal bila tidak mengandung kata test, buka koneksi sql.Open driver pgx, ping, buat repository NewPostgresRepository(db), simpan Produk{Nama: \"Kopi Uji\"} lewat repo.Simpan(ctx, produk) yang mengembalikan id, daftarkan t.Cleanup yang menghapus id itu lewat repo.Hapus, lalu ambil lagi dengan repo.ByID dan periksa namanya.",
        starter: "package produk\n\nimport (\n\t\"context\"\n\t\"database/sql\"\n\t\"os\"\n\t\"strings\"\n\t\"testing\"\n\n\t_ \"github.com/jackc/pgx/v5/stdlib\"\n)\n\nfunc TestRepositoryIntegrasi(t *testing.T) {\n\t// test integrasi aman di sini\n}\n",
        solution: "package produk\n\nimport (\n\t\"context\"\n\t\"database/sql\"\n\t\"os\"\n\t\"strings\"\n\t\"testing\"\n\n\t_ \"github.com/jackc/pgx/v5/stdlib\"\n)\n\nfunc TestRepositoryIntegrasi(t *testing.T) {\n\tdsn := os.Getenv(\"DATABASE_URL_TEST\")\n\tif dsn == \"\" {\n\t\tt.Skip(\"DATABASE_URL_TEST tidak diset, lewati test integrasi\")\n\t}\n\tif !strings.Contains(dsn, \"test\") {\n\t\tt.Fatal(\"DATABASE_URL_TEST harus menunjuk database test\")\n\t}\n\tdb, err := sql.Open(\"pgx\", dsn)\n\tif err != nil {\n\t\tt.Fatalf(\"buka database: %v\", err)\n\t}\n\tdefer db.Close()\n\tctx := context.Background()\n\tif err := db.PingContext(ctx); err != nil {\n\t\tt.Fatalf(\"ping database: %v\", err)\n\t}\n\trepo := NewPostgresRepository(db)\n\tid, err := repo.Simpan(ctx, Produk{Nama: \"Kopi Uji\"})\n\tif err != nil {\n\t\tt.Fatalf(\"simpan produk: %v\", err)\n\t}\n\tt.Cleanup(func() {\n\t\t_ = repo.Hapus(context.Background(), id)\n\t})\n\tgot, err := repo.ByID(ctx, id)\n\tif err != nil {\n\t\tt.Fatalf(\"ambil produk: %v\", err)\n\t}\n\tif got.Nama != \"Kopi Uji\" {\n\t\tt.Errorf(\"Nama = %q, mau Kopi Uji\", got.Nama)\n\t}\n}\n",
        checks: [
          {
            label: "Skip bila env test kosong",
            pattern: "os\\.Getenv\\(\\\"DATABASE_URL_TEST\\\"\\)[\\s\\S]*t\\.Skip\\(",
          },
          {
            label: "Pagar nama database test",
            pattern: "!strings\\.Contains\\(dsn, \\\"test\\\"\\)[\\s\\S]*t\\.Fatal\\(",
          },
          {
            label: "Koneksi dibuka dan di-ping",
            pattern: "sql\\.Open\\(\\\"pgx\\\", dsn\\)[\\s\\S]*db\\.PingContext\\(ctx\\)",
          },
          {
            label: "Data uji dibersihkan dengan t.Cleanup",
            pattern: "t\\.Cleanup\\(func\\(\\) \\{[\\s\\S]*repo\\.Hapus\\(context\\.Background\\(\\), id\\)",
          },
          {
            label: "Hasil dibaca ulang dan diperiksa",
            pattern: "repo\\.ByID\\(ctx, id\\)[\\s\\S]*got\\.Nama != \\\"Kopi Uji\\\"",
          },
        ],
        hint: "t.Cleanup berjalan walau test gagal di tengah, jadi data uji tidak tertinggal mengotori run berikutnya.",
        local: "Buat database toko_test, set DATABASE_URL_TEST, jalankan test dua kali berturut-turut. Keduanya harus hijau dan tabel kembali kosong.",
        explain: "Test integrasi yang aman tidak pernah menyentuh data asli dan selalu membersihkan dirinya.",
      },
      points: ["Database test terpisah, nama mengandung test", "t.Skip bila env tidak diset", "t.Cleanup membersihkan data uji"],
    },
  ],
  final: {
    title: "Ujian praktik: suite test API produk Go",
    intro: "Gabungkan table-driven test, mock repository, test handler Gin, dan benchmark dalam satu berkas test.",
    kind: "check",
    lang: "go",
    prompt: "Tulis satu berkas test berisi: (1) fakeRepo dan TestServiceDetail table-driven dengan kasus sukses Kopi dan tidak ditemukan memakai errors.Is. (2) TestHandlerDetailGin: router Gin mode test, route GET /produk/:id memakai handler yang memanggil service fake sukses dan membalas JSON nama, request httptest ke /produk/1, periksa status 200 dan body mengandung Kopi. (3) BenchmarkHitungDiskon dengan ReportAllocs dan loop b.N.",
    starter: "package produk\n\nimport (\n\t\"context\"\n\t\"errors\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n\t\"testing\"\n\n\t\"github.com/gin-gonic/gin\"\n)\n\n// suite test lengkap di sini\n",
    solution: "package produk\n\nimport (\n\t\"context\"\n\t\"errors\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n\t\"strings\"\n\t\"testing\"\n\n\t\"github.com/gin-gonic/gin\"\n)\n\ntype fakeRepo struct {\n\tproduk Produk\n\terr    error\n}\n\nfunc (f fakeRepo) ByID(ctx context.Context, id int) (Produk, error) {\n\treturn f.produk, f.err\n}\n\nfunc TestServiceDetail(t *testing.T) {\n\ttests := []struct {\n\t\tname    string\n\t\trepo    fakeRepo\n\t\tmauNama string\n\t\tmauErr  error\n\t}{\n\t\t{\"sukses\", fakeRepo{produk: Produk{ID: 1, Nama: \"Kopi\"}}, \"Kopi\", nil},\n\t\t{\"tidak ditemukan\", fakeRepo{err: ErrProdukTidakDitemukan}, \"\", ErrProdukTidakDitemukan},\n\t}\n\tfor _, tt := range tests {\n\t\tt.Run(tt.name, func(t *testing.T) {\n\t\t\tsvc := NewService(tt.repo)\n\t\t\tgot, err := svc.Detail(context.Background(), 1)\n\t\t\tif !errors.Is(err, tt.mauErr) {\n\t\t\t\tt.Fatalf(\"err = %v, mau %v\", err, tt.mauErr)\n\t\t\t}\n\t\t\tif got.Nama != tt.mauNama {\n\t\t\t\tt.Errorf(\"Nama = %q, mau %q\", got.Nama, tt.mauNama)\n\t\t\t}\n\t\t})\n\t}\n}\n\nfunc TestHandlerDetailGin(t *testing.T) {\n\tgin.SetMode(gin.TestMode)\n\tsvc := NewService(fakeRepo{produk: Produk{ID: 1, Nama: \"Kopi\"}})\n\trouter := gin.New()\n\trouter.GET(\"/produk/:id\", func(c *gin.Context) {\n\t\tproduk, err := svc.Detail(c.Request.Context(), 1)\n\t\tif err != nil {\n\t\t\tc.JSON(http.StatusNotFound, gin.H{\"error\": \"produk tidak ditemukan\"})\n\t\t\treturn\n\t\t}\n\t\tc.JSON(http.StatusOK, gin.H{\"nama\": produk.Nama})\n\t})\n\trec := httptest.NewRecorder()\n\treq := httptest.NewRequest(http.MethodGet, \"/produk/1\", nil)\n\trouter.ServeHTTP(rec, req)\n\tif rec.Code != http.StatusOK {\n\t\tt.Errorf(\"status = %d, mau %d\", rec.Code, http.StatusOK)\n\t}\n\tif !strings.Contains(rec.Body.String(), \"Kopi\") {\n\t\tt.Errorf(\"body = %s, mau mengandung Kopi\", rec.Body.String())\n\t}\n}\n\nvar hasilBenchmark int\n\nfunc BenchmarkHitungDiskon(b *testing.B) {\n\tb.ReportAllocs()\n\tfor i := 0; i < b.N; i++ {\n\t\thasilBenchmark = HitungDiskon(100000, 10)\n\t}\n}\n",
    checks: [
      {
        label: "Table-driven service dengan subtest",
        pattern: "tests := \\[\\]struct \\{[\\s\\S]*t\\.Run\\(tt\\.name",
      },
      {
        label: "Kasus error memakai errors.Is",
        pattern: "errors\\.Is\\(err, tt\\.mauErr\\)",
      },
      {
        label: "Handler Gin diuji httptest",
        pattern: "gin\\.SetMode\\(gin\\.TestMode\\)[\\s\\S]*httptest\\.NewRequest\\(http\\.MethodGet, \\\"/produk/1\\\", nil\\)[\\s\\S]*router\\.ServeHTTP\\(rec, req\\)",
      },
      {
        label: "Status dan body handler diperiksa",
        pattern: "rec\\.Code != http\\.StatusOK[\\s\\S]*strings\\.Contains\\(rec\\.Body\\.String\\(\\), \\\"Kopi\\\"\\)",
      },
      {
        label: "Benchmark lengkap",
        pattern: "func BenchmarkHitungDiskon\\(b \\*testing\\.B\\) \\{[\\s\\S]*b\\.ReportAllocs\\(\\)[\\s\\S]*i < b\\.N",
      },
    ],
    hint: "Susun fake dulu, lalu test service, handler, benchmark. Semua bagian sudah kamu tulis di lesson sebelumnya.",
    local: "Jalankan go test -race -cover ./... lalu go test -bench=. di proyekmu. Suite ini adalah pola yang akan kamu ulang di tiap fitur.",
    explain: "Satu berkas ini merangkum testing Go produksi: logika diuji lewat service, HTTP lewat httptest, kecepatan lewat benchmark.",
  },
}

export const GO_ARSITEKTUR: BeCourse = {
  slug: "go-arsitektur",
  title: "Arsitektur Go",
  group: "go",
  level: "Ahli",
  desc: "Arsitektur Go yang siap tumbuh tanpa overengineering: layered handler service repository, dependency injection manual, konfigurasi, graceful shutdown, logging slog, error wrapping, dan domain bebas framework.",
  refs: [
    ["Dokumentasi package slog, Go Packages", "https://pkg.go.dev/log/slog"],
    ["Dokumentasi package errors, Go Packages", "https://pkg.go.dev/errors"],
    ["Dokumentasi package context, Go Packages", "https://pkg.go.dev/context"],
  ],
  lessons: [
    {
      title: "Layered architecture: handler, service, repository",
      intro: ["Arsitektur berlapis memisahkan tiga urusan. Handler mengurus HTTP: membaca request, memanggil service, menulis response. Service mengurus aturan bisnis. Repository mengurus database. Tiap lapis hanya kenal lapis di bawahnya lewat interface.", "Arah dependensinya satu arah: handler bergantung pada service, service bergantung pada interface repository. Repository tidak tahu apa-apa soal HTTP, handler tidak tahu apa-apa soal SQL."],
      example: {
        lang: "go",
        code: "type ProdukRepository interface {\n\tByID(ctx context.Context, id int) (Produk, error)\n}\n\ntype Service struct {\n\trepo ProdukRepository\n}\n\nfunc NewService(repo ProdukRepository) *Service {\n\treturn &Service{repo: repo}\n}\n\ntype Handler struct {\n\tsvc *Service\n}",
        note: "Interface didefinisikan di sisi pemakai (service), bukan di sisi repository. Itu idiom Go: terima interface, kembalikan struct.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt: "Tulis tiga lapis untuk produk: interface ProdukRepository dengan ByID(ctx, id) (Produk, error), struct Service berisi repo ProdukRepository dengan konstruktor NewService, method Detail(ctx, id) yang meneruskan ke repo dan membungkus error, serta struct Handler berisi svc *Service dengan konstruktor NewHandler.",
        starter: "package produk\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\ntype Produk struct {\n\tID   int\n\tNama string\n}\n\n// interface, service, handler di sini\n",
        solution: "package produk\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\ntype Produk struct {\n\tID   int\n\tNama string\n}\n\ntype ProdukRepository interface {\n\tByID(ctx context.Context, id int) (Produk, error)\n}\n\ntype Service struct {\n\trepo ProdukRepository\n}\n\nfunc NewService(repo ProdukRepository) *Service {\n\treturn &Service{repo: repo}\n}\n\nfunc (s *Service) Detail(ctx context.Context, id int) (Produk, error) {\n\tproduk, err := s.repo.ByID(ctx, id)\n\tif err != nil {\n\t\treturn Produk{}, fmt.Errorf(\"detail produk %d: %w\", id, err)\n\t}\n\treturn produk, nil\n}\n\ntype Handler struct {\n\tsvc *Service\n}\n\nfunc NewHandler(svc *Service) *Handler {\n\treturn &Handler{svc: svc}\n}\n",
        checks: [
          {
            label: "Interface repository di sisi service",
            pattern: "type ProdukRepository interface \\{[\\s\\S]*ByID\\(ctx context\\.Context, id int\\)",
          },
          {
            label: "Service menerima interface lewat konstruktor",
            pattern: "func NewService\\(repo ProdukRepository\\) \\*Service",
          },
          {
            label: "Detail membungkus error dengan %w",
            pattern: "fmt\\.Errorf\\(\\\"detail produk %d: %w\\\", id, err\\)",
          },
          {
            label: "Handler bergantung pada service",
            pattern: "type Handler struct \\{\\s*svc \\*Service\\s*\\}[\\s\\S]*func NewHandler\\(svc \\*Service\\) \\*Handler",
          },
        ],
        hint: "Konstruktor NewX adalah tempat dependensi masuk. Tidak ada variabel global, tidak ada init yang menyembunyikan wiring.",
        local: "Gambar panah dependensi proyekmu sekarang. Bila handler mengimpor package database langsung, pindahkan panggilan itu ke service.",
        explain: "Tiga lapis ini cukup untuk mayoritas API. Lapisan tambahan hanya bila ada kebutuhan nyata.",
      },
      points: ["Handler HTTP, service bisnis, repository data", "Dependensi satu arah lewat interface", "Terima interface, kembalikan struct"],
    },
    {
      title: "Dependency injection manual di main",
      intro: ["Dependency injection artinya dependensi diberikan dari luar, bukan dibuat sendiri di dalam struct. Di Go cara paling sehat adalah manual: main membuat repository, menyuntikkannya ke service, service ke handler, handler ke router. Tanpa framework DI.", "Wiring manual terbaca seperti daftar isi aplikasi. Bila urutannya mulai panjang, itu sinyal aplikasi tumbuh, bukan sinyal butuh library ajaib."],
      example: {
        lang: "go",
        code: "db := bukaDatabase(cfg.DatabaseURL)\nrepo := produk.NewPostgresRepository(db)\nsvc := produk.NewService(repo)\nhandler := produk.NewHandler(svc)\nrouter := gin.New()\nhandler.RegisterRoutes(router)",
        note: "Satu tempat wiring di main membuat test mudah: ganti repo dengan fake, sisanya sama persis.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt: "Tulis func main() yang membaca konfigurasi lewat MuatConfig() (mengembalikan cfg dan err, log.Fatal bila err), membuka db lewat bukaDatabase(cfg.DatabaseURL), lalu wiring berurutan: repo produk.NewPostgresRepository(db), svc produk.NewService(repo), handler produk.NewHandler(svc), router gin.New(), handler.RegisterRoutes(router), dan router.Run(cfg.Alamat).",
        starter: "package main\n\nimport (\n\t\"log\"\n\n\t\"contoh/internal/produk\"\n\n\t\"github.com/gin-gonic/gin\"\n)\n\nfunc main() {\n\t// wiring manual di sini\n}\n",
        solution: "package main\n\nimport (\n\t\"log\"\n\n\t\"contoh/internal/produk\"\n\n\t\"github.com/gin-gonic/gin\"\n)\n\nfunc main() {\n\tcfg, err := MuatConfig()\n\tif err != nil {\n\t\tlog.Fatalf(\"konfigurasi: %v\", err)\n\t}\n\tdb := bukaDatabase(cfg.DatabaseURL)\n\trepo := produk.NewPostgresRepository(db)\n\tsvc := produk.NewService(repo)\n\thandler := produk.NewHandler(svc)\n\trouter := gin.New()\n\thandler.RegisterRoutes(router)\n\tif err := router.Run(cfg.Alamat); err != nil {\n\t\tlog.Fatalf(\"server: %v\", err)\n\t}\n}\n",
        checks: [
          {
            label: "Konfigurasi dimuat dan diperiksa",
            pattern: "cfg, err := MuatConfig\\(\\)[\\s\\S]*log\\.Fatalf\\(\\\"konfigurasi: %v\\\", err\\)",
          },
          {
            label: "Wiring repo ke service ke handler",
            pattern: "repo := produk\\.NewPostgresRepository\\(db\\)\\s*svc := produk\\.NewService\\(repo\\)\\s*handler := produk\\.NewHandler\\(svc\\)",
          },
          {
            label: "Route didaftarkan ke router",
            pattern: "handler\\.RegisterRoutes\\(router\\)",
          },
          {
            label: "Server jalan di alamat konfigurasi",
            pattern: "router\\.Run\\(cfg\\.Alamat\\)",
          },
        ],
        hint: "Urutan wiring selalu dari bawah ke atas: database, repository, service, handler, router.",
        local: "Di proyekmu, pindahkan semua pembuatan dependensi ke main. Cari variabel global dan ganti dengan parameter konstruktor.",
        explain: "DI manual adalah pilihan default Go yang sehat. Compiler memeriksa wiring-mu, bukan runtime.",
      },
      points: ["Wiring manual tanpa framework DI", "Urutan repo, service, handler, router", "Tanpa variabel global"],
    },
    {
      title: "Konfigurasi dari environment dan validasi",
      intro: ["Konfigurasi dibaca sekali saat startup dari environment variable, divalidasi, lalu disebarkan sebagai struct Config. Kode lain tidak membaca os.Getenv berserakan di tengah jalan.", "Validasi gagal cepat: DATABASE_URL kosong atau port tidak masuk akal membuat aplikasi menolak jalan dengan pesan jelas, bukan error misterius di request pertama. Nilai default hanya untuk yang aman, seperti alamat listen."],
      example: {
        lang: "go",
        code: "type Config struct {\n\tAlamat      string\n\tDatabaseURL string\n}\n\nfunc MuatConfig() (Config, error) {\n\tcfg := Config{\n\t\tAlamat:      os.Getenv(\"ALAMAT\"),\n\t\tDatabaseURL: os.Getenv(\"DATABASE_URL\"),\n\t}\n\tif cfg.Alamat == \"\" {\n\t\tcfg.Alamat = \":8080\"\n\t}\n\tif cfg.DatabaseURL == \"\" {\n\t\treturn Config{}, errors.New(\"DATABASE_URL wajib diset\")\n\t}\n\treturn cfg, nil\n}",
        note: "Secret tidak punya default. Default untuk secret adalah lubang keamanan yang menunggu ditemukan.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt: "Tulis struct Config berisi Alamat, DatabaseURL, dan JWTSecret. MuatConfig membaca ALAMAT (default :8080), DATABASE_URL (wajib), JWT_SECRET (wajib minimal 32 karakter). Kembalikan error yang menyebut variabel yang bermasalah.",
        starter: "package main\n\nimport (\n\t\"errors\"\n\t\"os\"\n)\n\n// Config dan MuatConfig di sini\n",
        solution: "package main\n\nimport (\n\t\"errors\"\n\t\"os\"\n)\n\ntype Config struct {\n\tAlamat      string\n\tDatabaseURL string\n\tJWTSecret   string\n}\n\nfunc MuatConfig() (Config, error) {\n\tcfg := Config{\n\t\tAlamat:      os.Getenv(\"ALAMAT\"),\n\t\tDatabaseURL: os.Getenv(\"DATABASE_URL\"),\n\t\tJWTSecret:   os.Getenv(\"JWT_SECRET\"),\n\t}\n\tif cfg.Alamat == \"\" {\n\t\tcfg.Alamat = \":8080\"\n\t}\n\tif cfg.DatabaseURL == \"\" {\n\t\treturn Config{}, errors.New(\"DATABASE_URL wajib diset\")\n\t}\n\tif len(cfg.JWTSecret) < 32 {\n\t\treturn Config{}, errors.New(\"JWT_SECRET wajib minimal 32 karakter\")\n\t}\n\treturn cfg, nil\n}\n",
        checks: [
          {
            label: "Struct Config tiga field",
            pattern: "type Config struct \\{[\\s\\S]*Alamat\\s+string[\\s\\S]*DatabaseURL string[\\s\\S]*JWTSecret\\s+string",
          },
          {
            label: "Default alamat :8080",
            pattern: "cfg\\.Alamat = \\\":8080\\\"",
          },
          {
            label: "DATABASE_URL wajib",
            pattern: "cfg\\.DatabaseURL == \\\"\\\"[\\s\\S]*DATABASE_URL wajib diset",
          },
          {
            label: "JWT_SECRET minimal 32 karakter",
            pattern: "len\\(cfg\\.JWTSecret\\) < 32[\\s\\S]*JWT_SECRET wajib minimal 32 karakter",
          },
        ],
        hint: "Bedakan yang boleh default (alamat) dan yang tidak (secret, URL database). Yang kedua harus gagal cepat.",
        local: "Jalankan aplikasi tanpa DATABASE_URL dan buktikan ia menolak jalan. Lalu set semua variabel dan jalankan lagi.",
        explain: "Konfigurasi tervalidasi di satu tempat membuat deploy bisa diprediksi di semua environment.",
      },
      points: ["Baca sekali, validasi, sebarkan struct", "Secret tanpa default", "Gagal cepat saat startup"],
    },
    {
      title: "Graceful shutdown",
      intro: ["Saat deploy atau container dimatikan, server menerima sinyal SIGTERM. Graceful shutdown berarti berhenti menerima request baru, menyelesaikan request yang sedang jalan dalam batas waktu, lalu keluar bersih. Tanpa ini, request pengguna terputus di tengah.", "Pola Go-nya: http.Server dengan ListenAndServe di goroutine, signal.NotifyContext menangkap SIGINT dan SIGTERM, lalu srv.Shutdown dengan context timeout."],
      example: {
        lang: "go",
        code: "ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)\ndefer stop()\n<-ctx.Done()\nshutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)\ndefer cancel()\nerr := srv.Shutdown(shutdownCtx)",
        note: "Shutdown menunggu koneksi aktif selesai sampai timeout. http.ErrServerClosed setelah Shutdown adalah normal, bukan error.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt: "Tulis func jalankanServer(router http.Handler, alamat string) error: buat http.Server dengan Addr alamat dan Handler router, jalankan ListenAndServe di goroutine yang mengirim error ke channel, tunggu sinyal lewat signal.NotifyContext (os.Interrupt, syscall.SIGTERM) atau error server, lalu Shutdown dengan timeout 10 detik. Abaikan http.ErrServerClosed.",
        starter: "package main\n\nimport (\n\t\"context\"\n\t\"errors\"\n\t\"net/http\"\n\t\"os\"\n\t\"os/signal\"\n\t\"syscall\"\n\t\"time\"\n)\n\nfunc jalankanServer(router http.Handler, alamat string) error {\n\t// server dan graceful shutdown di sini\n}\n",
        solution: "package main\n\nimport (\n\t\"context\"\n\t\"errors\"\n\t\"net/http\"\n\t\"os\"\n\t\"os/signal\"\n\t\"syscall\"\n\t\"time\"\n)\n\nfunc jalankanServer(router http.Handler, alamat string) error {\n\tsrv := &http.Server{Addr: alamat, Handler: router}\n\terrCh := make(chan error, 1)\n\tgo func() {\n\t\terrCh <- srv.ListenAndServe()\n\t}()\n\tctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)\n\tdefer stop()\n\tselect {\n\tcase err := <-errCh:\n\t\tif errors.Is(err, http.ErrServerClosed) {\n\t\t\treturn nil\n\t\t}\n\t\treturn err\n\tcase <-ctx.Done():\n\t}\n\tshutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)\n\tdefer cancel()\n\treturn srv.Shutdown(shutdownCtx)\n}\n",
        checks: [
          {
            label: "http.Server dibuat dari router",
            pattern: "srv := &http\\.Server\\{Addr: alamat, Handler: router\\}",
          },
          {
            label: "ListenAndServe di goroutine",
            pattern: "go func\\(\\) \\{\\s*errCh <- srv\\.ListenAndServe\\(\\)\\s*\\}\\(\\)",
          },
          {
            label: "Sinyal ditangkap NotifyContext",
            pattern: "signal\\.NotifyContext\\(context\\.Background\\(\\), os\\.Interrupt, syscall\\.SIGTERM\\)",
          },
          {
            label: "ErrServerClosed dianggap normal",
            pattern: "errors\\.Is\\(err, http\\.ErrServerClosed\\)",
          },
          {
            label: "Shutdown dengan timeout 10 detik",
            pattern: "context\\.WithTimeout\\(context\\.Background\\(\\), 10\\*time\\.Second\\)[\\s\\S]*srv\\.Shutdown\\(shutdownCtx\\)",
          },
        ],
        hint: "Router Gin memenuhi http.Handler, jadi pola ini bekerja tanpa mengubah route apa pun.",
        local: "Jalankan server, kirim request lambat, tekan Ctrl+C di tengah. Request harus selesai dan proses keluar bersih tanpa stack trace.",
        explain: "Graceful shutdown adalah syarat deploy tanpa downtime, bukan fitur mewah.",
      },
      points: ["signal.NotifyContext menangkap SIGTERM", "Shutdown dengan timeout", "ErrServerClosed itu normal"],
    },
    {
      title: "Logging terstruktur dengan slog",
      intro: ["Log produksi dibaca mesin, bukan mata. Package log/slog bawaan Go menulis log terstruktur: level, pesan, dan pasangan kunci nilai. Dengan handler JSON, log siap masuk sistem agregasi dan bisa dicari per field seperti request_id atau produk_id.", "Aturannya: log konteks yang membantu debugging, jangan pernah log password, token, atau secret. Error dicatat sekali di batas sistem, bukan di tiap lapis."],
      example: {
        lang: "go",
        code: "logger := slog.New(slog.NewJSONHandler(os.Stdout, nil))\nlogger.InfoContext(ctx, \"produk dibuat\",\n\tslog.Int(\"produk_id\", produk.ID),\n\tslog.String(\"nama\", produk.Nama),\n)",
        note: "Kunci yang konsisten membuat log bisa difilter. produk_id selalu produk_id, bukan kadang id kadang produkId.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt: "Tulis func buatLogger() *slog.Logger yang mengembalikan logger JSON ke os.Stdout, dan func catatProdukDibuat(ctx context.Context, logger *slog.Logger, produk Produk) yang mencatat InfoContext pesan \"produk dibuat\" dengan slog.Int produk_id dan slog.String nama. Produk berisi ID dan Nama.",
        starter: "package produk\n\nimport (\n\t\"context\"\n\t\"log/slog\"\n\t\"os\"\n)\n\ntype Produk struct {\n\tID   int\n\tNama string\n}\n\n// logger dan pencatatan di sini\n",
        solution: "package produk\n\nimport (\n\t\"context\"\n\t\"log/slog\"\n\t\"os\"\n)\n\ntype Produk struct {\n\tID   int\n\tNama string\n}\n\nfunc buatLogger() *slog.Logger {\n\treturn slog.New(slog.NewJSONHandler(os.Stdout, nil))\n}\n\nfunc catatProdukDibuat(ctx context.Context, logger *slog.Logger, produk Produk) {\n\tlogger.InfoContext(ctx, \"produk dibuat\",\n\t\tslog.Int(\"produk_id\", produk.ID),\n\t\tslog.String(\"nama\", produk.Nama),\n\t)\n}\n",
        checks: [
          {
            label: "Logger JSON slog",
            pattern: "slog\\.New\\(slog\\.NewJSONHandler\\(os\\.Stdout, nil\\)\\)",
          },
          {
            label: "InfoContext dengan pesan jelas",
            pattern: "logger\\.InfoContext\\(ctx, \\\"produk dibuat\\\"",
          },
          {
            label: "Field terstruktur produk_id dan nama",
            pattern: "slog\\.Int\\(\\\"produk_id\\\", produk\\.ID\\)[\\s\\S]*slog\\.String\\(\\\"nama\\\", produk\\.Nama\\)",
          },
        ],
        hint: "InfoContext membawa context, jadi request_id yang disimpan di context bisa ikut tercatat oleh handler kustom nanti.",
        local: "Jalankan dan lihat output JSON-nya. Tambahkan logger.ErrorContext untuk jalur gagal, tanpa menyertakan data sensitif.",
        explain: "slog adalah standar baru Go untuk logging. Tidak perlu library pihak ketiga untuk mulai benar.",
      },
      points: ["slog JSON siap agregasi", "Kunci field konsisten", "Jangan log secret dan token"],
    },
    {
      title: "Error wrapping dan pemetaan ke status HTTP",
      intro: ["Error naik ke atas sambil dibungkus konteks dengan fmt.Errorf %w di tiap lapis yang menambah informasi. Di handler, error sentinel dipetakan ke status HTTP: tidak ditemukan menjadi 404, validasi menjadi 422, sisanya 500 tanpa membocorkan detail internal.", "Pesan error untuk pengguna dan pesan log untuk developer adalah dua hal berbeda. Client menerima pesan aman dan ringkas, log menerima error lengkap."],
      example: {
        lang: "go",
        code: "func tulisError(c *gin.Context, err error) {\n\tswitch {\n\tcase errors.Is(err, ErrProdukTidakDitemukan):\n\t\tc.JSON(http.StatusNotFound, gin.H{\"error\": \"produk tidak ditemukan\"})\n\tcase errors.Is(err, ErrValidasi):\n\t\tc.JSON(http.StatusUnprocessableEntity, gin.H{\"error\": err.Error()})\n\tdefault:\n\t\tc.JSON(http.StatusInternalServerError, gin.H{\"error\": \"terjadi kesalahan\"})\n\t}\n}",
        note: "errors.Is menembus bungkus %w, jadi pemetaan tetap bekerja walau service menambah konteks.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt: "Definisikan sentinel ErrProdukTidakDitemukan dan ErrValidasi. Tulis func tulisError(c *gin.Context, err error) yang memetakan: tidak ditemukan ke 404 pesan \"produk tidak ditemukan\", validasi ke 422 dengan err.Error(), selain itu 500 pesan \"terjadi kesalahan\".",
        starter: "package produk\n\nimport (\n\t\"errors\"\n\t\"net/http\"\n\n\t\"github.com/gin-gonic/gin\"\n)\n\n// sentinel dan tulisError di sini\n",
        solution: "package produk\n\nimport (\n\t\"errors\"\n\t\"net/http\"\n\n\t\"github.com/gin-gonic/gin\"\n)\n\nvar (\n\tErrProdukTidakDitemukan = errors.New(\"produk tidak ditemukan\")\n\tErrValidasi             = errors.New(\"validasi gagal\")\n)\n\nfunc tulisError(c *gin.Context, err error) {\n\tswitch {\n\tcase errors.Is(err, ErrProdukTidakDitemukan):\n\t\tc.JSON(http.StatusNotFound, gin.H{\"error\": \"produk tidak ditemukan\"})\n\tcase errors.Is(err, ErrValidasi):\n\t\tc.JSON(http.StatusUnprocessableEntity, gin.H{\"error\": err.Error()})\n\tdefault:\n\t\tc.JSON(http.StatusInternalServerError, gin.H{\"error\": \"terjadi kesalahan\"})\n\t}\n}\n",
        checks: [
          {
            label: "Dua error sentinel",
            pattern: "ErrProdukTidakDitemukan = errors\\.New[\\s\\S]*ErrValidasi\\s+= errors\\.New",
          },
          {
            label: "Tidak ditemukan menjadi 404",
            pattern: "errors\\.Is\\(err, ErrProdukTidakDitemukan\\)[\\s\\S]*http\\.StatusNotFound",
          },
          {
            label: "Validasi menjadi 422",
            pattern: "errors\\.Is\\(err, ErrValidasi\\)[\\s\\S]*http\\.StatusUnprocessableEntity",
          },
          {
            label: "Default 500 pesan aman",
            pattern: "default:[\\s\\S]*http\\.StatusInternalServerError[\\s\\S]*\\\"terjadi kesalahan\\\"",
          },
        ],
        hint: "Jangan kirim err.Error() untuk error 500. Detail SQL dan path berkas adalah hadiah untuk penyerang.",
        local: "Picu ketiga jalur lewat curl: id tidak ada, input tidak valid, dan matikan database. Periksa status dan body masing-masing.",
        explain: "Satu fungsi pemetaan error menjaga seluruh API konsisten.",
      },
      points: ["Bungkus dengan %w, petakan sentinel", "404, 422, 500 pesan aman", "Detail internal hanya di log"],
    },
    {
      title: "Domain bebas framework",
      intro: ["Domain adalah aturan bisnis murni: struct Produk dan validasinya tidak mengimpor Gin, tidak tahu JSON, tidak tahu SQL. Tag json dan kolom database tinggal di lapis luar yang menerjemahkan.", "Manfaatnya terasa saat framework berganti atau aturan diuji: test domain berjalan tanpa HTTP dan tanpa database, dan aturan bisnis tidak tersebar di handler."],
      example: {
        lang: "go",
        code: "type Produk struct {\n\tID    int\n\tNama  string\n\tHarga int\n}\n\nfunc (p Produk) Validasi() error {\n\tif strings.TrimSpace(p.Nama) == \"\" {\n\t\treturn fmt.Errorf(\"%w: nama wajib diisi\", ErrValidasi)\n\t}\n\tif p.Harga < 0 {\n\t\treturn fmt.Errorf(\"%w: harga tidak boleh negatif\", ErrValidasi)\n\t}\n\treturn nil\n}",
        note: "Tidak ada tag json, tidak ada import gin. Struct ini bisa dipakai service, test, dan CLI sekaligus.",
      },
      exercise: {
        kind: "check",
        lang: "go",
        prompt: "Tulis struct Produk berisi ID int, Nama string, Harga int tanpa tag apa pun, dan method Validasi() error: nama kosong setelah TrimSpace mengembalikan error terbungkus ErrValidasi \"nama wajib diisi\", harga negatif mengembalikan ErrValidasi \"harga tidak boleh negatif\", selain itu nil.",
        starter: "package produk\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\n// Produk dan Validasi di sini\n",
        solution: "package produk\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n)\n\ntype Produk struct {\n\tID    int\n\tNama  string\n\tHarga int\n}\n\nfunc (p Produk) Validasi() error {\n\tif strings.TrimSpace(p.Nama) == \"\" {\n\t\treturn fmt.Errorf(\"%w: nama wajib diisi\", ErrValidasi)\n\t}\n\tif p.Harga < 0 {\n\t\treturn fmt.Errorf(\"%w: harga tidak boleh negatif\", ErrValidasi)\n\t}\n\treturn nil\n}\n",
        checks: [
          {
            label: "Struct domain tanpa tag",
            pattern: "type Produk struct \\{\\s*ID\\s+int\\s*Nama\\s+string\\s*Harga int\\s*\\}",
          },
          {
            label: "Nama kosong ditolak terbungkus ErrValidasi",
            pattern: "strings\\.TrimSpace\\(p\\.Nama\\) == \\\"\\\"[\\s\\S]*%w: nama wajib diisi\\\", ErrValidasi",
          },
          {
            label: "Harga negatif ditolak",
            pattern: "p\\.Harga < 0[\\s\\S]*harga tidak boleh negatif",
          },
        ],
        hint: "Membungkus ErrValidasi membuat handler memetakan semua kegagalan validasi ke 422 tanpa tahu detail aturannya.",
        local: "Tulis table-driven test untuk Validasi: nama kosong, nama spasi, harga negatif, dan produk sah.",
        explain: "Domain murni adalah inti yang bertahan saat framework dan database berganti.",
      },
      points: ["Domain tanpa Gin, JSON, SQL", "Validasi aturan bisnis di domain", "Test domain tanpa infrastruktur"],
    },
    {
      title: "Struktur proyek yang siap tumbuh",
      intro: ["Struktur folder mengikuti fitur, bukan jenis berkas. Folder internal per fitur (produk, pesanan, auth) berisi handler, service, repository, dan domain fitur itu. cmd/api/main.go hanya wiring. Package internal tidak bisa diimpor dari luar modul, pagar bawaan Go.", "Hindari overengineering: jangan buat folder pkg, utils raksasa, atau lapisan usecase dan entity terpisah sebelum ada kebutuhan nyata. Struktur terbaik adalah yang paling sederhana yang masih rapi untuk ukuran tim dan aplikasi saat ini."],
      example: {
        lang: "text",
        code: "cmd/\n  api/\n    main.go\ninternal/\n  produk/\n    produk.go\n    service.go\n    handler.go\n    repository.go\n    service_test.go\n  pesanan/\n  auth/\n  platform/\n    database.go\n    logger.go\nmigrations/\ngo.mod",
        note: "Satu fitur satu folder: mengubah produk tidak menyentuh folder pesanan. platform menampung infrastruktur bersama.",
      },
      exercise: {
        kind: "check",
        lang: "text",
        prompt: "Tulis struktur folder proyek API toko: cmd/api/main.go, internal/produk berisi produk.go, service.go, handler.go, repository.go, service_test.go, internal/pesanan, internal/auth, internal/platform berisi database.go dan logger.go, migrations, dan go.mod. Satu entri per baris dengan indentasi spasi.",
        starter: "# struktur folder di sini\n",
        solution: "cmd/\n  api/\n    main.go\ninternal/\n  produk/\n    produk.go\n    service.go\n    handler.go\n    repository.go\n    service_test.go\n  pesanan/\n  auth/\n  platform/\n    database.go\n    logger.go\nmigrations/\ngo.mod\n",
        checks: [
          {
            label: "Entrypoint cmd/api/main.go",
            pattern: "cmd/[\\s\\S]*api/[\\s\\S]*main\\.go",
          },
          {
            label: "Fitur produk lengkap dengan test",
            pattern: "produk/[\\s\\S]*service\\.go[\\s\\S]*handler\\.go[\\s\\S]*repository\\.go[\\s\\S]*service_test\\.go",
          },
          {
            label: "Fitur lain dan platform",
            pattern: "pesanan/[\\s\\S]*auth/[\\s\\S]*platform/[\\s\\S]*database\\.go[\\s\\S]*logger\\.go",
          },
          {
            label: "Migrations dan go.mod",
            pattern: "migrations/[\\s\\S]*go\\.mod",
          },
        ],
        hint: "Berkas test tinggal di folder fitur yang sama, sesuai kebiasaan Go. Tidak ada folder tests terpisah.",
        local: "Bandingkan dengan proyekmu. Pindahkan satu fitur ke internal/<fitur> dan rasakan import-nya jadi lebih jelas.",
        explain: "Struktur per fitur tumbuh dengan menambah folder, bukan dengan membengkakkan folder bersama.",
      },
      points: ["Folder per fitur di internal", "cmd/api hanya wiring", "Sederhana dulu, lapisan saat perlu"],
    },
  ],
  final: {
    title: "Ujian praktik: fondasi arsitektur API Go",
    intro: "Rangkai konfigurasi, wiring manual, lapisan produk, logging, dan graceful shutdown.",
    kind: "check",
    lang: "go",
    prompt: "Tulis satu berkas main berisi: (1) Config dan MuatConfig (ALAMAT default :8080, DATABASE_URL wajib, JWT_SECRET minimal 32). (2) Interface ProdukRepository, Service dengan Detail membungkus error, Handler dengan RegisterRoutes mendaftarkan GET /produk/:id. (3) Logger slog JSON. (4) main yang wiring repo Postgres ke service ke handler ke router Gin dan menjalankan server dengan graceful shutdown signal.NotifyContext dan Shutdown timeout 10 detik.",
    starter: "package main\n\nimport (\n\t\"context\"\n\t\"errors\"\n\t\"fmt\"\n\t\"log\"\n\t\"log/slog\"\n\t\"net/http\"\n\t\"os\"\n\t\"os/signal\"\n\t\"syscall\"\n\t\"time\"\n\n\t\"github.com/gin-gonic/gin\"\n)\n\n// fondasi arsitektur lengkap di sini\n",
    solution: "package main\n\nimport (\n\t\"context\"\n\t\"errors\"\n\t\"fmt\"\n\t\"log\"\n\t\"log/slog\"\n\t\"net/http\"\n\t\"os\"\n\t\"os/signal\"\n\t\"syscall\"\n\t\"time\"\n\n\t\"github.com/gin-gonic/gin\"\n)\n\ntype Config struct {\n\tAlamat      string\n\tDatabaseURL string\n\tJWTSecret   string\n}\n\nfunc MuatConfig() (Config, error) {\n\tcfg := Config{\n\t\tAlamat:      os.Getenv(\"ALAMAT\"),\n\t\tDatabaseURL: os.Getenv(\"DATABASE_URL\"),\n\t\tJWTSecret:   os.Getenv(\"JWT_SECRET\"),\n\t}\n\tif cfg.Alamat == \"\" {\n\t\tcfg.Alamat = \":8080\"\n\t}\n\tif cfg.DatabaseURL == \"\" {\n\t\treturn Config{}, errors.New(\"DATABASE_URL wajib diset\")\n\t}\n\tif len(cfg.JWTSecret) < 32 {\n\t\treturn Config{}, errors.New(\"JWT_SECRET wajib minimal 32 karakter\")\n\t}\n\treturn cfg, nil\n}\n\ntype Produk struct {\n\tID   int\n\tNama string\n}\n\ntype ProdukRepository interface {\n\tByID(ctx context.Context, id int) (Produk, error)\n}\n\ntype Service struct {\n\trepo ProdukRepository\n}\n\nfunc NewService(repo ProdukRepository) *Service {\n\treturn &Service{repo: repo}\n}\n\nfunc (s *Service) Detail(ctx context.Context, id int) (Produk, error) {\n\tproduk, err := s.repo.ByID(ctx, id)\n\tif err != nil {\n\t\treturn Produk{}, fmt.Errorf(\"detail produk %d: %w\", id, err)\n\t}\n\treturn produk, nil\n}\n\ntype Handler struct {\n\tsvc    *Service\n\tlogger *slog.Logger\n}\n\nfunc NewHandler(svc *Service, logger *slog.Logger) *Handler {\n\treturn &Handler{svc: svc, logger: logger}\n}\n\nfunc (h *Handler) RegisterRoutes(router *gin.Engine) {\n\trouter.GET(\"/produk/:id\", func(c *gin.Context) {\n\t\tproduk, err := h.svc.Detail(c.Request.Context(), 1)\n\t\tif err != nil {\n\t\t\th.logger.ErrorContext(c.Request.Context(), \"detail produk gagal\", slog.Any(\"error\", err))\n\t\t\tc.JSON(http.StatusInternalServerError, gin.H{\"error\": \"terjadi kesalahan\"})\n\t\t\treturn\n\t\t}\n\t\tc.JSON(http.StatusOK, gin.H{\"id\": produk.ID, \"nama\": produk.Nama})\n\t})\n}\n\nfunc main() {\n\tcfg, err := MuatConfig()\n\tif err != nil {\n\t\tlog.Fatalf(\"konfigurasi: %v\", err)\n\t}\n\tlogger := slog.New(slog.NewJSONHandler(os.Stdout, nil))\n\tdb := bukaDatabase(cfg.DatabaseURL)\n\trepo := NewPostgresRepository(db)\n\tsvc := NewService(repo)\n\thandler := NewHandler(svc, logger)\n\trouter := gin.New()\n\thandler.RegisterRoutes(router)\n\tsrv := &http.Server{Addr: cfg.Alamat, Handler: router}\n\terrCh := make(chan error, 1)\n\tgo func() {\n\t\terrCh <- srv.ListenAndServe()\n\t}()\n\tctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)\n\tdefer stop()\n\tselect {\n\tcase err := <-errCh:\n\t\tif err != nil && !errors.Is(err, http.ErrServerClosed) {\n\t\t\tlog.Fatalf(\"server: %v\", err)\n\t\t}\n\tcase <-ctx.Done():\n\t\tshutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)\n\t\tdefer cancel()\n\t\tif err := srv.Shutdown(shutdownCtx); err != nil {\n\t\t\tlog.Fatalf(\"shutdown: %v\", err)\n\t\t}\n\t}\n\tlogger.Info(\"server berhenti bersih\")\n}\n",
    checks: [
      {
        label: "Konfigurasi tervalidasi",
        pattern: "func MuatConfig\\(\\) \\(Config, error\\)[\\s\\S]*DATABASE_URL wajib diset[\\s\\S]*JWT_SECRET wajib minimal 32",
      },
      {
        label: "Lapisan service dan interface",
        pattern: "type ProdukRepository interface[\\s\\S]*func NewService\\(repo ProdukRepository\\)[\\s\\S]*fmt\\.Errorf\\(\\\"detail produk %d: %w\\\"",
      },
      {
        label: "Handler mendaftarkan route",
        pattern: "func \\(h \\*Handler\\) RegisterRoutes\\(router \\*gin\\.Engine\\)[\\s\\S]*router\\.GET\\(\\\"/produk/:id\\\"",
      },
      {
        label: "Logger slog JSON dan wiring manual",
        pattern: "slog\\.NewJSONHandler\\(os\\.Stdout, nil\\)[\\s\\S]*repo := NewPostgresRepository\\(db\\)[\\s\\S]*svc := NewService\\(repo\\)[\\s\\S]*handler := NewHandler\\(svc, logger\\)",
      },
      {
        label: "Graceful shutdown lengkap",
        pattern: "signal\\.NotifyContext[\\s\\S]*srv\\.Shutdown\\(shutdownCtx\\)",
      },
    ],
    hint: "Susun dari bawah: config, domain dan interface, service, handler, lalu main sebagai wiring dan shutdown.",
    local: "Jalankan dengan environment lengkap, curl endpoint-nya, lalu Ctrl+C dan buktikan log berhenti bersih. Ini kerangka yang dipakai proyek akhir Go nanti.",
    explain: "Fondasi ini siap tumbuh: fitur baru berarti folder internal baru dan satu baris wiring tambahan.",
  },
}

export const NESTJS_TESTING: BeCourse = {
  slug: "nestjs-testing",
  title: "Testing NestJS",
  group: "ts",
  level: "Lanjutan",
  desc: "Testing NestJS dengan Jest: unit test service, mock provider, test controller, e2e supertest, test guard dan pipe, coverage, dan test database yang aman.",
  refs: [
    ["Dokumentasi NestJS, Testing", "https://docs.nestjs.com/fundamentals/testing"],
    ["Jest, Mock Functions", "https://jestjs.io/docs/mock-functions"],
    ["Jest, Expect", "https://jestjs.io/docs/expect"],
  ],
  lessons: [
    {
      title: "Unit test service pertama dengan Jest",
      intro: ["NestJS memakai Jest sebagai test runner bawaan. Berkas test berakhiran .spec.ts, dan @nestjs/testing menyediakan Test.createTestingModule untuk membangun modul kecil berisi provider yang diuji, tanpa menjalankan seluruh aplikasi.", "Pola dasarnya: arrange (siapkan modul), act (panggil method), assert (expect hasilnya). Satu test memeriksa satu perilaku, dan namanya menyebut perilaku itu."],
      example: {
        lang: "ts",
        code: "const moduleRef = await Test.createTestingModule({\n  providers: [ProdukService],\n}).compile();\nconst service = moduleRef.get(ProdukService);\nexpect(service.hitungDiskon(100000, 10)).toBe(90000);",
        note: "compile bersifat async dan wajib di-await. get mengambil instance provider dari modul test.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt: "Tulis produk.service.spec.ts: describe ProdukService, beforeEach membangun TestingModule dengan providers [ProdukService] dan mengambil service, lalu it memeriksa hitungDiskon(100000, 10) sama dengan 90000 dan hitungDiskon(50000, 0) sama dengan 50000.",
        starter: "import { Test, TestingModule } from \"@nestjs/testing\";\nimport { ProdukService } from \"./produk.service\";\n\ndescribe(\"ProdukService\", () => {\n  let service: ProdukService;\n\n  // beforeEach dan test di sini\n});\n",
        solution: "import { Test, TestingModule } from \"@nestjs/testing\";\nimport { ProdukService } from \"./produk.service\";\n\ndescribe(\"ProdukService\", () => {\n  let service: ProdukService;\n\n  beforeEach(async () => {\n    const moduleRef: TestingModule = await Test.createTestingModule({\n      providers: [ProdukService],\n    }).compile();\n    service = moduleRef.get<ProdukService>(ProdukService);\n  });\n\n  it(\"menghitung harga setelah diskon\", () => {\n    expect(service.hitungDiskon(100000, 10)).toBe(90000);\n  });\n\n  it(\"tanpa diskon harga tetap\", () => {\n    expect(service.hitungDiskon(50000, 0)).toBe(50000);\n  });\n});\n",
        checks: [
          {
            label: "Modul test dibangun dan di-compile",
            pattern: "Test\\.createTestingModule\\(\\{\\s*providers: \\[ProdukService\\],\\s*\\}\\)\\.compile\\(\\)",
          },
          {
            label: "Service diambil dari modul",
            pattern: "moduleRef\\.get<ProdukService>\\(ProdukService\\)",
          },
          {
            label: "Diskon diperiksa dengan toBe",
            pattern: "expect\\(service\\.hitungDiskon\\(100000, 10\\)\\)\\.toBe\\(90000\\)",
          },
          {
            label: "Kasus tanpa diskon",
            pattern: "expect\\(service\\.hitungDiskon\\(50000, 0\\)\\)\\.toBe\\(50000\\)",
          },
        ],
        hint: "beforeEach membangun modul segar per test, jadi state tidak bocor antar test.",
        local: "Di proyek NestJS-mu jalankan npm test. Ubah harapan jadi 80000, lihat pesan gagal Jest, lalu kembalikan.",
        explain: "Unit test service adalah fondasi: cepat, terisolasi, dan menamai perilaku bisnis.",
      },
      points: ["Test.createTestingModule dan compile", "Arrange, act, assert", "Satu test satu perilaku"],
    },
    {
      title: "Mock provider dengan useValue dan jest.fn",
      intro: ["Service yang bergantung pada Prisma tidak boleh menyentuh database di unit test. Ganti provider-nya dengan mock: objek berisi jest.fn yang mengembalikan nilai yang diatur test lewat mockResolvedValue untuk fungsi async.", "Mock juga merekam panggilan, jadi test bisa memeriksa service memanggil repository dengan argumen yang benar memakai toHaveBeenCalledWith."],
      example: {
        lang: "ts",
        code: "const prismaMock = {\n  produk: {\n    findUnique: jest.fn(),\n  },\n};\nproviders: [\n  ProdukService,\n  { provide: PrismaService, useValue: prismaMock },\n]\nprismaMock.produk.findUnique.mockResolvedValue({ id: 1, nama: \"Kopi\" });",
        note: "useValue menyuntikkan objek mock menggantikan class aslinya. Service tidak tahu bedanya.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt: "Tulis test ProdukService.detail: prismaMock dengan produk.findUnique jest.fn, daftarkan { provide: PrismaService, useValue: prismaMock }, atur mockResolvedValue({ id: 1, nama: \"Kopi\", harga: 85000 }), panggil service.detail(1), periksa hasilnya toEqual objek itu dan findUnique dipanggil dengan { where: { id: 1 } }.",
        starter: "import { Test } from \"@nestjs/testing\";\nimport { PrismaService } from \"../prisma/prisma.service\";\nimport { ProdukService } from \"./produk.service\";\n\ndescribe(\"ProdukService.detail\", () => {\n  // mock dan test di sini\n});\n",
        solution: "import { Test } from \"@nestjs/testing\";\nimport { PrismaService } from \"../prisma/prisma.service\";\nimport { ProdukService } from \"./produk.service\";\n\ndescribe(\"ProdukService.detail\", () => {\n  const prismaMock = {\n    produk: {\n      findUnique: jest.fn(),\n    },\n  };\n  let service: ProdukService;\n\n  beforeEach(async () => {\n    jest.clearAllMocks();\n    const moduleRef = await Test.createTestingModule({\n      providers: [\n        ProdukService,\n        { provide: PrismaService, useValue: prismaMock },\n      ],\n    }).compile();\n    service = moduleRef.get(ProdukService);\n  });\n\n  it(\"mengembalikan produk dari prisma\", async () => {\n    prismaMock.produk.findUnique.mockResolvedValue({\n      id: 1,\n      nama: \"Kopi\",\n      harga: 85000,\n    });\n    await expect(service.detail(1)).resolves.toEqual({\n      id: 1,\n      nama: \"Kopi\",\n      harga: 85000,\n    });\n    expect(prismaMock.produk.findUnique).toHaveBeenCalledWith({\n      where: { id: 1 },\n    });\n  });\n});\n",
        checks: [
          {
            label: "Mock prisma dengan jest.fn",
            pattern: "findUnique: jest\\.fn\\(\\)",
          },
          {
            label: "Provider diganti useValue",
            pattern: "\\{ provide: PrismaService, useValue: prismaMock \\}",
          },
          {
            label: "Nilai async diatur mockResolvedValue",
            pattern: "mockResolvedValue\\(\\{[\\s\\S]*nama: \\\"Kopi\\\"",
          },
          {
            label: "Hasil dan panggilan diperiksa",
            pattern: "resolves\\.toEqual\\(\\{[\\s\\S]*toHaveBeenCalledWith\\(\\{\\s*where: \\{ id: 1 \\},?\\s*\\}\\)",
          },
        ],
        hint: "jest.clearAllMocks di beforeEach mencegah riwayat panggilan test sebelumnya mengotori test ini.",
        local: "Tambahkan kasus findUnique mengembalikan null dan service melempar NotFoundException, periksa dengan rejects.toThrow.",
        explain: "Mock provider membuat unit test cepat dan deterministik, database tidak ikut campur.",
      },
      points: ["useValue mengganti provider asli", "mockResolvedValue untuk async", "toHaveBeenCalledWith memeriksa panggilan"],
    },
    {
      title: "Test controller dengan service mock",
      intro: ["Controller tipis: tugasnya meneruskan input ke service dan mengembalikan hasilnya. Test controller karena itu cukup membuktikan ia memanggil service yang benar dengan argumen yang benar, logika bisnisnya sudah diuji di test service.", "Service diganti mock useValue berisi jest.fn. Controller diambil dari modul test sama seperti provider."],
      example: {
        lang: "ts",
        code: "const serviceMock = {\n  detail: jest.fn().mockResolvedValue({ id: 1, nama: \"Kopi\" }),\n};\nconst moduleRef = await Test.createTestingModule({\n  controllers: [ProdukController],\n  providers: [{ provide: ProdukService, useValue: serviceMock }],\n}).compile();",
        note: "Controller masuk daftar controllers, mock service masuk providers. Persis struktur modul aslinya dalam skala kecil.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt: "Tulis test ProdukController: serviceMock berisi detail jest.fn, modul test dengan controllers [ProdukController] dan provider mock, atur detail mockResolvedValue({ id: 1, nama: \"Kopi\" }), panggil controller.detail(1), periksa hasilnya dan serviceMock.detail dipanggil dengan 1.",
        starter: "import { Test } from \"@nestjs/testing\";\nimport { ProdukController } from \"./produk.controller\";\nimport { ProdukService } from \"./produk.service\";\n\ndescribe(\"ProdukController\", () => {\n  // mock, modul, dan test di sini\n});\n",
        solution: "import { Test } from \"@nestjs/testing\";\nimport { ProdukController } from \"./produk.controller\";\nimport { ProdukService } from \"./produk.service\";\n\ndescribe(\"ProdukController\", () => {\n  const serviceMock = {\n    detail: jest.fn(),\n  };\n  let controller: ProdukController;\n\n  beforeEach(async () => {\n    jest.clearAllMocks();\n    const moduleRef = await Test.createTestingModule({\n      controllers: [ProdukController],\n      providers: [{ provide: ProdukService, useValue: serviceMock }],\n    }).compile();\n    controller = moduleRef.get(ProdukController);\n  });\n\n  it(\"meneruskan id ke service dan mengembalikan hasilnya\", async () => {\n    serviceMock.detail.mockResolvedValue({ id: 1, nama: \"Kopi\" });\n    await expect(controller.detail(1)).resolves.toEqual({\n      id: 1,\n      nama: \"Kopi\",\n    });\n    expect(serviceMock.detail).toHaveBeenCalledWith(1);\n  });\n});\n",
        checks: [
          {
            label: "Service mock jest.fn",
            pattern: "detail: jest\\.fn\\(\\)",
          },
          {
            label: "Modul test controller plus mock",
            pattern: "controllers: \\[ProdukController\\],\\s*providers: \\[\\{ provide: ProdukService, useValue: serviceMock \\}\\]",
          },
          {
            label: "Hasil controller diperiksa",
            pattern: "controller\\.detail\\(1\\)\\)\\.resolves\\.toEqual",
          },
          {
            label: "Panggilan service diperiksa",
            pattern: "expect\\(serviceMock\\.detail\\)\\.toHaveBeenCalledWith\\(1\\)",
          },
        ],
        hint: "Kalau controller mulai berisi logika bisnis, test ini terasa kurang. Itu sinyal logikanya pindah ke service.",
        local: "Tambahkan test untuk method buat: DTO diteruskan utuh ke service.buatkan dan hasilnya dikembalikan.",
        explain: "Test controller menjaga kontrak HTTP tetap tipis dan jujur.",
      },
      points: ["Controller tipis, logika di service", "Mock service, periksa penerusan", "Struktur modul skala kecil"],
    },
    {
      title: "E2E test dengan supertest",
      intro: ["E2E test menjalankan aplikasi Nest sungguhan dalam proses test lalu menembaknya lewat HTTP dengan supertest. Ia membuktikan route, pipe, guard, dan serialisasi bekerja bersama, hal yang unit test tidak lihat.", "Aplikasi dibuat dari modul test, di-init di beforeAll, dan ditutup di afterAll. Lupa menutup aplikasi membuat Jest menggantung menunggu handle terbuka."],
      example: {
        lang: "ts",
        code: "const moduleRef = await Test.createTestingModule({\n  imports: [AppModule],\n}).compile();\napp = moduleRef.createNestApplication();\nawait app.init();\nawait request(app.getHttpServer())\n  .get(\"/produk\")\n  .expect(200);",
        note: "request dari supertest menerima server HTTP aplikasi. expect supertest memeriksa status dan body response.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt: "Tulis e2e test: beforeAll membangun modul dari AppModule, createNestApplication, app.init. Test GET /produk mengharap 200 dan body array, GET /produk/999999 mengharap 404. afterAll menutup app.close(). Import request dari supertest.",
        starter: "import { INestApplication } from \"@nestjs/common\";\nimport { Test } from \"@nestjs/testing\";\nimport request from \"supertest\";\nimport { AppModule } from \"../src/app.module\";\n\ndescribe(\"Produk (e2e)\", () => {\n  let app: INestApplication;\n\n  // beforeAll, test, afterAll di sini\n});\n",
        solution: "import { INestApplication } from \"@nestjs/common\";\nimport { Test } from \"@nestjs/testing\";\nimport request from \"supertest\";\nimport { AppModule } from \"../src/app.module\";\n\ndescribe(\"Produk (e2e)\", () => {\n  let app: INestApplication;\n\n  beforeAll(async () => {\n    const moduleRef = await Test.createTestingModule({\n      imports: [AppModule],\n    }).compile();\n    app = moduleRef.createNestApplication();\n    await app.init();\n  });\n\n  afterAll(async () => {\n    await app.close();\n  });\n\n  it(\"GET /produk mengembalikan daftar\", async () => {\n    const response = await request(app.getHttpServer())\n      .get(\"/produk\")\n      .expect(200);\n    expect(Array.isArray(response.body)).toBe(true);\n  });\n\n  it(\"GET /produk/999999 mengembalikan 404\", async () => {\n    await request(app.getHttpServer()).get(\"/produk/999999\").expect(404);\n  });\n});\n",
        checks: [
          {
            label: "Aplikasi dibuat dan di-init",
            pattern: "createNestApplication\\(\\)[\\s\\S]*await app\\.init\\(\\)",
          },
          {
            label: "Aplikasi ditutup setelah test",
            pattern: "afterAll\\(async \\(\\) => \\{\\s*await app\\.close\\(\\);\\s*\\}\\)",
          },
          {
            label: "GET daftar 200 dan array",
            pattern: "\\.get\\(\\\"/produk\\\"\\)\\s*\\.expect\\(200\\)[\\s\\S]*Array\\.isArray\\(response\\.body\\)",
          },
          {
            label: "GET tidak ada 404",
            pattern: "\\.get\\(\\\"/produk/999999\\\"\\)\\.expect\\(404\\)",
          },
        ],
        hint: "E2E menyentuh database sungguhan lewat AppModule, jadi arahkan ke database test, bukan database pengembangan.",
        local: "Jalankan npm run test:e2e. Tambahkan test POST /produk dengan body tidak valid mengharap 400 dari ValidationPipe.",
        explain: "Sedikit e2e untuk jalur kritis, banyak unit test untuk logika. Itulah piramida test yang sehat.",
      },
      points: ["Aplikasi utuh ditembak HTTP", "init di beforeAll, close di afterAll", "Sedikit e2e jalur kritis"],
    },
    {
      title: "Test guard",
      intro: ["Guard memutuskan request boleh lewat atau tidak. Mengujinya berarti memberi ExecutionContext palsu: reflector mock yang mengembalikan peran yang diizinkan, dan request mock berisi pengguna dengan peran tertentu.", "Uji dua arah: peran cocok mengembalikan true, peran tidak cocok mengembalikan false, dan route tanpa metadata peran selalu true."],
      example: {
        lang: "ts",
        code: "const reflector = { getAllAndOverride: jest.fn() };\nconst guard = new RolesGuard(reflector as never);\nreflector.getAllAndOverride.mockReturnValue([\"admin\"]);\nconst context = buatContext({ peran: \"pengguna\" });\nexpect(guard.canActivate(context)).toBe(false);",
        note: "Context palsu hanya perlu method yang benar-benar dibaca guard: getHandler, getClass, dan switchToHttp().getRequest().",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt: "Tulis test RolesGuard: reflector mock getAllAndOverride jest.fn, helper buatContext(peran) mengembalikan context dengan getHandler, getClass, dan switchToHttp().getRequest() berisi user { peran }. Kasus: peran admin diizinkan true saat metadata [\"admin\"], peran pengguna false, metadata undefined true.",
        starter: "import { ExecutionContext } from \"@nestjs/common\";\nimport { RolesGuard } from \"./roles.guard\";\n\ndescribe(\"RolesGuard\", () => {\n  // reflector, helper context, dan test di sini\n});\n",
        solution: "import { ExecutionContext } from \"@nestjs/common\";\nimport { RolesGuard } from \"./roles.guard\";\n\ndescribe(\"RolesGuard\", () => {\n  const reflector = { getAllAndOverride: jest.fn() };\n  const guard = new RolesGuard(reflector as never);\n\n  function buatContext(peran: string): ExecutionContext {\n    return {\n      getHandler: jest.fn(),\n      getClass: jest.fn(),\n      switchToHttp: () => ({\n        getRequest: () => ({ user: { peran } }),\n      }),\n    } as unknown as ExecutionContext;\n  }\n\n  beforeEach(() => jest.clearAllMocks());\n\n  it(\"mengizinkan peran yang cocok\", () => {\n    reflector.getAllAndOverride.mockReturnValue([\"admin\"]);\n    expect(guard.canActivate(buatContext(\"admin\"))).toBe(true);\n  });\n\n  it(\"menolak peran yang tidak cocok\", () => {\n    reflector.getAllAndOverride.mockReturnValue([\"admin\"]);\n    expect(guard.canActivate(buatContext(\"pengguna\"))).toBe(false);\n  });\n\n  it(\"mengizinkan route tanpa metadata peran\", () => {\n    reflector.getAllAndOverride.mockReturnValue(undefined);\n    expect(guard.canActivate(buatContext(\"pengguna\"))).toBe(true);\n  });\n});\n",
        checks: [
          {
            label: "Reflector mock",
            pattern: "getAllAndOverride: jest\\.fn\\(\\)",
          },
          {
            label: "Context palsu dengan user peran",
            pattern: "switchToHttp: \\(\\) => \\(\\{\\s*getRequest: \\(\\) => \\(\\{ user: \\{ peran \\} \\}\\),",
          },
          {
            label: "Peran cocok true, tidak cocok false",
            pattern: "canActivate\\(buatContext\\(\\\"admin\\\"\\)\\)\\)\\.toBe\\(true\\)[\\s\\S]*canActivate\\(buatContext\\(\\\"pengguna\\\"\\)\\)\\)\\.toBe\\(false\\)",
          },
          {
            label: "Tanpa metadata true",
            pattern: "mockReturnValue\\(undefined\\)[\\s\\S]*toBe\\(true\\)",
          },
        ],
        hint: "as unknown as ExecutionContext mengakui ini palsu sebagian, cukup untuk yang dibaca guard.",
        local: "Tambahkan kasus user undefined pada route ber-metadata admin, harus false bukan error.",
        explain: "Guard adalah keamanan. Test dua arahnya bukan opsional.",
      },
      points: ["Context palsu secukupnya", "Uji izinkan dan tolak", "Tanpa metadata berarti lolos"],
    },
    {
      title: "Test pipe",
      intro: ["Pipe mentransformasi dan memvalidasi input sebelum masuk controller. Pipe kustom adalah class biasa dengan method transform, jadi test-nya sesederhana memanggil transform dengan nilai baik dan nilai buruk.", "Nilai buruk harus melempar BadRequestException, yang Nest terjemahkan menjadi 400. Periksa dengan expect(() => ...).toThrow(BadRequestException)."],
      example: {
        lang: "ts",
        code: "const pipe = new ParseIdPipe();\nexpect(pipe.transform(\"42\")).toBe(42);\nexpect(() => pipe.transform(\"abc\")).toThrow(BadRequestException);",
        note: "Pipe tidak butuh modul test sama sekali. Instansiasi langsung adalah unit test termurni.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt: "Tulis test ParseIdPipe: transform(\"42\") menghasilkan 42, transform(\"0\") melempar BadRequestException, transform(\"abc\") melempar BadRequestException, transform(\"-5\") melempar BadRequestException.",
        starter: "import { BadRequestException } from \"@nestjs/common\";\nimport { ParseIdPipe } from \"./parse-id.pipe\";\n\ndescribe(\"ParseIdPipe\", () => {\n  const pipe = new ParseIdPipe();\n\n  // test transform di sini\n});\n",
        solution: "import { BadRequestException } from \"@nestjs/common\";\nimport { ParseIdPipe } from \"./parse-id.pipe\";\n\ndescribe(\"ParseIdPipe\", () => {\n  const pipe = new ParseIdPipe();\n\n  it(\"mengubah string angka menjadi number\", () => {\n    expect(pipe.transform(\"42\")).toBe(42);\n  });\n\n  it(\"menolak nol\", () => {\n    expect(() => pipe.transform(\"0\")).toThrow(BadRequestException);\n  });\n\n  it(\"menolak teks bukan angka\", () => {\n    expect(() => pipe.transform(\"abc\")).toThrow(BadRequestException);\n  });\n\n  it(\"menolak angka negatif\", () => {\n    expect(() => pipe.transform(\"-5\")).toThrow(BadRequestException);\n  });\n});\n",
        checks: [
          {
            label: "Transform sah menghasilkan number",
            pattern: "expect\\(pipe\\.transform\\(\\\"42\\\"\\)\\)\\.toBe\\(42\\)",
          },
          {
            label: "Nol ditolak",
            pattern: "pipe\\.transform\\(\\\"0\\\"\\)\\)\\.toThrow\\(BadRequestException\\)",
          },
          {
            label: "Teks ditolak",
            pattern: "pipe\\.transform\\(\\\"abc\\\"\\)\\)\\.toThrow\\(BadRequestException\\)",
          },
          {
            label: "Negatif ditolak",
            pattern: "pipe\\.transform\\(\\\"-5\\\"\\)\\)\\.toThrow\\(BadRequestException\\)",
          },
        ],
        hint: "Kasus batas 0 dan negatif adalah tempat bug validasi bersembunyi. Selalu uji keduanya.",
        local: "Tulis pipe-nya bila belum ada: Number(value), periksa integer dan lebih dari 0, selain itu lempar BadRequestException.",
        explain: "Pipe kecil, test kecil, tapi ia menjaga semua endpoint yang memakainya.",
      },
      points: ["transform dipanggil langsung", "Nilai buruk BadRequestException", "Uji batas 0 dan negatif"],
    },
    {
      title: "Coverage Jest dan ambang batas",
      intro: ["npm run test:cov menjalankan Jest dengan coverage. Konfigurasinya di package.json atau jest.config: collectCoverageFrom menentukan berkas yang dihitung, coverageThreshold menetapkan ambang minimal yang membuat CI gagal bila turun.", "Sama seperti Go, coverage adalah alat menemukan cabang belum teruji, bukan angka untuk dipamerkan. Ambang yang masuk akal menjaga regresi tanpa memaksa test asal-asalan."],
      example: {
        lang: "json",
        code: "{\n  \"jest\": {\n    \"collectCoverageFrom\": [\"**/*.service.ts\", \"**/*.controller.ts\"],\n    \"coverageThreshold\": {\n      \"global\": { \"lines\": 80, \"branches\": 70 }\n    }\n  }\n}",
        note: "Fokuskan collectCoverageFrom ke kode logika. Menghitung berkas module dan main hanya mengencerkan sinyal.",
      },
      exercise: {
        kind: "check",
        lang: "json",
        prompt: "Tulis konfigurasi jest dalam JSON: collectCoverageFrom berisi \"**/*.service.ts\" dan \"**/*.controller.ts\", coverageDirectory \"../coverage\", coverageThreshold global lines 80 dan branches 70. Bungkus dalam objek { \"jest\": { ... } }.",
        starter: "{\n  \"jest\": {\n    // konfigurasi coverage di sini\n  }\n}\n",
        solution: "{\n  \"jest\": {\n    \"collectCoverageFrom\": [\"**/*.service.ts\", \"**/*.controller.ts\"],\n    \"coverageDirectory\": \"../coverage\",\n    \"coverageThreshold\": {\n      \"global\": {\n        \"lines\": 80,\n        \"branches\": 70\n      }\n    }\n  }\n}\n",
        checks: [
          {
            label: "Coverage dari service dan controller",
            pattern: "\\\"collectCoverageFrom\\\": \\[\\\"\\*\\*/\\*\\.service\\.ts\\\", \\\"\\*\\*/\\*\\.controller\\.ts\\\"\\]",
          },
          {
            label: "Direktori coverage",
            pattern: "\\\"coverageDirectory\\\": \\\"\\.\\./coverage\\\"",
          },
          {
            label: "Ambang lines 80 branches 70",
            pattern: "\\\"coverageThreshold\\\": \\{[\\s\\S]*\\\"lines\\\": 80,[\\s\\S]*\\\"branches\\\": 70",
          },
        ],
        hint: "Branches lebih rendah dari lines itu wajar: cabang error memang lebih sulit dicapai, dan justru di situlah nilainya.",
        local: "Jalankan npm run test:cov, buka coverage/lcov-report/index.html, dan temukan cabang merah di service-mu.",
        explain: "Ambang coverage menjaga kualitas tidak mundur diam-diam.",
      },
      points: ["collectCoverageFrom fokus logika", "coverageThreshold menjaga regresi", "Branches menemukan jalur error"],
    },
    {
      title: "Test database yang aman",
      intro: ["Test yang menyentuh Prisma sungguhan adalah test integrasi: database khusus test, nama mengandung test, dan data dibersihkan antar test supaya urutan tidak berpengaruh. DATABASE_URL untuk test diset lewat berkas .env.test atau variabel CI, tidak pernah menunjuk produksi.", "Pembersihan paling sederhana: deleteMany pada tabel yang dipakai di afterEach, urutan dari tabel anak ke induk. Aplikasi dan koneksi ditutup di afterAll."],
      example: {
        lang: "ts",
        code: "beforeAll(() => {\n  const url = process.env.DATABASE_URL ?? \"\";\n  if (!url.includes(\"test\")) {\n    throw new Error(\"DATABASE_URL harus menunjuk database test\");\n  }\n});\nafterEach(async () => {\n  await prisma.produk.deleteMany();\n});",
        note: "Pagar nama database adalah perlindungan terakhir dari kecelakaan menghapus data asli.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt: "Tulis kerangka test integrasi ProdukService dengan Prisma asli: beforeAll memeriksa DATABASE_URL mengandung test (lempar Error bila tidak), membangun modul dengan ProdukService dan PrismaService asli, afterEach prisma.produk.deleteMany(), afterAll prisma.$disconnect(). Satu test: buat produk Kopi lewat service.buat lalu ambil daftar dan periksa panjangnya 1.",
        starter: "import { Test } from \"@nestjs/testing\";\nimport { PrismaService } from \"../prisma/prisma.service\";\nimport { ProdukService } from \"./produk.service\";\n\ndescribe(\"ProdukService integrasi\", () => {\n  let service: ProdukService;\n  let prisma: PrismaService;\n\n  // beforeAll, afterEach, afterAll, test di sini\n});\n",
        solution: "import { Test } from \"@nestjs/testing\";\nimport { PrismaService } from \"../prisma/prisma.service\";\nimport { ProdukService } from \"./produk.service\";\n\ndescribe(\"ProdukService integrasi\", () => {\n  let service: ProdukService;\n  let prisma: PrismaService;\n\n  beforeAll(async () => {\n    const url = process.env.DATABASE_URL ?? \"\";\n    if (!url.includes(\"test\")) {\n      throw new Error(\"DATABASE_URL harus menunjuk database test\");\n    }\n    const moduleRef = await Test.createTestingModule({\n      providers: [ProdukService, PrismaService],\n    }).compile();\n    service = moduleRef.get(ProdukService);\n    prisma = moduleRef.get(PrismaService);\n  });\n\n  afterEach(async () => {\n    await prisma.produk.deleteMany();\n  });\n\n  afterAll(async () => {\n    await prisma.$disconnect();\n  });\n\n  it(\"menyimpan dan membaca produk sungguhan\", async () => {\n    await service.buat({ nama: \"Kopi\", harga: 85000 });\n    const daftar = await service.daftar();\n    expect(daftar).toHaveLength(1);\n    expect(daftar[0].nama).toBe(\"Kopi\");\n  });\n});\n",
        checks: [
          {
            label: "Pagar database test",
            pattern: "url\\.includes\\(\\\"test\\\"\\)[\\s\\S]*DATABASE_URL harus menunjuk database test",
          },
          {
            label: "Prisma asli di modul test",
            pattern: "providers: \\[ProdukService, PrismaService\\]",
          },
          {
            label: "Data dibersihkan tiap test",
            pattern: "afterEach\\(async \\(\\) => \\{\\s*await prisma\\.produk\\.deleteMany\\(\\);\\s*\\}\\)",
          },
          {
            label: "Koneksi ditutup",
            pattern: "afterAll\\(async \\(\\) => \\{\\s*await prisma\\.\\$disconnect\\(\\);\\s*\\}\\)",
          },
          {
            label: "Simpan dan baca diperiksa",
            pattern: "service\\.buat\\(\\{ nama: \\\"Kopi\\\", harga: 85000 \\}\\)[\\s\\S]*toHaveLength\\(1\\)",
          },
        ],
        hint: "deleteMany tanpa where menghapus semua baris tabel. Itulah kenapa pagar nama database tidak boleh dilewati.",
        local: "Buat database toko_test, jalankan migrasi ke sana, set DATABASE_URL test, dan jalankan suite dua kali. Hasilnya harus identik.",
        explain: "Test integrasi membuktikan query Prisma dan skema benar-benar cocok, dengan pagar keamanan berlapis.",
      },
      points: ["Database test, pagar nama test", "deleteMany antar test", "Disconnect di afterAll"],
    },
  ],
  final: {
    title: "Ujian praktik: suite test modul produk NestJS",
    intro: "Gabungkan unit test service bermock, test controller, dan e2e supertest.",
    kind: "check",
    lang: "ts",
    prompt: "Tulis satu berkas berisi: (1) describe ProdukService dengan prismaMock useValue, test detail sukses mockResolvedValue Kopi dan detail tidak ditemukan mockResolvedValue null melempar NotFoundException. (2) describe ProdukController dengan serviceMock, test detail meneruskan id. (3) describe e2e supertest GET /produk 200 dan GET /produk/999999 404 dengan app.init dan app.close.",
    starter: "import { INestApplication, NotFoundException } from \"@nestjs/common\";\nimport { Test } from \"@nestjs/testing\";\nimport request from \"supertest\";\nimport { AppModule } from \"../src/app.module\";\nimport { PrismaService } from \"../src/prisma/prisma.service\";\nimport { ProdukController } from \"../src/produk/produk.controller\";\nimport { ProdukService } from \"../src/produk/produk.service\";\n\n// suite test lengkap di sini\n",
    solution: "import { INestApplication, NotFoundException } from \"@nestjs/common\";\nimport { Test } from \"@nestjs/testing\";\nimport request from \"supertest\";\nimport { AppModule } from \"../src/app.module\";\nimport { PrismaService } from \"../src/prisma/prisma.service\";\nimport { ProdukController } from \"../src/produk/produk.controller\";\nimport { ProdukService } from \"../src/produk/produk.service\";\n\ndescribe(\"ProdukService\", () => {\n  const prismaMock = { produk: { findUnique: jest.fn() } };\n  let service: ProdukService;\n\n  beforeEach(async () => {\n    jest.clearAllMocks();\n    const moduleRef = await Test.createTestingModule({\n      providers: [\n        ProdukService,\n        { provide: PrismaService, useValue: prismaMock },\n      ],\n    }).compile();\n    service = moduleRef.get(ProdukService);\n  });\n\n  it(\"detail mengembalikan produk\", async () => {\n    prismaMock.produk.findUnique.mockResolvedValue({\n      id: 1,\n      nama: \"Kopi\",\n      harga: 85000,\n    });\n    await expect(service.detail(1)).resolves.toMatchObject({ nama: \"Kopi\" });\n  });\n\n  it(\"detail tidak ditemukan melempar NotFoundException\", async () => {\n    prismaMock.produk.findUnique.mockResolvedValue(null);\n    await expect(service.detail(999)).rejects.toThrow(NotFoundException);\n  });\n});\n\ndescribe(\"ProdukController\", () => {\n  const serviceMock = { detail: jest.fn() };\n  let controller: ProdukController;\n\n  beforeEach(async () => {\n    jest.clearAllMocks();\n    const moduleRef = await Test.createTestingModule({\n      controllers: [ProdukController],\n      providers: [{ provide: ProdukService, useValue: serviceMock }],\n    }).compile();\n    controller = moduleRef.get(ProdukController);\n  });\n\n  it(\"meneruskan id ke service\", async () => {\n    serviceMock.detail.mockResolvedValue({ id: 1, nama: \"Kopi\" });\n    await expect(controller.detail(1)).resolves.toEqual({\n      id: 1,\n      nama: \"Kopi\",\n    });\n    expect(serviceMock.detail).toHaveBeenCalledWith(1);\n  });\n});\n\ndescribe(\"Produk e2e\", () => {\n  let app: INestApplication;\n\n  beforeAll(async () => {\n    const moduleRef = await Test.createTestingModule({\n      imports: [AppModule],\n    }).compile();\n    app = moduleRef.createNestApplication();\n    await app.init();\n  });\n\n  afterAll(async () => {\n    await app.close();\n  });\n\n  it(\"GET /produk 200\", async () => {\n    await request(app.getHttpServer()).get(\"/produk\").expect(200);\n  });\n\n  it(\"GET /produk/999999 404\", async () => {\n    await request(app.getHttpServer()).get(\"/produk/999999\").expect(404);\n  });\n});\n",
    checks: [
      {
        label: "Service bermock prisma",
        pattern: "describe\\(\\\"ProdukService\\\"[\\s\\S]*useValue: prismaMock",
      },
      {
        label: "Jalur sukses dan NotFound",
        pattern: "mockResolvedValue\\(\\{[\\s\\S]*nama: \\\"Kopi\\\"[\\s\\S]*mockResolvedValue\\(null\\)[\\s\\S]*rejects\\.toThrow\\(NotFoundException\\)",
      },
      {
        label: "Controller meneruskan id",
        pattern: "describe\\(\\\"ProdukController\\\"[\\s\\S]*toHaveBeenCalledWith\\(1\\)",
      },
      {
        label: "E2E supertest lengkap",
        pattern: "describe\\(\\\"Produk e2e\\\"[\\s\\S]*app\\.init\\(\\)[\\s\\S]*\\.get\\(\\\"/produk\\\"\\)\\.expect\\(200\\)[\\s\\S]*\\.expect\\(404\\)[\\s\\S]*app\\.close\\(\\)|describe\\(\\\"Produk e2e\\\"[\\s\\S]*app\\.close\\(\\)[\\s\\S]*\\.expect\\(404\\)",
      },
    ],
    hint: "Tiga lapis test, tiga describe. Service bermock, controller bermock, e2e aplikasi utuh.",
    local: "Jalankan npm test dan npm run test:e2e dengan database test. Suite ini pola standar modul NestJS produksi.",
    explain: "Piramida test NestJS lengkap dalam satu berkas: banyak unit, sedikit e2e, semua perilaku penting terkunci.",
  },
}

export const NESTJS_ARSITEKTUR: BeCourse = {
  slug: "nestjs-arsitektur",
  title: "Arsitektur NestJS",
  group: "ts",
  level: "Ahli",
  desc: "Arsitektur NestJS yang siap tumbuh: batas module, custom provider, interceptor, middleware, event dan queue dalam monolith, konfigurasi per environment, logging, dan struktur proyek tanpa overengineering.",
  refs: [
    ["Dokumentasi NestJS, Custom providers", "https://docs.nestjs.com/fundamentals/custom-providers"],
    ["Dokumentasi NestJS, Interceptors", "https://docs.nestjs.com/interceptors"],
    ["Dokumentasi NestJS, Middleware", "https://docs.nestjs.com/middleware"],
    ["Dokumentasi NestJS, Configuration", "https://docs.nestjs.com/techniques/configuration"],
  ],
  lessons: [
    {
      title: "Batas module: feature module dan exports",
      intro: ["Module adalah batas kepemilikan. Feature module seperti ProdukModule memiliki controller dan service-nya sendiri, dan hanya mengekspor yang memang dibutuhkan module lain, biasanya service-nya. Provider yang tidak diekspor tidak terlihat dari luar, dan itu fitur, bukan hambatan.", "Module lain yang butuh ProdukService mengimpor ProdukModule, bukan mendaftarkan ulang ProdukService sebagai provider sendiri. Mendaftarkan ulang membuat dua instance dan dua sumber kebenaran."],
      example: {
        lang: "ts",
        code: "@Module({\n  imports: [PrismaModule],\n  controllers: [ProdukController],\n  providers: [ProdukService],\n  exports: [ProdukService],\n})\nexport class ProdukModule {}",
        note: "exports adalah API publik module. Semakin kecil, semakin mudah module diubah tanpa merusak tetangga.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt: "Tulis ProdukModule yang mengimpor PrismaModule, controllers [ProdukController], providers [ProdukService], exports [ProdukService]. Lalu PesananModule yang mengimpor ProdukModule, controllers [PesananController], providers [PesananService].",
        starter: "import { Module } from \"@nestjs/common\";\nimport { PrismaModule } from \"../prisma/prisma.module\";\nimport { PesananController } from \"./pesanan.controller\";\nimport { PesananService } from \"./pesanan.service\";\nimport { ProdukController } from \"./produk.controller\";\nimport { ProdukService } from \"./produk.service\";\n\n// dua module di sini\n",
        solution: "import { Module } from \"@nestjs/common\";\nimport { PrismaModule } from \"../prisma/prisma.module\";\nimport { PesananController } from \"./pesanan.controller\";\nimport { PesananService } from \"./pesanan.service\";\nimport { ProdukController } from \"./produk.controller\";\nimport { ProdukService } from \"./produk.service\";\n\n@Module({\n  imports: [PrismaModule],\n  controllers: [ProdukController],\n  providers: [ProdukService],\n  exports: [ProdukService],\n})\nexport class ProdukModule {}\n\n@Module({\n  imports: [ProdukModule],\n  controllers: [PesananController],\n  providers: [PesananService],\n})\nexport class PesananModule {}\n",
        checks: [
          {
            label: "ProdukModule mengekspor service saja",
            pattern: "@Module\\(\\{\\s*imports: \\[PrismaModule\\],\\s*controllers: \\[ProdukController\\],\\s*providers: \\[ProdukService\\],\\s*exports: \\[ProdukService\\],\\s*\\}\\)\\s*export class ProdukModule",
          },
          {
            label: "PesananModule mengimpor ProdukModule",
            pattern: "@Module\\(\\{\\s*imports: \\[ProdukModule\\],\\s*controllers: \\[PesananController\\],\\s*providers: \\[PesananService\\],\\s*\\}\\)\\s*export class PesananModule",
          },
        ],
        hint: "PesananService kini bisa menyuntikkan ProdukService karena diekspor, tanpa tahu isi ProdukModule.",
        local: "Periksa module-mu: adakah provider yang didaftarkan di dua module? Ganti dengan imports dan exports.",
        explain: "Batas module yang bersih adalah arsitektur NestJS yang paling terasa manfaatnya sehari-hari.",
      },
      points: ["Exports adalah API publik module", "Impor module, bukan daftar ulang provider", "Provider tak diekspor tidak terlihat"],
    },
    {
      title: "Provider dan custom provider",
      intro: ["Provider biasa adalah class @Injectable yang didaftarkan dengan namanya. Custom provider memberi kendali penuh: useValue untuk nilai tetap atau mock, useFactory untuk nilai yang dibangun dari dependensi lain, useClass untuk mengganti implementasi di balik token.", "Token string atau Symbol memungkinkan menyuntikkan hal yang bukan class, misalnya konfigurasi atau klien eksternal, lewat @Inject(TOKEN)."],
      example: {
        lang: "ts",
        code: "export const OPSI_TOKO = \"OPSI_TOKO\";\n\nproviders: [\n  {\n    provide: OPSI_TOKO,\n    useFactory: (config: ConfigService) => ({\n      namaToko: config.getOrThrow<string>(\"NAMA_TOKO\"),\n      mataUang: \"IDR\",\n    }),\n    inject: [ConfigService],\n  },\n]",
        note: "useFactory menerima dependensi lewat inject, urutannya sama dengan parameter factory.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt: "Definisikan token OPSI_TOKO = \"OPSI_TOKO\" dan interface OpsiToko { namaToko: string; mataUang: string }. Daftarkan provider useFactory yang menyuntikkan ConfigService dan mengembalikan namaToko dari config.getOrThrow(\"NAMA_TOKO\") dan mataUang \"IDR\". Lalu class ProdukService menyuntikkannya dengan @Inject(OPSI_TOKO) private readonly opsi: OpsiToko.",
        starter: "import { Inject, Injectable } from \"@nestjs/common\";\nimport { ConfigService } from \"@nestjs/config\";\n\n// token, interface, provider, service di sini\n",
        solution: "import { Inject, Injectable } from \"@nestjs/common\";\nimport { ConfigService } from \"@nestjs/config\";\n\nexport const OPSI_TOKO = \"OPSI_TOKO\";\n\nexport interface OpsiToko {\n  namaToko: string;\n  mataUang: string;\n}\n\nexport const opsiTokoProvider = {\n  provide: OPSI_TOKO,\n  useFactory: (config: ConfigService): OpsiToko => ({\n    namaToko: config.getOrThrow<string>(\"NAMA_TOKO\"),\n    mataUang: \"IDR\",\n  }),\n  inject: [ConfigService],\n};\n\n@Injectable()\nexport class ProdukService {\n  constructor(@Inject(OPSI_TOKO) private readonly opsi: OpsiToko) {}\n\n  infoToko(): string {\n    return `${this.opsi.namaToko} (${this.opsi.mataUang})`;\n  }\n}\n",
        checks: [
          {
            label: "Token dan interface opsi",
            pattern: "export const OPSI_TOKO = \\\"OPSI_TOKO\\\";[\\s\\S]*interface OpsiToko \\{[\\s\\S]*namaToko: string;",
          },
          {
            label: "useFactory dengan inject ConfigService",
            pattern: "provide: OPSI_TOKO,[\\s\\S]*useFactory: \\(config: ConfigService\\)[\\s\\S]*inject: \\[ConfigService\\]",
          },
          {
            label: "Nilai dari config dan mata uang IDR",
            pattern: "config\\.getOrThrow<string>\\(\\\"NAMA_TOKO\\\"\\)[\\s\\S]*mataUang: \\\"IDR\\\"",
          },
          {
            label: "Disuntikkan dengan @Inject token",
            pattern: "@Inject\\(OPSI_TOKO\\) private readonly opsi: OpsiToko",
          },
        ],
        hint: "Di test, provider ini diganti useValue berisi opsi palsu. Itulah kekuatan token.",
        local: "Daftarkan opsiTokoProvider di ProdukModule, set NAMA_TOKO di .env, dan tampilkan infoToko lewat endpoint.",
        explain: "Custom provider adalah pintu resmi untuk konfigurasi dan klien eksternal yang bisa di-mock.",
      },
      points: ["useValue, useFactory, useClass", "Token untuk yang bukan class", "Mock mudah lewat token"],
    },
    {
      title: "Interceptor: membungkus response dan mengukur waktu",
      intro: ["Interceptor berjalan mengelilingi handler: sebelum dan sesudah. Dengan RxJS map ia mengubah bentuk response, misalnya membungkus semua response sukses dalam { data: ... }. Dengan tap ia mengamati tanpa mengubah, misalnya mencatat durasi.", "Interceptor global didaftarkan lewat APP_INTERCEPTOR atau app.useGlobalInterceptors. Urutan eksekusinya: middleware, guard, interceptor sebelum, pipe, handler, interceptor sesudah."],
      example: {
        lang: "ts",
        code: "@Injectable()\nexport class BungkusResponseInterceptor implements NestInterceptor {\n  intercept(context: ExecutionContext, next: CallHandler) {\n    return next.handle().pipe(\n      map((data) => ({ data })),\n    );\n  }\n}",
        note: "next.handle() menjalankan handler. map mengubah hasil akhirnya sebelum dikirim ke client.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt: "Tulis LoggingInterceptor implements NestInterceptor: catat waktu mulai dengan Date.now(), panggil next.handle().pipe(tap(() => ...)) yang mencatat lewat Logger berapa milidetik request berjalan beserta method dan url dari context.switchToHttp().getRequest(). Kembalikan observable-nya.",
        starter: "import {\n  CallHandler,\n  ExecutionContext,\n  Injectable,\n  Logger,\n  NestInterceptor,\n} from \"@nestjs/common\";\nimport { Observable, tap } from \"rxjs\";\n\n@Injectable()\nexport class LoggingInterceptor implements NestInterceptor {\n  private readonly logger = new Logger(LoggingInterceptor.name);\n\n  // intercept di sini\n}\n",
        solution: "import {\n  CallHandler,\n  ExecutionContext,\n  Injectable,\n  Logger,\n  NestInterceptor,\n} from \"@nestjs/common\";\nimport { Observable, tap } from \"rxjs\";\n\n@Injectable()\nexport class LoggingInterceptor implements NestInterceptor {\n  private readonly logger = new Logger(LoggingInterceptor.name);\n\n  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {\n    const request = context.switchToHttp().getRequest();\n    const mulai = Date.now();\n    return next.handle().pipe(\n      tap(() => {\n        const durasi = Date.now() - mulai;\n        this.logger.log(`${request.method} ${request.url} ${durasi}ms`);\n      }),\n    );\n  }\n}\n",
        checks: [
          {
            label: "Mengimplementasikan NestInterceptor",
            pattern: "class LoggingInterceptor implements NestInterceptor",
          },
          {
            label: "Request dan waktu mulai diambil",
            pattern: "context\\.switchToHttp\\(\\)\\.getRequest\\(\\)[\\s\\S]*const mulai = Date\\.now\\(\\)",
          },
          {
            label: "tap mencatat durasi tanpa mengubah response",
            pattern: "next\\.handle\\(\\)\\.pipe\\(\\s*tap\\(\\(\\) => \\{[\\s\\S]*Date\\.now\\(\\) - mulai[\\s\\S]*this\\.logger\\.log",
          },
        ],
        hint: "tap mengamati, map mengubah. Untuk logging pakai tap agar response tidak berubah bentuk.",
        local: "Daftarkan global di main.ts dengan useGlobalInterceptors, lalu curl beberapa endpoint dan baca log durasinya.",
        explain: "Interceptor adalah tempat cross-cutting concern NestJS: logging, transformasi response, cache.",
      },
      points: ["tap mengamati, map mengubah", "Berjalan mengelilingi handler", "Cross-cutting concern di interceptor"],
    },
    {
      title: "Middleware: request id untuk semua route",
      intro: ["Middleware berjalan paling awal, sebelum guard dan interceptor, dan akrab dengan request dan response mentah. Cocok untuk request id, logging awal, dan header keamanan. Ia tidak tahu handler mana yang akan jalan.", "Middleware class mengimplementasikan NestMiddleware dengan method use(req, res, next). Pendaftaran dan cakupan route diatur di method configure module lewat MiddlewareConsumer."],
      example: {
        lang: "ts",
        code: "@Injectable()\nexport class RequestIdMiddleware implements NestMiddleware {\n  use(req: Request, res: Response, next: NextFunction) {\n    const id = randomUUID();\n    req.headers[\"x-request-id\"] = id;\n    res.setHeader(\"x-request-id\", id);\n    next();\n  }\n}",
        note: "Memanggil next() wajib. Lupa memanggilnya membuat request menggantung selamanya.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt: "Tulis RequestIdMiddleware implements NestMiddleware yang membuat randomUUID dari node:crypto, menyimpannya di req.headers[\"x-request-id\"], memasang header response x-request-id, lalu next(). Lalu AppModule implements NestModule dengan configure(consumer) menerapkan middleware untuk semua route forRoutes(\"*\").",
        starter: "import { MiddlewareConsumer, Module, NestModule } from \"@nestjs/common\";\nimport { randomUUID } from \"node:crypto\";\nimport { NextFunction, Request, Response } from \"express\";\n\n// middleware dan AppModule di sini\n",
        solution: "import {\n  Injectable,\n  MiddlewareConsumer,\n  Module,\n  NestMiddleware,\n  NestModule,\n} from \"@nestjs/common\";\nimport { randomUUID } from \"node:crypto\";\nimport { NextFunction, Request, Response } from \"express\";\n\n@Injectable()\nexport class RequestIdMiddleware implements NestMiddleware {\n  use(req: Request, res: Response, next: NextFunction) {\n    const id = randomUUID();\n    req.headers[\"x-request-id\"] = id;\n    res.setHeader(\"x-request-id\", id);\n    next();\n  }\n}\n\n@Module({})\nexport class AppModule implements NestModule {\n  configure(consumer: MiddlewareConsumer) {\n    consumer.apply(RequestIdMiddleware).forRoutes(\"*\");\n  }\n}\n",
        checks: [
          {
            label: "Middleware membuat request id",
            pattern: "class RequestIdMiddleware implements NestMiddleware[\\s\\S]*const id = randomUUID\\(\\)",
          },
          {
            label: "Header request dan response dipasang",
            pattern: "req\\.headers\\[\\\"x-request-id\\\"\\] = id;[\\s\\S]*res\\.setHeader\\(\\\"x-request-id\\\", id\\);[\\s\\S]*next\\(\\);",
          },
          {
            label: "Diterapkan ke semua route",
            pattern: "configure\\(consumer: MiddlewareConsumer\\) \\{\\s*consumer\\.apply\\(RequestIdMiddleware\\)\\.forRoutes\\(\\\"\\*\\\"\\);\\s*\\}",
          },
        ],
        hint: "Request id yang sama muncul di log dan response, jadi laporan pengguna bisa ditelusuri ke log server.",
        local: "Curl endpoint apa pun dan periksa header x-request-id di response. Sertakan id itu di log interceptor lesson sebelumnya.",
        explain: "Middleware untuk urusan HTTP mentah, interceptor untuk urusan handler. Memilih yang tepat menjaga arsitektur bersih.",
      },
      points: ["Middleware paling awal, HTTP mentah", "next wajib dipanggil", "Request id menelusuri log"],
    },
    {
      title: "Event dan queue di dalam monolith",
      intro: ["Tidak semua pekerjaan harus selesai sebelum response dikirim. Mengirim email, membuat laporan, dan memproses gambar bisa jadi event: service memancarkan pesanan.dibuat, handler lain bereaksi. Di dalam monolith NestJS, @nestjs/event-emitter menyediakan EventEmitter2 dan decorator @OnEvent.", "Event di dalam proses hilang bila aplikasi mati di tengah. Untuk pekerjaan yang tidak boleh hilang, antrean persisten seperti BullMQ dengan Redis adalah langkah berikutnya, dibahas di course microservices. Mulailah dari event, naik kelas saat kebutuhan nyata muncul."],
      example: {
        lang: "ts",
        code: "this.eventEmitter.emit(\"pesanan.dibuat\", { pesananId: pesanan.id });\n\n@OnEvent(\"pesanan.dibuat\")\nasync kirimEmailKonfirmasi(payload: { pesananId: number }) {\n  this.logger.log(`kirim email untuk pesanan ${payload.pesananId}`);\n}",
        note: "Pemancar tidak tahu siapa pendengarnya. Menambah reaksi baru tidak mengubah kode pesanan.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt: "Tulis PesananService yang menyuntikkan EventEmitter2 dan method buat() mengembalikan { id: 1 } setelah emit \"pesanan.dibuat\" berisi { pesananId: 1 }. Lalu NotifikasiService dengan @OnEvent(\"pesanan.dibuat\") method kirimEmailKonfirmasi(payload) yang mencatat log berisi pesananId. Daftarkan EventEmitterModule.forRoot() dalam komentar module.",
        starter: "import { Injectable, Logger } from \"@nestjs/common\";\nimport { EventEmitter2, OnEvent } from \"@nestjs/event-emitter\";\n\n// service pemancar dan pendengar di sini\n",
        solution: "import { Injectable, Logger } from \"@nestjs/common\";\nimport { EventEmitter2, OnEvent } from \"@nestjs/event-emitter\";\n\n@Injectable()\nexport class PesananService {\n  constructor(private readonly eventEmitter: EventEmitter2) {}\n\n  async buat() {\n    const pesanan = { id: 1 };\n    this.eventEmitter.emit(\"pesanan.dibuat\", { pesananId: pesanan.id });\n    return pesanan;\n  }\n}\n\n@Injectable()\nexport class NotifikasiService {\n  private readonly logger = new Logger(NotifikasiService.name);\n\n  @OnEvent(\"pesanan.dibuat\")\n  async kirimEmailKonfirmasi(payload: { pesananId: number }) {\n    this.logger.log(`kirim email untuk pesanan ${payload.pesananId}`);\n  }\n}\n\n// Di AppModule: imports: [EventEmitterModule.forRoot()]\n",
        checks: [
          {
            label: "Event dipancarkan setelah pesanan dibuat",
            pattern: "this\\.eventEmitter\\.emit\\(\\\"pesanan\\.dibuat\\\", \\{ pesananId: pesanan\\.id \\}\\)",
          },
          {
            label: "Pendengar dengan OnEvent",
            pattern: "@OnEvent\\(\\\"pesanan\\.dibuat\\\"\\)[\\s\\S]*kirimEmailKonfirmasi\\(payload: \\{ pesananId: number \\}\\)",
          },
          {
            label: "Module event didaftarkan",
            pattern: "EventEmitterModule\\.forRoot\\(\\)",
          },
        ],
        hint: "Nama event memakai pola benda.kejadian lampau: pesanan.dibuat, pembayaran.gagal. Konsisten sejak awal.",
        local: "Install @nestjs/event-emitter, daftarkan module-nya, buat pesanan lewat endpoint, dan lihat log email muncul tanpa memperlambat response.",
        explain: "Event memisahkan reaksi dari aksi. Queue persisten adalah evolusinya saat keandalan dituntut.",
      },
      points: ["Emit event, pendengar bereaksi", "Event dalam proses bisa hilang", "Queue persisten saat keandalan dituntut"],
    },
    {
      title: "Konfigurasi per environment",
      intro: ["Konfigurasi berbeda per environment: lokal, test, produksi. Pola NestJS: ConfigModule membaca berkas .env sesuai NODE_ENV, fungsi validate menolak konfigurasi tidak valid saat startup, dan registerAs mengelompokkan konfigurasi per namespace yang disuntikkan dengan tipe aman.", "Secret tidak pernah masuk repo. .env masuk .gitignore, .env.example berisi nama variabel tanpa nilai, dan produksi menerima secret dari platform deploy."],
      example: {
        lang: "ts",
        code: "ConfigModule.forRoot({\n  isGlobal: true,\n  envFilePath: `.env.${process.env.NODE_ENV ?? \"development\"}`,\n  validate,\n  load: [konfigurasiToko],\n})",
        note: "envFilePath dinamis membuat .env.test otomatis dipakai saat test, tanpa mengubah kode.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt: "Tulis konfigurasiToko dengan registerAs(\"toko\", ...) mengembalikan namaToko dari process.env.NAMA_TOKO dan port dari Number(process.env.PORT ?? 3000). Tulis validate(config) yang melempar Error bila DATABASE_URL kosong. Daftarkan ConfigModule.forRoot isGlobal true, envFilePath dinamis NODE_ENV, validate, load [konfigurasiToko].",
        starter: "import { ConfigModule, registerAs } from \"@nestjs/config\";\n\n// namespace, validate, pendaftaran di sini\n",
        solution: "import { ConfigModule, registerAs } from \"@nestjs/config\";\n\nexport const konfigurasiToko = registerAs(\"toko\", () => ({\n  namaToko: process.env.NAMA_TOKO,\n  port: Number(process.env.PORT ?? 3000),\n}));\n\nexport function validate(config: Record<string, unknown>) {\n  if (!config.DATABASE_URL) {\n    throw new Error(\"DATABASE_URL wajib ada\");\n  }\n  return config;\n}\n\nexport const configModule = ConfigModule.forRoot({\n  isGlobal: true,\n  envFilePath: `.env.${process.env.NODE_ENV ?? \"development\"}`,\n  validate,\n  load: [konfigurasiToko],\n});\n",
        checks: [
          {
            label: "Namespace registerAs toko",
            pattern: "registerAs\\(\\\"toko\\\", \\(\\) => \\(\\{[\\s\\S]*namaToko: process\\.env\\.NAMA_TOKO,[\\s\\S]*port: Number\\(process\\.env\\.PORT \\?\\? 3000\\)",
          },
          {
            label: "Validate menolak DATABASE_URL kosong",
            pattern: "if \\(!config\\.DATABASE_URL\\) \\{\\s*throw new Error\\(\\\"DATABASE_URL wajib ada\\\"\\);",
          },
          {
            label: "envFilePath per environment",
            pattern: "envFilePath: `\\.env\\.\\$\\{process\\.env\\.NODE_ENV \\?\\? \\\"development\\\"\\}`",
          },
          {
            label: "ConfigModule global dengan load",
            pattern: "ConfigModule\\.forRoot\\(\\{[\\s\\S]*isGlobal: true,[\\s\\S]*load: \\[konfigurasiToko\\]",
          },
        ],
        hint: "Namespace menyuntikkan konfigurasi bertipe: @Inject(konfigurasiToko.KEY) memberi objek toko yang jelas bentuknya.",
        local: "Buat .env.development dan .env.test dengan DATABASE_URL berbeda, jalankan aplikasi dan test, buktikan masing-masing membaca berkasnya.",
        explain: "Konfigurasi per environment yang tervalidasi membuat deploy membosankan, dan itu pujian.",
      },
      points: ["envFilePath sesuai NODE_ENV", "validate gagal cepat", "registerAs namespace bertipe"],
    },
    {
      title: "Logging NestJS yang berguna",
      intro: ["Logger bawaan NestJS memberi konteks nama class di tiap baris. Pakai level yang tepat: log untuk kejadian normal penting, warn untuk yang patut diperhatikan, error untuk kegagalan beserta stack-nya. Di produksi, format dan tujuan log diserahkan ke platform, aplikasi cukup menulis ke stdout.", "Yang tidak pernah masuk log: password, token, secret, dan data pribadi berlebihan. Yang selalu membantu: request id, id entitas, dan durasi."],
      example: {
        lang: "ts",
        code: "private readonly logger = new Logger(ProdukService.name);\n\nthis.logger.log(`produk ${produk.id} dibuat`);\nthis.logger.warn(`stok produk ${produk.id} menipis`);\nthis.logger.error(\"gagal menyimpan produk\", error.stack);",
        note: "Konteks class otomatis tercetak, jadi sumber log langsung ketahuan tanpa menulisnya manual.",
      },
      exercise: {
        kind: "check",
        lang: "ts",
        prompt: "Tulis ProdukService dengan logger Logger(ProdukService.name) dan method buat(nama: string): bila nama kosong, logger.warn(\"percobaan buat produk tanpa nama\") lalu lempar BadRequestException. Bila sah, buat produk { id: 1, nama }, logger.log berisi id produk, kembalikan produk. Tangkap error tak terduga dengan logger.error berisi pesan dan stack lalu lempar ulang.",
        starter: "import { BadRequestException, Injectable, Logger } from \"@nestjs/common\";\n\n@Injectable()\nexport class ProdukService {\n  private readonly logger = new Logger(ProdukService.name);\n\n  // method buat di sini\n}\n",
        solution: "import { BadRequestException, Injectable, Logger } from \"@nestjs/common\";\n\n@Injectable()\nexport class ProdukService {\n  private readonly logger = new Logger(ProdukService.name);\n\n  async buat(nama: string) {\n    if (!nama.trim()) {\n      this.logger.warn(\"percobaan buat produk tanpa nama\");\n      throw new BadRequestException(\"nama wajib diisi\");\n    }\n    try {\n      const produk = { id: 1, nama };\n      this.logger.log(`produk ${produk.id} dibuat`);\n      return produk;\n    } catch (error) {\n      this.logger.error(\"gagal membuat produk\", (error as Error).stack);\n      throw error;\n    }\n  }\n}\n",
        checks: [
          {
            label: "Logger berkonteks class",
            pattern: "new Logger\\(ProdukService\\.name\\)",
          },
          {
            label: "Warn untuk input tidak sah",
            pattern: "this\\.logger\\.warn\\(\\\"percobaan buat produk tanpa nama\\\"\\)[\\s\\S]*throw new BadRequestException",
          },
          {
            label: "Log sukses berisi id",
            pattern: "this\\.logger\\.log\\(`produk \\$\\{produk\\.id\\} dibuat`\\)",
          },
          {
            label: "Error dicatat dengan stack dan dilempar ulang",
            pattern: "this\\.logger\\.error\\(\\\"gagal membuat produk\\\", \\(error as Error\\)\\.stack\\);[\\s\\S]*throw error;",
          },
        ],
        hint: "Error dicatat sekali di tempat ia ditangani atau dilempar ulang dengan konteks baru, bukan di setiap lapis yang dilewatinya.",
        local: "Matikan level log tertentu lewat Logger.overrideLogger atau opsi NestFactory, dan lihat bedanya di output.",
        explain: "Log yang rapi adalah separuh observability. Sisanya metrics dan tracing di course deploy.",
      },
      points: ["Logger berkonteks class", "Level log yang tepat", "Jangan log data sensitif"],
    },
    {
      title: "Struktur proyek NestJS yang siap tumbuh",
      intro: ["Struktur mengikuti fitur: src/produk, src/pesanan, src/auth, masing-masing berisi module, controller, service, dto, dan spec-nya. Folder common hanya untuk yang benar-benar dipakai lintas fitur: guard, interceptor, pipe, decorator. Folder config untuk namespace konfigurasi.", "Hindari overengineering khas NestJS: folder domain, application, infrastructure di tiap fitur sebelum tim dan kompleksitas menuntutnya. Modular monolith yang rapi mengalahkan microservices prematur hampir selalu."],
      example: {
        lang: "text",
        code: "src/\n  main.ts\n  app.module.ts\n  config/\n    toko.config.ts\n    validate.ts\n  common/\n    guards/\n    interceptors/\n    pipes/\n  prisma/\n    prisma.module.ts\n    prisma.service.ts\n  produk/\n    produk.module.ts\n    produk.controller.ts\n    produk.service.ts\n    produk.service.spec.ts\n    dto/\n  pesanan/\n  auth/\ntest/\n  produk.e2e-spec.ts",
        note: "Spec tinggal di sebelah kode yang diuji, e2e di folder test. Persis bawaan Nest CLI.",
      },
      exercise: {
        kind: "check",
        lang: "text",
        prompt: "Tulis struktur proyek NestJS toko: src/main.ts, src/app.module.ts, src/config berisi toko.config.ts dan validate.ts, src/common berisi guards, interceptors, pipes, src/prisma berisi prisma.module.ts dan prisma.service.ts, src/produk berisi module, controller, service, service.spec, dto, src/pesanan, src/auth, dan test/produk.e2e-spec.ts. Indentasi spasi, satu entri per baris.",
        starter: "# struktur proyek di sini\n",
        solution: "src/\n  main.ts\n  app.module.ts\n  config/\n    toko.config.ts\n    validate.ts\n  common/\n    guards/\n    interceptors/\n    pipes/\n  prisma/\n    prisma.module.ts\n    prisma.service.ts\n  produk/\n    produk.module.ts\n    produk.controller.ts\n    produk.service.ts\n    produk.service.spec.ts\n    dto/\n  pesanan/\n  auth/\ntest/\n  produk.e2e-spec.ts\n",
        checks: [
          {
            label: "Entrypoint dan app module",
            pattern: "src/[\\s\\S]*main\\.ts[\\s\\S]*app\\.module\\.ts",
          },
          {
            label: "Config dan common terpisah",
            pattern: "config/[\\s\\S]*toko\\.config\\.ts[\\s\\S]*common/[\\s\\S]*guards/[\\s\\S]*interceptors/[\\s\\S]*pipes/",
          },
          {
            label: "Fitur produk lengkap dengan spec dan dto",
            pattern: "produk/[\\s\\S]*produk\\.module\\.ts[\\s\\S]*produk\\.controller\\.ts[\\s\\S]*produk\\.service\\.spec\\.ts[\\s\\S]*dto/",
          },
          {
            label: "E2E di folder test",
            pattern: "test/[\\s\\S]*produk\\.e2e-spec\\.ts",
          },
        ],
        hint: "Bila common mulai berisi logika bisnis satu fitur, itu tanda ia harus pulang ke folder fiturnya.",
        local: "Bandingkan proyekmu. Pindahkan satu guard atau pipe yang hanya dipakai satu fitur keluar dari common.",
        explain: "Struktur per fitur plus common yang ramping adalah arsitektur NestJS yang tahan bertahun-tahun.",
      },
      points: ["Folder per fitur, spec di sebelahnya", "common hanya lintas fitur", "Modular monolith sebelum microservices"],
    },
  ],
  final: {
    title: "Ujian praktik: fondasi arsitektur NestJS",
    intro: "Rangkai module berbatas jelas, custom provider, interceptor, middleware, event, dan konfigurasi.",
    kind: "check",
    lang: "ts",
    prompt: "Tulis satu berkas berisi: (1) Token OPSI_TOKO dan provider useFactory dari ConfigService. (2) LoggingInterceptor tap durasi. (3) RequestIdMiddleware randomUUID. (4) ProdukModule imports PrismaModule, controllers, providers [ProdukService, opsiTokoProvider], exports [ProdukService]. (5) AppModule imports ConfigModule.forRoot isGlobal envFilePath dinamis validate load, EventEmitterModule.forRoot, ProdukModule, implements NestModule configure middleware semua route, dan provider APP_INTERCEPTOR useClass LoggingInterceptor.",
    starter: "import {\n  CallHandler,\n  ExecutionContext,\n  Injectable,\n  Logger,\n  MiddlewareConsumer,\n  Module,\n  NestInterceptor,\n  NestMiddleware,\n  NestModule,\n} from \"@nestjs/common\";\nimport { ConfigModule, ConfigService, registerAs } from \"@nestjs/config\";\nimport { APP_INTERCEPTOR } from \"@nestjs/core\";\nimport { EventEmitterModule } from \"@nestjs/event-emitter\";\nimport { randomUUID } from \"node:crypto\";\nimport { NextFunction, Request, Response } from \"express\";\nimport { Observable, tap } from \"rxjs\";\nimport { PrismaModule } from \"./prisma/prisma.module\";\nimport { ProdukController } from \"./produk/produk.controller\";\nimport { ProdukService } from \"./produk/produk.service\";\n\n// fondasi arsitektur lengkap di sini\n",
    solution: "import {\n  CallHandler,\n  ExecutionContext,\n  Injectable,\n  Logger,\n  MiddlewareConsumer,\n  Module,\n  NestInterceptor,\n  NestMiddleware,\n  NestModule,\n} from \"@nestjs/common\";\nimport { ConfigModule, ConfigService, registerAs } from \"@nestjs/config\";\nimport { APP_INTERCEPTOR } from \"@nestjs/core\";\nimport { EventEmitterModule } from \"@nestjs/event-emitter\";\nimport { randomUUID } from \"node:crypto\";\nimport { NextFunction, Request, Response } from \"express\";\nimport { Observable, tap } from \"rxjs\";\nimport { PrismaModule } from \"./prisma/prisma.module\";\nimport { ProdukController } from \"./produk/produk.controller\";\nimport { ProdukService } from \"./produk/produk.service\";\n\nexport const OPSI_TOKO = \"OPSI_TOKO\";\n\nexport const opsiTokoProvider = {\n  provide: OPSI_TOKO,\n  useFactory: (config: ConfigService) => ({\n    namaToko: config.getOrThrow<string>(\"NAMA_TOKO\"),\n    mataUang: \"IDR\",\n  }),\n  inject: [ConfigService],\n};\n\nexport const konfigurasiToko = registerAs(\"toko\", () => ({\n  namaToko: process.env.NAMA_TOKO,\n  port: Number(process.env.PORT ?? 3000),\n}));\n\nexport function validate(config: Record<string, unknown>) {\n  if (!config.DATABASE_URL) {\n    throw new Error(\"DATABASE_URL wajib ada\");\n  }\n  return config;\n}\n\n@Injectable()\nexport class LoggingInterceptor implements NestInterceptor {\n  private readonly logger = new Logger(LoggingInterceptor.name);\n\n  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {\n    const request = context.switchToHttp().getRequest();\n    const mulai = Date.now();\n    return next.handle().pipe(\n      tap(() => {\n        this.logger.log(\n          `${request.method} ${request.url} ${Date.now() - mulai}ms`,\n        );\n      }),\n    );\n  }\n}\n\n@Injectable()\nexport class RequestIdMiddleware implements NestMiddleware {\n  use(req: Request, res: Response, next: NextFunction) {\n    const id = randomUUID();\n    req.headers[\"x-request-id\"] = id;\n    res.setHeader(\"x-request-id\", id);\n    next();\n  }\n}\n\n@Module({\n  imports: [PrismaModule],\n  controllers: [ProdukController],\n  providers: [ProdukService, opsiTokoProvider],\n  exports: [ProdukService],\n})\nexport class ProdukModule {}\n\n@Module({\n  imports: [\n    ConfigModule.forRoot({\n      isGlobal: true,\n      envFilePath: `.env.${process.env.NODE_ENV ?? \"development\"}`,\n      validate,\n      load: [konfigurasiToko],\n    }),\n    EventEmitterModule.forRoot(),\n    ProdukModule,\n  ],\n  providers: [{ provide: APP_INTERCEPTOR, useClass: LoggingInterceptor }],\n})\nexport class AppModule implements NestModule {\n  configure(consumer: MiddlewareConsumer) {\n    consumer.apply(RequestIdMiddleware).forRoutes(\"*\");\n  }\n}\n",
    checks: [
      {
        label: "Custom provider useFactory",
        pattern: "provide: OPSI_TOKO,[\\s\\S]*useFactory: \\(config: ConfigService\\)[\\s\\S]*inject: \\[ConfigService\\]",
      },
      {
        label: "Interceptor logging durasi",
        pattern: "class LoggingInterceptor implements NestInterceptor[\\s\\S]*tap\\(\\(\\) => \\{[\\s\\S]*Date\\.now\\(\\) - mulai",
      },
      {
        label: "Middleware request id",
        pattern: "class RequestIdMiddleware implements NestMiddleware[\\s\\S]*randomUUID\\(\\)[\\s\\S]*next\\(\\);",
      },
      {
        label: "ProdukModule berbatas jelas",
        pattern: "providers: \\[ProdukService, opsiTokoProvider\\],\\s*exports: \\[ProdukService\\]",
      },
      {
        label: "AppModule lengkap",
        pattern: "ConfigModule\\.forRoot\\(\\{[\\s\\S]*envFilePath:[\\s\\S]*EventEmitterModule\\.forRoot\\(\\)[\\s\\S]*APP_INTERCEPTOR, useClass: LoggingInterceptor[\\s\\S]*forRoutes\\(\\\"\\*\\\"\\)",
      },
    ],
    hint: "Susun token dan provider, interceptor, middleware, feature module, lalu AppModule sebagai perakit.",
    local: "Pasang di proyekmu, curl endpoint produk, dan periksa header x-request-id serta log durasi. Kerangka ini dipakai proyek akhir NestJS nanti.",
    explain: "Modular monolith NestJS yang rapi: batas jelas, konfigurasi tervalidasi, observability dasar, tanpa overengineering.",
  },
}
