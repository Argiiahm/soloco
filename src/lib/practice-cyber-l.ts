import type { PracticeSession } from "./practice"
import { isi, kode, pilih, sesi, tandai, term, urut } from "./practice-build"

/* Praktik Keamanan Siber course 23-24 (16 lesson).
   Contoh serangan hanya di aplikasi lab milik sendiri untuk diperbaiki. */

export const PRACTICE_CYBER_L: Record<number, PracticeSession[]> = {
  23: [
    // Secure by default
    sesi(
      "Fitur berbahaya yang menyala sendiri",
      "Aplikasi inventaris gudang di Cikarang dirilis dengan mode debug aktif, akun admin bawaan, dan berbagi berkas publik menyala secara default. Kamu mengubah bawaannya jadi aman.",
      "Kamu bisa membuat konfigurasi bawaan yang aman tanpa mengandalkan pengguna mengutak-atik.",
      [
        tandai(
          "Tandai bawaan yang berbahaya",
          "Tandai konfigurasi bawaan rilis yang harus diubah sebelum aplikasi dipakai.",
          ["Bawaan", "Keterangan"],
          [
            ["Mode debug aktif di production", "membocorkan detail"],
            ["Enkripsi koneksi menyala", "aman"],
            ["Akun admin/admin bawaan", "kredensial publik"],
            ["Berbagi berkas publik menyala", "data terbuka"],
            ["Pembaruan otomatis aktif", "aman"],
            ["Hak pengguna baru = admin", "hak berlebihan"],
          ],
          [0, 2, 3, 5],
          ["Yang berbahaya: debug, akun bawaan, publik, hak admin.", "Empat bawaan itu membuka pintu sebelum ada yang sadar."],
          "Keamanan yang bergantung pada semua orang ingat mengaktifkan sendiri akan gagal.",
          "Empat bawaan berbahaya masuk daftar perbaikan rilis."
        ),
        isi(
          "Rancang bawaan aman",
          "Isi keputusan bawaan untuk rilis berikutnya.",
          [
            { label: "Akun pertama dibuat dengan", terima: ["password acak sekali pakai", "setup wizard", "password acak"], opsi: ["Password acak sekali pakai saat setup", "admin/admin", "Tanpa password"] },
            { label: "Fitur berbagi publik secara bawaan", terima: ["mati", "nonaktif"], opsi: ["Mati, diaktifkan sadar per berkas", "Menyala untuk semua", "Menyala untuk admin saja tanpa catatan"] },
          ],
          "Setup memakai {0}; berbagi publik {1} secara bawaan.",
          ["Tidak ada kredensial bawaan yang dikenal publik.", "Password acak sekali pakai dan fitur publik mati."],
          "Secure by default berarti jalan termudah adalah jalan yang aman.",
          "Bawaan rilis berikutnya aman sejak instalasi."
        ),
        pilih(
          "Tantangan: peringatan yang bisa dilewati",
          "Aplikasi memberi peringatan keamanan yang bisa diklik lewati tanpa membaca. Masalahnya?",
          [
            ["Pengguna terbiasa melewati; kontrol yang bisa dilewati diam-diam bukan kontrol", true, "Benar. Bawaan aman mengalahkan peringatan yang diabaikan."],
            ["Peringatan membuat aplikasi lambat", false, "Bukan soal kecepatan."],
            ["Tidak masalah, tanggung jawab pengguna", false, "Desain yang mengandalkan kewaspadaan semua orang akan gagal."],
          ],
          ["Apa yang dilakukan pengguna sibuk pada peringatan?", "Mereka melewatinya; bawaan harus sudah aman."],
          "Rancang agar pilihan aman adalah pilihan bawaan, bukan hasil membaca peringatan.",
          "Peringatan diganti bawaan aman dan blokir keras untuk yang kritis."
        ),
      ],
      "Bawaan aman: fitur berbahaya mati, hak minimal, enkripsi menyala.",
      ["Jalan termudah = aman", "Tanpa kredensial bawaan", "Hak minimal sejak awal"]
    ),
    // Fail securely
    sesi(
      "Error yang membuka pintu",
      "Layanan otorisasi aplikasi perbankan lab mengalami timeout ke server izin, dan kode menangkap error lalu mengizinkan akses agar pengguna tidak terganggu. Kamu membalik logikanya.",
      "Kamu bisa membuat kegagalan sistem berakhir menolak, bukan mengizinkan.",
      [
        kode(
          "Gagal berarti menolak",
          "Perbaiki pemeriksaan izin lab: error apa pun menghasilkan penolakan 403, bukan izin.",
          "JavaScript (Node)",
          "async function bolehAkses(user, sumber) {\n  try {\n    return await izin.cek(user, sumber);\n  } catch (e) {\n    return true; // jangan ganggu pengguna\n  }\n}",
          [
            ["Error menghasilkan penolakan", "catch[\\s\\S]*return false"],
            ["Tidak ada return true di jalur error", "^(?![\\s\\S]*jangan ganggu)"],
          ],
          "async function bolehAkses(user, sumber) {\n  try {\n    return await izin.cek(user, sumber);\n  } catch (e) {\n    log.error('cek izin gagal', e);\n    return false;\n  }\n}",
          ["Keadaan gagal harus keadaan aman: menolak.", "Di catch, catat error dan return false."],
          "Fail open mengubah gangguan kecil menjadi celah otorisasi penuh.",
          "Timeout server izin kini menolak akses dan tercatat di log."
        ),
        tandai(
          "Tandai jalur gagal yang terbuka",
          "Tandai perilaku gagal yang berbahaya di aplikasi lab.",
          ["Perilaku", "Keterangan"],
          [
            ["Verifikasi signature error, token diterima", "fail open"],
            ["Database izin down, akses ditolak 503", "fail secure"],
            ["Captcha gagal dimuat, login tanpa captcha diteruskan", "fail open"],
            ["Sertifikat tidak valid, koneksi diputus", "fail secure"],
            ["Rate limiter error, semua request lolos tanpa batas", "fail open"],
          ],
          [0, 2, 4],
          ["Yang berbahaya adalah gagal yang mengizinkan.", "Token diterima, captcha dilewati, limit hilang adalah fail open."],
          "Penyerang cukup membuat sistem error bila error berarti terbuka.",
          "Tiga jalur fail open ditandai untuk dibalik."
        ),
        pilih(
          "Tantangan: ketersediaan vs keamanan",
          "Produk khawatir fail secure menurunkan ketersediaan saat layanan izin terganggu. Jawaban yang seimbang?",
          [
            ["Tolak aksi sensitif, izinkan baca data milik sendiri dari cache terverifikasi, dan alert tim", true, "Benar. Degradasi terencana, bukan membuka semua."],
            ["Izinkan semua agar tidak ada komplain", false, "Itu fail open yang disengaja."],
            ["Matikan aplikasi total setiap error kecil", false, "Degradasi bertingkat lebih baik daripada mati total."],
          ],
          ["Pisahkan aksi sensitif dari baca biasa.", "Sensitif ditolak, baca terverifikasi lanjut, tim di-alert."],
          "Fail securely bisa dirancang bertingkat tanpa membuka pintu.",
          "Mode degradasi aman disepakati produk dan keamanan."
        ),
      ],
      "Saat ragu, sistem menolak dan mencatat, bukan mengizinkan.",
      ["Error otorisasi = tolak", "Degradasi terencana", "Alert saat kontrol gagal"]
    ),
    // Hardcoded secret
    sesi(
      "Password database di dalam kode",
      "Repositori aplikasi kasir sebuah kafe di Malang ternyata menyimpan password database dan API key pembayaran langsung di kode, dan repo itu pernah publik seminggu. Kamu menanganinya.",
      "Kamu bisa mengeluarkan secret dari kode dan memperlakukan yang bocor sebagai terbakar.",
      [
        urut(
          "Tangani secret yang sudah bocor",
          "Susun penanganan password database yang pernah ada di repo publik.",
          [
            "Rotasi password database dan API key sekarang, anggap yang lama terbakar",
            "Periksa log pemakaian kredensial lama untuk penyalahgunaan",
            "Pindahkan secret ke environment atau secret manager",
            "Pasang secret scanning di pre-commit dan CI",
            "Bersihkan riwayat git bila memungkinkan, tanpa mengandalkan itu sebagai perbaikan",
          ],
          ["Menghapus baris tidak menarik kembali yang sudah tersebar.", "Rotasi dulu, cek log, pindah ke secret manager, scanning, bersihkan riwayat."],
          "Secret di kode menyebar ke salinan dan riwayat; rotasi adalah perbaikan sebenarnya.",
          "Kredensial lama mati, secret baru di secret manager."
        ),
        kode(
          "Baca secret dari environment",
          "Perbaiki konfigurasi lab: password database dibaca dari process.env dan aplikasi menolak jalan bila kosong.",
          "JavaScript (Node)",
          "const db = connect({ host: 'db.internal', password: 'KafeMalang2026!' });",
          [
            ["Membaca dari process.env", "process\\.env\\.DB_PASSWORD"],
            ["Menolak jalan bila secret kosong", "throw|process\\.exit"],
            ["Tidak ada password tertanam", "^(?![\\s\\S]*KafeMalang)"],
          ],
          "const password = process.env.DB_PASSWORD;\nif (!password) throw new Error('DB_PASSWORD belum diatur');\nconst db = connect({ host: 'db.internal', password });",
          ["Secret datang dari environment, bukan kode.", "process.env.DB_PASSWORD plus throw bila kosong."],
          "Kode boleh dibaca siapa pun di tim; secret tidak boleh ikut di dalamnya.",
          "Password keluar dari kode, aplikasi gagal jalan tanpa secret."
        ),
        term(
          "Tantangan: pindai riwayat repo",
          "Di terminal lab, jalankan pemindai secret gitleaks pada repo aplikasi untuk memeriksa seluruh riwayat commit.",
          "Repo lab: ./aplikasi-kasir\nTujuan: temukan secret lama di riwayat, bukan hanya file saat ini.",
          ["gitleaks\\s+detect.*--source\\s+\\.?/?aplikasi-kasir|gitleaks\\s+detect"],
          ["gitleaks detect memindai riwayat git.", "gitleaks detect --source ./aplikasi-kasir"],
          "Secret scanning menemukan kebocoran lama yang tidak terlihat di file saat ini.",
          "Pemindaian menemukan 2 secret lama; keduanya sudah dirotasi.",
          [["grep", "grep hanya melihat file saat ini; riwayat commit tetap menyimpan secret lama."]]
        ),
      ],
      "Secret di luar kode, yang bocor dirotasi, pemindaian mencegah terulang.",
      ["Rotasi yang terbakar", "Environment atau secret manager", "Secret scanning di CI"]
    ),
    // Allow-list
    sesi(
      "Redirect yang bisa ke mana saja",
      "Aplikasi pembayaran lab menerima parameter next untuk redirect sesudah login dan meneruskannya ke mana pun, dipakai phishing dengan domain asli. Kamu memasang allow-list.",
      "Kamu bisa memvalidasi dengan allow-list nilai yang dikenal baik.",
      [
        kode(
          "Allow-list tujuan redirect",
          "Perbaiki redirect lab: hanya path internal yang diawali / dan bukan // yang diizinkan; selain itu ke beranda.",
          "JavaScript (Node)",
          "app.get('/login/selesai', (req, res) => {\n  res.redirect(req.query.next || '/');\n});",
          [
            ["Memeriksa path internal", "startsWith\\('/'\\)"],
            ["Menolak protocol-relative //", "!.*startsWith\\('//'\\)"],
            ["Fallback ke beranda", "redirect\\(aman|redirect\\('\\/'\\)"],
          ],
          "app.get('/login/selesai', (req, res) => {\n  const next = req.query.next || '/';\n  const aman = next.startsWith('/') && !next.startsWith('//') ? next : '/';\n  res.redirect(aman);\n});",
          ["Izinkan hanya yang dikenal baik: path internal.", "startsWith('/') dan bukan '//', selain itu '/'."],
          "Allow-list menolak variasi serangan yang belum terpikirkan; deny-list selalu tertinggal.",
          "Redirect ke situs phishing kini jatuh ke beranda."
        ),
        tandai(
          "Tandai validasi deny-list yang rapuh",
          "Tandai pendekatan validasi yang mudah dilewati variasi baru.",
          ["Pendekatan", "Keterangan"],
          [
            ["Blokir kata 'script' pada nama berkas unggahan", "deny-list kata"],
            ["Hanya izinkan ekstensi .jpg .png .pdf", "allow-list"],
            ["Blokir domain phishing yang sudah dikenal", "deny-list domain"],
            ["Hanya izinkan status dari daftar enum", "allow-list"],
            ["Hapus spasi dari input lalu percaya", "pembersihan rapuh"],
          ],
          [0, 2, 4],
          ["Deny-list mengejar variasi; allow-list menetapkan yang sah.", "Blokir kata, blokir domain dikenal, dan hapus spasi adalah rapuh."],
          "Untuk format, redirect, dan peran, allow-list adalah pilihan bawaan.",
          "Validasi rapuh diganti allow-list."
        ),
        isi(
          "Tantangan: allow-list unggahan",
          "Isi kebijakan unggahan dokumen lamaran di portal HR.",
          [
            { label: "Ekstensi yang diizinkan", terima: ["pdf", ".pdf"], opsi: ["PDF saja", "Semua kecuali exe", "Semua berkas"] },
            { label: "Pemeriksaan isi berkas memakai", terima: ["magic bytes", "tipe konten sebenarnya", "signature berkas"], opsi: ["Magic bytes isi berkas", "Ekstensi saja", "Nama berkas"] },
          ],
          "Unggahan hanya {0} dan diverifikasi {1}, disimpan di luar web root.",
          ["Ekstensi bisa dipalsukan; isi berkas diperiksa.", "PDF saja dan magic bytes."],
          "Allow-list ekstensi plus verifikasi isi menutup unggahan berbahaya.",
          "Kebijakan unggahan HR ditetapkan."
        ),
      ],
      "Izinkan yang dikenal baik, tolak sisanya.",
      ["Allow-list mengalahkan deny-list", "Redirect internal saja", "Verifikasi isi berkas"]
    ),
    // Code review
    sesi(
      "Review dengan kacamata penyerang",
      "Pull request fitur ekspor laporan di perusahaan distribusi Surabaya menunggu review. Kamu memeriksanya sebagai penyerang: data tak tepercaya masuk dari mana, mengalir ke mana, siapa yang boleh.",
      "Kamu bisa melakukan code review keamanan yang menemukan cacat logika.",
      [
        tandai(
          "Tandai temuan review yang serius",
          "Tandai baris perubahan yang merupakan temuan keamanan serius.",
          ["Perubahan", "Keterangan"],
          [
            ["Query ekspor menggabung nama cabang dari query string", "injection"],
            ["Variabel diganti namanya lebih jelas", "kosmetik"],
            ["Endpoint ekspor tanpa cek peran, semua login bisa", "otorisasi hilang"],
            ["Komentar ditambah di fungsi laporan", "kosmetik"],
            ["Nama berkas ekspor dari input dipakai jadi path", "path traversal"],
          ],
          [0, 2, 4],
          ["Ikuti data tak tepercaya sampai ke sink-nya.", "Query gabungan, tanpa cek peran, dan path dari input adalah temuan."],
          "Review menemukan cacat logika dan desain yang tidak terlihat alat otomatis.",
          "Tiga temuan serius dikembalikan ke penulis PR."
        ),
        urut(
          "Alur review keamanan PR",
          "Susun urutan memeriksa pull request dengan kacamata penyerang.",
          [
            "Pahami fitur dan data sensitif yang disentuhnya",
            "Telusuri input tak tepercaya sampai ke query, file, dan HTML",
            "Periksa autentikasi dan otorisasi tiap endpoint baru",
            "Periksa jalur error: gagal terbuka atau tertutup",
            "Minta pengujian untuk kasus penyalahgunaan, bukan hanya jalur bahagia",
          ],
          ["Mulai dari data dan aliran, akhiri dengan pengujian penyalahgunaan.", "Pahami fitur, telusuri input, cek otorisasi, cek error, minta uji abuse."],
          "Pertanyaan review yang baik: dari mana data masuk, ke mana mengalir, siapa boleh, bagaimana gagalnya.",
          "Checklist review keamanan dipakai tim."
        ),
        pilih(
          "Tantangan: PR besar 2.000 baris",
          "PR fitur besar 2.000 baris datang menjelang rilis. Cara review yang bertanggung jawab?",
          [
            ["Minta dipecah jadi PR kecil yang bisa direview, tunda yang tidak kritis", true, "Benar. PR raksasa tidak bisa direview dengan sungguh-sungguh."],
            ["Setujui cepat agar rilis tidak terlambat", false, "Persetujuan tanpa review adalah stempel, bukan kontrol."],
            ["Hanya jalankan linter lalu setujui", false, "Linter tidak menemukan cacat otorisasi dan logika."],
          ],
          ["Ukuran PR menentukan kualitas review.", "Pecah PR, review sungguhan, tunda sisanya."],
          "Review yang tidak mungkin dilakukan sama dengan tidak ada review.",
          "Batas ukuran PR disepakati tim."
        ),
      ],
      "Review keamanan menelusuri data, hak, dan jalur gagal.",
      ["Ikuti data tak tepercaya", "Cek otorisasi endpoint baru", "PR kecil bisa direview"]
    ),
    // Static analysis
    sesi(
      "SAST menangkap query gabungan",
      "Pipeline aplikasi inventaris menjalankan static analysis dan menandai query yang digabung string serta fungsi hash lemah. Kamu menindaklanjuti temuannya.",
      "Kamu bisa memakai SAST sebagai gerbang dan memilah temuannya.",
      [
        tandai(
          "Pilah temuan SAST",
          "Tandai temuan yang benar-benar harus diperbaiki sebelum merge.",
          ["Temuan", "Keterangan"],
          [
            ["Query digabung input pengguna di pencarian", "injection nyata"],
            ["MD5 untuk hash password", "kriptografi lemah"],
            ["MD5 untuk checksum berkas unduhan publik", "bukan keamanan"],
            ["Secret tertanam di konfigurasi", "kredensial bocor"],
            ["Nama variabel terlalu pendek", "gaya kode"],
          ],
          [0, 1, 3],
          ["Bedakan konteks keamanan dan bukan.", "Injection, MD5 password, dan secret tertanam wajib diperbaiki."],
          "SAST menemukan pola; manusia menilai konteksnya.",
          "Tiga temuan wajib diperbaiki, dua dicatat sebagai bukan isu."
        ),
        kode(
          "Perbaiki temuan query gabungan",
          "Perbaiki query pencarian lab menjadi parameter terikat.",
          "JavaScript (Node)",
          "const rows = await db.query(\"SELECT * FROM barang WHERE nama LIKE '%\" + q + \"%'\");",
          [
            ["Memakai placeholder parameter", "\\?|\\$1"],
            ["Nilai q dikirim sebagai parameter", "\\[.*q.*\\]|\\[\\s*`%"],
            ["Tidak menggabung q ke string query", "^(?![\\s\\S]*\\+ q \\+)"],
          ],
          "const rows = await db.query('SELECT * FROM barang WHERE nama LIKE ?', [`%${q}%`]);",
          ["Data dan perintah SQL harus terpisah.", "Placeholder ? dan parameter [`%${q}%`]."],
          "Parameterized query menutup injection yang ditandai SAST.",
          "Temuan injection tertutup dan terverifikasi pemindaian ulang."
        ),
        pilih(
          "Tantangan: gerbang SAST yang berisik",
          "SAST menghasilkan 400 temuan lama dan tim mulai mengabaikannya. Perbaikan prosesnya?",
          [
            ["Gerbang hanya untuk temuan baru yang kritis, temuan lama dibakar bertahap dengan pemilik dan tenggat", true, "Benar. Gerbang yang berisik diabaikan; fokus pada yang baru dan kritis."],
            ["Matikan SAST agar pipeline hijau", false, "Memadamkan alarm bukan memperbaiki kebakaran."],
            ["Wajibkan semua 400 selesai minggu ini", false, "Tidak realistis dan akan diabaikan juga."],
          ],
          ["Alarm yang selalu bunyi tidak didengar.", "Gerbang temuan baru kritis, utang lama dibakar bertahap."],
          "SAST efektif bila sinyalnya dipercaya tim.",
          "Kebijakan gerbang SAST diperbaiki."
        ),
      ],
      "SAST di CI, temuan dipilah konteksnya, gerbang untuk yang kritis.",
      ["Pola berbahaya tertangkap dini", "Manusia menilai konteks", "Gerbang jangan berisik"]
    ),
    // Dependency pinning
    sesi(
      "Build yang berubah sendiri",
      "Aplikasi kasir tiba-tiba rusak padahal tidak ada commit baru: rentang versi longgar menarik rilis dependensi baru semalam. Kamu mengunci versinya.",
      "Kamu bisa mengunci dependensi dengan lockfile dan memperbaruinya secara sadar.",
      [
        isi(
          "Keputusan penguncian versi",
          "Isi kebijakan dependensi tim.",
          [
            { label: "Versi persis dicatat di", terima: ["lockfile", "package-lock.json"], opsi: ["Lockfile yang di-commit", "Ingatan developer", "Komentar kode"] },
            { label: "Pembaruan dependensi dilakukan", terima: ["terjadwal dengan pengujian", "berkala teruji", "sadar dan teruji"], opsi: ["Terjadwal dengan pengujian", "Otomatis tanpa uji ke production", "Tidak pernah"] },
          ],
          "Versi dikunci di {0}; pembaruan {1}, bukan menarik rilis liar saat build.",
          ["Build yang sama harus menghasilkan artefak yang sama.", "Lockfile di-commit, pembaruan terjadwal teruji."],
          "Lockfile adalah catatan keputusan versi, bukan berkas sampah.",
          "Kebijakan pinning dependensi ditetapkan."
        ),
        term(
          "Pasang persis dari lockfile di CI",
          "Di terminal lab, jalankan instalasi CI yang mematuhi lockfile persis dan gagal bila tidak cocok, memakai npm ci.",
          "Repo lab dengan package-lock.json\nTujuan: CI memasang pohon dependensi yang sama persis.",
          ["npm\\s+ci\\b"],
          ["npm ci memasang persis dari lockfile.", "npm ci"],
          "npm ci membuat build dapat diulang dan menolak lockfile yang tidak sinkron.",
          "CI memasang versi yang sama dengan mesin developer.",
          [["npm install", "npm install bisa mengubah lockfile dan menarik versi baru; CI harus memakai npm ci."]]
        ),
        tandai(
          "Tantangan: tanda rantai pasok bermasalah",
          "Tandai tanda dependensi yang harus dicurigai sebelum diperbarui.",
          ["Tanda", "Keterangan"],
          [
            ["Paket populer berganti maintainer dan rilis mayor mendadak", "pengambilalihan"],
            ["Pembaruan patch dari maintainer lama dengan changelog jelas", "wajar"],
            ["Skrip postinstall baru mengunduh biner dari internet", "berbahaya"],
            ["Versi baru menambal CVE yang diumumkan", "wajar"],
            ["Paket kecil tiba-tiba menambah 40 dependensi transitif", "mencurigakan"],
          ],
          [0, 2, 4],
          ["Perubahan kepemilikan dan perilaku instalasi adalah alarm.", "Ganti maintainer, postinstall unduh biner, dan ledakan transitif dicurigai."],
          "Pinning memberi waktu menilai rilis baru sebelum masuk build.",
          "Pembaruan mencurigakan ditahan untuk ditinjau."
        ),
      ],
      "Lockfile mengunci, pembaruan sadar dan teruji.",
      ["Build dapat diulang", "npm ci di pipeline", "Nilai rilis baru sebelum masuk"]
    ),
    // Error handling
    sesi(
      "Pesan error yang membocorkan dapur",
      "API aplikasi pendaftaran sekolah di Bogor mengembalikan stack trace, query SQL, dan path berkas saat error. Penyerang lab memanennya untuk memetakan sistem. Kamu merapikan error handling-nya.",
      "Kamu bisa memberi pesan generik ke pengguna dan detail ke log dengan ID korelasi.",
      [
        kode(
          "Error generik plus ID korelasi",
          "Perbaiki handler error lab: catat detail ke log dengan ID korelasi, balas pesan generik berisi ID itu.",
          "JavaScript (Node)",
          "app.use((err, req, res, next) => {\n  res.status(500).json({ error: err.stack, query: err.sql });\n});",
          [
            ["Mencatat detail ke log server", "log\\.error"],
            ["Membalas pesan generik", "Terjadi kesalahan|Silakan coba lagi"],
            ["Tidak membocorkan stack atau SQL", "^(?![\\s\\S]*err\\.stack)"],
          ],
          "app.use((err, req, res, next) => {\n  const id = crypto.randomUUID();\n  log.error({ id, err }, 'request gagal');\n  res.status(500).json({ error: 'Terjadi kesalahan, silakan coba lagi', id });\n});",
          ["Detail ke log, generik ke pengguna, dihubungkan ID korelasi.", "log.error dengan id, respons generik plus id."],
          "Pesan error yang terlalu jujur adalah peta gratis untuk penyerang.",
          "Respons error kini generik; detail aman di log."
        ),
        tandai(
          "Tandai bocoran lewat error",
          "Tandai respons error yang membocorkan informasi berguna bagi penyerang.",
          ["Respons", "Keterangan"],
          [
            ["'Pengguna tidak ditemukan' vs 'password salah' berbeda", "enumerasi akun"],
            ["'Login gagal, periksa kembali data Anda'", "generik"],
            ["Stack trace dengan path /var/www dan versi library", "peta sistem"],
            ["'Terjadi kesalahan, ID: 8f3a'", "generik + korelasi"],
            ["Query SQL lengkap dengan nama tabel", "struktur database"],
          ],
          [0, 2, 4],
          ["Yang membedakan dan yang memetakan adalah bocoran.", "Enumerasi akun, stack trace, dan SQL lengkap berbahaya."],
          "Error handling adalah bagian dari permukaan serangan.",
          "Tiga bocoran error ditutup."
        ),
        pilih(
          "Tantangan: debug di production",
          "Developer meminta mode debug dinyalakan di production agar cepat menemukan bug. Keputusanmu?",
          [
            ["Tolak; gunakan log terstruktur dan ID korelasi, debug hanya di lingkungan uji", true, "Benar. Detail debug di production adalah bocoran untuk semua orang."],
            ["Setujui seminggu saja", false, "Seminggu cukup untuk dipanen pemindai otomatis."],
            ["Setujui asal hanya IP kantor", false, "Pembatasan IP mudah salah konfigurasi; log adalah jalan benar."],
          ],
          ["Observabilitas lewat log, bukan lewat respons pengguna.", "Log dan korelasi menggantikan debug production."],
          "Kebutuhan debug dipenuhi tanpa membocorkan isi sistem.",
          "Mode debug production dilarang kebijakan."
        ),
      ],
      "Generik ke pengguna, detail ke log, ID korelasi menghubungkan.",
      ["Tanpa stack trace ke klien", "Cegah enumerasi akun", "Log terstruktur"]
    ),
  ],
  24: [
    // eval
    sesi(
      "Kalkulator yang menjalankan string pengguna",
      "Fitur hitung diskon aplikasi toko online lab memakai eval atas masukan pengguna. String berbahaya menjalankan kode dengan hak aplikasi. Kamu menggantinya dengan parser aman.",
      "Kamu bisa menghilangkan eval dan kerabatnya dari kode.",
      [
        kode(
          "Ganti eval dengan perhitungan aman",
          "Perbaiki hitung diskon lab: parse angka dengan Number, validasi rentang 0-100, hitung tanpa eval.",
          "JavaScript",
          "function diskon(harga, persenInput) {\n  return harga - eval(harga + '*' + persenInput + '/100');\n}",
          [
            ["Mem-parse angka dengan Number", "Number\\(persenInput\\)"],
            ["Memvalidasi rentang persen", ">= 0|<= 100|isFinite"],
            ["Tidak memakai eval", "^(?![\\s\\S]*eval\\()"],
          ],
          "function diskon(harga, persenInput) {\n  const persen = Number(persenInput);\n  if (!Number.isFinite(persen) || persen < 0 || persen > 100) throw new Error('persen tidak valid');\n  return harga - (harga * persen) / 100;\n}",
          ["Masukan adalah data, bukan program.", "Number, cek isFinite dan rentang, hitung aritmetika biasa."],
          "eval mengubah penyuntikan data menjadi penulisan program.",
          "Kalkulator diskon aman dari string berbahaya."
        ),
        tandai(
          "Tandai kerabat eval",
          "Tandai pola yang sama berbahayanya dengan eval bila menerima data pengguna.",
          ["Pola", "Keterangan"],
          [
            ["new Function(isiPengguna)", "kompilasi string"],
            ["setTimeout(stringPengguna, 0)", "string dieksekusi"],
            ["JSON.parse(data)", "parse data"],
            ["innerHTML = namaPengguna", "markup dieksekusi handler"],
            ["textContent = namaPengguna", "teks aman"],
          ],
          [0, 1, 3],
          ["Yang menjalankan string sebagai kode atau markup berbahaya.", "Function, setTimeout string, dan innerHTML adalah kerabat eval."],
          "CSP tanpa unsafe-eval membantu menangkap pola ini di browser.",
          "Pola berbahaya didaftarkan untuk dibersihkan."
        ),
        pilih(
          "Tantangan: CSP melawan eval",
          "CSP tanpa 'unsafe-eval' dipasang. Apa manfaatnya terhadap eval?",
          [
            ["Browser menolak eval dan Function, jadi sisa pola lama ketahuan dan tidak berjalan", true, "Benar. CSP menjadi jaring pengaman dan alat deteksi."],
            ["CSP membuat eval jadi aman", false, "CSP memblokir, bukan mengamankan eval."],
            ["CSP mempercepat eval", false, "Tidak ada hubungannya dengan kecepatan."],
          ],
          ["Jaring pengaman di browser.", "Tanpa unsafe-eval, eval ditolak browser."],
          "Hilangkan eval di kode, kunci dengan CSP.",
          "CSP ketat dipasang sebagai jaring pengaman."
        ),
      ],
      "Data pengguna tidak pernah menjadi kode yang dijalankan.",
      ["Tanpa eval dan Function", "Parse dan validasi angka", "CSP tanpa unsafe-eval"]
    ),
    // Prototype pollution
    sesi(
      "JSON yang mengubah semua objek",
      "API aplikasi lab menggabungkan JSON request ke objek konfigurasi dengan merge rekursif. Kunci __proto__ dari klien mengubah Object.prototype dan membuat semua pengguna tiba-tiba admin. Kamu menutupnya.",
      "Kamu bisa menolak kunci berbahaya saat menggabungkan objek dari klien.",
      [
        kode(
          "Tolak kunci prototype",
          "Perbaiki merge lab: tolak kunci __proto__, constructor, dan prototype dari objek klien.",
          "JavaScript",
          "function gabung(target, sumber) {\n  for (const k in sumber) target[k] = sumber[k];\n  return target;\n}",
          [
            ["Menolak __proto__ dan constructor", "__proto__[\\s\\S]*constructor"],
            ["Melewati kunci berbahaya", "continue|throw"],
          ],
          "const TERLARANG = new Set(['__proto__', 'constructor', 'prototype']);\nfunction gabung(target, sumber) {\n  for (const k of Object.keys(sumber)) {\n    if (TERLARANG.has(k)) continue;\n    target[k] = sumber[k];\n  }\n  return target;\n}",
          ["Tiga kunci yang menyentuh prototype harus ditolak.", "Set berisi __proto__, constructor, prototype; continue bila cocok."],
          "Prototype pollution mengubah leluhur semua objek lewat satu kunci JSON.",
          "Kunci __proto__ dari klien kini diabaikan."
        ),
        tandai(
          "Tandai payload pollution",
          "Tandai payload JSON yang mencoba mencemari prototype.",
          ["Payload", "Isi"],
          [
            ["{\"nama\": \"Sari\"}", "biasa"],
            ["{\"__proto__\": {\"isAdmin\": true}}", "pollution langsung"],
            ["{\"constructor\": {\"prototype\": {\"isAdmin\": true}}}", "pollution lewat constructor"],
            ["{\"alamat\": {\"kota\": \"Solo\"}}", "bersarang biasa"],
            ["{\"__proto__.isAdmin\": true}", "kunci bertitik berbahaya"],
          ],
          [1, 2, 4],
          ["Cari __proto__ dan constructor.prototype dalam bentuk apa pun.", "Payload 2, 3, dan 5 adalah percobaan pollution."],
          "Merge rekursif dan parser query adalah titik masuk klasiknya.",
          "Payload pollution dikenali untuk pengujian."
        ),
        pilih(
          "Tantangan: pertahanan berlapis",
          "Selain menolak kunci, pertahanan tambahan apa yang masuk akal?",
          [
            ["Object.create(null) untuk peta dari klien dan bekukan prototype di titik masuk", true, "Benar. Objek tanpa prototype tidak bisa dicemari lewat leluhur."],
            ["Ganti nama variabel target", false, "Nama variabel tidak berpengaruh."],
            ["Encode JSON dengan base64", false, "Encoding tidak mengubah isi kunci."],
          ],
          ["Objek tanpa leluhur tidak punya prototype untuk dicemari.", "Object.create(null) dan Object.freeze(Object.prototype)."],
          "Tolak kunci, pakai objek tanpa prototype, dan uji regresinya.",
          "Pertahanan pollution berlapis diterapkan."
        ),
      ],
      "Kunci __proto__ dan constructor tidak pernah digabungkan dari klien.",
      ["Tolak tiga kunci terlarang", "Object.create(null) untuk peta klien", "Uji payload pollution"]
    ),
    // Supply chain JS
    sesi(
      "Paket kecil yang menguasai build",
      "Aplikasi web perusahaan menarik 800 paket transitif npm. Satu paket kecil berganti maintainer dan rilis barunya menambah skrip postinstall. Kamu menilai risikonya.",
      "Kamu bisa mengelola risiko rantai pasok JavaScript.",
      [
        tandai(
          "Tandai sinyal bahaya paket",
          "Tandai tanda paket yang harus ditahan sebelum masuk build.",
          ["Tanda", "Keterangan"],
          [
            ["Maintainer berganti, rilis mayor seminggu kemudian", "pengambilalihan"],
            ["Postinstall baru mengunduh dan menjalankan biner", "eksekusi asing"],
            ["Changelog jelas, patch menambal CVE", "wajar"],
            ["Paket 20 baris menarik 60 dependensi baru", "ledakan transitif"],
            ["Tanda tangan rilis dan provenance tersedia", "sinyal baik"],
          ],
          [0, 1, 3],
          ["Perubahan kepemilikan, eksekusi instalasi, ledakan dependensi.", "Tiga tanda itu menahan pembaruan untuk ditinjau."],
          "Skrip instalasi berjalan di mesin developer dan CI dengan hak penuh.",
          "Pembaruan mencurigakan ditahan dari build."
        ),
        isi(
          "Kebijakan dependensi JS",
          "Isi kebijakan tim untuk paket npm baru.",
          [
            { label: "Paket baru masuk setelah", terima: ["peninjauan", "review", "ditinjau"], opsi: ["Peninjauan maintainer dan skrip instalasi", "Langsung pasang yang paling populer", "Siapa pun boleh tanpa catatan"] },
            { label: "Skrip instalasi dependensi di CI", terima: ["dimatikan", "ignore-scripts", "dibatasi"], opsi: ["Dimatikan dengan --ignore-scripts bila memungkinkan", "Selalu dijalankan", "Dijalankan sebagai root"] },
          ],
          "Paket baru lewat {0}; skrip instalasi {1} di CI.",
          ["Kurangi permukaan eksekusi kode asing.", "Peninjauan dulu, ignore-scripts di CI."],
          "Setiap dependensi adalah kode asing yang kita jalankan dengan sukarela.",
          "Kebijakan paket baru diterbitkan."
        ),
        urut(
          "Tantangan: paket terkompromi terpasang",
          "Susun respons saat paket yang sudah terpasang terbukti disusupi.",
          [
            "Tentukan versi terkompromi dan di mana saja terpasang dari lockfile dan SBOM",
            "Turunkan ke versi aman atau cabut paket, rotasi secret yang bisa diakses build",
            "Periksa log CI dan mesin developer selama versi itu aktif",
            "Rilis ulang artefak bersih dari lockfile yang diperbaiki",
            "Tambah pemantauan advisory dan peninjauan pembaruan",
          ],
          ["Petakan dampak, cabut, rotasi secret, rilis bersih.", "Petakan versi, turunkan/cabut dan rotasi, cek log, rilis ulang, pantau advisory."],
          "Rantai pasok yang disusupi diperlakukan seperti insiden, bukan sekadar bug.",
          "Paket disusupi dicabut dan secret build dirotasi."
        ),
      ],
      "Dependensi ditinjau, dikunci, dan skrip instalasinya dibatasi.",
      ["Tinjau maintainer dan postinstall", "Lockfile dan SBOM", "Insiden paket = rotasi secret"]
    ),
    // SRI
    sesi(
      "Skrip CDN yang harus dibuktikan",
      "Situs perusahaan memuat library dari CDN publik. Bila CDN disusupi, skrip asing berjalan di halaman pelanggan. Kamu memasang Subresource Integrity.",
      "Kamu bisa mengunci berkas CDN dengan hash integrity.",
      [
        kode(
          "Tambahkan integrity dan crossorigin",
          "Perbaiki tag skrip lab: tambahkan atribut integrity berisi hash sha384 dan crossorigin anonymous.",
          "HTML",
          "<script src=\"https://cdn.contoh.id/lib-2.1.js\"></script>",
          [
            ["Atribut integrity sha384", "integrity=\"sha384-"],
            ["crossorigin anonymous", "crossorigin=\"anonymous\""],
          ],
          "<script src=\"https://cdn.contoh.id/lib-2.1.js\" integrity=\"sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC\" crossorigin=\"anonymous\"></script>",
          ["Hash berkas disematkan di tag.", "integrity sha384-... dan crossorigin anonymous."],
          "Berkas berubah satu byte pun, browser menolak menjalankannya.",
          "Skrip CDN terkunci hash-nya."
        ),
        pilih(
          "CDN mengganti berkas diam-diam",
          "CDN menyajikan berkas yang berubah tanpa pemberitahuan. Apa yang terjadi dengan SRI?",
          [
            ["Browser menolak menjalankan berkas karena hash tidak cocok", true, "Benar. Itulah gunanya SRI: perubahan terdeteksi dan diblokir."],
            ["Browser tetap menjalankan versi baru", false, "Hash tidak cocok berarti ditolak."],
            ["SRI memperbarui hash otomatis", false, "Hash di tag adalah keputusan kita, tidak berubah sendiri."],
          ],
          ["Hash adalah janji isi berkas.", "Tidak cocok berarti browser menolak."],
          "SRI mengubah kepercayaan pada CDN menjadi verifikasi kriptografis.",
          "Perilaku SRI dipahami tim frontend."
        ),
        isi(
          "Tantangan: kapan hash diperbarui",
          "Isi prosedur memperbarui library CDN.",
          [
            { label: "Hash integrity baru diambil dari", terima: ["berkas rilis resmi", "berkas resmi yang diverifikasi", "situs resmi library", "rilis resmi"], opsi: ["Berkas rilis resmi yang diverifikasi", "Berkas apa pun dari CDN saat itu", "Tebakan"] },
            { label: "Versi library di URL harus", terima: ["terkunci", "spesifik", "persis"], opsi: ["Terkunci ke versi persis", "Selalu latest", "Tanpa versi"] },
          ],
          "Hash diambil dari {0} dan URL versi {1}; pembaruan adalah perubahan sadar yang direview.",
          ["Latest yang berubah sendiri mengalahkan SRI.", "Rilis resmi terverifikasi dan versi terkunci."],
          "SRI dan pinning versi bekerja sebagai pasangan.",
          "Prosedur pembaruan CDN ditetapkan."
        ),
      ],
      "SRI mengunci isi berkas CDN dengan hash.",
      ["integrity + crossorigin", "Versi URL terkunci", "Hash dari rilis resmi"]
    ),
    // postMessage
    sesi(
      "Iframe yang mendengar siapa saja",
      "Halaman pembayaran lab menerima postMessage dari iframe dan langsung menulis isinya ke DOM tanpa memeriksa origin. Situs asing bisa mengirim pesan yang sama. Kamu memperbaikinya.",
      "Kamu bisa memvalidasi origin dan isi pesan antarjendela.",
      [
        kode(
          "Periksa origin pengirim",
          "Perbaiki handler pesan lab: hanya terima dari https://pay.contoh.id dan tampilkan dengan textContent.",
          "JavaScript (browser)",
          "window.addEventListener('message', (e) => {\n  document.getElementById('status').innerHTML = e.data.status;\n});",
          [
            ["Memeriksa e.origin persis", "e\\.origin !== 'https://pay\\.contoh\\.id'|e\\.origin === 'https://pay\\.contoh\\.id'"],
            ["Menampilkan dengan textContent", "textContent"],
            ["Tidak memakai innerHTML dari pesan", "^(?![\\s\\S]*innerHTML)"],
          ],
          "window.addEventListener('message', (e) => {\n  if (e.origin !== 'https://pay.contoh.id') return;\n  document.getElementById('status').textContent = String(e.data.status || '');\n});",
          ["Origin diperiksa persis, isi ditampilkan sebagai teks.", "if e.origin tidak sama, return; lalu textContent."],
          "Handler postMessage tanpa cek origin memberi situs asing kendali atas halaman kita.",
          "Pesan dari origin asing kini diabaikan."
        ),
        tandai(
          "Tandai handler pesan berbahaya",
          "Tandai pola postMessage yang berbahaya.",
          ["Pola", "Keterangan"],
          [
            ["Cek origin dengan indexOf('contoh.id')", "substring bisa dipalsu"],
            ["Cek origin persis sama dengan daftar izin", "aman"],
            ["targetOrigin '*' saat mengirim token", "token bocor ke siapa pun"],
            ["Isi pesan ditulis ke innerHTML", "XSS dari pesan"],
            ["Skema isi pesan divalidasi sebelum dipakai", "aman"],
          ],
          [0, 2, 3],
          ["Substring origin, targetOrigin bintang untuk token, innerHTML pesan.", "Tiga pola itu memberi kendali ke pihak asing."],
          "Origin adalah identitas pengirim; periksa persis, bukan mirip.",
          "Handler berbahaya didaftarkan untuk diperbaiki."
        ),
        pilih(
          "Tantangan: mengirim pesan keluar",
          "Saat mengirim data sensitif lewat postMessage, targetOrigin yang benar?",
          [
            ["Origin tujuan yang persis, bukan '*'", true, "Benar. Bintang berarti jendela mana pun boleh menerima."],
            ["'*' agar selalu sampai", false, "Sampai ke siapa pun, termasuk penyerang."],
            ["Tidak perlu diisi", false, "targetOrigin wajib dan menentukan penerima."],
          ],
          ["Bintang adalah siaran ke semua jendela.", "Sebut origin tujuan secara persis."],
          "Kedua arah postMessage butuh disiplin origin.",
          "Standar postMessage tim ditetapkan."
        ),
      ],
      "Cek origin persis, validasi isi, tampilkan sebagai teks.",
      ["Origin persis bukan substring", "targetOrigin bukan bintang", "Isi pesan adalah data tak tepercaya"]
    ),
    // Client secret
    sesi(
      "Kunci rahasia di bundle publik",
      "Bundle JavaScript aplikasi web perusahaan berisi kunci API admin dan password layanan email, terlihat di source halaman. Kamu memindahkannya ke server.",
      "Kamu bisa mengenali bahwa apa pun di klien bukan rahasia dan merancang ulang alurnya.",
      [
        tandai(
          "Tandai yang bukan rahasia di klien",
          "Tandai nilai di bundle klien yang sebenarnya sudah publik dan berbahaya.",
          ["Nilai", "Keterangan"],
          [
            ["Kunci API admin pembayaran", "kredensial penuh"],
            ["ID analitik publik", "memang publik"],
            ["Password SMTP perusahaan", "kredensial email"],
            ["URL API publik", "memang publik"],
            ["Token penandatangan JWT", "kunci server"],
          ],
          [0, 2, 4],
          ["Kredensial berkekuatan penuh di klien adalah bocor.", "Kunci admin, password SMTP, dan kunci JWT harus ke server."],
          "Menyebutnya secret tidak membuatnya rahasia bila dikirim ke pengguna.",
          "Tiga kredensial dipindahkan dan dirotasi."
        ),
        urut(
          "Pindahkan rahasia ke backend",
          "Susun pemindahan kunci pembayaran dari bundle ke backend.",
          [
            "Rotasi kunci yang sudah tersebar di bundle publik",
            "Buat endpoint backend yang memanggil layanan pembayaran dengan kunci baru",
            "Frontend memanggil backend dengan token pengguna dan otorisasi",
            "Batasi endpoint backend per pengguna, jumlah, dan rate limit",
            "Pindai bundle dan repo agar secret tidak kembali",
          ],
          ["Kunci lama terbakar, alur baru lewat backend terotorisasi.", "Rotasi, endpoint backend, frontend bertoken, batasi, pindai."],
          "Arsitektur yang benar menaruh rahasia di server dan otorisasi di depannya.",
          "Kunci pembayaran aman di backend."
        ),
        pilih(
          "Tantangan: kunci publik yang memang publik",
          "Mana yang boleh ada di klien?",
          [
            ["Kunci publik yang dirancang publik dan dibatasi domain serta kuota", true, "Benar. Kunci publishable memang untuk klien dengan pembatasan."],
            ["Kunci admin asal di-obfuscate", false, "Obfuscation hanya memperlambat ekstraksi."],
            ["Password database asal dienkripsi di bundle", false, "Kunci dekripsinya ikut di bundle juga."],
          ],
          ["Publishable key berbeda dari secret key.", "Kunci publik terbatas boleh; rahasia tidak."],
          "Bedakan kunci yang dirancang publik dari rahasia yang bocor.",
          "Kebijakan kunci klien diluruskan."
        ),
      ],
      "Rahasia tinggal di server; klien hanya memegang yang publik terbatas.",
      ["Bundle adalah publik", "Obfuscation bukan perlindungan", "Rotasi yang tersebar"]
    ),
    // Lockfile
    sesi(
      "Dua instalasi, dua hasil berbeda",
      "Mesin developer dan CI memasang pohon dependensi berbeda di hari yang sama karena lockfile tidak di-commit. Bug hanya muncul di production. Kamu menertibkannya.",
      "Kamu bisa membuat instalasi dapat diulang dengan lockfile.",
      [
        isi(
          "Keputusan lockfile",
          "Isi kebijakan lockfile tim frontend.",
          [
            { label: "package-lock.json harus", terima: ["di-commit", "masuk repo", "di commit"], opsi: ["Di-commit ke repo", "Diabaikan git", "Dihapus tiap instalasi"] },
            { label: "CI memasang dengan", terima: ["npm ci"], opsi: ["npm ci", "npm install bebas", "Hapus node_modules lalu install latest"] },
          ],
          "Lockfile {0} dan CI memakai {1} agar pohon dependensi sama persis.",
          ["Lockfile mencatat versi dan hash integritas transitif.", "Di-commit dan npm ci."],
          "Tanpa lockfile, dua instalasi di hari berbeda bisa berbeda diam-diam.",
          "Instalasi developer, CI, dan production kini sama."
        ),
        term(
          "Periksa pohon dependensi terpasang",
          "Di terminal lab, tampilkan pohon dependensi terpasang memakai npm ls dengan kedalaman 0 untuk audit cepat.",
          "Proyek lab dengan lockfile\nTujuan: lihat dependensi langsung dan versinya.",
          ["npm\\s+ls\\s+--depth=0|npm\\s+ls\\s+--depth\\s+0"],
          ["npm ls --depth=0 menampilkan dependensi langsung.", "npm ls --depth=0"],
          "Mengetahui pohon yang terpasang adalah awal audit rantai pasok.",
          "Daftar dependensi langsung dan versinya tampil.",
          [["npm install", "Itu memasang ulang; tugasnya memeriksa pohon yang ada dengan npm ls."]]
        ),
        tandai(
          "Tantangan: perubahan lockfile mencurigakan",
          "Tandai perubahan lockfile dalam PR yang harus dipertanyakan reviewer.",
          ["Perubahan", "Keterangan"],
          [
            ["Satu paket patch naik, hash berubah wajar", "wajar"],
            ["Registry URL berubah ke domain asing", "dibajak"],
            ["Ratusan paket berubah tanpa perubahan package.json", "tidak wajar"],
            ["Hash integritas hilang dari entri paket", "verifikasi hilang"],
            ["Versi baru menambal CVE dengan changelog", "wajar"],
          ],
          [1, 2, 3],
          ["Registry asing, perubahan massal tanpa sebab, hash hilang.", "Tiga perubahan itu alarm rantai pasok."],
          "Lockfile adalah berkas keamanan; review perubahannya seperti kode.",
          "Reviewer kini memeriksa diff lockfile."
        ),
      ],
      "Lockfile di-commit, CI memakai npm ci, diff-nya direview.",
      ["Versi dan hash tercatat", "Instalasi dapat diulang", "Diff lockfile direview"]
    ),
    // textContent
    sesi(
      "Nama pengguna yang jadi markup",
      "Halaman profil aplikasi komunitas lab menampilkan nama pengguna dengan innerHTML. Nama berisi markup menjalankan handler di browser pengunjung. Kamu menggantinya ke textContent.",
      "Kamu bisa menampilkan data pengguna sebagai teks murni secara bawaan.",
      [
        kode(
          "Tampilkan nama sebagai teks",
          "Perbaiki render profil lab memakai textContent untuk nama dan bio pengguna.",
          "JavaScript (browser)",
          "el.innerHTML = '<h2>' + user.nama + '</h2><p>' + user.bio + '</p>';",
          [
            ["Memakai textContent", "textContent"],
            ["Tidak memakai innerHTML dengan data pengguna", "^(?![\\s\\S]*innerHTML)"],
          ],
          "const judul = document.createElement('h2');\njudul.textContent = user.nama;\nconst bio = document.createElement('p');\nbio.textContent = user.bio;\nel.replaceChildren(judul, bio);",
          ["Buat elemen, isi teksnya dengan textContent.", "createElement lalu textContent untuk nama dan bio."],
          "textContent tidak menafsirkan markup; itulah bawaan aman untuk data pengguna.",
          "Nama berbahaya tampil sebagai teks biasa."
        ),
        tandai(
          "Tandai sink DOM berbahaya",
          "Tandai pola penulisan DOM yang berbahaya dengan data pengguna.",
          ["Pola", "Keterangan"],
          [
            ["innerHTML = komentar", "markup diparse"],
            ["textContent = komentar", "teks aman"],
            ["document.write(nama)", "markup diparse"],
            ["insertAdjacentHTML('beforeend', pesan)", "markup diparse"],
            ["setAttribute('title', nama)", "atribut teks"],
          ],
          [0, 2, 3],
          ["Sink yang mem-parse HTML adalah berbahaya.", "innerHTML, document.write, insertAdjacentHTML dengan data pengguna."],
          "Kenali sink DOM; data pengguna hanya masuk lewat jalur teks.",
          "Sink berbahaya dipetakan di basis kode."
        ),
        pilih(
          "Tantangan: memang butuh HTML kaya",
          "Fitur artikel komunitas memang butuh HTML kaya dari pengguna. Jalan amannya?",
          [
            ["Sanitasi dengan sanitizer tepercaya seperti DOMPurify dan CSP ketat", true, "Benar. HTML kaya disanitasi, bukan dipercaya mentah."],
            ["innerHTML langsung asal pengguna terdaftar", false, "Pengguna terdaftar tetap bisa menyerang pengunjung lain."],
            ["Blokir kata script saja", false, "Deny-list kata mudah dilewati handler dan variasi."],
          ],
          ["HTML kaya butuh sanitizer, bukan kepercayaan.", "DOMPurify plus CSP adalah pasangan standarnya."],
          "textContent untuk teks, sanitizer untuk HTML kaya yang disengaja.",
          "Kebijakan render konten ditetapkan."
        ),
      ],
      "Data pengguna masuk DOM sebagai teks, HTML kaya disanitasi.",
      ["textContent bawaan aman", "Kenali sink DOM", "DOMPurify untuk HTML kaya"]
    ),
  ],
}
