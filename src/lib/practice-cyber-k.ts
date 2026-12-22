import type { PracticeSession } from "./practice"
import { isi, kode, pilih, sesi, tandai, term, urut } from "./practice-build"

/* Praktik Keamanan Siber course 21-22 (16 lesson).
   Contoh serangan hanya di aplikasi lab milik sendiri untuk diperbaiki. */

export const PRACTICE_CYBER_K: Record<number, PracticeSession[]> = {
  21: [
    // Session ID
    sesi(
      "Cookie kasir yang bisa ditebak",
      "Aplikasi kasir minimarket di Bandung memakai cookie sesi berisi nomor karyawan yang di-encode base64. Auditor lab menunjukkan kasir biasa bisa menaikkan angka itu dan menjadi supervisor. Kamu mengganti skema ID-nya.",
      "Kamu bisa menerbitkan session ID acak yang tidak bermakna dan melindunginya dengan flag cookie yang benar.",
      [
        kode(
          "Terbitkan ID acak 128 bit",
          "Perbaiki penerbitan sesi lab: buat ID dari crypto.randomBytes(16), simpan hash-nya di server, dan kirim cookie __Host- dengan Secure, HttpOnly, SameSite.",
          "JavaScript (Node)",
          "const id = Buffer.from(String(user.id)).toString('base64');\nres.cookie('sesi', id);",
          [
            ["Memakai crypto.randomBytes(16)", "randomBytes\\(16\\)"],
            ["Cookie __Host- Secure HttpOnly SameSite", "__Host-[\\s\\S]*secure:\\s*true[\\s\\S]*httpOnly:\\s*true[\\s\\S]*sameSite"],
            ["Tidak memakai ID pengguna sebagai sesi", "^(?![\\s\\S]*String\\(user\\.id\\))"],
          ],
          "const id = crypto.randomBytes(16).toString('base64url');\nawait sessionStore.create(sha256(id), { userId: user.id });\nres.cookie('__Host-sesi', id, { secure: true, httpOnly: true, sameSite: 'lax', path: '/' });",
          ["ID harus acak dari CSPRNG, bukan turunan data pengguna.", "randomBytes(16) memberi 128 bit; cookie __Host- plus tiga flag."],
          "Session ID yang valid setara bukti login, jadi entropi dan flag cookie adalah perlindungannya.",
          "Cookie baru berisi token acak; tebakan menaikkan angka tidak lagi bekerja."
        ),
        tandai(
          "Tandai ID sesi yang berbahaya",
          "Tandai nilai cookie sesi lab yang bisa ditebak atau dipalsukan.",
          ["Cookie", "Keterangan"],
          [
            ["sesi=MTIzNDU2 (base64 dari 123456)", "angka urut"],
            ["sesi=9f2c8a...acak 22 karakter base64url", "CSPRNG 128 bit"],
            ["sesi=admin-2026-12-22-08-00", "role + timestamp"],
            ["sesi=eyJ1c2VySWQiOjF9 (JSON userId)", "data pengguna"],
            ["sesi=k7Qp2xW9mZ4vR8tY3nB6sA", "acak"],
          ],
          [0, 2, 3],
          ["Yang berbahaya adalah yang terstruktur dari data yang diketahui.", "Base64 angka urut, role+timestamp, dan JSON userId bisa dibuat sendiri."],
          "Panjang tampilan bukan entropi; struktur yang bisa diprediksi adalah celahnya.",
          "Tiga skema ID berbahaya ditandai untuk diganti."
        ),
        pilih(
          "Tantangan: kenapa simpan hash ID di server",
          "Kenapa record sesi di server menyimpan hash session ID, bukan ID aslinya?",
          [
            ["Bocornya database sesi tidak langsung memberi ID yang bisa dipakai", true, "Benar. Penyerang mendapat hash, bukan kredensial sesi yang hidup."],
            ["Agar cookie lebih pendek", false, "Hash tidak mengubah ukuran cookie sama sekali."],
            ["Agar server tidak perlu memeriksa sesi", false, "Server tetap mencocokkan hash tiap request."],
          ],
          ["Pikirkan dampak bocornya tabel sesi.", "Hash membuat isi database tidak bisa dipakai ulang sebagai cookie."],
          "Memperlakukan session ID seperti password berarti menyimpannya seperti password.",
          "Keputusan hash ID sesi dicatat di standar tim."
        ),
      ],
      "Session ID aman = acak CSPRNG, tidak bermakna, cookie berflag, hash di server.",
      ["ID sesi setara kredensial", "128 bit dari CSPRNG", "__Host- Secure HttpOnly SameSite"]
    ),
    // Fixation
    sesi(
      "Tautan promosi yang menanam sesi",
      "Portal siswa bimbel di Yogyakarta menerima parameter sesi dari URL tautan promosi. Di lab, ID pilihan penyerang yang dipakai korban untuk login tetap hidup sesudah login. Kamu menutup fixation-nya.",
      "Kamu bisa meregenerasi session ID saat login dan menolak ID dari URL.",
      [
        kode(
          "Regenerasi ID saat login",
          "Perbaiki handler login lab: buang sesi lama, terbitkan ID baru acak, pindahkan data keranjang anonim ke sesi baru.",
          "JavaScript (Node)",
          "app.post('/login', async (req, res) => {\n  const user = await verifikasi(req.body);\n  req.session.userId = user.id; // ID lama dipertahankan\n  res.json({ ok: true });\n});",
          [
            ["Membuang sesi lama", "destroy|regenerate"],
            ["Menerbitkan ID baru acak", "randomBytes|randomUUID"],
            ["Tidak mempertahankan ID lama", "^(?![\\s\\S]*ID lama dipertahankan)"],
          ],
          "app.post('/login', async (req, res) => {\n  const user = await verifikasi(req.body);\n  const keranjang = req.session.keranjang;\n  await sessionStore.destroy(req.sessionId);\n  const newId = crypto.randomBytes(16).toString('base64url');\n  await sessionStore.create(newId, { userId: user.id, keranjang });\n  res.cookie('__Host-sesi', newId, { secure: true, httpOnly: true, sameSite: 'lax', path: '/' });\n  res.json({ ok: true });\n});",
          ["Sesi anonim tidak boleh menjadi sesi login.", "destroy sesi lama, buat ID randomBytes baru, data anonim dipindah."],
          "Fixation hidup dari ID yang sama sebelum dan sesudah login; regenerasi memutusnya.",
          "ID tanam dari tautan promosi mati begitu korban login."
        ),
        pilih(
          "Jalur tanam selain URL",
          "Selain parameter URL, fixation bisa ditanam lewat apa?",
          [
            ["Subdomain yang bisa menulis cookie domain induk, XSS, atau respons HTTP polos", true, "Benar. Jalurnya beragam, karena itu regenerasi tidak boleh ditawar."],
            ["Hanya lewat URL, jalur lain tidak ada", false, "Cookie tossing dari subdomain adalah jalur klasik fixation."],
            ["Hanya bila korban memakai password lemah", false, "Fixation tidak peduli kekuatan password korban."],
          ],
          ["Ingat cookie domain induk bisa ditulis subdomain.", "Subdomain, XSS, dan HTTP polos semuanya jalur tanam."],
          "Karena jalur tanam beragam, pertahanan diletakkan di momen login, bukan di satu jalur.",
          "Ancaman fixation dipetakan lengkap."
        ),
        urut(
          "Tantangan: uji fixation di lab",
          "Susun pengujian fixation pada aplikasi lab sendiri sebelum rilis.",
          [
            "Buka lab, catat session ID anonim dari cookie",
            "Login dengan akun uji, catat session ID sesudah login",
            "Pastikan kedua ID berbeda dan ID lama ditolak server",
            "Ulangi dengan ID yang ditanam lewat parameter URL",
            "Tambah pengujian ini ke suite regresi keamanan",
          ],
          ["Bandingkan ID sebelum dan sesudah login.", "Catat anonim, login, bandingkan, uji tanam URL, jadikan regresi."],
          "Fixation mudah dibuktikan di lab: ID tidak berubah berarti celah.",
          "Uji fixation masuk suite regresi."
        ),
      ],
      "Regenerasi ID di setiap perubahan hak adalah penangkal fixation.",
      ["ID baru saat login", "Tolak ID dari URL", "Data anonim dipindah, ID diganti"]
    ),
    // Hijacking
    sesi(
      "Sesi keuangan yang melompat negara",
      "Staf keuangan perusahaan logistik di Bekasi login dari kantor pukul 09.00. Pukul 09.20 sesi yang sama aktif dari Frankfurt dan mencoba mengubah rekening tujuan pembayaran. Kamu menangani hijacking-nya.",
      "Kamu bisa mengenali dan memutus sesi yang dicuri, lalu menutup jalur curinya.",
      [
        tandai(
          "Tandai bukti hijacking di log",
          "Tandai baris log yang menunjukkan sesi dicuri, bukan aktivitas sah staf.",
          ["Waktu", "Peristiwa"],
          [
            ["09.00", "Login + MFA dari IP kantor Bekasi, perangkat terdaftar"],
            ["09.20", "Sesi sama muncul dari Frankfurt, user-agent berbeda"],
            ["09.21", "Permintaan ganti rekening tujuan pembayaran"],
            ["09.25", "Staf membuka laporan dari IP kantor seperti biasa"],
            ["09.26", "Dua lokasi aktif bersamaan pada satu session ID"],
          ],
          [1, 2, 4],
          ["Impossible travel plus aksi sensitif adalah tandanya.", "Frankfurt, ganti rekening, dan dua lokasi bersamaan adalah bukti."],
          "Hijacking mewarisi hak korban termasuk MFA yang sudah lulus; anomali lokasi adalah alarmnya.",
          "Bukti hijacking ditandai untuk tim respons."
        ),
        urut(
          "Putus sesi curian",
          "Susun langkah memutus hijacking yang sedang berjalan.",
          [
            "Cabut session ID yang dicuri di server saat itu juga",
            "Bekukan perubahan rekening tujuan dan transaksi terkait",
            "Verifikasi ke staf lewat kanal terpisah, bukan email yang mungkin dikuasai",
            "Paksa login ulang dengan MFA dan periksa perangkat staf",
            "Cari jalur curi cookie: XSS, flag cookie, atau malware",
          ],
          ["Hentikan akses dulu, baru verifikasi dan investigasi.", "Cabut sesi, bekukan transaksi, verifikasi kanal terpisah, login ulang, cari jalur curi."],
          "Mencabut sesi di server adalah satu-satunya cara menghentikan ID curian yang masih hidup.",
          "Sesi curian mati, transaksi dibekukan, staf terverifikasi."
        ),
        isi(
          "Tantangan: flag cookie penutup jalur curi",
          "Isi flag cookie sesi yang menutup jalur curi lewat XSS dan jaringan polos.",
          [
            { label: "Flag agar JavaScript tidak bisa membaca cookie", terima: ["httponly"], opsi: ["HttpOnly", "SameSite", "Path"] },
            { label: "Flag agar cookie hanya lewat HTTPS", terima: ["secure"], opsi: ["Secure", "HttpOnly", "Max-Age"] },
          ],
          "Cookie sesi memakai {0} melawan pencurian via XSS dan {1} melawan penyadapan jaringan polos.",
          ["Satu flag untuk skrip, satu untuk jaringan.", "HttpOnly dan Secure."],
          "Flag cookie menutup dua jalur curi paling umum; deteksi anomali menutup sisanya.",
          "Standar flag cookie sesi ditetapkan."
        ),
      ],
      "Hijacking diputus dengan revocation dan dicegah flag cookie plus deteksi anomali.",
      ["MFA tidak melindungi sesi terbit", "Impossible travel = alarm", "Cabut sesi di server"]
    ),
    // Idle timeout
    sesi(
      "Komputer bersama di klinik",
      "Panel admin klinik di Semarang dipakai bergantian di komputer bersama. Perawat sering lupa logout dan akses rekam medis terbuka sepanjang hari. Kamu memasang idle timeout yang ditegakkan server.",
      "Kamu bisa menegakkan batas idle di server sesuai sensitivitas aplikasi.",
      [
        kode(
          "Tegakkan idle timeout di server",
          "Tambahkan pemeriksaan idle 15 menit di middleware lab: sesi yang diam terlalu lama dihancurkan dan ditolak 401.",
          "JavaScript (Node)",
          "function auth(req, res, next) {\n  if (!req.session) return res.status(401).end();\n  next();\n}",
          [
            ["Membandingkan aktivitas terakhir dengan batas idle", "lastSeen[\\s\\S]*15|IDLE"],
            ["Menghancurkan sesi yang kedaluwarsa", "destroy"],
            ["Menolak dengan 401", "401"],
          ],
          "const IDLE_MS = 15 * 60 * 1000;\nasync function auth(req, res, next) {\n  if (!req.session) return res.status(401).end();\n  if (Date.now() - req.session.lastSeen > IDLE_MS) {\n    await sessionStore.destroy(req.session.id);\n    return res.status(401).json({ error: 'Sesi berakhir, silakan login lagi' });\n  }\n  req.session.lastSeen = Date.now();\n  next();\n}",
          ["Batas idle dihitung dari lastSeen di record server.", "Bandingkan Date.now() - lastSeen dengan 15 menit, destroy, balas 401."],
          "Hitung mundur di klien hanya pengalaman pengguna; server yang menegakkan batasnya.",
          "Sesi klinik mati sendiri setelah 15 menit diam."
        ),
        pilih(
          "Kenapa Max-Age cookie tidak cukup",
          "Kenapa idle timeout tidak cukup diatur lewat Max-Age cookie?",
          [
            ["Penyerang yang menyalin ID tidak memakai browser korban, cookie kedaluwarsa tidak menghentikannya", true, "Benar. Hanya penolakan server yang menghentikan ID salinan."],
            ["Max-Age tidak didukung browser modern", false, "Max-Age didukung luas; masalahnya penegakan, bukan dukungan."],
            ["Cookie tidak bisa kedaluwarsa", false, "Cookie bisa kedaluwarsa, tetapi salinan ID tetap hidup di server."],
          ],
          ["Pikirkan siapa yang memegang salinan ID.", "Salinan ID di luar browser tidak peduli Max-Age."],
          "Kontrol keamanan tidak boleh dipercayakan ke klien penyerang.",
          "Alasan penegakan server dipahami tim."
        ),
        isi(
          "Tantangan: pilih batas idle per aplikasi",
          "Isi batas idle yang masuk akal untuk dua aplikasi perusahaan.",
          [
            { label: "Panel rekam medis klinik (menit)", terima: ["15", "10", "5"], opsi: ["15 menit", "8 jam", "30 hari"] },
            { label: "Portal berita internal risiko rendah (menit)", terima: ["30", "60"], opsi: ["30 menit", "1 menit", "Tanpa batas"] },
          ],
          "Rekam medis idle {0}, portal internal idle {1}; makin sensitif makin pendek.",
          ["OWASP: 2-5 menit nilai tinggi, 15-30 risiko rendah.", "15 menit untuk medis, 30 menit untuk portal."],
          "Batas idle adalah keputusan risiko, bukan angka seragam untuk semua aplikasi.",
          "Batas idle per aplikasi disepakati."
        ),
      ],
      "Idle timeout ditegakkan server dan disesuaikan sensitivitas aplikasi.",
      ["Server menegakkan, klien menampilkan", "Sensitif = idle pendek", "Padukan re-auth untuk aksi sensitif"]
    ),
    // Absolute timeout
    sesi(
      "Sesi gudang yang tidak pernah mati",
      "Sesi staf gudang e-commerce di Tangerang aktif terus selama shift dan ternyata tidak pernah berakhir berhari-hari. Session ID yang bocor di log lama masih bisa dipakai. Kamu memasang absolute timeout.",
      "Kamu bisa membatasi umur maksimum sesi sejak login, terpisah dari idle timeout.",
      [
        kode(
          "Batasi umur sesi sejak autentikasi",
          "Tambahkan absolute timeout 8 jam di middleware lab berdasarkan waktu autentikasi, bukan aktivitas terakhir.",
          "JavaScript (Node)",
          "async function auth(req, res, next) {\n  if (!req.session) return res.status(401).end();\n  req.session.lastSeen = Date.now();\n  next();\n}",
          [
            ["Memeriksa waktu autentikasi authAt", "authAt"],
            ["Batas 8 jam", "8 \\* 60|28800000|ABSOLUTE"],
            ["Menghancurkan sesi melewati batas", "destroy"],
          ],
          "const ABSOLUTE_MS = 8 * 60 * 60 * 1000;\nasync function auth(req, res, next) {\n  if (!req.session) return res.status(401).end();\n  if (Date.now() - req.session.authAt > ABSOLUTE_MS) {\n    await sessionStore.destroy(req.session.id);\n    return res.status(401).json({ error: 'Sesi berakhir, login ulang' });\n  }\n  req.session.lastSeen = Date.now();\n  next();\n}",
          ["Absolute dihitung dari authAt, bukan lastSeen.", "Date.now() - authAt melewati 8 jam berarti destroy dan 401."],
          "Aktivitas berkala mengalahkan idle timeout, tetapi tidak bisa mengalahkan batas absolut.",
          "Sesi gudang berakhir maksimal 8 jam sejak login."
        ),
        tandai(
          "Tandai sesi yang harus mati",
          "Batas absolut 8 jam, idle 15 menit. Tandai sesi yang wajib ditolak sekarang (pukul 17.30).",
          ["Sesi", "Login", "Aktivitas terakhir"],
          [
            ["A staf gudang", "08.00", "17.25"],
            ["B supervisor", "13.00", "17.20"],
            ["C akun API lama", "kemarin 09.00", "17.29"],
            ["D kasir", "16.00", "16.10"],
          ],
          [0, 2, 3],
          ["Hitung umur sejak login dan diam sejak aktivitas terakhir.", "A dan C melewati 8 jam; D idle 80 menit; B masih sah."],
          "Dua jam berbeda: idle dari aktivitas, absolut dari login. Keduanya harus lulus.",
          "Tiga sesi kedaluwarsa ditolak, satu sah lanjut."
        ),
        pilih(
          "Tantangan: perpanjangan diam-diam",
          "Produk meminta sesi diperpanjang diam-diam tanpa login ulang agar pengguna tidak terganggu. Penilaianmu?",
          [
            ["Menolak perpanjangan tanpa autentikasi ulang; itu menghapus guna absolute timeout", true, "Benar. Perpanjangan diam-diam membuat sesi curian hidup selamanya."],
            ["Setuju, kenyamanan lebih penting", false, "Kenyamanan tidak boleh menghapus batas umur kredensial."],
            ["Setuju asal cookie HttpOnly", false, "HttpOnly tidak membatasi umur ID yang sudah bocor."],
          ],
          ["Apa gunanya batas absolut bila bisa diperpanjang diam-diam?", "Perpanjangan tanpa autentikasi menghapus kontrolnya."],
          "Absolute timeout hanya berarti bila melewatinya memaksa bukti identitas baru.",
          "Kebijakan umur sesi dipertahankan."
        ),
      ],
      "Idle dan absolute timeout adalah dua jam yang bekerja bersama.",
      ["Absolut dari momen login", "Sesi curian aktif tetap mati", "Tanpa perpanjangan diam-diam"]
    ),
    // Revocation
    sesi(
      "Laptop sales yang hilang",
      "Laptop sales distributor di Surabaya hilang di perjalanan. Akunnya masih login di aplikasi pemesanan. Kamu mencabut sesinya dari server tanpa mengganggu akun lain.",
      "Kamu bisa mencabut sesi per perangkat dan semua perangkat, dan memastikan logout membatalkan di server.",
      [
        term(
          "Cabut semua sesi akun sales",
          "Di terminal admin lab, jalankan perintah pencabutan semua sesi untuk pengguna sales.budi memakai CLI sesi perusahaan: sesi cabut-semua dengan opsi --user.",
          "Akun: sales.budi\nPerangkat aktif: laptop hilang, HP pribadi\nTujuan: semua session ID akun ini mati sekarang.",
          ["sesi\\s+cabut-semua.*--user\\s+sales\\.budi"],
          ["CLI-nya: sesi cabut-semua --user <nama>.", "sesi cabut-semua --user sales.budi"],
          "Revocation di server membuat ID di laptop hilang langsung tidak berguna.",
          "Dua sesi sales.budi dicabut; request berikutnya dari laptop hilang ditolak 401.",
          [["logout", "Logout dari sisi pengguna tidak bisa dilakukan pada laptop yang hilang; pencabutan harus dari server."]]
        ),
        kode(
          "Logout yang membatalkan di server",
          "Perbaiki handler logout lab yang hanya menghapus cookie: hancurkan record sesi di server juga.",
          "JavaScript (Node)",
          "app.post('/logout', (req, res) => {\n  res.clearCookie('__Host-sesi');\n  res.json({ ok: true });\n});",
          [
            ["Menghancurkan record sesi server", "destroy"],
            ["Tetap menghapus cookie", "clearCookie"],
          ],
          "app.post('/logout', async (req, res) => {\n  await sessionStore.destroy(req.sessionId);\n  res.clearCookie('__Host-sesi', { path: '/' });\n  res.json({ ok: true });\n});",
          ["Cookie dihapus dan record server dihancurkan.", "await sessionStore.destroy(req.sessionId) sebelum clearCookie."],
          "Menghapus cookie hanya membersihkan browser yang jujur; salinan ID tetap hidup tanpa revocation.",
          "Session ID lama ditolak curl sesudah logout."
        ),
        urut(
          "Tantangan: karyawan keluar perusahaan",
          "Susun pencabutan akses karyawan yang resign hari ini.",
          [
            "Nonaktifkan akun di IdP agar login baru ditolak",
            "Cabut semua sesi aktif dan refresh token karyawan",
            "Cabut API key dan akses VPN atas namanya",
            "Periksa log akses 7 hari terakhir untuk unduhan tidak wajar",
            "Alihkan kepemilikan data dan dokumen kerjanya ke atasan",
          ],
          ["Tutup pintu masuk, cabut yang sudah di dalam, lalu periksa jejak.", "Nonaktifkan akun, cabut sesi dan token, cabut key/VPN, cek log, alihkan data."],
          "Revocation adalah tombol darurat yang menentukan saat orang atau perangkat bermasalah.",
          "Akses karyawan keluar tertutup penuh hari yang sama."
        ),
      ],
      "Sesi server-side mudah dicabut; logout yang benar membatalkan di server.",
      ["Cabut per perangkat dan semua", "Logout = destroy record", "Ganti password cabut sesi lain"]
    ),
    // JWT
    sesi(
      "Token tiket yang isinya terbaca",
      "Aplikasi pemesanan tiket di Jakarta memakai JWT access token. Developer menaruh nomor KTP dan saldo di payload karena mengira token terenkripsi. Kamu mengaudit dan memperbaikinya.",
      "Kamu bisa memvalidasi JWT dengan benar dan menjaga klaimnya minimal.",
      [
        kode(
          "Validasi JWT yang benar",
          "Perbaiki verifikasi token lab: tetapkan algoritma RS256 di server, periksa issuer dan audience, tolak alg none.",
          "JavaScript (Node)",
          "const payload = jwt.decode(token); // percaya isi token\nreq.user = payload;",
          [
            ["Memakai jwt.verify bukan decode", "jwt\\.verify"],
            ["Algoritma ditetapkan server RS256", "algorithms:\\s*\\['RS256'\\]"],
            ["Memeriksa issuer dan audience", "issuer[\\s\\S]*audience"],
          ],
          "const payload = jwt.verify(token, publicKey, {\n  algorithms: ['RS256'],\n  issuer: 'https://auth.contoh.id',\n  audience: 'api.contoh.id',\n});\nreq.user = payload;",
          ["decode tidak memeriksa signature sama sekali.", "jwt.verify dengan algorithms, issuer, audience."],
          "Signature membuktikan integritas dan penerbit; tanpa verify, siapa pun bisa membuat token admin.",
          "Token palsu dan alg none ditolak server."
        ),
        tandai(
          "Tandai klaim yang tidak boleh masuk payload",
          "Tandai klaim yang harus dikeluarkan dari payload JWT tiket.",
          ["Klaim", "Isi"],
          [
            ["sub", "ID pengguna 8841"],
            ["nik", "Nomor KTP lengkap"],
            ["exp", "Kedaluwarsa 5 menit"],
            ["saldo", "Saldo dompet Rp2.450.000"],
            ["role", "penumpang"],
            ["passwordHash", "Hash password pengguna"],
          ],
          [1, 3, 5],
          ["Payload terbaca siapa pun yang memegang token.", "NIK, saldo, dan hash password tidak boleh masuk klaim."],
          "JWT ditandatangani, bukan dienkripsi; klaim harus minimal dan tidak sensitif.",
          "Payload dibersihkan jadi sub, exp, role saja."
        ),
        pilih(
          "Tantangan: JWT untuk sesi web",
          "Untuk sesi web first-party, kenapa cookie server-side biasanya lebih tepat daripada JWT stateless?",
          [
            ["Sesi server-side bisa dicabut seketika; JWT sulit dicabut sebelum exp", true, "Benar. Revocation adalah kelemahan bawaan token stateless."],
            ["JWT tidak bisa dikirim lewat cookie", false, "JWT bisa saja di cookie; masalahnya pencabutan."],
            ["Cookie selalu lebih cepat", false, "Kecepatan bukan alasan utamanya."],
          ],
          ["Ingat tombol darurat revocation.", "JWT stateless tidak punya tombol cabut bawaan."],
          "Pilih format token sesuai kebutuhan pencabutan, bukan tren.",
          "Arsitektur sesi web dan API dipisahkan dengan sadar."
        ),
      ],
      "JWT: verify signature dan klaim, payload minimal, sadar sulit dicabut.",
      ["Payload terbaca publik", "Algoritma ditetapkan server", "Periksa iss aud exp"]
    ),
    // Refresh token
    sesi(
      "Refresh token lama hidup lagi",
      "Aplikasi mobile bank digital memakai access token 5 menit dan refresh token berotasi. Pagi ini refresh token yang sudah dirotasi kemarin dipakai lagi dari perangkat asing. Kamu meresponsnya.",
      "Kamu bisa menerapkan rotasi refresh token dengan deteksi pemakaian ulang.",
      [
        kode(
          "Rotasi plus deteksi reuse",
          "Perbaiki endpoint refresh lab: token lama yang dipakai ulang mencabut seluruh keluarga token; pemakaian sah menerbitkan token berikutnya.",
          "JavaScript (Node)",
          "app.post('/refresh', async (req, res) => {\n  const stored = await tokens.find(req.body.refreshToken);\n  const access = issueAccess(stored.userId);\n  res.json({ access }); // refresh token yang sama dipakai terus\n});",
          [
            ["Mendeteksi pemakaian ulang token lama", "usedAt|reuse"],
            ["Mencabut keluarga token saat reuse", "revokeFamily"],
            ["Menerbitkan refresh token baru", "issueRefreshToken|rotasi"],
          ],
          "app.post('/refresh', async (req, res) => {\n  const stored = await tokens.find(req.body.refreshToken);\n  if (!stored) return res.status(401).end();\n  if (stored.usedAt) { await revokeFamily(stored.familyId); return res.status(401).end(); }\n  await tokens.markUsed(stored.id);\n  const refresh = await issueRefreshToken(stored.userId, stored.familyId);\n  res.json({ access: issueAccess(stored.userId), refresh });\n});",
          ["Token lama hidup lagi berarti ada salinan di tangan lain.", "Cek usedAt, revokeFamily saat reuse, terbitkan token baru tiap pemakaian."],
          "Rotasi plus reuse detection mengubah pencurian refresh token menjadi alarm.",
          "Keluarga token dicabut, pengguna sah login ulang dengan MFA."
        ),
        urut(
          "Respons reuse terdeteksi",
          "Susun respons saat reuse refresh token terdeteksi di produksi.",
          [
            "Cabut seluruh keluarga token akun itu",
            "Paksa login ulang dengan MFA di semua perangkat",
            "Periksa log: dari mana token lama dipakai dan apa yang diakses",
            "Hubungi pengguna lewat kanal resmi soal aktivitas mencurigakan",
            "Tinjau penyimpanan token di aplikasi dan perbaiki bila bocor",
          ],
          ["Tutup akses dulu, lalu telusuri dan beri tahu pengguna.", "Cabut keluarga, login ulang MFA, cek log, hubungi pengguna, tinjau penyimpanan."],
          "Reuse adalah bukti pencurian; responsnya memperlakukan akun sebagai terkompromi.",
          "Akun diamankan dan jalur bocor ditinjau."
        ),
        isi(
          "Tantangan: umur dan simpan refresh token",
          "Isi kebijakan refresh token aplikasi mobile dan web perusahaan.",
          [
            { label: "Access token berumur (menit)", terima: ["5", "10", "15"], opsi: ["5 menit", "30 hari", "1 tahun"] },
            { label: "Refresh token web disimpan di", terima: ["cookie httponly", "httponly"], opsi: ["Cookie HttpOnly", "localStorage", "URL"] },
          ],
          "Access token {0}, refresh token web di {1} dengan rotasi tiap pemakaian.",
          ["Access pendek, refresh terlindung dari XSS.", "5 menit dan cookie HttpOnly."],
          "Refresh token adalah kunci penerbit access token; jaga seperti kredensial utama.",
          "Kebijakan umur dan penyimpanan token ditetapkan."
        ),
      ],
      "Rotasi, reuse detection, dan penyimpanan aman menjaga refresh token.",
      ["Access token menit", "Reuse = cabut keluarga", "HttpOnly atau secure storage"]
    ),
  ],
  22: [
    // BOLA
    sesi(
      "Invoice orang lain lewat ganti ID",
      "API aplikasi ekspedisi di Jakarta mengembalikan detail kiriman dan invoice siapa pun yang ID-nya diganti di request. Kamu menutup BOLA-nya di lab.",
      "Kamu bisa menegakkan otorisasi tingkat objek di setiap endpoint ber-ID.",
      [
        kode(
          "Batasi query ke pemiliknya",
          "Perbaiki endpoint invoice lab: query wajib menyertakan ownerId pemanggil, tidak ketemu balas 404.",
          "JavaScript (Node)",
          "app.get('/invoices/:id', async (req, res) => {\n  const inv = await db.invoices.findById(req.params.id);\n  res.json(inv);\n});",
          [
            ["Query menyertakan ownerId pemanggil", "ownerId:\\s*req\\.user\\.id"],
            ["Tidak ketemu balas 404", "404"],
            ["Tidak lagi findById telanjang", "^(?![\\s\\S]*findById\\(req\\.params\\.id\\))"],
          ],
          "app.get('/invoices/:id', async (req, res) => {\n  const inv = await db.invoices.findOne({ id: req.params.id, ownerId: req.user.id });\n  if (!inv) return res.status(404).end();\n  res.json(inv);\n});",
          ["Kepemilikan harus ikut jadi syarat query.", "findOne dengan id dan ownerId, balas 404 bila kosong."],
          "Autentikasi menjawab siapa kamu; BOLA adalah lupa bertanya bolehkah kamu atas objek ini.",
          "ID invoice orang lain kini mengembalikan 404."
        ),
        tandai(
          "Tandai endpoint yang rawan BOLA",
          "Tandai endpoint lab yang menerima ID objek tanpa pemeriksaan kepemilikan.",
          ["Endpoint", "Pemeriksaan"],
          [
            ["GET /pesanan/:id", "hanya login"],
            ["GET /profil/saya", "dari token pemanggil"],
            ["DELETE /dokumen/:id", "hanya login"],
            ["GET /toko/:id/produk", "katalog publik"],
            ["PUT /alamat/:id", "hanya login"],
          ],
          [0, 2, 4],
          ["Endpoint ber-ID milik pengguna tanpa cek pemilik adalah rawan.", "Pesanan, dokumen, dan alamat ber-ID hanya cek login."],
          "Setiap endpoint ber-ID adalah permukaan BOLA sampai terbukti sebaliknya.",
          "Tiga endpoint masuk daftar perbaikan otorisasi objek."
        ),
        urut(
          "Tantangan: matriks uji identitas",
          "Susun pengujian BOLA yang jadi gerbang CI.",
          [
            "Buat akun pemilik, orang asing, dan admin di lingkungan uji",
            "Untuk tiap endpoint ber-ID, panggil sebagai orang asing",
            "Pastikan respons 404 dan tidak ada data pemilik bocor",
            "Ulangi sebagai anonim dan pastikan 401",
            "Jadikan matriks ini gerbang wajib di pipeline",
          ],
          ["Uji dengan identitas berbeda, bukan hanya pemilik.", "Siapkan akun, panggil sebagai asing, cek 404, cek anonim, jadikan gerbang CI."],
          "BOLA hanya tertangkap bila pengujian memakai identitas yang tidak berhak.",
          "Matriks identitas berjalan di setiap pull request."
        ),
      ],
      "Otorisasi tingkat objek di tiap endpoint ber-ID menutup BOLA.",
      ["Query dibatasi pemilik", "404 untuk bukan milik", "Uji matriks identitas"]
    ),
    // IDOR
    sesi(
      "Unduhan berkas tanpa cek pemilik",
      "Portal HR perusahaan manufaktur di Karawang menyediakan unduh slip gaji lewat /unduh?file=slip-1042.pdf. Mengganti angka mengunduh slip karyawan lain. Kamu memperbaikinya.",
      "Kamu bisa menutup IDOR dengan referensi tidak langsung dan cek kepemilikan.",
      [
        kode(
          "Cek pemilik sebelum unduh",
          "Perbaiki handler unduh lab: cari berkas berdasarkan ID dan pemilik dari sesi, tolak bila bukan miliknya.",
          "JavaScript (Node)",
          "app.get('/unduh', (req, res) => {\n  res.download('/berkas/' + req.query.file);\n});",
          [
            ["Mencari berkas dengan pemilik sesi", "ownerId:\\s*req\\.user\\.id|pemilik"],
            ["Menolak bukan pemilik", "404|403"],
            ["Tidak menggabung nama file dari query ke path", "^(?![\\s\\S]*req\\.query\\.file)"],
          ],
          "app.get('/unduh', async (req, res) => {\n  const berkas = await db.berkas.findOne({ id: req.query.id, ownerId: req.user.id });\n  if (!berkas) return res.status(404).end();\n  res.download(berkas.path);\n});",
          ["Nama berkas dari klien tidak boleh langsung jadi path.", "Cari record dengan id dan ownerId, unduh path dari database."],
          "IDOR dan BOLA pola yang sama: referensi langsung tanpa verifikasi hak.",
          "Slip gaji karyawan lain tidak lagi bisa diunduh."
        ),
        pilih(
          "UUID saja cukup?",
          "Tim usul mengganti ID urut jadi UUID acak agar tidak bisa ditebak. Penilaianmu?",
          [
            ["Membantu mengurangi enumerasi, tetapi cek kepemilikan tetap wajib", true, "Benar. UUID yang bocor lewat tautan tetap membuka data tanpa cek hak."],
            ["Cukup, UUID tidak mungkin ditebak", false, "Tidak bisa ditebak bukan berarti berhak; tautan bocor tetap celah."],
            ["UUID membuat API lambat", false, "Dampak kinerjanya bukan isu keamanan di sini."],
          ],
          ["Bedakan sulit ditebak dengan berhak mengakses.", "UUID pelengkap, otorisasi tetap kontrol utamanya."],
          "Kerahasiaan ID bukan pengganti otorisasi.",
          "Keputusan UUID plus cek pemilik dicatat."
        ),
        tandai(
          "Tantangan: referensi langsung lain",
          "Tandai pola referensi objek yang rawan IDOR di aplikasi lab.",
          ["Pola", "Keterangan"],
          [
            ["/laporan/2026-12-cabang-07.pdf tanpa login", "berkas bisa ditebak"],
            ["/saya/laporan dari sesi login", "tanpa ID dari klien"],
            ["?userId=55 di endpoint profil", "ID dari klien dipercaya"],
            ["Token unduh sekali pakai berumur 5 menit", "terikat pemilik"],
            ["ID pesanan urut di URL publik", "enumerasi mudah"],
          ],
          [0, 2, 4],
          ["ID dari klien yang dipercaya tanpa cek adalah polanya.", "Berkas tebakan, userId klien, dan ID urut publik rawan."],
          "Setiap referensi objek dari klien harus melewati pertanyaan hak akses.",
          "Pola IDOR lain terpetakan untuk diperbaiki."
        ),
      ],
      "Referensi tidak langsung plus cek kepemilikan menutup IDOR.",
      ["Jangan percaya ID klien", "UUID bukan otorisasi", "404 untuk bukan milik"]
    ),
    // Rate limiting
    sesi(
      "Login API dihujani tebakan",
      "API aplikasi koperasi di Solo menerima 40.000 percobaan login per jam dari sedikit IP, pola credential stuffing. Pengguna sah mulai ikut terkunci. Kamu memasang rate limiting yang adil.",
      "Kamu bisa membatasi request per identitas dan IP tanpa mengunci pengguna sah.",
      [
        isi(
          "Rancang batas login",
          "Isi kebijakan rate limit endpoint login API.",
          [
            { label: "Percobaan gagal per akun sebelum jeda bertahap", terima: ["5", "10"], opsi: ["5 kali lalu jeda bertahap", "Tanpa batas", "1 kali langsung kunci permanen"] },
            { label: "Respons saat batas terlampaui", terima: ["429"], opsi: ["429 Too Many Requests", "200 OK", "500 Error"] },
          ],
          "Login dibatasi {0}; pelampau menerima {1} dengan header Retry-After.",
          ["Jeda bertahap mengalahkan kunci permanen yang bisa disalahgunakan.", "5 kali jeda bertahap, respons 429."],
          "Rate limiting melindungi dari brute force dan konsumsi sumber daya berlebihan.",
          "Kebijakan batas login ditetapkan."
        ),
        tandai(
          "Tandai pola penyalahgunaan di log",
          "Tandai pola yang menunjukkan serangan, bukan pengguna sah yang lupa password.",
          ["Pola", "Keterangan"],
          [
            ["1 akun, 3 gagal, lalu berhasil dari HP biasanya", "lupa password"],
            ["2.000 akun berbeda dari 1 IP dalam 10 menit", "credential stuffing"],
            ["Login berhasil tersebar wajar jam kerja", "normal"],
            ["1 akun dicoba 5.000 password berbeda", "brute force"],
            ["Endpoint ekspor dipanggil 900 kali per menit satu token", "scraping/kuota"],
          ],
          [1, 3, 4],
          ["Volume dan penyebaran akun adalah pembedanya.", "Stuffing, brute force, dan ekspor berlebihan adalah serangan."],
          "Batas per IP saja tidak cukup; per akun dan per token juga perlu.",
          "Pola serangan ditandai untuk aturan limit."
        ),
        pilih(
          "Tantangan: kunci akun permanen",
          "Kenapa mengunci akun permanen setelah 5 gagal itu berbahaya?",
          [
            ["Penyerang bisa mengunci akun siapa pun dengan sengaja gagal login", true, "Benar. Lockout permanen adalah alat denial of service terhadap korban."],
            ["Pengguna tidak suka", false, "Bukan sekadar kenyamanan; ini celah ketersediaan."],
            ["Database jadi penuh", false, "Bukan itu risikonya."],
          ],
          ["Siapa yang bisa memicu kunci itu?", "Penyerang memicu kunci untuk mengunci korban."],
          "Jeda bertahap dan tantangan tambahan lebih aman daripada kunci permanen.",
          "Kebijakan lockout diganti jeda bertahap."
        ),
      ],
      "Rate limit per akun, IP, dan token dengan 429 dan jeda bertahap.",
      ["Batas berlapis", "429 + Retry-After", "Hindari kunci permanen"]
    ),
    // API key
    sesi(
      "Kunci API di aplikasi mobile",
      "Aplikasi mobile marketplace UMKM menanam API key admin di dalam APK. Key itu diekstrak dan dipakai mengakses endpoint internal. Kamu merancang ulang pemakaian key-nya.",
      "Kamu bisa menempatkan API key pada peran yang tepat dan membatasi dampak bocornya.",
      [
        pilih(
          "Peran API key yang benar",
          "API key paling tepat dipakai untuk apa?",
          [
            ["Mengidentifikasi aplikasi pemanggil server-ke-server berisiko rendah dan kuota", true, "Benar. Key mengidentifikasi aplikasi, bukan membuktikan pengguna."],
            ["Menggantikan login pengguna", false, "Key tidak membuktikan identitas pengguna mana pun."],
            ["Ditanam di aplikasi mobile sebagai rahasia", false, "Apa pun di perangkat pengguna bisa diekstrak."],
          ],
          ["Key = identitas aplikasi, bukan orang.", "Server-ke-server dan kuota adalah peran tepatnya."],
          "API key yang bocor bisa dipakai siapa pun sampai dicabut; batasi haknya.",
          "Peran API key diluruskan di desain."
        ),
        urut(
          "Tangani key yang sudah bocor",
          "Susun penanganan API key admin yang sudah tersebar di APK.",
          [
            "Cabut key bocor dan terbitkan key baru hanya untuk server",
            "Pindahkan panggilan admin ke backend, aplikasi mobile memakai token pengguna",
            "Batasi key baru per endpoint, IP, dan kuota",
            "Periksa log pemakaian key lama untuk penyalahgunaan",
            "Pasang secret scanning agar key tidak masuk repo dan artefak lagi",
          ],
          ["Cabut dulu, pindahkan ke server, batasi, lalu audit.", "Cabut key, backend memanggil, batasi hak, cek log, secret scanning."],
          "Key di klien publik bukan rahasia; arsitekturnya yang harus berubah.",
          "Key bocor mati, panggilan admin pindah ke backend."
        ),
        isi(
          "Tantangan: kebijakan key mitra",
          "Isi kebijakan API key untuk mitra integrasi perusahaan.",
          [
            { label: "Key mitra dibatasi haknya dengan prinsip", terima: ["least privilege", "hak minimal"], opsi: ["Least privilege per endpoint", "Akses admin penuh", "Semua endpoint"] },
            { label: "Key disimpan mitra di", terima: ["secret manager", "vault", "environment server"], opsi: ["Secret manager server", "Kode sumber", "Aplikasi mobile"] },
          ],
          "Key mitra memakai {0} dan disimpan di {1}, dirotasi berkala.",
          ["Hak sekecil mungkin, simpan di tempat rahasia server.", "Least privilege dan secret manager."],
          "Pembatasan hak dan rotasi membatasi dampak key yang bocor.",
          "Kebijakan key mitra diterbitkan."
        ),
      ],
      "API key untuk aplikasi server-ke-server, hak minimal, bisa dicabut dan dirotasi.",
      ["Key bukan identitas pengguna", "Jangan tanam di klien", "Batasi endpoint dan kuota"]
    ),
    // Mass assignment
    sesi(
      "Profil yang naik jadi admin sendiri",
      "API aplikasi kursus online menerima body JSON langsung ke model pengguna. Di lab, menambahkan isAdmin:true saat update profil membuat akun jadi admin. Kamu menutup mass assignment-nya.",
      "Kamu bisa mengikat hanya field yang diizinkan dari body request.",
      [
        kode(
          "Allow-list field profil",
          "Perbaiki update profil lab: ambil hanya nama dan telepon dari body, abaikan field lain.",
          "JavaScript (Node)",
          "app.put('/profil', async (req, res) => {\n  const user = await db.users.update(req.user.id, req.body);\n  res.json(user);\n});",
          [
            ["Mengambil field yang diizinkan saja", "nama[\\s\\S]*telepon|pick|allow"],
            ["Tidak meneruskan req.body utuh", "^(?![\\s\\S]*update\\(req\\.user\\.id, req\\.body\\))"],
          ],
          "app.put('/profil', async (req, res) => {\n  const { nama, telepon } = req.body;\n  const user = await db.users.update(req.user.id, { nama, telepon });\n  res.json(user);\n});",
          ["Sebut field yang boleh diubah satu per satu.", "Destructure nama dan telepon, update hanya keduanya."],
          "Mass assignment adalah otorisasi tingkat properti yang lupa dilakukan.",
          "isAdmin di body kini diabaikan server."
        ),
        tandai(
          "Tandai field yang tidak boleh dari klien",
          "Tandai field yang tidak boleh pernah diisi klien pada model pesanan dan pengguna.",
          ["Field", "Model"],
          [
            ["nama penerima", "pesanan"],
            ["isAdmin", "pengguna"],
            ["saldo dompet", "pengguna"],
            ["alamat kirim", "pesanan"],
            ["status verifikasi KTP", "pengguna"],
            ["total bayar hasil hitung server", "pesanan"],
          ],
          [1, 2, 4, 5],
          ["Field hak, uang, dan status resmi ditentukan server.", "isAdmin, saldo, status verifikasi, dan total bayar bukan dari klien."],
          "Klien mengusulkan, server menentukan field sensitif.",
          "Field terlarang dari klien didaftarkan."
        ),
        pilih(
          "Tantangan: DTO vs model langsung",
          "Kenapa DTO allow-list lebih aman daripada mengikat body ke model database?",
          [
            ["Field baru di model tidak otomatis bisa diisi klien; yang boleh harus dinyatakan eksplisit", true, "Benar. Allow-list membuat penambahan field aman secara bawaan."],
            ["DTO membuat JSON lebih kecil", false, "Ukuran bukan alasan keamanannya."],
            ["Model database tidak bisa menerima JSON", false, "Justru bisa, dan di situlah bahayanya."],
          ],
          ["Secure by default saat model bertambah field.", "Allow-list eksplisit menutup field baru secara bawaan."],
          "Otorisasi properti adalah bagian dari Broken Object Property Level Authorization.",
          "Pola DTO allow-list jadi standar API."
        ),
      ],
      "Allow-list field di setiap endpoint tulis menutup mass assignment.",
      ["Jangan ikat body utuh", "Field sensitif dari server", "DTO eksplisit"]
    ),
    // Schema validation
    sesi(
      "Body request yang liar",
      "API pendaftaran pelatihan di Depok menerima body apa saja: umur berupa string raksasa, array bersarang dalam, dan field asing. Server beberapa kali kehabisan memori. Kamu memasang validasi skema.",
      "Kamu bisa memvalidasi bentuk, tipe, dan batas data sebelum diproses.",
      [
        kode(
          "Skema pendaftaran yang ketat",
          "Tulis validasi lab memakai zod: nama string 3-60, umur bilangan 15-70, email format benar, field asing ditolak dengan strict.",
          "JavaScript (Node)",
          "app.post('/daftar', (req, res) => {\n  simpan(req.body); // apa pun diterima\n  res.json({ ok: true });\n});",
          [
            ["Skema zod dengan batas nama dan umur", "z\\.object[\\s\\S]*min\\(3\\)[\\s\\S]*max\\(60\\)"],
            ["Email divalidasi format", "email\\(\\)"],
            ["Field asing ditolak strict", "strict\\(\\)"],
          ],
          "const skema = z.object({\n  nama: z.string().min(3).max(60),\n  umur: z.number().int().min(15).max(70),\n  email: z.string().email(),\n}).strict();\napp.post('/daftar', (req, res) => {\n  const data = skema.parse(req.body);\n  simpan(data);\n  res.json({ ok: true });\n});",
          ["Tipe, rentang, format, dan strict untuk field asing.", "z.object nama min-max, umur int rentang, email, .strict()."],
          "Validasi skema adalah garis pertama melawan injection, mass assignment, dan konsumsi berlebihan.",
          "Body liar ditolak 400 sebelum menyentuh logika bisnis."
        ),
        tandai(
          "Tandai payload yang harus ditolak",
          "Skema: nama 3-60, umur 15-70, tanpa field asing. Tandai payload yang wajib ditolak.",
          ["Payload", "Isi"],
          [
            ["A", "nama Sari, umur 24, email sah"],
            ["B", "nama x, umur 24"],
            ["C", "nama Budi, umur 9999"],
            ["D", "nama Ani, umur 30, isAdmin true"],
            ["E", "nama Rina, umur 'tiga puluh'"],
          ],
          [1, 2, 3, 4],
          ["Periksa panjang, rentang, tipe, dan field asing.", "B terlalu pendek, C di luar rentang, D field asing, E tipe salah."],
          "Validasi yang baik menolak di pintu, bukan membersihkan di dalam.",
          "Empat payload liar ditolak skema."
        ),
        isi(
          "Tantangan: batas ukuran payload",
          "Isi batas payload API agar tidak kehabisan sumber daya.",
          [
            { label: "Ukuran body JSON maksimum untuk endpoint biasa", terima: ["100kb", "100 kb", "1mb"], opsi: ["100 KB", "Tanpa batas", "1 GB"] },
            { label: "Jumlah item array maksimum per request", terima: ["100", "1000"], opsi: ["100 item", "Tanpa batas", "Sejuta item"] },
          ],
          "Body dibatasi {0} dan array {1}; pelampau ditolak sebelum diproses.",
          ["Batas wajar di atas kebutuhan sah terbesar.", "100 KB dan 100 item untuk endpoint biasa."],
          "Batas ukuran adalah bagian dari melawan Unrestricted Resource Consumption.",
          "Batas payload diterapkan di gateway dan aplikasi."
        ),
      ],
      "Validasi skema ketat di pintu masuk API.",
      ["Tipe dan rentang diperiksa", "Field asing ditolak", "Batas ukuran payload"]
    ),
    // API gateway
    sesi(
      "Lima layanan, lima aturan berbeda",
      "Perusahaan logistik punya lima microservice API dengan autentikasi dan rate limit yang berbeda-beda; satu layanan lupa memeriksa token. Kamu memusatkan kebijakan di API gateway.",
      "Kamu bisa menegakkan kebijakan lintas layanan secara konsisten di gateway, tanpa mengandalkannya sendirian.",
      [
        tandai(
          "Tandai kebijakan milik gateway",
          "Tandai kontrol lintas layanan yang tepat ditegakkan di API gateway.",
          ["Kontrol", "Keterangan"],
          [
            ["Verifikasi token dan kedaluwarsa", "semua layanan sama"],
            ["Otorisasi kepemilikan invoice per pengguna", "logika bisnis layanan"],
            ["Rate limit dan kuota per klien", "lintas layanan"],
            ["Routing dan penolakan request cacat", "pintu masuk"],
            ["Perhitungan ongkir per rute", "logika bisnis layanan"],
          ],
          [0, 2, 3],
          ["Yang seragam lintas layanan masuk gateway; logika bisnis tetap di layanan.", "Token, rate limit, dan routing di gateway; kepemilikan dan ongkir di layanan."],
          "Gateway menegakkan kebijakan umum; otorisasi objek tetap tanggung jawab layanan.",
          "Pembagian kontrol gateway dan layanan jelas."
        ),
        pilih(
          "Gateway saja cukup?",
          "Setelah gateway memeriksa token, bolehkah layanan berhenti memeriksa otorisasi?",
          [
            ["Tidak; layanan tetap memeriksa otorisasi objek dan tidak percaya header dari luar", true, "Benar. Gateway bisa dilewati atau salah konfigurasi; pertahanan berlapis."],
            ["Boleh, gateway sudah memeriksa semuanya", false, "Gateway tidak tahu kepemilikan objek di tiap layanan."],
            ["Boleh asal jaringan internal", false, "Jaringan internal bukan batas kepercayaan yang cukup."],
          ],
          ["Ingat BOLA: gateway tidak tahu pemilik invoice.", "Layanan tetap otorisasi objek; jangan percaya header mentah."],
          "Gateway adalah lapisan, bukan pengganti keamanan layanan.",
          "Prinsip pertahanan berlapis disepakati."
        ),
        urut(
          "Tantangan: migrasi ke gateway",
          "Susun migrasi lima layanan ke belakang gateway tanpa downtime besar.",
          [
            "Inventaris endpoint, autentikasi, dan batas tiap layanan",
            "Pasang gateway di depan satu layanan berisiko rendah",
            "Samakan verifikasi token dan rate limit di gateway",
            "Pindahkan layanan lain bertahap sambil memantau error",
            "Tutup akses langsung ke layanan, hanya gateway yang boleh masuk",
          ],
          ["Mulai kecil, samakan kebijakan, tutup jalur langsung terakhir.", "Inventaris, satu layanan dulu, samakan kebijakan, migrasi bertahap, tutup akses langsung."],
          "Gateway hanya efektif bila jalur melewatinya ditutup.",
          "Lima layanan konsisten di belakang gateway."
        ),
      ],
      "Gateway memusatkan kebijakan umum; layanan tetap menjaga otorisasi bisnisnya.",
      ["Token dan kuota di gateway", "Otorisasi objek di layanan", "Tutup akses langsung"]
    ),
    // Excessive data
    sesi(
      "Respons API yang terlalu jujur",
      "API aplikasi klinik mengembalikan seluruh record pasien ke frontend, termasuk NIK, catatan internal dokter, dan hash password akun. Frontend hanya menampilkan nama dan jadwal. Kamu memangkas responsnya.",
      "Kamu bisa mengembalikan hanya field yang dibutuhkan klien.",
      [
        kode(
          "Pilih field respons secara eksplisit",
          "Perbaiki endpoint pasien lab: kembalikan hanya id, nama, dan jadwal berikutnya.",
          "JavaScript (Node)",
          "app.get('/pasien/saya', async (req, res) => {\n  const p = await db.pasien.findById(req.user.id);\n  res.json(p); // seluruh record terkirim\n});",
          [
            ["Memilih field id nama jadwal", "id:[\\s\\S]*nama:[\\s\\S]*jadwal"],
            ["Tidak mengembalikan record utuh", "^(?![\\s\\S]*res\\.json\\(p\\))"],
          ],
          "app.get('/pasien/saya', async (req, res) => {\n  const p = await db.pasien.findById(req.user.id);\n  res.json({ id: p.id, nama: p.nama, jadwalBerikutnya: p.jadwalBerikutnya });\n});",
          ["Sebut field yang dikirim satu per satu.", "res.json hanya id, nama, jadwalBerikutnya."],
          "Frontend menyaring tampilan bukan keamanan; data yang terkirim sudah bocor.",
          "NIK dan catatan internal tidak lagi meninggalkan server."
        ),
        tandai(
          "Tandai field yang bocor berlebihan",
          "Respons daftar karyawan untuk aplikasi absensi. Tandai field yang tidak boleh ikut terkirim.",
          ["Field", "Keterangan"],
          [
            ["nama", "ditampilkan"],
            ["nik", "identitas sensitif"],
            ["foto profil", "ditampilkan"],
            ["gaji pokok", "rahasia HR"],
            ["catatan penilaian atasan", "internal"],
            ["hash password", "kredensial"],
          ],
          [1, 3, 4, 5],
          ["Yang tidak ditampilkan dan sensitif harus keluar dari respons.", "NIK, gaji, catatan atasan, dan hash password berlebihan."],
          "Excessive data exposure adalah kebocoran yang dirancang sendiri.",
          "Respons absensi dipangkas ke kebutuhan tampilan."
        ),
        pilih(
          "Tantangan: daftar vs detail",
          "Endpoint daftar produk mengembalikan margin harga dan harga modal ke aplikasi pelanggan. Perbaikan yang benar?",
          [
            ["Buat DTO publik tanpa margin dan harga modal; data internal hanya di endpoint admin terotorisasi", true, "Benar. Bentuk respons mengikuti siapa pemanggilnya."],
            ["Sembunyikan di frontend dengan CSS", false, "Data tetap terkirim dan terbaca di network tab."],
            ["Encode margin dengan base64", false, "Base64 bukan penyembunyian."],
          ],
          ["Pisahkan bentuk data publik dan internal.", "DTO publik tanpa field internal, endpoint admin terpisah."],
          "Setiap audiens API mendapat bentuk data sesuai haknya.",
          "DTO publik dan admin dipisahkan."
        ),
      ],
      "Kembalikan hanya field yang dibutuhkan pemanggil yang berhak.",
      ["DTO respons eksplisit", "Frontend bukan penyaring keamanan", "Bentuk data per audiens"]
    ),
  ],
}
