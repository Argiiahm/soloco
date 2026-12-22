import type { PracticeSession } from "./practice"
import { isi, kode, pilih, sesi, tandai, term, urut } from "./practice-build"

/* Praktik Keamanan Siber course 11-12 (16 lesson).
   Semua contoh serangan hanya di aplikasi lab milik sendiri
   untuk diperbaiki, bukan panduan menyerang pihak lain. */

export const PRACTICE_CYBER_F: Record<number, PracticeSession[]> = {
  11: [
    // AES-GCM
    sesi(
      "Enkripsi nomor rekening yang menolak diubah",
      "Aplikasi koperasi simpan pinjam di Solo menyimpan nomor rekening anggota terenkripsi AES-CBC. Audit menemukan ciphertext di database bisa ditukar antaranggota dan aplikasi tetap mendekripsinya diam-diam.",
      "Kamu bisa memasang AES-GCM dengan AAD sehingga data yang ditukar atau diubah ditolak.",
      [
        tandai(
          "Temukan kelemahan skema lama",
          "Tandai baris bukti yang menunjukkan skema enkripsi lama tidak punya integritas.",
          ["Bukti audit", "Keterangan"],
          [
            ["Ciphertext anggota A dipindah ke baris anggota B", "dekripsi berhasil, rekening B berubah"],
            ["Kunci AES-256 disimpan di KMS", "akses tercatat"],
            ["Satu byte ciphertext diubah di database", "aplikasi tidak error, hasil dekripsi berubah"],
            ["Nonce acak 12 byte per record", "unik tiap enkripsi"],
            ["Mode CBC tanpa MAC", "tidak ada tag autentikasi"],
          ],
          [0, 2, 4],
          [
            "Cari bukti manipulasi yang tidak terdeteksi.",
            "Tukar ciphertext lolos, ubah byte lolos, dan CBC tanpa MAC adalah akar masalahnya.",
          ],
          "CBC hanya menyembunyikan isi. Tanpa tag, perubahan tidak ketahuan.",
          "3 bukti kelemahan integritas ditandai untuk audit."
        ),
        kode(
          "Perbaiki enkripsi jadi AES-GCM + AAD",
          "Ubah fungsi enkripsi lab ini: pakai aes-256-gcm, nonce acak 12 byte, dan AAD berisi ID anggota agar ciphertext tidak bisa ditukar antarbaris.",
          "JavaScript (Node.js)",
          "const crypto = require('crypto');\nfunction enkripsi(plain, key, memberId) {\n  const cipher = crypto.createCipheriv('aes-256-cbc', key, Buffer.alloc(16));\n  const ct = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);\n  return ct.toString('base64');\n}",
          [
            ["Mode AEAD aes-256-gcm", "aes-256-gcm"],
            ["Nonce acak dari CSPRNG", "randomBytes\\(12\\)"],
            ["AAD mengikat ID anggota", "setAAD"],
            ["Tag autentikasi disimpan", "getAuthTag"],
          ],
          "const crypto = require('crypto');\nfunction enkripsi(plain, key, memberId) {\n  const nonce = crypto.randomBytes(12);\n  const cipher = crypto.createCipheriv('aes-256-gcm', key, nonce);\n  cipher.setAAD(Buffer.from('member:' + memberId));\n  const ct = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);\n  const tag = cipher.getAuthTag();\n  return [nonce, tag, ct].map(b => b.toString('base64')).join('.');\n}",
          [
            "GCM butuh nonce unik dan menghasilkan tag; AAD mengikat konteks record.",
            "createCipheriv('aes-256-gcm', key, crypto.randomBytes(12)), lalu setAAD dan getAuthTag.",
          ],
          "Tag GCM gagal diverifikasi bila ciphertext diubah atau AAD tidak cocok, jadi tukar data terdeteksi.",
          "Fungsi enkripsi kini AEAD: nonce acak, AAD ID anggota, tag tersimpan."
        ),
        pilih(
          "Tantangan: dekripsi gagal verifikasi tag",
          "Setelah migrasi, satu record lama gagal dekripsi karena tag tidak cocok. Tindakan yang benar?",
          [
            ["Tolak record itu, catat alert, investigasi apakah ada manipulasi", true, "Benar. Tag gagal berarti data berubah atau konteks salah; jangan pernah keluarkan plaintext-nya."],
            ["Tetap tampilkan hasil dekripsi sebisanya agar anggota tidak terganggu", false, "Plaintext dari tag yang gagal tidak boleh dipakai sama sekali. Itu justru serangan yang ingin ditangkap GCM."],
            ["Matikan verifikasi tag untuk record lama", false, "Mematikan verifikasi membuang seluruh perlindungan integritas."],
          ],
          [
            "Tag adalah bukti integritas; gagal berarti data tidak dipercaya.",
            "Tolak, alert, investigasi. Jangan tampilkan plaintext.",
          ],
          "AEAD hanya bekerja bila kegagalan verifikasi diperlakukan sebagai penolakan keras.",
          "Record ditolak dan alert investigasi dibuat."
        ),
      ],
      "AES-GCM memberi kerahasiaan dan integritas sekaligus; AAD mengikat ciphertext ke konteksnya.",
      ["AEAD menolak data yang diubah atau ditukar", "Nonce acak unik per enkripsi", "Tag gagal = tolak dan investigasi"]
    ),
    // Nonce
    sesi(
      "Nonce nol yang meruntuhkan enkripsi",
      "Audit aplikasi pembayaran di Surabaya menemukan semua enkripsi AES-GCM memakai nonce 12 byte nol. Kuncinya 256-bit, tetapi nonce-nya sama untuk jutaan pesan.",
      "Kamu bisa menilai dampak nonce berulang dan memilih strategi nonce yang aman.",
      [
        pilih(
          "Dampak nonce tetap",
          "Semua pesan dienkripsi kunci sama dengan nonce nol yang sama. Dampaknya?",
          [
            ["Kritis: keystream sama untuk semua pesan, plaintext dan tag bisa dipulihkan penyerang", true, "Benar. XOR dua ciphertext membocorkan XOR dua plaintext, dan kunci autentikasi GCM ikut bocor."],
            ["Aman karena kunci 256-bit cukup panjang", false, "Panjang kunci tidak menolong. Kegagalannya di keunikan nonce, bukan kekuatan kunci."],
            ["Sedikit lebih lambat saja", false, "Ini kegagalan total keamanan, bukan soal performa."],
          ],
          [
            "Nonce berulang berarti keystream yang sama dipakai berulang.",
            "Keystream sama = plaintext bocor dan tag bisa dipalsukan.",
          ],
          "Pasangan kunci dan nonce tidak boleh pernah berulang di GCM.",
          "Temuan nonce nol dinaikkan jadi kritis."
        ),
        tandai(
          "Pilah strategi nonce",
          "Tandai strategi nonce yang aman untuk layanan enkripsi file perusahaan.",
          ["Strategi", "Keterangan"],
          [
            ["Nonce acak 96-bit dari CSPRNG, pesan per kunci dibatasi", "rotasi kunci sebelum batas"],
            ["Counter di memori, mulai lagi dari 0 tiap restart", "kunci tetap sama"],
            ["Counter persisten di database, naik atomik", "selamat dari restart dan restore teruji"],
            ["Timestamp milidetik sebagai nonce", "banyak pesan per milidetik"],
            ["Nonce tetap nol agar mudah", "sama untuk semua pesan"],
          ],
          [0, 2],
          [
            "Yang aman menjamin keunikan per kunci dalam segala kondisi, termasuk restart.",
            "Acak 96-bit terbatas dan counter persisten atomik. Counter memori, timestamp, dan nonce tetap berbahaya.",
          ],
          "Keunikan nonce harus bertahan dari restart, restore, dan beban puncak.",
          "2 strategi nonce aman dipilih untuk standar tim."
        ),
        isi(
          "Tantangan: rencana perbaikan nonce",
          "Isi dua keputusan perbaikan untuk layanan yang nonce-nya pernah berulang.",
          [
            { label: "Semua data lama harus dienkripsi ulang dengan", terima: ["kunci baru", "kunci yang baru"], opsi: ["Kunci baru dan nonce unik", "Kunci sama, nonce nol", "Tanpa enkripsi"] },
            { label: "Kunci lama yang nonce-nya bocor harus", terima: ["dicabut", "dirotasi", "dipensiunkan"], opsi: ["Dicabut dan tidak dipakai lagi", "Dipakai terus", "Dibagikan ke tim"] },
          ],
          "Data dienkripsi ulang dengan {0}; kunci lama {1} agar keystream bocor tidak berguna lagi.",
          [
            "Nonce berulang membocorkan keystream dan kunci autentikasi lama.",
            "Enkripsi ulang kunci baru, kunci lama dicabut.",
          ],
          "Memperbaiki nonce saja tidak cukup; data dan kunci yang sudah bocor harus diganti.",
          "Rencana re-encrypt dan pencabutan kunci lama disetujui."
        ),
      ],
      "Nonce wajib unik per kunci, tidak wajib rahasia. Pengulangannya meruntuhkan GCM.",
      ["Nonce berulang = keystream bocor", "Acak 96-bit atau counter persisten", "Data bocor dienkripsi ulang dengan kunci baru"]
    ),
    // CSPRNG
    sesi(
      "Token reset yang bisa ditebak",
      "Aplikasi bimbingan belajar di Yogyakarta membuat token reset password dari Math.random dan timestamp. Peneliti internal membuktikan token berikutnya bisa ditebak dari beberapa token contoh di lab.",
      "Kamu bisa mengganti sumber acak lemah dengan CSPRNG dan entropi yang cukup.",
      [
        tandai(
          "Temukan nilai keamanan dari sumber lemah",
          "Tandai baris yang menghasilkan nilai keamanan dari sumber acak yang tidak aman.",
          ["Kode lab", "Keterangan"],
          [
            ["token = Math.random().toString(36)", "token reset password"],
            ["salt = crypto.randomBytes(16)", "salt password"],
            ["otp = Date.now() % 1000000", "kode OTP dari waktu"],
            ["sessionId = crypto.randomUUID()", "ID sesi dari CSPRNG"],
            ["apiKey = 'key-' + Math.floor(Math.random()*1e9)", "API key pelanggan"],
          ],
          [0, 2, 4],
          [
            "Nilai yang bisa dipakai masuk harus tidak bisa ditebak.",
            "Math.random dan timestamp bisa diprediksi; randomBytes dan randomUUID dari CSPRNG.",
          ],
          "Math.random untuk simulasi, bukan keamanan. Timestamp bukan keacakan.",
          "3 sumber acak lemah ditandai untuk diganti."
        ),
        kode(
          "Perbaiki pembuatan token reset",
          "Ubah pembuatan token reset lab ini memakai crypto.randomBytes minimal 32 byte dan simpan hash-nya, bukan token mentah.",
          "JavaScript (Node.js)",
          "function buatTokenReset() {\n  const token = Math.random().toString(36).slice(2);\n  db.simpan(token);\n  return token;\n}",
          [
            ["Token dari CSPRNG randomBytes", "randomBytes\\((3[2-9]|[4-9][0-9])\\)"],
            ["Tidak lagi Math.random", "^(?![\\s\\S]*Math\\.random)"],
            ["Yang disimpan hash token", "createHash|hash"],
          ],
          "const crypto = require('crypto');\nfunction buatTokenReset() {\n  const token = crypto.randomBytes(32).toString('base64url');\n  const hash = crypto.createHash('sha256').update(token).digest('hex');\n  db.simpan(hash);\n  return token;\n}",
          [
            "Token reset setara password sementara: entropi besar dari CSPRNG.",
            "crypto.randomBytes(32), simpan SHA-256-nya saja di database.",
          ],
          "Token 256-bit dari CSPRNG tidak bisa ditebak, dan kebocoran database tidak membocorkan token aktif.",
          "Token reset kini acak kriptografis dan tersimpan sebagai hash."
        ),
        isi(
          "Tantangan: entropi minimum",
          "Isi standar entropi tim untuk nilai keamanan.",
          [
            { label: "Token sesi minimal berapa bit entropi", terima: ["128", "128-bit", "128 bit"], opsi: ["128-bit", "32-bit", "16-bit"] },
            { label: "Sumber acak yang wajib dipakai", terima: ["csprng", "crypto.randombytes", "secrets"], opsi: ["CSPRNG sistem operasi", "Math.random", "Timestamp"] },
          ],
          "Token sesi minimal {0} dari {1}; tidak ada nilai keamanan dari sumber yang bisa ditebak.",
          [
            "Standar umum token sesi 128-bit.",
            "128-bit dan CSPRNG.",
          ],
          "Entropi cukup dari CSPRNG membuat tebakan token tidak masuk akal.",
          "Standar entropi token ditetapkan di panduan tim."
        ),
      ],
      "Semua nilai keamanan lahir dari CSPRNG dengan entropi cukup.",
      ["Math.random dan timestamp bisa ditebak", "Token minimal 128-bit dari CSPRNG", "Simpan hash token, bukan mentahnya"]
    ),
    // Key Management
    sesi(
      "Kunci enkripsi di repo Git",
      "Startup logistik di Bekasi menemukan file .env berisi kunci enkripsi produksi ter-commit ke repo sejak 8 bulan lalu. Repo itu pernah di-clone banyak laptop mantan karyawan.",
      "Kamu bisa menjalankan respons kebocoran kunci: rotasi, re-encrypt, dan pindah ke KMS.",
      [
        urut(
          "Urutan respons kebocoran kunci",
          "Susun langkah respons yang benar untuk kunci produksi yang bocor ke repo.",
          [
            "Anggap kunci sudah dikompromikan, buat kunci baru di KMS",
            "Enkripsi ulang data dengan kunci baru",
            "Cabut kunci lama dan periksa log pemakaian kunci",
            "Bersihkan riwayat repo dan pasang secret scanning",
            "Tulis laporan insiden dan pelajaran untuk tim",
          ],
          [
            "Kunci yang bocor tidak bisa dirahasiakan lagi; ganti dulu, bersihkan kemudian.",
            "Kunci baru, re-encrypt, cabut lama, bersihkan repo, laporan.",
          ],
          "Menghapus commit tidak menarik kembali salinan yang sudah di-clone.",
          "Urutan respons disepakati dan dijalankan tim."
        ),
        pilih(
          "Tempat menyimpan kunci produksi",
          "Setelah insiden, kunci enkripsi produksi sebaiknya disimpan di mana?",
          [
            ["KMS/HSM dengan akses terbatas, audit, dan rotasi terjadwal", true, "Benar. Kunci tidak pernah keluar sebagai file; aplikasi meminta operasi enkripsi ke KMS."],
            ["File .env di server dengan izin 600 saja", false, "Lebih baik dari repo, tetapi kunci tetap file yang bisa tersalin dan tidak teraudit pemakaiannya."],
            ["Di kode sebagai konstanta agar tidak hilang", false, "Kunci di kode ikut ke mana pun kode pergi, termasuk repo dan backup."],
          ],
          [
            "Kunci butuh kendali akses, audit, dan rotasi.",
            "KMS/HSM adalah rumah kunci produksi.",
          ],
          "Manajemen kunci adalah separuh keamanan enkripsi.",
          "Kunci produksi pindah ke KMS dengan audit aktif."
        ),
        tandai(
          "Tantangan: pisahkan tugas kunci",
          "Tandai praktik manajemen kunci yang benar untuk perusahaan.",
          ["Praktik", "Keterangan"],
          [
            ["Kunci berbeda untuk dev, staging, produksi", "lingkungan terpisah"],
            ["Satu kunci untuk semua layanan dan lingkungan", "sekali bocor semua kena"],
            ["Rotasi kunci terjadwal dan saat personel kunci keluar", "siklus hidup kunci"],
            ["Backup kunci dienkripsi dan aksesnya butuh dua orang", "dual control"],
            ["Kunci produksi dibagikan lewat chat tim", "tanpa audit"],
          ],
          [0, 2, 3],
          [
            "Pisahkan lingkungan, rotasi, dan kendali ganda adalah pola sehat.",
            "Kunci per lingkungan, rotasi, backup dual control. Kunci bersama dan chat berbahaya.",
          ],
          "Satu kunci untuk semua berarti satu kebocoran untuk semua.",
          "Kebijakan kunci diperbarui: terpisah, rotasi, dual control."
        ),
      ],
      "Kunci bocor harus dirotasi dan datanya dienkripsi ulang; KMS menjaga kunci produksi.",
      ["Kunci bocor = anggap kompromi", "Rotasi dan re-encrypt sebelum bersih-bersih", "KMS/HSM dengan audit dan rotasi"]
    ),
    // HMAC
    sesi(
      "Webhook pembayaran yang bisa dipalsukan",
      "Toko online di Semarang menerima webhook pembayaran tanpa verifikasi tanda tangan. Siapa pun yang tahu URL-nya bisa mengirim status lunas palsu ke aplikasi lab mereka.",
      "Kamu bisa memasang verifikasi HMAC dengan perbandingan constant-time.",
      [
        kode(
          "Pasang verifikasi HMAC webhook",
          "Perbaiki handler webhook lab: hitung HMAC-SHA256 dari body mentah dengan secret, bandingkan memakai timingSafeEqual, tolak bila tidak cocok.",
          "JavaScript (Node.js)",
          "app.post('/webhook', (req, res) => {\n  const { orderId, status } = req.body;\n  if (status === 'lunas') tandaiLunas(orderId);\n  res.sendStatus(200);\n});",
          [
            ["HMAC SHA-256 dari body mentah", "createHmac\\('sha256'"],
            ["Perbandingan constant-time", "timingSafeEqual"],
            ["Tolak dengan 401 bila tidak cocok", "401"],
          ],
          "const crypto = require('crypto');\napp.post('/webhook', express.raw({ type: 'application/json' }), (req, res) => {\n  const tanda = req.headers['x-signature'];\n  const hitung = crypto.createHmac('sha256', WEBHOOK_SECRET).update(req.body).digest('hex');\n  const cocok = tanda && tanda.length === hitung.length &&\n    crypto.timingSafeEqual(Buffer.from(tanda), Buffer.from(hitung));\n  if (!cocok) return res.sendStatus(401);\n  const { orderId, status } = JSON.parse(req.body);\n  if (status === 'lunas') tandaiLunas(orderId);\n  res.sendStatus(200);\n});",
          [
            "HMAC dihitung dari body mentah persis seperti dikirim, bukan JSON yang di-parse ulang.",
            "createHmac('sha256', secret).update(rawBody), lalu timingSafeEqual, tolak 401.",
          ],
          "Tanpa secret, pemalsu tidak bisa membuat tanda tangan yang cocok.",
          "Webhook palsu kini ditolak 401; yang asli tetap lolos."
        ),
        pilih(
          "Kenapa bukan hash biasa",
          "Kenapa tanda tangan webhook memakai HMAC, bukan SHA-256(body) saja?",
          [
            ["Hash biasa bisa dihitung siapa pun; HMAC butuh secret yang hanya diketahui pengirim dan penerima", true, "Benar. HMAC membuktikan pengirim memegang secret dan body tidak diubah."],
            ["HMAC lebih cepat dari SHA-256", false, "Kecepatan bukan alasannya. HMAC memberi autentikasi, hash polos tidak."],
            ["SHA-256 sudah tidak aman", false, "SHA-256 masih aman sebagai hash; ia hanya tidak membuktikan siapa pengirimnya."],
          ],
          [
            "Autentikasi butuh rahasia bersama.",
            "HMAC = hash berkunci; hash polos bisa dibuat siapa saja.",
          ],
          "Integritas tanpa kunci tidak membuktikan asal pesan.",
          "Tim paham beda hash dan HMAC."
        ),
        isi(
          "Tantangan: cegah replay webhook",
          "Webhook asli yang tertangkap bisa dikirim ulang. Isi dua pertahanan replay.",
          [
            { label: "Tolak webhook yang timestamp-nya lebih tua dari", terima: ["5 menit", "lima menit", "300 detik"], opsi: ["5 menit", "1 tahun", "Tidak dibatasi"] },
            { label: "Simpan ID event yang sudah diproses agar pemrosesan bersifat", terima: ["idempoten", "idempotent"], opsi: ["Idempoten", "Berulang", "Acak"] },
          ],
          "Webhook ditolak bila lebih tua dari {0} dan event yang sama diproses secara {1}.",
          [
            "Jendela waktu sempit plus ID event unik.",
            "5 menit dan idempoten.",
          ],
          "HMAC membuktikan asal; timestamp dan idempotensi mencegah pengiriman ulang.",
          "Perlindungan replay webhook aktif."
        ),
      ],
      "HMAC membuktikan asal dan integritas pesan; replay dicegah timestamp dan idempotensi.",
      ["Verifikasi HMAC dari body mentah", "Bandingkan constant-time", "Timestamp + idempoten anti-replay"]
    ),
    // Forward Secrecy
    sesi(
      "Rekaman TLS yang dibuka bertahun kemudian",
      "Perusahaan asuransi di Jakarta khawatir lalu lintas TLS yang direkam hari ini bisa dibuka nanti bila kunci privat server bocor. Mereka menilai konfigurasi TLS lama yang masih mengizinkan RSA key exchange.",
      "Kamu bisa memastikan forward secrecy lewat ECDHE dan TLS 1.3.",
      [
        tandai(
          "Pilah cipher suite",
          "Tandai cipher suite yang memberi forward secrecy.",
          ["Cipher suite", "Keterangan"],
          [
            ["TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256", "pertukaran kunci ephemeral"],
            ["TLS_RSA_WITH_AES_128_CBC_SHA", "kunci sesi dienkripsi kunci publik server"],
            ["TLS_AES_256_GCM_SHA384 (TLS 1.3)", "selalu ephemeral"],
            ["TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305", "ephemeral + AEAD"],
            ["TLS_RSA_WITH_3DES_EDE_CBC_SHA", "RSA statis, 3DES usang"],
          ],
          [0, 2, 3],
          [
            "Cari kata ECDHE atau TLS 1.3; RSA statis tidak ephemeral.",
            "ECDHE dan TLS 1.3 memberi forward secrecy. RSA key exchange tidak.",
          ],
          "Kunci sesi ephemeral dibuang setelah sesi selesai, rekaman lama tetap terkunci.",
          "Cipher suite non-forward-secret ditandai untuk dimatikan."
        ),
        term(
          "Periksa konfigurasi TLS server lab",
          "Di terminal lab, periksa protokol dan cipher yang ditawarkan server uji perusahaan. Ketik perintah openssl s_client untuk menyambung ke lab.internal port 443 dengan TLS 1.3.",
          "Server lab: lab.internal:443\nTujuan: buktikan TLS 1.3 dan cipher ephemeral aktif.",
          ["openssl\\s+s_client.*-connect\\s+lab\\.internal:443.*-tls1_3", "openssl\\s+s_client.*-tls1_3.*-connect\\s+lab\\.internal:443"],
          [
            "openssl s_client punya opsi -connect dan -tls1_3.",
            "openssl s_client -connect lab.internal:443 -tls1_3",
          ],
          "TLS 1.3 selalu memakai pertukaran kunci ephemeral, jadi forward secrecy bawaan.",
          "Keluaran menunjukkan TLSv1.3, TLS_AES_256_GCM_SHA384, kunci ephemeral X25519."
        ),
        pilih(
          "Tantangan: kunci privat bocor tahun depan",
          "Kunci privat server bocor tahun depan. Rekaman sesi TLS 1.3 tahun ini bagaimana?",
          [
            ["Tetap tidak bisa dibuka karena kunci sesi ephemeral sudah dibuang", true, "Benar. Itulah forward secrecy: kompromi kunci jangka panjang tidak membuka sesi lama."],
            ["Semua rekaman bisa didekripsi dengan kunci privat itu", false, "Itu berlaku untuk RSA key exchange lama, bukan TLS 1.3 ephemeral."],
            ["Hanya sesi dari IP yang sama yang terbuka", false, "IP tidak relevan; kunci sesinya yang sudah tidak ada."],
          ],
          [
            "Kunci sesi ephemeral tidak disimpan.",
            "Rekaman lama tetap terkunci meski kunci privat bocor.",
          ],
          "Forward secrecy melindungi masa lalu dari kebocoran masa depan.",
          "Manajemen tenang: rekaman TLS lama tetap aman."
        ),
      ],
      "Forward secrecy dari kunci ephemeral membuat rekaman lama kebal kebocoran kunci privat.",
      ["ECDHE dan TLS 1.3 = forward secrecy", "Matikan RSA key exchange statis", "Kunci sesi dibuang setelah dipakai"]
    ),
    // Envelope Encryption
    sesi(
      "Enkripsi sejuta file tanpa sejuta kunci di KMS",
      "Platform arsip dokumen di Bandung mengenkripsi tiap file dengan kunci data sendiri, lalu kunci data itu dibungkus kunci utama di KMS. Tim baru bertanya kenapa tidak langsung saja semua ke KMS.",
      "Kamu bisa menjelaskan dan menerapkan envelope encryption dengan benar.",
      [
        urut(
          "Alur envelope encryption",
          "Susun alur mengenkripsi file baru dengan envelope encryption.",
          [
            "Buat kunci data (DEK) acak untuk file ini",
            "Enkripsi isi file dengan DEK (AES-GCM)",
            "Bungkus DEK dengan kunci utama (KEK) di KMS",
            "Simpan ciphertext file bersama DEK terbungkus",
            "Buang DEK plaintext dari memori",
          ],
          [
            "Kunci data mengenkripsi file; kunci utama membungkus kunci data.",
            "DEK dibuat, file dienkripsi, DEK dibungkus KEK, disimpan, DEK plaintext dibuang.",
          ],
          "KMS hanya menangani kunci kecil, bukan sejuta file besar.",
          "Alur envelope encryption terdokumentasi untuk tim."
        ),
        pilih(
          "Rotasi kunci utama",
          "Kunci utama di KMS dirotasi. Apa yang perlu dilakukan ke sejuta file lama?",
          [
            ["Bungkus ulang DEK-nya saja dengan KEK baru; isi file tidak perlu dienkripsi ulang", true, "Benar. Itulah keuntungan envelope: rotasi KEK murah karena hanya membungkus ulang DEK kecil."],
            ["Enkripsi ulang semua file dari nol", false, "Tidak perlu. Isi file dienkripsi DEK yang tidak berubah; cukup bungkus ulang DEK."],
            ["Tidak bisa dirotasi sama sekali", false, "Justru envelope dirancang agar rotasi KEK mudah."],
          ],
          [
            "Yang berubah hanya pembungkus DEK.",
            "Bungkus ulang DEK, file utuh tidak disentuh.",
          ],
          "Envelope memisahkan rotasi kunci utama dari data besar.",
          "Rotasi KEK selesai tanpa menyentuh isi arsip."
        ),
        tandai(
          "Tantangan: kesalahan envelope",
          "Tandai praktik envelope encryption yang berbahaya.",
          ["Praktik", "Keterangan"],
          [
            ["DEK plaintext disimpan di database bersama file", "pembungkus tidak berguna"],
            ["DEK unik per file dari CSPRNG", "satu file bocor tidak membuka lain"],
            ["KEK diekspor dari KMS ke file .env", "kunci utama keluar dari brankas"],
            ["DEK terbungkus disimpan bersama ciphertext", "pola standar envelope"],
            ["Satu DEK dipakai semua file selamanya", "satu bocor semua terbuka"],
          ],
          [0, 2, 4],
          [
            "Bahaya bila DEK plaintext tersimpan, KEK keluar, atau DEK dipakai bersama.",
            "DEK plaintext di database, KEK di .env, dan DEK bersama adalah kesalahan.",
          ],
          "Envelope hanya seaman pengelolaan DEK dan KEK-nya.",
          "3 kesalahan envelope ditandai untuk diperbaiki."
        ),
      ],
      "Envelope encryption: DEK per data, KEK di KMS membungkus DEK.",
      ["DEK unik per file", "KEK tidak pernah keluar KMS", "Rotasi KEK cukup bungkus ulang DEK"]
    ),
    // Password Hashing
    sesi(
      "Password disimpan SHA-256 tanpa salt",
      "Aplikasi absensi UMKM di Bogor menyimpan password sebagai SHA-256 polos. Database bocor di lab uji, dan password umum langsung ketahuan dari tabel hash yang sudah dikenal.",
      "Kamu bisa memigrasi penyimpanan password ke Argon2id dengan parameter yang benar.",
      [
        tandai(
          "Temukan masalah penyimpanan password",
          "Tandai baris yang menunjukkan penyimpanan password tidak aman.",
          ["Temuan", "Keterangan"],
          [
            ["Password disimpan SHA-256 tanpa salt", "hash cepat, tanpa garam"],
            ["Password sama menghasilkan hash sama di semua akun", "pola terlihat, rainbow table bekerja"],
            ["Argon2id dengan salt unik per pengguna", "lambat dan bergaram"],
            ["Hash bisa dihitung miliaran per detik di GPU", "brute force murah"],
            ["Parameter Argon2 ditinjau tiap tahun", "mengikuti kemampuan perangkat keras"],
          ],
          [0, 1, 3],
          [
            "Hash password harus lambat dan bergaram unik.",
            "SHA-256 tanpa salt, hash sama, dan kecepatan GPU adalah masalahnya.",
          ],
          "Hash cepat adalah musuh password; yang dibutuhkan fungsi lambat khusus password.",
          "3 masalah penyimpanan password ditandai."
        ),
        kode(
          "Migrasi ke Argon2id",
          "Perbaiki fungsi simpan password lab: hash dengan argon2id dan parameter memori yang layak, verifikasi dengan fungsi verify bawaan library.",
          "JavaScript (Node.js)",
          "const crypto = require('crypto');\nfunction simpanPassword(pw) {\n  return crypto.createHash('sha256').update(pw).digest('hex');\n}",
          [
            ["Memakai argon2id", "argon2id"],
            ["Parameter memori eksplisit", "memoryCost"],
            ["Verifikasi lewat library", "argon2\\.verify"],
          ],
          "const argon2 = require('argon2');\nasync function simpanPassword(pw) {\n  return argon2.hash(pw, { type: argon2.argon2id, memoryCost: 19456, timeCost: 2, parallelism: 1 });\n}\nasync function cekPassword(hash, pw) {\n  return argon2.verify(hash, pw);\n}",
          [
            "Library argon2 menangani salt unik dan encoding parameter otomatis.",
            "argon2.hash dengan type argon2id dan memoryCost, verifikasi argon2.verify.",
          ],
          "Argon2id lambat dan rakus memori, membuat brute force massal mahal.",
          "Password kini tersimpan Argon2id bergaram unik."
        ),
        isi(
          "Tantangan: migrasi pengguna lama",
          "Pengguna lama hash-nya masih SHA-256. Isi strategi migrasinya.",
          [
            { label: "Saat login berhasil, hash lama langsung diganti dengan", terima: ["argon2id", "argon2"], opsi: ["Argon2id", "SHA-256 lagi", "Plaintext"] },
            { label: "Akun yang tidak pernah login lagi akhirnya harus", terima: ["reset password", "dipaksa reset", "reset"], opsi: ["Dipaksa reset password", "Dibiarkan selamanya", "Dihapus diam-diam"] },
          ],
          "Login berhasil memicu rehash ke {0}; akun pasif lama {1}.",
          [
            "Rehash oportunistik saat login, sisanya reset paksa.",
            "Argon2id dan reset password.",
          ],
          "Migrasi hash tidak butuh password plaintext massal; cukup saat login.",
          "Rencana migrasi hash disetujui."
        ),
      ],
      "Password disimpan dengan fungsi lambat bergaram seperti Argon2id, bukan hash cepat.",
      ["SHA-256 polos untuk password itu berbahaya", "Argon2id + salt unik + parameter layak", "Rehash saat login untuk migrasi"]
    ),
  ],
  12: [
    // Authentication
    sesi(
      "Siapa kamu, buktikan dulu",
      "Kamu melatih staf IT rumah sakit di Palembang membedakan autentikasi dan otorisasi setelah insiden: perawat bisa login sah, tetapi membuka rekam medis pasien di luar unitnya.",
      "Kamu bisa memisahkan bukti identitas dari hak akses dalam desain dan investigasi.",
      [
        pilih(
          "Autentikasi atau otorisasi",
          "Perawat login dengan password dan MFA yang benar, lalu membuka data unit lain. Kegagalan ini di sisi apa?",
          [
            ["Otorisasi: identitas terbukti, tetapi hak aksesnya tidak dibatasi per unit", true, "Benar. Autentikasi berhasil; yang gagal adalah pembatasan hak setelah login."],
            ["Autentikasi: passwordnya pasti bocor", false, "Tidak ada bukti itu. Login sah dengan MFA; masalahnya hak akses terlalu luas."],
            ["Keduanya pasti gagal", false, "Bukti menunjukkan autentikasi bekerja. Jangan menyalahkan yang tidak terbukti."],
          ],
          [
            "Autentikasi = siapa kamu. Otorisasi = boleh apa.",
            "Identitas sah, hak berlebih: itu otorisasi.",
          ],
          "Memisahkan dua konsep ini menentukan perbaikan yang tepat.",
          "Insiden diklasifikasikan sebagai kegagalan otorisasi."
        ),
        tandai(
          "Tandai bukti autentikasi",
          "Tandai baris yang merupakan mekanisme autentikasi (membuktikan identitas).",
          ["Mekanisme", "Keterangan"],
          [
            ["Password + kode OTP", "bukti kepemilikan dan pengetahuan"],
            ["Peran admin boleh menghapus pengguna", "hak akses"],
            ["Sidik jari untuk membuka aplikasi", "biometrik perangkat"],
            ["Daftar izin per folder", "hak akses"],
            ["Passkey menandatangani tantangan server", "kunci privat perangkat"],
          ],
          [0, 2, 4],
          [
            "Yang membuktikan siapa: password, biometrik, passkey.",
            "OTP, sidik jari, passkey adalah autentikasi. Peran dan izin adalah otorisasi.",
          ],
          "Autentikasi membuktikan identitas; otorisasi mengatur haknya.",
          "Mekanisme autentikasi terpetakan untuk pelatihan."
        ),
        isi(
          "Tantangan: pesan error login",
          "Form login lab membedakan email tidak terdaftar dan password salah. Isi perbaikannya.",
          [
            { label: "Pesan error untuk kedua kasus harus", terima: ["sama", "seragam", "identik"], opsi: ["Sama persis", "Berbeda jelas", "Menyebut emailnya"] },
            { label: "Perbedaan pesan membocorkan akun mana yang", terima: ["terdaftar", "ada", "valid"], opsi: ["Terdaftar", "Paling kaya", "Paling aktif"] },
          ],
          "Pesan error dibuat {0} agar tidak membocorkan akun yang {1}.",
          [
            "Enumerasi akun lahir dari pesan yang berbeda.",
            "Sama persis, tidak membocorkan yang terdaftar.",
          ],
          "Error login yang seragam menutup enumerasi akun.",
          "Pesan error login diseragamkan."
        ),
      ],
      "Autentikasi membuktikan identitas, otorisasi membatasi hak. Keduanya jangan dicampur.",
      ["Siapa kamu vs boleh apa", "Login sah bisa tetap melanggar hak", "Error login seragam anti-enumerasi"]
    ),
    // Factor
    sesi(
      "Dua faktor yang sebenarnya satu",
      "Perusahaan ekspedisi di Makassar merasa sudah MFA karena login meminta password lalu kode yang dikirim ke email yang sama dengan password emailnya. Kamu menilai faktor-faktornya.",
      "Kamu bisa menilai kemandirian faktor autentikasi dengan benar.",
      [
        tandai(
          "Pilah jenis faktor",
          "Tandai baris yang merupakan faktor kepemilikan (sesuatu yang dimiliki).",
          ["Bukti login", "Keterangan"],
          [
            ["Kunci keamanan FIDO2 di USB", "perangkat fisik"],
            ["Password yang dihafal", "pengetahuan"],
            ["Aplikasi authenticator di HP", "rahasia di perangkat"],
            ["Nama ibu kandung", "pengetahuan yang mudah dicari"],
            ["Kartu pintar karyawan", "perangkat fisik"],
          ],
          [0, 2, 4],
          [
            "Kepemilikan = benda atau rahasia di perangkat yang dipegang.",
            "Kunci FIDO2, authenticator, kartu pintar adalah kepemilikan.",
          ],
          "Faktor kuat berasal dari kategori berbeda dan mandiri.",
          "Faktor kepemilikan terpetakan."
        ),
        pilih(
          "Password + kode ke email yang sama",
          "Login meminta password, lalu kode ke email yang password-nya sama dan sering dipakai ulang. Penilaianmu?",
          [
            ["Lemah: satu kebocoran password membuka kedua langkah, faktornya tidak mandiri", true, "Benar. MFA sejati butuh faktor yang jatuhnya tidak bersamaan."],
            ["Kuat karena ada dua langkah", false, "Dua langkah dari rahasia yang sama bukan dua faktor."],
            ["Kuat karena email selalu aman", false, "Email adalah target utama pengambilalihan akun."],
          ],
          [
            "Tanya: kalau satu bocor, apakah yang lain ikut jatuh?",
            "Faktor tidak mandiri berarti MFA semu.",
          ],
          "Kemandirian faktor lebih penting daripada jumlah langkah.",
          "Skema login dinilai MFA semu dan dijadwalkan diganti."
        ),
        isi(
          "Tantangan: rancang MFA yang mandiri",
          "Isi rancangan MFA untuk admin sistem perusahaan.",
          [
            { label: "Faktor pengetahuan: passphrase unik dari", terima: ["password manager", "pengelola password"], opsi: ["Password manager", "Catatan tempel", "Tanggal lahir"] },
            { label: "Faktor kepemilikan: kunci keamanan atau", terima: ["passkey", "authenticator", "aplikasi authenticator"], opsi: ["Passkey", "Kode ke email sama", "Pertanyaan rahasia"] },
          ],
          "Admin login dengan passphrase dari {0} plus {1} yang mandiri.",
          [
            "Pengetahuan unik plus perangkat yang dipegang.",
            "Password manager dan passkey.",
          ],
          "Dua kategori faktor yang mandiri menaikkan biaya serangan jauh.",
          "Standar MFA admin ditetapkan."
        ),
      ],
      "Faktor autentikasi harus beda kategori dan mandiri jatuhnya.",
      ["Pengetahuan, kepemilikan, biometrik", "Dua langkah satu rahasia bukan MFA", "Kemandirian faktor adalah kuncinya"]
    ),
    // MFA
    sesi(
      "MFA fatigue di akun direktur",
      "Log perusahaan manufaktur di Karawang menunjukkan 38 prompt MFA ke HP direktur dalam 10 menit jam 02.14, lalu satu disetujui dan login dari negara asing berhasil.",
      "Kamu bisa mengenali MFA fatigue dan memasang pertahanan number matching serta pembatasan prompt.",
      [
        tandai(
          "Baca log serangan",
          "Tandai baris log yang merupakan tanda serangan MFA fatigue.",
          ["Log", "Keterangan"],
          [
            ["02.14-02.24: 38 prompt MFA ke satu akun, semua ditolak kecuali terakhir", "banjir prompt malam hari"],
            ["09.00: login direktur dari kantor, MFA disetujui sekali", "pola normal"],
            ["02.25: login berhasil dari IP negara asing", "setelah prompt disetujui"],
            ["02.26: email pemulihan diganti", "pengambilalihan akun"],
            ["10.00: direktur mengganti password dari kantor", "tindakan pemilik sah"],
          ],
          [0, 2, 3],
          [
            "Banjir prompt lalu persetujuan dan login asing adalah rangkaiannya.",
            "38 prompt, login asing, ganti email pemulihan adalah tanda serangan.",
          ],
          "MFA fatigue memanfaatkan lelah dan refleks menekan setuju.",
          "Rangkaian serangan MFA fatigue terpetakan."
        ),
        pilih(
          "Pertahanan prompt MFA",
          "Perubahan MFA apa yang paling langsung memutus serangan ini?",
          [
            ["Number matching: pengguna mengetik angka yang tampil di layar login, plus batasi jumlah prompt", true, "Benar. Penyerang tidak tahu angka di layar korban, dan banjir prompt dibatasi."],
            ["Prompt dibuat lebih besar tombol setujunya", false, "Itu mempermudah persetujuan refleks, kebalikan dari yang dibutuhkan."],
            ["MFA dimatikan malam hari", false, "Mematikan MFA membuka pintu lebar-lebar."],
          ],
          [
            "Pengguna harus membuktikan ia yang memulai login.",
            "Number matching dan batas prompt memutus fatigue.",
          ],
          "Persetujuan tanpa konteks mudah dipancing; number matching memberi konteks.",
          "Number matching dan batas prompt diaktifkan."
        ),
        urut(
          "Tantangan: respons akun direktur",
          "Susun respons insiden untuk akun direktur yang sudah diambil alih.",
          [
            "Cabut semua sesi dan token akun direktur",
            "Reset password dan daftarkan ulang MFA dari perangkat terverifikasi",
            "Kembalikan email pemulihan dan periksa aturan forwarding",
            "Periksa log akses data selama akun dikuasai",
            "Laporkan ke manajemen dan catat pelajaran",
          ],
          [
            "Putus akses penyerang dulu, baru pulihkan dan periksa dampak.",
            "Cabut sesi, reset kredensial, pulihkan pemulihan, periksa log, laporan.",
          ],
          "Mengganti password saja tidak mencabut sesi yang sudah hidup.",
          "Akun direktur dipulihkan dan dampak diperiksa."
        ),
      ],
      "MFA fatigue dilawan number matching, batas prompt, dan respons cabut sesi.",
      ["Banjir prompt adalah serangan", "Number matching memberi konteks", "Cabut sesi, bukan hanya ganti password"]
    ),
    // Phishing-Resistant MFA
    sesi(
      "Kode OTP yang diteruskan ke situs palsu",
      "Karyawan bank perkreditan rakyat di Kediri memasukkan password dan OTP ke situs mirip aslinya. Penyerang meneruskan keduanya secara real-time dan masuk. MFA-nya aktif, tetapi tetap jebol.",
      "Kamu bisa membedakan MFA yang tahan phishing dari yang bisa diteruskan.",
      [
        pilih(
          "Kenapa OTP tetap jebol",
          "Kenapa OTP dan prompt persetujuan bisa diteruskan penyerang real-time?",
          [
            ["Kode dan persetujuan tidak terikat pada situs asli, jadi berlaku juga saat dimasukkan ke situs palsu", true, "Benar. Rahasia yang bisa diketik bisa diteruskan; tidak ada ikatan asal (origin)."],
            ["OTP-nya kurang panjang", false, "Panjang tidak menolong bila korban menyerahkan kode yang sah."],
            ["Karyawannya tidak memakai MFA", false, "MFA aktif dan dipakai; jenisnya yang tidak tahan phishing."],
          ],
          [
            "Apa yang mengikat kode itu ke domain asli? Tidak ada.",
            "Tanpa ikatan origin, kode bisa diteruskan.",
          ],
          "MFA tahan phishing terikat kriptografis pada origin situs.",
          "Akar masalah dipahami manajemen: jenis MFA, bukan ketiadaan MFA."
        ),
        tandai(
          "Pilah MFA tahan phishing",
          "Tandai metode MFA yang tahan phishing (terikat origin).",
          ["Metode", "Keterangan"],
          [
            ["Passkey / WebAuthn", "tanda tangan terikat domain"],
            ["Kode OTP SMS", "bisa diketik di situs mana pun"],
            ["Kunci keamanan FIDO2", "memeriksa origin sebelum menandatangani"],
            ["Prompt setuju/tolak di aplikasi", "bisa dipancing dan diteruskan"],
            ["Kode TOTP authenticator", "bisa diketik di situs palsu"],
          ],
          [0, 2],
          [
            "Yang tahan phishing memeriksa domain secara kriptografis.",
            "Passkey dan FIDO2 terikat origin. OTP, SMS, prompt tidak.",
          ],
          "Hanya autentikasi terikat origin yang memutus phishing real-time.",
          "Metode tahan phishing dipilih untuk akun sensitif."
        ),
        isi(
          "Tantangan: prioritas migrasi",
          "Isi rencana migrasi ke MFA tahan phishing.",
          [
            { label: "Akun yang dimigrasi paling dulu: admin dan", terima: ["keuangan", "eksekutif", "direktur", "pengelola dana"], opsi: ["Keuangan dan eksekutif", "Akun tamu", "Akun uji coba"] },
            { label: "Metode pengganti OTP untuk mereka", terima: ["passkey", "fido2", "kunci keamanan"], opsi: ["Passkey / FIDO2", "OTP SMS", "Pertanyaan rahasia"] },
          ],
          "Migrasi dimulai dari admin dan {0} ke {1}.",
          [
            "Akun berdampak terbesar lebih dulu.",
            "Keuangan/eksekutif ke passkey.",
          ],
          "Prioritas migrasi mengikuti dampak kompromi akun.",
          "Rencana migrasi passkey disetujui."
        ),
      ],
      "OTP bisa diteruskan; passkey/FIDO2 terikat origin dan tahan phishing.",
      ["Kode ketik tidak terikat situs", "Passkey memeriksa domain", "Migrasi akun sensitif lebih dulu"]
    ),
    // Passkey
    sesi(
      "Login tanpa password di koperasi",
      "Koperasi di Malang mengganti login anggota ke passkey. Anggota bertanya: kalau tidak ada password, apa yang membuktikan saya, dan apa yang disimpan server?",
      "Kamu bisa menjelaskan alur passkey dan apa yang disimpan di tiap sisi.",
      [
        urut(
          "Alur login passkey",
          "Susun alur login passkey yang benar.",
          [
            "Server mengirim tantangan acak (challenge)",
            "Perangkat meminta sidik jari atau PIN lokal",
            "Kunci privat di perangkat menandatangani tantangan",
            "Server memverifikasi tanda tangan dengan kunci publik tersimpan",
            "Sesi dibuat bila tanda tangan dan origin cocok",
          ],
          [
            "Tantangan, buka kunci lokal, tanda tangan, verifikasi, sesi.",
            "Challenge, biometrik lokal, sign, verify, sesi.",
          ],
          "Kunci privat tidak pernah meninggalkan perangkat.",
          "Alur passkey dijelaskan ke anggota."
        ),
        tandai(
          "Apa yang disimpan server",
          "Tandai yang benar tentang penyimpanan passkey.",
          ["Pernyataan", "Keterangan"],
          [
            ["Server menyimpan kunci publik anggota", "untuk verifikasi tanda tangan"],
            ["Server menyimpan kunci privat anggota", "bisa dipakai login sebagai anggota"],
            ["Sidik jari dikirim ke server", "biometrik meninggalkan perangkat"],
            ["Kebocoran database server tidak memberi alat login", "kunci publik tidak rahasia"],
            ["Passkey terikat domain koperasi", "tidak bekerja di situs palsu"],
          ],
          [0, 3, 4],
          [
            "Server hanya pegang kunci publik; biometrik lokal saja.",
            "Kunci publik di server, database bocor tidak berbahaya, terikat domain.",
          ],
          "Tidak ada rahasia bersama yang bisa bocor dari server.",
          "Model penyimpanan passkey dipahami tim."
        ),
        pilih(
          "Tantangan: HP anggota hilang",
          "HP anggota berisi passkey hilang. Pemulihan yang aman?",
          [
            ["Verifikasi identitas lewat jalur resmi, cabut passkey lama, daftarkan perangkat baru", true, "Benar. Pemulihan adalah pintu belakang; harus sekuat login itu sendiri."],
            ["Kirim tautan login ke email tanpa verifikasi tambahan", false, "Tautan email saja menurunkan keamanan passkey ke keamanan email."],
            ["Berikan password sementara lewat telepon tanpa cek identitas", false, "Tanpa verifikasi, siapa pun bisa mengaku kehilangan HP."],
          ],
          [
            "Pemulihan akun menentukan keamanan keseluruhan.",
            "Verifikasi resmi, cabut lama, daftarkan baru.",
          ],
          "Passkey kuat butuh pemulihan yang sama kuatnya.",
          "Prosedur pemulihan passkey ditetapkan."
        ),
      ],
      "Passkey: kunci privat di perangkat, kunci publik di server, terikat domain.",
      ["Biometrik hanya membuka kunci lokal", "Server tidak menyimpan rahasia login", "Pemulihan harus sekuat login"]
    ),
    // SSO
    sesi(
      "Satu login untuk semua aplikasi kantor",
      "Perusahaan distribusi di Tangerang memakai SSO: satu login membuka email, HRIS, dan aplikasi gudang. Saat satu akun karyawan bocor, semua aplikasi ikut terbuka.",
      "Kamu bisa menilai risiko SSO dan memasang kendali per aplikasi sensitif.",
      [
        pilih(
          "Risiko utama SSO",
          "Apa risiko utama SSO yang terlihat dari insiden ini?",
          [
            ["Satu kredensial yang kompromi membuka semua aplikasi yang terhubung", true, "Benar. SSO memusatkan kenyamanan sekaligus memusatkan risiko."],
            ["SSO selalu lebih lemah dari password terpisah", false, "SSO yang baik dengan MFA kuat justru lebih aman daripada banyak password lemah."],
            ["SSO membuat aplikasi lebih lambat", false, "Bukan isu keamanan utamanya."],
          ],
          [
            "Satu pintu untuk semua ruangan.",
            "Kompromi satu akun = semua aplikasi terbuka.",
          ],
          "SSO menuntut perlindungan akun pusat yang sangat kuat.",
          "Risiko pemusatan SSO dicatat manajemen."
        ),
        tandai(
          "Kendali SSO yang benar",
          "Tandai kendali yang memperkuat SSO perusahaan.",
          ["Kendali", "Keterangan"],
          [
            ["MFA tahan phishing untuk akun SSO", "pintu utama dijaga ketat"],
            ["Step-up authentication untuk aplikasi keuangan", "verifikasi ulang saat masuk aplikasi sensitif"],
            ["Sesi SSO berlaku 30 hari tanpa cek ulang", "jendela kompromi panjang"],
            ["Akses aplikasi dicabut otomatis saat karyawan keluar", "deprovisioning terpusat"],
            ["Semua aplikasi menerima akun SSO yang sama tanpa batas peran", "hak berlebih"],
          ],
          [0, 1, 3],
          [
            "Jaga pintu utama, verifikasi ulang untuk yang sensitif, cabut terpusat.",
            "MFA kuat, step-up, deprovisioning otomatis. Sesi 30 hari dan tanpa peran berbahaya.",
          ],
          "SSO aman bila akun pusat kuat dan aplikasi sensitif minta bukti ekstra.",
          "Kendali SSO diperkuat."
        ),
        isi(
          "Tantangan: karyawan keluar",
          "Isi keuntungan dan syarat deprovisioning SSO.",
          [
            { label: "Menonaktifkan akun SSO karyawan keluar akan memutus akses ke", terima: ["semua aplikasi", "seluruh aplikasi", "semua aplikasi terhubung"], opsi: ["Semua aplikasi terhubung", "Satu aplikasi saja", "Tidak ada"] },
            { label: "Selain menonaktifkan, sesi aktif yang sudah hidup harus", terima: ["dicabut", "diakhiri", "direvoke"], opsi: ["Dicabut", "Dibiarkan", "Diperpanjang"] },
          ],
          "Akun SSO nonaktif memutus {0}, dan sesi hidup {1}.",
          [
            "Pemusatan memudahkan pencabutan total.",
            "Semua aplikasi, sesi dicabut.",
          ],
          "Deprovisioning terpusat adalah keuntungan keamanan besar SSO.",
          "Prosedur keluar karyawan diperbarui."
        ),
      ],
      "SSO memusatkan risiko dan kendali; akun pusat harus paling kuat.",
      ["Satu kompromi membuka semua", "Step-up untuk aplikasi sensitif", "Cabut terpusat saat keluar"]
    ),
    // Impossible Travel
    sesi(
      "Login Jakarta lalu Amsterdam 20 menit kemudian",
      "Sistem peringatan perusahaan travel di Denpasar menandai login akun staf keuangan dari Jakarta pukul 09.00 dan Amsterdam pukul 09.20. Stafnya mengaku tidak bepergian.",
      "Kamu bisa menilai sinyal impossible travel dan respons yang proporsional.",
      [
        pilih(
          "Makna sinyal ini",
          "Dua login berhasil berjarak benua dalam 20 menit paling mungkin berarti?",
          [
            ["Salah satu login bukan pemilik sah, atau ada VPN/proxy yang perlu diverifikasi", true, "Benar. Manusia tidak berpindah benua 20 menit; sinyal ini wajib ditindaklanjuti, bukan langsung vonis."],
            ["Pasti pemilik sah memakai dua HP", false, "Dua HP tidak menjelaskan jarak benua dalam 20 menit."],
            ["Sinyal ini tidak berguna, abaikan", false, "Impossible travel adalah sinyal kompromi yang kuat."],
          ],
          [
            "Kecepatan perpindahan tidak masuk akal untuk manusia.",
            "Kemungkinan kompromi atau VPN; verifikasi, jangan abaikan.",
          ],
          "Sinyal risiko memicu verifikasi, bukan vonis otomatis.",
          "Alert impossible travel dieskalasi untuk verifikasi."
        ),
        tandai(
          "Pilah penjelasan yang masuk akal",
          "Tandai penjelasan yang bisa membuat sinyal ini sah (false positive).",
          ["Penjelasan", "Keterangan"],
          [
            ["Staf memakai VPN perusahaan dengan egress Amsterdam", "IP terlihat asing, orangnya di Jakarta"],
            ["Login Amsterdam memakai password benar tanpa MFA", "kredensial bocor mungkin"],
            ["Perjalanan dinas terjadwal dan login kedua setelah penerbangan", "jarak waktu masuk akal"],
            ["Email pemulihan diganti setelah login Amsterdam", "tanda pengambilalihan"],
            ["IP seluler berpindah kota tetangga", "perpindahan wajar"],
          ],
          [0, 2, 4],
          [
            "VPN, perjalanan terjadwal, dan IP seluler bisa sah.",
            "VPN egress, dinas terjadwal, IP seluler adalah false positive wajar.",
          ],
          "Konteks membedakan serangan dari perjalanan sah.",
          "Penjelasan sah dipisahkan dari tanda kompromi."
        ),
        urut(
          "Tantangan: respons alert",
          "Susun respons untuk alert impossible travel akun keuangan ini.",
          [
            "Hubungi pemilik akun lewat kanal terpisah untuk verifikasi",
            "Bekukan sesi mencurigakan sambil menunggu jawaban",
            "Bila tidak diakui, cabut semua sesi dan reset kredensial + MFA",
            "Periksa aktivitas akun sejak login asing",
            "Catat hasil dan sesuaikan aturan deteksi bila false positive",
          ],
          [
            "Verifikasi dulu, bekukan yang mencurigakan, pulihkan bila kompromi.",
            "Verifikasi kanal terpisah, bekukan sesi, reset bila perlu, periksa aktivitas, catat.",
          ],
          "Respons proporsional: cepat membekukan, hati-hati memvonis.",
          "Alert ditangani tanpa mengunci staf sah seharian."
        ),
      ],
      "Impossible travel adalah sinyal kuat yang butuh verifikasi konteks.",
      ["Perpindahan tak masuk akal = sinyal kompromi", "VPN dan dinas bisa false positive", "Verifikasi kanal terpisah, bekukan sesi"]
    ),
    // Account Lockout
    sesi(
      "Penguncian akun yang dipakai menyerang",
      "Portal pelanggan perusahaan air minum di Cirebon mengunci akun 24 jam setelah 5 password salah. Penyerang lab membuktikan bisa mengunci akun siapa pun hanya dengan tahu emailnya, dan pelanggan sah tidak bisa masuk seharian.",
      "Kamu bisa merancang throttling yang menghentikan tebakan tanpa memberi senjata DoS akun.",
      [
        pilih(
          "Masalah penguncian keras",
          "Apa masalah utama kunci 24 jam setelah 5 gagal ini?",
          [
            ["Penyerang bisa mengunci akun korban kapan pun (DoS), sementara tebakan terdistribusi tetap jalan", true, "Benar. Penguncian keras per akun mudah disalahgunakan dan tidak menghentikan spraying."],
            ["Penguncian membuat password lebih lemah", false, "Password tidak berubah; yang bermasalah ketersediaan akun sah."],
            ["5 kali terlalu banyak untuk menebak", false, "Masalahnya bukan angkanya, melainkan kunci keras yang bisa dipicu orang lain."],
          ],
          [
            "Siapa yang bisa memicu kunci ini? Siapa pun yang tahu email korban.",
            "Kunci keras = senjata mengunci akun orang.",
          ],
          "Pertahanan login tidak boleh memberi penyerang tombol matikan akun korban.",
          "Kebijakan kunci keras ditinjau ulang."
        ),
        tandai(
          "Pilah pertahanan tebakan password",
          "Tandai pertahanan yang menghentikan tebakan tanpa DoS akun.",
          ["Pertahanan", "Keterangan"],
          [
            ["Jeda progresif: gagal beruntun membuat tunggu makin lama", "tebakan melambat, pemilik sah tetap bisa masuk"],
            ["Kunci permanen setelah 3 gagal", "korban terkunci selamanya"],
            ["Rate limit per IP dan per akun digabung", "serangan terdistribusi ikut tertahan"],
            ["CAPTCHA setelah beberapa kegagalan", "memisahkan bot dari manusia"],
            ["MFA untuk akun yang diserang", "password benar saja tidak cukup"],
          ],
          [0, 2, 3, 4],
          [
            "Perlambat dan tantang penyerang, jangan kunci korban.",
            "Jeda progresif, rate limit gabungan, CAPTCHA, MFA. Kunci permanen berbahaya.",
          ],
          "Throttling cerdas menghentikan tebakan sambil menjaga akses sah.",
          "Pertahanan login diganti throttling berlapis."
        ),
        isi(
          "Tantangan: bedakan serangan",
          "Isi pembacaan pola serangan dari log login.",
          [
            { label: "Satu akun dicoba ribuan password disebut", terima: ["brute force", "bruteforce"], opsi: ["Brute force", "Spraying", "Stuffing"] },
            { label: "Banyak akun dicoba satu password umum disebut password", terima: ["spraying"], opsi: ["Spraying", "Brute force", "Phishing"] },
          ],
          "Satu akun ribuan tebakan adalah {0}; banyak akun satu password adalah {1}.",
          [
            "Arah serangannya berlawanan.",
            "Brute force dan spraying.",
          ],
          "Pola serangan menentukan pertahanan: per akun saja tidak cukup untuk spraying.",
          "Aturan deteksi login diperbarui per pola."
        ),
      ],
      "Throttling progresif dan rate limit gabungan mengalahkan kunci keras.",
      ["Kunci keras bisa jadi DoS akun", "Jeda progresif + CAPTCHA + MFA", "Spraying butuh pertahanan lintas akun"]
    ),
  ],
}
