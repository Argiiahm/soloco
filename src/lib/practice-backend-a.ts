import type { BackendPracticeSpec } from "./practice"
import { beSesi, isi, pilih, tandai, term, urut } from "./practice-build"

/* Fase Praktik Backend 1 (bagian A): Cara Kerja Web dan HTTP,
   Git dan Terminal, Database dan SQL dari Nol. Dua langkah workspace
   per lesson; langkah tantangan dibangun dari latihan ngoding lama. */

export const PRACTICE_BACKEND_A: Record<string, BackendPracticeSpec[]> = {
  "web-http": [
    beSesi(
      "Detail produk warung kopi",
      "Aplikasi warung kopi di Bandung membuka halaman detail Kopi Arabika. Browser harus meminta data produk 42 ke server toko.contoh.id dalam format JSON.",
      "Kamu bisa menyusun request line dan header Host serta Accept yang benar.",
      [
        isi(
          "Susun request-nya",
          "Isi bagian request untuk mengambil detail produk 42. Pratinjau berubah mengikuti isianmu.",
          [
            {
              label: "Method",
              terima: ["GET"],
              opsi: ["GET", "POST", "DELETE"],
            },
            {
              label: "Path",
              terima: ["/produk/42"],
              opsi: ["/produk/42", "/produk?id=42", "/detail-produk"],
            },
            {
              label: "Host",
              terima: ["toko.contoh.id"],
              placeholder: "toko.contoh.id",
            },
          ],
          "{0} {1} HTTP/1.1\nHost: {2}\nAccept: application/json",
          [
            "Mengambil data memakai method baca.",
            "Detail satu resource ditulis di path: /produk/42.",
          ],
          "Request line berisi method, path, dan versi HTTP; Host menunjuk domain tujuan.",
          "Request terkirim ke server dan server membalas JSON produk 42."
        ),
        tandai(
          "Baca balasannya",
          "Server membalas. Tandai baris yang membuktikan balasan sukses berisi JSON.",
          ["Baris response", "Arti"],
          [
            ["HTTP/1.1 200 OK", "sukses"],
            ["Content-Type: application/json", "format JSON"],
            ['{"id":42,"nama":"Kopi Arabika"}', "isi produk"],
            ["HTTP/1.1 404 Not Found", "tidak ditemukan"],
            ["Location: /login", "dialihkan"],
          ],
          [0, 1, 2],
          [
            "Cari status 2xx dan Content-Type.",
            "Baris 404 dan Location adalah skenario lain, bukan balasan ini.",
          ],
          "Status 200, Content-Type JSON, dan body produk membuktikan request berhasil.",
          "Halaman detail menampilkan Kopi Arabika dari body JSON."
        ),
      ],
      "Client mengirim request, server membalas response; keduanya dipisah jelas oleh request line dan header."
    ),
    beSesi(
      "Endpoint pesanan katering",
      "Usaha katering di Surabaya butuh API pesanan: lihat daftar, buat baru, lihat detail, ubah sebagian, dan hapus pesanan batal.",
      "Kamu bisa memasangkan tiap aksi CRUD dengan method HTTP yang tepat.",
      [
        isi(
          "Pasangkan method-nya",
          "Pilih method untuk tiap aksi pada resource pesanan.",
          [
            {
              label: "Daftar pesanan",
              terima: ["GET"],
              opsi: ["GET", "POST", "DELETE"],
            },
            {
              label: "Buat pesanan baru",
              terima: ["POST"],
              opsi: ["GET", "POST", "PATCH"],
            },
            {
              label: "Ubah sebagian pesanan 7",
              terima: ["PATCH"],
              opsi: ["PUT", "PATCH", "GET"],
            },
            {
              label: "Hapus pesanan 7",
              terima: ["DELETE"],
              opsi: ["POST", "DELETE", "PATCH"],
            },
          ],
          "{0} /pesanan\n{1} /pesanan\n{2} /pesanan/7\n{3} /pesanan/7",
          [
            "Baca itu GET, buat baru itu POST.",
            "Ubah sebagian adalah PATCH, bukan PUT yang mengganti seluruhnya.",
          ],
          "Method menyatakan aksi: GET baca, POST buat, PATCH ubah sebagian, DELETE hapus.",
          "Empat endpoint pesanan terdaftar dengan method yang benar."
        ),
        pilih(
          "GET yang mengubah data",
          "Rekanmu membuat GET /pesanan/7/batal yang membatalkan pesanan saat dibuka. Apa masalahnya?",
          [
            [
              "GET harus aman dan tidak mengubah data; pembatalan harus memakai method ubah seperti PATCH atau POST",
              true,
              "Benar. Crawler atau pratinjau tautan bisa membatalkan pesanan tanpa sengaja.",
            ],
            [
              "Tidak masalah selama URL-nya rahasia",
              false,
              "Belum tepat. URL bisa terpratinjau, tercatat di log, dan dibuka ulang.",
            ],
            [
              "Masalahnya hanya nama path kurang pendek",
              false,
              "Belum tepat. Masalah utamanya efek samping pada GET.",
            ],
          ],
          [
            "Pikirkan apa yang terjadi bila tautan dibuka otomatis.",
            "GET bersifat aman: hanya membaca.",
          ],
          "GET tidak boleh mengubah keadaan server; aksi mengubah data memakai method lain.",
          "Endpoint pembatalan diubah menjadi PATCH /pesanan/7."
        ),
      ],
      "Method adalah kata kerja API; memilihnya dengan benar membuat API bisa ditebak dan aman diulang."
    ),
    beSesi(
      "Status untuk klinik gigi",
      "API reservasi klinik gigi di Yogyakarta harus membalas status yang jujur: reservasi dibuat, jadwal tidak ada, data tidak valid, dan server bermasalah.",
      "Kamu bisa memilih status code yang tepat untuk tiap hasil.",
      [
        isi(
          "Pilih statusnya",
          "Pilih kode status untuk tiap skenario reservasi.",
          [
            {
              label: "Reservasi berhasil dibuat",
              terima: ["201"],
              opsi: ["200", "201", "204"],
            },
            {
              label: "Jadwal dokter tidak ditemukan",
              terima: ["404"],
              opsi: ["400", "404", "500"],
            },
            {
              label: "Nomor HP kosong",
              terima: ["422"],
              opsi: ["201", "422", "301"],
            },
            {
              label: "Database klinik mati",
              terima: ["500"],
              opsi: ["404", "500", "200"],
            },
          ],
          "Buat reservasi -> {0}\nJadwal hilang -> {1}\nData tidak valid -> {2}\nServer error -> {3}",
          [
            "Dibuat baru itu 201, tidak ditemukan 404.",
            "Kesalahan client 4xx, kesalahan server 5xx.",
          ],
          "201 untuk resource baru, 404 tidak ditemukan, 422 validasi gagal, 500 kesalahan server.",
          "Aplikasi klinik menampilkan pesan yang sesuai untuk tiap hasil."
        ),
        tandai(
          "Kelompokkan statusnya",
          "Tandai status yang berarti kesalahan dari sisi client (4xx).",
          ["Status", "Kejadian"],
          [
            ["400 Bad Request", "body rusak"],
            ["401 Unauthorized", "belum login"],
            ["403 Forbidden", "tidak berhak"],
            ["201 Created", "berhasil dibuat"],
            ["503 Service Unavailable", "server sibuk"],
          ],
          [0, 1, 2],
          [
            "4xx berarti client yang harus memperbaiki.",
            "201 sukses dan 503 masalah server.",
          ],
          "Status 4xx menandakan request client yang bermasalah atau tidak diizinkan.",
          "Log API terkelompok rapi antara kesalahan client dan server."
        ),
      ],
      "Status code adalah ringkasan hasil yang dibaca mesin; client mengambil keputusan dari angka ini."
    ),
    beSesi(
      "Header pesanan marketplace",
      "Marketplace UMKM di Semarang mengirim POST /pesanan. Server menolak karena tidak tahu format body dan siapa pengirimnya.",
      "Kamu bisa melengkapi header Content-Type dan Authorization yang dibutuhkan server.",
      [
        isi(
          "Lengkapi header-nya",
          "Isi header agar server tahu body JSON dan identitas pengirim.",
          [
            {
              label: "Content-Type",
              terima: ["application/json"],
              opsi: ["application/json", "text/html", "image/png"],
            },
            {
              label: "Authorization",
              terima: ["Bearer token-rahasia"],
              placeholder: "Bearer ...",
            },
            {
              label: "Accept",
              terima: ["application/json"],
              opsi: ["application/json", "text/plain"],
            },
          ],
          "POST /pesanan HTTP/1.1\nHost: toko.contoh.id\nContent-Type: {0}\nAuthorization: {1}\nAccept: {2}",
          [
            "Body JSON dinyatakan lewat Content-Type.",
            "Token dikirim sebagai Bearer di header Authorization.",
          ],
          "Content-Type menjelaskan format body, Authorization membawa token, Accept meminta format balasan.",
          "Server menerima pesanan dan mengenali pengirimnya."
        ),
        pilih(
          "Token di URL",
          "Ada usul menaruh token di query string agar mudah dibagikan: /pesanan?token=rahasia. Keputusanmu?",
          [
            [
              "Tolak: token di URL tercatat di log dan riwayat; tetap kirim lewat header Authorization",
              true,
              "Benar. Header memang tempat metadata sensitif seperti token.",
            ],
            [
              "Setujui, URL lebih mudah disalin",
              false,
              "Belum tepat. Kemudahan menyalin berarti token mudah bocor.",
            ],
            [
              "Setujui asal tokennya pendek",
              false,
              "Belum tepat. Panjang token tidak mengubah risiko pencatatan URL.",
            ],
          ],
          [
            "Di mana saja URL tercatat?",
            "Log server, riwayat browser, dan tautan yang dibagikan menyimpan URL.",
          ],
          "Token dikirim di header Authorization, bukan di URL yang mudah tercatat dan tersebar.",
          "Token tetap di header dan tidak muncul di log URL."
        ),
      ],
      "Header adalah metadata request: format, identitas, dan preferensi balasan dinyatakan di sana."
    ),
    beSesi(
      "JSON pengguna perpustakaan",
      "Perpustakaan daerah di Malang mendaftarkan anggota baru. Data Budi harus dikirim sebagai JSON yang valid: angka tanpa kutip, boolean tanpa kutip, peran sebagai array.",
      "Kamu bisa menulis JSON dengan tipe nilai yang benar untuk tiap field.",
      [
        isi(
          "Tentukan tipe nilainya",
          "Pilih penulisan JSON yang benar untuk tiap field anggota.",
          [
            { label: "umur 25", terima: ["25"], opsi: ["25", '"25"'] },
            {
              label: "aktif",
              terima: ["true"],
              opsi: ["true", '"true"', "True"],
            },
            {
              label: "peran anggota dan peminjam",
              terima: ['["anggota", "peminjam"]'],
              opsi: ['["anggota", "peminjam"]', '"anggota,peminjam"'],
            },
            {
              label: "nama Budi",
              terima: ['"Budi"'],
              opsi: ['"Budi"', "Budi"],
            },
          ],
          '{\n  "nama": {3},\n  "umur": {0},\n  "aktif": {1},\n  "peran": {2}\n}',
          [
            "Angka dan boolean tidak memakai kutip.",
            "Daftar nilai memakai kurung siku array.",
          ],
          "JSON membedakan string, angka, boolean, dan array; kutip hanya untuk string.",
          "Server menerima JSON anggota tanpa error parsing."
        ),
        tandai(
          "Temukan JSON rusak",
          "Tandai baris yang membuat JSON ini tidak valid.",
          ["Baris", "Isi"],
          [
            ["\"nama\": 'Sari'", "kutip tunggal"],
            ['"umur": 30,', "koma di akhir objek"],
            ['"email": "sari@contoh.id"', "string valid"],
            ['"aktif": true', "boolean valid"],
          ],
          [0, 1],
          [
            "JSON ketat soal kutip dan koma.",
            "Kutip tunggal dan trailing comma tidak diterima parser JSON.",
          ],
          "JSON hanya menerima kutip ganda dan tidak menerima koma menggantung.",
          "JSON diperbaiki dan lolos parsing di server."
        ),
      ],
      "JSON adalah format pertukaran data API; tipe nilai yang benar mencegah error parsing dan data salah tafsir."
    ),
    beSesi(
      "Pencarian pesanan ekspedisi",
      "Perusahaan ekspedisi di Jakarta menampilkan pesanan berstatus selesai, halaman 3, 20 data per halaman. Detail satu pesanan memakai path param.",
      "Kamu bisa membedakan path param untuk identitas dan query string untuk filter serta halaman.",
      [
        isi(
          "Susun URL pencariannya",
          "Isi query string untuk daftar pesanan selesai halaman 3.",
          [
            {
              label: "status",
              terima: ["selesai"],
              opsi: ["selesai", "semua"],
            },
            { label: "page", terima: ["3"], placeholder: "3" },
            { label: "limit", terima: ["20"], placeholder: "20" },
          ],
          "GET /pesanan?status={0}&page={1}&limit={2} HTTP/1.1",
          [
            "Filter dan halaman tinggal di query string.",
            "Pasangan kunci=nilai dipisah tanda &.",
          ],
          "Query string membawa filter, halaman, dan batas data tanpa mengubah resource.",
          "Daftar menampilkan 20 pesanan selesai halaman ketiga."
        ),
        pilih(
          "Path atau query",
          "Untuk mengambil pesanan nomor 7, mana yang paling tepat?",
          [
            [
              "GET /pesanan/7 karena id adalah identitas resource di path",
              true,
              "Benar. Path param menunjuk satu resource tertentu.",
            ],
            [
              "GET /pesanan?id=7 karena semua parameter harus di query",
              false,
              "Belum tepat. Query untuk filter daftar, bukan identitas satu resource.",
            ],
            [
              "GET /pesanan/tujuh agar mudah dibaca",
              false,
              "Belum tepat. Id numerik di path adalah konvensi yang jelas.",
            ],
          ],
          [
            "Identitas satu benda vs saringan daftar.",
            "Id resource tinggal di path.",
          ],
          "Path param mengidentifikasi resource; query string menyaring dan mengatur daftar.",
          "Endpoint detail pesanan memakai /pesanan/7."
        ),
      ],
      "URL yang rapi memisahkan identitas resource di path dan pilihan tampilan daftar di query string."
    ),
    beSesi(
      "Cookie sesi bengkel",
      "Aplikasi bengkel motor di Bekasi menyimpan sesi login mekanik di cookie. Cookie tidak boleh dibaca JavaScript dan hanya boleh dikirim lewat HTTPS.",
      "Kamu bisa memilih atribut cookie sesi yang aman.",
      [
        isi(
          "Atur atribut cookie-nya",
          "Pilih atribut keamanan untuk cookie session.",
          [
            {
              label: "Tidak bisa dibaca JavaScript",
              terima: ["HttpOnly"],
              opsi: ["HttpOnly", "Readable"],
            },
            {
              label: "Hanya lewat HTTPS",
              terima: ["Secure"],
              opsi: ["Secure", "Insecure"],
            },
            {
              label: "Batasi kiriman lintas situs",
              terima: ["SameSite=Lax"],
              opsi: ["SameSite=Lax", "SameSite=None"],
            },
            {
              label: "Berlaku untuk seluruh situs",
              terima: ["Path=/"],
              opsi: ["Path=/", "Path=/admin"],
            },
          ],
          "Set-Cookie: session=xyz789; {0}; {1}; {2}; {3}",
          [
            "HttpOnly menutup akses JavaScript, Secure mewajibkan HTTPS.",
            "SameSite=Lax membatasi pengiriman lintas situs.",
          ],
          "HttpOnly, Secure, SameSite, dan Path membuat cookie sesi aman dan terarah.",
          "Browser menyimpan cookie sesi dan mengirimnya hanya sesuai aturan."
        ),
        urut(
          "Alur login dengan cookie",
          "Urutkan alur sesi login dari awal sampai request berikutnya dikenali server.",
          [
            "Mekanik mengirim email dan password ke server",
            "Server memeriksa password dan membuat sesi",
            "Server membalas Set-Cookie: session=...",
            "Browser menyimpan cookie",
            "Request berikutnya membawa cookie dan server mengenali mekanik",
          ],
          [
            "Sesi dibuat setelah password terbukti benar.",
            "Cookie disimpan browser sebelum bisa dikirim balik.",
          ],
          "Login membuat sesi di server; cookie adalah tiket yang dibawa browser pada request berikutnya.",
          "Mekanik tetap login saat membuka halaman berikutnya."
        ),
      ],
      "Cookie sesi yang aman memakai HttpOnly, Secure, dan SameSite agar tidak mudah dicuri atau disalahgunakan."
    ),
    beSesi(
      "Uji API dengan curl",
      "Sebelum rilis, kamu menguji API toko dari terminal: membuat produk baru dengan POST JSON ke https://toko.contoh.id/produk.",
      "Kamu bisa menyusun perintah curl POST dengan header dan body JSON.",
      [
        isi(
          "Susun perintah curl-nya",
          "Pilih potongan perintah curl untuk membuat produk Kopi.",
          [
            {
              label: "Method",
              terima: ["-X POST"],
              opsi: ["-X POST", "-X GET"],
            },
            {
              label: "Header JSON",
              terima: ['-H "Content-Type: application/json"'],
              opsi: [
                '-H "Content-Type: application/json"',
                '-H "Accept: text/html"',
              ],
            },
            {
              label: "Body",
              terima: ['-d \'{"nama":"Kopi"}\''],
              opsi: ['-d \'{"nama":"Kopi"}\'', "-d nama=Kopi"],
            },
          ],
          "curl {0} https://toko.contoh.id/produk {1} {2}",
          [
            "-X menentukan method, -H header, -d body.",
            "Body JSON perlu Content-Type application/json.",
          ],
          "curl -X POST dengan -H Content-Type dan -d body JSON menguji endpoint buat produk.",
          "Terminal menampilkan response 201 berisi produk baru."
        ),
        term(
          "Lihat header response",
          "Jalankan curl yang hanya menampilkan header response dari halaman sehat API, tanpa body.",
          "$ curl ... https://toko.contoh.id/sehat\n(tujuan: lihat status dan header saja)",
          ["^curl\\s+(-I|--head)\\s+https://toko\\.contoh\\.id/sehat$"],
          [
            "Opsi satu huruf untuk head request.",
            "curl -I meminta header saja.",
          ],
          "curl -I mengirim HEAD dan menampilkan status serta header response.",
          "Terminal menampilkan HTTP/2 200 dan header tanpa body."
        ),
      ],
      "curl adalah alat uji API dari terminal: method, header, dan body bisa dikendalikan penuh."
    ),
  ],
  "git-terminal": [
    beSesi(
      "Folder proyek toko-api",
      "Kamu mulai proyek backend toko-api dari terminal kosong: buat folder, masuk, buat berkas awal, dan pastikan isinya.",
      "Kamu bisa memakai pwd, ls, cd, mkdir, dan touch dengan urutan yang benar.",
      [
        urut(
          "Urutkan langkah awalnya",
          "Susun perintah dari folder kosong sampai berkas awal terlihat.",
          ["mkdir toko-api", "cd toko-api", "touch main.go README.md", "ls"],
          [
            "Folder harus ada sebelum bisa dimasuki.",
            "Berkas dibuat di dalam folder, lalu diverifikasi dengan ls.",
          ],
          "mkdir membuat folder, cd masuk, touch membuat berkas kosong, ls memverifikasi.",
          "Folder toko-api berisi main.go dan README.md."
        ),
        term(
          "Pastikan posisi folder",
          "Kamu ragu sedang berada di folder mana. Ketik perintah untuk menampilkan folder kerja saat ini.",
          "$ (folder kerja belum diketahui)",
          ["^pwd$"],
          ["Tiga huruf: print working directory.", "Perintahnya pwd."],
          "pwd mencetak path folder kerja saat ini.",
          "Terminal menampilkan /home/argi/toko-api."
        ),
      ],
      "Terminal dasar adalah navigasi: tahu posisi, buat folder, masuk, buat berkas, verifikasi."
    ),
    beSesi(
      "Berkas .env aplikasi kasir",
      "Aplikasi kasir butuh berkas .env berisi PORT dan APP_ENV. Kamu menulisnya dari terminal dan memeriksa tidak ada baris PORT ganda.",
      "Kamu bisa memakai echo dengan > dan >>, cat, dan grep.",
      [
        isi(
          "Tulis .env-nya",
          "Pilih operator yang benar: baris pertama menimpa, baris kedua menambah di bawah.",
          [
            {
              label: "Baris PORT=8080",
              terima: ['echo "PORT=8080" > .env'],
              opsi: ['echo "PORT=8080" > .env', 'echo "PORT=8080" >> .env'],
            },
            {
              label: "Baris APP_ENV",
              terima: ['echo "APP_ENV=development" >> .env'],
              opsi: [
                'echo "APP_ENV=development" >> .env',
                'echo "APP_ENV=development" > .env',
              ],
            },
            {
              label: "Lihat isi berkas",
              terima: ["cat .env"],
              opsi: ["cat .env", "ls .env"],
            },
          ],
          "{0}\n{1}\n{2}",
          [
            "> menimpa, >> menambah.",
            "Baris kedua harus memakai >> agar PORT tidak hilang.",
          ],
          "echo dengan > menulis ulang berkas, >> menambah baris, cat menampilkan isinya.",
          ".env berisi PORT dan APP_ENV dalam dua baris."
        ),
        term(
          "Cari baris PORT",
          "Periksa hanya baris yang mengandung PORT di .env dengan grep.",
          "$ cat .env\nPORT=8080\nAPP_ENV=development",
          ['^grep\\s+"?PORT"?\\s+\\.env$'],
          ["grep pola berkas.", "grep PORT .env menyaring baris PORT."],
          "grep menyaring baris yang cocok dengan pola dari sebuah berkas.",
          "Terminal hanya menampilkan PORT=8080."
        ),
      ],
      "echo, cat, dan grep cukup untuk menulis dan memeriksa berkas konfigurasi kecil dari terminal."
    ),
    beSesi(
      "Commit pertama toko-api",
      "Kode awal toko-api selesai ditulis. Kamu menginisialisasi Git, memeriksa status, men-stage semua berkas, dan membuat commit pertama.",
      "Kamu bisa menjalankan alur init, status, add, dan commit.",
      [
        urut(
          "Alur Git pertama",
          "Urutkan perintah dari folder biasa sampai commit pertama tercatat.",
          [
            "git init",
            "git status",
            "git add .",
            'git commit -m "feat: proyek awal toko-api"',
          ],
          [
            "Repo harus diinisialisasi dulu.",
            "Status diperiksa sebelum add, commit setelah stage.",
          ],
          "init membuat repo, status menunjukkan perubahan, add men-stage, commit mencatat snapshot.",
          "Commit pertama tercatat di riwayat repo."
        ),
        tandai(
          "Baca git status",
          "Tandai berkas yang sudah ter-stage dan siap di-commit menurut status ini.",
          ["Bagian status", "Berkas"],
          [
            ["Changes to be committed", "main.go"],
            ["Changes to be committed", "README.md"],
            ["Untracked files", "catatan.txt"],
            ["Changes not staged", "config.go"],
          ],
          [0, 1],
          [
            "Bagian to be committed adalah yang ter-stage.",
            "Untracked dan not staged belum masuk commit berikutnya.",
          ],
          "Hanya berkas di bagian Changes to be committed yang masuk commit.",
          "Commit berikutnya hanya berisi main.go dan README.md."
        ),
      ],
      "Git mencatat snapshot lewat stage lalu commit; status selalu menunjukkan apa yang akan terjadi."
    ),
    beSesi(
      ".gitignore proyek backend",
      "Repo backend hampir meng-commit node_modules, folder dist, berkas .env berisi secret, dan log. Semua itu harus diabaikan Git.",
      "Kamu bisa menulis .gitignore untuk dependensi, hasil build, secret, dan log.",
      [
        isi(
          "Isi .gitignore-nya",
          "Pilih pola ignore yang benar untuk tiap hal.",
          [
            {
              label: "Dependensi",
              terima: ["node_modules/"],
              opsi: ["node_modules/", "package.json"],
            },
            {
              label: "Hasil build",
              terima: ["dist/"],
              opsi: ["dist/", "src/"],
            },
            {
              label: "Secret lokal",
              terima: [".env"],
              opsi: [".env", ".env.example"],
            },
            {
              label: "Semua log",
              terima: ["*.log"],
              opsi: ["*.log", "app.log saja"],
            },
          ],
          "{0}\n{1}\n{2}\n{3}",
          [
            "Folder dependensi dan build tidak perlu di-commit.",
            "*.log menangkap semua berkas log, .env menyimpan secret.",
          ],
          ".gitignore mencegah dependensi, hasil build, secret, dan log masuk repo.",
          "git status bersih dari berkas yang tidak seharusnya di-commit."
        ),
        pilih(
          ".env sudah ter-commit",
          "Ternyata .env berisi password database sudah terlanjur ter-commit dan ter-push kemarin. Tindakan yang benar?",
          [
            [
              "Anggap secret bocor: ganti password database, lalu keluarkan .env dari repo dan tambahkan ke .gitignore",
              true,
              "Benar. Menghapus berkas saja tidak menghapus riwayat; secret harus dirotasi.",
            ],
            [
              "Cukup hapus .env di commit berikutnya",
              false,
              "Belum tepat. Password lama tetap terbaca di riwayat commit.",
            ],
            [
              "Biarkan, repo hanya dibaca tim",
              false,
              "Belum tepat. Secret yang ter-push harus dianggap bocor.",
            ],
          ],
          [
            "Riwayat Git menyimpan berkas lama.",
            "Secret bocor harus diganti, bukan hanya dihapus.",
          ],
          "Secret yang pernah ter-commit harus dirotasi dan berkasnya dikeluarkan dari repo.",
          "Password database diganti dan .env tidak lagi terlacak Git."
        ),
      ],
      ".gitignore menjaga repo tetap bersih dan secret tetap di luar riwayat Git."
    ),
    beSesi(
      "Branch fitur produk",
      "Kamu mengerjakan endpoint produk tanpa mengganggu main: buat branch feat/produk, commit di sana, lalu gabungkan kembali ke main.",
      "Kamu bisa membuat branch, commit, dan merge dengan urutan aman.",
      [
        urut(
          "Alur branch sampai merge",
          "Urutkan perintah dari membuat branch sampai fitur tergabung ke main.",
          [
            "git switch -c feat/produk",
            "git add .",
            'git commit -m "feat: endpoint produk"',
            "git switch main",
            "git merge feat/produk",
          ],
          [
            "Commit fitur terjadi di branch-nya.",
            "Merge dilakukan dari main setelah kembali ke main.",
          ],
          "Branch memisahkan pekerjaan; merge menggabungkannya kembali ke main.",
          "Endpoint produk tergabung ke main."
        ),
        term(
          "Lihat branch saat ini",
          "Sebelum merge, pastikan kamu berada di branch yang benar. Ketik perintah menampilkan daftar branch.",
          "$ (branch saat ini belum pasti)",
          ["^git\\s+branch$"],
          [
            "Perintah git untuk daftar branch.",
            "git branch menandai branch aktif dengan bintang.",
          ],
          "git branch menampilkan branch lokal dan menandai yang aktif.",
          "Terminal menandai main sebagai branch aktif."
        ),
      ],
      "Branch memberi ruang kerja terpisah; merge membawa hasil yang sudah jadi kembali ke main."
    ),
    beSesi(
      "Remote GitHub toko-api",
      "Kamu mengambil repo toko-api dari GitHub ke laptop baru, menarik perubahan terbaru, lalu mendorong commitmu.",
      "Kamu bisa memakai clone, pull, dan push pada remote.",
      [
        urut(
          "Clone sampai push",
          "Urutkan alur kerja dengan remote dari laptop baru.",
          [
            "git clone https://github.com/argiiahm/toko-api.git",
            "cd toko-api",
            "git pull",
            "git push",
          ],
          [
            "Clone dulu, baru masuk foldernya.",
            "Pull menyamakan dengan remote sebelum push.",
          ],
          "clone menyalin repo, pull mengambil perubahan, push mengirim commit lokal.",
          "Laptop baru sinkron dengan GitHub dan commitmu terkirim."
        ),
        pilih(
          "Push ditolak",
          "git push ditolak karena remote punya commit baru yang belum kamu punya. Langkah yang benar?",
          [
            [
              "git pull dulu untuk menggabungkan perubahan remote, selesaikan konflik bila ada, lalu push lagi",
              true,
              "Benar. Riwayat harus menyatu sebelum push diterima.",
            ],
            [
              "git push --force agar langsung diterima",
              false,
              "Belum tepat. Force push bisa menghapus commit rekan tim.",
            ],
            [
              "Hapus repo lokal dan clone ulang tiap kali",
              false,
              "Belum tepat. Pull adalah cara normal menyinkronkan.",
            ],
          ],
          [
            "Remote lebih maju dari lokalmu.",
            "Ambil dan gabungkan dulu, jangan paksa.",
          ],
          "Push yang ditolak diselesaikan dengan pull, bukan force push.",
          "Perubahan remote tergabung dan push berhasil."
        ),
      ],
      "Remote adalah salinan bersama; clone, pull, dan push menjaga semua salinan sinkron."
    ),
    beSesi(
      "Undo yang aman",
      "Kamu mengubah config.go tapi belum di-stage dan ingin membatalkannya. Commit kemarin juga salah dan sudah ter-push, harus dibatalkan tanpa menulis ulang riwayat.",
      "Kamu bisa membedakan restore untuk perubahan lokal dan revert untuk commit ter-push.",
      [
        isi(
          "Pilih perintah undo-nya",
          "Pilih perintah aman untuk tiap keadaan.",
          [
            {
              label: "Batalkan perubahan config.go belum ter-stage",
              terima: ["git restore config.go"],
              opsi: ["git restore config.go", "git reset --hard"],
            },
            {
              label: "Batalkan commit yang sudah ter-push",
              terima: ["git revert HEAD"],
              opsi: ["git revert HEAD", "git reset --hard HEAD~1"],
            },
          ],
          "{0}\n{1}",
          [
            "Restore membuang perubahan berkas lokal.",
            "Revert membuat commit pembatal baru, aman untuk riwayat bersama.",
          ],
          "restore untuk perubahan belum ter-commit, revert untuk membatalkan commit yang sudah dibagikan.",
          "config.go kembali bersih dan commit salah terbatalkan dengan commit baru."
        ),
        pilih(
          "Reset hard di main bersama",
          "Rekan mengusulkan git reset --hard lalu force push ke main yang dipakai seluruh tim. Keputusanmu?",
          [
            [
              "Tolak: itu menulis ulang riwayat bersama dan bisa menghapus pekerjaan rekan; pakai revert",
              true,
              "Benar. Riwayat bersama tidak boleh ditulis ulang sembarangan.",
            ],
            [
              "Setujui asal cepat",
              false,
              "Belum tepat. Kecepatan tidak sebanding dengan risiko kehilangan commit.",
            ],
            [
              "Setujui asal dilakukan malam hari",
              false,
              "Belum tepat. Waktu tidak mengubah risiko riwayat hilang.",
            ],
          ],
          [
            "Siapa saja yang sudah menarik main?",
            "Menulis ulang riwayat bersama merusak salinan semua orang.",
          ],
          "Undo di branch bersama memakai revert; reset hard dan force push hanya untuk riwayat pribadi.",
          "Tim tetap sinkron dan commit salah terbatalkan aman."
        ),
      ],
      "Undo yang aman menghormati riwayat bersama: restore lokal, revert untuk yang sudah dibagikan."
    ),
    beSesi(
      "Stash dan konflik merge",
      "Fiturmu belum selesai saat perbaikan darurat harus dikerjakan di main. Setelah kembali, merge menimbulkan konflik di berkas yang sama.",
      "Kamu bisa memakai stash untuk menyimpan pekerjaan sementara dan menyelesaikan konflik merge.",
      [
        urut(
          "Simpan, perbaiki, kembali",
          "Urutkan alur stash untuk perbaikan darurat di main.",
          [
            'git stash push -m "fitur belum selesai"',
            "git switch main",
            'git commit -m "fix: perbaikan darurat"',
            "git switch feat/produk",
            "git stash pop",
          ],
          [
            "Pekerjaan disimpan sebelum pindah branch.",
            "Stash dikembalikan setelah kembali ke branch fitur.",
          ],
          "stash menyimpan perubahan belum selesai agar bisa pindah branch dengan bersih.",
          "Fiturmu kembali utuh setelah perbaikan darurat selesai."
        ),
        tandai(
          "Baca penanda konflik",
          "Tandai baris penanda konflik yang harus dihapus setelah memilih isi yang benar.",
          ["Baris", "Arti"],
          [
            ["<<<<<<< HEAD", "awal versi kita"],
            ["=======", "pemisah versi"],
            [">>>>>>> feat/produk", "akhir versi masuk"],
            ["func main() {", "kode biasa"],
          ],
          [0, 1, 2],
          [
            "Penanda konflik memakai <, =, dan > berurutan.",
            "Kode biasa tetap dipertahankan.",
          ],
          "Konflik diselesaikan dengan memilih isi akhir lalu menghapus semua penanda konflik.",
          "Berkas bersih dari penanda dan siap di-commit."
        ),
      ],
      "Stash menyelamatkan pekerjaan sementara; konflik merge diselesaikan dengan memilih isi dan membersihkan penanda."
    ),
  ],
  "database-sql": [
    beSesi(
      "Tabel pengguna aplikasi",
      "Aplikasi komunitas di Depok butuh tabel pengguna: id naik otomatis, nama wajib, email wajib dan unik, umur, dan status aktif.",
      "Kamu bisa menulis CREATE TABLE dengan tipe dan constraint dasar.",
      [
        isi(
          "Rancang kolomnya",
          "Pilih definisi kolom yang benar untuk tabel pengguna.",
          [
            {
              label: "id otomatis",
              terima: ["id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY"],
              opsi: [
                "id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY",
                "id TEXT",
              ],
            },
            {
              label: "nama wajib",
              terima: ["nama TEXT NOT NULL"],
              opsi: ["nama TEXT NOT NULL", "nama TEXT"],
            },
            {
              label: "email unik wajib",
              terima: ["email TEXT NOT NULL UNIQUE"],
              opsi: ["email TEXT NOT NULL UNIQUE", "email TEXT"],
            },
          ],
          "CREATE TABLE pengguna (\n  {0},\n  {1},\n  {2}\n);",
          [
            "Primary key identitas naik otomatis.",
            "NOT NULL mewajibkan isi, UNIQUE mencegah email ganda.",
          ],
          "CREATE TABLE menetapkan kolom, tipe, primary key, dan constraint sejak awal.",
          "Tabel pengguna terbentuk dengan aturan data yang jelas."
        ),
        pilih(
          "Email sebagai primary key",
          "Ada usul memakai email sebagai primary key agar tidak perlu id. Keputusanmu?",
          [
            [
              "Tetap pakai id buatan: email bisa berubah dan primary key sebaiknya stabil",
              true,
              "Benar. Email cukup diberi UNIQUE, identitas baris memakai id.",
            ],
            [
              "Setujui, lebih hemat kolom",
              false,
              "Belum tepat. Perubahan email akan merembet ke semua relasi.",
            ],
            [
              "Setujui asal email tidak pernah diganti",
              false,
              "Belum tepat. Janji itu sulit dijaga selamanya.",
            ],
          ],
          [
            "Apa yang terjadi bila pengguna ganti email?",
            "Primary key harus stabil; email cukup unik.",
          ],
          "Id buatan yang stabil menjadi primary key; email dijaga unik dengan constraint.",
          "Tabel memakai id sebagai primary key dan email UNIQUE."
        ),
      ],
      "Skema yang baik menetapkan identitas, tipe, dan constraint sebelum data masuk."
    ),
    beSesi(
      "Daftarkan dua pengguna",
      "Budi dan Sari mendaftar ke aplikasi. Keduanya harus masuk tabel pengguna dalam satu perintah INSERT.",
      "Kamu bisa menulis INSERT banyak baris dengan urutan kolom yang cocok.",
      [
        isi(
          "Susun INSERT-nya",
          "Isi potongan INSERT dua pengguna sekaligus.",
          [
            {
              label: "Kolom tujuan",
              terima: ["(nama, email, umur)"],
              opsi: ["(nama, email, umur)", "(email, nama, umur)"],
            },
            {
              label: "Baris Budi",
              terima: ["('Budi', 'budi@contoh.id', 25)"],
              opsi: [
                "('Budi', 'budi@contoh.id', 25)",
                "(Budi, budi@contoh.id, '25')",
              ],
            },
            {
              label: "Baris Sari",
              terima: ["('Sari', 'sari@contoh.id', 30)"],
              opsi: [
                "('Sari', 'sari@contoh.id', 30)",
                "('Sari', 'sari@contoh.id', 'tiga puluh')",
              ],
            },
          ],
          "INSERT INTO pengguna {0} VALUES\n  {1},\n  {2};",
          [
            "Urutan nilai mengikuti urutan kolom.",
            "String memakai kutip tunggal, angka tanpa kutip.",
          ],
          "INSERT banyak baris memisahkan tiap baris dengan koma dan nilai mengikuti kolomnya.",
          "Dua pengguna baru masuk dalam satu perintah."
        ),
        tandai(
          "Periksa hasil INSERT",
          "Tandai baris yang membuktikan kedua pengguna masuk dengan benar.",
          ["id", "nama | email | umur"],
          [
            ["1", "Budi | budi@contoh.id | 25"],
            ["2", "Sari | sari@contoh.id | 30"],
            ["3", "Budi | budi@contoh.id | 25"],
          ],
          [0, 1],
          [
            "Dua baris baru, id berurutan.",
            "Baris ketiga adalah duplikat yang tidak seharusnya ada.",
          ],
          "Hasil INSERT yang benar berisi tepat Budi dan Sari dengan id otomatis.",
          "Tabel pengguna kini berisi dua anggota pertama."
        ),
      ],
      "INSERT menulis baris baru; menyebut kolom secara eksplisit membuat perintah tahan perubahan skema."
    ),
    beSesi(
      "Saring pengguna aktif",
      "Admin hanya ingin melihat id, nama, dan email pengguna yang aktif dan berumur minimal 21 tahun untuk program khusus dewasa.",
      "Kamu bisa menulis SELECT dengan WHERE dan AND.",
      [
        isi(
          "Susun SELECT-nya",
          "Isi kolom dan syarat saringannya.",
          [
            {
              label: "Kolom diambil",
              terima: ["id, nama, email"],
              opsi: ["id, nama, email", "*"],
            },
            {
              label: "Syarat aktif",
              terima: ["aktif = true"],
              opsi: ["aktif = true", "aktif = 'ya'"],
            },
            {
              label: "Syarat umur",
              terima: ["umur >= 21"],
              opsi: ["umur >= 21", "umur > 21"],
            },
          ],
          "SELECT {0} FROM pengguna\nWHERE {1} AND {2};",
          [
            "Ambil kolom yang perlu saja, bukan *.",
            "Minimal 21 berarti >= 21, kedua syarat digabung AND.",
          ],
          "SELECT memilih kolom, WHERE menyaring baris, AND mewajibkan kedua syarat.",
          "Daftar hanya berisi pengguna aktif berumur 21 ke atas."
        ),
        tandai(
          "Siapa yang lolos saringan",
          "Tandai pengguna yang muncul dari query aktif dan umur >= 21.",
          ["nama", "aktif | umur"],
          [
            ["Budi", "true | 25"],
            ["Sari", "true | 19"],
            ["Dewi", "false | 30"],
            ["Rudi", "true | 21"],
          ],
          [0, 3],
          [
            "Kedua syarat harus terpenuhi.",
            "Sari terlalu muda, Dewi tidak aktif, Rudi pas 21 lolos.",
          ],
          "AND berarti semua syarat harus benar untuk sebuah baris.",
          "Hasil query berisi Budi dan Rudi."
        ),
      ],
      "WHERE menyaring baris sebelum data dikirim, lebih hemat daripada menyaring di aplikasi."
    ),
    beSesi(
      "Halaman kedua pengguna tertua",
      "Daftar pengguna diurutkan dari yang tertua, lima per halaman. Admin membuka halaman kedua.",
      "Kamu bisa memakai ORDER BY, LIMIT, dan OFFSET untuk pagination.",
      [
        isi(
          "Atur urutan dan halamannya",
          "Isi pengurutan dan batas halaman kedua.",
          [
            {
              label: "Urutan umur tertua",
              terima: ["ORDER BY umur DESC"],
              opsi: ["ORDER BY umur DESC", "ORDER BY umur ASC"],
            },
            {
              label: "Data per halaman",
              terima: ["LIMIT 5"],
              opsi: ["LIMIT 5", "LIMIT 10"],
            },
            {
              label: "Lewati halaman pertama",
              terima: ["OFFSET 5"],
              opsi: ["OFFSET 5", "OFFSET 2"],
            },
          ],
          "SELECT id, nama, umur FROM pengguna\n{0} {1} {2};",
          [
            "Tertua dulu berarti DESC.",
            "Halaman kedua melewati 5 baris pertama: OFFSET 5.",
          ],
          "ORDER BY menentukan urutan, LIMIT ukuran halaman, OFFSET titik mulai halaman.",
          "Halaman kedua menampilkan pengguna tertua urutan 6 sampai 10."
        ),
        pilih(
          "Pagination tanpa urutan",
          "Query halaman memakai LIMIT dan OFFSET tanpa ORDER BY. Apa risikonya?",
          [
            [
              "Urutan baris tidak dijamin, data bisa muncul dua kali atau terlewat antarhalaman",
              true,
              "Benar. Pagination butuh urutan yang stabil.",
            ],
            [
              "Tidak ada risiko, database selalu urut id",
              false,
              "Belum tepat. Tanpa ORDER BY urutan tidak dijamin.",
            ],
            [
              "Query menjadi lebih lambat saja",
              false,
              "Belum tepat. Masalah utamanya hasil tidak konsisten.",
            ],
          ],
          [
            "Apa jaminan urutan tanpa ORDER BY?",
            "Tidak ada jaminan; halaman bisa tumpang tindih.",
          ],
          "LIMIT dan OFFSET hanya bermakna dengan ORDER BY yang stabil.",
          "Query halaman selalu menyertakan ORDER BY."
        ),
      ],
      "Pagination yang benar adalah urutan stabil ditambah LIMIT dan OFFSET."
    ),
    beSesi(
      "Ubah email, hapus akun uji",
      "Budi mengganti emailnya dan akun uji id 2 harus dihapus. Keduanya tidak boleh menyentuh baris lain.",
      "Kamu bisa menulis UPDATE dan DELETE yang selalu memakai WHERE.",
      [
        isi(
          "Susun perintah amannya",
          "Isi target baris untuk UPDATE dan DELETE.",
          [
            {
              label: "Email baru Budi",
              terima: ["email = 'budi.baru@contoh.id'"],
              opsi: [
                "email = 'budi.baru@contoh.id'",
                "email = budi.baru@contoh.id",
              ],
            },
            {
              label: "Target UPDATE",
              terima: ["WHERE id = 1"],
              opsi: ["WHERE id = 1", ""],
            },
            {
              label: "Target DELETE",
              terima: ["WHERE id = 2"],
              opsi: ["WHERE id = 2", "WHERE nama = 'uji'"],
            },
          ],
          "UPDATE pengguna SET {0} {1};\nDELETE FROM pengguna {2};",
          [
            "String SQL memakai kutip tunggal.",
            "WHERE id menargetkan tepat satu baris.",
          ],
          "UPDATE dan DELETE yang aman selalu dibatasi WHERE pada baris target.",
          "Email Budi berubah dan hanya akun uji yang terhapus."
        ),
        pilih(
          "DELETE tanpa WHERE",
          "Di produksi, rekan menjalankan DELETE FROM pengguna; tanpa WHERE untuk menghapus satu akun uji. Akibatnya?",
          [
            [
              "Seluruh baris pengguna terhapus; perintah harus dibatalkan dari backup atau transaksi",
              true,
              "Benar. DELETE tanpa WHERE menghapus semua baris.",
            ],
            [
              "Hanya akun uji yang terhapus karena itu niatnya",
              false,
              "Belum tepat. Database menjalankan perintah, bukan niat.",
            ],
            [
              "Tidak terjadi apa-apa karena tabel terkunci",
              false,
              "Belum tepat. Perintah itu valid dan berbahaya.",
            ],
          ],
          [
            "Apa batas DELETE tanpa WHERE?",
            "Tidak ada batas: semua baris hilang.",
          ],
          "DELETE dan UPDATE tanpa WHERE menyentuh seluruh tabel.",
          "Tim mewajibkan WHERE dan memeriksa jumlah baris terdampak."
        ),
      ],
      "WHERE adalah rem pada UPDATE dan DELETE; tanpa itu seluruh tabel berubah."
    ),
    beSesi(
      "Constraint akun saldo",
      "Tabel akun menyimpan saldo pengguna. Email tidak boleh ganda, saldo tidak boleh negatif, dan saldo awal nol.",
      "Kamu bisa memakai UNIQUE, CHECK, NOT NULL, dan DEFAULT untuk menjaga data.",
      [
        isi(
          "Pasang constraint-nya",
          "Pilih definisi kolom akun yang menjaga aturan saldo.",
          [
            {
              label: "Email",
              terima: ["email TEXT NOT NULL UNIQUE"],
              opsi: ["email TEXT NOT NULL UNIQUE", "email TEXT"],
            },
            {
              label: "Saldo awal nol, tidak negatif",
              terima: ["saldo INTEGER NOT NULL DEFAULT 0 CHECK (saldo >= 0)"],
              opsi: [
                "saldo INTEGER NOT NULL DEFAULT 0 CHECK (saldo >= 0)",
                "saldo INTEGER",
              ],
            },
          ],
          "CREATE TABLE akun (\n  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  {0},\n  {1}\n);",
          [
            "UNIQUE mencegah email ganda.",
            "CHECK (saldo >= 0) menolak saldo negatif di level database.",
          ],
          "Constraint menjaga aturan data di database, bukan hanya di kode aplikasi.",
          "Database menolak email ganda dan saldo negatif."
        ),
        tandai(
          "Baris yang ditolak database",
          "Tandai percobaan INSERT yang ditolak constraint akun.",
          ["email", "saldo"],
          [
            ["budi@contoh.id (sudah ada)", "10000"],
            ["sari@contoh.id", "-5000"],
            ["dewi@contoh.id", "0"],
            ["rudi@contoh.id", "25000"],
          ],
          [0, 1],
          [
            "Email ganda dan saldo negatif melanggar aturan.",
            "Saldo nol dan positif dengan email baru diterima.",
          ],
          "UNIQUE dan CHECK menolak data yang melanggar aturan sejak pintu masuk.",
          "Hanya akun yang valid yang tersimpan."
        ),
      ],
      "Constraint adalah penjaga terakhir data: aturan penting ditegakkan database sendiri."
    ),
    beSesi(
      "Pesanan beserta nama pemesan",
      "Laporan toko butuh id pesanan, nama pengguna, dan total. Nama tinggal di tabel pengguna, pesanan menyimpan pengguna_id.",
      "Kamu bisa menggabungkan dua tabel dengan JOIN pada kunci relasi.",
      [
        isi(
          "Susun JOIN-nya",
          "Isi gabungan tabel pesanan dan pengguna.",
          [
            {
              label: "Kolom laporan",
              terima: ["pesanan.id, pengguna.nama, pesanan.total"],
              opsi: ["pesanan.id, pengguna.nama, pesanan.total", "*"],
            },
            {
              label: "Tabel gabungan",
              terima: ["JOIN pengguna"],
              opsi: ["JOIN pengguna", "JOIN produk"],
            },
            {
              label: "Syarat relasi",
              terima: ["ON pesanan.pengguna_id = pengguna.id"],
              opsi: [
                "ON pesanan.pengguna_id = pengguna.id",
                "ON pesanan.id = pengguna.id",
              ],
            },
          ],
          "SELECT {0}\nFROM pesanan {1} {2};",
          [
            "Nama diambil dari tabel pengguna.",
            "Kunci asing pengguna_id menunjuk id pengguna.",
          ],
          "JOIN menggabungkan baris terkait lewat kunci asing dan primary key.",
          "Laporan menampilkan tiap pesanan dengan nama pemesannya."
        ),
        pilih(
          "Nama disalin ke pesanan",
          "Ada usul menyalin nama pengguna ke tiap pesanan agar tidak perlu JOIN. Masalah jangka panjangnya?",
          [
            [
              "Nama bisa berubah dan salinan lama menjadi tidak konsisten; relasi dengan JOIN menjaga satu sumber kebenaran",
              true,
              "Benar. Duplikasi data mengundang inkonsistensi.",
            ],
            [
              "Tidak ada masalah sama sekali",
              false,
              "Belum tepat. Salinan nama akan basi saat pengguna ganti nama.",
            ],
            [
              "JOIN selalu terlalu lambat untuk dipakai",
              false,
              "Belum tepat. JOIN pada kunci terindeks adalah operasi normal.",
            ],
          ],
          [
            "Apa yang terjadi saat nama pengguna berubah?",
            "Salinan di banyak pesanan harus ikut diubah.",
          ],
          "Data disimpan sekali dan digabungkan dengan JOIN saat dibaca.",
          "Skema tetap ternormalisasi dan laporan memakai JOIN."
        ),
      ],
      "Relasi menyimpan data sekali; JOIN merakitnya kembali saat laporan dibutuhkan."
    ),
    beSesi(
      "Pendapatan per pengguna",
      "Pemilik toko ingin jumlah pesanan dan total pendapatan per pengguna, hanya pengguna dengan lebih dari dua pesanan.",
      "Kamu bisa memakai COUNT, SUM, GROUP BY, dan HAVING.",
      [
        isi(
          "Susun agregasinya",
          "Isi fungsi agregat dan saringan kelompoknya.",
          [
            {
              label: "Jumlah pesanan",
              terima: ["COUNT(*) AS jumlah_pesanan"],
              opsi: ["COUNT(*) AS jumlah_pesanan", "SUM(*) AS jumlah_pesanan"],
            },
            {
              label: "Total pendapatan",
              terima: ["SUM(total) AS pendapatan"],
              opsi: ["SUM(total) AS pendapatan", "COUNT(total) AS pendapatan"],
            },
            {
              label: "Kelompok per pengguna",
              terima: ["GROUP BY pengguna_id"],
              opsi: ["GROUP BY pengguna_id", "ORDER BY pengguna_id"],
            },
            {
              label: "Hanya lebih dari dua pesanan",
              terima: ["HAVING COUNT(*) > 2"],
              opsi: ["HAVING COUNT(*) > 2", "WHERE COUNT(*) > 2"],
            },
          ],
          "SELECT pengguna_id, {0}, {1}\nFROM pesanan {2} {3};",
          [
            "COUNT menghitung baris, SUM menjumlah nilai.",
            "Saringan hasil agregat memakai HAVING, bukan WHERE.",
          ],
          "GROUP BY mengelompokkan, COUNT dan SUM mengagregasi, HAVING menyaring kelompok.",
          "Laporan menampilkan pengguna setia beserta total belanjanya."
        ),
        tandai(
          "Kelompok yang lolos HAVING",
          "Tandai pengguna yang muncul pada laporan lebih dari dua pesanan.",
          ["pengguna_id", "jumlah pesanan"],
          [
            ["1", "5"],
            ["2", "2"],
            ["3", "3"],
            ["4", "1"],
          ],
          [0, 2],
          [
            "Lebih dari dua berarti 3 ke atas.",
            "Pengguna 2 pas dua, tidak lolos.",
          ],
          "HAVING COUNT(*) > 2 hanya meloloskan kelompok berisi tiga pesanan atau lebih.",
          "Laporan berisi pengguna 1 dan 3."
        ),
      ],
      "Agregasi merangkum banyak baris menjadi angka per kelompok yang bisa ditindaklanjuti."
    ),
  ],
}
