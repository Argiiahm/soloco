import type { BackendPracticeSpec } from "./practice"
import { beSesi, isi, pilih, tandai, term, urut } from "./practice-build"

/* Fase Praktik Backend 1 (bagian B): Desain REST API, Go dari Nol,
   Go Lanjutan dan Concurrency. */

export const PRACTICE_BACKEND_B: Record<string, BackendPracticeSpec[]> = {
  "desain-rest-api": [
    beSesi(
      "URL resource kategori",
      "API toko butuh daftar kategori, detail kategori 3, daftar produk dalam kategori 3, dan detail produk 42. URL harus berupa kata benda resource, bukan kata kerja.",
      "Kamu bisa merancang URL resource yang bersih dan bersarang seperlunya.",
      [
        isi(
          "Rancang URL-nya",
          "Pilih URL resource yang benar untuk tiap kebutuhan.",
          [
            {
              label: "Daftar kategori",
              terima: ["GET /kategori"],
              opsi: ["GET /kategori", "GET /ambil-kategori"],
            },
            {
              label: "Detail kategori 3",
              terima: ["GET /kategori/3"],
              opsi: ["GET /kategori/3", "GET /kategori?id=3"],
            },
            {
              label: "Produk dalam kategori 3",
              terima: ["GET /kategori/3/produk"],
              opsi: ["GET /kategori/3/produk", "GET /produk-kategori-3"],
            },
            {
              label: "Detail produk 42",
              terima: ["GET /produk/42"],
              opsi: ["GET /produk/42", "GET /lihatProduk/42"],
            },
          ],
          "{0}\n{1}\n{2}\n{3}",
          [
            "Resource adalah kata benda jamak.",
            "Sarang menunjukkan kepemilikan: produk di dalam kategori.",
          ],
          "URL REST menamai resource dengan kata benda; method menyatakan aksinya.",
          "Empat endpoint terbaca jelas tanpa kata kerja di URL."
        ),
        tandai(
          "URL yang melanggar pola",
          "Tandai URL yang tidak mengikuti pola resource REST.",
          ["URL", "Keterangan"],
          [
            ["POST /buatPesanan", "kata kerja di URL"],
            ["GET /getProduk", "kata kerja di URL"],
            ["GET /produk/42", "resource dan id"],
            ["DELETE /pesanan/7", "resource dan id"],
          ],
          [0, 1],
          [
            "Cari kata kerja seperti buat dan get.",
            "Method sudah menyatakan aksi, URL cukup resource.",
          ],
          "Kata kerja di URL menduplikasi method dan membuat API tidak konsisten.",
          "URL API dibersihkan menjadi resource saja."
        ),
      ],
      "URL yang bersih menamai benda; method HTTP adalah kata kerjanya."
    ),
    beSesi(
      "CRUD ulasan dan statusnya",
      "Fitur ulasan produk: buat ulasan, ambil daftar, ubah ulasan, hapus ulasan. Tiap aksi butuh status sukses yang tepat.",
      "Kamu bisa memasangkan CRUD dengan 201, 200, dan 204.",
      [
        isi(
          "Pasangkan status suksesnya",
          "Pilih status untuk tiap aksi ulasan yang berhasil.",
          [
            {
              label: "Buat ulasan baru",
              terima: ["201 Created"],
              opsi: ["201 Created", "200 OK", "204 No Content"],
            },
            {
              label: "Ambil daftar ulasan",
              terima: ["200 OK"],
              opsi: ["200 OK", "201 Created"],
            },
            {
              label: "Hapus ulasan",
              terima: ["204 No Content"],
              opsi: ["204 No Content", "201 Created"],
            },
          ],
          "POST /ulasan -> {0}\nGET /ulasan -> {1}\nDELETE /ulasan/9 -> {2}",
          ["Resource baru lahir: 201.", "Hapus tanpa body balasan: 204."],
          "201 untuk pembuatan, 200 untuk bacaan berhasil, 204 untuk hapus tanpa isi.",
          "Client ulasan bereaksi tepat untuk tiap hasil."
        ),
        pilih(
          "Semua dibalas 200",
          "API lama membalas 200 untuk semua, termasuk error validasi, dengan pesan di body. Masalahnya?",
          [
            [
              "Client dan pemantau tidak bisa membedakan sukses dan gagal dari status; gunakan status yang jujur",
              true,
              "Benar. Status code adalah kontrak pertama yang dibaca client.",
            ],
            [
              "Tidak masalah selama body jelas",
              false,
              "Belum tepat. Alat pemantau dan retry bergantung pada status.",
            ],
            [
              "Masalahnya hanya kurang gaya",
              false,
              "Belum tepat. Ini soal kontrak yang bisa diandalkan mesin.",
            ],
          ],
          [
            "Apa yang dibaca client lebih dulu?",
            "Status code menentukan cabang sukses atau gagal.",
          ],
          "Status yang jujur membuat client, cache, dan pemantau bekerja benar.",
          "API membalas status sesuai hasil sebenarnya."
        ),
      ],
      "CRUD yang rapi memasangkan method, resource, dan status sukses yang tepat."
    ),
    beSesi(
      "Envelope response pesanan",
      "Aplikasi mobile mengharapkan response daftar selalu berbentuk sama: data berisi array, meta berisi info halaman. Pesanan 100 total 170000 berstatus dibayar.",
      "Kamu bisa menyusun envelope response yang konsisten.",
      [
        isi(
          "Susun envelope-nya",
          "Pilih potongan JSON response daftar pesanan.",
          [
            {
              label: "Kunci daftar",
              terima: ['"data": ['],
              opsi: ['"data": [', '"pesananList": ['],
            },
            {
              label: "Satu pesanan",
              terima: ['{"id": 100, "total": 170000, "status": "dibayar"}'],
              opsi: [
                '{"id": 100, "total": 170000, "status": "dibayar"}',
                '{"id": "100", "total": "170000"}',
              ],
            },
            {
              label: "Meta halaman",
              terima: ['"meta": {"page": 1, "total": 1}'],
              opsi: ['"meta": {"page": 1, "total": 1}', '"halaman": "satu"'],
            },
          ],
          "{\n  {0}\n    {1}\n  ],\n  {2}\n}",
          [
            "Daftar tinggal di data, info halaman di meta.",
            "Angka tetap angka, bukan string.",
          ],
          "Envelope data dan meta membuat semua response daftar berbentuk sama.",
          "Aplikasi mobile membaca daftar pesanan tanpa cabang khusus."
        ),
        pilih(
          "Bentuk response berubah-ubah",
          "Endpoint A membalas array langsung, endpoint B membalas objek data, endpoint C membalas string. Dampaknya ke client?",
          [
            [
              "Client menulis penanganan berbeda untuk tiap endpoint dan mudah rusak; samakan envelope-nya",
              true,
              "Benar. Konsistensi adalah fitur API.",
            ],
            [
              "Client senang karena bervariasi",
              false,
              "Belum tepat. Variasi bentuk adalah beban dan sumber bug.",
            ],
            [
              "Tidak berdampak selama status 200",
              false,
              "Belum tepat. Parsing tetap harus berbeda-beda.",
            ],
          ],
          [
            "Berapa parser yang harus ditulis client?",
            "Satu envelope berarti satu cara membaca.",
          ],
          "Response yang konsisten mengurangi kode client dan bug integrasi.",
          "Semua endpoint daftar memakai envelope yang sama."
        ),
      ],
      "Envelope response yang konsisten adalah kontrak yang membuat client sederhana."
    ),
    beSesi(
      "Error validasi yang membantu",
      "Formulir pendaftaran gagal karena email tidak valid. Client butuh kode error stabil, pesan manusiawi, dan detail field yang salah.",
      "Kamu bisa menyusun body error dengan code, message, dan details.",
      [
        isi(
          "Susun body error-nya",
          "Pilih potongan JSON error validasi.",
          [
            {
              label: "Kode stabil",
              terima: ['"code": "VALIDATION_ERROR"'],
              opsi: ['"code": "VALIDATION_ERROR"', '"code": 12345'],
            },
            {
              label: "Pesan untuk manusia",
              terima: ['"message": "Data tidak valid"'],
              opsi: ['"message": "Data tidak valid"', '"message": "error"'],
            },
            {
              label: "Detail field",
              terima: ['"details": {"email": "format email tidak valid"}'],
              opsi: [
                '"details": {"email": "format email tidak valid"}',
                '"details": "salah"',
              ],
            },
          ],
          '{\n  "error": {\n    {0},\n    {1},\n    {2}\n  }\n}',
          [
            "Code untuk mesin, message untuk manusia.",
            "Details menunjuk field yang harus diperbaiki.",
          ],
          "Error yang baik memberi kode stabil, pesan jelas, dan detail per field.",
          "Formulir menandai field email dengan pesan yang tepat."
        ),
        tandai(
          "Error yang membocorkan dapur",
          "Tandai isi error yang tidak boleh dikirim ke client produksi.",
          ["Isi error", "Keterangan"],
          [
            ["stack trace lengkap", "struktur kode bocor"],
            ["query SQL mentah", "skema database bocor"],
            ['"code": "VALIDATION_ERROR"', "kode stabil"],
            ['"message": "Data tidak valid"', "pesan aman"],
          ],
          [0, 1],
          [
            "Detail internal membantu penyerang.",
            "Kode dan pesan umum aman dibagikan.",
          ],
          "Error ke client harus membantu pengguna tanpa membocorkan internal server.",
          "Detail teknis hanya tercatat di log server."
        ),
      ],
      "Format error yang konsisten dan aman membuat client bisa menampilkan pesan yang tepat."
    ),
    beSesi(
      "Daftar pesanan yang bisa diatur",
      "Halaman pesanan butuh filter status dibayar, urutan terbaru dulu, halaman 2, 10 data per halaman, semua lewat query string.",
      "Kamu bisa menyusun query pagination, filtering, dan sorting.",
      [
        isi(
          "Susun query-nya",
          "Isi parameter daftar pesanan.",
          [
            {
              label: "Filter status",
              terima: ["status=dibayar"],
              opsi: ["status=dibayar", "filter=dibayar"],
            },
            {
              label: "Urutan terbaru",
              terima: ["sort=dibuat_desc"],
              opsi: ["sort=dibuat_desc", "sort=acak"],
            },
            {
              label: "Halaman",
              terima: ["page=2"],
              opsi: ["page=2", "halaman=2"],
            },
            {
              label: "Per halaman",
              terima: ["limit=10"],
              opsi: ["limit=10", "limit=semua"],
            },
          ],
          "GET /pesanan?{0}&{1}&{2}&{3} HTTP/1.1",
          [
            "Filter, sort, page, limit adalah parameter daftar.",
            "Limit dibatasi agar response tidak raksasa.",
          ],
          "Query string mengatur filter, urutan, dan halaman daftar resource.",
          "Daftar menampilkan 10 pesanan dibayar terbaru halaman kedua."
        ),
        pilih(
          "Limit tanpa batas",
          "Client meminta limit=1000000 untuk mengambil semua pesanan sekaligus. Keputusan server yang benar?",
          [
            [
              "Batasi limit maksimum, misalnya 100, dan balas meta halaman agar client mengambil bertahap",
              true,
              "Benar. Response raksasa membebani server dan jaringan.",
            ],
            [
              "Layani saja, client yang meminta",
              false,
              "Belum tepat. Satu request bisa melumpuhkan server.",
            ],
            [
              "Tolak semua request daftar",
              false,
              "Belum tepat. Daftar tetap dilayani dengan batas wajar.",
            ],
          ],
          [
            "Apa beban satu response sejuta baris?",
            "Batas limit melindungi server dan client.",
          ],
          "Pagination dengan limit maksimum menjaga API tetap ringan dan adil.",
          "Server menerapkan limit maksimum 100 per halaman."
        ),
      ],
      "Pagination, filtering, dan sorting lewat query membuat daftar besar tetap ringan."
    ),
    beSesi(
      "Versi API produk",
      "API produk versi 1 dipakai aplikasi lama. Versi 2 mengubah bentuk response, jadi keduanya harus hidup berdampingan di bawah /api.",
      "Kamu bisa memakai prefix versi pada URL API.",
      [
        isi(
          "Susun URL versinya",
          "Pilih URL daftar produk v1 dan detail produk 42 v2.",
          [
            {
              label: "Daftar produk versi 1",
              terima: ["GET /api/v1/produk"],
              opsi: ["GET /api/v1/produk", "GET /produk-v1"],
            },
            {
              label: "Detail produk 42 versi 2",
              terima: ["GET /api/v2/produk/42"],
              opsi: ["GET /api/v2/produk/42", "GET /api/produk/42?versi=2"],
            },
          ],
          "{0} HTTP/1.1\n{1} HTTP/1.1",
          [
            "Versi tinggal di prefix path.",
            "/api/v1 dan /api/v2 hidup berdampingan.",
          ],
          "Prefix versi di URL membuat perubahan besar tidak mematahkan client lama.",
          "Aplikasi lama tetap di v1, aplikasi baru memakai v2."
        ),
        pilih(
          "Ubah response v1 diam-diam",
          "Tim ingin mengubah nama field di v1 yang sedang dipakai aplikasi lama di Play Store. Keputusanmu?",
          [
            [
              "Jangan ubah v1; terbitkan perubahan sebagai v2 dan beri masa transisi",
              true,
              "Benar. Client lama tidak bisa diperbarui paksa.",
            ],
            [
              "Ubah saja, pengguna akan update aplikasi",
              false,
              "Belum tepat. Banyak pengguna tidak memperbarui aplikasi.",
            ],
            [
              "Ubah malam hari agar tidak ketahuan",
              false,
              "Belum tepat. Waktu tidak mencegah aplikasi lama rusak.",
            ],
          ],
          [
            "Siapa yang masih memakai v1?",
            "Perubahan mematahkan kontrak butuh versi baru.",
          ],
          "Versioning melindungi client lama dari perubahan yang mematahkan kontrak.",
          "v1 tetap stabil, perubahan lahir sebagai v2."
        ),
      ],
      "Versi API adalah janji stabilitas untuk client yang sudah terlanjur memakai kontrak lama."
    ),
    beSesi(
      "Pesanan saya dengan Bearer",
      "Pengguna membuka pesanan miliknya di GET /api/v1/pesanan/saya. Server harus tahu siapa dia dari token, bukan dari parameter yang bisa dipalsukan.",
      "Kamu bisa mengirim Authorization Bearer dan menolak identitas dari query.",
      [
        isi(
          "Susun request terproteksi",
          "Isi header identitas untuk pesanan saya.",
          [
            {
              label: "Authorization",
              terima: ["Bearer token-rahasia"],
              placeholder: "Bearer ...",
            },
            {
              label: "Accept",
              terima: ["application/json"],
              opsi: ["application/json", "text/html"],
            },
          ],
          "GET /api/v1/pesanan/saya HTTP/1.1\nHost: toko.contoh.id\nAuthorization: {0}\nAccept: {1}",
          [
            "Token dikirim sebagai Bearer.",
            "Server membaca identitas dari token yang terverifikasi.",
          ],
          "Header Authorization Bearer membawa identitas yang diverifikasi server.",
          "Server membalas hanya pesanan milik pemilik token."
        ),
        pilih(
          "Identitas dari query",
          "Ada usul GET /pesanan?pengguna_id=7 tanpa token agar lebih sederhana. Masalahnya?",
          [
            [
              "Siapa pun bisa mengganti pengguna_id dan melihat pesanan orang lain; identitas harus dari token",
              true,
              "Benar. Parameter client tidak bisa dipercaya sebagai identitas.",
            ],
            [
              "Tidak masalah selama id sulit ditebak",
              false,
              "Belum tepat. Id berurutan mudah ditebak dan dicoba.",
            ],
            [
              "Masalahnya hanya URL jadi panjang",
              false,
              "Belum tepat. Ini lubang otorisasi yang serius.",
            ],
          ],
          [
            "Bisakah pengguna mengubah angka di URL?",
            "Identitas harus dibuktikan token, bukan diklaim parameter.",
          ],
          "Server menentukan pemilik data dari token terverifikasi, bukan parameter request.",
          "Endpoint pesanan saya hanya percaya token."
        ),
      ],
      "Auth header membuktikan identitas; server tidak pernah percaya klaim identitas dari client."
    ),
    beSesi(
      "Pembayaran aman diulang",
      "Jaringan putus saat membuat pesanan. Aplikasi mengirim ulang POST yang sama dan pesanan tercatat dua kali. Idempotency-Key mencegah duplikat.",
      "Kamu bisa memakai Idempotency-Key agar POST aman diulang.",
      [
        isi(
          "Susun request idempoten",
          "Isi header kunci idempotensi untuk pembuatan pesanan.",
          [
            {
              label: "Idempotency-Key",
              terima: ["kunci-123"],
              placeholder: "kunci-123",
            },
            {
              label: "Content-Type",
              terima: ["application/json"],
              opsi: ["application/json", "text/plain"],
            },
          ],
          'POST /api/v1/pesanan HTTP/1.1\nIdempotency-Key: {0}\nContent-Type: {1}\n\n{"produk_id": 42, "jumlah": 1}',
          [
            "Kunci unik per percobaan pembuatan pesanan.",
            "Pengiriman ulang memakai kunci yang sama.",
          ],
          "Idempotency-Key membuat server mengenali pengiriman ulang dan tidak membuat duplikat.",
          "Pesanan tercatat sekali meski request terkirim dua kali."
        ),
        urut(
          "Alur retry yang aman",
          "Urutkan kejadian saat jaringan putus dan aplikasi mengirim ulang.",
          [
            "Aplikasi mengirim POST dengan Idempotency-Key kunci-123",
            "Server membuat pesanan dan menyimpan kunci beserta hasilnya",
            "Response hilang karena jaringan putus",
            "Aplikasi mengirim ulang POST dengan kunci yang sama",
            "Server membalas hasil pesanan lama tanpa membuat baru",
          ],
          [
            "Kunci disimpan bersama hasil pertama.",
            "Retry dengan kunci sama dikenali server.",
          ],
          "Idempotency mengubah retry berbahaya menjadi operasi yang aman diulang.",
          "Tidak ada pesanan ganda dan aplikasi menerima hasil yang benar."
        ),
      ],
      "Idempotency-Key adalah pengaman POST dari jaringan yang tidak bisa dipercaya."
    ),
  ],
  "go-dari-nol": [
    beSesi(
      "Program Go pertama",
      "Kamu menulis program Go pertama untuk mencetak sapaan toko. Struktur package main, import fmt, dan func main harus tepat.",
      "Kamu bisa mengenali kerangka program Go dan menjalankan dengan go run.",
      [
        tandai(
          "Kenali kerangkanya",
          "Tandai baris yang menjadi kerangka wajib program Go yang bisa dijalankan.",
          ["Baris", "Peran"],
          [
            ["package main", "paket program"],
            ['import "fmt"', "ambil paket cetak"],
            ["func main() {", "titik mulai"],
            ["// komentar bebas", "penjelasan"],
          ],
          [0, 1, 2],
          [
            "Program Go mulai dari package main dan func main.",
            "Komentar tidak memengaruhi jalannya program.",
          ],
          "package main, import, dan func main adalah kerangka program Go.",
          "Kerangka program siap diisi perintah cetak."
        ),
        term(
          "Jalankan programnya",
          "Berkas main.go sudah ditulis. Ketik perintah menjalankan program Go dari terminal.",
          "$ ls\nmain.go",
          ["^go\\s+run\\s+main\\.go$"],
          ["go run diikuti nama berkas.", "Perintahnya go run main.go."],
          "go run mengompilasi dan menjalankan program Go sekaligus.",
          "Terminal mencetak Halo, Go! dan baris kedua."
        ),
      ],
      "Setiap program Go berbagi kerangka yang sama: package, import, func main."
    ),
    beSesi(
      "Data produk kopi",
      "Program kasir menyimpan produk Kopi Arabika harga 85000 stok 12, dan pajak 11 persen yang tidak boleh berubah.",
      "Kamu bisa memakai variabel dengan := dan const untuk nilai tetap.",
      [
        isi(
          "Deklarasikan datanya",
          "Pilih deklarasi Go yang benar untuk produk dan pajak.",
          [
            {
              label: "Nama produk",
              terima: ['produk := "Kopi Arabika"'],
              opsi: ['produk := "Kopi Arabika"', "produk = Kopi Arabika"],
            },
            {
              label: "Harga",
              terima: ["harga := 85000"],
              opsi: ["harga := 85000", 'harga := "85000"'],
            },
            {
              label: "Pajak tetap",
              terima: ["const PajakPersen = 11"],
              opsi: ["const PajakPersen = 11", "var PajakPersen = 11"],
            },
          ],
          "{0}\n{1}\n{2}",
          [
            ":= membuat variabel baru dengan tipe ditebak.",
            "Nilai yang tidak boleh berubah memakai const.",
          ],
          ":= mendeklarasikan variabel, const mengunci nilai tetap seperti persen pajak.",
          "Data produk tersimpan dengan tipe yang benar."
        ),
        pilih(
          "Harga sebagai string",
          'Harga disimpan sebagai string "85000" lalu ingin dihitung totalnya. Masalahnya?',
          [
            [
              "String tidak bisa dihitung langsung; simpan harga sebagai angka int",
              true,
              "Benar. Tipe data menentukan operasi yang masuk akal.",
            ],
            [
              "Tidak masalah, Go menghitung string otomatis",
              false,
              "Belum tepat. Go ketat soal tipe dan tidak mengonversi diam-diam.",
            ],
            [
              "Cukup tambahkan tanda kutip di hasil",
              false,
              "Belum tepat. Perhitungan butuh angka sungguhan.",
            ],
          ],
          [
            "Operasi apa yang akan dilakukan ke harga?",
            "Uang dihitung, jadi tipenya angka.",
          ],
          "Memilih tipe yang benar sejak awal mencegah konversi dan bug hitungan.",
          "Harga disimpan sebagai int dan total terhitung benar."
        ),
      ],
      "Variabel dan const dengan tipe yang tepat adalah fondasi program Go yang aman."
    ),
    beSesi(
      "Syarat daftar dan status pesanan",
      "Pendaftaran mensyaratkan umur minimal 17. Status pesanan ditampilkan berbeda untuk dibayar, dikirim, dan selesai.",
      "Kamu bisa memakai if else untuk syarat dan switch untuk banyak pilihan.",
      [
        isi(
          "Susun cabangnya",
          "Pilih potongan Go untuk syarat umur dan status.",
          [
            {
              label: "Syarat umur",
              terima: ["if umur >= 17 {"],
              opsi: ["if umur >= 17 {", "if umur > 17 {"],
            },
            {
              label: "Pilihan status",
              terima: ["switch status {"],
              opsi: ["switch status {", "if status == semua {"],
            },
            {
              label: "Kasus dibayar",
              terima: ['case "dibayar":'],
              opsi: ['case "dibayar":', "case dibayar:"],
            },
          ],
          '{0}\n  fmt.Println("Boleh daftar")\n}\n{1}\n{2}\n  fmt.Println("Pesanan dibayar")\n}',
          [
            "Minimal 17 berarti >= 17.",
            "Banyak nilai satu variabel cocok memakai switch case.",
          ],
          "if else menangani syarat, switch menangani banyak nilai dari satu variabel.",
          "Program mencetak keputusan yang sesuai umur dan status."
        ),
        tandai(
          "Siapa boleh daftar",
          "Tandai umur yang lolos syarat minimal 17 tahun.",
          ["Nama", "Umur"],
          [
            ["Budi", "20"],
            ["Sari", "17"],
            ["Dewi", "16"],
            ["Rudi", "15"],
          ],
          [0, 1],
          ["Batas 17 ikut lolos karena >=.", "16 dan 15 belum cukup umur."],
          "Syarat >= 17 meloloskan umur 17 ke atas.",
          "Budi dan Sari boleh mendaftar."
        ),
      ],
      "Kontrol alur Go sederhana: if untuk syarat, switch untuk banyak pilihan nilai."
    ),
    beSesi(
      "Jumlah angka dan daftar produk",
      "Program menghitung jumlah angka 1 sampai 10, lalu mencetak daftar produk satu per satu.",
      "Kamu bisa memakai for klasik untuk hitungan dan range untuk koleksi.",
      [
        isi(
          "Susun loop-nya",
          "Pilih potongan for untuk jumlah dan daftar produk.",
          [
            {
              label: "Loop 1 sampai 10",
              terima: ["for i := 1; i <= 10; i++ {"],
              opsi: ["for i := 1; i <= 10; i++ {", "for i := 0; i < 10; i++ {"],
            },
            {
              label: "Tambah ke total",
              terima: ["total += i"],
              opsi: ["total += i", "total = i"],
            },
            {
              label: "Kelilingi produk",
              terima: ["for _, p := range produk {"],
              opsi: ["for _, p := range produk {", "for p := produk {"],
            },
          ],
          "total := 0\n{0}\n  {1}\n}\n{2}\n  fmt.Println(p)\n}",
          [
            "Mulai 1, berhenti setelah 10.",
            "range memberi indeks dan nilai; indeks tak dipakai diberi _.",
          ],
          "for klasik untuk rentang angka, range untuk mengelilingi koleksi.",
          "Total tercetak 55 dan produk tercetak satu per satu."
        ),
        pilih(
          "Loop tidak berhenti",
          "Loop for i := 1; i <= 10; { } tanpa i++ membuat program menggantung. Penyebabnya?",
          [
            [
              "i tidak pernah berubah sehingga syarat selalu benar; tambahkan i++",
              true,
              "Benar. Variabel loop harus bergerak menuju syarat berhenti.",
            ],
            [
              "Komputer terlalu lambat",
              false,
              "Belum tepat. Loop-nya memang tidak akan selesai.",
            ],
            [
              "fmt.Println belum dipanggil",
              false,
              "Belum tepat. Masalahnya syarat loop tidak pernah salah.",
            ],
          ],
          [
            "Apa yang berubah tiap putaran?",
            "Tanpa i++, syarat i <= 10 selalu benar.",
          ],
          "Loop harus mengubah keadaan menuju kondisi berhenti.",
          "Loop berhenti tepat setelah i melewati 10."
        ),
      ],
      "Go hanya punya for, tetapi bentuknya cukup untuk hitungan dan koleksi."
    ),
    beSesi(
      "Luas persegi dengan error",
      "Function luasPersegiPanjang menolak ukuran nol atau negatif dengan error, dan mengembalikan luas bila valid.",
      "Kamu bisa menulis function Go yang mengembalikan nilai dan error.",
      [
        isi(
          "Susun function-nya",
          "Pilih potongan function luas dengan error sebagai nilai.",
          [
            {
              label: "Tanda tangan function",
              terima: [
                "func luasPersegiPanjang(panjang, lebar int) (int, error) {",
              ],
              opsi: [
                "func luasPersegiPanjang(panjang, lebar int) (int, error) {",
                "func luasPersegiPanjang(panjang, lebar) int {",
              ],
            },
            {
              label: "Tolak ukuran tidak valid",
              terima: [
                'return 0, errors.New("ukuran tidak boleh nol atau negatif")',
              ],
              opsi: [
                'return 0, errors.New("ukuran tidak boleh nol atau negatif")',
                'panic("ukuran salah")',
              ],
            },
            {
              label: "Kembalikan luas",
              terima: ["return panjang * lebar, nil"],
              opsi: ["return panjang * lebar, nil", "return panjang * lebar"],
            },
          ],
          "{0}\n  if panjang <= 0 || lebar <= 0 {\n    {1}\n  }\n  {2}\n}",
          ["Function mengembalikan (int, error).", "Sukses berarti error nil."],
          "Error di Go adalah nilai yang dikembalikan dan diperiksa pemanggil.",
          "Function mengembalikan luas atau error yang jelas."
        ),
        urut(
          "Periksa error pemanggil",
          "Urutkan cara pemanggil memakai function yang bisa gagal.",
          [
            "luas, err := luasPersegiPanjang(4, 5)",
            "if err != nil { tangani error }",
            "fmt.Println(luas)",
          ],
          [
            "Error diperiksa sebelum hasil dipakai.",
            "Hasil hanya aman setelah err terbukti nil.",
          ],
          "Pola Go: panggil, periksa err, baru pakai hasilnya.",
          "Luas 20 tercetak tanpa risiko memakai hasil gagal."
        ),
      ],
      "Error sebagai nilai membuat kegagalan terlihat dan wajib ditangani pemanggil."
    ),
    beSesi(
      "Slice produk yang tumbuh",
      "Daftar produk awal Kopi dan Teh. Susu ditambahkan kemudian dan jumlah produk dihitung.",
      "Kamu bisa membuat slice, append, dan len.",
      [
        isi(
          "Susun slice-nya",
          "Pilih potongan Go untuk slice produk.",
          [
            {
              label: "Slice awal",
              terima: ['produk := []string{"Kopi", "Teh"}'],
              opsi: [
                'produk := []string{"Kopi", "Teh"}',
                'produk := [2]string{"Kopi", "Teh"}',
              ],
            },
            {
              label: "Tambah Susu",
              terima: ['produk = append(produk, "Susu")'],
              opsi: [
                'produk = append(produk, "Susu")',
                'append(produk, "Susu")',
              ],
            },
            {
              label: "Jumlah produk",
              terima: ["len(produk)"],
              opsi: ["len(produk)", "produk.length"],
            },
          ],
          "{0}\n{1}\nfmt.Println({2})",
          [
            "Slice memakai []string tanpa ukuran tetap.",
            "append mengembalikan slice baru yang harus disimpan.",
          ],
          "Slice tumbuh dengan append dan panjangnya dibaca dengan len.",
          "Daftar berisi tiga produk dan len mencetak 3."
        ),
        pilih(
          "Append tanpa disimpan",
          'Kode append(produk, "Susu") tanpa penugasan membuat Susu tidak muncul. Kenapa?',
          [
            [
              "append mengembalikan slice baru; hasilnya harus ditugaskan kembali ke variabel",
              true,
              "Benar. Slice bisa berpindah array di belakang layar.",
            ],
            [
              "Susu ditolak karena huruf besar",
              false,
              "Belum tepat. Masalahnya hasil append dibuang.",
            ],
            [
              "Slice tidak bisa ditambah",
              false,
              "Belum tepat. Justru slice dirancang untuk tumbuh.",
            ],
          ],
          [
            "Ke mana hasil append pergi?",
            "Hasilnya harus disimpan: produk = append(...).",
          ],
          "append selalu ditugaskan kembali karena slice hasil bisa berbeda dari asalnya.",
          "Susu muncul di daftar produk."
        ),
      ],
      "Slice adalah daftar dinamis Go; append dan len adalah operasi hariannya."
    ),
    beSesi(
      "Map harga produk",
      "Harga produk dicari berdasarkan nama: Kopi 85000, Teh 25000, lalu Susu 18000 ditambahkan. Pencarian produk yang tidak ada harus ketahuan.",
      "Kamu bisa membuat map, menambah entri, dan memeriksa keberadaan kunci.",
      [
        isi(
          "Susun map-nya",
          "Pilih potongan Go untuk map harga.",
          [
            {
              label: "Map awal",
              terima: ['harga := map[string]int{"Kopi": 85000, "Teh": 25000}'],
              opsi: [
                'harga := map[string]int{"Kopi": 85000, "Teh": 25000}',
                "harga := []int{85000, 25000}",
              ],
            },
            {
              label: "Tambah Susu",
              terima: ['harga["Susu"] = 18000'],
              opsi: ['harga["Susu"] = 18000', 'harga.append("Susu", 18000)'],
            },
            {
              label: "Periksa keberadaan",
              terima: ['nilai, ok := harga["Kopi"]'],
              opsi: [
                'nilai, ok := harga["Kopi"]',
                'nilai := harga.ada("Kopi")',
              ],
            },
          ],
          "{0}\n{1}\n{2}\nfmt.Println(nilai, ok)",
          [
            "Map memetakan kunci string ke nilai int.",
            "Bentuk dua nilai memberi ok penanda kunci ada.",
          ],
          "Map mencari nilai lewat kunci; bentuk nilai, ok membedakan tidak ada dan nol.",
          "Harga Kopi terbaca 85000 dengan ok true."
        ),
        pilih(
          "Harga nol yang menipu",
          'harga["Gula"] mengembalikan 0 padahal Gula tidak ada di map. Cara membedakannya dari harga nol sungguhan?',
          [
            [
              'Pakai bentuk nilai, ok := harga["Gula"] dan periksa ok',
              true,
              "Benar. ok false berarti kunci tidak ada.",
            ],
            [
              "Anggap semua harga nol berarti tidak ada",
              false,
              "Belum tepat. Produk gratis pun berharga nol.",
            ],
            [
              "Cetak map-nya dan tebak",
              false,
              "Belum tepat. Bentuk ok memang disediakan untuk ini.",
            ],
          ],
          [
            "Nilai bawaan map untuk kunci hilang adalah nol.",
            "ok adalah penanda keberadaan kunci.",
          ],
          "Bentuk dua nilai pada map membedakan kunci hilang dari nilai nol.",
          "Program tahu Gula belum terdaftar."
        ),
      ],
      "Map adalah kamus Go: cari lewat kunci, periksa keberadaan dengan ok."
    ),
    beSesi(
      "Struct pengguna dan method",
      "Pengguna punya Nama dan Umur. Method Sapa mengembalikan sapaan Halo diikuti nama.",
      "Kamu bisa membuat struct dan method dengan receiver.",
      [
        isi(
          "Susun struct-nya",
          "Pilih potongan Go untuk struct Pengguna dan method Sapa.",
          [
            {
              label: "Struct",
              terima: ["type Pengguna struct {"],
              opsi: ["type Pengguna struct {", "struct Pengguna {"],
            },
            {
              label: "Field nama dan umur",
              terima: ["Nama string"],
              opsi: ["Nama string", "nama: string"],
            },
            {
              label: "Method Sapa",
              terima: ["func (p Pengguna) Sapa() string {"],
              opsi: [
                "func (p Pengguna) Sapa() string {",
                "func Sapa(p Pengguna) string {",
              ],
            },
          ],
          '{0}\n  {1}\n  Umur int\n}\n{2}\n  return "Halo, " + p.Nama\n}',
          [
            "Struct mengelompokkan field bertipe.",
            "Method punya receiver (p Pengguna) sebelum nama.",
          ],
          "Struct menyimpan data, method memberi perilaku pada data itu.",
          "Pengguna bisa menyapa dengan namanya sendiri."
        ),
        pilih(
          "Field huruf kecil",
          "Field ditulis nama huruf kecil lalu paket lain tidak bisa mengaksesnya. Kenapa?",
          [
            [
              "Huruf besar berarti diekspor antar paket; huruf kecil hanya untuk paket sendiri",
              true,
              "Benar. Kapitalisasi adalah aturan visibilitas Go.",
            ],
            [
              "Go melarang field huruf kecil",
              false,
              "Belum tepat. Boleh, tetapi hanya terlihat di paket yang sama.",
            ],
            [
              "Perlu kata kunci public",
              false,
              "Belum tepat. Go tidak punya public; huruf besar penandanya.",
            ],
          ],
          ["Apa arti huruf pertama besar di Go?", "Diekspor ke paket lain."],
          "Kapitalisasi menentukan visibilitas di Go, bukan kata kunci akses.",
          "Field Nama bisa diakses paket lain."
        ),
      ],
      "Struct dan method adalah cara Go memodelkan data beserta perilakunya."
    ),
  ],
  "go-lanjutan": [
    beSesi(
      "Dompet dan interface penambah",
      "Dompet punya Saldo. Method Tambah harus mengubah saldo sungguhan, dan interface Penambah menjanjikan perilaku Tambah.",
      "Kamu bisa memakai method pointer dan interface kecil.",
      [
        isi(
          "Susun dompetnya",
          "Pilih potongan Go untuk method pointer dan interface.",
          [
            {
              label: "Method mengubah saldo",
              terima: ["func (d *Dompet) Tambah(jumlah int) {"],
              opsi: [
                "func (d *Dompet) Tambah(jumlah int) {",
                "func (d Dompet) Tambah(jumlah int) {",
              ],
            },
            {
              label: "Tambah saldo",
              terima: ["d.Saldo += jumlah"],
              opsi: ["d.Saldo += jumlah", "Saldo = jumlah"],
            },
            {
              label: "Interface",
              terima: ["type Penambah interface {"],
              opsi: ["type Penambah interface {", "interface Penambah {"],
            },
          ],
          "type Dompet struct { Saldo int }\n{0}\n  {1}\n}\n{2}\n  Tambah(jumlah int)\n}",
          [
            "Mengubah receiver butuh pointer *Dompet.",
            "Interface berisi daftar method yang dijanjikan.",
          ],
          "Method pointer mengubah data asli; interface menjanjikan perilaku tanpa peduli tipe konkret.",
          "Saldo dompet benar-benar bertambah setelah Tambah dipanggil."
        ),
        pilih(
          "Method nilai tidak mengubah",
          "Method Tambah dengan receiver nilai tidak mengubah saldo pemanggil. Sebabnya?",
          [
            [
              "Receiver nilai adalah salinan; perubahan hilang setelah method selesai, gunakan pointer",
              true,
              "Benar. Pointer menunjuk data asli.",
            ],
            [
              "Saldo harus global",
              false,
              "Belum tepat. Pointer receiver adalah cara idiomatiknya.",
            ],
            [
              "Method tidak boleh mengubah field",
              false,
              "Belum tepat. Boleh, dengan receiver pointer.",
            ],
          ],
          [
            "Salinan atau aslinya yang diubah?",
            "Receiver nilai menerima salinan struct.",
          ],
          "Receiver pointer dipakai bila method harus mengubah keadaan receiver.",
          "Tambah kini mengubah saldo sungguhan."
        ),
      ],
      "Interface kecil dan method pointer adalah tulang punggung desain Go."
    ),
    beSesi(
      "Error saldo kurang yang bisa dikenali",
      "Function tarik menolak penarikan melebihi saldo. Pemanggil harus bisa mengenali error ini secara programatis dan tahu konteksnya.",
      "Kamu bisa memakai sentinel error dan wrapping dengan %w.",
      [
        isi(
          "Susun error-nya",
          "Pilih potongan Go untuk sentinel dan wrapping.",
          [
            {
              label: "Sentinel error",
              terima: ['var ErrSaldoKurang = errors.New("saldo kurang")'],
              opsi: [
                'var ErrSaldoKurang = errors.New("saldo kurang")',
                'const ErrSaldoKurang = "saldo kurang"',
              ],
            },
            {
              label: "Bungkus dengan konteks",
              terima: [
                'return 0, fmt.Errorf("tarik %d: %w", jumlah, ErrSaldoKurang)',
              ],
              opsi: [
                'return 0, fmt.Errorf("tarik %d: %w", jumlah, ErrSaldoKurang)',
                'return 0, fmt.Errorf("tarik gagal")',
              ],
            },
            {
              label: "Kenali di pemanggil",
              terima: ["errors.Is(err, ErrSaldoKurang)"],
              opsi: [
                "errors.Is(err, ErrSaldoKurang)",
                'err.Error() == "saldo kurang"',
              ],
            },
          ],
          "{0}\nfunc tarik(saldo, jumlah int) (int, error) {\n  if jumlah > saldo {\n    {1}\n  }\n  return saldo - jumlah, nil\n}\n// pemanggil: {2}",
          [
            "Sentinel adalah variabel error yang bisa dibandingkan.",
            "%w membungkus error agar errors.Is tetap mengenalinya.",
          ],
          "Sentinel plus %w memberi konteks tanpa kehilangan identitas error.",
          "Pemanggil menampilkan pesan saldo kurang yang tepat."
        ),
        pilih(
          "Bandingkan teks error",
          'Pemanggil memeriksa err.Error() == "saldo kurang". Kenapa rapuh?',
          [
            [
              "Teks bisa berubah dan wrapping menambah konteks; errors.Is memeriksa identitas error",
              true,
              "Benar. Bandingkan identitas, bukan kalimat.",
            ],
            [
              "Teks error selalu sama selamanya",
              false,
              "Belum tepat. Pesan bisa diubah dan dibungkus konteks.",
            ],
            [
              "Perbandingan string terlalu lambat",
              false,
              "Belum tepat. Masalahnya kerapuhan, bukan kecepatan.",
            ],
          ],
          [
            "Apa yang terjadi bila error dibungkus konteks?",
            "Teks berubah, identitas sentinel tetap.",
          ],
          "errors.Is dan errors.As adalah cara memeriksa error yang tahan wrapping.",
          "Pemeriksaan error tetap benar meski pesan berubah."
        ),
      ],
      "Error idiomatik Go bisa dikenali program dan membawa konteks perjalanan."
    ),
    beSesi(
      "Tiga tugas bersamaan",
      "Program menjalankan tiga tugas cetak secara bersamaan dan harus menunggu semuanya selesai sebelum berakhir.",
      "Kamu bisa memakai goroutine dan WaitGroup.",
      [
        urut(
          "Alur WaitGroup",
          "Urutkan pola menjalankan goroutine dan menunggunya.",
          [
            "var wg sync.WaitGroup",
            "wg.Add(3)",
            'go func() { defer wg.Done(); fmt.Println("tugas 1") }()',
            "wg.Wait()",
          ],
          [
            "Add sebelum goroutine jalan, Wait di akhir.",
            "Done menandai satu tugas selesai.",
          ],
          "WaitGroup menghitung tugas berjalan; Wait menahan main sampai hitungan nol.",
          "Ketiga tugas tercetak sebelum program berakhir."
        ),
        pilih(
          "Program berakhir terlalu cepat",
          "Tanpa WaitGroup, main selesai dan goroutine tidak sempat mencetak. Sebabnya?",
          [
            [
              "Program berakhir saat main selesai, goroutine yang belum jalan ikut mati; tunggu dengan WaitGroup",
              true,
              "Benar. Main tidak menunggu goroutine secara otomatis.",
            ],
            [
              "Goroutine selalu lebih lambat dari main",
              false,
              "Belum tepat. Masalahnya tidak ada yang menunggu.",
            ],
            [
              "fmt.Println tidak bisa di goroutine",
              false,
              "Belum tepat. Mencetak dari goroutine itu wajar.",
            ],
          ],
          [
            "Siapa yang menunggu goroutine?",
            "WaitGroup atau channel yang menahan main.",
          ],
          "Goroutine butuh sinkronisasi agar pekerjaannya tidak terpotong akhir program.",
          "Semua tugas selesai sebelum program berakhir."
        ),
      ],
      "Goroutine murah, tetapi sinkronisasi tetap tanggung jawab programmer."
    ),
    beSesi(
      "Channel hasil hitungan",
      "Goroutine mengirim angka 10, 20, 30 lewat channel berbuffer 3 lalu menutupnya. Main menerima semuanya sampai channel tertutup.",
      "Kamu bisa membuat channel, mengirim, menutup, dan range menerima.",
      [
        isi(
          "Susun channel-nya",
          "Pilih potongan Go untuk channel berbuffer.",
          [
            {
              label: "Buat channel",
              terima: ["ch := make(chan int, 3)"],
              opsi: ["ch := make(chan int, 3)", "ch := chan int"],
            },
            {
              label: "Kirim nilai",
              terima: ["ch <- 10"],
              opsi: ["ch <- 10", "ch = 10"],
            },
            {
              label: "Tutup setelah selesai",
              terima: ["close(ch)"],
              opsi: ["close(ch)", "ch.close()"],
            },
            {
              label: "Terima semua",
              terima: ["for nilai := range ch {"],
              opsi: ["for nilai := range ch {", "for nilai := ch {"],
            },
          ],
          "{0}\ngo func() {\n  {1}\n  ch <- 20\n  ch <- 30\n  {2}\n}()\n{3}\n  fmt.Println(nilai)\n}",
          [
            "make(chan int, 3) membuat channel berbuffer.",
            "Pengirim menutup, penerima range sampai tertutup.",
          ],
          "Channel memindahkan data antar goroutine dengan aman; close menandai selesai.",
          "Main menerima 10, 20, 30 lalu loop berakhir rapi."
        ),
        pilih(
          "Kirim ke channel tertutup",
          "Setelah close(ch), goroutine lain mencoba ch <- 40 dan program panic. Aturannya?",
          [
            [
              "Hanya pengirim yang menutup dan tidak boleh mengirim setelah tutup; atur kepemilikan channel",
              true,
              "Benar. Mengirim ke channel tertutup selalu panic.",
            ],
            [
              "Penerima yang harus menutup",
              false,
              "Belum tepat. Penerima tidak tahu kapan pengiriman selesai.",
            ],
            [
              "Tambah buffer agar tidak panic",
              false,
              "Belum tepat. Buffer tidak mengubah aturan channel tertutup.",
            ],
          ],
          [
            "Siapa pemilik penutupan channel?",
            "Pengirim menutup setelah kiriman terakhir.",
          ],
          "Kepemilikan channel yang jelas mencegah panic kirim setelah tutup.",
          "Channel ditutup sekali oleh pengirimnya."
        ),
      ],
      "Channel adalah pipa aman antar goroutine: kirim, terima, tutup oleh pengirim."
    ),
    beSesi(
      "Select data atau timeout",
      "Program menunggu data dari channel, tetapi tidak boleh menggantung selamanya: bila lewat batas waktu, berhenti dengan pesan timeout.",
      "Kamu bisa memakai select dengan channel data dan time.After.",
      [
        isi(
          "Susun select-nya",
          "Pilih potongan Go untuk menunggu data atau timeout.",
          [
            {
              label: "Mulai select",
              terima: ["select {"],
              opsi: ["select {", "switch ch {"],
            },
            {
              label: "Data datang",
              terima: ["case pesan := <-ch:"],
              opsi: ["case pesan := <-ch:", "case pesan = ch:"],
            },
            {
              label: "Timeout",
              terima: ["case <-time.After(200 * time.Millisecond):"],
              opsi: [
                "case <-time.After(200 * time.Millisecond):",
                "case timeout:",
              ],
            },
          ],
          '{0}\n{1}\n  fmt.Println(pesan)\n{2}\n  fmt.Println("timeout")\n}',
          [
            "Select menunggu banyak channel sekaligus.",
            "time.After memberi channel yang berbunyi setelah durasi.",
          ],
          "Select memilih channel pertama yang siap, termasuk timeout.",
          "Program menerima data atau berhenti dengan timeout, tidak menggantung."
        ),
        pilih(
          "Select tanpa timeout",
          "Select hanya menunggu channel data yang ternyata tidak pernah dikirimi. Akibatnya?",
          [
            [
              "Program menggantung selamanya; tambahkan kasus timeout atau context",
              true,
              "Benar. Menunggu tanpa batas adalah risiko deadlock.",
            ],
            [
              "Go otomatis berhenti setelah semenit",
              false,
              "Belum tepat. Tidak ada timeout bawaan.",
            ],
            [
              "Channel tertutup sendiri",
              false,
              "Belum tepat. Hanya pengirim yang menutup.",
            ],
          ],
          [
            "Apa yang membangunkan select itu?",
            "Tidak ada, kecuali channel lain seperti timeout.",
          ],
          "Setiap penantian butuh jalan keluar: timeout atau pembatalan.",
          "Select punya batas waktu yang jelas."
        ),
      ],
      "Select mengoordinasikan banyak channel, termasuk batas waktu."
    ),
    beSesi(
      "Context membatalkan pekerjaan",
      "Pekerjaan latar harus berhenti saat pemanggil membatalkan lewat context, dan mengembalikan error context-nya.",
      "Kamu bisa memakai select pada ctx.Done dan ctx.Err.",
      [
        isi(
          "Susun function tunggu",
          "Pilih potongan Go yang menghormati pembatalan context.",
          [
            {
              label: "Tanda tangan",
              terima: ["func tunggu(ctx context.Context) error {"],
              opsi: [
                "func tunggu(ctx context.Context) error {",
                "func tunggu() error {",
              ],
            },
            {
              label: "Tunggu pembatalan",
              terima: ["case <-ctx.Done():"],
              opsi: ["case <-ctx.Done():", "case ctx.Selesai:"],
            },
            {
              label: "Kembalikan error context",
              terima: ["return ctx.Err()"],
              opsi: ["return ctx.Err()", "return nil"],
            },
          ],
          "{0}\n  select {\n  {1}\n    {2}\n  }\n}",
          [
            "ctx.Done tertutup saat dibatalkan.",
            "ctx.Err menjelaskan sebab pembatalan.",
          ],
          "Context membawa sinyal batal dan batas waktu ke seluruh rantai panggilan.",
          "Pekerjaan berhenti segera saat context dibatalkan."
        ),
        pilih(
          "Context disimpan di struct",
          "Ada usul menyimpan context di struct agar tidak perlu parameter. Praktik Go yang benar?",
          [
            [
              "Context diteruskan sebagai parameter pertama tiap function, bukan disimpan di struct",
              true,
              "Benar. Setiap panggilan punya masa hidup context sendiri.",
            ],
            [
              "Simpan saja, lebih praktis",
              false,
              "Belum tepat. Context basi bisa membatalkan pekerjaan baru.",
            ],
            [
              "Context tidak perlu diteruskan sama sekali",
              false,
              "Belum tepat. Tanpa context tidak ada pembatalan terkoordinasi.",
            ],
          ],
          [
            "Masa hidup context milik siapa?",
            "Milik satu operasi, diteruskan lewat parameter.",
          ],
          "Context mengalir sebagai parameter pertama, tidak disimpan jangka panjang.",
          "Pembatalan bekerja per request dengan benar."
        ),
      ],
      "Context adalah sinyal berhenti bersama untuk pekerjaan yang berantai."
    ),
    beSesi(
      "Mutex menjaga penghitung",
      "Banyak goroutine menaikkan penghitung yang sama. Tanpa perlindungan, hasil akhir lebih kecil dari seharusnya karena race condition.",
      "Kamu bisa memakai sync.Mutex dengan Lock dan Unlock.",
      [
        isi(
          "Susun penghitung aman",
          "Pilih potongan Go untuk penghitung bermutex.",
          [
            {
              label: "Struct dengan mutex",
              terima: ["mu sync.Mutex"],
              opsi: ["mu sync.Mutex", "mu int"],
            },
            {
              label: "Kunci sebelum ubah",
              terima: ["p.mu.Lock()"],
              opsi: ["p.mu.Lock()", "p.mu.Open()"],
            },
            {
              label: "Lepas kunci",
              terima: ["defer p.mu.Unlock()"],
              opsi: ["defer p.mu.Unlock()", "p.mu.Unlock() di awal"],
            },
          ],
          "type Penghitung struct {\n  {0}\n  nilai int\n}\nfunc (p *Penghitung) Naik() {\n  {1}\n  {2}\n  p.nilai++\n}",
          [
            "Mutex menjaga bagian kritis satu goroutine sekali jalan.",
            "defer Unlock memastikan kunci lepas di semua jalan keluar.",
          ],
          "Mutex membuat perubahan data bersama aman dari race condition.",
          "Hasil penghitung tepat meski dinaikkan bersamaan."
        ),
        term(
          "Deteksi race",
          "Jalankan program main.go dengan detektor race condition bawaan Go.",
          "$ go run main.go\n(hasil penghitung kadang kurang)",
          ["^go\\s+run\\s+-race\\s+main\\.go$"],
          [
            "Opsi -race pada go run.",
            "go run -race main.go melaporkan akses bersama yang tidak aman.",
          ],
          "Detektor race menemukan akses data bersama tanpa sinkronisasi saat runtime.",
          "Laporan race menunjuk baris penghitung yang bermasalah."
        ),
      ],
      "Data bersama yang diubah goroutine wajib dijaga mutex atau channel."
    ),
    beSesi(
      "Worker pool tiga pekerja",
      "Seratus pekerjaan diproses tiga worker bersamaan. Pekerjaan masuk lewat channel jobs, hasil keluar lewat channel results.",
      "Kamu bisa menyusun worker pool dengan channel dan WaitGroup.",
      [
        urut(
          "Alur worker pool",
          "Urutkan susunan worker pool dari channel sampai pengumpulan hasil.",
          [
            "Buat channel jobs dan results",
            "Jalankan 3 worker yang membaca jobs dan menulis results",
            "Kirim semua pekerjaan ke jobs lalu tutup jobs",
            "Tunggu worker selesai lalu tutup results",
            "Baca semua hasil dari results",
          ],
          [
            "Worker jalan sebelum pekerjaan dikirim.",
            "jobs ditutup setelah kiriman terakhir, results setelah worker selesai.",
          ],
          "Worker pool membatasi paralelisme: sedikit worker, banyak pekerjaan lewat channel.",
          "Semua pekerjaan terproses oleh tiga worker dan hasil terkumpul."
        ),
        pilih(
          "Goroutine tanpa batas",
          "Untuk 100 ribu pekerjaan, program membuat 100 ribu goroutine yang semuanya memanggil database. Risikonya?",
          [
            [
              "Database kewalahan oleh koneksi bersamaan; worker pool membatasi jumlah yang jalan sekaligus",
              true,
              "Benar. Paralelisme perlu dibatasi sesuai kapasitas hilir.",
            ],
            [
              "Tidak ada risiko, goroutine murah",
              false,
              "Belum tepat. Goroutine murah, koneksi database tidak.",
            ],
            [
              "Program pasti lebih cepat tanpa batas",
              false,
              "Belum tepat. Kemacetan hilir membuat semuanya lambat.",
            ],
          ],
          [
            "Sumber daya apa yang terbatas di hilir?",
            "Koneksi dan kapasitas database.",
          ],
          "Worker pool adalah pengatur lalu lintas untuk pekerjaan bersamaan.",
          "Beban database terjaga pada tiga pekerja sekaligus."
        ),
      ],
      "Worker pool menggabungkan goroutine, channel, dan WaitGroup menjadi pola produksi."
    ),
  ],
}
