import type { CaseStudy } from "./cases"

/* Studi kasus jalur Backend Developer: satu per course, 26 course.
   Semua organisasi dan angka di sini fiktif realistis konteks
   Indonesia, bukan klaim perusahaan nyata. Referensi resmi memakai
   refs course masing-masing. */

export const BE_CASES: Record<string, CaseStudy> = {
  "web-http": {
    judul: "Pesanan kasir tercatat dua kali",
    org: "Warung kopi fiktif di Bandung, aplikasi kasir web buatan freelancer",
    latar: [
      "Sebuah warung kopi memakai aplikasi kasir web sederhana. Kasir menekan tombol Simpan, lalu aplikasi mengirim request ke server dan menampilkan struk. Sejak pekan lalu, sekitar 1 dari 20 pesanan tercatat dua kali di laporan harian, sehingga stok dan omzet terlihat lebih besar dari kenyataan.",
      "Pengembang memeriksa log server dan menemukan pola yang sama setiap kejadian: dua request POST identik masuk berurutan dalam selang kurang dari satu detik. Selain itu ada temuan lain: tombol Hapus di halaman admin ternyata memakai tautan GET, dan respons sukses pembuatan pesanan memakai status 200.",
    ],
    masalah:
      "Pesanan ganda membuat laporan tidak bisa dipercaya. Kamu harus menentukan penyebab paling mungkin dan perbaikan HTTP yang benar, bukan sekadar menyalahkan kasir yang menekan tombol dua kali.",
    bukti: [
      {
        judul: "Log request di server (09.14 WIB)",
        isi: `POST /api/pesanan  200  182ms  meja=7 total=45000
POST /api/pesanan  200  176ms  meja=7 total=45000
GET  /api/pesanan/hapus?id=118  200  41ms
POST /api/pesanan  500  12ms   body kosong (Content-Type: text/plain)`,
      },
      {
        judul: "Perilaku tombol Simpan di frontend",
        isi: `tombol.addEventListener("click", async () => {
  await fetch("/api/pesanan", { method: "POST", body: JSON.stringify(data) })
  tampilkanStruk()
})
// tombol tidak pernah dinonaktifkan selama request berjalan`,
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Diagnosis penyebab pesanan ganda",
        soal: "Dari bukti di atas, apa penyebab paling mungkin pesanan tercatat dua kali?",
        opsi: [
          {
            teks: "POST memang tidak aman diulang, dan tombol yang tetap aktif memungkinkan klik kedua mengirim request yang sama persis.",
            benar: true,
            bahas: "POST bukan method idempotent: mengirimnya dua kali membuat dua resource. Selama request pertama berjalan, tombol masih bisa diklik, jadi klik kedua benar-benar terkirim. Perbaikannya di dua sisi: nonaktifkan tombol saat proses, dan server menolak duplikat dengan idempotency key.",
          },
          {
            teks: "Server terlalu lambat, jadi browser otomatis mengirim ulang request POST yang belum dijawab.",
            bahas: "Browser tidak mengulang POST secara otomatis seperti itu. Log menunjukkan dua request terpisah yang sama-sama dijawab 200, pola khas klik ganda, bukan retry browser.",
          },
          {
            teks: "Status 200 pada respons pembuatan pesanan membuat client menganggapnya gagal lalu mencoba lagi.",
            bahas: "200 berarti sukses dan client menerimanya. Status yang lebih tepat untuk resource baru memang 201 Created, tetapi itu soal ketepatan semantik, bukan penyebab duplikat.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Temuan GET untuk menghapus data",
        soal: "Tautan GET /api/pesanan/hapus?id=118 bekerja. Kenapa ini harus diubah juga?",
        opsi: [
          {
            teks: "GET harus aman (safe): crawler, prefetch browser, atau sekadar membuka tautan bisa menghapus data tanpa niat pengguna.",
            benar: true,
            bahas: "Method GET bersifat safe dan idempotent, artinya hanya membaca. Menghapus lewat GET melanggar kontrak HTTP dan berbahaya: pratinjau tautan atau bot bisa memicunya. Gunakan DELETE /api/pesanan/118.",
          },
          {
            teks: "GET lebih lambat daripada DELETE untuk operasi hapus.",
            bahas: "Kecepatan bukan alasannya. Masalahnya adalah semantik: GET tidak boleh mengubah state server.",
          },
          {
            teks: "GET tidak bisa membawa parameter id, jadi datanya pasti salah hapus.",
            bahas: "GET bisa membawa query string seperti ?id=118. Yang salah bukan parameternya, melainkan memakai method baca untuk aksi yang mengubah data.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Tulis request yang benar",
        soal: "Tulis request HTTP mentah untuk membuat pesanan baru yang benar: method dan path yang tepat, header Content-Type JSON, header Idempotency-Key agar klik ganda tidak membuat pesanan kedua, dan body JSON berisi meja dan total.",
        lang: "HTTP",
        starter: `POST /api/pesanan/hapus HTTP/1.1
Host: kasir.contoh.id

meja=7&total=45000`,
        checks: [
          { label: "Method POST ke /api/pesanan", pattern: "^POST\\s+/api/pesanan\\s+HTTP", flags: "m" },
          { label: "Header Content-Type: application/json", pattern: "Content-Type:\\s*application/json", flags: "i" },
          { label: "Header Idempotency-Key terisi", pattern: "Idempotency-Key:\\s*\\S+", flags: "i" },
          { label: "Body JSON berisi meja dan total", pattern: "\\{[\\s\\S]*\"meja\"\\s*:\\s*7[\\s\\S]*\"total\"\\s*:\\s*45000[\\s\\S]*\\}" },
        ],
        hint: "Baris pertama: POST /api/pesanan HTTP/1.1. Lalu header Content-Type dan Idempotency-Key, baris kosong, baru body JSON.",
        solusi: `POST /api/pesanan HTTP/1.1
Host: kasir.contoh.id
Content-Type: application/json
Idempotency-Key: 7f3a9c1e-meja7-0914

{ "meja": 7, "total": 45000 }`,
        bahas: "Server menyimpan Idempotency-Key yang sudah diproses. Klik kedua dengan key yang sama dijawab respons pesanan pertama, bukan membuat pesanan baru. Ditambah tombol dinonaktifkan selama request, duplikat berhenti dari dua sisi.",
      },
    ],
    pembahasan: {
      akar: "POST yang tidak idempotent bisa terkirim dua kali karena tombol tetap aktif, dan server tidak punya cara mengenali duplikat. Di saat yang sama, aksi hapus memakai GET yang seharusnya hanya membaca, dan body tanpa Content-Type JSON membuat sebagian request gagal diparsing (500).",
      langkah: [
        "Frontend menonaktifkan tombol Simpan selama request berjalan dan menampilkan indikator proses.",
        "Client mengirim Idempotency-Key unik per percobaan simpan; server menyimpan key beserta responsnya dan menolak pembuatan kedua dengan key sama.",
        "Pembuatan pesanan dijawab 201 Created beserta data pesanan; body wajib application/json dan divalidasi, body rusak dijawab 400 bukan 500.",
        "Hapus pesanan diubah menjadi DELETE /api/pesanan/:id dengan otorisasi admin.",
      ],
      hasil:
        "Dalam dua pekan pemantauan fiktif berikutnya, pesanan ganda turun dari sekitar 5% menjadi 0, dan tidak ada lagi request hapus dari crawler atau pratinjau tautan.",
      pelajaran: [
        "Method HTTP punya kontrak: GET aman dan idempotent, POST tidak. Pelanggaran kontrak berubah jadi bug nyata.",
        "Klik ganda adalah kejadian normal, bukan kesalahan pengguna. Desain API harus tahan terhadapnya.",
        "Status code dan Content-Type yang tepat membuat client dan log jauh lebih mudah didiagnosis.",
      ],
    },
  },

  "git-terminal": {
    judul: "File .env ikut ter-commit ke repo publik",
    org: "Tim tiga orang fiktif di Yogyakarta, aplikasi pemesanan katering",
    latar: [
      "Tim kecil membangun aplikasi katering dan memakai repo GitHub publik untuk portofolio. Suatu sore, anggota baru menjalankan git add . lalu commit dan push. Di antara file yang terkirim ada .env berisi password database dan kunci API pembayaran.",
      "Setengah jam kemudian mereka sadar. File .env sudah ada di riwayat commit publik, dan menghapusnya di commit berikutnya tidak menghapusnya dari riwayat. Di saat yang sama, dua anggota mengubah file yang sama dan merge mereka konflik.",
    ],
    masalah:
      "Kredensial sudah bocor ke publik dan harus dianggap hangus, sementara pekerjaan tim tidak boleh berhenti. Kamu harus mengurutkan respons yang benar.",
    bukti: [
      {
        judul: "Isi commit terakhir",
        isi: `$ git show --stat HEAD
commit 9f31ac2  "update fitur pesanan"
 .env                 | 6 ++++++
 src/pesanan.js       | 42 ++++++++++++++

$ cat .env
DATABASE_URL=postgres://katering:rahasia123@db.contoh.id:5432/katering
KUNCI_PEMBAYARAN=sk-live-contoh-9f31`,
      },
      {
        judul: "Kondisi repo",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Visibilitas repo", "Publik, sudah terindeks mesin pencari kode"],
            [".gitignore", "Belum ada"],
            ["Kredensial di .env", "Masih aktif dipakai produksi"],
            ["Branch fitur", "Dua branch mengubah src/pesanan.js baris yang sama"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Urutan respons kebocoran kredensial",
        soal: "Urutkan langkah penanganan kebocoran .env ini dari yang paling dulu dilakukan.",
        langkah: [
          "Rotasi (ganti) password database dan kunci API yang bocor, anggap yang lama hangus",
          "Hapus .env dari pelacakan Git dan tambahkan ke .gitignore",
          "Bersihkan .env dari riwayat commit (misalnya git filter-repo) lalu force-push dengan koordinasi tim",
          "Tambahkan secret scanning di CI dan file .env.example tanpa nilai asli",
        ],
        bahas: "Rotasi selalu pertama: selama kredensial lama masih aktif, siapa pun yang sudah menyalinnya bisa masuk, dan membersihkan riwayat tidak menarik salinan yang sudah beredar. Pencegahan otomatis dipasang terakhir agar kejadian tidak terulang.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Kenapa commit hapus saja tidak cukup",
        soal: "Seorang anggota mengusulkan cukup commit penghapusan .env. Kenapa usulan itu berbahaya?",
        opsi: [
          {
            teks: "File tetap ada di commit sebelumnya dan bisa dibuka siapa pun dari riwayat, jadi kredensial tetap bocor.",
            benar: true,
            bahas: "Git menyimpan seluruh riwayat. Commit hapus hanya menyembunyikan file dari versi terbaru; commit lama tetap bisa di-checkout dan dibaca publik.",
          },
          {
            teks: "Menghapus file dari repo akan menghapus file yang sama di server produksi.",
            bahas: "Tidak. Menghapus dari Git tidak menyentuh file di server, apalagi bila .env produksi dibuat terpisah.",
          },
          {
            teks: "GitHub melarang commit yang menghapus file konfigurasi.",
            bahas: "Tidak ada larangan seperti itu. Masalahnya murni riwayat yang tetap menyimpan isi file.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Perintah membersihkan pelacakan .env",
        soal: "Tulis perintah terminal untuk: berhenti melacak .env tanpa menghapus file lokalnya, menambahkan .env ke .gitignore, lalu melihat status repo. Satu perintah per baris.",
        lang: "Bash",
        starter: `# tulis tiga perintah di sini
git add .
`,
        checks: [
          { label: "git rm --cached .env (berhenti melacak, file lokal tetap ada)", pattern: "git\\s+rm\\s+--cached\\s+\\.env" },
          { label: ".env ditambahkan ke .gitignore", pattern: "\\.env[\"']?\\s*>>\\s*\\.gitignore|echo\\s+[\"']?\\.env" },
          { label: "git status untuk memeriksa hasil", pattern: "git\\s+status" },
        ],
        hint: "git rm --cached melepas file dari indeks tanpa menghapusnya dari disk. Lalu echo .env >> .gitignore.",
        solusi: `git rm --cached .env
echo ".env" >> .gitignore
git status`,
        bahas: "Setelah ini .env tidak lagi dilacak dan tidak akan ikut git add berikutnya. Ingat: langkah ini tidak membersihkan riwayat lama dan tidak menggantikan rotasi kredensial.",
      },
    ],
    pembahasan: {
      akar: "Repo belum punya .gitignore dan kebiasaan git add . tanpa memeriksa git status membuat file rahasia ikut terkirim. Karena repo publik, kredensial di dalamnya harus dianggap sudah disalin pihak lain.",
      langkah: [
        "Rotasi password database dan kunci pembayaran pada jam yang sama, lalu perbarui .env di server dengan nilai baru.",
        "git rm --cached .env, tambahkan .env ke .gitignore, commit perubahannya.",
        "Bersihkan riwayat dengan git filter-repo, force-push terkoordinasi, dan semua anggota clone ulang.",
        "Selesaikan konflik merge di src/pesanan.js dengan membaca kedua versi, bukan memilih membabi buta.",
        "Pasang secret scanning (misalnya gitleaks) di CI dan sediakan .env.example berisi nama variabel tanpa nilai.",
      ],
      hasil:
        "Kredensial lama tidak bisa dipakai lagi dalam waktu kurang dari satu jam, repo bersih dari .env di seluruh riwayat, dan CI menolak commit berikutnya yang mengandung pola kunci API.",
      pelajaran: [
        "Kredensial yang pernah publik dianggap hangus; rotasi mendahului pembersihan riwayat.",
        ".gitignore dan git status sebelum add adalah kebiasaan murah yang mencegah insiden mahal.",
        "Force-push pembersihan riwayat harus terkoordinasi, karena mengubah hash commit semua orang.",
      ],
    },
  },

  "database-sql": {
    judul: "Laporan penjualan dua kali lipat dari kenyataan",
    org: "Distributor sembako fiktif di Semarang, PostgreSQL",
    latar: [
      "Distributor sembako membuat laporan penjualan bulanan dari tabel pesanan dan detail_pesanan. Bulan ini laporan menunjukkan omzet hampir dua kali lipat dari catatan kas. Tim awalnya mengira ada pesanan fiktif, tetapi jumlah baris pesanan ternyata wajar.",
      "Query laporan menggabungkan pesanan, detail_pesanan, dan pembayaran dalam satu JOIN besar, lalu menjumlahkan total pesanan. Setiap pesanan rata-rata punya 3 baris detail dan kadang 2 pembayaran (DP dan pelunasan).",
    ],
    masalah:
      "Angka laporan membengkak karena cara JOIN dan agregasi, bukan karena data rusak. Kamu harus membuktikan penyebabnya dari bukti dan menulis query yang benar.",
    bukti: [
      {
        judul: "Query laporan saat ini",
        isi: `SELECT p.id, SUM(p.total) AS omzet
FROM pesanan p
JOIN detail_pesanan d ON d.pesanan_id = p.id
JOIN pembayaran b     ON b.pesanan_id = p.id
WHERE p.tanggal >= '2026-11-01'
GROUP BY p.id;`,
      },
      {
        judul: "Contoh satu pesanan",
        tabel: {
          kolom: ["pesanan", "total", "baris detail", "pembayaran", "SUM(total) di laporan"],
          baris: [
            ["#101", "Rp300.000", "3", "2 (DP + pelunasan)", "Rp1.800.000"],
            ["#102", "Rp150.000", "1", "1", "Rp150.000"],
            ["#103", "Rp500.000", "4", "1", "Rp2.000.000"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Kenapa total membengkak",
        soal: "Pesanan #101 totalnya Rp300.000 tetapi laporan menghitung Rp1.800.000. Kenapa?",
        opsi: [
          {
            teks: "JOIN ke detail dan pembayaran menggandakan baris pesanan menjadi 3 x 2 = 6 baris, dan SUM menjumlahkan total yang sama enam kali.",
            benar: true,
            bahas: "Ini fan-out JOIN klasik. Satu baris pesanan berpasangan dengan setiap kombinasi detail dan pembayaran, sehingga kolom dari tabel induk terduplikasi sebelum diagregasi.",
          },
          {
            teks: "SUM di PostgreSQL membulatkan ke atas untuk kolom uang.",
            bahas: "Tidak. SUM menjumlahkan persis nilai yang diterimanya; masalahnya nilai yang sama masuk berkali-kali.",
          },
          {
            teks: "WHERE tanggal membuat pesanan bulan sebelumnya ikut terhitung.",
            bahas: "Filter tanggal tidak menggandakan baris. Penggandaan datang dari JOIN satu-ke-banyak yang bertumpuk.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Strategi perbaikan",
        soal: "Perbaikan mana yang paling aman untuk laporan omzet per pesanan?",
        opsi: [
          {
            teks: "Agregasi tiap tabel anak secara terpisah (subquery/CTE) sebelum JOIN, atau hitung omzet langsung dari pesanan tanpa JOIN anak yang tidak dibutuhkan.",
            benar: true,
            bahas: "Omzet cukup dari tabel pesanan. Bila butuh ringkasan detail dan pembayaran, agregasikan dulu per pesanan_id di subquery sehingga hasilnya satu baris per pesanan, baru digabung.",
          },
          {
            teks: "Tambahkan DISTINCT pada SUM, menjadi SUM(DISTINCT p.total).",
            bahas: "Berbahaya: dua pesanan berbeda dengan total sama akan dihitung sekali. DISTINCT menutupi gejala dan merusak kasus lain.",
          },
          {
            teks: "Hapus GROUP BY agar PostgreSQL menghitung sendiri.",
            bahas: "Tanpa GROUP BY, query agregat dengan kolom p.id justru error. Dan fan-out tetap ada.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Tulis query laporan yang benar",
        soal: "Tulis query omzet November 2026 per hari dari tabel pesanan saja: kolom hari (tanggal), jumlah pesanan, dan total omzet. Urutkan per hari naik.",
        lang: "SQL",
        starter: `SELECT p.id, SUM(p.total) AS omzet
FROM pesanan p
JOIN detail_pesanan d ON d.pesanan_id = p.id
GROUP BY p.id;`,
        checks: [
          { label: "Memilih tanggal sebagai hari", pattern: "SELECT[\\s\\S]*tanggal", flags: "i" },
          { label: "COUNT untuk jumlah pesanan", pattern: "COUNT\\s*\\(", flags: "i" },
          { label: "SUM(total) untuk omzet", pattern: "SUM\\s*\\(\\s*(p\\.)?total\\s*\\)", flags: "i" },
          { label: "Filter November 2026", pattern: "2026-11-01", flags: "i" },
          { label: "GROUP BY tanggal dan ORDER BY", pattern: "GROUP\\s+BY[\\s\\S]*ORDER\\s+BY", flags: "i" },
          { label: "Tanpa JOIN ke detail_pesanan", pattern: "^(?![\\s\\S]*detail_pesanan)[\\s\\S]*$", flags: "i" },
        ],
        hint: "Omzet ada di tabel pesanan. SELECT tanggal, COUNT(*), SUM(total) ... WHERE tanggal >= '2026-11-01' AND tanggal < '2026-12-01' GROUP BY tanggal ORDER BY tanggal.",
        solusi: `SELECT tanggal AS hari,
       COUNT(*) AS jumlah_pesanan,
       SUM(total) AS omzet
FROM pesanan
WHERE tanggal >= '2026-11-01'
  AND tanggal < '2026-12-01'
GROUP BY tanggal
ORDER BY tanggal;`,
        bahas: "Tanpa JOIN ke tabel anak, setiap pesanan terhitung tepat sekali. Rentang tanggal setengah terbuka (>= awal, < awal bulan berikutnya) aman untuk kolom timestamp juga.",
      },
    ],
    pembahasan: {
      akar: "Fan-out JOIN: menggabungkan dua relasi satu-ke-banyak dalam satu query menggandakan baris induk, lalu SUM atas kolom induk ikut membengkak. Data aslinya tidak rusak sama sekali.",
      langkah: [
        "Buktikan dengan satu pesanan contoh: hitung baris hasil JOIN sebelum agregasi.",
        "Hitung omzet langsung dari tabel pesanan; agregasikan tabel anak di subquery terpisah bila ringkasannya dibutuhkan.",
        "Tambahkan uji regresi laporan dengan data contoh kecil yang hasil benarnya diketahui manual.",
        "Dokumentasikan aturan: jangan SUM kolom induk setelah JOIN satu-ke-banyak.",
      ],
      hasil:
        "Laporan November terkoreksi dari klaim fiktif Rp412 juta menjadi Rp218 juta yang cocok dengan kas, dan uji regresi menangkap pola fan-out yang sama di dua laporan lain.",
      pelajaran: [
        "JOIN menggandakan baris; agregasi harus sadar grain (satu baris mewakili apa).",
        "SUM(DISTINCT ...) bukan perbaikan, itu jebakan berikutnya.",
        "Contoh kecil yang bisa dihitung manual adalah alat diagnosis tercepat untuk query laporan.",
      ],
    },
  },

  "desain-rest-api": {
    judul: "Aplikasi mobile rusak setiap API berubah",
    org: "Startup logistik fiktif di Jakarta, API dipakai aplikasi Android dan mitra",
    latar: [
      "API pengiriman dipakai aplikasi Android yang dirilis sebulan sekali dan dua mitra eksternal. Setiap backend mengubah bentuk response, aplikasi versi lama langsung error di tangan pengguna. Error dari API juga tidak konsisten: kadang teks polos, kadang HTML, kadang JSON dengan nama field berbeda.",
      "Endpoint daftar kiriman mengembalikan seluruh data sekaligus; untuk mitra besar itu 40.000 baris dan 18 MB per request. Tidak ada versioning, jadi semua perubahan terasa seperti perjudian.",
    ],
    masalah:
      "Kontrak API tidak stabil dan tidak terdokumentasi. Kamu harus memilih desain yang membuat perubahan aman: versioning, format error seragam, dan pagination.",
    bukti: [
      {
        judul: "Tiga bentuk error untuk masalah yang sama",
        isi: `GET /kiriman/999        -> 404  "tidak ada"
POST /kiriman (body rusak) -> 500  <html>Internal Server Error</html>
POST /kiriman (token habis) -> 200  { "gagal": true, "pesan": "token" }`,
      },
      {
        judul: "Endpoint daftar kiriman",
        tabel: {
          kolom: ["Endpoint", "Baris dikembalikan", "Ukuran", "Waktu"],
          baris: [
            ["GET /kiriman", "40.213", "18 MB", "6,4 detik"],
            ["GET /kiriman?status=terkirim", "31.908", "14 MB", "5,1 detik"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Error token habis dijawab 200",
        soal: "Kenapa menjawab token kedaluwarsa dengan 200 dan { gagal: true } itu masalah serius?",
        opsi: [
          {
            teks: "Client, monitoring, dan cache menganggapnya sukses; aplikasi tidak bisa membedakan sukses dan gagal dari status code, dan alert tidak pernah bunyi.",
            benar: true,
            bahas: "Status code adalah kontrak pertama HTTP. Kegagalan auth harus 401, validasi 422/400, tidak ditemukan 404. Menyembunyikan error di body 200 merusak retry, monitoring, dan logika client.",
          },
          {
            teks: "Body JSON tidak boleh berisi boolean true.",
            bahas: "Boolean di JSON sah-sah saja. Masalahnya status code yang berbohong.",
          },
          {
            teks: "200 hanya boleh dipakai untuk GET, bukan POST.",
            bahas: "200 boleh untuk banyak method. Yang salah adalah memakai 200 untuk kegagalan.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Urutan menstabilkan kontrak API",
        soal: "Urutkan langkah menstabilkan API tanpa memutus client lama.",
        langkah: [
          "Bekukan kontrak saat ini sebagai /v1 dan dokumentasikan bentuk response serta errornya",
          "Seragamkan format error (kode, pesan, detail) dan status code yang jujur di /v1 secara aditif",
          "Tambahkan pagination dengan parameter page/limit dan meta total, default yang aman",
          "Rilis perubahan yang memutus kontrak hanya di /v2, beri masa transisi dan pantau pemakaian /v1",
        ],
        bahas: "Prinsipnya: perubahan aditif (menambah field, menambah parameter opsional) aman di versi yang sama; perubahan yang memutus kontrak menunggu versi baru. Tanpa membekukan kontrak dulu, tidak ada yang bisa dijanjikan ke client.",
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Desain response daftar yang benar",
        soal: "Tulis contoh response JSON untuk GET /v1/kiriman?page=2&limit=2 berisi dua kiriman, lengkap dengan meta pagination (page, limit, total).",
        lang: "JSON",
        starter: `[
  { "id": 101, "status": "terkirim" },
  { "id": 102, "status": "dalam perjalanan" }
]`,
        checks: [
          { label: "Ada field data berisi array", pattern: "\"data\"\\s*:\\s*\\[" },
          { label: "Ada meta pagination", pattern: "\"meta\"\\s*:\\s*\\{" },
          { label: "Meta berisi page 2 dan limit 2", pattern: "\"page\"\\s*:\\s*2[\\s\\S]*\"limit\"\\s*:\\s*2|\"limit\"\\s*:\\s*2[\\s\\S]*\"page\"\\s*:\\s*2" },
          { label: "Meta berisi total", pattern: "\"total\"\\s*:\\s*\\d+" },
        ],
        hint: "Bungkus array dalam objek: { data: [...], meta: { page, limit, total } }.",
        solusi: `{
  "data": [
    { "id": 101, "status": "terkirim" },
    { "id": 102, "status": "dalam perjalanan" }
  ],
  "meta": { "page": 2, "limit": 2, "total": 40213 }
}`,
        bahas: "Envelope data + meta memberi ruang menambah informasi pagination tanpa mengubah bentuk array, dan client tahu total halaman tanpa mengunduh semuanya.",
      },
    ],
    pembahasan: {
      akar: "API tumbuh tanpa kontrak: tidak ada versioning, format error bebas, status code tidak jujur, dan daftar tanpa pagination. Setiap perubahan backend menjadi risiko rilis untuk client yang tidak bisa diperbarui serentak.",
      langkah: [
        "Bekukan kontrak /v1, tulis dokumentasi dan contoh response/error yang menjadi acuan bersama.",
        "Seragamkan error menjadi { error: { code, message, details } } dengan status code yang benar (400, 401, 403, 404, 422, 500).",
        "Pagination page/limit dengan batas maksimum dan meta total di semua endpoint daftar.",
        "Perubahan memutus kontrak masuk /v2; pantau trafik /v1 dan umumkan jadwal penghentian jauh-jauh hari.",
        "Tambahkan contract test di CI agar bentuk response tidak berubah diam-diam.",
      ],
      hasil:
        "Payload daftar kiriman turun dari 18 MB menjadi di bawah 50 KB per halaman, aplikasi Android lama tetap jalan selama masa transisi, dan error auth terlihat di monitoring sebagai lonjakan 401 yang bisa dialertkan.",
      pelajaran: [
        "API adalah produk dengan pelanggan; kontraknya harus eksplisit dan berversi.",
        "Status code yang jujur adalah fondasi monitoring dan perilaku client yang benar.",
        "Pagination bukan optimasi belakangan, melainkan bagian desain endpoint daftar sejak awal.",
      ],
    },
  },

  "go-dari-nol": {
    judul: "Total ongkir selalu kurang dari seharusnya",
    org: "Jasa kirim lokal fiktif di Solo, program Go untuk hitung ongkir",
    latar: [
      "Program Go kecil menghitung ongkir dari daftar paket: tarif per kilogram dikali berat, dibulatkan ke atas per paket. Hasilnya selalu sedikit lebih kecil dari hitungan manual, dan selisihnya membesar pada kiriman banyak paket.",
      "Kode memakai pembagian integer untuk menghitung kilogram terbulatkan, dan map untuk mengelompokkan paket per kota tujuan. Urutan kota pada laporan juga berubah-ubah setiap program dijalankan.",
    ],
    masalah:
      "Dua gejala, dua penyebab khas Go pemula: pembagian integer yang memotong pecahan, dan iterasi map yang urutannya memang acak. Kamu harus memperbaikinya dengan benar.",
    bukti: [
      {
        judul: "Kode hitung ongkir saat ini",
        isi: `func kgTerbulatkan(gram int) int {
    return gram / 1000 // 1500 gram -> 1 kg, seharusnya 2
}

func totalOngkir(paket []Paket, tarifPerKg int) int {
    total := 0
    for _, p := range paket {
        total += kgTerbulatkan(p.Gram) * tarifPerKg
    }
    return total
}`,
      },
      {
        judul: "Perbandingan hasil",
        tabel: {
          kolom: ["Paket", "Berat", "Seharusnya", "Program"],
          baris: [
            ["A", "1.500 g", "2 kg", "1 kg"],
            ["B", "2.100 g", "3 kg", "2 kg"],
            ["C", "900 g", "1 kg", "0 kg (gratis!)"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Diagnosis pembagian integer",
        soal: "Kenapa paket 900 gram terhitung 0 kg dan 1.500 gram hanya 1 kg?",
        opsi: [
          {
            teks: "Pembagian int/int di Go memotong bagian pecahan (truncation), jadi 900/1000 = 0 dan 1500/1000 = 1. Pembulatan ke atas perlu rumus (gram + 999) / 1000.",
            benar: true,
            bahas: "Go tidak membulatkan hasil bagi integer; pecahannya dibuang. Rumus ceiling untuk bilangan positif: (a + b - 1) / b. Di sini (gram + 999) / 1000.",
          },
          {
            teks: "Variabel gram bertipe int terlalu kecil untuk menampung berat.",
            bahas: "Int Go 64-bit di platform umum, jauh lebih besar dari kebutuhan gram. Masalahnya semantik pembagian, bukan kapasitas.",
          },
          {
            teks: "Go membulatkan ke bilangan genap terdekat seperti float.",
            bahas: "Itu perilaku pembulatan float tertentu, bukan pembagian integer. Di sini pecahan murni dipotong.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Urutan kota berubah-ubah",
        soal: "Laporan per kota dari map urutannya berbeda tiap run. Apa penjelasan dan perbaikannya?",
        opsi: [
          {
            teks: "Iterasi map di Go memang sengaja diacak urutannya; kumpulkan kunci ke slice lalu sort sebelum mencetak.",
            benar: true,
            bahas: "Spesifikasi Go tidak menjamin urutan iterasi map, dan runtime mengacaknya agar program tidak bergantung padanya. Untuk output deterministik, urutkan kuncinya secara eksplisit.",
          },
          {
            teks: "Map rusak karena diakses dari banyak goroutine.",
            bahas: "Akses map bersamaan tanpa sinkronisasi memang berbahaya, tetapi gejala urutan acak ini terjadi juga di program satu goroutine.",
          },
          {
            teks: "Ganti map dengan struct agar urutannya tetap.",
            bahas: "Struct cocok untuk field tetap, bukan kota yang dinamis. Slice kunci yang diurutkan adalah perbaikan standarnya.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Perbaiki fungsi pembulatan",
        soal: "Perbaiki kgTerbulatkan agar membulatkan ke atas: 900 -> 1, 1000 -> 1, 1500 -> 2. Paket 0 gram tetap 0.",
        lang: "Go",
        starter: `func kgTerbulatkan(gram int) int {
    return gram / 1000
}`,
        checks: [
          { label: "Memakai rumus ceiling (gram + 999) / 1000 atau math.Ceil", pattern: "\\(\\s*gram\\s*\\+\\s*999\\s*\\)\\s*/\\s*1000|math\\.Ceil" },
          { label: "Fungsi tetap bernama kgTerbulatkan menerima int", pattern: "func\\s+kgTerbulatkan\\s*\\(\\s*gram\\s+int\\s*\\)\\s*int" },
        ],
        hint: "Ceiling division untuk bilangan positif: (gram + 999) / 1000. Cek: 900 -> 1899/1000 = 1, 1000 -> 1999/1000 = 1, 1500 -> 2499/1000 = 2, 0 -> 999/1000 = 0.",
        solusi: `func kgTerbulatkan(gram int) int {
    return (gram + 999) / 1000
}`,
        bahas: "Menambah pembagi dikurangi satu sebelum membagi adalah pola ceiling division integer. Paket tepat 1.000 gram tetap 1 kg, dan 0 gram tetap 0.",
      },
    ],
    pembahasan: {
      akar: "Pembagian integer Go memotong pecahan, sehingga berat selalu terbulatkan ke bawah dan paket di bawah 1 kg gratis. Urutan laporan acak karena iterasi map memang tidak dijamin urutannya.",
      langkah: [
        "Ganti pembulatan menjadi ceiling division (gram + 999) / 1000.",
        "Urutkan kunci map kota dengan sort.Strings sebelum mencetak laporan.",
        "Tulis table-driven test untuk batas 0, 900, 1000, 1001, dan 1500 gram.",
        "Tampilkan berat terbulatkan di struk agar kasir bisa memeriksa.",
      ],
      hasil:
        "Selisih ongkir hilang; pada data fiktif sebulan, pendapatan ongkir naik sekitar 7% karena paket ringan tidak lagi gratis, dan laporan per kota stabil antar-run.",
      pelajaran: [
        "Semantik integer division harus disadari setiap kali membagi besaran fisik atau uang.",
        "Urutan map yang acak adalah fitur bahasa; output deterministik adalah tanggung jawab program.",
        "Kasus batas (0, tepat 1000, 1001) adalah test pertama yang wajib ditulis.",
      ],
    },
  },

  "go-lanjutan": {
    judul: "Worker impor produk menggantung semalaman",
    org: "Marketplace UMKM fiktif di Surabaya, worker Go impor katalog",
    latar: [
      "Worker Go mengimpor 50.000 produk dari file CSV pemasok memakai goroutine dan channel. Impor kecil selesai normal, tetapi impor besar menggantung: proses hidup, CPU nyaris nol, dan tidak ada log error. Tim harus me-restart worker manual setiap malam.",
      "Kode mengirim hasil tiap goroutine ke channel tak berbuffer, sementara penerima hasil baru mulai membaca setelah semua goroutine selesai diluncurkan dan WaitGroup ditunggu. Tidak ada context, jadi pembatalan dari operator juga tidak berpengaruh.",
    ],
    masalah:
      "Deadlock klasik channel tak berbuffer plus tidak ada jalur pembatalan. Kamu harus mengenali polanya dari bukti dan memperbaikinya.",
    bukti: [
      {
        judul: "Potongan kode worker",
        isi: `hasil := make(chan Produk) // tak berbuffer
var wg sync.WaitGroup
for _, baris := range barisCSV {
    wg.Add(1)
    go func(b Baris) {
        defer wg.Done()
        hasil <- proses(b) // menunggu penerima
    }(baris)
}
wg.Wait()          // menunggu semua goroutine selesai
close(hasil)
for p := range hasil { simpan(p) }`,
      },
      {
        judul: "Gejala di produksi",
        tabel: {
          kolom: ["Impor", "Baris", "Hasil"],
          baris: [
            ["Pemasok A", "120", "Selesai 2 detik"],
            ["Pemasok B", "50.000", "Menggantung, CPU 0%, tanpa error"],
            ["Restart manual", "-", "Impor ulang dari awal, duplikat sebagian"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Kenapa deadlock",
        soal: "Kenapa susunan kode di atas deadlock pada impor besar?",
        opsi: [
          {
            teks: "Channel tak berbuffer: pengirim menunggu penerima, penerima baru membaca setelah wg.Wait(), sedangkan wg.Wait() menunggu pengirim selesai. Saling menunggu selamanya.",
            benar: true,
            bahas: "Tepat. Goroutine terblokir di hasil <- proses(b) karena belum ada yang membaca; goroutine utama terblokir di wg.Wait(). Tidak ada pihak yang bisa maju. Impor kecil kadang lolos karena penjadwalan, bukan karena benar.",
          },
          {
            teks: "50.000 goroutine melebihi batas Go sehingga sisanya dibuang.",
            bahas: "Go sanggup menjalankan jauh lebih banyak goroutine. Masalahnya pola sinkronisasi, bukan jumlah.",
          },
          {
            teks: "Channel harus ditutup sebelum goroutine diluncurkan.",
            bahas: "Menutup channel sebelum pengiriman justru panic saat mengirim. Channel ditutup setelah semua pengirim selesai, oleh pihak yang tahu kapan selesai.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Pola worker yang benar",
        soal: "Urutkan pola perbaikan worker pool yang benar.",
        langkah: [
          "Buat channel hasil dan luncurkan goroutine penutup yang menunggu WaitGroup lalu close(hasil)",
          "Penerima membaca hasil dengan for range selagi worker berjalan",
          "Batasi jumlah worker (misalnya 8) agar database tidak dibanjiri",
          "Teruskan context ke worker dan berhenti rapi saat dibatalkan, catat progres terakhir",
        ],
        bahas: "Kuncinya memisahkan penunggu: wg.Wait() + close di goroutine sendiri, sementara penerima mengonsumsi hasil bersamaan. Worker pool terbatas dan context membuat proses bisa dibatalkan dan dilanjutkan.",
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Perbaiki pola channel",
        soal: "Tulis ulang potongan ini: channel hasil, goroutine penutup yang menunggu wg lalu menutup channel, dan loop penerima yang menyimpan produk.",
        lang: "Go",
        starter: `hasil := make(chan Produk)
var wg sync.WaitGroup
// luncurkan worker di sini (sudah ada)
wg.Wait()
close(hasil)
for p := range hasil { simpan(p) }`,
        checks: [
          { label: "Goroutine penutup: go func() { wg.Wait(); close(hasil) }()", pattern: "go\\s+func\\s*\\(\\s*\\)\\s*\\{[\\s\\S]*wg\\.Wait\\(\\)[\\s\\S]*close\\(hasil\\)[\\s\\S]*\\}\\s*\\(\\s*\\)" },
          { label: "Penerima membaca dengan for range hasil", pattern: "for\\s+\\w+\\s*:=\\s*range\\s+hasil" },
          { label: "Produk disimpan di loop penerima", pattern: "simpan\\(" },
        ],
        hint: "Pindahkan wg.Wait() dan close(hasil) ke goroutine terpisah: go func() { wg.Wait(); close(hasil) }(). Loop for range tetap di goroutine utama.",
        solusi: `hasil := make(chan Produk)
var wg sync.WaitGroup
// luncurkan worker di sini (sudah ada)
go func() {
    wg.Wait()
    close(hasil)
}()
for p := range hasil { simpan(p) }`,
        bahas: "Sekarang penerima mengonsumsi hasil selagi worker mengirim, dan channel tertutup tepat setelah pengirim terakhir selesai sehingga for range berakhir bersih.",
      },
    ],
    pembahasan: {
      akar: "Pola tunggu yang melingkar: pengirim channel tak berbuffer menunggu penerima, penerima menunggu WaitGroup, WaitGroup menunggu pengirim. Ditambah tidak ada context, worker tidak bisa dibatalkan dan progres hilang saat restart.",
      langkah: [
        "Pisahkan penutup channel ke goroutine sendiri; penerima membaca bersamaan dengan worker.",
        "Batasi worker pool 8 goroutine dengan channel pekerjaan, bukan goroutine per baris tanpa batas.",
        "Teruskan context.Context; saat dibatalkan, worker berhenti dan progres tersimpan untuk dilanjutkan.",
        "Simpan hasil per batch dengan penanda idempoten agar impor ulang tidak menduplikat produk.",
        "Tambahkan test dengan timeout dan race detector (go test -race).",
      ],
      hasil:
        "Impor 50.000 baris fiktif selesai sekitar 3 menit tanpa menggantung, bisa dibatalkan dari panel, dan impor ulang tidak lagi membuat duplikat.",
      pelajaran: [
        "Channel tak berbuffer adalah rendezvous: pengirim dan penerima harus bertemu.",
        "Siapa menutup channel adalah keputusan desain; penutup adalah pihak yang tahu pengirim sudah selesai.",
        "Context bukan hiasan: tanpa jalur batal, proses panjang adalah proses yang menggantung.",
      ],
    },
  },

  "go-gin-api": {
    judul: "Produk tanpa nama lolos masuk katalog",
    org: "Toko bahan bangunan fiktif di Makassar, API Gin",
    latar: [
      "API katalog memakai Gin. Admin menemukan produk dengan nama kosong dan harga negatif tampil di aplikasi. Handler menerima JSON apa pun, mengabaikan error binding, dan selalu menjawab 200 berisi data yang baru saja diterima, bahkan bila penyimpanan gagal.",
      "Client mobile juga mengeluh: saat server error, respons berupa teks polos; saat sukses, JSON. Aplikasi tidak bisa membedakan mana yang harus ditampilkan ke pengguna.",
    ],
    masalah:
      "Validasi dan kontrak error di handler Gin tidak ada. Kamu harus memperbaikinya: binding yang diperiksa, validasi field, dan status code yang jujur.",
    bukti: [
      {
        judul: "Handler saat ini",
        isi: `func buatProduk(c *gin.Context) {
    var req BuatProdukRequest
    c.ShouldBindJSON(&req) // error diabaikan
    db.Simpan(req)         // error juga diabaikan
    c.JSON(200, req)
}`,
      },
      {
        judul: "Request yang lolos",
        isi: `POST /api/produk
{ "nama": "", "harga": -5000 }

-> 200 OK
{ "nama": "", "harga": -5000 }`,
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Dua error yang diabaikan",
        soal: "Apa akibat mengabaikan error ShouldBindJSON dan error penyimpanan seperti di atas?",
        opsi: [
          {
            teks: "Body rusak atau tidak valid tetap diproses sebagai struct kosong, kegagalan simpan tetap dijawab 200, dan client mengira produk tersimpan.",
            benar: true,
            bahas: "ShouldBindJSON mengembalikan error untuk JSON rusak dan validasi tag binding. Mengabaikannya berarti data sampah masuk. Mengabaikan error simpan lebih buruk: API berbohong soal keberhasilan.",
          },
          {
            teks: "Gin otomatis menolak request tidak valid sebelum handler berjalan.",
            bahas: "Tidak. Gin hanya menyediakan mekanisme binding dan validasi; handler wajib memeriksa errornya.",
          },
          {
            teks: "Menjawab 200 dengan data request membuktikan data tersimpan.",
            bahas: "Itu hanya memantulkan input. Tanpa memeriksa hasil simpan, tidak ada bukti apa pun tersimpan.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Status code yang benar",
        soal: "Untuk body tidak valid dan produk berhasil dibuat, pasangan status yang benar adalah?",
        opsi: [
          {
            teks: "400 Bad Request untuk body tidak valid, 201 Created untuk produk berhasil dibuat.",
            benar: true,
            bahas: "400 (atau 422) untuk kesalahan client yang bisa diperbaiki, 201 untuk resource baru. Error server sungguhan barulah 500, dengan format error yang sama.",
          },
          {
            teks: "200 untuk keduanya, detailnya di body.",
            bahas: "Itulah pola yang membuat client dan monitoring buta. Status code harus jujur.",
          },
          {
            teks: "500 untuk body tidak valid karena server gagal memproses.",
            bahas: "Body tidak valid adalah kesalahan client, bukan server. 500 mengotori alert dan menyembunyikan bug client.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Perbaiki handler Gin",
        soal: "Perbaiki handler: periksa error ShouldBindJSON dan jawab 400 dengan JSON error, validasi nama tidak kosong dan harga harus positif (boleh lewat tag binding atau pemeriksaan manual), lalu jawab 201 saat berhasil.",
        lang: "Go",
        starter: `type BuatProdukRequest struct {
    Nama  string \`json:"nama"\`
    Harga int    \`json:"harga"\`
}

func buatProduk(c *gin.Context) {
    var req BuatProdukRequest
    c.ShouldBindJSON(&req)
    db.Simpan(req)
    c.JSON(200, req)
}`,
        checks: [
          { label: "Error binding diperiksa (if err := c.ShouldBindJSON)", pattern: "if\\s+err\\s*:=\\s*c\\.ShouldBindJSON" },
          { label: "Menjawab 400 saat tidak valid", pattern: "c\\.JSON\\(\\s*(400|http\\.StatusBadRequest)" },
          { label: "Validasi nama wajib dan harga positif (tag binding atau manual)", pattern: "binding:\\\"required|req\\.Nama\\s*==\\s*\\\"\\\"|req\\.Harga\\s*<=\\s*0|gt=0" },
          { label: "Menjawab 201 saat berhasil", pattern: "c\\.JSON\\(\\s*(201|http\\.StatusCreated)" },
        ],
        hint: "Tambahkan tag binding: nama required, harga gt=0. Lalu if err := c.ShouldBindJSON(&req); err != nil { c.JSON(400, gin.H{\"error\": err.Error()}); return }.",
        solusi: `type BuatProdukRequest struct {
    Nama  string \`json:"nama" binding:"required"\`
    Harga int    \`json:"harga" binding:"gt=0"\`
}

func buatProduk(c *gin.Context) {
    var req BuatProdukRequest
    if err := c.ShouldBindJSON(&req); err != nil {
        c.JSON(400, gin.H{"error": "data tidak valid: " + err.Error()})
        return
    }
    if err := db.Simpan(req); err != nil {
        c.JSON(500, gin.H{"error": "gagal menyimpan produk"})
        return
    }
    c.JSON(201, req)
}`,
        bahas: "Tag binding menjalankan validasi saat ShouldBindJSON, errornya dijawab 400. Error simpan dijawab 500 dengan format JSON yang sama, dan sukses dijawab 201.",
      },
    ],
    pembahasan: {
      akar: "Handler mengabaikan semua error dan selalu menjawab 200, sehingga validasi tidak pernah berjalan dan kegagalan terlihat seperti keberhasilan.",
      langkah: [
        "Periksa error ShouldBindJSON, jawab 400 dengan format error JSON seragam.",
        "Validasi field dengan tag binding (required, gt=0) dan batasi panjang string.",
        "Periksa error penyimpanan; jawab 500 tanpa membocorkan detail internal.",
        "Jawab 201 Created untuk resource baru beserta representasinya.",
        "Tambahkan middleware recovery dan logging agar panic tidak menjatuhkan proses dan error tercatat.",
      ],
      hasil:
        "Produk kosong dan harga negatif ditolak 400 dengan pesan jelas, aplikasi mobile menampilkan error yang benar, dan data katalog bersih dari baris sampah.",
      pelajaran: [
        "Di Go, error yang diabaikan adalah keputusan; pastikan itu keputusan yang disengaja.",
        "Validasi di batas API melindungi database dari data yang tidak masuk akal.",
        "Format error seragam adalah bagian kontrak API, bukan detail implementasi.",
      ],
    },
  },

  "go-database": {
    judul: "Daftar pesanan 8 detik dan celah SQL injection",
    org: "Platform katering fiktif di Depok, Go + PostgreSQL",
    latar: [
      "Halaman daftar pesanan admin butuh 8 detik untuk 200 pesanan. Profiling menunjukkan 201 query per halaman: satu query pesanan, lalu per pesanan satu query nama pelanggan. Di kode yang sama, pencarian pesanan menyusun SQL dengan menggabungkan string input pengguna.",
      "Pool koneksi juga diatur maksimum 200 padahal database hanya sanggup sekitar 100 koneksi, sehingga saat ramai muncul error too many clients.",
    ],
    masalah:
      "Tiga masalah database sekaligus: N+1 query, SQL injection, dan pool yang tidak selaras. Kamu harus memprioritaskan dan memperbaikinya.",
    bukti: [
      {
        judul: "Kode pencarian dan daftar pesanan",
        isi: `q := "SELECT * FROM pesanan WHERE nama_pelanggan LIKE '%" + cari + "%'"
rows, _ := db.QueryContext(ctx, q)

for _, p := range pesanan {
    // satu query per pesanan: N+1
    db.QueryRowContext(ctx,
        "SELECT nama FROM pelanggan WHERE id = $1", p.PelangganID).Scan(&p.Nama)
}`,
      },
      {
        judul: "Pengukuran halaman admin",
        tabel: {
          kolom: ["Hal", "Nilai"],
          baris: [
            ["Pesanan per halaman", "200"],
            ["Query per halaman", "201"],
            ["Waktu respons", "8,1 detik"],
            ["MaxOpenConns aplikasi", "200 (database sanggup ±100)"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Prioritas perbaikan",
        soal: "Dari tiga masalah di atas, mana yang harus diperbaiki paling dulu dan kenapa?",
        opsi: [
          {
            teks: "SQL injection, karena input pengguna yang digabung ke SQL bisa membaca atau mengubah seluruh database, bukan sekadar lambat.",
            benar: true,
            bahas: "Keamanan mendahului performa. Query berparameter menutup celah ini dengan perubahan kecil. N+1 dan pool penting, tetapi dampaknya ketersediaan, bukan kebocoran data.",
          },
          {
            teks: "N+1 query, karena 8 detik paling terasa oleh pengguna.",
            bahas: "Terasa memang, tetapi celah injection bisa dipakai hari ini juga oleh siapa pun yang menemukan parameter pencarian.",
          },
          {
            teks: "Pool koneksi, karena error too many clients menghentikan layanan.",
            bahas: "Penting untuk stabilitas, tetapi tetap di bawah celah yang membuka seluruh data.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Menghilangkan N+1",
        soal: "Cara benar mengambil nama pelanggan untuk 200 pesanan dalam satu halaman?",
        opsi: [
          {
            teks: "Satu query JOIN pesanan ke pelanggan, atau ambil semua pelanggan terkait dengan WHERE id = ANY($1) lalu petakan di memori.",
            benar: true,
            bahas: "Keduanya mengubah 201 query menjadi 1-2 query. JOIN paling sederhana untuk daftar; pola ANY berguna bila bentuk datanya lebih kompleks.",
          },
          {
            teks: "Jalankan 200 query pelanggan secara paralel dengan goroutine.",
            bahas: "Lebih cepat sesaat, tetapi membanjiri pool dan database. N+1 paralel tetap N+1.",
          },
          {
            teks: "Cache nama pelanggan selamanya di memori aplikasi.",
            bahas: "Nama bisa berubah dan cache tanpa invalidasi menjadi data basi. Perbaiki querynya dulu.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Query aman satu kali jalan",
        soal: "Tulis query Go yang mengambil id pesanan, total, dan nama pelanggan sekaligus dengan JOIN, difilter nama pelanggan memakai parameter $1 (pola LIKE), dibatasi 200 baris. Gunakan QueryContext.",
        lang: "Go",
        starter: `q := "SELECT * FROM pesanan WHERE nama_pelanggan LIKE '%" + cari + "%'"
rows, err := db.QueryContext(ctx, q)`,
        checks: [
          { label: "JOIN ke tabel pelanggan", pattern: "JOIN\\s+pelanggan", flags: "i" },
          { label: "Parameter $1 untuk filter nama", pattern: "\\$1" },
          { label: "Tidak menggabungkan input ke string SQL", pattern: "^(?![\\s\\S]*LIKE\\s+'%\"\\s*\\+)[\\s\\S]*$", flags: "i" },
          { label: "LIMIT 200", pattern: "LIMIT\\s+200", flags: "i" },
          { label: "QueryContext dengan argumen pola", pattern: "QueryContext\\(ctx,[\\s\\S]*%.*cari|cari.*%\\)" },
        ],
        hint: "SELECT p.id, p.total, pl.nama FROM pesanan p JOIN pelanggan pl ON pl.id = p.pelanggan_id WHERE pl.nama LIKE $1 ORDER BY p.id DESC LIMIT 200, argumennya \"%\"+cari+\"%\".",
        solusi: `const q = \`
    SELECT p.id, p.total, pl.nama
    FROM pesanan p
    JOIN pelanggan pl ON pl.id = p.pelanggan_id
    WHERE pl.nama LIKE $1
    ORDER BY p.id DESC
    LIMIT 200\`
rows, err := db.QueryContext(ctx, q, "%"+cari+"%")`,
        bahas: "Parameter $1 membuat input pengguna selalu diperlakukan sebagai data, bukan SQL. JOIN mengambil nama pelanggan dalam query yang sama, menghilangkan 200 query tambahan.",
      },
    ],
    pembahasan: {
      akar: "Query disusun dengan konkatenasi string (injection), relasi diambil per baris (N+1), dan pool aplikasi melebihi kapasitas database.",
      langkah: [
        "Ganti semua konkatenasi SQL menjadi parameter $1, $2; audit endpoint lain dengan pola sama.",
        "Ambil relasi dengan JOIN atau ANY($1); ukur jumlah query per halaman di log.",
        "Selaraskan MaxOpenConns di bawah batas database, atur MaxIdleConns dan ConnMaxLifetime.",
        "Tambahkan index pada pelanggan_id dan kolom pencarian yang sering dipakai.",
        "Aktifkan timeout context per query agar query lambat tidak menggantung.",
      ],
      hasil:
        "Halaman admin fiktif turun dari 8,1 detik dan 201 query menjadi sekitar 120 milidetik dan 1 query; percobaan injection pada parameter pencarian tidak lagi berpengaruh, dan error too many clients hilang saat jam ramai.",
      pelajaran: [
        "Parameter query adalah kebiasaan, bukan pilihan per endpoint.",
        "Hitung query per halaman; N+1 terlihat dari angka, bukan tebakan.",
        "Pool koneksi adalah anggaran bersama antara aplikasi dan database.",
      ],
    },
  },

  "go-auth": {
    judul: "Token admin bocor dan tidak pernah kedaluwarsa",
    org: "Aplikasi klinik fiktif di Palembang, API Go dengan JWT",
    latar: [
      "API klinik memakai JWT untuk login staf. Token diterbitkan tanpa masa kedaluwarsa, secret penandatangan berupa kata sederhana yang sama di semua lingkungan, dan token admin pernah terkirim ke grup chat saat debugging. Seminggu kemudian ada akses data pasien dari alamat IP asing memakai token yang sama.",
      "Middleware auth hanya memeriksa token valid, tidak memeriksa role: akun resepsionis bisa memanggil endpoint khusus admin, termasuk ekspor data pasien.",
    ],
    masalah:
      "Kredensial bocor, token abadi, dan otorisasi tidak ada. Kamu harus mengurutkan respons insiden dan memperbaiki desain auth-nya.",
    bukti: [
      {
        judul: "Klaim token yang bocor (didekode)",
        isi: `{
  "sub": "admin-1",
  "role": "admin",
  "iat": 1765000000
  // tidak ada "exp": token berlaku selamanya
}`,
      },
      {
        judul: "Log akses data pasien",
        tabel: {
          kolom: ["Waktu", "Akun", "IP", "Aksi"],
          baris: [
            ["02.13 WIB", "admin-1", "103.10.4.8 (asing)", "GET /api/pasien?limit=1000"],
            ["02.14 WIB", "admin-1", "103.10.4.8 (asing)", "GET /api/pasien/ekspor"],
            ["08.02 WIB", "resepsionis-3", "Kantor", "GET /api/pasien/ekspor (berhasil)"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Urutan respons insiden token bocor",
        soal: "Urutkan langkah respons terhadap token admin yang bocor dan sudah dipakai pihak asing.",
        langkah: [
          "Cabut token bocor: rotasi secret penandatangan atau denylist token, paksa login ulang semua staf",
          "Periksa log untuk menentukan data apa saja yang diakses dan kapan",
          "Terbitkan token baru berumur pendek (exp) plus refresh token yang bisa dicabut",
          "Tambahkan pemeriksaan role per endpoint dan audit log ekspor data",
        ],
        bahas: "Menghentikan akses yang sedang berjalan selalu pertama. Investigasi log menentukan dampak, lalu desain token dan otorisasi diperbaiki agar kejadian yang sama tidak terulang dan bisa dideteksi.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Kenapa exp saja tidak cukup",
        soal: "Tim mengusulkan cukup menambah exp 15 menit. Apa yang masih kurang?",
        opsi: [
          {
            teks: "Token curian tetap sah sampai kedaluwarsa dan tidak bisa dicabut; perlu refresh token yang tersimpan di server dan bisa direvoke, secret kuat per lingkungan, dan pemeriksaan role.",
            benar: true,
            bahas: "exp memperkecil jendela, bukan menutupnya. Revocation, rotasi secret, dan otorisasi role adalah lapisan yang membuat kebocoran bisa dihentikan dan dibatasi dampaknya.",
          },
          {
            teks: "exp membuat token tidak bisa didekode pihak lain.",
            bahas: "JWT hanya ditandatangani, bukan dienkripsi; isinya bisa dibaca siapa pun. Jangan taruh data sensitif di klaim.",
          },
          {
            teks: "15 menit terlalu pendek untuk staf klinik.",
            bahas: "Itu soal kenyamanan yang diselesaikan refresh token, bukan alasan membiarkan token abadi.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Middleware role admin",
        soal: "Tulis middleware Gin RequireRole yang membaca role dari context (kunci \"role\"), menjawab 403 JSON bila role bukan \"admin\", dan meneruskan request bila admin.",
        lang: "Go",
        starter: `func RequireRole() gin.HandlerFunc {
    return func(c *gin.Context) {
        c.Next()
    }
}`,
        checks: [
          { label: "Membaca role dari context", pattern: "c\\.GetString\\(\\s*\"role\"\\s*\\)|c\\.Get\\(\\s*\"role\"\\s*\\)" },
          { label: "Menjawab 403 bila bukan admin", pattern: "c\\.AbortWithStatusJSON\\(\\s*(403|http\\.StatusForbidden)|c\\.JSON\\(\\s*(403|http\\.StatusForbidden)" },
          { label: "Membandingkan role dengan admin", pattern: "!=\\s*\"admin\"|==\\s*\"admin\"" },
          { label: "Meneruskan request dengan c.Next()", pattern: "c\\.Next\\(\\)" },
        ],
        hint: "if c.GetString(\"role\") != \"admin\" { c.AbortWithStatusJSON(403, gin.H{\"error\": \"akses ditolak\"}); return } lalu c.Next().",
        solusi: `func RequireRole() gin.HandlerFunc {
    return func(c *gin.Context) {
        if c.GetString("role") != "admin" {
            c.AbortWithStatusJSON(403, gin.H{"error": "akses ditolak"})
            return
        }
        c.Next()
    }
}`,
        bahas: "Autentikasi menjawab siapa kamu; otorisasi menjawab boleh apa. Endpoint ekspor data pasien kini hanya untuk role admin, dan penolakan tercatat sebagai 403.",
      },
    ],
    pembahasan: {
      akar: "Token tanpa kedaluwarsa dan tanpa revocation membuat satu kebocoran menjadi akses permanen, secret lemah memudahkan pemalsuan, dan tidak adanya pemeriksaan role membuat akun terendah pun bisa mengekspor data pasien.",
      langkah: [
        "Rotasi secret penandatangan (kuat, acak, berbeda per lingkungan, dari secret manager), paksa login ulang.",
        "Access token berumur 15 menit; refresh token tersimpan ter-hash di server, bisa dicabut per sesi.",
        "Middleware role per endpoint; ekspor data hanya admin dan tercatat di audit log.",
        "Rate limit login, hash password bcrypt/argon2, dan alert untuk akses dari IP/negara tak biasa.",
        "Latih tim: token dan kredensial tidak pernah dikirim ke grup chat; gunakan tautan secret sekali pakai.",
      ],
      hasil:
        "Token bocor tidak berlaku lagi pada hari yang sama, sesi asing terputus, ekspor data oleh resepsionis ditolak 403, dan akses mencurigakan berikutnya memicu alert dalam hitungan menit.",
      pelajaran: [
        "JWT yang tidak bisa dicabut harus berumur pendek; revocation hidup di refresh token sisi server.",
        "Autentikasi tanpa otorisasi adalah pintu tanpa ruangan terkunci.",
        "Kebocoran kredensial adalah insiden: hentikan, investigasi, perbaiki desain, bukan sekadar ganti password.",
      ],
    },
  },

  "go-testing": {
    judul: "Bug diskon lolos karena test hanya kasus senang",
    org: "Toko online fiktif di Bekasi, layanan Go",
    latar: [
      "Fungsi hitung diskon lolos semua test dan dirilis. Di produksi, kupon 100% membuat total negatif dan kupon kedaluwarsa tetap diterima. Test yang ada hanya memeriksa satu kasus normal: belanja Rp200.000 dengan kupon 10%.",
      "Test handler juga flaky: kadang gagal di CI karena bergantung pada urutan data dan waktu saat ini, sehingga tim mulai mengabaikan test merah.",
    ],
    masalah:
      "Cakupan test tidak menyentuh kasus batas, dan test yang flaky merusak kepercayaan. Kamu harus menulis test yang menangkap bug ini.",
    bukti: [
      {
        judul: "Fungsi dan test saat ini",
        isi: `func TotalSetelahDiskon(total int, persen int) int {
    return total - total*persen/100
}

func TestDiskon(t *testing.T) {
    if got := TotalSetelahDiskon(200000, 10); got != 180000 {
        t.Errorf("dapat %d, mau 180000", got)
    }
}`,
      },
      {
        judul: "Kejadian di produksi",
        tabel: {
          kolom: ["Kasus", "Input", "Hasil program", "Seharusnya"],
          baris: [
            ["Kupon 100%", "total 150000, persen 100", "0", "0"],
            ["Kupon salah input 150%", "total 150000, persen 150", "-75000", "Ditolak / dibatasi 100%"],
            ["Persen negatif", "total 150000, persen -10", "165000", "Ditolak"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Kenapa test hijau tapi bug lolos",
        soal: "Apa kelemahan utama test yang ada?",
        opsi: [
          {
            teks: "Hanya satu kasus senang; kasus batas (0%, 100%, di atas 100%, negatif) tidak pernah diuji, padahal di situlah bug bersembunyi.",
            benar: true,
            bahas: "Test membuktikan satu titik perilaku, bukan kontrak fungsi. Table-driven test dengan kasus batas membuat kontrak eksplisit dan regresi tertangkap.",
          },
          {
            teks: "Test memakai t.Errorf, seharusnya t.Fatal.",
            bahas: "Pilihan Error vs Fatal soal kelanjutan test, bukan sebab bug lolos.",
          },
          {
            teks: "Fungsi terlalu sederhana untuk ditest.",
            bahas: "Fungsi uang justru wajib ditest; kesederhanaan membuatnya murah untuk ditest menyeluruh.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Test flaky di CI",
        soal: "Test handler kadang gagal karena waktu dan urutan data. Perbaikan yang benar?",
        opsi: [
          {
            teks: "Suntikkan dependensi waktu (clock) dan data uji yang terisolasi per test, agar test deterministik dan tidak bergantung urutan.",
            benar: true,
            bahas: "Flaky hampir selalu berarti dependensi tersembunyi: jam dinding, urutan map, data bersama. Membuatnya eksplisit dan terisolasi mengembalikan kepercayaan pada test merah.",
          },
          {
            teks: "Jalankan ulang test yang gagal sampai hijau di CI.",
            bahas: "Retry menyembunyikan bug sungguhan dan melatih tim mengabaikan kegagalan.",
          },
          {
            teks: "Hapus test handler, cukup test fungsi murni.",
            bahas: "Handler memuat binding, status code, dan otorisasi yang juga perlu diuji, misalnya dengan httptest.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Table-driven test kasus batas",
        soal: "Tulis table-driven test untuk TotalSetelahDiskon yang diasumsikan kini membatasi persen ke rentang 0-100: kasus 0%, 10%, 100%, dan 150% (dibatasi menjadi 100%). Gunakan t.Run per kasus.",
        lang: "Go",
        starter: `func TestTotalSetelahDiskon(t *testing.T) {
    // tulis table-driven test di sini
}`,
        checks: [
          { label: "Tabel kasus (slice struct)", pattern: "\\[\\]struct\\s*\\{" },
          { label: "Kasus batas 100% dan 150%", pattern: "100[\\s\\S]*150|150[\\s\\S]*100" },
          { label: "Subtest dengan t.Run", pattern: "t\\.Run\\(" },
          { label: "Memanggil TotalSetelahDiskon dan membandingkan", pattern: "TotalSetelahDiskon\\([\\s\\S]*!=|!=[\\s\\S]*TotalSetelahDiskon\\(" },
        ],
        hint: "kasus := []struct{ nama string; total, persen, mau int }{...} lalu for _, k := range kasus { t.Run(k.nama, func(t *testing.T) { ... }) }.",
        solusi: `func TestTotalSetelahDiskon(t *testing.T) {
    kasus := []struct {
        nama   string
        total  int
        persen int
        mau    int
    }{
        {"tanpa diskon", 200000, 0, 200000},
        {"diskon 10 persen", 200000, 10, 180000},
        {"diskon penuh", 150000, 100, 0},
        {"di atas 100 dibatasi", 150000, 150, 0},
        {"negatif dibatasi", 150000, -10, 150000},
    }
    for _, k := range kasus {
        t.Run(k.nama, func(t *testing.T) {
            if got := TotalSetelahDiskon(k.total, k.persen); got != k.mau {
                t.Errorf("TotalSetelahDiskon(%d, %d) = %d, mau %d",
                    k.total, k.persen, got, k.mau)
            }
        })
    }
}`,
        bahas: "Kasus batas kini eksplisit: persen di luar 0-100 dibatasi, total tidak pernah negatif, dan setiap kasus punya nama yang jelas saat gagal.",
      },
    ],
    pembahasan: {
      akar: "Fungsi tidak memvalidasi rentang persen dan test hanya menutupi kasus senang. Test handler yang bergantung waktu dan data bersama menjadi flaky lalu diabaikan.",
      langkah: [
        "Batasi persen ke 0-100 di fungsi (clamp) dan tolak kupon kedaluwarsa di lapisan layanan dengan clock yang disuntikkan.",
        "Table-driven test kasus batas untuk semua fungsi uang.",
        "Test handler dengan httptest dan repository palsu (mock) yang terisolasi per test.",
        "Jalankan go test -race -count=1 di CI; test flaky diperlakukan sebagai bug.",
        "Ukur coverage sebagai petunjuk area belum teruji, bukan target angka semata.",
      ],
      hasil:
        "Bug total negatif tertangkap test sebelum rilis berikutnya, CI hijau konsisten selama sebulan fiktif, dan tim kembali percaya pada test merah.",
      pelajaran: [
        "Kasus batas adalah tempat bug tinggal; kasus senang hanya membuktikan jalan utama.",
        "Test flaky lebih berbahaya daripada tidak ada test, karena melatih pengabaian.",
        "Dependensi waktu dan data harus eksplisit agar test deterministik.",
      ],
    },
  },

  "go-arsitektur": {
    judul: "Handler 900 baris yang tidak bisa ditest",
    org: "Aplikasi inventaris fiktif di Tangerang, Go + Gin + PostgreSQL",
    latar: [
      "Satu handler checkout berisi validasi, query SQL, hitung pajak, kirim email, dan format response dalam 900 baris. Setiap perubahan kecil berisiko, tidak ada test yang bisa jalan tanpa database sungguhan, dan saat deploy, request yang sedang berjalan terputus karena proses langsung mati.",
      "Tim ingin menambah metode pembayaran baru, tetapi tidak ada yang berani menyentuh handler itu.",
    ],
    masalah:
      "Logika bisnis, akses data, dan HTTP tercampur dalam satu tempat. Kamu harus mengurutkan refactor yang aman tanpa menulis ulang semuanya.",
    bukti: [
      {
        judul: "Struktur handler saat ini",
        isi: `func checkout(c *gin.Context) {
    // 120 baris parsing dan validasi
    // 300 baris query SQL langsung
    // 200 baris hitung pajak dan diskon
    // 150 baris kirim email dan notifikasi
    // 130 baris format response
}`,
      },
      {
        judul: "Gejala",
        tabel: {
          kolom: ["Gejala", "Dampak"],
          baris: [
            ["Test butuh database sungguhan", "CI lambat, test sering dilewati"],
            ["Deploy memutus request berjalan", "Checkout gagal di tengah, pembayaran menggantung"],
            ["Log tidak terstruktur", "Sulit menelusuri satu transaksi"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Urutan refactor yang aman",
        soal: "Urutkan langkah refactor handler raksasa ini agar perilaku tidak berubah di tengah jalan.",
        langkah: [
          "Tulis test karakterisasi untuk perilaku checkout saat ini sebelum menyentuh kode",
          "Pisahkan akses data ke repository dengan interface, handler memanggil service",
          "Pindahkan logika bisnis (pajak, diskon, stok) ke service yang bisa ditest tanpa HTTP dan database",
          "Tambahkan graceful shutdown dan log terstruktur (slog) dengan request ID",
        ],
        bahas: "Test karakterisasi mengunci perilaku lama, lalu pemisahan layer dilakukan bertahap. Graceful shutdown dan observability menutup risiko operasional yang selama ini terasa saat deploy.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Kenapa interface repository",
        soal: "Apa manfaat utama repository di balik interface untuk service?",
        opsi: [
          {
            teks: "Service bergantung pada kontrak, bukan implementasi SQL, sehingga bisa ditest dengan fake dan implementasi bisa diganti tanpa mengubah logika bisnis.",
            benar: true,
            bahas: "Inilah dependency inversion versi praktis: logika bisnis tidak tahu-menahu soal SQL. Test service cepat dan deterministik, perubahan database terlokalisasi.",
          },
          {
            teks: "Interface membuat query SQL lebih cepat.",
            bahas: "Interface tidak mengubah performa query; manfaatnya keterujian dan pemisahan tanggung jawab.",
          },
          {
            teks: "Interface wajib agar Gin bisa menjalankan handler.",
            bahas: "Gin tidak mensyaratkan interface apa pun. Ini keputusan arsitektur aplikasi.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Deploy memutus checkout",
        soal: "Perbaikan benar untuk request yang terputus saat deploy?",
        opsi: [
          {
            teks: "Tangkap sinyal SIGTERM, berhenti menerima request baru, tunggu request berjalan selesai dengan batas waktu (server.Shutdown dengan context), baru keluar.",
            benar: true,
            bahas: "Graceful shutdown memberi request berjalan kesempatan menyelesaikan transaksi. Tanpa itu, setiap deploy adalah insiden kecil terjadwal.",
          },
          {
            teks: "Deploy hanya tengah malam saat sepi.",
            bahas: "Mengurangi frekuensi, bukan menghilangkan risiko, dan menghambat rilis perbaikan mendesak.",
          },
          {
            teks: "Client mengulang checkout otomatis bila koneksi putus.",
            bahas: "Retry checkout tanpa idempotency bisa membuat pembayaran ganda. Perbaiki sisi server dulu.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Satu handler memikul semua tanggung jawab, sehingga tidak ada bagian yang bisa ditest atau diubah secara terisolasi, dan proses tidak punya jalur berhenti yang rapi.",
      langkah: [
        "Test karakterisasi mengunci perilaku checkout yang ada.",
        "Layer handler tipis: parsing, validasi bentuk, panggil service, format response.",
        "Service berisi logika bisnis, bergantung pada interface repository dan pengirim notifikasi.",
        "Repository berisi SQL; fake repository untuk test service.",
        "Graceful shutdown dengan SIGTERM dan timeout, log slog ber-request ID, health check untuk load balancer.",
      ],
      hasil:
        "Metode pembayaran baru fiktif ditambahkan dalam dua hari tanpa regresi, test service berjalan dalam hitungan detik tanpa database, dan deploy tidak lagi memutus checkout yang berjalan.",
      pelajaran: [
        "Refactor aman dimulai dari test yang mengunci perilaku, bukan dari menulis ulang.",
        "Interface ditaruh di batas yang memang perlu diganti atau dipalsukan, bukan di semua tempat.",
        "Graceful shutdown adalah fitur produk: pengguna merasakan deploy yang rapi.",
      ],
    },
  },

  "go-proyek-akhir": {
    judul: "Flash sale membuat stok minus 37",
    org: "Toko sepatu fiktif di Bandung, API Gin + PostgreSQL",
    latar: [
      "Toko mengadakan flash sale: 100 pasang sepatu edisi terbatas, 3.000 pembeli datang dalam lima menit. Sistem menerima 137 pesanan untuk stok 100. Stok di database berakhir minus 37 dan tim harus membatalkan pesanan yang sudah dibayar.",
      "Kode checkout membaca stok, memeriksa cukup, lalu mengurangi stok dalam query terpisah tanpa transaksi dan tanpa penguncian. Di beban normal tidak pernah terlihat masalah.",
    ],
    masalah:
      "Race condition klasik check-then-act. Kamu harus membuktikan dari bukti dan memilih perbaikan yang benar di level database.",
    bukti: [
      {
        judul: "Kode checkout saat ini",
        isi: `var stok int
db.QueryRow("SELECT stok FROM produk WHERE id = $1", id).Scan(&stok)
if stok < jumlah {
    return ErrStokHabis
}
// jeda di sini: request lain membaca stok yang sama
db.Exec("UPDATE produk SET stok = stok - $1 WHERE id = $2", jumlah, id)
db.Exec("INSERT INTO pesanan (...) VALUES (...)", ...)`,
      },
      {
        judul: "Hasil flash sale",
        tabel: {
          kolom: ["Hal", "Nilai"],
          baris: [
            ["Stok awal", "100"],
            ["Pesanan diterima", "137"],
            ["Stok akhir", "-37"],
            ["Pembeli bersamaan", "±3.000 dalam 5 menit"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Diagnosis race condition",
        soal: "Kenapa stok bisa minus padahal ada pemeriksaan stok < jumlah?",
        opsi: [
          {
            teks: "Pemeriksaan dan pengurangan tidak atomik: banyak request membaca stok yang sama sebelum ada yang mengurangi, semuanya lolos pemeriksaan.",
            benar: true,
            bahas: "Ini pola check-then-act. Di antara SELECT dan UPDATE, request lain melihat stok lama. Semakin ramai, semakin banyak yang lolos bersamaan.",
          },
          {
            teks: "PostgreSQL salah menghitung UPDATE stok - jumlah.",
            bahas: "Aritmetika database benar; yang salah adalah asumsi bahwa stok yang dibaca masih berlaku saat UPDATE berjalan.",
          },
          {
            teks: "Stok minus karena pembeli membatalkan pesanan.",
            bahas: "Pembatalan mengembalikan stok, bukan menguranginya melewati nol.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Perbaikan yang benar",
        soal: "Perbaikan mana yang menjamin stok tidak minus di bawah beban bersamaan?",
        opsi: [
          {
            teks: "UPDATE atomik bersyarat: UPDATE produk SET stok = stok - $1 WHERE id = $2 AND stok >= $1, lalu periksa jumlah baris terpengaruh; nol berarti stok habis. Bungkus bersama INSERT pesanan dalam satu transaksi.",
            benar: true,
            bahas: "Syarat stok >= jumlah dievaluasi database saat baris dikunci oleh UPDATE, jadi tidak ada celah baca-ubah. RowsAffected membedakan sukses dan habis. Transaksi memastikan pesanan dan pengurangan stok atomik.",
          },
          {
            teks: "Tambahkan mutex di aplikasi agar checkout bergantian.",
            bahas: "Hanya bekerja satu instance. Begitu aplikasi diskalakan dua server, race kembali. Jaminan harus di database, sumber kebenaran bersama.",
          },
          {
            teks: "Periksa stok dua kali, sebelum dan sesudah UPDATE.",
            bahas: "Pemeriksaan kedua tetap tidak atomik; stok sudah terlanjur minus dan pesanan terlanjur dibuat.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Tulis pengurangan stok atomik",
        soal: "Tulis potongan Go: UPDATE bersyarat stok >= jumlah, periksa RowsAffected, kembalikan ErrStokHabis bila nol baris terpengaruh.",
        lang: "Go",
        starter: `db.Exec("UPDATE produk SET stok = stok - $1 WHERE id = $2", jumlah, id)`,
        checks: [
          { label: "UPDATE dengan syarat stok >= $1", pattern: "UPDATE\\s+produk\\s+SET\\s+stok\\s*=\\s*stok\\s*-\\s*\\$1[\\s\\S]*WHERE[\\s\\S]*stok\\s*>=\\s*\\$1", flags: "i" },
          { label: "Memeriksa RowsAffected", pattern: "RowsAffected\\(\\)" },
          { label: "Mengembalikan ErrStokHabis bila nol", pattern: "ErrStokHabis" },
        ],
        hint: "res, err := tx.ExecContext(ctx, \"UPDATE produk SET stok = stok - $1 WHERE id = $2 AND stok >= $1\", jumlah, id); lalu n, _ := res.RowsAffected(); if n == 0 { return ErrStokHabis }.",
        solusi: `res, err := tx.ExecContext(ctx,
    "UPDATE produk SET stok = stok - $1 WHERE id = $2 AND stok >= $1",
    jumlah, id)
if err != nil {
    return err
}
n, err := res.RowsAffected()
if err != nil {
    return err
}
if n == 0 {
    return ErrStokHabis
}`,
        bahas: "Database mengevaluasi syarat dan pengurangan sebagai satu operasi atomik per baris. Request yang kalah balapan mendapat nol baris terpengaruh dan ditolak bersih.",
      },
    ],
    pembahasan: {
      akar: "Check-then-act tanpa atomisitas: membaca stok dan menguranginya adalah dua operasi terpisah, sehingga pembeli bersamaan semuanya melihat stok yang sama dan lolos.",
      langkah: [
        "Pengurangan stok atomik bersyarat dengan pemeriksaan RowsAffected, dalam transaksi yang sama dengan INSERT pesanan.",
        "Constraint CHECK (stok >= 0) di database sebagai jaring pengaman terakhir.",
        "Idempotency key pada checkout agar klik ganda dan retry tidak membuat pesanan kedua.",
        "Uji beban checkout bersamaan (misalnya 500 goroutine memperebutkan stok 100) di CI/staging.",
        "Antrean atau halaman tunggu untuk flash sale berikutnya agar beban masuk terkendali.",
      ],
      hasil:
        "Flash sale berikutnya fiktif menerima tepat 100 pesanan, sisanya mendapat pesan stok habis yang jelas, dan tidak ada pembatalan pasca-bayar.",
      pelajaran: [
        "Invarian bisnis (stok tidak minus) harus dijaga di tempat data berada: database.",
        "Mutex aplikasi tidak menggantikan atomisitas database saat aplikasi diskalakan.",
        "Race condition hanya muncul di bawah beban; uji bersamaan adalah bagian dari selesai.",
      ],
    },
  },

  "typescript-dari-nol": {
    judul: "any di mana-mana, error baru ketahuan di produksi",
    org: "Aplikasi reservasi fiktif di Malang, TypeScript",
    latar: [
      "Tim memakai TypeScript tetapi hampir semua data API ditandai any agar cepat. Suatu hari backend mengganti nama field hargaTotal menjadi totalHarga. Compiler diam saja, aplikasi lolos build, dan halaman pembayaran menampilkan RpNaN untuk semua pengguna.",
      "Di tempat lain, fungsi menerima parameter yang kadang undefined, dan error cannot read properties of undefined muncul hanya pada data reservasi lama.",
    ],
    masalah:
      "TypeScript dipakai tanpa manfaat tipenya. Kamu harus menunjukkan titik kegagalannya dan memperkenalkan tipe yang menangkap perubahan kontrak sejak compile time.",
    bukti: [
      {
        judul: "Kode pemetaan data API",
        isi: `const data: any = await res.json()
const label = "Rp" + data.hargaTotal.toLocaleString("id-ID")
// backend kini mengirim totalHarga, hargaTotal menjadi undefined`,
      },
      {
        judul: "Error di produksi",
        tabel: {
          kolom: ["Gejala", "Penyebab yang terlihat belakangan"],
          baris: [
            ["RpNaN di halaman pembayaran", "Field berganti nama, any menyembunyikan perubahan"],
            ["Cannot read properties of undefined", "Reservasi lama tanpa field catatan, tidak ada pemeriksaan"],
            ["Build selalu hijau", "Compiler tidak punya tipe untuk diperiksa"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Kenapa compiler diam",
        soal: "Kenapa perubahan nama field tidak tertangkap saat build?",
        opsi: [
          {
            teks: "any mematikan pemeriksaan tipe pada nilai itu; akses field apa pun dianggap sah, jadi kesalahan baru muncul sebagai undefined saat runtime.",
            benar: true,
            bahas: "any adalah lubang keluar dari sistem tipe. Dengan interface untuk respons API, mengganti nama field di satu tempat membuat compiler menunjuk semua pemakaian yang salah.",
          },
          {
            teks: "TypeScript tidak memeriksa kode async/await.",
            bahas: "Async tetap diperiksa tipenya. Masalahnya tipe any, bukan async.",
          },
          {
            teks: "Backend seharusnya tidak boleh mengganti nama field.",
            bahas: "Perubahan kontrak kadang perlu; tugas tipe adalah membuat dampaknya terlihat sebelum rilis, bukan melarang perubahan.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Data dari luar tetap tidak tepercaya",
        soal: "Setelah memakai interface, apakah data API otomatis aman?",
        opsi: [
          {
            teks: "Belum. Interface hanya janji saat compile; data runtime dari jaringan tetap harus divalidasi (misalnya dengan zod) sebelum dipercaya sebagai tipe itu.",
            benar: true,
            bahas: "Tipe hilang saat runtime. Validasi di batas (boundary) mengubah unknown menjadi tipe yang terbukti, dan perubahan kontrak tertangkap sebagai error validasi yang jelas, bukan NaN.",
          },
          {
            teks: "Ya, interface memeriksa JSON saat runtime.",
            bahas: "Interface TypeScript tidak ada di JavaScript hasil kompilasi; tidak ada pemeriksaan runtime darinya.",
          },
          {
            teks: "Cukup cast dengan as Reservasi agar compiler percaya.",
            bahas: "Cast adalah janji sepihak tanpa bukti; sama berbahayanya dengan any bila data ternyata berbeda.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Tipe dan pemetaan yang aman",
        soal: "Tulis interface Reservasi (id string, totalHarga number, catatan opsional string), lalu fungsi labelTotal yang menerima Reservasi dan mengembalikan teks Rp dengan format id-ID, aman untuk catatan yang tidak ada tidak diperlukan di label.",
        lang: "TypeScript",
        starter: `const data: any = await res.json()
const label = "Rp" + data.hargaTotal.toLocaleString("id-ID")`,
        checks: [
          { label: "Interface Reservasi dengan totalHarga: number", pattern: "interface\\s+Reservasi\\s*\\{[\\s\\S]*totalHarga\\s*:\\s*number" },
          { label: "Field opsional catatan?: string", pattern: "catatan\\?\\s*:\\s*string" },
          { label: "Fungsi menerima Reservasi, bukan any", pattern: "function\\s+labelTotal\\s*\\(\\s*\\w+\\s*:\\s*Reservasi\\s*\\)" },
          { label: "Tidak ada any", pattern: "^(?![\\s\\S]*:\\s*any\\b)[\\s\\S]*$" },
        ],
        hint: "interface Reservasi { id: string; totalHarga: number; catatan?: string } lalu function labelTotal(r: Reservasi): string { return \"Rp\" + r.totalHarga.toLocaleString(\"id-ID\") }.",
        solusi: `interface Reservasi {
  id: string
  totalHarga: number
  catatan?: string
}

function labelTotal(r: Reservasi): string {
  return "Rp" + r.totalHarga.toLocaleString("id-ID")
}`,
        bahas: "Sekarang mengganti nama field di interface membuat compiler menandai semua pemakaian lama. Data dari jaringan tetap divalidasi runtime sebelum dianggap Reservasi.",
      },
    ],
    pembahasan: {
      akar: "any menyebar ke seluruh batas data, sehingga TypeScript tidak bisa memeriksa kontrak API dan kesalahan berubah menjadi undefined/NaN di tangan pengguna.",
      langkah: [
        "Definisikan interface untuk semua respons API; larang any baru lewat lint (@typescript-eslint/no-explicit-any).",
        "Validasi data jaringan dengan skema runtime (zod) dan ubah unknown menjadi tipe terbukti.",
        "Aktifkan strict mode bertahap, mulai dari strictNullChecks.",
        "Tangani field opsional dengan optional chaining dan nilai default yang eksplisit.",
        "Contract test terhadap contoh respons backend agar perubahan field tertangkap di CI.",
      ],
      hasil:
        "Perubahan nama field berikutnya fiktif gagal di CI dengan pesan compiler yang menunjuk file terdampak, bukan menjadi RpNaN di produksi.",
      pelajaran: [
        "any adalah utang: setiap pemakaiannya menghapus pemeriksaan di titik itu.",
        "Tipe compile-time dan validasi runtime adalah dua lapis berbeda; batas jaringan butuh keduanya.",
        "strictNullChecks mengubah error undefined di produksi menjadi pertanyaan compiler saat menulis kode.",
      ],
    },
  },

  "node-dasar": {
    judul: "Satu request berat membekukan semua pengguna",
    org: "Layanan laporan fiktif di Medan, Node.js",
    latar: [
      "Server Node.js melayani API ringan dengan cepat, kecuali saat ada yang mengunduh laporan bulanan. Selama laporan dibuat (sekitar 20 detik), semua request lain ikut menggantung, termasuk health check, sehingga load balancer menganggap server mati dan me-restart-nya.",
      "Pembuatan laporan membaca file besar dengan readFileSync dan menghitung agregasi dalam loop sinkron panjang di handler yang sama.",
    ],
    masalah:
      "Event loop Node satu thread terblokir kerja CPU dan I/O sinkron. Kamu harus memindahkan kerja berat keluar dari jalur request.",
    bukti: [
      {
        judul: "Handler laporan saat ini",
        isi: `app.get("/laporan", (req, res) => {
  const isi = fs.readFileSync("transaksi.csv", "utf8") // blokir
  let total = 0
  for (const baris of isi.split("\\n")) {
    total += hitungBaris(baris) // loop CPU panjang, sinkron
  }
  res.json({ total })
})`,
      },
      {
        judul: "Pengamatan saat laporan dibuat",
        tabel: {
          kolom: ["Request", "Waktu normal", "Saat laporan berjalan"],
          baris: [
            ["GET /health", "3 ms", "20 detik (timeout)"],
            ["GET /api/produk", "40 ms", "19 detik"],
            ["GET /laporan", "-", "20 detik"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Kenapa semua ikut menggantung",
        soal: "Kenapa request ringan ikut menunggu selama laporan dibuat?",
        opsi: [
          {
            teks: "Node menjalankan JavaScript di satu thread event loop; loop sinkron dan readFileSync memblokir thread itu, jadi callback request lain tidak pernah dapat giliran.",
            benar: true,
            bahas: "Model Node cepat untuk I/O karena tidak menunggu, tetapi kerja CPU sinkron panjang menghentikan segalanya. Health check yang ikut beku membuat orkestrator me-restart proses sehat yang sedang sibuk.",
          },
          {
            teks: "File CSV terlalu besar untuk memori server.",
            bahas: "Ukuran file memperparah, tetapi akar masalahnya pemblokiran event loop, bukan memori semata.",
          },
          {
            teks: "Express hanya melayani satu request dalam satu waktu.",
            bahas: "Express melayani banyak request bersamaan selama handler tidak memblokir event loop.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Memindahkan kerja berat",
        soal: "Urutkan langkah mengeluarkan pembuatan laporan dari jalur request.",
        langkah: [
          "Ukur dan buktikan pemblokiran event loop (event loop lag) saat laporan berjalan",
          "Ganti readFileSync menjadi stream/async agar I/O tidak memblokir",
          "Pindahkan agregasi CPU ke worker thread atau antrean job latar belakang",
          "API menjawab 202 Accepted dengan ID job; client memeriksa status dan mengunduh hasil saat siap",
        ],
        bahas: "Pola job asinkron adalah jawaban standar untuk kerja lama: request singkat, pekerjaan berat di latar, hasil diambil kemudian. Worker thread cocok untuk CPU di proses yang sama; antrean lebih tahan restart.",
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Baca file tanpa memblokir",
        soal: "Tulis handler async yang membaca file dengan fs.promises.readFile (bukan Sync), menjawab JSON berisi jumlah baris, dan menangani error dengan status 500.",
        lang: "TypeScript",
        starter: `app.get("/ringkasan", (req, res) => {
  const isi = fs.readFileSync("transaksi.csv", "utf8")
  res.json({ baris: isi.split("\\n").length })
})`,
        checks: [
          { label: "Handler async", pattern: "async\\s*\\(" },
          { label: "Memakai fs.promises.readFile atau readFile dari fs/promises", pattern: "promises\\.readFile|from\\s+[\"']fs/promises[\"']|from\\s+[\"']node:fs/promises[\"']" },
          { label: "Tidak ada readFileSync", pattern: "^(?![\\s\\S]*readFileSync)[\\s\\S]*$" },
          { label: "Menangani error (try/catch atau .catch) dengan 500", pattern: "try\\s*\\{[\\s\\S]*catch|\\.catch\\(" },
        ],
        hint: "app.get(\"/ringkasan\", async (req, res) => { try { const isi = await fs.promises.readFile(...); res.json(...) } catch { res.status(500).json({ error: \"gagal membaca\" }) } }).",
        solusi: `app.get("/ringkasan", async (req, res) => {
  try {
    const isi = await fs.promises.readFile("transaksi.csv", "utf8")
    res.json({ baris: isi.split("\\n").length })
  } catch {
    res.status(500).json({ error: "gagal membaca data" })
  }
})`,
        bahas: "await pada I/O async melepaskan event loop untuk melayani request lain selagi file dibaca. Agregasi CPU berat tetap perlu worker/job, bukan sekadar async.",
      },
    ],
    pembahasan: {
      akar: "Kerja CPU sinkron dan I/O sinkron di handler memblokir satu-satunya thread event loop, sehingga seluruh server berhenti melayani request lain.",
      langkah: [
        "Hapus API *Sync dari jalur request; gunakan fs.promises dan stream untuk file besar.",
        "Pembuatan laporan menjadi job latar belakang (antrean) dengan status dan unduhan hasil.",
        "Pantau event loop lag sebagai metrik dan alert.",
        "Health check ringan terpisah yang tidak menyentuh kerja berat.",
        "Batasi ukuran dan rentang laporan, cache hasil laporan yang sama.",
      ],
      hasil:
        "Selama laporan fiktif dibuat, API lain tetap menjawab di bawah 100 ms, health check hijau, dan pengguna menerima tautan unduhan saat laporan siap.",
      pelajaran: [
        "Di Node, memblokir event loop berarti memblokir semua pengguna.",
        "Async menyelesaikan I/O, bukan CPU; kerja CPU perlu worker atau job.",
        "Request yang lama adalah job, bukan request yang ditahan.",
      ],
    },
  },

  "nestjs-dari-nol": {
    judul: "DTO ada, validasi tidak pernah jalan",
    org: "API sekolah fiktif di Bogor, NestJS",
    latar: [
      "Tim membuat DTO dengan decorator @IsString dan @IsEmail untuk pendaftaran siswa, tetapi data sampah tetap masuk: email tanpa @, umur berupa teks, dan field tambahan isAdmin ikut tersimpan. Mereka mengira decorator saja sudah menjalankan validasi.",
      "Di main.ts tidak ada ValidationPipe global, dan service menyimpan seluruh body request langsung ke database.",
    ],
    masalah:
      "Validasi NestJS tidak aktif dan mass assignment terbuka. Kamu harus mengaktifkan pipe dengan opsi yang benar.",
    bukti: [
      {
        judul: "DTO dan bootstrap saat ini",
        isi: `export class DaftarSiswaDto {
  @IsString() nama: string
  @IsEmail() email: string
  @IsInt() umur: number
}

// main.ts
const app = await NestFactory.create(AppModule)
await app.listen(3000) // tidak ada ValidationPipe`,
      },
      {
        judul: "Request yang lolos",
        isi: `POST /siswa
{ "nama": "Budi", "email": "bukan-email", "umur": "tujuh", "isAdmin": true }
-> 201 Created, tersimpan apa adanya`,
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Kenapa decorator tidak bekerja",
        soal: "Kenapa DTO berdecorator tidak memvalidasi apa pun di aplikasi ini?",
        opsi: [
          {
            teks: "Decorator hanya metadata; validasi dijalankan ValidationPipe, yang belum dipasang global maupun per handler.",
            benar: true,
            bahas: "class-validator membaca decorator saat pipe berjalan. Tanpa pipe, DTO hanyalah kelas biasa dan body diteruskan apa adanya.",
          },
          {
            teks: "Decorator @IsEmail hanya bekerja di frontend.",
            bahas: "Tidak, class-validator memang untuk backend NestJS, tetapi butuh pipe untuk dieksekusi.",
          },
          {
            teks: "DTO harus didaftarkan sebagai provider di module.",
            bahas: "DTO tidak perlu jadi provider. Yang kurang adalah ValidationPipe.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Field isAdmin ikut tersimpan",
        soal: "Opsi ValidationPipe mana yang menutup mass assignment field tak dikenal seperti isAdmin?",
        opsi: [
          {
            teks: "whitelist: true membuang field di luar DTO; forbidNonWhitelisted: true menolak request-nya sekalian.",
            benar: true,
            bahas: "whitelist memastikan hanya field DTO yang diteruskan ke handler. forbidNonWhitelisted lebih ketat dan membantu client menemukan kesalahan. transform: true juga berguna agar umur \"7\" menjadi angka bila memang diinginkan.",
          },
          {
            teks: "Cukup sembunyikan isAdmin dari response.",
            bahas: "Data tetap tersimpan dan bisa berpengaruh di tempat lain. Masalahnya di pintu masuk, bukan tampilan.",
          },
          {
            teks: "Ganti nama field isAdmin menjadi nama rahasia.",
            bahas: "Keamanan lewat kerahasiaan nama bukan kontrol; whitelist adalah kontrolnya.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Pasang ValidationPipe global",
        soal: "Tulis potongan main.ts: buat aplikasi, pasang ValidationPipe global dengan whitelist dan forbidNonWhitelisted dan transform, lalu listen port 3000.",
        lang: "TypeScript",
        starter: `const app = await NestFactory.create(AppModule)
await app.listen(3000)`,
        checks: [
          { label: "useGlobalPipes dengan ValidationPipe", pattern: "useGlobalPipes\\(\\s*new\\s+ValidationPipe\\(" },
          { label: "whitelist: true", pattern: "whitelist\\s*:\\s*true" },
          { label: "forbidNonWhitelisted: true", pattern: "forbidNonWhitelisted\\s*:\\s*true" },
          { label: "transform: true", pattern: "transform\\s*:\\s*true" },
        ],
        hint: "app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })).",
        solusi: `const app = await NestFactory.create(AppModule)
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
)
await app.listen(3000)`,
        bahas: "Sekarang email tidak valid dan umur bukan angka ditolak 400, field isAdmin membuat request ditolak, dan tipe data ditransformasikan sesuai DTO.",
      },
    ],
    pembahasan: {
      akar: "Validasi dianggap otomatis padahal ValidationPipe belum dipasang, dan body diteruskan utuh ke database sehingga field berbahaya ikut tersimpan.",
      langkah: [
        "Pasang ValidationPipe global dengan whitelist, forbidNonWhitelisted, transform.",
        "Lengkapi DTO dengan batas wajar (panjang string, rentang umur) dan pesan error yang jelas.",
        "Service hanya memetakan field DTO yang dikenal ke entitas, tidak menyebar body mentah.",
        "Test e2e untuk payload tidak valid dan field tak dikenal.",
        "Terapkan pola yang sama di semua endpoint tulis, bukan hanya pendaftaran.",
      ],
      hasil:
        "Payload sampah fiktif ditolak 400 dengan daftar kesalahan per field, isAdmin tidak lagi bisa disusupkan, dan data siswa bersih.",
      pelajaran: [
        "Decorator adalah deklarasi; pipe adalah eksekutornya.",
        "Whitelist DTO adalah pertahanan mass assignment yang murah dan efektif.",
        "Validasi di batas API melindungi semua lapisan di belakangnya.",
      ],
    },
  },

  "nestjs-database": {
    judul: "Halaman katalog 6 detik karena Prisma N+1",
    org: "Toko furnitur fiktif di Jepara, NestJS + Prisma + PostgreSQL",
    latar: [
      "Endpoint katalog mengambil 100 produk, lalu untuk tiap produk menjalankan query terpisah mengambil kategori dan foto utama. Total 201 query per request dan halaman butuh 6 detik saat ramai. Di checkout, pengurangan stok dan pembuatan pesanan berjalan sebagai dua operasi terpisah; saat server restart di tengah, ada pesanan tanpa pengurangan stok.",
      "Tim mengira Prisma otomatis menggabungkan relasi. Ternyata include tidak pernah dipakai.",
    ],
    masalah:
      "N+1 query dan operasi multi-tabel tanpa transaksi. Kamu harus memperbaikinya dengan include dan $transaction.",
    bukti: [
      {
        judul: "Service katalog saat ini",
        isi: `const produk = await prisma.produk.findMany({ take: 100 })
for (const p of produk) {
  p.kategori = await prisma.kategori.findUnique({ where: { id: p.kategoriId } })
  p.foto = await prisma.foto.findFirst({ where: { produkId: p.id } })
}`,
      },
      {
        judul: "Pengukuran",
        tabel: {
          kolom: ["Hal", "Nilai"],
          baris: [
            ["Produk per halaman", "100"],
            ["Query per request", "201"],
            ["Waktu respons", "6,2 detik"],
            ["Pesanan tanpa pengurangan stok", "3 kejadian saat restart"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Diagnosis N+1 di Prisma",
        soal: "Kenapa katalog menjalankan 201 query?",
        opsi: [
          {
            teks: "Relasi diambil manual per produk di dalam loop; Prisma hanya menggabungkan relasi bila diminta lewat include/select.",
            benar: true,
            bahas: "findMany tanpa include hanya mengambil kolom produk. Loop per produk adalah N+1 versi ORM. include kategori dan foto membuatnya menjadi query gabungan yang efisien.",
          },
          {
            teks: "Prisma selalu menjalankan satu query per baris.",
            bahas: "Tidak. Dengan include, Prisma mengambil relasi secara batch/join yang jauh lebih sedikit query.",
          },
          {
            teks: "PostgreSQL membatasi hasil findMany menjadi satu baris per query.",
            bahas: "Tidak ada batas seperti itu. Pola loop di kode aplikasilah penyebabnya.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Pesanan tanpa pengurangan stok",
        soal: "Perbaikan benar untuk checkout dua operasi yang harus atomik?",
        opsi: [
          {
            teks: "Bungkus pembuatan pesanan dan pengurangan stok dalam prisma.$transaction agar keduanya berhasil atau keduanya batal.",
            benar: true,
            bahas: "Transaksi adalah jaminan atomisitas multi-tabel. Restart di tengah tidak lagi meninggalkan keadaan setengah jadi.",
          },
          {
            teks: "Jalankan pengurangan stok lebih dulu, baru buat pesanan.",
            bahas: "Urutan dibalik hanya memindahkan keadaan setengah jadi ke sisi lain.",
          },
          {
            teks: "Tambahkan retry otomatis pada kedua operasi.",
            bahas: "Retry tanpa idempotency dan transaksi bisa menggandakan pesanan.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Katalog dengan include",
        soal: "Tulis query Prisma katalog: ambil produk take 100, urutkan nama naik, sertakan relasi kategori dan foto lewat include.",
        lang: "TypeScript",
        starter: `const produk = await prisma.produk.findMany({ take: 100 })`,
        checks: [
          { label: "findMany dengan take 100", pattern: "findMany\\(\\{[\\s\\S]*take\\s*:\\s*100" },
          { label: "include kategori dan foto", pattern: "include\\s*:\\s*\\{[\\s\\S]*kategori\\s*:\\s*true[\\s\\S]*foto\\s*:\\s*true|include\\s*:\\s*\\{[\\s\\S]*foto\\s*:\\s*true[\\s\\S]*kategori\\s*:\\s*true" },
          { label: "orderBy nama naik", pattern: "orderBy\\s*:\\s*\\{\\s*nama\\s*:\\s*[\"']asc[\"']" },
        ],
        hint: "prisma.produk.findMany({ take: 100, orderBy: { nama: \"asc\" }, include: { kategori: true, foto: true } }).",
        solusi: `const produk = await prisma.produk.findMany({
  take: 100,
  orderBy: { nama: "asc" },
  include: { kategori: true, foto: true },
})`,
        bahas: "Satu pemanggilan mengambil produk beserta relasinya secara efisien. Jumlah query turun drastis dan bentuk data tetap sama untuk client.",
      },
    ],
    pembahasan: {
      akar: "Relasi diambil per baris di loop (N+1) dan operasi checkout multi-tabel berjalan tanpa transaksi.",
      langkah: [
        "Gunakan include/select untuk relasi katalog; aktifkan log query di pengembangan untuk melihat jumlahnya.",
        "Checkout memakai $transaction interaktif dengan pengurangan stok bersyarat.",
        "Pagination cursor untuk katalog besar, bukan take tanpa batas.",
        "Index pada kategoriId dan produkId di tabel foto.",
        "Test integrasi checkout termasuk skenario gagal di tengah transaksi.",
      ],
      hasil:
        "Katalog fiktif turun dari 6,2 detik dan 201 query menjadi sekitar 180 milidetik, dan restart saat checkout tidak lagi meninggalkan pesanan yatim.",
      pelajaran: [
        "ORM tidak menghapus N+1; ia hanya memindahkannya ke cara kamu meminta relasi.",
        "Operasi bisnis multi-tabel adalah transaksi, bukan urutan query berharap.",
        "Log jumlah query per request adalah alat diagnosis yang wajib dilihat.",
      ],
    },
  },

  "nestjs-auth": {
    judul: "Refresh token lama bisa dipakai berkali-kali",
    org: "Aplikasi bimbel fiktif di Yogyakarta, NestJS + JWT",
    latar: [
      "Login memakai access token 15 menit dan refresh token 30 hari. Refresh token tidak pernah diganti dan tidak disimpan di server: siapa pun yang menyalinnya bisa memperpanjang sesi selamanya, dan logout tidak benar-benar mengakhiri sesi karena token tetap sah.",
      "Guard role juga hanya dipasang di sebagian endpoint; endpoint laporan keuangan lupa diberi guard sehingga siswa bisa mengaksesnya.",
    ],
    masalah:
      "Sesi tidak bisa dicabut dan otorisasi tidak merata. Kamu harus menerapkan rotasi refresh token dengan deteksi pemakaian ulang dan guard yang konsisten.",
    bukti: [
      {
        judul: "Alur refresh saat ini",
        isi: `POST /auth/refresh { refreshToken }
-> access token baru, refresh token yang sama tetap berlaku 30 hari
POST /auth/logout
-> 200 OK (tidak ada yang dicabut di server)`,
      },
      {
        judul: "Temuan akses",
        tabel: {
          kolom: ["Endpoint", "Guard", "Siswa bisa akses"],
          baris: [
            ["GET /laporan/keuangan", "Tidak ada", "Ya"],
            ["GET /siswa/:id/nilai", "JWT saja", "Nilai siswa lain juga bisa"],
            ["POST /auth/refresh", "-", "Token lama dipakai 14 kali"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Kenapa logout tidak berarti",
        soal: "Kenapa logout saat ini tidak mengakhiri sesi?",
        opsi: [
          {
            teks: "Refresh token stateless dan tidak dicatat server, jadi tidak ada yang bisa dicabut; token tetap sah sampai kedaluwarsa 30 hari.",
            benar: true,
            bahas: "JWT access token memang stateless dan berumur pendek, tetapi refresh token harus punya catatan server (ter-hash) agar bisa dicabut per sesi saat logout atau terindikasi bocor.",
          },
          {
            teks: "Logout harus menghapus access token dari database.",
            bahas: "Access token tidak disimpan; yang dicabut adalah refresh token/sesi di server.",
          },
          {
            teks: "Cookie sesi tidak dihapus browser.",
            bahas: "Menghapus cookie lokal tidak mencabut token yang sudah disalin pihak lain.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Rotasi refresh token yang benar",
        soal: "Urutkan alur rotasi refresh token dengan deteksi pemakaian ulang.",
        langkah: [
          "Simpan hash refresh token per sesi di database saat login",
          "Setiap refresh: verifikasi token, terbitkan access token baru dan refresh token baru, ganti hash tersimpan",
          "Bila token lama yang sudah diganti dipakai lagi, anggap bocor dan cabut seluruh sesi pengguna",
          "Logout menghapus catatan sesi sehingga refresh berikutnya ditolak",
        ],
        bahas: "Rotasi membuat setiap refresh token hanya sah sekali. Pemakaian ulang token lama adalah sinyal pencurian yang kuat, dan responsnya mencabut semua sesi.",
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Guard role untuk laporan",
        soal: "Tulis decorator pemakaian di controller: endpoint GET /laporan/keuangan hanya untuk role admin, memakai @UseGuards(JwtAuthGuard, RolesGuard) dan @Roles(\"admin\").",
        lang: "TypeScript",
        starter: `@Get("keuangan")
laporanKeuangan() {
  return this.laporanService.keuangan()
}`,
        checks: [
          { label: "UseGuards dengan JwtAuthGuard dan RolesGuard", pattern: "@UseGuards\\(\\s*JwtAuthGuard\\s*,\\s*RolesGuard\\s*\\)" },
          { label: "Roles admin", pattern: "@Roles\\(\\s*[\"']admin[\"']\\s*\\)" },
          { label: "Endpoint GET keuangan tetap ada", pattern: "@Get\\(\\s*[\"']keuangan[\"']\\s*\\)" },
        ],
        hint: "Tambahkan @UseGuards(JwtAuthGuard, RolesGuard) dan @Roles(\"admin\") di atas handler.",
        solusi: `@UseGuards(JwtAuthGuard, RolesGuard)
@Roles("admin")
@Get("keuangan")
laporanKeuangan() {
  return this.laporanService.keuangan()
}`,
        bahas: "Guard autentikasi memastikan siapa, RolesGuard memastikan boleh apa. Pasang sebagai guard global dengan pengecualian publik agar endpoint baru tidak lupa terlindungi.",
      },
    ],
    pembahasan: {
      akar: "Refresh token abadi tanpa catatan server membuat sesi tidak bisa dicabut, dan guard yang dipasang manual per endpoint mudah terlewat.",
      langkah: [
        "Refresh token ter-hash tersimpan per sesi, dirotasi setiap pemakaian, pemakaian ulang mencabut semua sesi.",
        "Logout dan ganti password mencabut sesi terkait.",
        "Guard JWT global dengan decorator @Public untuk endpoint terbuka; RolesGuard untuk otorisasi.",
        "Pemeriksaan kepemilikan data (siswa hanya melihat nilainya sendiri) di service.",
        "Audit log login, refresh mencurigakan, dan akses laporan keuangan.",
      ],
      hasil:
        "Token lama fiktif yang dipakai ulang memicu pencabutan sesi dan alert, logout benar-benar mengakhiri sesi, dan laporan keuangan menolak siswa dengan 403.",
      pelajaran: [
        "Refresh token adalah kredensial jangka panjang; perlakukan seperti password sesi.",
        "Rotasi plus deteksi reuse mengubah kebocoran diam menjadi sinyal yang terlihat.",
        "Keamanan default-tertutup (guard global) mengalahkan ingatan manusia per endpoint.",
      ],
    },
  },

  "nestjs-testing": {
    judul: "Test hijau, produksi merah: mock yang berbohong",
    org: "API pembayaran SPP fiktif di Semarang, NestJS + Jest",
    latar: [
      "Semua unit test hijau, tetapi di produksi pembayaran gagal karena kolom database berganti nama dan query Prisma tidak cocok. Unit test memock Prisma sepenuhnya, jadi tidak ada test yang pernah menyentuh skema sungguhan. Test e2e yang ada memakai database bersama tim, sehingga hasilnya bergantung data orang lain dan sering flaky.",
      "Coverage dilaporkan 92%, tetapi sebagian besar adalah test getter dan mock yang mengembalikan persis yang diharapkan test itu sendiri.",
    ],
    masalah:
      "Strategi test tidak seimbang: terlalu banyak mock, tidak ada test integrasi terisolasi. Kamu harus menyeimbangkannya.",
    bukti: [
      {
        judul: "Unit test pembayaran saat ini",
        isi: `const prismaMock = { pembayaran: { create: jest.fn().mockResolvedValue({ id: 1 }) } }
// test hanya membuktikan service memanggil mock yang dibuat test sendiri`,
      },
      {
        judul: "Kegagalan produksi",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Coverage", "92%"],
            ["Test integrasi database", "Tidak ada"],
            ["Database test e2e", "Bersama, data berubah oleh orang lain"],
            ["Penyebab insiden", "Kolom berganti nama, query tidak cocok dengan skema"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Batas mock",
        soal: "Kenapa unit test dengan mock Prisma penuh tidak menangkap insiden ini?",
        opsi: [
          {
            teks: "Mock menggantikan justru bagian yang berubah (skema dan query), sehingga test membuktikan asumsi test sendiri, bukan perilaku sistem sungguhan.",
            benar: true,
            bahas: "Mock tepat untuk dependensi luar dan logika murni. Kontrak dengan database harus dibuktikan test integrasi terhadap database sungguhan (atau container test).",
          },
          {
            teks: "Jest tidak bisa menguji kode async.",
            bahas: "Jest mendukung async penuh. Masalahnya strategi, bukan alat.",
          },
          {
            teks: "Coverage 92% seharusnya menjamin tidak ada bug.",
            bahas: "Coverage mengukur baris tersentuh, bukan kebenaran perilaku atau kontrak eksternal.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Menyeimbangkan piramida test",
        soal: "Urutkan langkah memperbaiki strategi test tim ini.",
        langkah: [
          "Pertahankan unit test untuk logika murni (hitung denda, validasi) tanpa mock berlebihan",
          "Tambahkan test integrasi service + Prisma terhadap database test terisolasi (container sekali pakai, migrasi dijalankan)",
          "Test e2e alur kritis (login, bayar, laporan) dengan data seed sendiri per test",
          "Jalankan semuanya di CI dengan database service container; test flaky diperlakukan sebagai bug",
        ],
        bahas: "Piramida yang sehat: banyak unit cepat, cukup integrasi untuk kontrak database, sedikit e2e untuk alur kritis. Isolasi data membuat semuanya deterministik.",
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Mock provider yang jujur",
        soal: "Tulis potongan TestingModule: daftarkan PembayaranService dengan provider PrismaService yang dimock memakai useValue berisi pembayaran.create jest.fn().",
        lang: "TypeScript",
        starter: `const moduleRef = await Test.createTestingModule({
  providers: [PembayaranService],
}).compile()`,
        checks: [
          { label: "Provider PrismaService dengan useValue", pattern: "provide\\s*:\\s*PrismaService[\\s\\S]*useValue" },
          { label: "Mock pembayaran.create jest.fn", pattern: "pembayaran\\s*:\\s*\\{\\s*create\\s*:\\s*jest\\.fn\\(\\)" },
          { label: "PembayaranService tetap terdaftar", pattern: "providers\\s*:\\s*\\[[\\s\\S]*PembayaranService" },
        ],
        hint: "providers: [PembayaranService, { provide: PrismaService, useValue: { pembayaran: { create: jest.fn() } } }].",
        solusi: `const moduleRef = await Test.createTestingModule({
  providers: [
    PembayaranService,
    {
      provide: PrismaService,
      useValue: { pembayaran: { create: jest.fn() } },
    },
  ],
}).compile()`,
        bahas: "Mock provider tetap berguna untuk unit test logika service. Yang ditambahkan adalah test integrasi terpisah yang membuktikan query cocok dengan skema sungguhan.",
      },
    ],
    pembahasan: {
      akar: "Mock menggantikan kontrak yang paling berisiko berubah, database test bersama membuat e2e flaky, dan coverage tinggi memberi rasa aman palsu.",
      langkah: [
        "Unit test fokus logika murni dan cabang keputusan.",
        "Test integrasi Prisma terhadap database container terisolasi dengan migrasi sungguhan.",
        "E2E supertest untuk alur kritis dengan seed per test dan pembersihan otomatis.",
        "CI menjalankan unit + integrasi + e2e; kegagalan flaky diselidiki, bukan di-retry membabi buta.",
        "Coverage dibaca sebagai peta area belum teruji, bukan target.",
      ],
      hasil:
        "Perubahan kolom berikutnya fiktif gagal di test integrasi CI sebelum rilis, dan suite e2e stabil karena data terisolasi.",
      pelajaran: [
        "Mock di batas yang salah mengubah test menjadi cermin asumsi sendiri.",
        "Kontrak database hanya terbukti oleh database sungguhan.",
        "Isolasi data adalah syarat test yang bisa dipercaya.",
      ],
    },
  },

  "nestjs-arsitektur": {
    judul: "Circular dependency dan module yang saling mengunci",
    org: "Platform kursus fiktif di Jakarta, NestJS",
    latar: [
      "Module Pengguna mengimpor Module Kursus untuk menghitung progres, Module Kursus mengimpor Module Pengguna untuk data instruktur. Aplikasi gagal start dengan error circular dependency, dan solusi sementara forwardRef ditambahkan di mana-mana sampai tidak ada yang paham arah dependensinya.",
      "Interceptor logging juga mencatat body request utuh, termasuk password saat login, ke file log.",
    ],
    masalah:
      "Batas module tidak jelas dan logging membocorkan rahasia. Kamu harus menata ulang arah dependensi dan menyensor log.",
    bukti: [
      {
        judul: "Error saat start",
        isi: `Error: Nest can't resolve dependencies of the PenggunaService (?).
Circular dependency detected: PenggunaModule -> KursusModule -> PenggunaModule`,
      },
      {
        judul: "Log yang bocor",
        isi: `POST /auth/login body={ "email": "a@contoh.id", "password": "rahasia123" }`,
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · forwardRef bukan arsitektur",
        soal: "Kenapa menambah forwardRef di semua tempat bukan perbaikan yang benar?",
        opsi: [
          {
            teks: "forwardRef hanya menunda resolusi; siklus dependensi tetap ada dan batas module tetap kabur, sehingga perubahan berikutnya makin sulit.",
            benar: true,
            bahas: "Siklus menandakan tanggung jawab yang tercampur. Perbaikannya mengekstrak bagian bersama ke module ketiga atau membalik arah dependensi dengan event/interface, bukan menambal resolusi.",
          },
          {
            teks: "forwardRef memperlambat startup secara signifikan.",
            bahas: "Dampak performanya kecil. Masalahnya desain yang disembunyikan.",
          },
          {
            teks: "NestJS melarang forwardRef di produksi.",
            bahas: "Tidak dilarang, tetapi dokumentasi pun menyarankan menghindari siklus sebisa mungkin.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Memutus siklus dependensi",
        soal: "Urutkan langkah memutus siklus Pengguna dan Kursus.",
        langkah: [
          "Petakan siapa butuh apa: progres kursus dan data instruktur adalah kebutuhan berbeda",
          "Ekstrak layanan bersama (misalnya ProgresModule) yang tidak bergantung pada keduanya",
          "Balik satu arah dependensi memakai event (EventEmitter) untuk notifikasi penyelesaian kursus",
          "Hapus forwardRef satu per satu sambil menjalankan test sampai aplikasi start bersih",
        ],
        bahas: "Siklus diputus dengan memindahkan tanggung jawab bersama ke bawah dan mengganti panggilan langsung menjadi event untuk efek samping. Hasilnya graf dependensi satu arah yang bisa digambar.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Password di log",
        soal: "Perbaikan benar untuk interceptor logging yang mencatat body utuh?",
        opsi: [
          {
            teks: "Sensor field sensitif (password, token, authorization) sebelum dicatat, dan catat metadata saja: method, path, status, durasi, request ID.",
            benar: true,
            bahas: "Log adalah data sensitif yang sering tersebar ke banyak sistem. Redaksi di sumbernya dan logging metadata memberi kemampuan diagnosis tanpa membocorkan kredensial.",
          },
          {
            teks: "Batasi akses file log hanya untuk admin.",
            bahas: "Perlu, tetapi tidak cukup: log tetap berisi rahasia yang bisa bocor lewat backup dan agregator.",
          },
          {
            teks: "Hash password sebelum dicatat agar tidak terbaca.",
            bahas: "Tidak ada alasan mencatat password dalam bentuk apa pun.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Batas module mengikuti tabel database, bukan tanggung jawab bisnis, sehingga module saling membutuhkan. Logging tanpa redaksi membocorkan kredensial.",
      langkah: [
        "Ekstrak module bersama dan gunakan event untuk efek samping antar-domain.",
        "Aturan arah dependensi digambar dan dijaga di code review; forwardRef baru harus beralasan tertulis.",
        "Interceptor logging mencatat metadata terstruktur dengan redaksi field sensitif.",
        "Rotasi dan batasi retensi log lama yang mengandung password; paksa ganti password akun yang tercatat.",
        "Test start aplikasi dan test arsitektur sederhana di CI.",
      ],
      hasil:
        "Aplikasi fiktif start tanpa forwardRef, log bersih dari password, dan fitur progres baru ditambahkan tanpa menyentuh module pengguna.",
      pelajaran: [
        "Circular dependency adalah sinyal desain, bukan sekadar error konfigurasi.",
        "Event memutus kopling untuk efek samping; panggilan langsung untuk kebutuhan data inti.",
        "Log harus dirancang seperti data sensitif: redaksi sejak sumbernya.",
      ],
    },
  },

  "nestjs-proyek-akhir": {
    judul: "Klik ganda checkout membuat pesanan dan tagihan ganda",
    org: "Toko batik fiktif di Pekalongan, NestJS + Prisma",
    latar: [
      "Pembeli yang koneksinya lambat menekan tombol Bayar beberapa kali. Setiap klik membuat pesanan baru dan tagihan pembayaran baru; sebagian pembeli membayar dua kali untuk barang yang sama dan meminta refund. Retry otomatis dari aplikasi mobile saat timeout memperparah keadaan.",
      "Endpoint checkout tidak punya idempotency key, dan pembuatan pesanan serta tagihan tidak dibungkus transaksi dengan pemeriksaan duplikat.",
    ],
    masalah:
      "Operasi checkout tidak idempotent. Kamu harus membuatnya aman diulang dari sisi client maupun server.",
    bukti: [
      {
        judul: "Log checkout satu pembeli",
        isi: `10.02.11 POST /checkout user=881 -> pesanan 501, tagihan A
10.02.13 POST /checkout user=881 -> pesanan 502, tagihan B
10.02.19 POST /checkout user=881 (retry mobile) -> pesanan 503, tagihan C`,
      },
      {
        judul: "Dampak sepekan",
        tabel: {
          kolom: ["Hal", "Nilai"],
          baris: [
            ["Pesanan ganda", "63"],
            ["Pembayaran ganda terkonfirmasi", "11"],
            ["Refund manual", "11, rata-rata 3 hari kerja"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Kenapa menonaktifkan tombol tidak cukup",
        soal: "Frontend sudah menonaktifkan tombol setelah klik. Kenapa pesanan ganda masih terjadi?",
        opsi: [
          {
            teks: "Retry jaringan, aplikasi mobile, dan klik dari perangkat lain tetap bisa mengirim request yang sama; jaminan idempotency harus di server.",
            benar: true,
            bahas: "Menonaktifkan tombol mengurangi, bukan menjamin. Server adalah satu-satunya pihak yang melihat semua percobaan dan bisa menolak duplikat secara otoritatif.",
          },
          {
            teks: "Tombol yang dinonaktifkan tetap mengirim request di latar belakang.",
            bahas: "Tidak. Duplikat datang dari jalur lain: retry dan perangkat berbeda.",
          },
          {
            teks: "Database membuat pesanan sendiri saat koneksi lambat.",
            bahas: "Tidak. Setiap pesanan berasal dari request yang benar-benar diterima server.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Desain idempotency checkout",
        soal: "Urutkan langkah membuat checkout idempotent.",
        langkah: [
          "Client membuat Idempotency-Key unik per niat checkout dan mengirimkannya di header",
          "Server menyimpan key beserta hasil checkout dalam transaksi yang sama dengan pembuatan pesanan",
          "Request ulang dengan key sama mengembalikan hasil pertama, bukan membuat pesanan baru",
          "Key kedaluwarsa setelah masa wajar (misalnya 24 jam) dan konflik key dengan body berbeda ditolak",
        ],
        bahas: "Idempotency key mengubah pengulangan yang tak terhindarkan menjadi operasi yang aman. Menyimpan key dan hasil dalam transaksi yang sama menutup celah balapan antar-request bersamaan, dibantu unique constraint.",
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Pemeriksaan key di service",
        soal: "Tulis potongan service: cari pesanan berdasarkan idempotencyKey, kembalikan yang ada bila ditemukan, selain itu buat pesanan baru dengan key tersebut.",
        lang: "TypeScript",
        starter: `async checkout(userId: number, key: string, dto: CheckoutDto) {
  return this.prisma.pesanan.create({ data: { userId, ...dto } })
}`,
        checks: [
          { label: "Mencari berdasarkan idempotencyKey", pattern: "findUnique\\(\\{[\\s\\S]*idempotencyKey" },
          { label: "Mengembalikan pesanan yang sudah ada", pattern: "if\\s*\\(\\s*\\w+\\s*\\)\\s*return" },
          { label: "Membuat pesanan dengan idempotencyKey", pattern: "create\\(\\{[\\s\\S]*idempotencyKey\\s*:\\s*key" },
        ],
        hint: "const ada = await this.prisma.pesanan.findUnique({ where: { idempotencyKey: key } }); if (ada) return ada; lalu create dengan idempotencyKey: key.",
        solusi: `async checkout(userId: number, key: string, dto: CheckoutDto) {
  const ada = await this.prisma.pesanan.findUnique({
    where: { idempotencyKey: key },
  })
  if (ada) return ada
  return this.prisma.pesanan.create({
    data: { userId, idempotencyKey: key, ...dto },
  })
}`,
        bahas: "Unique constraint pada idempotencyKey di database adalah penjaga terakhir saat dua request bersamaan sama-sama belum menemukan pesanan; yang kalah balapan membaca hasil pemenang.",
      },
    ],
    pembahasan: {
      akar: "Checkout adalah operasi yang tidak aman diulang, padahal pengulangan dari klik, retry, dan jaringan lambat adalah hal normal. Tidak ada identitas niat checkout yang bisa dikenali server.",
      langkah: [
        "Idempotency-Key dari client per niat checkout, disimpan dengan unique constraint.",
        "Pembuatan pesanan, pengurangan stok, dan tagihan dalam satu transaksi.",
        "Request ulang mengembalikan hasil pertama; key sama dengan body berbeda ditolak 422.",
        "Webhook pembayaran juga idempotent berdasarkan ID transaksi penyedia.",
        "Uji checkout bersamaan dengan key sama dan berbeda di staging.",
      ],
      hasil:
        "Pesanan ganda fiktif turun ke nol; retry mobile kini mengembalikan pesanan yang sama, dan refund manual berhenti.",
      pelajaran: [
        "Idempotency adalah fitur server untuk operasi uang, bukan hiasan frontend.",
        "Unique constraint database menutup balapan yang tidak bisa ditutup pemeriksaan aplikasi saja.",
        "Webhook dan retry adalah pengulangan yang sama; perlakukan dengan pola yang sama.",
      ],
    },
  },

  "database-lanjutan-redis": {
    judul: "Harga promo basi dan cache stampede jam 12.00",
    org: "E-commerce kebutuhan dapur fiktif di Tangerang, PostgreSQL + Redis",
    latar: [
      "Halaman produk di-cache di Redis selama 1 jam. Saat promo dimulai, harga di database berubah tetapi halaman tetap menampilkan harga lama sampai cache kedaluwarsa; pembeli membayar harga berbeda dari yang ditampilkan. Tepat saat cache kedaluwarsa di jam sibuk, ribuan request bersamaan menghantam database untuk produk yang sama dan database tumbang beberapa menit.",
      "Tidak ada invalidasi cache saat harga diubah, dan tidak ada perlindungan stampede.",
    ],
    masalah:
      "Cache tanpa invalidasi dan tanpa perlindungan kedaluwarsa massal. Kamu harus memperbaiki pola cache-aside-nya.",
    bukti: [
      {
        judul: "Kejadian hari promo",
        tabel: {
          kolom: ["Waktu", "Kejadian"],
          baris: [
            ["11.55", "Harga promo ditulis ke database"],
            ["12.00-12.47", "Halaman menampilkan harga lama dari cache"],
            ["12.47", "Cache kedaluwarsa, ±4.000 request bersamaan ke database"],
            ["12.47-12.53", "Database CPU 100%, halaman produk error"],
          ],
        },
      },
      {
        judul: "Kode cache saat ini",
        isi: `const cached = await redis.get("produk:" + id)
if (cached) return JSON.parse(cached)
const produk = await db.produk(id)
await redis.set("produk:" + id, JSON.stringify(produk), "EX", 3600)
return produk
// update harga tidak menyentuh Redis sama sekali`,
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Harga basi",
        soal: "Kenapa harga lama tampil hampir sejam setelah promo dimulai?",
        opsi: [
          {
            teks: "Cache-aside tanpa invalidasi: penulisan harga tidak menghapus atau memperbarui cache, jadi data lama hidup sampai TTL habis.",
            benar: true,
            bahas: "TTL adalah batas kebasian maksimum, bukan strategi kesegaran. Setiap penulisan yang mengubah data ter-cache harus menginvalidasi kuncinya.",
          },
          {
            teks: "Redis menyimpan data secara permanen dan tidak bisa diubah.",
            bahas: "Redis bisa menghapus dan menimpa kunci kapan pun; aplikasinya yang tidak melakukannya.",
          },
          {
            teks: "Database menolak harga promo sampai cache habis.",
            bahas: "Database sudah berubah sejak 11.55; yang basi adalah salinan di cache.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Database tumbang saat cache kedaluwarsa",
        soal: "Fenomena ribuan request bersamaan mengisi ulang cache yang sama disebut apa dan bagaimana melawannya?",
        opsi: [
          {
            teks: "Cache stampede; lawan dengan lock pengisian tunggal, TTL acak (jitter), dan stale-while-revalidate.",
            benar: true,
            bahas: "Saat kunci kedaluwarsa, semua request merasa harus mengisi ulang. Satu pengisi dengan lock, sisanya menunggu atau memakai data basi sesaat, plus jitter agar kunci tidak kedaluwarsa serentak.",
          },
          {
            teks: "Cache poisoning; lawan dengan mengenkripsi Redis.",
            bahas: "Poisoning adalah data berbahaya yang masuk cache, bukan lonjakan pengisian ulang.",
          },
          {
            teks: "Thundering herd di load balancer; lawan dengan menambah server aplikasi.",
            bahas: "Menambah aplikasi justru menambah request ke database. Perlindungannya di pola cache.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Invalidasi saat harga berubah",
        soal: "Tulis fungsi updateHarga yang memperbarui harga di database lalu menghapus kunci cache produk terkait dari Redis.",
        lang: "TypeScript",
        starter: `async function updateHarga(id: number, harga: number) {
  await db.updateHarga(id, harga)
}`,
        checks: [
          { label: "Memperbarui database", pattern: "db\\.updateHarga\\(\\s*id\\s*,\\s*harga\\s*\\)" },
          { label: "Menghapus kunci cache produk dari Redis", pattern: "redis\\.del\\(\\s*[\"'`]produk:[\"'`]" },
        ],
        hint: "Setelah db.updateHarga, await redis.del(\"produk:\" + id). Request berikutnya mengisi cache dengan harga baru.",
        solusi: `async function updateHarga(id: number, harga: number) {
  await db.updateHarga(id, harga)
  await redis.del("produk:" + id)
}`,
        bahas: "Menghapus (bukan menimpa) adalah pola invalidasi cache-aside yang aman: pengisian berikutnya membaca nilai terbaru dari database, dan tidak ada balapan menulis nilai lama di atas nilai baru.",
      },
    ],
    pembahasan: {
      akar: "Cache diperlakukan sebagai penyimpanan kedua tanpa strategi invalidasi, TTL seragam membuat kedaluwarsa massal, dan tidak ada perlindungan stampede.",
      langkah: [
        "Invalidasi kunci cache pada setiap penulisan harga/produk (hapus kunci setelah commit).",
        "TTL dengan jitter acak agar kunci populer tidak kedaluwarsa bersamaan.",
        "Lock pengisian tunggal per kunci dan stale-while-revalidate untuk produk populer.",
        "Pisahkan data yang boleh basi (deskripsi) dari yang tidak (harga saat checkout selalu dibaca dari database).",
        "Pantau hit rate, latensi database, dan alert stampede.",
      ],
      hasil:
        "Promo berikutnya fiktif tampil tepat waktu, kedaluwarsa cache tidak lagi menjatuhkan database, dan keluhan harga berbeda berhenti.",
      pelajaran: [
        "Cache tanpa invalidasi adalah data basi yang dijadwalkan.",
        "TTL seragam menciptakan stampede terjadwal; jitter menyebarkannya.",
        "Keputusan akhir soal uang selalu membaca sumber kebenaran, bukan cache.",
      ],
    },
  },

  "docker-dari-nol": {
    judul: "Container jalan di laptop, mati di server",
    org: "Aplikasi absensi fiktif di Cirebon, Docker",
    latar: [
      "Aplikasi berjalan mulus di laptop pengembang dengan docker compose, tetapi di server container langsung exit. Log menunjukkan koneksi database ditolak ke localhost, dan image berukuran 1,8 GB karena berisi seluruh toolchain build dan node_modules pengembangan. Container juga berjalan sebagai root.",
      "Di laptop, database berjalan di host dan kebetulan bisa dijangkau; di server, localhost di dalam container adalah container itu sendiri.",
    ],
    masalah:
      "Asumsi lingkungan laptop terbawa ke image dan konfigurasi. Kamu harus membuat image ramping, non-root, dan konfigurasi lewat environment.",
    bukti: [
      {
        judul: "Log container di server",
        isi: `app-1  | Error: connect ECONNREFUSED 127.0.0.1:5432
app-1  | DATABASE_URL=postgres://app:rahasia@localhost:5432/absensi
app-1 exited with code 1`,
      },
      {
        judul: "Dockerfile saat ini",
        isi: `FROM node:22
WORKDIR /app
COPY . .
RUN npm install
CMD ["npm", "run", "dev"]
# image 1,8 GB, berjalan sebagai root, mode dev di produksi`,
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Kenapa localhost menolak",
        soal: "Kenapa koneksi ke localhost:5432 gagal di dalam container server?",
        opsi: [
          {
            teks: "Localhost di dalam container menunjuk container itu sendiri, bukan host atau container database; gunakan nama service Compose (misalnya db) sebagai hostname.",
            benar: true,
            bahas: "Setiap container punya namespace jaringan sendiri. Di jaringan Compose, service saling memanggil dengan nama service-nya. Di laptop kebetulan database di host terjangkau lewat konfigurasi lain.",
          },
          {
            teks: "PostgreSQL menolak koneksi dari Docker secara default.",
            bahas: "PostgreSQL menerima koneksi jaringan sesuai konfigurasinya; alamat tujuannya yang salah.",
          },
          {
            teks: "Port 5432 harus dibuka ke internet agar container bisa mengaksesnya.",
            bahas: "Membuka database ke internet adalah kesalahan keamanan. Komunikasi antar-container cukup di jaringan internal Compose.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Image 1,8 GB dan root",
        soal: "Perbaikan benar untuk image besar yang berjalan sebagai root?",
        opsi: [
          {
            teks: "Multi-stage build: tahap build memasang dependensi dan mengompilasi, tahap akhir hanya menyalin hasil dan dependensi produksi, berjalan sebagai user non-root.",
            benar: true,
            bahas: "Image akhir kecil, permukaan serangan sempit, dan proses tidak punya hak root di container. .dockerignore juga mencegah node_modules dan .env ikut tersalin.",
          },
          {
            teks: "Kompres image menjadi file zip sebelum dikirim ke server.",
            bahas: "Tidak mengubah isi, ukuran jalan, maupun hak root proses.",
          },
          {
            teks: "Jalankan sebagai root agar tidak ada error permission.",
            bahas: "Itu menukar kenyamanan dengan risiko: celah aplikasi menjadi akses root container.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Dockerfile produksi",
        soal: "Tulis Dockerfile multi-stage Node: tahap build (npm ci dan npm run build), tahap akhir menyalin dist dan node_modules produksi, USER node, EXPOSE 3000, CMD menjalankan dist/index.js.",
        lang: "Dockerfile",
        starter: `FROM node:22
WORKDIR /app
COPY . .
RUN npm install
CMD ["npm", "run", "dev"]`,
        checks: [
          { label: "Dua tahap FROM (multi-stage)", pattern: "FROM[\\s\\S]*AS\\s+build[\\s\\S]*FROM", flags: "i" },
          { label: "npm ci di tahap build", pattern: "npm\\s+ci" },
          { label: "Menyalin hasil dari tahap build", pattern: "COPY\\s+--from=build", flags: "i" },
          { label: "USER node (non-root)", pattern: "^USER\\s+node", flags: "im" },
          { label: "CMD menjalankan hasil build, bukan dev", pattern: "CMD\\s*\\[\\s*\"node\"\\s*,\\s*\"dist/index\\.js\"\\s*\\]" },
        ],
        hint: "FROM node:22-alpine AS build ... RUN npm ci && npm run build, lalu FROM node:22-alpine, COPY --from=build, USER node, CMD [\"node\", \"dist/index.js\"].",
        solusi: `FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./package.json
USER node
EXPOSE 3000
CMD ["node", "dist/index.js"]`,
        bahas: "Image akhir hanya berisi runtime dan hasil build, berjalan non-root, dan konfigurasi seperti DATABASE_URL datang dari environment Compose dengan hostname service db.",
      },
    ],
    pembahasan: {
      akar: "Image dan konfigurasi membawa asumsi laptop: database di localhost, mode dev, toolchain penuh, dan root. Di server semua asumsi itu runtuh.",
      langkah: [
        "DATABASE_URL memakai nama service Compose (db) dan rahasia dari environment/secret, bukan dibakar ke image.",
        "Multi-stage build, .dockerignore, dependensi produksi saja, USER non-root.",
        "Healthcheck aplikasi dan depends_on dengan condition service_healthy untuk database.",
        "Volume bernama untuk data database, bukan bind mount folder laptop.",
        "Uji image yang sama persis di staging sebelum produksi (build once, run anywhere).",
      ],
      hasil:
        "Image fiktif menyusut dari 1,8 GB menjadi sekitar 180 MB, container start bersih di server, dan deploy berikutnya memakai image yang sama dengan yang diuji.",
      pelajaran: [
        "Localhost selalu berarti mesin/container itu sendiri; jaringan container punya namanya sendiri.",
        "Image produksi adalah artefak ramping non-root, bukan salinan folder pengembangan.",
        "Konfigurasi dan rahasia datang dari environment, tidak pernah dari dalam image.",
      ],
    },
  },

  "cicd-github-actions": {
    judul: "Pipeline merah terus, secret hampir bocor di log",
    org: "Tim produk fiktif di Bandung, GitHub Actions",
    latar: [
      "Pipeline CI gagal hampir setiap hari: test integrasi butuh PostgreSQL tetapi runner tidak menyediakannya, sehingga test di-skip diam-diam di lokal dan gagal di CI. Seorang anggota men-debug dengan mencetak environment ke log, nyaris membocorkan token deploy. Deploy ke produksi juga berjalan otomatis dari branch apa pun yang di-push.",
      "Tidak ada cache dependensi, sehingga pipeline butuh 14 menit dan tim berhenti menunggu hasilnya.",
    ],
    masalah:
      "CI tidak mencerminkan lingkungan sungguhan, rahasia terancam, dan gerbang deploy tidak ada. Kamu harus menata pipeline-nya.",
    bukti: [
      {
        judul: "Workflow saat ini (ringkas)",
        isi: `on: [push]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm test        # butuh PostgreSQL, tidak disediakan
      - run: env             # debug: mencetak semua environment
      - run: ./deploy.sh     # jalan dari branch mana pun`,
      },
      {
        judul: "Statistik pipeline",
        tabel: {
          kolom: ["Hal", "Nilai"],
          baris: [
            ["Durasi rata-rata", "14 menit"],
            ["Kegagalan karena database tidak ada", "±60% run"],
            ["Deploy dari branch fitur", "2 kali tidak sengaja"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Test integrasi butuh database",
        soal: "Cara benar menyediakan PostgreSQL untuk test di GitHub Actions?",
        opsi: [
          {
            teks: "Service container PostgreSQL di job yang sama, dengan health check, dan DATABASE_URL menunjuk ke service itu.",
            benar: true,
            bahas: "Service container adalah pola resmi Actions untuk dependensi test. Health check memastikan database siap sebelum test berjalan, menghilangkan kegagalan acak.",
          },
          {
            teks: "Arahkan test CI ke database produksi agar datanya nyata.",
            bahas: "Sangat berbahaya: test bisa mengubah atau menghapus data produksi.",
          },
          {
            teks: "Skip test integrasi di CI, cukup jalankan di laptop.",
            bahas: "Itulah keadaan sekarang yang membuat CI tidak dipercaya. Test yang tidak jalan di CI tidak melindungi apa pun.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Mencetak environment ke log",
        soal: "Kenapa langkah run: env berbahaya meski GitHub menyamarkan secret?",
        opsi: [
          {
            teks: "Penyamaran hanya untuk nilai secret yang persis terdaftar; token turunan, URL berisi password, dan nilai yang diubah bentuknya bisa lolos dan log tersimpan serta bisa diunduh.",
            benar: true,
            bahas: "Masking adalah jaring pengaman, bukan izin mencetak rahasia. Log CI adalah artefak yang beredar; rahasia tidak boleh masuk ke sana sejak awal.",
          },
          {
            teks: "env memperlambat pipeline secara signifikan.",
            bahas: "Dampaknya sepele dibanding risiko kebocoran kredensial.",
          },
          {
            teks: "GitHub melarang perintah env di workflow.",
            bahas: "Tidak dilarang secara teknis; tanggung jawabnya ada di penulis workflow.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Job test dengan service PostgreSQL",
        soal: "Tulis potongan YAML job test: runs-on ubuntu-latest, service postgres dengan image postgres:16, env POSTGRES_PASSWORD, ports 5432, dan options health check pg_isready.",
        lang: "YAML",
        starter: `jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: npm test`,
        checks: [
          { label: "Service postgres dengan image postgres:16", pattern: "services:[\\s\\S]*postgres:[\\s\\S]*image:\\s*postgres:16" },
          { label: "POSTGRES_PASSWORD terisi", pattern: "POSTGRES_PASSWORD:\\s*\\S+" },
          { label: "Ports 5432:5432", pattern: "5432:5432" },
          { label: "Health check pg_isready", pattern: "pg_isready" },
        ],
        hint: "services: postgres: image: postgres:16, env: POSTGRES_PASSWORD: test, ports: [\"5432:5432\"], options: --health-cmd pg_isready --health-interval 5s --health-timeout 5s --health-retries 5.",
        solusi: `jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_PASSWORD: test
        ports:
          - 5432:5432
        options: >-
          --health-cmd pg_isready
          --health-interval 5s
          --health-timeout 5s
          --health-retries 5
    steps:
      - uses: actions/checkout@v4
      - run: npm ci
      - run: npm test
        env:
          DATABASE_URL: postgres://postgres:test@localhost:5432/postgres`,
        bahas: "Test integrasi kini berjalan terhadap PostgreSQL sungguhan yang siap pakai, sama seperti di lokal, tanpa menyentuh data produksi.",
      },
    ],
    pembahasan: {
      akar: "Pipeline tidak menyediakan dependensi test, tidak punya gerbang branch untuk deploy, dan debugging mencetak environment berisiko membocorkan rahasia.",
      langkah: [
        "Service container PostgreSQL dengan health check untuk test integrasi.",
        "Hapus langkah cetak environment; secret hanya lewat secrets context dan tidak pernah di-echo.",
        "Deploy hanya dari main setelah test hijau, dengan environment protection dan persetujuan manual untuk produksi.",
        "Cache dependensi (setup-node cache npm) dan matrix seperlunya agar pipeline cepat.",
        "Pin versi action dan beri permissions minimum pada GITHUB_TOKEN.",
      ],
      hasil:
        "Pipeline fiktif turun dari 14 menjadi sekitar 5 menit, kegagalan database hilang, dan deploy tidak sengaja dari branch fitur berhenti.",
      pelajaran: [
        "CI harus mencerminkan lingkungan sungguhan, termasuk database test-nya.",
        "Secret tidak pernah dicetak; masking bukan perlindungan yang cukup.",
        "Deploy adalah gerbang dengan syarat, bukan efek samping setiap push.",
      ],
    },
  },

  "deploy-observability": {
    judul: "Error naik setelah deploy, tidak ada yang tahu",
    org: "Aplikasi pemesanan fiktif di Surabaya",
    latar: [
      "Deploy Jumat sore mengubah query daftar pesanan. Error 500 naik dari 0,1% menjadi 12%, tetapi tim baru tahu Senin pagi dari keluhan pelanggan. Log aplikasi berupa teks bebas tanpa request ID, tidak ada metrik, dan tidak ada alert. Rollback pun ragu dilakukan karena migrasi database sudah berjalan dan tidak jelas kompatibilitasnya.",
      "Tidak ada dashboard yang menunjukkan rate, error, dan durasi (RED) per endpoint.",
    ],
    masalah:
      "Deploy tanpa observability adalah terbang buta. Kamu harus mengurutkan respons insiden dan memasang sinyal yang benar.",
    bukti: [
      {
        judul: "Yang terlihat Senin pagi",
        tabel: {
          kolom: ["Sinyal", "Kondisi"],
          baris: [
            ["Error 500", "12% sejak Jumat 17.20, tanpa alert"],
            ["Log", "Teks bebas, tanpa request ID, sulit ditelusuri"],
            ["Metrik", "Tidak ada dashboard rate/error/duration"],
            ["Migrasi", "Kolom baru NOT NULL tanpa default, versi lama tidak kompatibel"],
          ],
        },
      },
      {
        judul: "Contoh log saat ini",
        isi: `error query gagal
error query gagal
request selesai
error query gagal`,
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Urutan respons insiden deploy",
        soal: "Urutkan langkah menghadapi error 12% setelah deploy ini.",
        langkah: [
          "Hentikan dampak: rollback aplikasi ke versi sebelumnya bila kompatibel, atau matikan fitur bermasalah lewat feature flag",
          "Komunikasikan status ke tim dan pelanggan terdampak",
          "Telusuri penyebab dengan log dan metrik per endpoint sejak waktu deploy",
          "Perbaiki, tambahkan alert dan dashboard, lalu tulis postmortem tanpa menyalahkan individu",
        ],
        bahas: "Menghentikan dampak mendahului mencari akar. Komunikasi berjalan bersamaan. Perbaikan sistemik (alert, dashboard, migrasi kompatibel) memastikan insiden yang sama terdeteksi dalam menit, bukan hari.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Migrasi yang memutus rollback",
        soal: "Kenapa kolom NOT NULL tanpa default membuat rollback berbahaya, dan pola apa yang benar?",
        opsi: [
          {
            teks: "Versi lama tidak mengisi kolom itu sehingga insert gagal; pola expand-contract: tambah kolom nullable/default dulu, deploy kode yang mengisinya, baru ketatkan constraint belakangan.",
            benar: true,
            bahas: "Expand-contract membuat skema kompatibel dengan dua versi aplikasi sekaligus, sehingga deploy dan rollback sama-sama aman. Ini syarat deploy tanpa downtime.",
          },
          {
            teks: "Rollback selalu aman karena database ikut kembali ke keadaan lama.",
            bahas: "Migrasi database tidak otomatis ikut rollback bersama aplikasi; data baru juga bisa hilang.",
          },
          {
            teks: "Cukup deploy ulang versi baru sampai error hilang.",
            bahas: "Tanpa diagnosis dan sinyal, deploy ulang adalah perjudian di atas insiden.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Sinyal yang harus dialertkan",
        soal: "Alert pertama yang paling bernilai untuk layanan ini?",
        opsi: [
          {
            teks: "Tingkat error dan latensi per endpoint (RED) melewati ambang selama beberapa menit, dikirim ke kanal on-call.",
            benar: true,
            bahas: "Alert berbasis gejala pengguna (error dan latensi) menangkap insiden apa pun penyebabnya. Metrik CPU saja tidak memberi tahu pengguna sedang gagal.",
          },
          {
            teks: "CPU server di atas 90%.",
            bahas: "Berguna sebagai sinyal pendukung, tetapi error bisa naik saat CPU santai, seperti insiden ini.",
          },
          {
            teks: "Jumlah baris log error per hari.",
            bahas: "Terlalu lambat dan tanpa konteks endpoint; insiden Jumat baru terlihat Senin, persis masalahnya.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Tidak ada metrik, alert, dan log terstruktur, sehingga kenaikan error tidak terlihat; migrasi yang tidak kompatibel membuat rollback pun berisiko.",
      langkah: [
        "Log terstruktur JSON dengan request ID, endpoint, status, durasi; tanpa data sensitif.",
        "Metrik RED per endpoint (Prometheus) dan dashboard Grafana yang dibuka saat deploy.",
        "Alert tingkat error dan latensi ke on-call dengan runbook singkat.",
        "Migrasi expand-contract agar dua versi aplikasi kompatibel dengan skema yang sama.",
        "Deploy bertahap (canary/feature flag) dan postmortem tanpa menyalahkan individu.",
      ],
      hasil:
        "Deploy bermasalah berikutnya fiktif terdeteksi alert dalam 3 menit dan di-rollback sebelum keluhan pelanggan masuk.",
      pelajaran: [
        "Observability adalah syarat deploy, bukan pekerjaan setelah insiden.",
        "Alert pada gejala pengguna, bukan hanya penyebab yang dibayangkan.",
        "Skema database harus kompatibel dengan versi aplikasi sebelum dan sesudah deploy.",
      ],
    },
  },

  "microservices-queue": {
    judul: "Antrean email menumpuk dan pesan beracun memblokir semua",
    org: "Platform pendaftaran kursus fiktif di Jakarta, RabbitMQ",
    latar: [
      "Email konfirmasi dikirim lewat antrean RabbitMQ. Satu pesan dengan alamat email rusak membuat consumer error dan me-requeue pesan yang sama tanpa batas; pesan itu berputar ribuan kali, menghabiskan CPU, dan email lain tertunda berjam-jam. Saat consumer restart, sebagian pesan hilang karena ack dikirim sebelum email benar-benar terkirim.",
      "Tidak ada dead letter queue, tidak ada batas retry, dan tidak ada idempotency pada pengiriman.",
    ],
    masalah:
      "Pola ack, retry, dan DLQ tidak dirancang. Kamu harus memperbaikinya agar satu pesan rusak tidak menjatuhkan seluruh antrean.",
    bukti: [
      {
        judul: "Log consumer",
        isi: `10.01 pesan id=881 email="bukan-email" gagal: alamat tidak valid, requeue
10.01 pesan id=881 gagal lagi, requeue
... (pesan yang sama 12.400 kali dalam sejam)
antrean email: 38.000 pesan menunggu`,
      },
      {
        judul: "Kode consumer saat ini",
        isi: `channel.consume("email", async (msg) => {
  channel.ack(msg) // ack sebelum kerja selesai
  await kirimEmail(JSON.parse(msg.content.toString()))
})`,
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Pesan beracun",
        soal: "Kenapa satu email rusak bisa memblokir 38.000 email lain?",
        opsi: [
          {
            teks: "Pesan gagal selalu di-requeue tanpa batas dan tanpa DLQ, sehingga consumer menghabiskan waktunya mengulang pesan yang tidak akan pernah berhasil.",
            benar: true,
            bahas: "Pesan beracun (poison message) butuh batas retry dan dead letter queue: setelah beberapa percobaan dengan jeda, pesan diparkir untuk diperiksa manusia dan antrean utama mengalir lagi.",
          },
          {
            teks: "RabbitMQ berhenti mengirim pesan baru bila ada satu pesan gagal.",
            bahas: "Broker tetap mengirim; consumer-lah yang sibuk berputar pada pesan yang sama.",
          },
          {
            teks: "Alamat email rusak merusak seluruh antrean di broker.",
            bahas: "Isi pesan tidak merusak broker. Pola penanganan error consumer yang bermasalah.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Ack sebelum kerja selesai",
        soal: "Apa akibat ack dikirim sebelum email terkirim?",
        opsi: [
          {
            teks: "Bila consumer mati setelah ack, broker menganggap pesan selesai dan email hilang tanpa jejak; ack harus setelah kerja berhasil, nack untuk kegagalan sementara.",
            benar: true,
            bahas: "Ack adalah janji selesai. Urutan yang benar: kerjakan, baru ack. Kegagalan sementara di-nack untuk retry terbatas; kegagalan permanen masuk DLQ.",
          },
          {
            teks: "Ack lebih awal membuat pengiriman lebih cepat dan aman.",
            bahas: "Lebih cepat sesaat, tetapi mengorbankan jaminan pengiriman.",
          },
          {
            teks: "Broker akan mengirim ulang pesan yang sudah di-ack bila email gagal.",
            bahas: "Tidak. Pesan yang di-ack dianggap selesai selamanya oleh broker.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 3 · Desain retry dan DLQ",
        soal: "Urutkan langkah merancang penanganan pesan yang tahan banting.",
        langkah: [
          "Validasi pesan di producer agar alamat rusak tidak masuk antrean",
          "Consumer ack hanya setelah email terkirim; kegagalan sementara di-retry dengan backoff dan batas percobaan",
          "Pesan yang melewati batas masuk dead letter queue dengan alasan kegagalan",
          "Alert pada kedalaman DLQ dan antrean utama; sediakan alat replay setelah perbaikan",
        ],
        bahas: "Pertahanan berlapis: cegah di producer, retry terbatas untuk gangguan sementara, DLQ untuk yang permanen, dan observability agar penumpukan terlihat sebelum menjadi keluhan.",
      },
    ],
    pembahasan: {
      akar: "Tidak ada batas retry, DLQ, dan ack dikirim sebelum kerja selesai, sehingga pesan beracun memblokir antrean dan pesan lain bisa hilang diam-diam.",
      langkah: [
        "Validasi di producer dan consumer; pesan tidak valid langsung ke DLQ.",
        "Retry dengan exponential backoff dan batas, misalnya 5 kali, lalu DLQ.",
        "Ack setelah sukses; idempotency pengiriman berdasarkan ID pesan agar retry tidak mengirim email ganda.",
        "Prefetch terbatas agar satu consumer tidak menelan seluruh antrean.",
        "Dashboard kedalaman antrean dan DLQ, alert, dan prosedur replay.",
      ],
      hasil:
        "Antrean fiktif kembali mengalir dalam hitungan menit, email rusak terparkir di DLQ untuk diperiksa, dan restart consumer tidak lagi menghilangkan email.",
      pelajaran: [
        "Setiap antrean butuh jawaban untuk pesan yang tidak akan pernah berhasil: DLQ.",
        "Ack adalah janji; kirim setelah kerja terbukti selesai.",
        "Retry tanpa batas dan tanpa idempotency mengubah gangguan kecil menjadi insiden besar.",
      ],
    },
  },

  "system-design": {
    judul: "Flash sale UMKM: 50.000 pembeli, server satu",
    org: "UMKM fesyen fiktif di Solo, persiapan flash sale",
    latar: [
      "Toko fesyen online biasanya menerima 200 pesanan per hari dari satu server aplikasi dan satu database. Mereka merencanakan flash sale yang dipromosikan influencer: diperkirakan 50.000 pengunjung dalam satu jam, stok promo 2.000 item. Tim bertanya apakah cukup menaikkan ukuran server.",
      "Halaman produk membaca database setiap request, checkout menulis langsung ke database yang sama, dan tidak ada cache, antrean, maupun rate limit.",
    ],
    masalah:
      "Kapasitas harus dihitung dan bottleneck dihilangkan berurutan, bukan ditebak. Kamu harus menyusun desain yang realistis untuk skala UMKM.",
    bukti: [
      {
        judul: "Angka dasar",
        tabel: {
          kolom: ["Hal", "Nilai"],
          baris: [
            ["Pengunjung flash sale", "50.000 dalam 1 jam (±14/detik rata-rata, puncak jauh lebih tinggi)"],
            ["Halaman produk per pengunjung", "±5"],
            ["Checkout dicoba", "±5.000, stok hanya 2.000"],
            ["Kapasitas server saat ini", "±300 request/detik sebelum latensi naik tajam"],
            ["Query halaman produk", "3 query database per request, tanpa cache"],
          ],
        },
      },
      {
        judul: "Arsitektur saat ini",
        isi: `pengunjung -> 1 server aplikasi -> 1 database
(tanpa CDN, tanpa cache, tanpa antrean, tanpa rate limit)`,
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Estimasi beban",
        soal: "Perkiraan kasar request halaman produk selama flash sale dan kesimpulan pertamanya?",
        opsi: [
          {
            teks: "50.000 x 5 = 250.000 request dalam sejam, rata-rata ±70/detik dengan puncak beberapa kali lipat; halaman produk yang sama untuk semua orang adalah kandidat cache/CDN pertama.",
            benar: true,
            bahas: "Estimasi kasar cukup untuk keputusan arsitektur. Beban terbesar adalah bacaan berulang yang identik; cache dan CDN memotongnya sebelum menyentuh server dan database.",
          },
          {
            teks: "50.000 pengunjung berarti 50.000 request total, server sekarang cukup.",
            bahas: "Setiap pengunjung membuka beberapa halaman dan aset; meremehkan beban adalah awal tumbangnya flash sale.",
          },
          {
            teks: "Beban tidak bisa diperkirakan, jadi siapkan server sebesar mungkin.",
            bahas: "Estimasi orde besaran selalu bisa dan harus dibuat; tanpanya tidak ada dasar memilih desain.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Urutan memperkuat sistem",
        soal: "Urutkan langkah memperkuat sistem untuk flash sale ini dari dampak terbesar dan termurah.",
        langkah: [
          "Cache halaman/katalog produk di CDN dan Redis dengan invalidasi saat stok/harga berubah",
          "Rate limit dan halaman tunggu agar lonjakan checkout masuk terkendali",
          "Checkout idempotent dengan pengurangan stok atomik di database dan antrean untuk pekerjaan lanjutan (email, invoice)",
          "Pisahkan baca-tulis database atau tambah read replica bila bacaan masih membebani, setelah cache terbukti kurang",
        ],
        bahas: "Urutan ini mengikuti bottleneck: bacaan identik di-cache dulu, lonjakan dikendalikan, kebenaran stok dijaga atomik, dan penskalaan database adalah langkah terakhir yang paling mahal dan kompleks.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Kenapa bukan langsung microservices",
        soal: "Usulan memecah aplikasi menjadi 10 microservices sebelum flash sale: penilaian yang tepat?",
        opsi: [
          {
            teks: "Berisiko dan tidak menjawab bottleneck; monolit yang di-cache, diberi antrean, dan diskalakan horizontal cukup untuk skala ini dengan kompleksitas jauh lebih rendah.",
            benar: true,
            bahas: "Microservices menukar masalah kapasitas menjadi masalah distribusi. Untuk tim kecil dan tenggat flash sale, memperkuat monolit adalah keputusan rekayasa yang benar.",
          },
          {
            teks: "Microservices selalu lebih cepat karena berjalan paralel.",
            bahas: "Paralelisme bisa dicapai replika monolit di belakang load balancer tanpa memecah domain.",
          },
          {
            teks: "Database harus dipecah per service agar stok konsisten.",
            bahas: "Stok justru butuh satu sumber kebenaran transaksional; memecahnya membuat konsistensi lebih sulit.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Semua bacaan identik menghantam satu database, checkout tanpa pengendalian lonjakan dan tanpa idempotency, dan tidak ada estimasi kapasitas yang mendasari keputusan.",
      langkah: [
        "Estimasi beban puncak dan uji beban (load test) skenario flash sale di staging.",
        "CDN untuk aset dan halaman produk, cache Redis katalog dengan invalidasi, TTL jitter.",
        "Rate limit per IP/akun, halaman tunggu, dan antrean checkout bila perlu.",
        "Stok atomik bersyarat, idempotency key, pekerjaan lanjutan lewat antrean.",
        "Replika aplikasi di belakang load balancer, dashboard RED, alert, dan rencana rollback.",
      ],
      hasil:
        "Flash sale fiktif melayani 50.000 pengunjung dengan halaman produk mayoritas dari cache, tepat 2.000 pesanan diterima sesuai stok, dan database tetap di bawah 40% CPU.",
      pelajaran: [
        "Estimasi orde besaran mendahului pilihan arsitektur.",
        "Cache bacaan identik adalah pengungkit kapasitas termurah.",
        "Skala dicapai dengan menghilangkan bottleneck berurutan, bukan melompat ke arsitektur paling kompleks.",
      ],
    },
  },
}
