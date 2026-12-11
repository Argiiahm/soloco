/* Dokumentasi lengkap jalur Go lanjutan bagian 2 (Fase BE-DOK-2):
   Testing Go, Arsitektur Go, Proyek Akhir Go. Urutan array sama
   dengan urutan lesson di backend-be4.ts dan backend-be5.ts.
   Materi parafrase original Bahasa Indonesia, grounded ke go.dev,
   pkg.go.dev, dan dokumentasi Gin. */
import type { BeDocs } from "./backend-data"

const GO_TESTING: [string, string] = [
  "Dokumentasi Go, package testing",
  "https://pkg.go.dev/testing",
]
const GO_HTTPTEST: [string, string] = [
  "pkg.go.dev, net/http/httptest",
  "https://pkg.go.dev/net/http/httptest",
]
const GO_SLOG: [string, string] = [
  "pkg.go.dev, log/slog",
  "https://pkg.go.dev/log/slog",
]
const GO_ERRORS: [string, string] = [
  "Blog Go, Working with Errors in Go 1.13",
  "https://go.dev/blog/go1.13-errors",
]
const GIN_DOCS: [string, string] = [
  "Dokumentasi Gin",
  "https://gin-gonic.com/en/docs/",
]
const GO_LAYOUT: [string, string] = [
  "Dokumentasi Go, Organizing a Go module",
  "https://go.dev/doc/modules/layout",
]

export const DOCS_GO3: Record<string, BeDocs[]> = {
  "go-testing": [
    {
      definisi:
        "Test di Go adalah function bernama TestXxx di berkas berakhiran _test.go, menerima *testing.T. Perintah go test menjalankan semuanya. Test dipakai untuk mengunci perilaku kode: bila perubahan besok merusak aturan hari ini, test yang gagal memberi tahu sebelum pengguna yang menemukan.",
      sintaks: {
        lang: "go",
        code: `func TestTotalHarga(t *testing.T) {
\thasil := TotalHarga([]Item{{Harga: 85000, Jumlah: 2}})
\tif hasil != 170000 {
\t\tt.Errorf("TotalHarga = %d, mau 170000", hasil)
\t}
}`,
      },
      tabel: {
        judul: "Perintah dan fungsi testing dasar",
        kolom: ["Perintah / fungsi", "Arti", "Catatan"],
        baris: [
          [
            "go test ./...",
            "Jalankan test semua package",
            "Titik awal setiap verifikasi.",
          ],
          [
            "go test -run TestTotal ./...",
            "Jalankan test yang cocok pola",
            "Berguna saat fokus satu kasus.",
          ],
          [
            "go test -v",
            "Tampilkan nama tiap test",
            "Melihat mana yang jalan dan lulus.",
          ],
          [
            "t.Errorf(format, ...)",
            "Tandai gagal, lanjut jalan",
            "Untuk memeriksa beberapa hal sekaligus.",
          ],
          [
            "t.Fatalf(format, ...)",
            "Tandai gagal, berhenti",
            "Bila langkah berikut tidak bermakna.",
          ],
          [
            "t.Helper()",
            "Tandai function pembantu",
            "Nomor baris error menunjuk pemanggil.",
          ],
        ],
      },
      hasil:
        "go test mencetak ok beserta nama package bila semua lulus, dan FAIL dengan pesan t.Errorf bila ada yang meleset. Kode keluar bukan nol membuat CI gagal.",
      contoh: {
        lang: "bash",
        code: `go test ./internal/produk/ -run TestTotalHarga -v`,
        output: `=== RUN   TestTotalHarga
--- PASS: TestTotalHarga (0.00s)
PASS
ok  toko/internal/produk 0.214s`,
      },
      error: [
        [
          "no test files",
          "Nama berkas belum berakhiran _test.go atau function belum berawalan Test.",
        ],
        [
          "Test tidak pernah jalan",
          "Signature salah: harus func TestXxx(t *testing.T) tanpa nilai balik.",
        ],
        [
          "Pesan gagal tidak membantu",
          "Tulis nilai didapat dan nilai diharapkan di t.Errorf.",
        ],
      ],
      catatan: [
        "Test berada di package yang sama untuk akses internal, atau package xxx_test untuk menguji dari luar.",
        "Satu test memeriksa satu perilaku; nama test menyebut perilaku itu.",
        "Test yang lambat dan rapuh akan dimatikan orang; jaga tetap cepat dan deterministik.",
      ],
      refs: [GO_TESTING],
    },
    {
      definisi:
        "Table-driven test menyimpan banyak kasus dalam satu slice struct, lalu menjalankannya sebagai subtest dengan t.Run. Pola ini baku di Go karena menambah kasus cukup menambah baris, dan nama subtest menunjukkan kasus mana yang gagal.",
      sintaks: {
        lang: "go",
        code: `func TestDiskon(t *testing.T) {
\tkasus := []struct {
\t\tnama  string
\t\ttotal int
\t\tmau   int
\t}{
\t\t{"tanpa diskon", 50000, 50000},
\t\t{"diskon sepuluh persen", 200000, 180000},
\t\t{"tepat di batas", 100000, 90000},
\t}
\tfor _, k := range kasus {
\t\tt.Run(k.nama, func(t *testing.T) {
\t\t\tif hasil := HargaAkhir(k.total); hasil != k.mau {
\t\t\t\tt.Errorf("HargaAkhir(%d) = %d, mau %d", k.total, hasil, k.mau)
\t\t\t}
\t\t})
\t}
}`,
      },
      tabel: {
        judul: "Bagian table-driven test",
        kolom: ["Bagian", "Isi", "Catatan"],
        baris: [
          [
            "Slice struct kasus",
            "Input dan hasil diharapkan",
            "Field nama wajib agar subtest terbaca.",
          ],
          [
            "t.Run(nama, func)",
            "Subtest per kasus",
            "Bisa dijalankan sendiri dengan -run TestDiskon/tepat.",
          ],
          [
            "Kasus batas",
            "Nilai di tepi aturan",
            "Di sinilah bug paling sering bersembunyi.",
          ],
          [
            "Kasus error",
            "Input tidak valid",
            "Periksa error yang dikembalikan, bukan hanya nilai.",
          ],
          [
            "t.Parallel()",
            "Subtest berjalan sejajar",
            "Hanya bila tidak berbagi keadaan.",
          ],
        ],
      },
      hasil:
        "Setiap kasus tampil sebagai subtest sendiri. Kegagalan menunjuk nama kasusnya, bukan sekadar nomor baris.",
      contoh: {
        lang: "bash",
        code: `go test ./... -run TestDiskon -v`,
        output: `=== RUN   TestDiskon/tanpa_diskon
=== RUN   TestDiskon/diskon_sepuluh_persen
=== RUN   TestDiskon/tepat_di_batas
--- PASS: TestDiskon (0.00s)`,
      },
      error: [
        [
          "Semua subtest memakai kasus terakhir",
          "Variabel loop tertangkap closure di Go lama. Di Go 1.22 ke atas aman; bila ragu, salin k := k.",
        ],
        [
          "Nama subtest kosong atau sama",
          "Sulit membedakan kegagalan. Beri nama deskriptif per kasus.",
        ],
        [
          "Tabel berisi logika bercabang",
          "Test ikut rumit dan bisa salah bersama kode. Tabel hanya data.",
        ],
      ],
      catatan: [
        "Sertakan kasus nol, negatif, dan batas persis, bukan hanya kasus senang.",
        "Bila hasil berupa struct, bandingkan dengan reflect.DeepEqual atau cmp.Diff.",
        "Kasus yang ditemukan dari bug produksi wajib masuk tabel sebagai regresi.",
      ],
      refs: [GO_TESTING],
    },
    {
      definisi:
        "httptest memungkinkan menguji handler HTTP tanpa membuka port sungguhan. httptest.NewRecorder merekam respons, dan request dibuat dengan http.NewRequest. Untuk Gin, router dibangun seperti biasa lalu ServeHTTP dipanggil dengan recorder itu.",
      sintaks: {
        lang: "go",
        code: `gin.SetMode(gin.TestMode)
r := gin.New()
r.GET("/produk/:id", handler.Detail)

req := httptest.NewRequest(http.MethodGet, "/produk/1", nil)
rec := httptest.NewRecorder()
r.ServeHTTP(rec, req)

if rec.Code != http.StatusOK {
\tt.Fatalf("status = %d, mau 200", rec.Code)
}`,
      },
      tabel: {
        judul: "Alat test handler",
        kolom: ["Alat", "Fungsi", "Catatan"],
        baris: [
          [
            "httptest.NewRequest",
            "Buat request palsu",
            "Method, path, body; header ditambah setelahnya.",
          ],
          [
            "httptest.NewRecorder",
            "Rekam status, header, body",
            "rec.Code dan rec.Body.String untuk diperiksa.",
          ],
          [
            "r.ServeHTTP(rec, req)",
            "Jalankan router Gin",
            "Middleware ikut teruji.",
          ],
          ["gin.TestMode", "Matikan log debug Gin", "Output test bersih."],
          [
            "json.Unmarshal(rec.Body.Bytes())",
            "Urai body JSON",
            "Periksa field, bukan string mentah.",
          ],
          [
            "req.Header.Set",
            "Pasang Authorization dan lain-lain",
            "Untuk menguji route terlindungi.",
          ],
        ],
      },
      hasil:
        "Status, header, dan body respons bisa diperiksa persis seperti yang diterima klien, tanpa server dan tanpa jaringan.",
      contoh: {
        lang: "go",
        code: `var body struct {
\tNama string \`json:"nama"\`
}
if err := json.Unmarshal(rec.Body.Bytes(), &body); err != nil {
\tt.Fatal(err)
}
if body.Nama != "Kopi Arabika 250g" {
\tt.Errorf("nama = %q", body.Nama)
}`,
        output: `--- PASS: TestDetailProduk (0.00s)`,
      },
      error: [
        [
          "Route tidak ditemukan 404",
          "Path test tidak sama dengan pola route, misalnya lupa awalan /api/v1.",
        ],
        [
          "Body kosong saat dibaca",
          "Handler menulis setelah Abort, atau recorder dibaca sebelum ServeHTTP.",
        ],
        [
          "Test bergantung urutan",
          "Router atau data bersama antar test. Bangun ulang per test.",
        ],
      ],
      catatan: [
        "Uji juga jalur gagal: id tidak valid 400, tidak ada 404, tanpa token 401.",
        "Repository palsu membuat test handler cepat dan tidak butuh database.",
        "Satu function pembantu buatRouterTest mengurangi pengulangan antar test.",
      ],
      refs: [GO_HTTPTEST, GIN_DOCS],
    },
    {
      definisi:
        "Mock repository adalah implementasi palsu dari interface repository, dipakai agar service bisa diuji tanpa database. Karena service bergantung pada interface, bukan struct konkret, test menyuntikkan mock yang mengembalikan data atau error yang sudah diatur.",
      sintaks: {
        lang: "go",
        code: `type ProdukRepository interface {
\tCariByID(ctx context.Context, id int64) (Produk, error)
}

type mockRepo struct {
\tproduk Produk
\terr    error
}

func (m mockRepo) CariByID(ctx context.Context, id int64) (Produk, error) {
\treturn m.produk, m.err
}`,
      },
      tabel: {
        judul: "Pola mock dengan interface",
        kolom: ["Bagian", "Peran", "Catatan"],
        baris: [
          [
            "Interface kecil",
            "Kontrak yang dibutuhkan service",
            "Definisikan di sisi pemakai, bukan penyedia.",
          ],
          [
            "Struct mock",
            "Mengembalikan nilai yang diatur",
            "Field hasil dan error per method.",
          ],
          [
            "Pencatat panggilan",
            "Menghitung method terpanggil",
            "Untuk memastikan efek samping terjadi.",
          ],
          [
            "Service menerima interface",
            "Bisa diganti saat test",
            "Constructor injection di main dan test.",
          ],
          [
            "Mock manual",
            "Ditulis tangan, tanpa library",
            "Cukup untuk kebanyakan kasus; gomock bila besar.",
          ],
        ],
      },
      hasil:
        "Service teruji dalam milidetik tanpa PostgreSQL. Skenario error database bisa disimulasikan kapan pun, sesuatu yang sulit dipaksa di database sungguhan.",
      contoh: {
        lang: "go",
        code: `svc := NewProdukService(mockRepo{err: ErrProdukTidakAda})
_, err := svc.Detail(context.Background(), 99)
if !errors.Is(err, ErrProdukTidakAda) {
\tt.Errorf("err = %v, mau ErrProdukTidakAda", err)
}`,
        output: `--- PASS: TestDetailTidakAda (0.00s)`,
      },
      error: [
        [
          "Mock tidak memenuhi interface",
          "Signature method beda sedikit, misalnya lupa context. Compiler memberi tahu persis.",
        ],
        [
          "Service bergantung struct konkret",
          "Tidak bisa diganti mock. Ubah field menjadi interface.",
        ],
        [
          "Mock terlalu pintar",
          "Mock meniru logika asli dan test jadi menguji mock. Mock hanya mengembalikan nilai.",
        ],
      ],
      catatan: [
        "Interface sebaiknya sekecil kebutuhan pemakainya, satu sampai tiga method.",
        "Jangan mock tipe yang tidak kamu miliki secara berlebihan; bungkus dengan interface sendiri.",
        "Test integrasi tetap perlu untuk membuktikan query SQL benar.",
      ],
      refs: [GO_TESTING],
    },
    {
      definisi:
        "Test service memeriksa aturan bisnis: jalur sukses menghasilkan nilai benar, jalur error meneruskan atau menerjemahkan error dengan tepat. Dengan mock repository, kedua jalur bisa diuji terpisah dan cepat. Ini lapisan test yang paling bernilai karena aturan bisnis tinggal di service.",
      sintaks: {
        lang: "go",
        code: `func TestBuatPesananStokKurang(t *testing.T) {
\tsvc := NewPesananService(mockProduk{stok: 1}, mockPesanan{})
\t_, err := svc.Buat(context.Background(), BuatPesanan{ProdukID: 1, Jumlah: 5})
\tif !errors.Is(err, ErrStokTidakCukup) {
\t\tt.Fatalf("err = %v, mau ErrStokTidakCukup", err)
\t}
}`,
      },
      tabel: {
        judul: "Skenario test service yang wajib ada",
        kolom: ["Skenario", "Yang diperiksa", "Contoh"],
        baris: [
          [
            "Sukses",
            "Nilai hasil dan efek samping",
            "Pesanan dibuat, stok berkurang.",
          ],
          [
            "Input tidak valid",
            "Error validasi sebelum repo dipanggil",
            "Jumlah nol atau negatif.",
          ],
          [
            "Data tidak ada",
            "Error domain diteruskan",
            "Produk id 99 menghasilkan ErrTidakAda.",
          ],
          [
            "Aturan bisnis menolak",
            "Error aturan spesifik",
            "Stok kurang, email sudah terdaftar.",
          ],
          [
            "Dependensi gagal",
            "Error dibungkus, tidak ditelan",
            "Database mati menghasilkan error terbungkus.",
          ],
        ],
      },
      hasil:
        "Aturan bisnis terkunci oleh test. Mengubah implementasi tetap aman selama perilaku yang diuji tidak berubah.",
      contoh: {
        lang: "bash",
        code: `go test ./internal/pesanan/ -v -run TestBuatPesanan`,
        output: `=== RUN   TestBuatPesananSukses
--- PASS: TestBuatPesananSukses (0.00s)
=== RUN   TestBuatPesananStokKurang
--- PASS: TestBuatPesananStokKurang (0.00s)`,
      },
      error: [
        [
          "Hanya jalur sukses yang diuji",
          "Jalur error adalah tempat bug tinggal. Tambahkan kasus gagal per aturan.",
        ],
        [
          "Test memeriksa detail internal",
          "Refactor kecil memecahkan test. Periksa perilaku luar saja.",
        ],
        [
          "Waktu dan acak tidak dikendalikan",
          "Test kadang gagal sendiri. Suntikkan jam dan sumber acak.",
        ],
      ],
      catatan: [
        "Nama test menyebut skenario dan harapan: TestBuatPesananStokKurang.",
        "Satu aturan bisnis minimal satu test gagal dan satu test lulus.",
        "Hindari tidur (time.Sleep) di test; gunakan sinkronisasi yang benar.",
      ],
      refs: [GO_TESTING],
    },
    {
      definisi:
        "Benchmark mengukur kecepatan function dengan menjalankannya berkali-kali. Function bernama BenchmarkXxx menerima *testing.B dan mengulang pekerjaan sebanyak b.N kali. Dipakai sebelum mengoptimasi, agar keputusan berdasarkan angka, bukan perasaan.",
      sintaks: {
        lang: "go",
        code: `func BenchmarkTotalHarga(b *testing.B) {
\titems := []Item{{Harga: 85000, Jumlah: 2}, {Harga: 25000, Jumlah: 1}}
\tb.ResetTimer()
\tfor i := 0; i < b.N; i++ {
\t\t_ = TotalHarga(items)
\t}
}`,
      },
      tabel: {
        judul: "Perintah dan keluaran benchmark",
        kolom: ["Bagian", "Arti", "Catatan"],
        baris: [
          [
            "go test -bench .",
            "Jalankan semua benchmark",
            "Tambahkan -run ^$ agar test biasa dilewati.",
          ],
          [
            "b.N",
            "Jumlah iterasi yang dipilih runtime",
            "Naik sampai pengukuran stabil.",
          ],
          ["ns/op", "Nanodetik per operasi", "Angka utama untuk dibandingkan."],
          [
            "-benchmem",
            "Tampilkan alokasi memori",
            "B/op dan allocs/op per operasi.",
          ],
          [
            "b.ResetTimer()",
            "Nolkan timer setelah persiapan",
            "Persiapan data tidak ikut terukur.",
          ],
          [
            "benchstat",
            "Bandingkan dua hasil secara statistik",
            "Untuk membuktikan perbaikan nyata.",
          ],
        ],
      },
      hasil:
        "Keluaran menunjukkan kecepatan dan alokasi per operasi, sehingga perubahan kode bisa dinilai membaik atau memburuk.",
      contoh: {
        lang: "bash",
        code: `go test ./internal/produk/ -bench . -benchmem -run ^$`,
        output: `BenchmarkTotalHarga-8  51234012  23.4 ns/op  0 B/op  0 allocs/op
PASS`,
      },
      error: [
        [
          "Hasil terlalu bagus, 0 ns/op",
          "Compiler membuang pekerjaan yang hasilnya tidak dipakai. Simpan ke variabel global.",
        ],
        [
          "Benchmark ikut mengukur persiapan",
          "Lupa b.ResetTimer setelah menyiapkan data besar.",
        ],
        [
          "Membandingkan mesin berbeda",
          "Angka hanya bermakna di mesin dan keadaan yang sama.",
        ],
      ],
      catatan: [
        "Optimasi hanya jalur panas yang terbukti dari profil, bukan semua function.",
        "Alokasi sering lebih penting daripada nanodetik mentah di layanan sibuk.",
        "Simpan hasil benchmark sebelum perubahan untuk perbandingan yang jujur.",
      ],
      refs: [GO_TESTING],
    },
    {
      definisi:
        "Coverage menunjukkan persentase baris kode yang dijalankan test. Ia alat untuk menemukan area yang belum tersentuh, bukan target yang dikejar membabi buta. Perintah go test -cover menampilkannya, dan -coverprofile menyimpan rincian untuk dilihat per berkas.",
      sintaks: {
        lang: "bash",
        code: `go test ./... -cover
go test ./... -coverprofile=coverage.out
go tool cover -html=coverage.out`,
      },
      tabel: {
        judul: "Perintah go test yang penting",
        kolom: ["Perintah", "Kegunaan", "Catatan"],
        baris: [
          ["go test ./...", "Semua test", "Pintu masuk CI."],
          [
            "go test -race ./...",
            "Deteksi race condition",
            "Wajib untuk kode konkurensi.",
          ],
          [
            "go test -count=1",
            "Matikan cache hasil",
            "Memastikan test benar-benar jalan.",
          ],
          [
            "go test -timeout 60s",
            "Batas waktu per package",
            "Menangkap test yang menggantung.",
          ],
          ["go test -cover", "Persentase cakupan", "Lihat per package."],
          [
            "go vet ./...",
            "Analisis statis bawaan",
            "Menangkap kesalahan umum sebelum runtime.",
          ],
        ],
      },
      hasil:
        "Laporan HTML mewarnai baris yang teruji hijau dan yang belum merah, sehingga celah test terlihat jelas.",
      contoh: {
        lang: "bash",
        code: `go test ./... -cover`,
        output: `ok  toko/internal/produk  0.214s  coverage: 86.4% of statements
ok  toko/internal/pesanan 0.187s  coverage: 78.1% of statements`,
      },
      error: [
        [
          "Coverage tinggi tapi bug lolos",
          "Baris terjalankan belum tentu diperiksa hasilnya. Perkuat assertion.",
        ],
        [
          "Mengejar 100 persen",
          "Menghabiskan waktu di kode sepele. Fokus aturan bisnis dan jalur error.",
        ],
        [
          "Hasil test dari cache",
          "Tambahkan -count=1 saat curiga hasil tidak segar.",
        ],
      ],
      catatan: [
        "Tetapkan ambang wajar di CI, misalnya tidak turun dari capaian sekarang.",
        "Kode hasil generate biasanya dikecualikan dari coverage.",
        "Race detector memperlambat test; tetap jalankan di CI untuk package konkurensi.",
      ],
      refs: [GO_TESTING],
    },
    {
      definisi:
        "Test integrasi database menjalankan query sungguhan ke PostgreSQL khusus test. Ia membuktikan SQL, constraint, dan transaksi benar, hal yang tidak bisa dibuktikan mock. Agar aman, test memakai database terpisah, membersihkan data tiap test, dan bisa dilewati bila database tidak tersedia.",
      sintaks: {
        lang: "go",
        code: `func TestRepoProduk(t *testing.T) {
\tdsn := os.Getenv("TEST_DATABASE_URL")
\tif dsn == "" {
\t\tt.Skip("TEST_DATABASE_URL belum diatur")
\t}
\tdb := bukaDBTest(t, dsn)
\trepo := &ProdukRepo{db: db}
\tid, err := repo.Buat(context.Background(), Produk{Nama: "Kopi", Harga: 85000})
\tif err != nil {
\t\tt.Fatal(err)
\t}
\t// periksa id dan data yang terbaca kembali
}`,
      },
      tabel: {
        judul: "Aturan test integrasi yang aman",
        kolom: ["Aturan", "Alasan", "Cara"],
        baris: [
          [
            "Database khusus test",
            "Tidak merusak data pengembangan",
            "TEST_DATABASE_URL terpisah, nama berakhiran _test.",
          ],
          [
            "t.Skip bila tidak ada",
            "Test unit tetap jalan di mana pun",
            "Periksa environment di awal.",
          ],
          [
            "Bersihkan per test",
            "Test tidak saling mengganggu",
            "TRUNCATE atau transaksi rollback.",
          ],
          [
            "Migration dari nol",
            "Skema test sama dengan produksi",
            "Jalankan migration sebelum test.",
          ],
          [
            "Jangan paralel sembarangan",
            "Data bersama menimbulkan flaky",
            "Satu skema per package atau serial.",
          ],
          [
            "Container di CI",
            "PostgreSQL sungguhan, versi sama",
            "Service container GitHub Actions.",
          ],
        ],
      },
      hasil:
        "Query dan constraint terbukti bekerja di PostgreSQL asli. Di mesin tanpa database test, test ini dilewati dengan pesan jelas, bukan gagal misterius.",
      contoh: {
        lang: "bash",
        code: `TEST_DATABASE_URL=postgres://toko:rahasia@localhost:5433/toko_test \\
go test ./internal/produk/ -run TestRepo -v`,
        output: `=== RUN   TestRepoProduk
--- PASS: TestRepoProduk (0.12s)
PASS`,
      },
      error: [
        [
          "Test menghapus data pengembangan",
          "DSN test menunjuk database biasa. Pisahkan dan beri nama _test.",
        ],
        [
          "Flaky karena data sisa",
          "Pembersihan tidak tuntas. TRUNCATE ... RESTART IDENTITY CASCADE di awal.",
        ],
        [
          "Lambat karena koneksi per test",
          "Buka pool sekali per package dengan TestMain.",
        ],
      ],
      catatan: [
        "Uji constraint unik dan foreign key di sini; mock tidak bisa membuktikannya.",
        "Test integrasi lebih sedikit jumlahnya, fokus jalur data kritis.",
        "Samakan versi PostgreSQL lokal, CI, dan produksi.",
      ],
      refs: [GO_TESTING, GO_HTTPTEST],
    },
  ],
  "go-arsitektur": [
    {
      definisi:
        "Layered architecture membagi aplikasi menjadi handler, service, dan repository. Handler mengurus HTTP, service mengurus aturan bisnis, repository mengurus database. Aliran dependensi satu arah ke bawah, sehingga tiap lapisan bisa diuji dan diganti tanpa menyentuh lapisan lain.",
      sintaks: {
        lang: "text",
        code: `HTTP request
  -> handler    (parse, validasi format, status HTTP)
  -> service    (aturan bisnis, transaksi, error domain)
  -> repository (SQL, mapping baris ke struct)
  -> PostgreSQL`,
      },
      tabel: {
        judul: "Tanggung jawab tiap lapisan",
        kolom: ["Lapisan", "Boleh tahu", "Tidak boleh tahu"],
        baris: [
          ["Handler", "gin.Context, JSON, status HTTP", "SQL dan skema tabel."],
          [
            "Service",
            "Aturan bisnis, interface repository",
            "HTTP dan detail query.",
          ],
          [
            "Repository",
            "SQL, transaksi, driver",
            "Status HTTP dan format respons.",
          ],
          ["Domain", "Struct dan error bisnis", "Framework apa pun."],
          ["main", "Semua, untuk menyusun", "Logika bisnis."],
        ],
      },
      hasil:
        "Perubahan format API hanya menyentuh handler, perubahan aturan hanya service, perubahan skema hanya repository. Test tiap lapisan berdiri sendiri.",
      contoh: {
        lang: "go",
        code: `// handler memanggil service, service memanggil repository
produk, err := h.service.Detail(c.Request.Context(), id)
if errors.Is(err, domain.ErrTidakAda) {
\tc.JSON(http.StatusNotFound, gin.H{"error": "produk tidak ditemukan"})
\treturn
}`,
        output: `GET /produk/1 -> 200 {"id":1,"nama":"Kopi Arabika 250g"}`,
      },
      error: [
        [
          "Handler langsung query database",
          "Lapisan bocor. Pindahkan ke repository lewat service.",
        ],
        [
          "Service mengembalikan gin.H",
          "Service jadi tahu HTTP. Kembalikan struct domain dan error.",
        ],
        [
          "Semua logika di satu file raksasa",
          "Pecah per resource dan per lapisan sejak awal.",
        ],
      ],
      catatan: [
        "Untuk CRUD sangat sederhana, service tipis tetap berguna sebagai tempat aturan tumbuh.",
        "Interface repository didefinisikan di service yang memakainya.",
        "Jangan membuat lapisan tambahan tanpa kebutuhan nyata.",
      ],
      refs: [GO_LAYOUT, GIN_DOCS],
    },
    {
      definisi:
        "Dependency injection manual berarti main yang membuat semua komponen dan menyuntikkannya lewat constructor, tanpa framework DI. Urutannya dari bawah: database, repository, service, handler, router. Pola ini eksplisit, mudah dilacak, dan membuat test bisa mengganti dependensi dengan mock.",
      sintaks: {
        lang: "go",
        code: `db := bukaDB(cfg)
produkRepo := postgres.NewProdukRepo(db)
produkSvc := service.NewProdukService(produkRepo)
produkHandler := handler.NewProdukHandler(produkSvc)

r := gin.Default()
r.GET("/produk/:id", produkHandler.Detail)`,
      },
      tabel: {
        judul: "Urutan penyusunan di main",
        kolom: ["Langkah", "Dibuat", "Disuntikkan ke"],
        baris: [
          [
            "1. Konfigurasi",
            "Config dari environment",
            "Semua yang butuh nilai.",
          ],
          ["2. Database", "*sql.DB pool", "Repository."],
          ["3. Repository", "Implementasi SQL", "Service sebagai interface."],
          ["4. Service", "Aturan bisnis", "Handler."],
          ["5. Handler", "Penerjemah HTTP", "Router Gin."],
          [
            "6. Server",
            "http.Server dan router",
            "Dijalankan dengan graceful shutdown.",
          ],
        ],
      },
      hasil:
        "Seluruh graf dependensi terlihat dalam satu berkas main. Tidak ada sihir, tidak ada global tersembunyi.",
      contoh: {
        lang: "go",
        code: `func NewProdukService(repo ProdukRepository) *ProdukService {
\treturn &ProdukService{repo: repo}
}`,
        output: `server berjalan di :8080 dengan 12 route`,
      },
      error: [
        [
          "Dependensi dibuat di dalam service",
          "Tidak bisa diganti mock. Terima lewat constructor.",
        ],
        [
          "Variabel global untuk db",
          "Test saling mengganggu dan urutan init rapuh. Suntikkan eksplisit.",
        ],
        [
          "Constructor terlalu banyak parameter",
          "Tanda komponen memikul terlalu banyak tugas. Pecah.",
        ],
      ],
      catatan: [
        "Framework DI seperti wire baru perlu bila graf sangat besar; manual cukup untuk kebanyakan API.",
        "Constructor mengembalikan struct siap pakai, bukan setengah jadi.",
        "Simpan main tetap tipis: susun, lalu jalankan.",
      ],
      refs: [GO_LAYOUT],
    },
    {
      definisi:
        "Konfigurasi dari environment memisahkan kode dari lingkungan: port, DSN database, dan secret dibaca saat startup ke satu struct Config dan divalidasi. Kode yang sama berjalan di laptop, staging, dan produksi hanya dengan environment berbeda.",
      sintaks: {
        lang: "go",
        code: `type Config struct {
\tPort        string
\tDatabaseURL string
\tJWTSecret   string
}

func MuatConfig() (Config, error) {
\tcfg := Config{
\t\tPort:        ambilEnv("PORT", "8080"),
\t\tDatabaseURL: os.Getenv("DATABASE_URL"),
\t\tJWTSecret:   os.Getenv("JWT_SECRET"),
\t}
\tif cfg.DatabaseURL == "" {
\t\treturn Config{}, errors.New("DATABASE_URL wajib ada")
\t}
\tif len(cfg.JWTSecret) < 32 {
\t\treturn Config{}, errors.New("JWT_SECRET minimal 32 karakter")
\t}
\treturn cfg, nil
}`,
      },
      tabel: {
        judul: "Variabel konfigurasi umum",
        kolom: ["Variabel", "Isi", "Wajib / bawaan"],
        baris: [
          ["PORT", "Port HTTP server", "Bawaan 8080."],
          [
            "DATABASE_URL",
            "Connection string PostgreSQL",
            "Wajib, tanpa bawaan.",
          ],
          [
            "JWT_SECRET",
            "Kunci tanda tangan token",
            "Wajib, minimal 32 karakter.",
          ],
          [
            "APP_ENV",
            "development, staging, production",
            "Bawaan development.",
          ],
          ["LOG_LEVEL", "debug, info, warn, error", "Bawaan info."],
          [
            "REDIS_URL",
            "Alamat Redis bila dipakai",
            "Wajib bila fitur cache aktif.",
          ],
        ],
      },
      hasil:
        "Program berhenti dengan pesan jelas bila konfigurasi kurang, bukan gagal aneh di request pertama. Secret tidak pernah masuk repositori.",
      contoh: {
        lang: "bash",
        code: `./toko-api`,
        output: `2026/12/11 23:59:10 konfigurasi tidak valid: DATABASE_URL wajib ada`,
      },
      error: [
        [
          "Nilai produksi tertulis di kode",
          "Pindahkan ke environment; kode hanya membaca.",
        ],
        [
          "Port bentrok saat deploy",
          "Platform menentukan PORT. Baca dari environment, jangan kunci 8080.",
        ],
        [
          "Secret tercetak saat debug config",
          "Log nama variabel saja, jangan nilainya.",
        ],
      ],
      catatan: [
        "Sediakan .env.example berisi nama variabel tanpa nilai asli.",
        "Validasi semua di satu tempat saat startup, kumpulkan semua masalah sekaligus bila bisa.",
        "Tipe angka dan durasi diurai dan divalidasi, bukan string mentah menyebar.",
      ],
      refs: [
        ["pkg.go.dev, package os", "https://pkg.go.dev/os"],
        ["The Twelve-Factor App, Config", "https://12factor.net/config"],
      ],
    },
    {
      definisi:
        "Graceful shutdown menghentikan server dengan sopan: berhenti menerima request baru, menunggu request yang berjalan selesai dalam batas waktu, lalu menutup koneksi database. Tanpa ini, deploy memutus request di tengah jalan dan pengguna melihat error.",
      sintaks: {
        lang: "go",
        code: `srv := &http.Server{Addr: ":" + cfg.Port, Handler: r}

go func() {
\tif err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
\t\tlog.Fatalf("server: %v", err)
\t}
}()

ctx, stop := signal.NotifyContext(context.Background(),
\tos.Interrupt, syscall.SIGTERM)
defer stop()
<-ctx.Done()

ctxShutdown, cancel := context.WithTimeout(context.Background(), 10*time.Second)
defer cancel()
if err := srv.Shutdown(ctxShutdown); err != nil {
\tlog.Printf("shutdown paksa: %v", err)
}
db.Close()`,
      },
      tabel: {
        judul: "Urutan shutdown yang benar",
        kolom: ["Langkah", "Tindakan", "Alasan"],
        baris: [
          [
            "Tangkap SIGTERM",
            "signal.NotifyContext",
            "Platform mengirim sinyal ini saat deploy.",
          ],
          [
            "srv.Shutdown(ctx)",
            "Tolak koneksi baru, tunggu yang berjalan",
            "Request tidak terputus di tengah.",
          ],
          [
            "Batas waktu",
            "Timeout 10 sampai 30 detik",
            "Tidak menggantung selamanya.",
          ],
          [
            "Tutup pool database",
            "db.Close setelah server berhenti",
            "Tidak ada query yang masih jalan.",
          ],
          [
            "Keluar kode 0",
            "Program selesai normal",
            "Platform tahu ini berhenti terencana.",
          ],
        ],
      },
      hasil:
        "Saat deploy, instance lama menyelesaikan request terakhirnya lalu berhenti bersih. Pengguna tidak melihat error putus.",
      contoh: {
        lang: "bash",
        code: `kill -TERM $(pgrep toko-api)`,
        output: `2026/12/12 00:01:03 menerima SIGTERM, menyelesaikan request berjalan
2026/12/12 00:01:04 shutdown selesai`,
      },
      error: [
        [
          "Request terputus tiap deploy",
          "Server dimatikan paksa tanpa Shutdown. Tambahkan penanganan sinyal.",
        ],
        [
          "Shutdown menggantung lama",
          "Ada koneksi atau goroutine tidak selesai. Beri timeout dan log penyebabnya.",
        ],
        [
          "db.Close sebelum server berhenti",
          "Query request terakhir gagal. Urutan: server dulu, baru database.",
        ],
      ],
      catatan: [
        "Healthcheck sebaiknya mulai gagal sebelum shutdown agar load balancer berhenti mengirim trafik.",
        "Pekerja latar belakang juga perlu berhenti dengan context yang sama.",
        "Uji dengan mengirim SIGTERM saat request lambat berjalan.",
      ],
      refs: [
        [
          "pkg.go.dev, net/http Server.Shutdown",
          "https://pkg.go.dev/net/http#Server.Shutdown",
        ],
        ["pkg.go.dev, os/signal", "https://pkg.go.dev/os/signal"],
      ],
    },
    {
      definisi:
        "Logging terstruktur mencatat peristiwa sebagai data berpasangan kunci-nilai, bukan kalimat bebas. Package log/slog bawaan Go menghasilkan teks atau JSON yang mudah dicari dan difilter di sistem log. Dipakai agar masalah produksi bisa ditelusuri berdasarkan request id, pengguna, atau status.",
      sintaks: {
        lang: "go",
        code: `logger := slog.New(slog.NewJSONHandler(os.Stdout, &slog.HandlerOptions{
\tLevel: slog.LevelInfo,
}))
slog.SetDefault(logger)

slog.Info("pesanan dibuat",
\t"pesanan_id", pesanan.ID,
\t"pengguna_id", penggunaID,
\t"total", pesanan.Total,
)`,
      },
      tabel: {
        judul: "Level dan field log",
        kolom: ["Level / field", "Dipakai untuk", "Contoh"],
        baris: [
          [
            "Debug",
            "Rincian pengembangan",
            "Query dan parameter non-sensitif.",
          ],
          ["Info", "Peristiwa normal penting", "Server mulai, pesanan dibuat."],
          [
            "Warn",
            "Aneh tapi tertangani",
            "Retry database, token hampir kedaluwarsa.",
          ],
          [
            "Error",
            "Kegagalan butuh perhatian",
            "Query gagal, dependensi mati.",
          ],
          [
            "request_id",
            "Menghubungkan log satu request",
            "UUID dari middleware.",
          ],
          ["duration_ms", "Lama proses", "Menemukan endpoint lambat."],
        ],
      },
      hasil:
        "Setiap baris log adalah JSON valid yang bisa dicari: semua error pesanan tertentu, atau semua request di atas satu detik.",
      contoh: {
        lang: "json",
        code: `{"time":"2026-12-12T00:02:11+07:00","level":"INFO","msg":"pesanan dibuat","pesanan_id":100,"pengguna_id":7,"total":170000}`,
        output: `satu baris JSON per peristiwa, siap dikirim ke pengumpul log`,
      },
      error: [
        [
          "Password atau token ikut terlog",
          "Saring field sensitif; jangan log body auth.",
        ],
        [
          "Log kalimat bebas tanpa field",
          "Sulit difilter. Pakai kunci-nilai slog.",
        ],
        [
          "Terlalu banyak log info per request",
          "Biaya dan kebisingan naik. Satu log ringkasan per request cukup.",
        ],
      ],
      catatan: [
        "Sertakan request_id dari middleware ke semua log dalam request itu.",
        "Level diatur dari environment: debug di lokal, info di produksi.",
        "Log adalah untuk operator; pesan error ke klien tetap umum dan aman.",
      ],
      refs: [GO_SLOG],
    },
    {
      definisi:
        "Error wrapping membungkus error dengan konteks memakai fmt.Errorf dan %w, sehingga rantai sebab tetap bisa diperiksa dengan errors.Is dan errors.As. Di batas HTTP, error domain dipetakan ke status yang tepat, sedangkan error tak dikenal menjadi 500 dengan detail hanya di log.",
      sintaks: {
        lang: "go",
        code: `produk, err := repo.CariByID(ctx, id)
if err != nil {
\treturn Produk{}, fmt.Errorf("detail produk %d: %w", id, err)
}

// di handler
switch {
case errors.Is(err, domain.ErrTidakAda):
\tc.JSON(http.StatusNotFound, gin.H{"error": "produk tidak ditemukan"})
case errors.Is(err, domain.ErrStokTidakCukup):
\tc.JSON(http.StatusConflict, gin.H{"error": "stok tidak cukup"})
default:
\tslog.Error("gagal detail produk", "error", err)
\tc.JSON(http.StatusInternalServerError, gin.H{"error": "terjadi kesalahan"})
}`,
      },
      tabel: {
        judul: "Pemetaan error domain ke HTTP",
        kolom: ["Error domain", "Status", "Pesan ke klien"],
        baris: [
          ["ErrTidakAda", "404", "Data tidak ditemukan."],
          ["ErrSudahAda", "409", "Data sudah terdaftar."],
          ["ErrValidasi", "422", "Rincian field yang salah."],
          ["ErrTidakBerhak", "403", "Akses ditolak."],
          ["ErrStokTidakCukup", "409", "Stok tidak cukup."],
          ["Lainnya", "500", "Terjadi kesalahan, coba lagi."],
        ],
      },
      hasil:
        "Klien menerima status dan pesan yang bisa ditindaklanjuti, sementara log server menyimpan rantai error lengkap untuk penelusuran.",
      contoh: {
        lang: "bash",
        code: `curl -i localhost:8080/produk/999`,
        output: `HTTP/1.1 404 Not Found
{"error":"produk tidak ditemukan"}`,
      },
      error: [
        [
          "Memakai %v bukan %w",
          "Rantai error putus, errors.Is gagal. Pakai %w untuk membungkus.",
        ],
        [
          "Detail SQL dikirim ke klien",
          "Bocor struktur internal. Petakan ke pesan umum.",
        ],
        [
          "Error ditelan diam-diam",
          "Kegagalan tidak terlihat. Selalu tangani atau teruskan dengan konteks.",
        ],
      ],
      catatan: [
        "Bungkus sekali per lapisan dengan konteks baru, jangan mengulang pesan yang sama.",
        "Error sentinel didefinisikan di package domain.",
        "Satu function pemetaan error di handler menjaga konsistensi semua endpoint.",
      ],
      refs: [GO_ERRORS],
    },
    {
      definisi:
        "Domain bebas framework berarti struct dan aturan inti bisnis tidak mengimpor Gin, database/sql, atau library luar. Domain hanya berisi data dan aturan murni, sehingga bisa diuji tanpa server dan tidak ikut berubah saat framework diganti.",
      sintaks: {
        lang: "go",
        code: `package domain

type Produk struct {
\tID    int64
\tNama  string
\tHarga int
\tStok  int
}

func (p Produk) BisaDipesan(jumlah int) bool {
\treturn jumlah > 0 && p.Stok >= jumlah
}

var ErrStokTidakCukup = errors.New("stok tidak cukup")`,
      },
      tabel: {
        judul: "Isi domain dan yang dilarang",
        kolom: ["Boleh di domain", "Tidak boleh", "Alasan"],
        baris: [
          ["Struct bisnis", "gin.Context", "Domain tidak tahu HTTP."],
          ["Aturan murni", "Query SQL", "Domain tidak tahu database."],
          [
            "Error sentinel",
            "Tag JSON respons API",
            "Format API urusan handler.",
          ],
          ["Validasi aturan", "Baca environment", "Konfigurasi urusan main."],
          [
            "Interface repository",
            "Implementasi pgx",
            "Kontrak boleh, detail tidak.",
          ],
        ],
      },
      hasil:
        "Aturan bisnis teruji dengan test unit murni dalam milidetik, dan mengganti Gin atau database tidak menyentuh inti aplikasi.",
      contoh: {
        lang: "go",
        code: `p := domain.Produk{Nama: "Kopi", Stok: 3}
fmt.Println(p.BisaDipesan(2), p.BisaDipesan(5))`,
        output: `true false`,
      },
      error: [
        [
          "Domain mengimpor handler",
          "Siklus dependensi dan kopling. Arah impor selalu ke domain.",
        ],
        [
          "Struct domain sama persis tabel dan JSON",
          "Perubahan skema merembet ke API. Pisahkan struct per lapisan bila perlu.",
        ],
        [
          "Aturan tersebar di handler dan SQL",
          "Tidak ada satu sumber kebenaran. Kumpulkan di domain dan service.",
        ],
      ],
      catatan: [
        "Tidak semua aplikasi butuh domain terpisah; mulai saat aturan bisnis nyata muncul.",
        "Nama di domain memakai bahasa bisnis: Pesanan, Stok, bukan data1.",
        "Uji domain tanpa mock apa pun karena murni.",
      ],
      refs: [GO_LAYOUT],
    },
    {
      definisi:
        "Struktur proyek yang siap tumbuh memisahkan titik masuk, kode internal, dan migration sejak awal. Folder cmd untuk binary, internal untuk kode yang tidak bisa diimpor proyek lain, dan package per fitur atau per lapisan yang konsisten. Tujuannya: orang baru bisa menebak letak sesuatu tanpa bertanya.",
      sintaks: {
        lang: "text",
        code: `toko-api/
  cmd/api/main.go
  internal/
    domain/
    handler/
    service/
    repository/postgres/
    config/
  migrations/
  go.mod
  README.md
  .env.example`,
      },
      tabel: {
        judul: "Folder dan isinya",
        kolom: ["Folder", "Isi", "Catatan"],
        baris: [
          ["cmd/api", "main.go penyusun dependensi", "Satu folder per binary."],
          ["internal/domain", "Struct dan aturan bisnis", "Bebas framework."],
          [
            "internal/handler",
            "Handler HTTP dan middleware",
            "Menerjemahkan HTTP ke service.",
          ],
          [
            "internal/service",
            "Aturan bisnis dan interface repo",
            "Lapisan yang paling banyak diuji.",
          ],
          [
            "internal/repository",
            "Implementasi SQL",
            "Satu subfolder per teknologi.",
          ],
          ["migrations", "Berkas SQL bernomor", "Dijalankan saat deploy."],
        ],
      },
      hasil:
        "Proyek mudah dinavigasi, batas internal ditegakkan compiler, dan menambah fitur berarti menambah berkas di tempat yang jelas.",
      contoh: {
        lang: "bash",
        code: `go run ./cmd/api
go test ./...`,
        output: `server berjalan di :8080
ok  toko/internal/service 0.187s`,
      },
      error: [
        [
          "Semua berkas di root package main",
          "Cepat berantakan dan sulit diuji. Pisahkan sejak fitur kedua.",
        ],
        [
          "Folder utils berisi segalanya",
          "Tempat sampah kopling. Beri nama sesuai tugas: config, token, validasi.",
        ],
        [
          "Struktur meniru proyek raksasa",
          "Terlalu banyak lapisan untuk CRUD kecil. Tumbuhkan sesuai kebutuhan.",
        ],
      ],
      catatan: [
        "Konsistensi lebih penting daripada struktur sempurna.",
        "README menjelaskan cara menjalankan, variabel environment, dan arsitektur singkat.",
        "internal mencegah proyek lain mengimpor kode privatmu, ditegakkan Go sendiri.",
      ],
      refs: [GO_LAYOUT],
    },
  ],
  "go-proyek-akhir": [
    {
      definisi:
        "Proyek akhir Go adalah API katalog dan pesanan lengkap yang menggabungkan semua materi: Gin, PostgreSQL, JWT dan role, pagination, transaksi stok, dan testing. Langkah pertama adalah rencana tertulis: fitur, endpoint, skema, dan struktur repo, sebelum menulis kode.",
      sintaks: {
        lang: "text",
        code: `Fitur: katalog produk, auth, pesanan, admin
Endpoint:
  POST /auth/daftar        POST /auth/masuk
  GET  /produk             GET  /produk/:id
  POST /produk (admin)     PATCH /produk/:id (admin)
  POST /pesanan (login)    GET  /pesanan (milik sendiri)
Struktur: cmd/api, internal/{domain,handler,service,repository}, migrations`,
      },
      tabel: {
        judul: "Isi rencana proyek",
        kolom: ["Bagian", "Keputusan", "Contoh"],
        baris: [
          ["Fitur inti", "Yang wajib jalan dulu", "Katalog, auth, pesanan."],
          ["Endpoint", "Method, path, peran", "POST /produk hanya admin."],
          [
            "Skema",
            "Tabel dan relasi",
            "pengguna, produk, pesanan, item_pesanan.",
          ],
          ["Struktur repo", "Folder per lapisan", "cmd, internal, migrations."],
          [
            "Di luar cakupan",
            "Sengaja tidak dikerjakan",
            "Pembayaran sungguhan, pengiriman email.",
          ],
          [
            "Definisi selesai",
            "Kriteria terukur",
            "Test lulus, README lengkap, bisa di-deploy.",
          ],
        ],
      },
      hasil:
        "Rencana satu halaman yang menjadi peta pengerjaan dan bahan README. Lingkup jelas mencegah proyek melebar tanpa selesai.",
      contoh: {
        lang: "bash",
        code: `git init toko-api && cd toko-api
go mod init toko-api
mkdir -p cmd/api internal migrations`,
        output: `Initialized empty Git repository in toko-api/.git/`,
      },
      error: [
        [
          "Langsung ngoding tanpa rencana",
          "Fitur melebar dan tidak selesai. Tulis rencana satu halaman dulu.",
        ],
        [
          "Lingkup sebesar e-commerce sungguhan",
          "Potong ke inti yang membuktikan kemampuan backend.",
        ],
        [
          "Tidak ada definisi selesai",
          "Proyek tidak pernah terasa rampung. Tetapkan kriteria sejak awal.",
        ],
      ],
      catatan: [
        "Proyek portofolio dinilai dari kelengkapan dan kerapian, bukan jumlah fitur.",
        "Commit kecil dan sering dengan pesan jelas menunjukkan proses kerja.",
        "Tulis keputusan penting di README saat diambil, bukan di akhir dari ingatan.",
      ],
      refs: [GO_LAYOUT, GIN_DOCS],
    },
    {
      definisi:
        "Skema proyek akhir terdiri dari pengguna, produk, pesanan, dan item_pesanan. Harga disalin ke item_pesanan saat transaksi agar riwayat tidak berubah saat harga produk naik. Semua dibuat lewat migration pertama yang tercatat.",
      sintaks: {
        lang: "sql",
        code: `CREATE TABLE pengguna (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nama TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  peran TEXT NOT NULL DEFAULT 'pengguna' CHECK (peran IN ('pengguna','admin'))
);
CREATE TABLE produk (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nama TEXT NOT NULL,
  harga INTEGER NOT NULL CHECK (harga >= 0),
  stok INTEGER NOT NULL DEFAULT 0 CHECK (stok >= 0)
);
CREATE TABLE pesanan (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  pengguna_id BIGINT NOT NULL REFERENCES pengguna(id),
  status TEXT NOT NULL DEFAULT 'baru',
  total INTEGER NOT NULL CHECK (total >= 0),
  dibuat_pada TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE item_pesanan (
  pesanan_id BIGINT NOT NULL REFERENCES pesanan(id),
  produk_id BIGINT NOT NULL REFERENCES produk(id),
  jumlah INTEGER NOT NULL CHECK (jumlah > 0),
  harga_satuan INTEGER NOT NULL,
  PRIMARY KEY (pesanan_id, produk_id)
);`,
      },
      tabel: {
        judul: "Keputusan skema dan alasannya",
        kolom: ["Keputusan", "Alasan", "Alternatif yang ditolak"],
        baris: [
          [
            "harga_satuan di item",
            "Riwayat harga tidak berubah",
            "Mengambil harga produk saat ini.",
          ],
          [
            "total disimpan di pesanan",
            "Baca cepat, konsisten dengan item",
            "Menghitung ulang tiap baca.",
          ],
          [
            "CHECK stok >= 0",
            "Database menolak stok negatif",
            "Hanya percaya kode aplikasi.",
          ],
          [
            "UNIQUE email",
            "Satu akun per email",
            "Cek manual yang rawan race.",
          ],
          [
            "Uang sebagai INTEGER rupiah",
            "Hindari galat float",
            "FLOAT untuk harga.",
          ],
          ["TIMESTAMPTZ", "Waktu sadar zona", "TIMESTAMP polos."],
        ],
      },
      hasil:
        "Skema mendukung katalog, auth ber-peran, dan pesanan multi-item dengan riwayat harga yang benar.",
      contoh: {
        lang: "bash",
        code: `psql "$DATABASE_URL" -f migrations/0001_awal.sql`,
        output: `CREATE TABLE
CREATE TABLE
CREATE TABLE
CREATE TABLE`,
      },
      error: [
        [
          "Harga memakai FLOAT",
          "Pembulatan menggerogoti total. Pakai INTEGER satuan terkecil.",
        ],
        [
          "Tidak ada foreign key",
          "Data yatim menumpuk. Pasang REFERENCES sejak awal.",
        ],
        [
          "Status bebas teks tanpa batas",
          "Ejaan status berantakan. Batasi dengan CHECK.",
        ],
      ],
      catatan: [
        "Sertakan data contoh (seed) terpisah dari migration skema.",
        "Index pada pesanan.pengguna_id dan item_pesanan.produk_id sejak awal.",
        "Gambar relasi di README membantu peninjau memahami desain.",
      ],
      refs: [
        [
          "PostgreSQL, CREATE TABLE",
          "https://www.postgresql.org/docs/current/sql-createtable.html",
        ],
      ],
    },
    {
      definisi:
        "Konfigurasi proyek dibaca dari environment dan divalidasi saat startup, lalu connection pool PostgreSQL dibuka dan di-ping. Urutan ini memastikan aplikasi gagal cepat dengan pesan jelas bila lingkungan belum siap, bukan error misterius di request pertama.",
      sintaks: {
        lang: "go",
        code: `cfg, err := config.Muat()
if err != nil {
\tlog.Fatalf("konfigurasi: %v", err)
}
db, err := sql.Open("pgx", cfg.DatabaseURL)
if err != nil {
\tlog.Fatalf("buka database: %v", err)
}
db.SetMaxOpenConns(25)
db.SetMaxIdleConns(25)
db.SetConnMaxLifetime(5 * time.Minute)
ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
defer cancel()
if err := db.PingContext(ctx); err != nil {
\tlog.Fatalf("ping database: %v", err)
}`,
      },
      tabel: {
        judul: "Variabel environment proyek",
        kolom: ["Variabel", "Contoh lokal", "Catatan"],
        baris: [
          ["PORT", "8080", "Platform deploy bisa menentukan sendiri."],
          [
            "DATABASE_URL",
            "postgres://toko:...@localhost:5432/toko",
            "Rahasia, tidak di-commit.",
          ],
          ["JWT_SECRET", "Hasil openssl rand -hex 32", "Minimal 32 karakter."],
          ["APP_ENV", "development", "production mematikan mode debug Gin."],
        ],
      },
      hasil:
        "Aplikasi hanya lanjut bila konfigurasi lengkap dan database terjangkau. .env.example mendokumentasikan kebutuhan tanpa membocorkan nilai.",
      contoh: {
        lang: "bash",
        code: `cp .env.example .env
# isi nilainya, lalu jalankan
go run ./cmd/api`,
        output: `2026/12/12 00:05:21 terhubung ke database, server di :8080`,
      },
      error: [
        [
          ".env ikut ter-commit",
          "Masukkan .env ke .gitignore sebelum commit pertama.",
        ],
        [
          "Ping tidak ada, error muncul belakangan",
          "Tambahkan PingContext dengan timeout saat startup.",
        ],
        ["Pool tanpa batas", "Atur MaxOpenConns sesuai kapasitas database."],
      ],
      catatan: [
        "Mode release Gin di produksi: gin.SetMode(gin.ReleaseMode).",
        "Jangan log nilai secret saat menampilkan konfigurasi.",
        "Healthcheck endpoint memeriksa ping database untuk platform deploy.",
      ],
      refs: [GO_LAYOUT],
    },
    {
      definisi:
        "Katalog produk menyediakan daftar dengan pagination, pencarian nama, dan filter kategori. Query memakai LIMIT dan OFFSET berparameter, disertai hitungan total untuk meta. Urutan stabil wajib ada agar halaman tidak tumpang tindih.",
      sintaks: {
        lang: "go",
        code: `type QueryKatalog struct {
\tCari     string
\tKategori string
\tHalaman  int
\tPerHalaman int
}

rows, err := db.QueryContext(ctx, \`
\tSELECT id, nama, harga, stok FROM produk
\tWHERE ($1 = '' OR nama ILIKE '%' || $1 || '%')
\t  AND ($2 = '' OR kategori = $2)
\tORDER BY dibuat_pada DESC, id DESC
\tLIMIT $3 OFFSET $4\`,
\tq.Cari, q.Kategori, q.PerHalaman, (q.Halaman-1)*q.PerHalaman)`,
      },
      tabel: {
        judul: "Parameter katalog",
        kolom: ["Parameter", "Bawaan", "Validasi"],
        baris: [
          ["q", "Kosong, tanpa pencarian", "Maksimal 100 karakter."],
          ["kategori", "Kosong, semua kategori", "Cocok persis."],
          ["page", "1", "Minimal 1."],
          ["limit", "20", "1 sampai 100, dipotong bila lebih."],
          ["sort", "terbaru", "Daftar putih: terbaru, termurah, termahal."],
          [
            "meta.total",
            "Hasil COUNT query sama",
            "Untuk menghitung jumlah halaman.",
          ],
        ],
      },
      hasil:
        "Respons berisi data halaman ini dan meta page, limit, total. Klien bisa membangun navigasi halaman yang benar.",
      contoh: {
        lang: "bash",
        code: `curl "localhost:8080/produk?q=kopi&page=1&limit=2"`,
        output: `{"data":[{"id":3,"nama":"Kopi Robusta","harga":65000},{"id":1,"nama":"Kopi Arabika 250g","harga":85000}],"meta":{"page":1,"limit":2,"total":2}}`,
      },
      error: [
        [
          "LIMIT dari input tanpa batas",
          "Klien meminta sejuta baris. Potong limit maksimum 100.",
        ],
        [
          "Urutan tidak stabil",
          "Baris berpindah halaman. Tambahkan id sebagai penentu akhir urutan.",
        ],
        [
          "Sort ditempel ke SQL",
          "SQL injection lewat kolom urutan. Pakai daftar putih.",
        ],
      ],
      catatan: [
        "ILIKE untuk pencarian tidak peka huruf di PostgreSQL.",
        "Untuk katalog sangat besar, pertimbangkan cursor pagination.",
        "Index pada kategori dan dibuat_pada membantu filter dan urutan.",
      ],
      refs: [
        [
          "PostgreSQL, SELECT dan LIMIT",
          "https://www.postgresql.org/docs/current/sql-select.html",
        ],
      ],
    },
    {
      definisi:
        "Auth proyek akhir menggabungkan register bcrypt, login JWT, middleware auth, dan peran admin. Endpoint katalog publik, membuat pesanan butuh login, mengubah produk hanya admin. Matriks akses ini diuji untuk tiap endpoint.",
      sintaks: {
        lang: "go",
        code: `r.POST("/auth/daftar", authHandler.Daftar)
r.POST("/auth/masuk", authHandler.Masuk)
r.GET("/produk", produkHandler.Daftar)

login := r.Group("", middleware.Auth(cfg.JWTSecret))
login.POST("/pesanan", pesananHandler.Buat)
login.GET("/pesanan", pesananHandler.MilikSaya)

admin := r.Group("", middleware.Auth(cfg.JWTSecret), middleware.ButuhPeran("admin"))
admin.POST("/produk", produkHandler.Buat)
admin.PATCH("/produk/:id", produkHandler.Ubah)`,
      },
      tabel: {
        judul: "Matriks akses endpoint",
        kolom: ["Endpoint", "Publik", "Pengguna", "Admin"],
        baris: [
          ["GET /produk", "Boleh", "Boleh", "Boleh"],
          ["POST /pesanan", "401", "Boleh", "Boleh"],
          ["GET /pesanan", "401", "Milik sendiri", "Milik sendiri"],
          ["POST /produk", "401", "403", "Boleh"],
          ["PATCH /produk/:id", "401", "403", "Boleh"],
        ],
      },
      hasil:
        "Setiap endpoint punya keputusan akses yang jelas dan teruji. Token membawa sub dan peran, middleware menegakkannya.",
      contoh: {
        lang: "bash",
        code: `curl -i -X POST localhost:8080/produk -H "Authorization: Bearer <redacted>`,
        output: `HTTP/1.1 403 Forbidden
{"error":"akses ditolak"}`,
      },
      error: [
        [
          "Admin dibuat lewat register publik",
          "Siapa pun bisa jadi admin. Peran awal selalu pengguna; admin dibuat manual atau seed.",
        ],
        [
          "Pesanan orang lain bisa dibaca",
          "Filter selalu pengguna_id dari token, bukan dari query.",
        ],
        ["Token tidak kedaluwarsa", "exp wajib, access token pendek."],
      ],
      catatan: [
        "Sediakan cara membuat admin pertama yang terdokumentasi di README, misalnya perintah seed.",
        "Uji matriks akses sebagai test handler dengan tiga jenis token.",
        "Rate limit endpoint auth sejak awal.",
      ],
      refs: [GIN_DOCS],
    },
    {
      definisi:
        "Membuat pesanan adalah transaksi: kunci dan kurangi stok tiap item, hitung total dari harga database, simpan pesanan dan itemnya, lalu commit. Bila satu item stoknya kurang, seluruh pesanan batal dan tidak ada stok yang berubah.",
      sintaks: {
        lang: "go",
        code: `tx, err := db.BeginTx(ctx, nil)
if err != nil {
\treturn Pesanan{}, err
}
defer tx.Rollback()

total := 0
for _, item := range req.Items {
\tvar harga int
\terr := tx.QueryRowContext(ctx,
\t\t"UPDATE produk SET stok = stok - $1 WHERE id = $2 AND stok >= $1 RETURNING harga",
\t\titem.Jumlah, item.ProdukID).Scan(&harga)
\tif errors.Is(err, sql.ErrNoRows) {
\t\treturn Pesanan{}, ErrStokTidakCukup
\t}
\tif err != nil {
\t\treturn Pesanan{}, err
\t}
\ttotal += harga * item.Jumlah
\t// simpan item setelah pesanan dibuat, atau kumpulkan dulu
}
var pesananID int64
err = tx.QueryRowContext(ctx,
\t"INSERT INTO pesanan (pengguna_id, total) VALUES ($1, $2) RETURNING id",
\tpenggunaID, total).Scan(&pesananID)
if err != nil {
\treturn Pesanan{}, err
}
// INSERT item_pesanan untuk tiap item
return Pesanan{ID: pesananID, Total: total}, tx.Commit()`,
      },
      tabel: {
        judul: "Langkah transaksi pesanan",
        kolom: ["Langkah", "Jaminan", "Bila gagal"],
        baris: [
          [
            "UPDATE stok bersyarat",
            "Stok tidak pernah negatif",
            "ErrNoRows berarti stok kurang atau produk tidak ada.",
          ],
          [
            "Harga dari database",
            "Klien tidak bisa mengarang harga",
            "Total dihitung server.",
          ],
          ["INSERT pesanan", "Total konsisten dengan item", "Rollback semua."],
          ["INSERT item", "Riwayat harga tersimpan", "Rollback semua."],
          ["Commit", "Semua terlihat sekaligus", "Tidak ada keadaan setengah."],
        ],
      },
      hasil:
        "Pesanan tercipta utuh dengan stok berkurang tepat sejumlah item, atau tidak terjadi apa-apa sama sekali.",
      contoh: {
        lang: "bash",
        code: `curl -X POST localhost:8080/pesanan \\
  -H "Authorization: Bearer <redacted> \\
  -d '{"items":[{"produkId":1,"jumlah":2}]}'`,
        output: `HTTP/1.1 201 Created
{"id":100,"total":170000,"status":"baru"}`,
      },
      error: [
        [
          "Harga diambil dari body request",
          "Klien membayar semaunya. Harga selalu dari database.",
        ],
        [
          "Cek stok lalu kurangi terpisah",
          "Race condition dua pembeli. UPDATE bersyarat membuatnya atomik.",
        ],
        [
          "Item duplikat produk sama",
          "Gabungkan jumlah per produk sebelum transaksi.",
        ],
      ],
      catatan: [
        "Urutkan item berdasarkan produk id untuk mengurangi risiko deadlock.",
        "Idempotency key mencegah pesanan ganda saat klien mengulang request.",
        "Uji dua pesanan bersamaan memperebutkan stok terakhir.",
      ],
      refs: [
        [
          "Dokumentasi Go, Executing transactions",
          "https://go.dev/doc/database/execute-transactions",
        ],
      ],
    },
    {
      definisi:
        "Testing proyek akhir menutup jalur kritis: handler katalog, matriks akses auth, dan aturan pesanan. Test memakai repository mock untuk kecepatan dan sedikit test integrasi untuk transaksi stok. Targetnya keyakinan, bukan angka coverage semata.",
      sintaks: {
        lang: "go",
        code: `func TestBuatProdukButuhAdmin(t *testing.T) {
\tr := buatRouterTest()
\tfor _, k := range []struct {
\t\tnama  string
\t\ttoken string
\t\tmau   int
\t}{
\t\t{"tanpa token", "", http.StatusUnauthorized},
\t\t{"pengguna biasa", tokenPengguna(), http.StatusForbidden},
\t\t{"admin", tokenAdmin(), http.StatusCreated},
\t} {
\t\tt.Run(k.nama, func(t *testing.T) {
\t\t\treq := httptest.NewRequest(http.MethodPost, "/produk",
\t\t\t\tstrings.NewReader(\`{"nama":"Teh","harga":25000,"stok":5}\`))
\t\t\tif k.token != "" {
\t\t\t\treq.Header.Set("Authorization", "Bearer "+k.token)
\t\t\t}
\t\t\trec := httptest.NewRecorder()
\t\t\tr.ServeHTTP(rec, req)
\t\t\tif rec.Code != k.mau {
\t\t\t\tt.Errorf("status = %d, mau %d", rec.Code, k.mau)
\t\t\t}
\t\t})
\t}
}`,
      },
      tabel: {
        judul: "Cakupan test proyek",
        kolom: ["Area", "Jenis test", "Kasus kunci"],
        baris: [
          [
            "Katalog",
            "Handler + mock",
            "Pagination, pencarian, limit dipotong.",
          ],
          ["Auth", "Handler + mock", "Register ganda 409, login salah 401."],
          ["Matriks akses", "Handler", "401, 403, dan sukses per endpoint."],
          [
            "Pesanan",
            "Service + mock",
            "Stok kurang, total dari harga database.",
          ],
          [
            "Transaksi stok",
            "Integrasi PostgreSQL",
            "Rollback utuh, stok tidak negatif.",
          ],
        ],
      },
      hasil:
        "go test ./... hijau memberi keyakinan deploy. CI menjalankan perintah yang sama persis.",
      contoh: {
        lang: "bash",
        code: `go test ./... -cover`,
        output: `ok  toko/internal/handler 0.312s coverage: 81.2% of statements
ok  toko/internal/service 0.204s coverage: 88.7% of statements`,
      },
      error: [
        [
          "Test bergantung database pengembangan",
          "Pakai mock dan database test terpisah.",
        ],
        [
          "Token test kedaluwarsa",
          "Buat token segar di helper test dengan secret test.",
        ],
        [
          "Hanya kasus sukses",
          "Tambahkan 401, 403, 404, 409 untuk tiap endpoint penting.",
        ],
      ],
      catatan: [
        "Helper buatRouterTest dan tokenAdmin dipakai bersama antar test.",
        "Jalankan -race untuk package yang menangani konkurensi.",
        "Test yang gagal di CI harus mudah direproduksi lokal dengan satu perintah.",
      ],
      refs: [GO_HTTPTEST, GO_TESTING],
    },
    {
      definisi:
        "README portofolio menjelaskan proyek kepada peninjau dalam dua menit: masalah, fitur, arsitektur, cara menjalankan, contoh request, dan keputusan desain. Checklist rilis memastikan tidak ada secret, test hijau, dan migration siap sebelum proyek dibagikan.",
      sintaks: {
        lang: "markdown",
        code: `# toko-api

API katalog dan pesanan dengan Go, Gin, dan PostgreSQL.

## Fitur
- Katalog dengan pagination dan pencarian
- Auth JWT dan role admin
- Pesanan transaksional dengan penguncian stok

## Menjalankan
cp .env.example .env
docker compose up -d postgres
go run ./cmd/migrate up
go run ./cmd/api

## Contoh
curl localhost:8080/produk

## Keputusan desain
Harga disalin ke item pesanan agar riwayat tidak berubah.`,
      },
      tabel: {
        judul: "Checklist rilis proyek",
        kolom: ["Pemeriksaan", "Cara", "Standar"],
        baris: [
          ["Test hijau", "go test ./...", "Semua lulus, termasuk -race."],
          [
            "Tidak ada secret",
            "git log dan pencarian pola",
            ".env tidak pernah ter-commit.",
          ],
          [
            "README bisa diikuti",
            "Ikuti dari clone bersih",
            "Berjalan tanpa bertanya.",
          ],
          ["Contoh request nyata", "curl di README dicoba", "Output sesuai."],
          [
            "Migration dari nol",
            "Database kosong lalu migrate",
            "Skema lengkap terbentuk.",
          ],
          [
            "Lisensi dan atribusi",
            "Berkas LICENSE",
            "Jelas boleh dipakai bagaimana.",
          ],
        ],
      },
      hasil:
        "Repositori siap dibagikan sebagai portofolio: orang asing bisa menjalankan, memahami arsitektur, dan melihat kualitas dari test serta dokumentasi.",
      contoh: {
        lang: "bash",
        code: `git clone <repo> && cd toko-api && cp .env.example .env
docker compose up -d && go run ./cmd/api`,
        output: `server berjalan di :8080, katalog menjawab di /produk`,
      },
      error: [
        [
          "README hanya berisi nama proyek",
          "Peninjau tidak tahu cara menilai. Tulis fitur, arsitektur, dan cara jalan.",
        ],
        [
          "Instruksi tidak pernah dicoba dari nol",
          "Langkah yang hilang membuat gagal. Uji dari clone bersih.",
        ],
        ["Screenshot tanpa contoh API", "Sertakan curl dan respons nyata."],
      ],
      catatan: [
        "Tulis bagian keputusan desain dan trade-off; itu yang membedakan portofolio kuat.",
        "Sebutkan yang sengaja di luar cakupan dan rencana berikutnya.",
        "Pin versi Go dan PostgreSQL yang dipakai.",
      ],
      refs: [GO_LAYOUT],
    },
  ],
}
