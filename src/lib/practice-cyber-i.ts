import type { PracticeSession } from "./practice"
import { isi, kode, pilih, sesi, tandai, urut } from "./practice-build"

/* Praktik Keamanan Siber course 17-18 (16 lesson).
   Contoh serangan hanya di aplikasi lab milik sendiri untuk diperbaiki. */

export const PRACTICE_CYBER_I: Record<number, PracticeSession[]> = {
  17: [
    // OWASP
    sesi(
      "Memakai OWASP Top 10 sebagai peta risiko",
      "Tim pengembang aplikasi layanan publik di Bandung memakai OWASP Top 10 sebagai daftar periksa prioritas, bukan sebagai satu-satunya standar keamanan.",
      "Kamu bisa memakai OWASP Top 10 untuk memprioritaskan perbaikan.",
      [
        pilih(
          "Cara memakai Top 10",
          "Cara paling tepat memakai OWASP Top 10 di tim?",
          [
            ["Peta risiko prioritas untuk kesadaran dan triage, dilengkapi standar rinci seperti ASVS", true, "Benar. Top 10 adalah pintu masuk, bukan daftar lengkap semua celah."],
            ["Satu-satunya daftar yang perlu diperiksa selamanya", false, "Celah di luar Top 10 tetap bisa menjebol aplikasi."],
            ["Daftar produk keamanan yang harus dibeli", false, "Top 10 adalah kategori risiko, bukan katalog produk."],
          ],
          [
            "Top 10 itu peta, bukan wilayahnya.",
            "Prioritas dan kesadaran, dilengkapi ASVS.",
          ],
          "OWASP Top 10 memandu perhatian ke risiko paling umum dan berdampak.",
          "Top 10 dipakai sebagai peta triage tim."
        ),
        tandai(
          "Pilah kategori Top 10 2021",
          "Tandai yang merupakan kategori OWASP Top 10 2021.",
          ["Kategori", "Keterangan"],
          [
            ["A01 Broken Access Control", "peringkat pertama 2021"],
            ["A03 Injection", "termasuk SQL injection"],
            ["A11 Warna Tema Buruk", "bukan kategori OWASP"],
            ["A10 Server-Side Request Forgery", "SSRF masuk 2021"],
            ["A05 Security Misconfiguration", "konfigurasi salah"],
          ],
          [0, 1, 3, 4],
          [
            "Broken Access Control, Injection, SSRF, Misconfiguration adalah nyata.",
            "Semua kecuali warna tema adalah kategori Top 10.",
          ],
          "Mengenal kategori membantu triage temuan dengan bahasa bersama.",
          "Kategori Top 10 terpetakan."
        ),
        isi(
          "Tantangan: dari temuan ke prioritas",
          "Isi cara memprioritaskan temuan memakai Top 10.",
          [
            { label: "Temuan Broken Access Control di data pembayaran diprioritaskan karena dampaknya", terima: ["tinggi", "besar", "kritis"], opsi: ["Tinggi / kritis", "Rendah", "Tidak ada"] },
            { label: "Prioritas akhir mempertimbangkan dampak dan kemudahan", terima: ["dieksploitasi", "serangan", "eksploitasi"], opsi: ["Dieksploitasi", "Diabaikan", "Dijual"] },
          ],
          "Dampak {0} dan mudah {1} berarti perbaiki paling dulu.",
          [
            "Risiko = dampak kali kemungkinan.",
            "Tinggi dan dieksploitasi.",
          ],
          "Prioritas mengikuti risiko nyata, bukan urutan daftar semata.",
          "Matriks prioritas temuan dibuat."
        ),
      ],
      "OWASP Top 10 adalah peta risiko prioritas, dilengkapi standar rinci.",
      ["Broken Access Control peringkat pertama", "Top 10 bukan daftar lengkap", "Prioritas dari dampak dan eksploitasi"]
    ),
    // Broken Access Control
    sesi(
      "Invoice orang lain dengan mengganti nomor",
      "Di aplikasi lab perusahaan jasa di Semarang, mengganti ID invoice di URL menampilkan invoice pelanggan lain. Login sah, tetapi kepemilikan tidak pernah diperiksa.",
      "Kamu bisa menutup IDOR dengan pemeriksaan kepemilikan di server.",
      [
        kode(
          "Periksa kepemilikan invoice",
          "Perbaiki endpoint invoice lab: hanya pemilik invoice atau admin yang boleh melihat; selain itu balas 404 agar keberadaan data tidak bocor.",
          "JavaScript (Node.js)",
          "app.get('/api/invoice/:id', requireAuth, async (req, res) => {\n  const inv = await db.invoice(req.params.id);\n  res.json(inv);\n});",
          [
            ["Memeriksa pemilik invoice", "pemilik|owner|userId"],
            ["Menolak yang bukan pemilik", "404|403"],
          ],
          "app.get('/api/invoice/:id', requireAuth, async (req, res) => {\n  const inv = await db.invoice(req.params.id);\n  if (!inv || (inv.userId !== req.user.id && req.user.role !== 'admin')) {\n    return res.sendStatus(404);\n  }\n  res.json(inv);\n});",
          [
            "Bandingkan pemilik data dengan pengguna login di server.",
            "inv.userId !== req.user.id berarti 404, kecuali admin.",
          ],
          "ID yang bisa ditebak bukan masalah bila kepemilikan diperiksa.",
          "Invoice pelanggan lain kini balas 404."
        ),
        pilih(
          "UUID saja cukup?",
          "Mengganti ID berurutan jadi UUID acak, apakah IDOR selesai?",
          [
            ["Tidak. UUID menyulitkan tebakan, tetapi tautan yang bocor tetap membuka data tanpa cek kepemilikan", true, "Benar. Ketidak-tertebakan bukan otorisasi."],
            ["Selesai, UUID tidak bisa ditebak", false, "UUID bisa bocor dari tautan, log, atau dibagikan; tanpa cek pemilik tetap terbuka."],
            ["Selesai bila UUID cukup panjang", false, "Panjang tidak menggantikan pemeriksaan hak."],
          ],
          [
            "Otorisasi adalah pemeriksaan hak, bukan kesulitan menebak.",
            "UUID membantu, cek kepemilikan yang menyelesaikan.",
          ],
          "Broken Access Control adalah kategori risiko nomor satu karena seringnya ini terjadi.",
          "Tim sepakat cek kepemilikan di semua objek."
        ),
        tandai(
          "Tantangan: audit objek lain",
          "Tandai endpoint lab yang rawan IDOR.",
          ["Endpoint", "Keterangan"],
          [
            ["GET /api/dokumen/:id tanpa cek pemilik", "dokumen siapa pun bisa dibuka"],
            ["PUT /api/profil memakai ID dari sesi login", "tidak menerima ID dari klien"],
            ["DELETE /api/pesanan/:id hanya cek login", "pesanan orang bisa dihapus"],
            ["GET /api/laporan/:id cek peran dan unit", "terotorisasi"],
            ["GET /api/tiket/:id?idPengguna= dari query dipercaya", "klien menentukan pemilik"],
          ],
          [0, 2, 4],
          [
            "Tanpa cek pemilik atau percaya ID dari klien adalah rawan.",
            "Dokumen, hapus pesanan, tiket percaya query adalah IDOR.",
          ],
          "Setiap objek yang diakses per ID wajib cek hak di server.",
          "Endpoint rawan IDOR terdaftar untuk diperbaiki."
        ),
      ],
      "IDOR ditutup pemeriksaan kepemilikan server di setiap objek.",
      ["Login sah bukan hak atas semua data", "UUID bukan otorisasi", "404 menyembunyikan keberadaan data"]
    ),
    // Injection
    sesi(
      "Injection bukan hanya SQL",
      "Aplikasi lab perusahaan menemukan tiga celah injection sekaligus: query SQL digabung string, perintah shell dari nama file, dan query LDAP dari username.",
      "Kamu bisa mengenali pola injection di berbagai interpreter dan menutupnya dengan parameterisasi.",
      [
        tandai(
          "Temukan pola injection",
          "Tandai kode lab yang rawan injection.",
          ["Kode lab", "Keterangan"],
          [
            ["query = 'SELECT * FROM u WHERE nama=' + input", "SQL digabung string"],
            ["exec('convert ' + namaFile)", "perintah shell dari input"],
            ["db.query('SELECT * FROM u WHERE id=?', [id])", "parameterized, aman"],
            ["filter LDAP dibangun dari username mentah", "LDAP injection"],
            ["execFile('convert', [namaFile]) tanpa shell", "argumen terpisah, aman"],
          ],
          [0, 1, 3],
          [
            "Input yang menjadi bagian perintah adalah injection.",
            "SQL gabung, shell dari input, LDAP mentah adalah rawan.",
          ],
          "Injection terjadi saat data diperlakukan sebagai perintah.",
          "Pola injection terpetakan di tiga interpreter."
        ),
        pilih(
          "Prinsip penutup injection",
          "Prinsip umum menutup semua jenis injection?",
          [
            ["Pisahkan perintah dan data: parameterisasi, API terstruktur, argumen terpisah tanpa shell", true, "Benar. Data tidak pernah menjadi bagian sintaks perintah."],
            ["Blokir kata berbahaya seperti SELECT dan titik koma", false, "Deny-list selalu bisa diakali ejaan dan encoding lain."],
            ["Batasi panjang input saja", false, "Input pendek pun bisa berisi perintah berbahaya."],
          ],
          [
            "Perintah dan data harus terpisah jalurnya.",
            "Parameterisasi dan API terstruktur.",
          ],
          "Satu prinsip menutup SQL, shell, LDAP, dan NoSQL injection.",
          "Prinsip anti-injection disepakati."
        ),
        isi(
          "Tantangan: perintah shell yang aman",
          "Isi cara menjalankan alat eksternal dengan nama file dari pengguna secara aman.",
          [
            { label: "Gunakan execFile dengan argumen", terima: ["terpisah", "array", "terpisah tanpa shell"], opsi: ["Terpisah (array), tanpa shell", "Digabung string", "Lewat echo"] },
            { label: "Nama file tetap divalidasi dengan daftar", terima: ["izin", "allow-list", "ekstensi yang diizinkan"], opsi: ["Izin ekstensi", "Blokir kata", "Apa saja"] },
          ],
          "execFile argumen {0} plus validasi daftar {1}.",
          [
            "Tanpa shell, argumen tidak ditafsirkan sebagai perintah.",
            "Terpisah dan allow-list.",
          ],
          "Command injection mati bila tidak ada shell yang menafsirkan input.",
          "Pemrosesan file diperbaiki."
        ),
      ],
      "Injection ditutup dengan memisahkan perintah dan data.",
      ["Data jangan jadi perintah", "Parameterisasi di semua interpreter", "execFile tanpa shell"]
    ),
    // Insecure Design
    sesi(
      "Fitur reset yang dirancang bisa disalahgunakan",
      "Fitur lupa password aplikasi lab hanya meminta tanggal lahir dan nama ibu, lalu langsung mengganti password. Tidak ada celah kode; desainnya sendiri yang bisa disalahgunakan dengan data publik.",
      "Kamu bisa mengenali insecure design dan merancang ulang alurnya.",
      [
        pilih(
          "Kenapa ini insecure design",
          "Kenapa fitur ini insecure design, bukan sekadar bug?",
          [
            ["Alur yang bekerja persis seperti dirancang pun bisa disalahgunakan, karena buktinya data publik", true, "Benar. Tidak ada kode yang salah; rancangannya yang tidak aman."],
            ["Ada typo di kode reset", false, "Kode bekerja sesuai rancangan; rancangannya yang keliru."],
            ["Servernya kurang cepat", false, "Bukan soal performa."],
          ],
          [
            "Uji: bila semua kode sempurna, apakah tetap bisa disalahgunakan?",
            "Ya, karena bukti identitasnya data publik.",
          ],
          "Insecure design tidak bisa ditambal; harus dirancang ulang.",
          "Fitur reset ditandai untuk desain ulang."
        ),
        urut(
          "Rancang ulang reset password",
          "Susun alur reset password yang aman.",
          [
            "Pengguna meminta reset dengan email terdaftar",
            "Server mengirim tautan berisi token acak berumur pendek ke email itu",
            "Token hanya sekali pakai dan tersimpan sebagai hash",
            "Pengguna menetapkan password baru lewat tautan",
            "Semua sesi lama dicabut dan pemilik diberi tahu",
          ],
          [
            "Bukti kepemilikan email, token pendek sekali pakai, cabut sesi.",
            "Minta, token ke email, hash sekali pakai, password baru, cabut sesi.",
          ],
          "Pemulihan akun harus sekuat login itu sendiri.",
          "Alur reset baru dirancang."
        ),
        tandai(
          "Tantangan: desain lain yang rawan",
          "Tandai desain fitur yang rawan disalahgunakan walau kodenya benar.",
          ["Desain fitur", "Keterangan"],
          [
            ["Promo kode diskon bisa dipakai berulang tanpa batas per akun", "penyalahgunaan ekonomi"],
            ["Transfer besar tanpa konfirmasi ulang", "satu klik salah fatal"],
            ["Undangan tim kedaluwarsa 7 hari dan sekali pakai", "rancangan wajar"],
            ["Ganti email akun tanpa verifikasi email lama", "pengambilalihan senyap"],
            ["Batas percobaan OTP 5 kali lalu jeda", "rancangan wajar"],
          ],
          [0, 1, 3],
          [
            "Tanpa batas, tanpa konfirmasi, tanpa verifikasi adalah desain rawan.",
            "Promo tanpa batas, transfer tanpa konfirmasi, ganti email tanpa verifikasi.",
          ],
          "Threat modeling di awal menangkap desain yang bisa disalahgunakan.",
          "Desain rawan terdaftar untuk ditinjau."
        ),
      ],
      "Insecure design dirancang ulang, bukan ditambal.",
      ["Kode sempurna pun bisa tidak aman", "Pemulihan sekuat login", "Threat modeling sejak desain"]
    ),
    // Misconfiguration
    sesi(
      "Panel admin terbuka dan bucket publik",
      "Audit cloud perusahaan ritel di Jakarta menemukan bucket berisi data pelanggan bersifat publik, panel admin database terbuka ke internet dengan password bawaan, dan mode debug aktif di produksi.",
      "Kamu bisa menutup misconfiguration yang paling berdampak lebih dulu.",
      [
        urut(
          "Prioritas penutupan",
          "Susun urutan penutupan temuan berdasarkan dampak.",
          [
            "Tutup bucket publik dan periksa log akses data pelanggan",
            "Matikan akses internet panel admin dan ganti password bawaan",
            "Matikan mode debug dan halaman error rinci di produksi",
            "Terapkan baseline konfigurasi aman sebagai kode",
            "Jadwalkan pemindaian konfigurasi berkala",
          ],
          [
            "Data publik dan admin terbuka adalah kebakaran; baseline mencegah terulang.",
            "Bucket, panel admin, debug, baseline, pindai berkala.",
          ],
          "Misconfiguration sering berdampak lebih besar dari celah kode.",
          "Urutan penutupan disepakati."
        ),
        tandai(
          "Misconfiguration klasik",
          "Tandai konfigurasi yang berbahaya di produksi.",
          ["Konfigurasi", "Keterangan"],
          [
            ["Kredensial bawaan perangkat tidak diganti", "diketahui publik"],
            ["Daftar isi direktori web aktif", "file terlihat siapa pun"],
            ["Pembaruan keamanan otomatis aktif", "praktik baik"],
            ["Layanan tidak perlu terbuka ke internet", "permukaan serangan berlebih"],
            ["Header keamanan dan TLS modern aktif", "praktik baik"],
          ],
          [0, 1, 3],
          [
            "Bawaan, terbuka, berlebih adalah pola misconfiguration.",
            "Kredensial bawaan, directory listing, layanan berlebih berbahaya.",
          ],
          "Konfigurasi aman harus jadi bawaan, bukan pengecualian.",
          "Misconfiguration klasik terpetakan."
        ),
        isi(
          "Tantangan: cegah terulang",
          "Isi pencegahan misconfiguration berulang.",
          [
            { label: "Konfigurasi aman didefinisikan sebagai", terima: ["kode", "infrastructure as code", "iac"], opsi: ["Kode (IaC) yang ditinjau", "Ingatan admin", "Catatan tempel"] },
            { label: "Penyimpangan konfigurasi dideteksi dengan pemindaian", terima: ["berkala", "otomatis", "terus-menerus"], opsi: ["Berkala otomatis", "Setahun sekali manual", "Tidak pernah"] },
          ],
          "Baseline sebagai {0}, penyimpangan dideteksi pemindaian {1}.",
          [
            "Kode yang ditinjau dan pemindaian otomatis.",
            "IaC dan berkala otomatis.",
          ],
          "Konfigurasi sebagai kode membuat keamanan bisa ditinjau dan diulang.",
          "Baseline konfigurasi aman diterapkan."
        ),
      ],
      "Misconfiguration ditutup prioritas dampak dan dicegah baseline sebagai kode.",
      ["Bucket publik dan admin terbuka paling dulu", "Kredensial bawaan wajib diganti", "Baseline IaC + pindai berkala"]
    ),
    // Vulnerable Components
    sesi(
      "Library bercelah RCE belum ditambal berbulan-bulan",
      "Pemindaian dependensi aplikasi perusahaan menemukan library pemroses log dengan celah remote code execution publik yang sudah ada tambalannya berbulan-bulan, tetapi belum diperbarui.",
      "Kamu bisa memprioritaskan dan menjalankan pembaruan komponen rentan.",
      [
        pilih(
          "Prioritas tambalan ini",
          "Kenapa komponen ini harus ditambal segera?",
          [
            ["Celah RCE publik berarti eksploitasi siap pakai menyerang dari internet", true, "Benar. Kombinasi dampak penuh dan eksploitasi publik adalah prioritas tertinggi."],
            ["Semua pembaruan sama pentingnya", false, "Prioritas mengikuti dampak dan ketersediaan eksploitasi."],
            ["Tunggu jadwal rilis besar berikutnya", false, "Menunggu berarti membiarkan pintu terbuka yang kuncinya sudah tersebar."],
          ],
          [
            "RCE plus eksploitasi publik adalah alarm kebakaran.",
            "Tambal segera, di luar jadwal biasa.",
          ],
          "Komponen rentan yang diketahui publik adalah target pertama penyerang.",
          "Tambalan darurat dijadwalkan hari ini."
        ),
        urut(
          "Alur pembaruan komponen",
          "Susun alur memperbarui library rentan dengan aman.",
          [
            "Inventaris semua tempat library itu dipakai",
            "Perbarui ke versi tertambal di lingkungan uji",
            "Jalankan pengujian regresi",
            "Rilis ke produksi dan verifikasi versi berjalan",
            "Periksa log tanda eksploitasi sebelum tambalan",
          ],
          [
            "Inventaris, uji, regresi, rilis, periksa eksploitasi.",
            "Inventaris, update uji, regresi, rilis, cek log.",
          ],
          "Menambal tanpa memeriksa eksploitasi sebelumnya meninggalkan kompromi.",
          "Pembaruan komponen berjalan."
        ),
        tandai(
          "Tantangan: kelola dependensi",
          "Tandai praktik pengelolaan komponen yang benar.",
          ["Praktik", "Keterangan"],
          [
            ["SBOM: daftar semua komponen dan versinya", "tahu apa yang dipakai"],
            ["Dependensi tidak pernah diperbarui agar stabil", "celah menumpuk"],
            ["Pemindaian dependensi otomatis di CI", "deteksi dini"],
            ["Mengambil library acak tanpa meninjau pemeliharanya", "risiko rantai pasok"],
            ["Lockfile disimpan dan ditinjau perubahannya", "versi terkendali"],
          ],
          [0, 2, 4],
          [
            "Inventaris, pindai otomatis, lockfile adalah praktik benar.",
            "SBOM, pindai CI, lockfile. Tidak memperbarui dan asal ambil berbahaya.",
          ],
          "Tidak bisa menambal yang tidak diketahui keberadaannya.",
          "Pengelolaan dependensi diperkuat."
        ),
      ],
      "Komponen rentan RCE publik ditambal segera dan dicari eksploitasinya.",
      ["RCE publik = prioritas tertinggi", "SBOM dan pindai CI", "Periksa log eksploitasi sebelum tambalan"]
    ),
    // SSRF
    sesi(
      "Fitur ambil URL diarahkan ke metadata cloud",
      "Fitur pratinjau tautan aplikasi lab mengambil URL apa pun dari pengguna, termasuk alamat metadata cloud internal. Di lab, kredensial sementara server terbaca lewat fitur itu.",
      "Kamu bisa menutup SSRF dengan allow-list dan pemblokiran alamat internal.",
      [
        tandai(
          "Temukan risiko SSRF",
          "Tandai permintaan lab yang merupakan SSRF berbahaya.",
          ["Permintaan pratinjau", "Keterangan"],
          [
            ["http://169.254.169.254/latest/meta-data/", "metadata cloud internal"],
            ["https://berita-publik.example/artikel", "URL publik wajar"],
            ["http://localhost:8080/admin", "layanan internal server sendiri"],
            ["http://10.0.0.5:2379/", "database internal jaringan privat"],
            ["https://cdn.perusahaan.id/gambar.png", "domain sendiri yang diizinkan"],
          ],
          [0, 2, 3],
          [
            "Alamat metadata, localhost, dan IP privat adalah SSRF.",
            "169.254.169.254, localhost admin, 10.0.0.5 berbahaya.",
          ],
          "SSRF membuat server menyerang jaringan internalnya sendiri.",
          "Permintaan SSRF terpetakan."
        ),
        kode(
          "Batasi URL yang boleh diambil",
          "Perbaiki pengambil URL lab: hanya https ke host dalam daftar izin; tolak selain itu.",
          "JavaScript (Node.js)",
          "app.post('/pratinjau', requireAuth, async (req, res) => {\n  const r = await fetch(req.body.url);\n  res.send(await r.text());\n});",
          [
            ["Memeriksa protokol https", "https:"],
            ["Daftar izin host", "includes|IZIN|allow"],
            ["Menolak di luar izin", "400|403"],
          ],
          "const HOST_IZIN = ['berita-publik.example', 'cdn.perusahaan.id'];\napp.post('/pratinjau', requireAuth, async (req, res) => {\n  const u = new URL(req.body.url);\n  if (u.protocol !== 'https:' || !HOST_IZIN.includes(u.hostname)) {\n    return res.sendStatus(400);\n  }\n  const r = await fetch(u, { redirect: 'error' });\n  res.send(await r.text());\n});",
          [
            "Allow-list host dan protokol; redirect juga harus dikendalikan.",
            "Cek https dan HOST_IZIN.includes(hostname), tolak 400.",
          ],
          "Allow-list adalah pertahanan SSRF terkuat; blokir IP saja mudah diakali.",
          "URL internal kini ditolak."
        ),
        pilih(
          "Tantangan: metadata cloud",
          "Pertahanan tambahan di sisi cloud untuk SSRF metadata?",
          [
            ["IMDSv2 yang mewajibkan token sesi untuk membaca metadata", true, "Benar. Permintaan SSRF sederhana tidak bisa memenuhi jabat tangan token IMDSv2."],
            ["Ganti nama server", false, "Nama tidak mengubah alamat metadata."],
            ["Matikan semua fitur pratinjau selamanya", false, "Fitur bisa aman dengan allow-list; mematikan total bukan satu-satunya jalan."],
          ],
          [
            "Metadata harus menuntut bukti yang tidak bisa dipalsukan SSRF sederhana.",
            "IMDSv2 dengan token sesi.",
          ],
          "Pertahanan berlapis: allow-list aplikasi plus IMDSv2 cloud.",
          "IMDSv2 diaktifkan."
        ),
      ],
      "SSRF ditutup allow-list host, kendali redirect, dan IMDSv2.",
      ["Server jangan menyerang internalnya", "Allow-list mengalahkan blokir IP", "Metadata wajib token IMDSv2"]
    ),
    // Logging Failures
    sesi(
      "Login admin asing tanpa alert sama sekali",
      "Admin perusahaan di Medan login dari negara asing pukul 03.00 dan mengubah data penting. Tidak ada log yang mencatat, tidak ada alert, baru ketahuan seminggu kemudian dari keluhan pelanggan.",
      "Kamu bisa memasang pencatatan dan alert keamanan yang berguna.",
      [
        tandai(
          "Yang wajib dicatat",
          "Tandai kejadian yang wajib masuk log keamanan.",
          ["Kejadian", "Keterangan"],
          [
            ["Login berhasil dan gagal, terutama akun istimewa", "jejak autentikasi"],
            ["Perubahan peran dan hak akses", "perubahan kendali"],
            ["Warna tema yang dipilih pengguna", "bukan kejadian keamanan"],
            ["Akses dan ekspor data sensitif", "jejak data"],
            ["Kegagalan otorisasi berulang", "tanda percobaan serangan"],
          ],
          [0, 1, 3, 4],
          [
            "Autentikasi, perubahan hak, data sensitif, kegagalan otorisasi.",
            "Semua kecuali warna tema wajib dicatat.",
          ],
          "Tanpa log, insiden tidak terlihat dan tidak bisa diselidiki.",
          "Daftar kejadian wajib log dibuat."
        ),
        pilih(
          "Log saja tidak cukup",
          "Kenapa log yang hanya disimpan tanpa alert tetap gagal?",
          [
            ["Tidak ada yang membaca log saat serangan berlangsung; deteksi butuh alert dan peninjauan", true, "Benar. Log untuk penyelidikan, alert untuk deteksi tepat waktu."],
            ["Log membuat server lambat", false, "Pencatatan wajar tidak melambatkan berarti."],
            ["Alert menggantikan kebutuhan log", false, "Alert tanpa log tidak punya bukti untuk diselidiki."],
          ],
          [
            "Mencatat tanpa memantau adalah menulis diary yang tak dibaca.",
            "Alert dan peninjauan membuat log berguna.",
          ],
          "Logging dan monitoring adalah pasangan.",
          "Alert login istimewa asing dipasang."
        ),
        isi(
          "Tantangan: isi log yang baik",
          "Isi unsur log keamanan yang berguna dan aman.",
          [
            { label: "Log mencatat siapa, kapan, dari mana, dan", terima: ["apa yang dilakukan", "tindakannya", "hasilnya"], opsi: ["Apa yang dilakukan", "Password pengguna", "Isi dompet"] },
            { label: "Log tidak boleh berisi password atau", terima: ["token", "rahasia", "kredensial"], opsi: ["Token / rahasia", "Waktu kejadian", "Alamat IP"] },
          ],
          "Log: siapa, kapan, dari mana, {0}; tanpa password atau {1}.",
          [
            "Cukup untuk penyelidikan, tanpa rahasia.",
            "Apa yang dilakukan, tanpa token.",
          ],
          "Log yang berisi rahasia menciptakan kebocoran baru.",
          "Format log keamanan ditetapkan."
        ),
      ],
      "Kejadian keamanan dicatat, dialertkan, dan bebas rahasia.",
      ["Login istimewa wajib alert", "Log tanpa pantauan tidak mendeteksi", "Jangan catat password dan token"]
    ),
  ],
  18: [
    // SQL Injection
    sesi(
      "Pencarian yang digabung dari input",
      "Fitur pencarian produk aplikasi lab menggabungkan kata kunci langsung ke query SQL. Di lab, input khusus mengubah logika query dan menampilkan data di luar pencarian.",
      "Kamu bisa mengenali dan menutup SQL injection dengan parameterized query.",
      [
        kode(
          "Parameterisasi query pencarian",
          "Perbaiki query pencarian lab memakai placeholder parameter, bukan penggabungan string.",
          "JavaScript (Node.js)",
          "app.get('/cari', async (req, res) => {\n  const q = \"SELECT * FROM produk WHERE nama LIKE '%\" + req.query.kata + \"%'\";\n  res.json(await db.query(q));\n});",
          [
            ["Placeholder parameter dipakai", "\\?|\\$1"],
            ["Input diteruskan sebagai parameter terpisah", "\\[(pola|.*kata|.*req\\.query)"],
            ["Tidak ada penggabungan input ke SQL", "^(?![\\s\\S]*\\+ req\\.query)"],
          ],
          "app.get('/cari', async (req, res) => {\n  const pola = '%' + req.query.kata + '%';\n  const hasil = await db.query(\n    'SELECT * FROM produk WHERE nama LIKE ?',\n    [pola]\n  );\n  res.json(hasil);\n});",
          [
            "Placeholder ? dan array parameter memisahkan data dari perintah.",
            "Query tetap, pola diteruskan sebagai parameter [pola].",
          ],
          "Parameter tidak pernah ditafsirkan sebagai sintaks SQL.",
          "Pencarian lab kebal injection."
        ),
        pilih(
          "Kenapa escape manual tidak cukup",
          "Kenapa meng-escape tanda kutip manual bukan pertahanan utama?",
          [
            ["Mudah terlewat di satu tempat dan bergantung konteks; parameterisasi menutup secara struktural", true, "Benar. Satu tempat lupa escape adalah celah; parameter aman di semua tempat."],
            ["Escape membuat query lambat", false, "Bukan soal kecepatan."],
            ["Tanda kutip tidak berbahaya", false, "Tanda kutip adalah pintu keluar dari string SQL."],
          ],
          [
            "Pertahanan struktural mengalahkan ketelitian manual.",
            "Parameterisasi menutup secara struktural.",
          ],
          "SQL injection adalah celah yang sudah punya obat tuntas: parameter.",
          "Standar parameterized query ditetapkan."
        ),
        tandai(
          "Tantangan: audit query lain",
          "Tandai kode lab yang masih rawan SQL injection.",
          ["Kode lab", "Keterangan"],
          [
            ["db.query('SELECT * FROM u WHERE id=' + id)", "gabung string"],
            ["db.query('SELECT * FROM u WHERE id=?', [id])", "parameterized"],
            ["query dibangun dari nama kolom kiriman klien", "identifier tidak bisa diparameterisasi, butuh allow-list"],
            ["ORM dengan where({ id }) terparameterisasi", "aman bila dipakai benar"],
            ["db.raw('DELETE FROM t WHERE nama=' + nama)", "raw gabung string"],
          ],
          [0, 2, 4],
          [
            "Gabung string dan identifier dari klien adalah rawan.",
            "id gabung, nama kolom klien, raw gabung adalah celahnya.",
          ],
          "Nama tabel dan kolom butuh allow-list karena tidak bisa jadi parameter.",
          "Query rawan terdaftar untuk diperbaiki."
        ),
      ],
      "SQL injection ditutup parameterized query di semua tempat.",
      ["Data terpisah dari perintah SQL", "Escape manual mudah terlewat", "Identifier butuh allow-list"]
    ),
    // Parameterized Query
    sesi(
      "Placeholder yang bekerja untukmu",
      "Tim backend perusahaan di Bogor menstandarkan parameterized query setelah audit menemukan campuran query aman dan rawan di kode lama.",
      "Kamu bisa menerapkan parameter untuk nilai, IN list, dan urutan sortir secara aman.",
      [
        kode(
          "Query IN list yang aman",
          "Perbaiki query lab mengambil produk dari daftar ID kiriman klien memakai placeholder per elemen, bukan gabungan string.",
          "JavaScript (Node.js)",
          "async function produkDariIds(ids) {\n  const q = 'SELECT * FROM produk WHERE id IN (' + ids.join(',') + ')';\n  return db.query(q);\n}",
          [
            ["Placeholder dibuat per elemen", "map.*\\?|join\\(',\\?\\)|fill\\('\\?'\\)"],
            ["IDs diteruskan sebagai parameter", "\\.\\.\\.ids|ids\\)"],
            ["Tidak menggabung ids ke SQL", "^(?![\\s\\S]*ids\\.join\\(','\\))"],
          ],
          "async function produkDariIds(ids) {\n  const bersih = ids.map(Number).filter(Number.isInteger);\n  const placeholder = bersih.map(() => '?').join(',');\n  return db.query(\n    'SELECT * FROM produk WHERE id IN (' + placeholder + ')',\n    bersih\n  );\n}",
          [
            "Satu placeholder per elemen, nilai tetap parameter.",
            "map(() => '?').join(',') lalu parameter bersih.",
          ],
          "IN list aman bila placeholder-nya yang digabung, bukan nilainya.",
          "Query IN list kini terparameterisasi."
        ),
        isi(
          "Sortir yang aman",
          "Nama kolom sortir tidak bisa jadi parameter. Isi cara amannya.",
          [
            { label: "Kolom sortir dipilih dari daftar", terima: ["izin", "allow-list", "yang diizinkan"], opsi: ["Izin (allow-list)", "Kiriman klien mentah", "Acak"] },
            { label: "Arah sortir hanya boleh ASC atau", terima: ["desc"], opsi: ["DESC", "Apa saja", "Teks bebas"] },
          ],
          "Kolom dari daftar {0}, arah hanya ASC atau {1}.",
          [
            "Identifier dan kata kunci butuh allow-list.",
            "Allow-list dan DESC.",
          ],
          "Yang tidak bisa diparameterisasi dikendalikan allow-list.",
          "Sortir aman diterapkan."
        ),
        pilih(
          "Tantangan: LIKE dan wildcard",
          "Pencarian LIKE dengan kata kunci berisi % dan _ dari pengguna, apa risikonya?",
          [
            ["Wildcard bisa memperluas pencarian di luar maksud; escape % dan _ bila pencarian harfiah", true, "Benar. Bukan injection sintaks, tetapi kebocoran cakupan pencarian."],
            ["Langsung menjadi SQL injection penuh", false, "Parameter tetap menutup sintaks; wildcard hanya soal cakupan pola."],
            ["Tidak ada risiko sama sekali", false, "Pencarian % bisa mengembalikan semua baris."],
          ],
          [
            "Parameter menutup sintaks, wildcard soal pola.",
            "Escape wildcard untuk pencarian harfiah.",
          ],
          "Keamanan query juga soal cakupan data yang kembali.",
          "Wildcard pencarian di-escape."
        ),
      ],
      "Parameter untuk nilai, allow-list untuk identifier dan sortir.",
      ["Placeholder per elemen IN list", "Kolom sortir dari allow-list", "Escape wildcard LIKE"]
    ),
    // ORM
    sesi(
      "ORM aman sampai raw query dipakai",
      "Aplikasi perusahaan memakai ORM dan merasa kebal SQL injection, tetapi audit menemukan beberapa raw query gabungan string dan filter ORM yang menerima objek mentah dari klien.",
      "Kamu bisa memakai ORM secara aman dan mengaudit jalan pintasnya.",
      [
        tandai(
          "Temukan pemakaian ORM berbahaya",
          "Tandai kode lab yang rawan walau memakai ORM.",
          ["Kode lab", "Keterangan"],
          [
            ["orm.raw('SELECT * FROM u WHERE nama=' + nama)", "raw gabung string"],
            ["User.findAll({ where: { id } })", "terparameterisasi ORM"],
            ["User.findAll({ where: req.body })", "objek filter mentah dari klien"],
            ["orm.query('SELECT * FROM u WHERE id=?', { replacements: [id] })", "raw terparameterisasi"],
            ["order: [[req.query.kolom, 'ASC']]", "nama kolom dari klien tanpa allow-list"],
          ],
          [0, 2, 4],
          [
            "Raw gabung, filter mentah, kolom klien adalah lubangnya.",
            "Ketiganya melewati perlindungan ORM.",
          ],
          "ORM melindungi jalan yang benar; jalan pintasnya tetap tanggung jawab kita.",
          "Pemakaian ORM berbahaya terpetakan."
        ),
        pilih(
          "Filter objek mentah dari klien",
          "Kenapa where: req.body berbahaya?",
          [
            ["Klien bisa menyisipkan operator query dan field di luar maksud, mengubah logika pencarian", true, "Benar. Struktur query harus ditentukan server, nilai saja dari klien."],
            ["Body terlalu besar untuk query", false, "Bukan soal ukuran, soal kendali struktur."],
            ["ORM tidak bisa membaca body", false, "ORM membacanya, justru itu masalahnya."],
          ],
          [
            "Struktur dari server, nilai dari klien.",
            "Operator sisipan mengubah logika query.",
          ],
          "Mass assignment versi query sama berbahayanya.",
          "Filter ORM dibuat eksplisit per field."
        ),
        isi(
          "Tantangan: standar ORM tim",
          "Isi standar pemakaian ORM yang aman.",
          [
            { label: "Raw query hanya boleh dengan", terima: ["parameter", "replacements", "placeholder"], opsi: ["Parameter / placeholder", "Gabungan string", "Input mentah"] },
            { label: "Field filter ditentukan server lewat daftar", terima: ["izin", "allow-list", "field yang diizinkan"], opsi: ["Izin field", "Body klien", "Semua kolom"] },
          ],
          "Raw query ber{0}, filter dari daftar {1}.",
          [
            "Parameter dan allow-list field.",
            "Placeholder dan allow-list.",
          ],
          "Standar tertulis mencegah jalan pintas berbahaya.",
          "Standar ORM aman diterbitkan."
        ),
      ],
      "ORM aman bila strukturnya dari server dan raw-nya berparameter.",
      ["Raw gabung string tetap injection", "Filter mentah dari klien berbahaya", "Allow-list field filter"]
    ),
    // Error Leakage
    sesi(
      "Error SQL lengkap tampil ke pengguna",
      "Aplikasi lab menampilkan pesan error database lengkap termasuk nama tabel dan query saat pencarian gagal. Informasi itu memandu percobaan injection berikutnya di lab.",
      "Kamu bisa menangani error tanpa membocorkan detail internal.",
      [
        kode(
          "Sembunyikan detail error",
          "Perbaiki handler lab: catat error lengkap di log server, balas pengguna pesan umum dengan kode referensi.",
          "JavaScript (Node.js)",
          "app.get('/cari', async (req, res) => {\n  try {\n    res.json(await cariProduk(req.query.kata));\n  } catch (e) {\n    res.status(500).send(e.message + ' SQL: ' + e.sql);\n  }\n});",
          [
            ["Error dicatat di log server", "console\\.error|logger|log\\."],
            ["Pengguna menerima pesan umum", "terjadi kesalahan|kesalahan internal"],
            ["Detail SQL tidak dikirim ke pengguna", "^(?![\\s\\S]*send\\(e\\.message)"],
          ],
          "app.get('/cari', async (req, res) => {\n  try {\n    res.json(await cariProduk(req.query.kata));\n  } catch (e) {\n    const ref = crypto.randomUUID();\n    console.error(ref, e);\n    res.status(500).json({ error: 'Terjadi kesalahan, coba lagi', ref });\n  }\n});",
          [
            "Detail untuk log kita, pesan umum untuk pengguna, kode referensi penghubungnya.",
            "console.error di server, balas pesan umum plus ref.",
          ],
          "Error rinci adalah peta gratis untuk penyerang.",
          "Error pengguna kini umum dan tercatat rapi."
        ),
        tandai(
          "Bocoran informasi lain",
          "Tandai respons yang membocorkan detail internal.",
          ["Respons", "Keterangan"],
          [
            ["Stack trace lengkap di halaman error produksi", "struktur kode terbaca"],
            ["Pesan umum dengan kode referensi", "pola yang benar"],
            ["Versi database dan nama tabel di pesan error", "peta untuk serangan"],
            ["Header Server dengan versi perangkat lunak lama", "target eksploitasi dikenal"],
            ["Halaman 404 umum tanpa detail", "aman"],
          ],
          [0, 2, 3],
          [
            "Stack trace, detail database, versi server adalah bocoran.",
            "Ketiganya memberi peta serangan.",
          ],
          "Informasi internal membantu penyerang memilih senjata.",
          "Bocoran informasi terpetakan."
        ),
        pilih(
          "Tantangan: mode debug",
          "Mode debug rinci boleh aktif di mana?",
          [
            ["Hanya lingkungan pengembangan lokal, mati di produksi", true, "Benar. Debug produksi adalah bocoran informasi dan kadang pintu eksekusi."],
            ["Produksi agar cepat memperbaiki", false, "Kecepatan perbaikan tidak sebanding bocorannya; log server cukup."],
            ["Semua lingkungan sama saja", false, "Produksi menghadap penyerang nyata."],
          ],
          [
            "Debug untuk pengembang, bukan untuk internet.",
            "Lokal saja, mati di produksi.",
          ],
          "Konfigurasi produksi harus berbeda dari pengembangan.",
          "Debug produksi dimatikan."
        ),
      ],
      "Error detail ke log server, pesan umum ke pengguna.",
      ["Stack trace bukan untuk pengguna", "Kode referensi menghubungkan laporan dan log", "Debug mati di produksi"]
    ),
    // Blind Injection
    sesi(
      "Injection tanpa hasil terlihat",
      "Di aplikasi lab, query yang rentan tidak menampilkan hasil ke halaman, hanya membalas ada atau tidak ada. Peneliti internal menunjukkan data tetap bisa ditebak bit demi bit lewat jawaban ya/tidak dan jeda waktu.",
      "Kamu bisa memahami blind injection dan kenapa parameterisasi tetap obatnya.",
      [
        pilih(
          "Kenapa blind tetap berbahaya",
          "Kenapa injection yang hasilnya tidak terlihat tetap bisa membocorkan data?",
          [
            ["Jawaban ya/tidak atau jeda waktu menjadi saluran untuk menebak data karakter demi karakter", true, "Benar. Satu bit per permintaan cukup untuk membaca database perlahan."],
            ["Tidak berbahaya karena tidak ada yang tampil", false, "Saluran samping ya/tidak dan waktu tetap membocorkan."],
            ["Hanya berbahaya bila server lambat", false, "Jeda waktu justru bisa dibuat penyerang sebagai sinyal."],
          ],
          [
            "Satu bit per tanya, ribuan tanya membaca data.",
            "Ya/tidak dan waktu adalah saluran bocor.",
          ],
          "Tidak terlihat bukan berarti tidak bocor.",
          "Risiko blind injection dipahami tim."
        ),
        tandai(
          "Sinyal blind injection di log",
          "Tandai pola log yang mengarah ke blind injection.",
          ["Pola log", "Keterangan"],
          [
            ["Ribuan permintaan pencarian dengan pola kondisi berubah-ubah", "penebakan sistematis"],
            ["Respons pencarian bergantian ada/tidak ada secara teratur", "saluran ya/tidak"],
            ["Pengguna membuka halaman produk populer", "lalu lintas normal"],
            ["Permintaan dengan jeda respons 5 detik berulang", "saluran waktu"],
            ["Satu pencarian kata kunci wajar", "normal"],
          ],
          [0, 1, 3],
          [
            "Kondisi berubah, jawaban bergantian, jeda teratur adalah sinyalnya.",
            "Ketiganya pola penebakan blind.",
          ],
          "Deteksi blind injection melihat pola permintaan, bukan satu permintaan.",
          "Aturan deteksi pola dibuat."
        ),
        isi(
          "Tantangan: obat blind injection",
          "Isi penutup blind injection yang tuntas.",
          [
            { label: "Query diubah menjadi", terima: ["parameterized", "parameterized query", "berparameter"], opsi: ["Parameterized query", "Query lebih panjang", "Query tersembunyi"] },
            { label: "Akun database aplikasi dibatasi hanya membaca tabel yang", terima: ["dibutuhkan", "diperlukan"], opsi: ["Dibutuhkan", "Semua tabel", "Tabel pengguna saja tanpa batas"] },
          ],
          "Obatnya {0} plus hak database hanya tabel yang {1}.",
          [
            "Parameter menutup celah, hak minimal membatasi dampak.",
            "Parameterized query dan dibutuhkan.",
          ],
          "Blind atau tidak, injection mati oleh parameterisasi.",
          "Query rentan diparameterisasi."
        ),
      ],
      "Blind injection membocorkan lewat ya/tidak dan waktu; parameterisasi menutupnya.",
      ["Satu bit per permintaan cukup", "Pola log mengungkap penebakan", "Hak database minimal membatasi dampak"]
    ),
    // Least-Privilege DB
    sesi(
      "Aplikasi terhubung sebagai pemilik database",
      "Aplikasi toko online terhubung ke database sebagai pemilik penuh: bisa menghapus tabel, membaca semua skema, dan menulis file. Satu celah injection di lab berarti penguasaan database total.",
      "Kamu bisa membatasi hak akun database aplikasi seminimal mungkin.",
      [
        tandai(
          "Hak yang tidak dibutuhkan aplikasi",
          "Tandai hak database yang tidak dibutuhkan aplikasi toko sehari-hari.",
          ["Hak", "Keterangan"],
          [
            ["DROP TABLE", "menghapus struktur"],
            ["SELECT dan INSERT pada tabel pesanan", "kebutuhan harian"],
            ["Membaca tabel pengguna aplikasi lain di server sama", "di luar kebutuhan"],
            ["GRANT hak ke pengguna lain", "mengelola hak bukan tugas aplikasi"],
            ["UPDATE stok produk", "kebutuhan harian"],
          ],
          [0, 2, 3],
          [
            "Hapus struktur, baca skema lain, kelola hak bukan kebutuhan aplikasi.",
            "DROP, baca aplikasi lain, GRANT harus dicabut.",
          ],
          "Hak database berlebih mengubah celah kecil jadi bencana.",
          "Hak berlebih terpetakan untuk dicabut."
        ),
        isi(
          "Rancang akun database aplikasi",
          "Isi rancangan akun database untuk aplikasi toko.",
          [
            { label: "Akun aplikasi hanya diberi hak pada skema", terima: ["toko", "aplikasinya sendiri", "sendiri"], opsi: ["Aplikasinya sendiri", "Semua skema", "Sistem"] },
            { label: "Perubahan struktur tabel dilakukan akun migrasi", terima: ["terpisah", "khusus"], opsi: ["Terpisah", "Yang sama dengan aplikasi", "Pengguna"] },
            { label: "Kredensial database disimpan di", terima: ["secret manager", "pengelola rahasia", "vault"], opsi: ["Secret manager", "Kode sumber", "Chat tim"] },
          ],
          "Hak hanya skema {0}, migrasi akun {1}, kredensial di {2}.",
          [
            "Pisahkan aplikasi, migrasi, dan rahasia.",
            "Sendiri, terpisah, secret manager.",
          ],
          "Least privilege database adalah lapisan penahan injection.",
          "Akun database aplikasi dipangkas."
        ),
        pilih(
          "Tantangan: baca saja untuk laporan",
          "Layanan laporan hanya membaca data. Akun databasenya sebaiknya?",
          [
            ["Hanya SELECT pada view laporan yang dibutuhkan", true, "Benar. Bahkan tabel mentah tidak perlu dibuka bila view cukup."],
            ["Sama dengan akun aplikasi utama agar praktis", false, "Praktis berarti satu bocor membuka semua."],
            ["Admin agar tidak error", false, "Error hak adalah sinyal, bukan alasan memberi admin."],
          ],
          [
            "Baca saja, view saja.",
            "SELECT pada view laporan.",
          ],
          "View membatasi kolom dan baris yang terlihat layanan.",
          "Akun laporan dibatasi view."
        ),
      ],
      "Akun database aplikasi berhak minimal menahan dampak injection.",
      ["Cabut DROP dan GRANT dari aplikasi", "Migrasi akun terpisah", "Laporan baca view saja"]
    ),
    // Stored Procedure
    sesi(
      "Stored procedure yang tetap bisa diinjeksi",
      "Tim database perusahaan memakai stored procedure dan merasa aman, tetapi di dalamnya SQL dibangun dengan penggabungan string dari parameter masuk.",
      "Kamu bisa menulis stored procedure yang aman dengan parameter terikat.",
      [
        pilih(
          "Stored procedure otomatis aman?",
          "Apakah memakai stored procedure otomatis menutup SQL injection?",
          [
            ["Tidak, bila di dalamnya SQL digabung string dari input; yang aman adalah parameter terikatnya", true, "Benar. Dynamic SQL di dalam procedure sama rawannya."],
            ["Ya, procedure selalu aman", false, "Dynamic SQL gabungan di dalam procedure adalah injection klasik."],
            ["Ya, bila nama procedurenya panjang", false, "Nama tidak berpengaruh."],
          ],
          [
            "Lihat isi procedurenya, bukan labelnya.",
            "Parameter terikat yang aman, bukan procedurenya.",
          ],
          "Keamanan ada pada cara data diikat, bukan tempat query tinggal.",
          "Mitos stored procedure diluruskan."
        ),
        tandai(
          "Pilah isi procedure",
          "Tandai pola stored procedure yang berbahaya.",
          ["Pola", "Keterangan"],
          [
            ["EXEC('SELECT * FROM u WHERE nama=' + @nama)", "dynamic SQL gabungan"],
            ["SELECT * FROM u WHERE nama = @nama", "parameter terikat"],
            ["sp_executesql dengan parameter terikat", "dynamic aman berparameter"],
            ["Nama tabel dari parameter digabung ke SQL", "identifier dari input"],
            ["Parameter divalidasi rentangnya sebelum query", "praktik baik"],
          ],
          [0, 3],
          [
            "Gabungan string dan identifier dari input adalah berbahaya.",
            "EXEC gabungan dan nama tabel dari parameter.",
          ],
          "Dynamic SQL wajib berparameter seperti query biasa.",
          "Procedure berbahaya terpetakan."
        ),
        isi(
          "Tantangan: hak procedure",
          "Isi keuntungan hak stored procedure yang benar.",
          [
            { label: "Aplikasi diberi hak menjalankan procedure tanpa hak langsung ke", terima: ["tabel", "tabel dasar"], opsi: ["Tabel dasar", "Internet", "Printer"] },
            { label: "Procedure tetap harus memakai parameter", terima: ["terikat", "berparameter"], opsi: ["Terikat", "Digabung string", "Mentah"] },
          ],
          "Hak EXECUTE saja tanpa hak {0}, isi procedure berparameter {1}.",
          [
            "Hak minimal plus parameter terikat.",
            "Tabel dasar dan terikat.",
          ],
          "Procedure sebagai gerbang hak sempit adalah pola kuat.",
          "Hak procedure dirapikan."
        ),
      ],
      "Stored procedure aman hanya bila parameternya terikat.",
      ["Dynamic SQL gabungan tetap injection", "sp_executesql berparameter aman", "Hak EXECUTE tanpa hak tabel"]
    ),
    // WAF
    sesi(
      "WAF sebagai lapisan, bukan obat",
      "Perusahaan memasang WAF dan mengusulkan menunda perbaikan query rentan karena WAF sudah memblokir pola injection yang dikenal. Di lab, variasi encoding lolos dari aturan WAF.",
      "Kamu bisa menempatkan WAF sebagai lapisan tambahan, bukan pengganti perbaikan kode.",
      [
        pilih(
          "Peran WAF yang benar",
          "Peran WAF yang benar terhadap SQL injection?",
          [
            ["Lapisan tambahan yang membeli waktu dan memberi visibilitas; query tetap wajib diparameterisasi", true, "Benar. WAF berbasis pola selalu bisa diakali variasi baru."],
            ["Pengganti perbaikan kode", false, "Lab membuktikan variasi encoding lolos."],
            ["Tidak berguna sama sekali", false, "WAF berguna sebagai lapisan dan sensor, hanya bukan obat."],
          ],
          [
            "Lapisan tambahan, bukan fondasi.",
            "Beli waktu dan visibilitas, kode tetap diperbaiki.",
          ],
          "Defense in depth: WAF di depan, parameterisasi di kode.",
          "Peran WAF diluruskan ke manajemen."
        ),
        tandai(
          "Kegunaan WAF yang nyata",
          "Tandai kegunaan WAF yang sah.",
          ["Kegunaan", "Keterangan"],
          [
            ["Virtual patching saat tambalan kode belum rilis", "perlindungan sementara"],
            ["Memblokir pemindaian dan serangan massal dikenal", "mengurangi kebisingan serangan"],
            ["Menggantikan autentikasi aplikasi", "bukan tugas WAF"],
            ["Log serangan untuk deteksi dan investigasi", "visibilitas"],
            ["Menjamin aplikasi bebas celah", "janji yang tidak bisa ditepati WAF"],
          ],
          [0, 1, 3],
          [
            "Virtual patch, blokir massal, log serangan adalah kegunaan nyata.",
            "Ketiganya sah; mengganti auth dan jaminan bebas celah tidak.",
          ],
          "WAF yang dipahami batasnya adalah aset; yang disalahpahami adalah risiko.",
          "Kegunaan WAF terpetakan."
        ),
        urut(
          "Tantangan: urutan pertahanan injection",
          "Susun lapisan pertahanan injection dari fondasi ke tambahan.",
          [
            "Parameterized query di semua akses database",
            "Hak akun database seminimal mungkin",
            "Validasi allow-list input di server",
            "WAF dengan aturan injection dan logging",
            "Pemantauan log query dan alert anomali",
          ],
          [
            "Fondasi kode dulu, WAF belakangan.",
            "Parameter, hak minimal, validasi, WAF, pantau.",
          ],
          "Lapisan terkuat adalah yang menutup celah secara struktural.",
          "Urutan pertahanan disepakati."
        ),
      ],
      "WAF adalah lapisan tambahan; parameterisasi adalah obatnya.",
      ["Pola WAF bisa diakali", "Virtual patching membeli waktu", "Fondasi kode, WAF di depan"]
    ),
  ],
}
