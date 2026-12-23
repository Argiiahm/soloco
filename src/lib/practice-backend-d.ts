import type { BackendPracticeSpec } from "./practice"
import { beSesi, isi, pilih, tandai, urut } from "./practice-build"

/* Fase Praktik Backend 2 (bagian D): Testing Go, Arsitektur Go,
   Proyek Akhir Go. Dua langkah workspace per lesson; langkah
   tantangan dibangun dari latihan ngoding lama lesson yang sama. */

export const PRACTICE_BACKEND_D: Record<string, BackendPracticeSpec[]> = {
  "go-testing": [
    beSesi(
      "Diskon warung kopi yang teruji",
      "Warung kopi di Bandung memberi diskon 10 persen untuk Kopi Arabika Rp100.000. Kasir pernah menagih harga penuh karena fungsi diskon berubah tanpa ada yang sadar.",
      "Kamu bisa menentukan berkas test, nama fungsi test, dan pesan kegagalan yang menyebut hasil serta harapan.",
      [
        isi(
          "Siapkan berkas testnya",
          "Fungsi HitungDiskon ada di diskon.go. Pilih nama berkas dan fungsi test yang dikenali go test.",
          [
            {
              label: "Nama berkas",
              terima: ["diskon_test.go"],
              opsi: ["diskon_test.go", "test_diskon.go", "diskon.go.test"],
            },
            {
              label: "Fungsi test",
              terima: ["func TestHitungDiskon(t *testing.T)"],
              opsi: [
                "func TestHitungDiskon(t *testing.T)",
                "func CekHitungDiskon()",
                "func TestHitungDiskon() bool",
              ],
            },
            {
              label: "Harapan hasil",
              terima: ["90000"],
              opsi: ["90000", "10000", "110000"],
            },
          ],
          "{0}\n{1} {\n  got := HitungDiskon(100000, 10)\n  // bandingkan got dengan {2}\n}",
          [
            "Berkas test Go berakhiran _test.go dan fungsi test diawali Test.",
            "Diskon 10 persen dari 100.000 adalah 10.000, jadi yang dibayar 90.000.",
          ],
          "go test hanya menemukan berkas _test.go dan fungsi TestXxx(t *testing.T).",
          "Kerangka test diskon siap dijalankan dan harapannya jelas: 90000."
        ),
        tandai(
          "Baca pesan gagalnya",
          "Test dijalankan dan gagal. Tandai baris yang memberi tahu hasil nyata dan harapan dengan jelas.",
          ["Baris keluaran", "Isi"],
          [
            ["=== RUN TestHitungDiskon", "test mulai"],
            [
              "diskon_test.go:8: HitungDiskon(100000, 10) = 100000, mau 90000",
              "hasil dan harapan",
            ],
            ["--- FAIL: TestHitungDiskon (0.00s)", "test gagal"],
            ["ok  toko/diskon 0.002s", "paket lulus"],
          ],
          [1],
          [
            "Cari baris yang memuat angka hasil dan angka harapan sekaligus.",
            "RUN dan FAIL hanya status, bukan rincian selisihnya.",
          ],
          "t.Errorf yang menyebut got dan want membuat kegagalan langsung bisa ditindaklanjuti.",
          "Kamu tahu persis: fungsi mengembalikan 100000, padahal harus 90000."
        ),
      ],
      "Test pertama mengunci perilaku diskon: perubahan yang merusak harga langsung ketahuan sebelum sampai kasir."
    ),
    beSesi(
      "Tabel kasus promo katering",
      "Usaha katering di Surabaya punya promo bertingkat. Tim ingin satu test yang memeriksa tanpa diskon, diskon sebagian, diskon penuh, dan harga nol sekaligus.",
      "Kamu bisa menyusun kasus table-driven termasuk kasus batas dan menjalankannya sebagai subtest.",
      [
        isi(
          "Isi tabel kasusnya",
          "Lengkapi hasil yang diharapkan untuk tiap kasus promo pada tabel test.",
          [
            {
              label: "100000 diskon 10 persen",
              terima: ["90000"],
              opsi: ["90000", "10000", "100000"],
            },
            {
              label: "50000 tanpa diskon",
              terima: ["50000"],
              opsi: ["0", "45000", "50000"],
            },
            {
              label: "75000 diskon 100 persen",
              terima: ["0"],
              opsi: ["75000", "0", "-75000"],
            },
            {
              label: "Harga 0 diskon 10 persen",
              terima: ["0"],
              opsi: ["0", "10", "-10000"],
            },
          ],
          'kasus := []struct{ name string; harga, persen, mau int }{\n  {"sepuluh persen", 100000, 10, {0}},\n  {"tanpa diskon", 50000, 0, {1}},\n  {"diskon penuh", 75000, 100, {2}},\n  {"harga nol", 0, 10, {3}},\n}',
          [
            "Kasus batas 0 persen dan 100 persen wajib ada.",
            "Harga nol tetap nol berapa pun diskonnya.",
          ],
          "Tabel kasus membuat batas perilaku eksplisit: 0 dan 100 persen tidak boleh menghasilkan harga aneh.",
          "Empat kasus promo terdaftar, termasuk dua kasus batas."
        ),
        pilih(
          "Satu kasus gagal, sisanya?",
          "Kasus diskon penuh gagal, tetapi kamu tetap ingin melihat hasil tiga kasus lain dalam satu kali jalan. Cara apa yang tepat?",
          [
            [
              "Jalankan tiap kasus sebagai subtest t.Run(tt.name, ...) agar kegagalan terlapor per nama kasus",
              true,
              "Benar. Nama subtest menunjukkan kasus mana yang rusak dan kasus lain tetap berjalan.",
            ],
            [
              "Pakai t.Fatalf di kasus pertama yang gagal agar cepat berhenti",
              false,
              "Belum tepat. Fatal menghentikan test dan menyembunyikan hasil kasus berikutnya.",
            ],
            [
              "Gabungkan semua kasus jadi satu perbandingan boolean besar",
              false,
              "Belum tepat. Kamu tidak akan tahu kasus mana yang menyebabkan gagal.",
            ],
          ],
          [
            "Pikirkan laporan per nama kasus.",
            "t.Run membuat subtest untuk tiap baris tabel.",
          ],
          "Subtest memberi laporan per kasus, jadi satu kegagalan tidak menutupi kasus lain.",
          "Keluaran go test -v menampilkan empat subtest bernama jelas."
        ),
      ],
      "Table-driven test mengubah daftar kasus promo menjadi spesifikasi yang mudah ditambah saat aturan bisnis berubah."
    ),
    beSesi(
      "Handler ping klinik tanpa port",
      "API reservasi klinik gigi di Yogyakarta punya endpoint GET /ping. Tim ingin mengujinya di CI tanpa membuka port sungguhan dan tanpa database.",
      "Kamu bisa menyiapkan httptest recorder, request, dan pemeriksaan status serta body.",
      [
        urut(
          "Urutkan alur test handler",
          "Susun langkah test handler Gin dari persiapan sampai pemeriksaan.",
          [
            "Set gin.TestMode agar log test bersih",
            "Buat router dan daftarkan GET /ping",
            "Buat httptest.NewRecorder dan httptest.NewRequest",
            "Jalankan router.ServeHTTP(rec, req)",
            "Periksa rec.Code dan body response",
          ],
          [
            "Mode test dan router disiapkan sebelum request dibuat.",
            "Pemeriksaan selalu paling akhir, setelah ServeHTTP.",
          ],
          "httptest menggantikan jaringan: recorder menangkap response yang ditulis handler.",
          "Alur test handler rapi dari setup sampai assert."
        ),
        isi(
          "Tentukan pemeriksaannya",
          "Pilih status dan isi body yang harus dibuktikan test untuk GET /ping.",
          [
            {
              label: "Status diharapkan",
              terima: ["http.StatusOK"],
              opsi: [
                "http.StatusOK",
                "http.StatusCreated",
                "http.StatusNotFound",
              ],
            },
            {
              label: "Body mengandung",
              terima: ['"ok"'],
              opsi: ['"ok"', '"error"', '"login"'],
            },
            {
              label: "Method request",
              terima: ["GET"],
              opsi: ["GET", "POST", "DELETE"],
            },
          ],
          'req := httptest.NewRequest({2}, "/ping", nil)\n// rec.Code == {0}\n// body mengandung {1}',
          [
            "Ping yang sehat membalas 200, bukan 201.",
            'Body JSON-nya {"status": "ok"}.',
          ],
          "Test handler memeriksa kontrak HTTP: method, status, dan body, bukan isi fungsi handler.",
          "Test membuktikan GET /ping membalas 200 dengan status ok."
        ),
      ],
      "httptest membuat handler bisa diuji cepat dan berulang di CI tanpa server sungguhan."
    ),
    beSesi(
      "Fake repository marketplace",
      "Marketplace UMKM di Semarang menguji service produk tanpa menyalakan PostgreSQL. Service hanya boleh tahu interface repository, bukan database aslinya.",
      "Kamu bisa merancang interface di sisi pemakai dan fake manual yang memenuhi interface itu.",
      [
        isi(
          "Rancang kontraknya",
          "Pilih bentuk interface dan fake yang membuat service bisa diuji tanpa database.",
          [
            {
              label: "Interface repository",
              terima: ["ByID(ctx context.Context, id int) (Produk, error)"],
              opsi: [
                "ByID(ctx context.Context, id int) (Produk, error)",
                "ByID(id string) Produk",
                "QuerySQL(sql string) []map[string]any",
              ],
            },
            {
              label: "Isi fakeRepo",
              terima: ["produk Produk dan err error"],
              opsi: [
                "produk Produk dan err error",
                "koneksi *sql.DB",
                "alamat database string",
              ],
            },
            {
              label: "Method fake",
              terima: ["mengembalikan f.produk dan f.err"],
              opsi: [
                "mengembalikan f.produk dan f.err",
                "menjalankan SELECT ke PostgreSQL",
                "selalu mengembalikan Produk kosong",
              ],
            },
          ],
          "type ProdukRepository interface {\n  {0}\n}\ntype fakeRepo struct { /* {1} */ }\n// ByID {2}",
          [
            "Interface didefinisikan di sisi pemakai, yaitu service.",
            "Fake cukup menyimpan nilai yang akan dikembalikan, termasuk error.",
          ],
          "Fake manual adalah mock paling sederhana: perilakunya diatur lewat field, bukan database.",
          "Service produk bisa diuji dengan fakeRepo tanpa PostgreSQL menyala."
        ),
        pilih(
          "Service tahu terlalu banyak",
          "Rekanmu membuat service menerima *sql.DB langsung agar cepat. Apa akibatnya untuk pengujian?",
          [
            [
              "Service terikat database asli; test butuh PostgreSQL dan sulit mensimulasikan error tertentu",
              true,
              "Benar. Interface memutus ketergantungan itu dan fake bisa mengembalikan error apa pun.",
            ],
            [
              "Tidak ada akibat, test tetap sama cepatnya",
              false,
              "Belum tepat. Setiap test harus menyiapkan database dan datanya.",
            ],
            [
              "Service jadi lebih aman karena tidak ada interface",
              false,
              "Belum tepat. Keamanan tidak ditentukan ada tidaknya interface.",
            ],
          ],
          [
            "Pikirkan apa yang harus disiapkan sebelum test jalan.",
            "Error seperti produk tidak ditemukan sulit dipicu dari database asli secara terkendali.",
          ],
          "Bergantung pada interface membuat service bisa diuji terisolasi dan error bisa disimulasikan.",
          "Service menerima ProdukRepository, bukan *sql.DB."
        ),
      ],
      "Interface di sisi pemakai adalah kunci testability: fake menggantikan database tanpa mengubah service."
    ),
    beSesi(
      "Dua cabang service detail produk",
      "Service detail produk toko batik di Solo membungkus error repository. Tim harus membuktikan cabang sukses dan cabang produk tidak ditemukan sama-sama benar.",
      "Kamu bisa memilih fake dan cara pemeriksaan yang tepat untuk cabang sukses dan error sentinel.",
      [
        isi(
          "Pasangkan fake-nya",
          "Pilih isi fakeRepo dan pemeriksaan untuk dua test service.",
          [
            {
              label: "Fake test sukses",
              terima: ['Produk{ID: 1, Nama: "Kopi"}'],
              opsi: [
                'Produk{ID: 1, Nama: "Kopi"}',
                "err: ErrProdukTidakDitemukan",
                "Produk kosong tanpa err",
              ],
            },
            {
              label: "Fake test tidak ada",
              terima: ["err: ErrProdukTidakDitemukan"],
              opsi: [
                'Produk{ID: 1, Nama: "Kopi"}',
                "err: ErrProdukTidakDitemukan",
                "err: nil",
              ],
            },
            {
              label: "Periksa error terbungkus",
              terima: ["errors.Is(err, ErrProdukTidakDitemukan)"],
              opsi: [
                "errors.Is(err, ErrProdukTidakDitemukan)",
                'err.Error() == "tidak ada"',
                "err != nil saja cukup",
              ],
            },
          ],
          "sukses := fakeRepo{produk: {0}}\ntidakAda := fakeRepo{{1}}\n// cabang error diperiksa dengan {2}",
          [
            "Satu fake mengembalikan produk, satu lagi mengembalikan sentinel error.",
            "Error yang dibungkus %w diperiksa dengan errors.Is, bukan teksnya.",
          ],
          "errors.Is menembus pembungkusan %w sehingga sentinel tetap dikenali.",
          "Dua cabang service terpetakan: sukses berisi Kopi, error dikenali errors.Is."
        ),
        pilih(
          "Error tak terduga di test sukses",
          "Di test sukses, Detail mengembalikan error padahal fake tidak diset error. Apa yang sebaiknya dilakukan test?",
          [
            [
              "t.Fatalf agar test berhenti, karena prasyarat sukses sudah gagal dan pemeriksaan nama tidak bermakna",
              true,
              "Benar. Fatal untuk prasyarat, Errorf untuk perbandingan nilai.",
            ],
            [
              "Abaikan error dan tetap periksa nama produk kosong",
              false,
              "Belum tepat. Laporan berikutnya akan membingungkan dan menutupi sebab asli.",
            ],
            [
              "Ubah fake agar selalu mengembalikan error",
              false,
              "Belum tepat. Itu mengubah skenario test sukses menjadi skenario error.",
            ],
          ],
          [
            "Bedakan prasyarat gagal dan nilai tidak cocok.",
            "t.Fatalf menghentikan test ini, t.Errorf melanjutkan.",
          ],
          "t.Fatalf dipakai saat langkah berikutnya tidak masuk akal diteruskan.",
          "Kegagalan prasyarat dilaporkan sekali dan jelas sebabnya."
        ),
      ],
      "Menguji sukses dan tiap cabang error membuat service aman diubah tanpa takut mematahkan perilaku lama."
    ),
    beSesi(
      "Benchmark harga grosir",
      "Toko grosir di Cirebon menghitung diskon ribuan kali per menit. Tim ingin tahu biaya fungsi HitungDiskon dan alokasinya sebelum optimasi apa pun.",
      "Kamu bisa menyusun benchmark dengan b.N, ReportAllocs, dan hasil yang tidak dioptimasi hilang.",
      [
        isi(
          "Susun benchmark-nya",
          "Pilih potongan benchmark yang benar untuk HitungDiskon.",
          [
            {
              label: "Nama fungsi",
              terima: ["func BenchmarkHitungDiskon(b *testing.B)"],
              opsi: [
                "func BenchmarkHitungDiskon(b *testing.B)",
                "func TestBenchmarkDiskon(t *testing.T)",
                "func BenchmarkHitungDiskon()",
              ],
            },
            {
              label: "Loop benchmark",
              terima: ["for i := 0; i < b.N; i++"],
              opsi: [
                "for i := 0; i < b.N; i++",
                "for i := 0; i < 100; i++",
                "for range 1000",
              ],
            },
            {
              label: "Laporan alokasi",
              terima: ["b.ReportAllocs()"],
              opsi: ["b.ReportAllocs()", "b.LogAllocs()", "fmt.Println(b.N)"],
            },
          ],
          "{0} {\n  {2}\n  {1} {\n    hasilBenchmark = HitungDiskon(100000, 10)\n  }\n}",
          [
            "Benchmark menerima *testing.B, bukan *testing.T.",
            "Jumlah iterasi ditentukan b.N oleh framework, bukan angka tetap.",
          ],
          "b.N disesuaikan otomatis sampai pengukuran stabil; ReportAllocs menampilkan alokasi per operasi.",
          "Benchmark diskon siap mengukur ns/op dan alokasi."
        ),
        tandai(
          "Baca hasil benchmark",
          "Benchmark selesai. Tandai baris yang menunjukkan biaya per operasi dan alokasinya.",
          ["Baris keluaran", "Arti"],
          [
            [
              "BenchmarkHitungDiskon-8  50000000  24.1 ns/op  0 B/op  0 allocs/op",
              "biaya dan alokasi",
            ],
            ["PASS", "test lulus"],
            ["ok  toko/harga 1.204s", "paket selesai"],
            ["=== RUN TestHitungDiskon", "test biasa mulai"],
          ],
          [0],
          [
            "Cari ns/op dan allocs/op dalam satu baris.",
            "PASS dan ok hanya status paket.",
          ],
          "ns/op adalah waktu per panggilan; B/op dan allocs/op menunjukkan tekanan ke garbage collector.",
          "Kamu tahu HitungDiskon berharga sekitar 24 ns tanpa alokasi."
        ),
      ],
      "Benchmark memberi angka sebelum optimasi, jadi perbaikan kinerja bisa dibuktikan, bukan ditebak."
    ),
    beSesi(
      "Coverage dan race detector apotek",
      "API apotek di Malang akan rilis. Tim ingin menjalankan semua test dengan race detector, melihat coverage per fungsi, dan membuka laporan HTML untuk mencari cabang belum teruji.",
      "Kamu bisa memilih perintah go test dan go tool cover yang tepat untuk tiap kebutuhan.",
      [
        isi(
          "Pasangkan perintahnya",
          "Pilih perintah untuk tiap tujuan pemeriksaan sebelum rilis.",
          [
            {
              label: "Semua test plus race",
              terima: ["go test -race ./..."],
              opsi: [
                "go test -race ./...",
                "go test -bench=. ./...",
                "go vet ./...",
              ],
            },
            {
              label: "Buat profil coverage",
              terima: ["go test -coverprofile=cover.out ./..."],
              opsi: [
                "go test -coverprofile=cover.out ./...",
                "go tool cover -html=cover.out",
                "go test -run=Cover ./...",
              ],
            },
            {
              label: "Coverage per fungsi",
              terima: ["go tool cover -func=cover.out"],
              opsi: [
                "go tool cover -func=cover.out",
                "go test -cover ./...",
                "cat cover.out",
              ],
            },
            {
              label: "Laporan HTML",
              terima: ["go tool cover -html=cover.out"],
              opsi: [
                "go tool cover -html=cover.out",
                "go tool cover -func=cover.out",
                "open cover.out",
              ],
            },
          ],
          "{0}\n{1}\n{2}\n{3}",
          [
            "Profil dibuat dulu oleh go test, baru dibaca go tool cover.",
            "-func untuk ringkasan per fungsi, -html untuk laporan visual.",
          ],
          "Alurnya: jalankan test menghasilkan cover.out, lalu go tool cover membacanya dalam dua bentuk.",
          "Empat perintah rilis tersusun: race, profil, per fungsi, HTML."
        ),
        pilih(
          "Coverage 100 persen, tetap bocor?",
          "Coverage paket harga mencapai 100 persen, tetapi bug diskon 100 persen kemarin lolos. Apa pelajaran yang benar?",
          [
            [
              "Coverage mengukur baris yang dijalankan, bukan kebenaran harapan; kasus batas tetap harus ditulis",
              true,
              "Benar. Baris bisa terjalankan tanpa assert yang memeriksa hasilnya.",
            ],
            [
              "Coverage 100 persen berarti tidak perlu test lagi selamanya",
              false,
              "Belum tepat. Perilaku baru dan kasus batas tetap butuh test.",
            ],
            [
              "Naikkan coverage di atas 100 persen dengan test duplikat",
              false,
              "Belum tepat. Duplikat tidak menambah pemeriksaan perilaku.",
            ],
          ],
          [
            "Bedakan baris dijalankan dan hasil diperiksa.",
            "Bug lolos karena kasus batasnya tidak ada, bukan barisnya tidak jalan.",
          ],
          "Coverage alat mencari cabang belum teruji, bukan bukti program benar.",
          "Tim menambah kasus batas diskon, bukan mengejar angka semata."
        ),
      ],
      "Race detector dan coverage saling melengkapi: satu mencari akses bersamaan berbahaya, satu mencari cabang yang belum disentuh test."
    ),
    beSesi(
      "Test integrasi yang tidak menyentuh produksi",
      "Repository pesanan laundry di Depok diuji ke PostgreSQL sungguhan. Satu kesalahan alamat bisa menghapus data pelanggan, jadi pagar pengamannya harus berlapis.",
      "Kamu bisa memasang pagar env test, skip bila tidak diset, dan cleanup data uji.",
      [
        isi(
          "Pasang pagarnya",
          "Pilih pengaman agar test integrasi hanya menyentuh database test.",
          [
            {
              label: "Variabel alamat",
              terima: ["DATABASE_URL_TEST"],
              opsi: ["DATABASE_URL_TEST", "DATABASE_URL", "PROD_DATABASE_URL"],
            },
            {
              label: "Bila env kosong",
              terima: ["t.Skip"],
              opsi: ["t.Skip", "pakai database produksi", "t.Fatal selalu"],
            },
            {
              label: "Nama database wajib",
              terima: ["mengandung kata test"],
              opsi: [
                "mengandung kata test",
                "sama dengan produksi",
                "bebas apa saja",
              ],
            },
            {
              label: "Bersihkan data uji",
              terima: ["t.Cleanup"],
              opsi: ["t.Cleanup", "biarkan menumpuk", "hapus manual besok"],
            },
          ],
          'url := os.Getenv("{0}")\nif url == "" { {1}("lewati integrasi") }\n// nama database harus {2}\n// data uji dibersihkan lewat {3}',
          [
            "Alamat test dipisah dari alamat aplikasi biasa.",
            "Skip membuat test integrasi opsional di mesin tanpa database test.",
          ],
          "Pagar berlapis: env khusus, nama mengandung test, skip, dan cleanup otomatis.",
          "Test integrasi aman dijalankan tanpa risiko menyentuh data pelanggan."
        ),
        pilih(
          "DATABASE_URL_TEST menunjuk produksi",
          "Seseorang salah menyalin alamat produksi ke DATABASE_URL_TEST. Pagar terakhir apa yang menyelamatkan data?",
          [
            [
              "Test memeriksa nama database mengandung kata test dan berhenti sebelum query apa pun bila tidak",
              true,
              "Benar. Pemeriksaan nama adalah pagar terakhir sebelum data disentuh.",
            ],
            [
              "Test tetap jalan karena env-nya sudah bernama TEST",
              false,
              "Belum tepat. Nama variabel tidak menjamin isi alamatnya benar.",
            ],
            [
              "Cleanup di akhir akan mengembalikan data produksi",
              false,
              "Belum tepat. Data yang terhapus di tengah test tidak kembali oleh cleanup.",
            ],
          ],
          [
            "Pikirkan pemeriksaan isi alamat, bukan nama variabelnya.",
            "Pagar harus bekerja sebelum query pertama.",
          ],
          "Memvalidasi nama database sebelum query mencegah kecelakaan salah alamat.",
          "Test berhenti dengan pesan jelas dan data produksi utuh."
        ),
      ],
      "Test integrasi yang aman membuktikan query sungguhan tanpa pernah membahayakan data produksi."
    ),
  ],
  "go-arsitektur": [
    beSesi(
      "Tiga lapis API bengkel",
      "API bengkel motor di Bekasi mulai kusut: handler Gin menjalankan SQL dan menghitung biaya servis sekaligus. Tim memisahnya jadi handler, service, dan repository.",
      "Kamu bisa menempatkan tanggung jawab HTTP, aturan bisnis, dan akses data pada lapis yang benar.",
      [
        isi(
          "Tempatkan tanggung jawabnya",
          "Pilih lapis yang tepat untuk tiap pekerjaan pada API servis.",
          [
            {
              label: "Baca JSON dan balas status HTTP",
              terima: ["Handler"],
              opsi: ["Handler", "Service", "Repository"],
            },
            {
              label: "Hitung biaya dan aturan garansi",
              terima: ["Service"],
              opsi: ["Handler", "Service", "Repository"],
            },
            {
              label: "Jalankan query PostgreSQL",
              terima: ["Repository"],
              opsi: ["Handler", "Service", "Repository"],
            },
            {
              label: "Service bergantung pada",
              terima: ["interface repository"],
              opsi: ["interface repository", "gin.Context", "*sql.DB langsung"],
            },
          ],
          "HTTP -> {0}\nbisnis -> {1}\ndata -> {2}\nservice menerima {3}",
          [
            "Handler urusan HTTP, repository urusan data.",
            "Aturan bisnis di tengah, di service.",
          ],
          "Dependensi mengalir satu arah: handler ke service ke interface repository.",
          "Peta tiga lapis API bengkel jelas dan bisa diuji per lapis."
        ),
        pilih(
          "SQL di dalam handler",
          "Handler daftar servis menjalankan query SQL langsung karena lebih cepat ditulis. Apa masalah jangka panjangnya?",
          [
            [
              "Aturan bisnis dan HTTP tercampur; handler sulit diuji dan query yang sama tersalin di tempat lain",
              true,
              "Benar. Pemisahan lapis membuat tiap bagian bisa berubah dan diuji sendiri.",
            ],
            [
              "Tidak ada masalah selama query-nya pendek",
              false,
              "Belum tepat. Kekusutan tumbuh seiring fitur, bukan panjang query pertama.",
            ],
            [
              "Gin melarang SQL di handler secara teknis",
              false,
              "Belum tepat. Gin tidak melarangnya; ini soal desain, bukan larangan framework.",
            ],
          ],
          [
            "Pikirkan pengujian dan penyalinan query.",
            "Masalahnya desain, bukan aturan Gin.",
          ],
          "Handler tipis, service berisi bisnis, repository berisi data: tiap lapis satu alasan berubah.",
          "Query pindah ke repository dan handler kembali tipis."
        ),
      ],
      "Layered architecture menjaga dependensi satu arah lewat interface, jadi framework dan database bisa diganti tanpa membongkar bisnis."
    ),
    beSesi(
      "Wiring manual di main",
      "Aplikasi kasir toko kelontong di Bogor dirakit di main tanpa framework DI. Urutan rakitnya menentukan apakah server bisa jalan atau panic karena nil.",
      "Kamu bisa mengurutkan wiring repo, service, handler, router, dan server tanpa variabel global.",
      [
        urut(
          "Urutkan perakitannya",
          "Susun langkah main dari konfigurasi sampai server berjalan.",
          [
            "Muat dan validasi konfigurasi",
            "Buka koneksi pool database",
            "Buat repository dari pool",
            "Buat service dari repository",
            "Buat handler dari service",
            "Daftarkan route dan jalankan server",
          ],
          [
            "Yang dibutuhkan lebih dulu dibuat lebih dulu.",
            "Router dan server paling akhir, setelah handler siap.",
          ],
          "DI manual adalah urutan konstruktor yang eksplisit di main; tidak ada sihir framework.",
          "Aplikasi terakit berurutan tanpa variabel global."
        ),
        isi(
          "Suntikkan dependensinya",
          "Pilih cara menyerahkan dependensi yang benar pada tiap lapis.",
          [
            {
              label: "Service menerima",
              terima: ["repository lewat konstruktor"],
              opsi: [
                "repository lewat konstruktor",
                "variabel global repo",
                "membuat pool sendiri di tiap method",
              ],
            },
            {
              label: "Handler menerima",
              terima: ["service lewat konstruktor"],
              opsi: [
                "service lewat konstruktor",
                "repository langsung",
                "gin.Engine global",
              ],
            },
            {
              label: "Saat test service",
              terima: ["ganti repository dengan fake"],
              opsi: [
                "ganti repository dengan fake",
                "ubah variabel global",
                "nyalakan database produksi",
              ],
            },
          ],
          "repo := NewRepository(pool)\nsvc := NewService(repo) // {0}\nh := NewHandler(svc) // {1}\n// test: {2}",
          [
            "Dependensi masuk lewat konstruktor, bukan global.",
            "Fake bisa dipasang karena service menerima interface.",
          ],
          "Konstruktor membuat dependensi terlihat dan bisa diganti saat test.",
          "Wiring eksplisit dan service mudah diuji dengan fake."
        ),
      ],
      "DI manual di main cukup untuk kebanyakan API Go: eksplisit, tanpa framework, dan mudah ditelusuri."
    ),
    beSesi(
      "Konfigurasi gagal cepat",
      "Server API sekolah di Makassar pernah jalan dengan JWT secret kosong karena env lupa diset. Tim ingin aplikasi menolak jalan sejak startup bila konfigurasi wajib hilang.",
      "Kamu bisa membedakan konfigurasi yang boleh berdefault dan secret yang wajib ada.",
      [
        isi(
          "Tentukan aturan config-nya",
          "Pilih perlakuan untuk tiap nilai konfigurasi saat startup.",
          [
            {
              label: "Alamat server kosong",
              terima: ["pakai default :8080"],
              opsi: ["pakai default :8080", "gagal startup", "pilih port acak"],
            },
            {
              label: "DATABASE_URL kosong",
              terima: ["gagal startup"],
              opsi: [
                "pakai default localhost",
                "gagal startup",
                "jalan tanpa database",
              ],
            },
            {
              label: "JWT_SECRET kosong",
              terima: ["gagal startup"],
              opsi: [
                "pakai secret bawaan kode",
                "gagal startup",
                "matikan auth",
              ],
            },
            {
              label: "Config dibaca",
              terima: ["sekali di main lalu disebarkan sebagai struct"],
              opsi: [
                "sekali di main lalu disebarkan sebagai struct",
                "di tiap handler saat request",
                "dari berkas yang di-commit",
              ],
            },
          ],
          "Alamat kosong -> {0}\nDATABASE_URL kosong -> {1}\nJWT_SECRET kosong -> {2}\nConfig: {3}",
          [
            "Secret tidak pernah punya default.",
            "Gagal cepat di startup lebih baik daripada gagal di request pertama.",
          ],
          "Validasi sekali di awal: yang wajib harus ada, yang aman boleh berdefault.",
          "Server menolak jalan dengan pesan jelas bila secret atau database belum diset."
        ),
        pilih(
          "Secret bawaan di kode",
          'Agar mudah, rekanmu memberi JWT_SECRET default "rahasia123" di kode. Apa bahayanya?',
          [
            [
              "Siapa pun yang membaca repo tahu secret produksi bila env lupa diset, token bisa dipalsukan",
              true,
              "Benar. Default secret sama saja tidak ada secret.",
            ],
            [
              "Tidak bahaya selama namanya panjang",
              false,
              "Belum tepat. Masalahnya secret diketahui publik, bukan panjangnya.",
            ],
            [
              "Hanya bahaya bila repo-nya publik",
              false,
              "Belum tepat. Repo bocor, fork, dan akses karyawan lama tetap risiko.",
            ],
          ],
          [
            "Pikirkan siapa yang bisa membaca kode.",
            "Env lupa diset adalah kejadian nyata, bukan teori.",
          ],
          "Secret wajib dari environment dan aplikasi gagal cepat bila kosong.",
          "Default secret dihapus dan startup memvalidasi JWT_SECRET."
        ),
      ],
      "Konfigurasi dibaca sekali, divalidasi, lalu disebarkan sebagai struct; secret tanpa default dan gagal cepat."
    ),
    beSesi(
      "Shutdown rapi saat deploy",
      "API travel di Denpasar di-deploy tiap sore. Request pemesanan yang sedang jalan sering terputus karena proses dimatikan mendadak oleh platform.",
      "Kamu bisa mengurutkan graceful shutdown dengan sinyal, timeout, dan perlakuan ErrServerClosed.",
      [
        urut(
          "Urutkan shutdown-nya",
          "Susun langkah mematikan server tanpa memutus request yang sedang jalan.",
          [
            "signal.NotifyContext menangkap SIGTERM",
            "Berhenti menerima koneksi baru",
            "Tunggu request berjalan selesai dengan timeout",
            "Tutup pool database",
            "Proses keluar dengan bersih",
          ],
          [
            "Sinyal dulu, baru server berhenti menerima koneksi.",
            "Pool ditutup setelah request terakhir selesai.",
          ],
          "Shutdown dengan timeout memberi request berjalan kesempatan selesai tanpa menggantung selamanya.",
          "Deploy sore tidak lagi memutus pemesanan yang sedang diproses."
        ),
        isi(
          "Tentukan detailnya",
          "Pilih perlakuan yang benar untuk sinyal dan error shutdown.",
          [
            {
              label: "Sinyal dari platform",
              terima: ["SIGTERM"],
              opsi: ["SIGTERM", "SIGKILL langsung", "tidak ada sinyal"],
            },
            {
              label: "http.ErrServerClosed",
              terima: ["normal saat shutdown, bukan error"],
              opsi: [
                "normal saat shutdown, bukan error",
                "error fatal yang harus di-log merah",
                "tanda database mati",
              ],
            },
            {
              label: "Request menggantung melewati timeout",
              terima: ["shutdown memaksa berhenti setelah timeout"],
              opsi: [
                "shutdown memaksa berhenti setelah timeout",
                "tunggu selamanya",
                "restart proses diam-diam",
              ],
            },
          ],
          "sinyal: {0}\nErrServerClosed: {1}\nmelewati timeout: {2}",
          [
            "Platform mengirim SIGTERM sebelum SIGKILL.",
            "ErrServerClosed muncul justru karena shutdown yang disengaja.",
          ],
          "Membedakan ErrServerClosed dari error sungguhan membuat log dan exit code jujur.",
          "Server mati rapi dan log tidak berteriak error palsu."
        ),
      ],
      "Graceful shutdown adalah bagian dari deploy yang aman: sinyal ditangkap, request diselesaikan, sumber daya ditutup."
    ),
    beSesi(
      "Log terstruktur toko online",
      "Toko online di Jakarta kesulitan menelusuri pesanan gagal karena log berupa teks bebas. Tim beralih ke slog JSON dengan field konsisten dan tanpa secret.",
      "Kamu bisa memilih field log yang berguna dan membuang yang berbahaya.",
      [
        tandai(
          "Pilih field yang aman",
          "Tandai field log yang boleh dicatat saat pesanan gagal dibuat.",
          ["Field", "Contoh nilai"],
          [
            ["pesanan_id", "8123"],
            ["pengguna_id", "45"],
            ["durasi_ms", "132"],
            ["password", "teks asli pengguna"],
            ["token_jwt", "isi token lengkap"],
            ["status", "500"],
          ],
          [0, 1, 2, 5],
          [
            "ID, durasi, dan status membantu penelusuran.",
            "Password dan token tidak pernah masuk log.",
          ],
          "Log terstruktur mencatat konteks operasional, bukan kredensial.",
          "Pesanan gagal bisa ditelusuri dari ID dan status tanpa membocorkan secret."
        ),
        isi(
          "Bentuk logger-nya",
          "Pilih konfigurasi slog yang siap diagregasi mesin.",
          [
            {
              label: "Format handler",
              terima: ["slog.NewJSONHandler"],
              opsi: [
                "slog.NewJSONHandler",
                "fmt.Println bebas",
                "log.Printf teks",
              ],
            },
            {
              label: "Tujuan keluaran",
              terima: ["os.Stdout"],
              opsi: ["os.Stdout", "berkas acak di server", "database pesanan"],
            },
            {
              label: "Kunci field",
              terima: ["konsisten: pesanan_id, pengguna_id, durasi_ms"],
              opsi: [
                "konsisten: pesanan_id, pengguna_id, durasi_ms",
                "bebas tiap developer",
                "hanya satu field pesan",
              ],
            },
          ],
          "logger := slog.New({0}({1}, nil))\n// kunci: {2}",
          [
            "JSON mudah dibaca agregator log.",
            "Kunci konsisten membuat pencarian dan alert bisa diandalkan.",
          ],
          "slog JSON ke stdout adalah pola standar container: platform yang mengumpulkan lognya.",
          "Log pesanan tampil sebagai JSON berfield konsisten."
        ),
      ],
      "Logging terstruktur membuat insiden bisa dicari berdasarkan field, asal secret tidak pernah ikut tercatat."
    ),
    beSesi(
      "Memetakan error ke status",
      "API perpustakaan di Semarang membalas 500 untuk semua kegagalan, termasuk buku tidak ditemukan. Client tidak bisa membedakan salah input dan server rusak.",
      "Kamu bisa memetakan sentinel error ke status HTTP dan pesan aman untuk client.",
      [
        isi(
          "Pasangkan statusnya",
          "Pilih status HTTP untuk tiap error domain peminjaman buku.",
          [
            {
              label: "Buku tidak ditemukan",
              terima: ["404"],
              opsi: ["404", "422", "500"],
            },
            {
              label: "Tanggal kembali tidak valid",
              terima: ["422"],
              opsi: ["404", "422", "201"],
            },
            {
              label: "Database perpustakaan mati",
              terima: ["500"],
              opsi: ["404", "422", "500"],
            },
            {
              label: "Detail error internal",
              terima: ["hanya di log server"],
              opsi: [
                "hanya di log server",
                "dikirim utuh ke client",
                "dihapus semua",
              ],
            },
          ],
          "tidak ditemukan -> {0}\nvalidasi -> {1}\ninternal -> {2}\ndetail internal -> {3}",
          [
            "Sentinel domain dipetakan, bukan ditebak dari teks error.",
            "Client menerima pesan aman, detail tinggal di log.",
          ],
          "Pemetaan sentinel ke status membuat kontrak error stabil untuk client.",
          "Client bisa membedakan 404, 422, dan 500 dengan pesan aman."
        ),
        pilih(
          "Membocorkan error database",
          "Handler mengirim err.Error() mentah berisi nama tabel dan query ke client agar mudah debug. Apa masalahnya?",
          [
            [
              "Struktur internal bocor ke penyerang dan pesan berubah-ubah sehingga client tidak bisa mengandalkannya",
              true,
              "Benar. Detail untuk log, pesan aman dan stabil untuk client.",
            ],
            [
              "Tidak masalah, client memang butuh detail",
              false,
              "Belum tepat. Client butuh status dan pesan yang bisa ditindaklanjuti pengguna.",
            ],
            [
              "Masalahnya hanya pesan jadi panjang",
              false,
              "Belum tepat. Kebocoran struktur adalah risiko keamanan nyata.",
            ],
          ],
          [
            "Pikirkan siapa lagi yang membaca response error.",
            "Debug memakai log server, bukan response publik.",
          ],
          "Error dibungkus %w untuk penelusuran internal, lalu dipetakan ke pesan aman di batas HTTP.",
          "Response error bersih dan detail query hanya ada di log."
        ),
      ],
      "Error wrapping menjaga konteks untuk developer, pemetaan status menjaga kontrak untuk client."
    ),
    beSesi(
      "Domain produk tanpa framework",
      "Aturan harga produk kerajinan di Yogyakarta berubah tiap musim. Tim ingin aturan itu bisa diuji tanpa Gin, JSON, atau SQL sama sekali.",
      "Kamu bisa menentukan apa yang boleh masuk domain dan apa yang harus tinggal di luar.",
      [
        tandai(
          "Pilih isi domain",
          "Tandai yang pantas berada di struct dan method domain Produk.",
          ["Kandidat", "Bentuk"],
          [
            ["Field Nama dan Harga", "data bisnis"],
            ["Validasi harga tidak negatif", "aturan bisnis"],
            ["Tag json pada field", "urusan HTTP"],
            ["Query SELECT produk", "urusan database"],
            ["gin.Context", "urusan framework"],
            ["Method DiskonPersen", "perilaku bisnis"],
          ],
          [0, 1, 5],
          [
            "Domain berisi data dan aturan bisnis saja.",
            "Tag JSON, SQL, dan Gin adalah urusan lapis luar.",
          ],
          "Domain bebas framework bisa diuji dengan test biasa tanpa infrastruktur.",
          "Struct Produk bersih dari tag dan dependensi framework."
        ),
        pilih(
          "Validasi hanya di handler",
          "Aturan harga tidak negatif hanya diperiksa di handler Gin. Script impor CSV melewati handler dan memasukkan harga negatif. Pelajarannya?",
          [
            [
              "Aturan bisnis harus hidup di domain agar semua jalur masuk tunduk padanya",
              true,
              "Benar. Handler hanya satu pintu; domain adalah penjaga sebenarnya.",
            ],
            [
              "Tambahkan handler khusus untuk CSV dengan aturan salinan",
              false,
              "Belum tepat. Aturan tersalin akan berbeda seiring waktu.",
            ],
            [
              "Harga negatif tidak masalah bila jarang terjadi",
              false,
              "Belum tepat. Satu harga negatif merusak laporan dan tagihan.",
            ],
          ],
          [
            "Pikirkan jalur masuk selain HTTP.",
            "Satu aturan, satu tempat: domain.",
          ],
          "Validasi di domain melindungi data dari semua pemanggil, bukan hanya handler.",
          "Impor CSV dan API sama-sama menolak harga negatif."
        ),
      ],
      "Domain yang bebas framework membuat aturan bisnis awet melewati pergantian Gin, database, dan format API."
    ),
    beSesi(
      "Struktur proyek yang siap tumbuh",
      "API toko suku cadang di Palembang bertambah fitur tiap bulan. Folder datar mulai membingungkan, tetapi tim tidak ingin arsitektur berlebihan sejak hari pertama.",
      "Kamu bisa menempatkan titik masuk, fitur, dan migrasi pada folder yang tepat.",
      [
        isi(
          "Tempatkan berkasnya",
          "Pilih lokasi yang tepat untuk tiap bagian proyek API toko.",
          [
            {
              label: "Titik masuk aplikasi",
              terima: ["cmd/api/main.go"],
              opsi: [
                "cmd/api/main.go",
                "internal/produk/main.go",
                "main_semua.go",
              ],
            },
            {
              label: "Fitur produk",
              terima: ["internal/produk"],
              opsi: ["internal/produk", "cmd/produk", "folder acak di root"],
            },
            {
              label: "Migrasi database",
              terima: ["migrations"],
              opsi: [
                "migrations",
                "internal/produk/handler.go",
                "tidak perlu disimpan",
              ],
            },
            {
              label: "Isi main.go",
              terima: ["hanya wiring dan menjalankan server"],
              opsi: [
                "hanya wiring dan menjalankan server",
                "semua handler dan query",
                "aturan bisnis produk",
              ],
            },
          ],
          "titik masuk: {0}\nfitur: {1}\nmigrasi: {2}\nmain: {3}",
          [
            "cmd untuk titik masuk, internal untuk kode aplikasi.",
            "Main merakit, bukan berisi bisnis.",
          ],
          "Folder per fitur di internal membuat batas kepemilikan jelas saat tim membesar.",
          "Struktur repo rapi: cmd/api, internal per fitur, migrations terpisah."
        ),
        pilih(
          "Lapisan untuk semua hal sejak awal",
          "Fitur kupon masih satu endpoint sederhana. Rekanmu ingin handler, service, repository, domain, dan DTO terpisah penuh sekarang juga. Sikap yang sehat?",
          [
            [
              "Mulai sederhana, tambah lapisan saat kerumitan nyata muncul, bukan karena pola semata",
              true,
              "Benar. Arsitektur mengikuti kebutuhan, bukan sebaliknya.",
            ],
            [
              "Selalu buat semua lapisan agar terlihat profesional",
              false,
              "Belum tepat. Lapisan kosong menambah biaya baca dan ubah.",
            ],
            [
              "Taruh semua di main.go selamanya",
              false,
              "Belum tepat. Kesederhanaan awal bukan berarti tanpa struktur sama sekali.",
            ],
          ],
          [
            "Bedakan kerumitan nyata dan kerumitan bayangan.",
            "Struktur folder per fitur sudah memberi ruang tumbuh.",
          ],
          "Sederhana dulu, lapisan saat perlu: refactor murah bila batas fitur sudah jelas.",
          "Kupon mulai ringkas dan siap dilapiskan saat aturannya membesar."
        ),
      ],
      "Struktur proyek yang baik memberi ruang tumbuh tanpa membebani fitur kecil dengan upacara arsitektur."
    ),
  ],
  "go-proyek-akhir": [
    beSesi(
      "Rencana toko-api dari nol",
      "Proyek akhir Go adalah API katalog dan pesanan toko oleh-oleh di Bandung. Sebelum menulis kode, rencana repo menentukan apakah proyek selesai rapi atau tambal sulam.",
      "Kamu bisa menyusun struktur repo, migrasi, dan contoh konfigurasi sejak awal proyek.",
      [
        isi(
          "Susun fondasi repo",
          "Pilih isi awal repo toko-api sebelum fitur pertama ditulis.",
          [
            {
              label: "Titik masuk",
              terima: ["cmd/api/main.go"],
              opsi: ["cmd/api/main.go", "semua.go di root", "internal/main.go"],
            },
            {
              label: "Kode fitur",
              terima: ["internal per fitur: produk, pesanan, auth"],
              opsi: [
                "internal per fitur: produk, pesanan, auth",
                "satu folder campur semua",
                "di dalam cmd/api",
              ],
            },
            {
              label: "Skema database",
              terima: ["migrations sejak migrasi pertama"],
              opsi: [
                "migrations sejak migrasi pertama",
                "dibuat manual di server",
                "diingat di kepala",
              ],
            },
            {
              label: "Contoh konfigurasi",
              terima: [".env.example tanpa nilai asli"],
              opsi: [
                ".env.example tanpa nilai asli",
                ".env berisi secret asli ter-commit",
                "tanpa contoh sama sekali",
              ],
            },
          ],
          "titik masuk: {0}\nfitur: {1}\nskema: {2}\nkonfigurasi: {3}",
          [
            "Satu proyek utuh: katalog, pesanan, admin.",
            "Contoh env menunjukkan nama variabel, bukan nilainya.",
          ],
          "Struktur sejak awal membuat clone bersih bisa dijalankan orang lain.",
          "Repo toko-api punya fondasi: cmd, internal per fitur, migrations, .env.example."
        ),
        urut(
          "Urutkan pembangunan proyek",
          "Susun tahap proyek akhir dari fondasi sampai siap dipamerkan.",
          [
            "Skema database dan migrasi pertama",
            "Konfigurasi dan koneksi pool",
            "Katalog produk dengan pagination",
            "Auth JWT dan role admin",
            "Pesanan dengan transaksi stok",
            "Testing dan README portofolio",
          ],
          [
            "Data dan koneksi sebelum fitur.",
            "Testing dan README menutup proyek, bukan pembuka.",
          ],
          "Urutan bertahap membuat tiap tahap bisa diuji sebelum lanjut.",
          "Peta jalan proyek akhir jelas dari migrasi sampai README."
        ),
      ],
      "Proyek akhir dinilai dari keutuhan: struktur, data, auth, transaksi, test, dan dokumentasi yang saling menyambung."
    ),
    beSesi(
      "Skema katalog dan pesanan",
      "Skema toko-api menyimpan pengguna, produk, pesanan, dan item pesanan. Harga produk berubah tiap bulan, tetapi pesanan lama harus tetap menunjukkan harga saat dibeli.",
      "Kamu bisa memilih tipe harga, snapshot harga item, dan constraint yang menjaga data.",
      [
        isi(
          "Tentukan keputusan skema",
          "Pilih keputusan skema yang menjaga uang dan riwayat pesanan tetap benar.",
          [
            {
              label: "Tipe kolom harga",
              terima: ["INTEGER rupiah"],
              opsi: ["INTEGER rupiah", "FLOAT", "TEXT bebas"],
            },
            {
              label: "Harga di item pesanan",
              terima: ["snapshot harga saat dibeli"],
              opsi: [
                "snapshot harga saat dibeli",
                "selalu ikut harga produk terbaru",
                "tidak disimpan",
              ],
            },
            {
              label: "Email pengguna",
              terima: ["UNIQUE"],
              opsi: ["UNIQUE", "boleh duplikat", "tanpa constraint"],
            },
            {
              label: "Stok produk",
              terima: ["CHECK stok >= 0"],
              opsi: [
                "CHECK stok >= 0",
                "boleh negatif",
                "hanya dijaga aplikasi",
              ],
            },
          ],
          "harga: {0}\nitem pesanan: {1}\nemail: {2}\nstok: {3}",
          [
            "Uang tidak memakai float karena pembulatan.",
            "Riwayat pesanan tidak boleh berubah saat harga katalog naik.",
          ],
          "Constraint di database adalah penjaga terakhir saat aplikasi punya bug atau jalur lain menulis data.",
          "Skema menjaga harga utuh, email unik, dan stok tidak negatif."
        ),
        pilih(
          "Total pesanan dihitung dari harga terbaru",
          "Laporan bulan lalu berubah sendiri karena total pesanan dihitung dari harga produk hari ini. Perbaikan yang benar?",
          [
            [
              "Simpan snapshot harga satuan di item pesanan dan hitung total dari snapshot itu",
              true,
              "Benar. Pesanan adalah catatan sejarah, bukan cermin katalog.",
            ],
            [
              "Bekukan harga produk selamanya",
              false,
              "Belum tepat. Harga katalog memang harus bisa berubah.",
            ],
            [
              "Hitung ulang laporan tiap malam agar konsisten",
              false,
              "Belum tepat. Angka sejarah tetap berubah mengikuti katalog.",
            ],
          ],
          [
            "Bedakan harga katalog dan harga transaksi.",
            "Snapshot menyimpan kesepakatan saat pembelian.",
          ],
          "Snapshot harga membuat pesanan lama stabil dan bisa diaudit.",
          "Laporan bulan lalu berhenti berubah sendiri."
        ),
      ],
      "Skema yang baik mengunci aturan uang di level database, bukan hanya berharap aplikasi selalu benar."
    ),
    beSesi(
      "Pool koneksi toko-api",
      "toko-api membaca DATABASE_URL dari environment dan memakai satu pool bersama. Saat database belum siap, aplikasi harus gagal jelas, bukan jalan setengah.",
      "Kamu bisa memilih sumber konfigurasi, pemakaian pool, dan bukti koneksi hidup.",
      [
        isi(
          "Atur koneksinya",
          "Pilih cara toko-api memperoleh dan membuktikan koneksi database.",
          [
            {
              label: "Sumber DATABASE_URL",
              terima: ["environment"],
              opsi: ["environment", "tertulis di kode", "di-commit di .env"],
            },
            {
              label: "Jumlah pool",
              terima: ["satu pool dipakai bersama"],
              opsi: [
                "satu pool dipakai bersama",
                "pool baru tiap request",
                "koneksi baru tiap query tanpa pool",
              ],
            },
            {
              label: "Bukti koneksi hidup",
              terima: ["Ping dengan context"],
              opsi: [
                "Ping dengan context",
                "percaya saja",
                "tunggu request pertama gagal",
              ],
            },
            {
              label: "DATABASE_URL kosong",
              terima: ["gagal startup dengan pesan jelas"],
              opsi: [
                "gagal startup dengan pesan jelas",
                "jalan tanpa database",
                "pakai database orang lain",
              ],
            },
          ],
          "DATABASE_URL dari {0}\npool: {1}\nbukti hidup: {2}\nkosong: {3}",
          [
            "Konfigurasi dari environment, bukan kode.",
            "Ping membuktikan koneksi sebelum server menerima trafik.",
          ],
          "Satu pool bersama membatasi koneksi dan dipakai semua repository.",
          "toko-api hanya jalan bila pool benar-benar terhubung."
        ),
        pilih(
          "Pool baru di tiap request",
          "Handler membuat pool database baru untuk setiap request agar terasa segar. Apa akibatnya saat trafik naik?",
          [
            [
              "Koneksi database habis dan latensi naik karena pool terus dibuat dan dibuang",
              true,
              "Benar. Pool dirancang dipakai bersama sepanjang umur aplikasi.",
            ],
            [
              "Database jadi lebih cepat karena koneksi selalu baru",
              false,
              "Belum tepat. Membuat koneksi itu mahal, bukan menyegarkan.",
            ],
            [
              "Tidak ada akibat selama request sedikit",
              false,
              "Belum tepat. Pola ini runtuh justru saat proyek berhasil ramai.",
            ],
          ],
          [
            "Pikirkan batas koneksi PostgreSQL.",
            "Pool adalah sumber daya bersama, bukan sekali pakai.",
          ],
          "Pool dibuat sekali di main dan disuntikkan ke repository.",
          "Satu pool melayani semua request toko-api."
        ),
      ],
      "Konfigurasi dan pool yang benar adalah fondasi diam-diam dari semua fitur proyek akhir."
    ),
    beSesi(
      "Katalog dengan pagination aman",
      "Katalog oleh-oleh punya ribuan produk. Client meminta halaman dengan limit dan kata pencarian, dan server harus membatasi beban query-nya.",
      "Kamu bisa menentukan batas limit, bentuk response, dan keamanan parameter pencarian.",
      [
        isi(
          "Atur katalognya",
          "Pilih aturan pagination dan pencarian katalog toko-api.",
          [
            {
              label: "Limit maksimum",
              terima: ["100"],
              opsi: ["100", "tanpa batas", "100000"],
            },
            {
              label: "Bentuk response",
              terima: ["data plus meta halaman"],
              opsi: [
                "data plus meta halaman",
                "array polos tanpa info",
                "HTML tabel",
              ],
            },
            {
              label: "Kata pencarian masuk query lewat",
              terima: ["parameter query terikat"],
              opsi: [
                "parameter query terikat",
                "digabung ke string SQL",
                "nama tabel dari client",
              ],
            },
            {
              label: "Halaman di luar jangkauan",
              terima: ["data kosong dengan meta benar"],
              opsi: [
                "data kosong dengan meta benar",
                "error 500",
                "kembali ke halaman pertama diam-diam",
              ],
            },
          ],
          "limit maks {0}\nresponse: {1}\npencarian: {2}\nhalaman kosong: {3}",
          [
            "Limit dibatasi maksimum 100 agar query tidak berat.",
            "Semua input lewat parameter terikat, bukan gabungan string.",
          ],
          "Pagination yang dibatasi dan response bermeta membuat client bisa menavigasi katalog dengan jujur.",
          "Katalog ribuan produk terlayani per halaman dengan aman."
        ),
        tandai(
          "Periksa meta response",
          "Response katalog halaman dua tiba. Tandai field meta yang dibutuhkan client untuk navigasi.",
          ["Field", "Nilai"],
          [
            ["halaman", "2"],
            ["batas", "20"],
            ["total", "1350"],
            ["total_halaman", "68"],
            ["password_admin", "tersembunyi"],
            ["query_sql", "SELECT ..."],
          ],
          [0, 1, 2, 3],
          [
            "Client butuh posisi, ukuran, dan total.",
            "SQL dan secret tidak pernah ikut response.",
          ],
          "Meta pagination adalah kontrak navigasi client; detail internal tetap di server.",
          "Client bisa menampilkan halaman 2 dari 68 dengan benar."
        ),
      ],
      "Katalog yang baik membatasi beban server dan memberi client meta yang cukup untuk bernavigasi."
    ),
    beSesi(
      "Route publik dan admin",
      "Di toko-api, siapa pun boleh melihat katalog, tetapi hanya admin boleh menambah produk. Token yang tidak ada dan token bukan admin harus dibedakan.",
      "Kamu bisa memasangkan route dengan perlindungan dan status penolakan yang tepat.",
      [
        isi(
          "Pasangkan perlindungannya",
          "Pilih perlindungan dan status untuk tiap route toko-api.",
          [
            {
              label: "GET /produk",
              terima: ["publik tanpa token"],
              opsi: ["publik tanpa token", "wajib admin", "wajib login"],
            },
            {
              label: "POST /produk tanpa token",
              terima: ["401"],
              opsi: ["401", "403", "201"],
            },
            {
              label: "POST /produk token pengguna biasa",
              terima: ["403"],
              opsi: ["401", "403", "201"],
            },
            {
              label: "Urutan pemeriksaan",
              terima: ["auth dulu, baru role"],
              opsi: [
                "auth dulu, baru role",
                "role dulu, baru auth",
                "salah satu saja",
              ],
            },
          ],
          "GET /produk: {0}\nPOST tanpa token: {1}\nPOST bukan admin: {2}\nurutan: {3}",
          [
            "401 belum login, 403 bukan admin.",
            "Identitas diketahui dulu sebelum peran diperiksa.",
          ],
          "Memisahkan 401 dan 403 membuat client tahu harus login atau berhenti mencoba.",
          "Route publik dan admin terpisah jelas dengan status yang jujur."
        ),
        pilih(
          "Menyembunyikan tombol admin saja",
          "Frontend menyembunyikan tombol Tambah Produk untuk pengguna biasa, tetapi API POST /produk terbuka. Apa penilaianmu?",
          [
            [
              "Tidak aman; penyerang memanggil API langsung, perlindungan harus di server",
              true,
              "Benar. UI bukan batas keamanan.",
            ],
            [
              "Cukup aman karena tombolnya tidak terlihat",
              false,
              "Belum tepat. API bisa dipanggil tanpa membuka UI sama sekali.",
            ],
            [
              "Aman bila URL API tidak diumumkan",
              false,
              "Belum tepat. URL mudah ditemukan dari trafik dan bundle frontend.",
            ],
          ],
          [
            "Pikirkan pemanggilan API tanpa browser.",
            "Auth dan role diperiksa server pada tiap request.",
          ],
          "Keamanan ditegakkan di API; menyembunyikan UI hanya soal kenyamanan.",
          "POST /produk menolak non-admin meski dipanggil langsung."
        ),
      ],
      "Auth menjawab siapa kamu, role menjawab boleh apa; proyek akhir harus membuktikan keduanya."
    ),
    beSesi(
      "Pesanan dan stok dalam satu transaksi",
      "Dua pembeli memesan produk terakhir yang sama di toko-api. Tanpa penguncian, stok bisa minus dan kedua pesanan terkonfirmasi.",
      "Kamu bisa mengurutkan transaksi pesanan dengan penguncian stok dan pengambilan id baru.",
      [
        urut(
          "Urutkan transaksi pesanan",
          "Susun langkah SQL membuat pesanan yang aman dari stok minus.",
          [
            "BEGIN memulai transaksi",
            "SELECT stok produk FOR UPDATE mengunci baris",
            "Periksa stok cukup untuk jumlah pesanan",
            "Kurangi stok dan INSERT pesanan serta itemnya",
            "COMMIT mengakhiri transaksi",
          ],
          [
            "Penguncian terjadi sebelum stok diperiksa dan dikurangi.",
            "Semua langkah dalam satu transaksi, commit paling akhir.",
          ],
          "FOR UPDATE membuat pembeli kedua menunggu, lalu melihat stok terbaru.",
          "Hanya satu pembeli mendapat produk terakhir, stok tidak minus."
        ),
        isi(
          "Tentukan detail transaksinya",
          "Pilih perlakuan bila stok kurang dan cara mengambil id pesanan baru.",
          [
            {
              label: "Stok tidak cukup",
              terima: ["ROLLBACK dan balas error bisnis"],
              opsi: [
                "ROLLBACK dan balas error bisnis",
                "COMMIT sebagian",
                "stok dibiarkan minus",
              ],
            },
            {
              label: "Id pesanan baru",
              terima: ["RETURNING id"],
              opsi: [
                "RETURNING id",
                "SELECT MAX(id) terpisah",
                "tebak dari urutan",
              ],
            },
            {
              label: "Harga item",
              terima: ["snapshot harga produk saat transaksi"],
              opsi: [
                "snapshot harga produk saat transaksi",
                "harga katalog besok",
                "diisi client sesukanya",
              ],
            },
          ],
          "stok kurang: {0}\nid baru: {1}\nharga item: {2}",
          [
            "Semua langkah pesanan satu transaksi: gagal satu, batal semua.",
            "RETURNING id mengambil id baru dalam query yang sama.",
          ],
          "Transaksi menjaga stok, pesanan, dan item konsisten sebagai satu kesatuan.",
          "Pesanan tercatat utuh atau tidak sama sekali."
        ),
      ],
      "Transaksi dan penguncian stok adalah jantung proyek akhir: uang dan barang tidak boleh selisih."
    ),
    beSesi(
      "Menguji aturan akses proyek",
      "toko-api hampir selesai. Test harus membuktikan aturan aksesnya, bukan hanya jalur bahagia katalog tampil.",
      "Kamu bisa memilih kasus test handler yang membuktikan 401, 403, dan jalur admin berhasil.",
      [
        isi(
          "Pilih kasus testnya",
          "Pasangkan skenario request dengan status yang harus dibuktikan test.",
          [
            {
              label: "POST /produk tanpa token",
              terima: ["401"],
              opsi: ["401", "403", "201"],
            },
            {
              label: "POST /produk token pengguna",
              terima: ["403"],
              opsi: ["401", "403", "201"],
            },
            {
              label: "POST /produk token admin",
              terima: ["201"],
              opsi: ["401", "403", "201"],
            },
            {
              label: "GET /produk tanpa token",
              terima: ["200"],
              opsi: ["200", "401", "403"],
            },
          ],
          "tanpa token: {0}\npengguna: {1}\nadmin: {2}\nkatalog publik: {3}",
          [
            "Uji aturan akses, bukan hanya happy path.",
            "Nama test seperti spesifikasi: TestBuatProdukTanpaToken.",
          ],
          "Empat kasus ini mengunci kontrak akses proyek akhir.",
          "Aturan akses toko-api terbukti oleh test, bukan klaim."
        ),
        pilih(
          "Test butuh database produksi",
          "Test handler proyekmu hanya bisa jalan bila PostgreSQL produksi menyala. Apa perbaikan desainnya?",
          [
            [
              "Suntikkan fake repository lewat interface dan uji handler dengan httptest tanpa port dan database",
              true,
              "Benar. Test akses adalah soal HTTP dan role, bukan soal data asli.",
            ],
            [
              "Jalankan test hanya di server produksi malam hari",
              false,
              "Belum tepat. Test harus aman dan bisa jalan kapan saja.",
            ],
            [
              "Hapus test akses agar CI hijau",
              false,
              "Belum tepat. Aturan akses justru yang paling perlu dibuktikan.",
            ],
          ],
          [
            "Pikirkan interface dan httptest dari course sebelumnya.",
            "CI harus bisa menjalankan test tanpa rahasia produksi.",
          ],
          "Test yang terisolasi berjalan cepat di CI dan tidak membahayakan data.",
          "Test handler jalan di CI tanpa database sama sekali."
        ),
      ],
      "Testing proyek akhir membuktikan aturan akses dan transaksi, dua hal yang paling mahal bila salah."
    ),
    beSesi(
      "README portofolio dan rilis",
      "toko-api akan dipamerkan ke perekrut. README harus membuat orang asing bisa menjalankan proyek dari clone bersih tanpa bertanya ke pembuatnya.",
      "Kamu bisa memilih isi README dan checklist rilis yang membuktikan proyek siap dipamerkan.",
      [
        tandai(
          "Pilih isi README",
          "Tandai bagian README yang membantu perekrut menilai dan menjalankan toko-api.",
          ["Bagian", "Isi"],
          [
            ["Fitur utama", "katalog, pesanan, auth admin"],
            ["Cara menjalankan", "env, migrasi, go run"],
            ["Daftar endpoint", "method dan path utama"],
            ["Cara testing", "go test ./..."],
            ["JWT secret asli", "nilai produksi"],
            ["Kata sandi database", "nilai produksi"],
          ],
          [0, 1, 2, 3],
          [
            "README: fitur, menjalankan, endpoint, testing.",
            "Tidak ada secret ter-commit, termasuk di README.",
          ],
          "README portofolio menjual kejelasan: apa ini, bagaimana jalan, bagaimana dibuktikan.",
          "Perekrut bisa menjalankan dan menilai toko-api sendiri."
        ),
        urut(
          "Checklist sebelum rilis",
          "Susun pemeriksaan terakhir sebelum toko-api dibagikan.",
          [
            "Clone bersih ke folder baru",
            "Salin .env.example dan isi nilai lokal",
            "Jalankan migrasi database",
            "Jalankan go test ./...",
            "Jalankan server dan uji endpoint utama",
          ],
          [
            "Clone bersih membuktikan tidak ada berkas lokal yang tertinggal.",
            "Test sebelum server dinyalakan untuk pamer.",
          ],
          "Bisa dijalankan dari clone bersih adalah standar rilis portofolio.",
          "toko-api terbukti jalan dari nol mengikuti README-nya sendiri."
        ),
      ],
      "README dan checklist rilis mengubah kode proyek akhir menjadi portofolio yang bisa diverifikasi orang lain."
    ),
  ],
}
