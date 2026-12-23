import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai, term } from "./practice-build"

/* Praktik Keamanan Siber course 61-62 (16 lesson): PKI dan Certificate Management dan Post-Quantum Cryptography. Defensif lab legal. */

export const PRACTICE_CYBER_AE: Record<number, PracticeSession[]> = {
  61: [
    sesi(
      "Hierarki CA bank Jakarta",
      "Bank di Jakarta menjalankan satu CA online untuk semua sertifikat internal. Audit menemukan kunci CA itu di server yang sama dengan layanan penerbitan harian dan bisa diakses admin aplikasi.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Hierarki CA bank Jakarta",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Root CA online 24 jam di server penerbitan", "kunci jangkar terpapar jaringan"],
            ["Satu CA menerbitkan sertifikat server dan karyawan", "tidak ada pemisahan keperluan"],
            ["Intermediate server dan karyawan terpisah", "pemisahan sesuai fungsi"],
            ["Path length intermediate dibatasi 0", "tidak bisa membuat sub-CA"],
            ["Kunci root tidak pernah offline", "upacara penandatanganan tidak ada"],
          ],
          [0, 1, 4],
          ["Jangkar kepercayaan tidak boleh terpapar jaringan setiap hari.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Hierarki membatasi ledakan: root offline menjaga jangkar kepercayaan, intermediate yang bocor dicabut tanpa mengganti trust store klien.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Hierarki CA bank Jakarta",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Pisahkan root offline di HSM, intermediate terpisah per keperluan yang bisa dicabut bila bocor", true, "Benar. Hierarki membatasi ledakan: root offline menjaga jangkar kepercayaan, intermediate yang bocor dicabut tanpa mengganti trust store klien."],
            ["Tambah password panjang pada kunci CA online", false, "Belum tepat. Password tidak mengubah paparan kunci jangkar di jaringan"],
            ["Ganti semua sertifikat jadi self-signed", false, "Belum tepat. Trust store klien tetap harus diubah dan tidak ada rantai kepercayaan"],
          ],
          ["Jangkar kepercayaan tidak boleh terpapar jaringan setiap hari.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Hierarki membatasi ledakan: root offline menjaga jangkar kepercayaan, intermediate yang bocor dicabut tanpa mengganti trust store klien.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Hierarki CA bank Jakarta",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Root CA", terima: ["Offline di HSM, hanya menandatangani intermediate"], opsi: ["Offline di HSM, hanya menandatangani intermediate", "Online di server penerbitan harian"] },
            { label: "Bila intermediate bocor", terima: ["Cabut intermediate dan terbitkan pengganti dari root yang sama"], opsi: ["Cabut intermediate dan terbitkan pengganti dari root yang sama", "Ganti root dan trust store semua perangkat"] },
          ],
          "Root CA: {0}. Bila intermediate bocor: {1}.",
          ["Jangkar kepercayaan tidak boleh terpapar jaringan setiap hari.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Hierarki membatasi ledakan: root offline menjaga jangkar kepercayaan, intermediate yang bocor dicabut tanpa mengganti trust store klien.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Hierarki membatasi ledakan: root offline menjaga jangkar kepercayaan, intermediate yang bocor dicabut tanpa mengganti trust store klien.",
      ["Root offline", "Intermediate per keperluan", "Batasi path length dan key usage"]
    ),
    sesi(
      "CSR checkout Surabaya",
      "Vendor CA meminta tim e-commerce Surabaya mengirim kunci privat checkout beserta CSR agar sertifikat cepat terbit. CSR sudah dibuat di server produksi dengan SAN checkout.contoh.id.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        term(
          "Jalankan di terminal: CSR checkout",
          "Buat kunci dan CSR di server lab tanpa mengirim kunci privat. Ketik perintah openssl req membuat kunci rsa:3072 dan CSR dengan SAN checkout.contoh.id.",
          "Server lab checkout. Tugas: openssl req -new -newkey rsa:3072 dengan -keyout dan -out CSR serta SAN checkout.contoh.id.",
          ["(?=.*openssl\\s+req)(?=.*-newkey\\s+rsa:3072)(?=.*-keyout\\s+\\S+\\.key)(?=.*-out\\s+\\S+\\.csr)(?=.*subjectAltName=DNS:checkout\\.contoh\\.id)"],
          ["Buat pasangan kunci dan CSR dalam satu perintah openssl req.", "openssl req -new -newkey rsa:3072 -nodes -keyout checkout.key -out checkout.csr -addext subjectAltName=DNS:checkout.contoh.id"],
          "CSR berisi kunci publik dan SAN, ditandatangani kunci privat yang tetap di server.",
          "Terminal menghasilkan CSR siap kirim, kunci privat tetap di server.",
          [["scp.*checkout\\.key", "Itu mengirim kunci privat keluar server, justru yang harus dihindari."]]
        ),
        pilih(
          "Keputusan: CSR checkout Surabaya",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tolak mengirim kunci privat; kirim CSR saja dan ketatkan izin kunci privat di server", true, "Benar. CSR membuktikan kepemilikan kunci lewat tanda tangan tanpa mengirim kunci privat; kunci privat yang berpindah tangan membuat sertifikat harus dianggap bocor."],
            ["Kirim kunci privat lewat email terenkripsi", false, "Belum tepat. Siapa pun yang memegangnya bisa menyamar sebagai server checkout"],
            ["Buat kunci baru di laptop vendor", false, "Belum tepat. Kunci lahir di luar kendali perusahaan dan harus dianggap bocor"],
          ],
          ["CA hanya butuh kunci publik dan bukti kepemilikan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "CSR membuktikan kepemilikan kunci lewat tanda tangan tanpa mengirim kunci privat; kunci privat yang berpindah tangan membuat sertifikat harus dianggap bocor.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan CSR checkout Surabaya",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Yang dikirim ke CA", terima: ["CSR saja, berisi kunci publik dan identitas"], opsi: ["CSR saja, berisi kunci publik dan identitas", "CSR plus kunci privat"] },
            { label: "Izin kunci privat", terima: ["Minimal, hanya akun layanan yang membaca"], opsi: ["Minimal, hanya akun layanan yang membaca", "644 agar mudah dicadangkan"] },
          ],
          "Yang dikirim ke CA: {0}. Izin kunci privat: {1}.",
          ["CA hanya butuh kunci publik dan bukti kepemilikan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "CSR membuktikan kepemilikan kunci lewat tanda tangan tanpa mengirim kunci privat; kunci privat yang berpindah tangan membuat sertifikat harus dianggap bocor.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "CSR membuktikan kepemilikan kunci lewat tanda tangan tanpa mengirim kunci privat; kunci privat yang berpindah tangan membuat sertifikat harus dianggap bocor.",
      ["Kunci dibuat di mesin pemakai", "SAN lengkap", "Kunci privat tidak dikirim"]
    ),
    sesi(
      "OCSP stapling layanan publik",
      "Situs layanan publik pemda mengaktifkan OCSP stapling, tetapi monitoring menunjukkan server gagal mengambil respons OCSP segar sejak kemarin dan menyajikan respons kedaluwarsa.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: OCSP stapling layanan publik",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Respons OCSP stapled kedaluwarsa 26 jam", "klien bisa menolak atau soft-fail"],
            ["Kegagalan ambil OCSP tidak memicu alert", "masalah tidak terlihat tim"],
            ["Sertifikat berumur 90 hari", "jendela risiko pencabutan pendek"],
            ["Tanda tangan responder valid", "respons berasal dari CA"],
            ["Browser warga menghubungi CA langsung", "stapling tidak bekerja sebagaimana mestinya"],
          ],
          [0, 1, 4],
          ["Respons basi sama saja tidak ada bukti status.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "OCSP memberi status segar per sertifikat dan stapling menjaga privasi klien, tetapi hanya bila server rajin mengambil respons dan kegagalannya terpantau.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: OCSP stapling layanan publik",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Perbaiki pengambilan OCSP server, alert kegagalannya, dan verifikasi stapling dari luar", true, "Benar. OCSP memberi status segar per sertifikat dan stapling menjaga privasi klien, tetapi hanya bila server rajin mengambil respons dan kegagalannya terpantau."],
            ["Matikan stapling agar browser bertanya sendiri", false, "Belum tepat. Privasi dan kecepatan klien hilang, soft-fail tetap ada"],
            ["Perpanjang umur sertifikat jadi 2 tahun", false, "Belum tepat. Jendela sertifikat tercabut yang tetap diterima makin panjang"],
          ],
          ["Respons basi sama saja tidak ada bukti status.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "OCSP memberi status segar per sertifikat dan stapling menjaga privasi klien, tetapi hanya bila server rajin mengambil respons dan kegagalannya terpantau.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan OCSP stapling layanan publik",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Monitoring OCSP", terima: ["Alert bila respons stapled gagal diperbarui"], opsi: ["Alert bila respons stapled gagal diperbarui", "Cukup cek manual tiap bulan"] },
            { label: "Verifikasi", terima: ["Uji handshake dari luar dan periksa kesegaran respons"], opsi: ["Uji handshake dari luar dan periksa kesegaran respons", "Percaya konfigurasi server saja"] },
          ],
          "Monitoring OCSP: {0}. Verifikasi: {1}.",
          ["Respons basi sama saja tidak ada bukti status.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "OCSP memberi status segar per sertifikat dan stapling menjaga privasi klien, tetapi hanya bila server rajin mengambil respons dan kegagalannya terpantau.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "OCSP memberi status segar per sertifikat dan stapling menjaga privasi klien, tetapi hanya bila server rajin mengambil respons dan kegagalannya terpantau.",
      ["Stapling aktif", "Alert kegagalan OCSP", "Sertifikat berumur pendek"]
    ),
    sesi(
      "CRL VPN kampus Yogyakarta",
      "Staf universitas resign pukul 09.00 dan sertifikatnya dicabut, tetapi VPN kampus masih menerimanya pukul 11.00. CRL diterbitkan tiap 24 jam dan klien VPN meng-cache-nya.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: CRL VPN kampus Yogyakarta",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["CRL terbit tiap 24 jam", "jendela penegakan pencabutan panjang"],
            ["Klien VPN memakai cache CRL lama", "belum membaca daftar terbaru"],
            ["Nomor seri staf ada di CRL berikutnya", "pencabutan tercatat di CA"],
            ["Titik distribusi CRL bisa dijangkau klien", "unduhan tidak terhalang jaringan"],
            ["nextUpdate CRL masih 20 jam lagi", "cache lama dianggap masih segar"],
          ],
          [0, 1, 4],
          ["Hitung jendela antara pencabutan dan penegakan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Pencabutan baru efektif setelah CRL terbit, terunduh, dan cache lama kedaluwarsa; jadwal rapat dan pengujian menutup jendela itu.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: CRL VPN kampus Yogyakarta",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Rapatkan jadwal terbit CRL, paksa klien memuat ulang, dan uji waktu penolakan sertifikat uji", true, "Benar. Pencabutan baru efektif setelah CRL terbit, terunduh, dan cache lama kedaluwarsa; jadwal rapat dan pengujian menutup jendela itu."],
            ["Nyatakan pencabutan tidak bekerja lalu matikan VPN", false, "Belum tepat. Masalahnya jadwal dan cache, bukan konsep pencabutan"],
            ["Tunggu saja sampai besok", false, "Belum tepat. Staf resign tetap punya akses VPN seharian penuh"],
          ],
          ["Hitung jendela antara pencabutan dan penegakan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Pencabutan baru efektif setelah CRL terbit, terunduh, dan cache lama kedaluwarsa; jadwal rapat dan pengujian menutup jendela itu.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan CRL VPN kampus Yogyakarta",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Jadwal CRL", terima: ["Terbit berkala rapat dengan nextUpdate pendek"], opsi: ["Terbit berkala rapat dengan nextUpdate pendek", "Sekali sehari cukup untuk semua"] },
            { label: "Pengujian", terima: ["Cabut sertifikat uji dan ukur waktu sampai klien menolak"], opsi: ["Cabut sertifikat uji dan ukur waktu sampai klien menolak", "Tidak perlu diuji, teori sudah jelas"] },
          ],
          "Jadwal CRL: {0}. Pengujian: {1}.",
          ["Hitung jendela antara pencabutan dan penegakan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Pencabutan baru efektif setelah CRL terbit, terunduh, dan cache lama kedaluwarsa; jadwal rapat dan pengujian menutup jendela itu.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Pencabutan baru efektif setelah CRL terbit, terunduh, dan cache lama kedaluwarsa; jadwal rapat dan pengujian menutup jendela itu.",
      ["CRL terbit rapat", "Titik distribusi terjangkau", "Uji penolakan berkala"]
    ),
    sesi(
      "ACME ratusan subdomain UMKM",
      "Platform UMKM Bandung mengelola ratusan subdomain toko dengan ACME DNS-01. Perpanjangan wildcard gagal seminggu karena token API DNS kedaluwarsa dan tidak ada alert sampai pelanggan mengeluh.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: ACME ratusan subdomain UMKM",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Token API DNS kedaluwarsa tanpa rotasi", "kredensial tantangan tidak terkelola"],
            ["Kegagalan renew tidak memicu alert", "otomatisasi tanpa observabilitas"],
            ["Sertifikat berumur pendek", "dampak kunci bocor terbatas"],
            ["Tantangan DNS-01 membuktikan kontrol domain", "validasi sesuai standar ACME"],
            ["Alert baru muncul dari keluhan pelanggan", "deteksi terlambat"],
          ],
          [0, 1, 4],
          ["Perpanjangan adalah layanan produksi, harus terpantau.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "ACME menghapus lupa perpanjang, tetapi otomatisasi tanpa monitoring hanya memindahkan titik gagal ke token dan proses renew.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: ACME ratusan subdomain UMKM",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Monitoring dan alert kegagalan renew jauh sebelum kedaluwarsa, rotasi token DNS terjadwal", true, "Benar. ACME menghapus lupa perpanjang, tetapi otomatisasi tanpa monitoring hanya memindahkan titik gagal ke token dan proses renew."],
            ["Kembali ke sertifikat manual lima tahun", false, "Belum tepat. Insiden lupa perpanjang justru makin besar dan kunci bocor berumur panjang"],
            ["Matikan HTTPS sementara", false, "Belum tepat. Pelanggan kehilangan enkripsi dan kepercayaan"],
          ],
          ["Perpanjangan adalah layanan produksi, harus terpantau.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "ACME menghapus lupa perpanjang, tetapi otomatisasi tanpa monitoring hanya memindahkan titik gagal ke token dan proses renew.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan ACME ratusan subdomain UMKM",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Alert renew", terima: ["Gagal renew memicu alert saat sertifikat masih berlaku lama"], opsi: ["Gagal renew memicu alert saat sertifikat masih berlaku lama", "Alert hanya saat sertifikat sudah kedaluwarsa"] },
            { label: "Token DNS", terima: ["Dirotasi terjadwal dan disimpan seperti secret produksi"], opsi: ["Dirotasi terjadwal dan disimpan seperti secret produksi", "Token abadi di berkas konfigurasi bersama"] },
          ],
          "Alert renew: {0}. Token DNS: {1}.",
          ["Perpanjangan adalah layanan produksi, harus terpantau.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "ACME menghapus lupa perpanjang, tetapi otomatisasi tanpa monitoring hanya memindahkan titik gagal ke token dan proses renew.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "ACME menghapus lupa perpanjang, tetapi otomatisasi tanpa monitoring hanya memindahkan titik gagal ke token dan proses renew.",
      ["Otomatisasi ACME", "Alert kegagalan renew", "Kredensial DNS seperti secret"]
    ),
    sesi(
      "HSM fintech Jakarta",
      "Fintech Jakarta menyimpan kunci intermediate di HSM jaringan. Audit menemukan satu admin server bisa meminta HSM menandatangani sertifikat apa saja lewat API tanpa persetujuan kedua dan log audit tidak pernah ditinjau.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: HSM fintech Jakarta",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Satu admin bisa meminta tanda tangan apa saja", "penyalahgunaan jalur resmi terbuka"],
            ["Kunci tidak bisa diekspor dari HSM", "pencurian kunci terhalang"],
            ["Log audit HSM tidak ditinjau", "penerbitan palsu tidak akan terlihat"],
            ["Kuorum petugas untuk operasi root", "kontrol akses berlapis"],
            ["Tidak ada HSM cadangan teruji", "pemulihan bencana belum terbukti"],
          ],
          [0, 2, 4],
          ["Bedakan mencuri kunci dan menyalahgunakan pemakaian kunci.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "HSM menjaga kunci tidak keluar mentah, tetapi otorisasi permintaan dan audit yang menutup penyalahgunaan jalur resmi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: HSM fintech Jakarta",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Terapkan otorisasi dan persetujuan permintaan tanda tangan, tinjau log audit, uji HSM cadangan", true, "Benar. HSM menjaga kunci tidak keluar mentah, tetapi otorisasi permintaan dan audit yang menutup penyalahgunaan jalur resmi."],
            ["Pindahkan kunci keluar HSM agar mudah diawasi", false, "Belum tepat. Kunci mentah di berkas justru bisa disalin diam-diam"],
            ["Percaya penuh karena HSM tidak bisa dibobol", false, "Belum tepat. HSM mencegah pencurian kunci, bukan penyalahgunaan jalur resmi"],
          ],
          ["Bedakan mencuri kunci dan menyalahgunakan pemakaian kunci.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "HSM menjaga kunci tidak keluar mentah, tetapi otorisasi permintaan dan audit yang menutup penyalahgunaan jalur resmi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan HSM fintech Jakarta",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Otorisasi permintaan", terima: ["Persetujuan dan kebijakan penerbitan sebelum HSM menandatangani"], opsi: ["Persetujuan dan kebijakan penerbitan sebelum HSM menandatangani", "Siapa pun yang terhubung boleh meminta"] },
            { label: "Log audit", terima: ["Ditinjau berkala dan alert penerbitan di luar pola"], opsi: ["Ditinjau berkala dan alert penerbitan di luar pola", "Disimpan saja tanpa dibaca"] },
          ],
          "Otorisasi permintaan: {0}. Log audit: {1}.",
          ["Bedakan mencuri kunci dan menyalahgunakan pemakaian kunci.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "HSM menjaga kunci tidak keluar mentah, tetapi otorisasi permintaan dan audit yang menutup penyalahgunaan jalur resmi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "HSM menjaga kunci tidak keluar mentah, tetapi otorisasi permintaan dan audit yang menutup penyalahgunaan jalur resmi.",
      ["Kunci di HSM berkuorum", "Otorisasi permintaan tanda tangan", "Audit dan HSM cadangan teruji"]
    ),
    sesi(
      "Sertifikat asing di log CT marketplace",
      "Pemantauan CT marketplace Indonesia menemukan sertifikat baru untuk subdomain lama dari CA yang tidak pernah mereka pakai. Record CAA domain ternyata belum dipasang.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Sertifikat asing di log CT marketplace",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Sertifikat subdomain dari CA asing", "sinyal salah terbit atau kompromi"],
            ["Record CAA belum ada", "CA mana pun boleh mencoba menerbitkan"],
            ["Sertifikat tercatat di log CT", "terdeteksi karena transparansi"],
            ["Subdomain lama sudah tidak dipakai", "tetap nama di bawah domain perusahaan"],
            ["Sertifikat perusahaan sendiri tercatat CT", "browser menerima bukti pencatatan"],
          ],
          [0, 1, 3],
          ["CT adalah deteksi, bukan pencegahan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "CT membuat salah terbit terlihat, CAA mencegah CA asing menerbitkan; keduanya bersama memberi deteksi dini dan pencegahan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Sertifikat asing di log CT marketplace",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Verifikasi internal, hubungi CA penerbit untuk pencabutan, pasang CAA dan lanjutkan pantauan CT", true, "Benar. CT membuat salah terbit terlihat, CAA mencegah CA asing menerbitkan; keduanya bersama memberi deteksi dini dan pencegahan."],
            ["Abaikan karena subdomain tidak dipakai", false, "Belum tepat. Sertifikat asing bisa dipakai menyamar dan menandakan validasi domain lolos"],
            ["Ganti semua password karyawan", false, "Belum tepat. Tidak menyentuh akar masalah penerbitan sertifikat"],
          ],
          ["CT adalah deteksi, bukan pencegahan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "CT membuat salah terbit terlihat, CAA mencegah CA asing menerbitkan; keduanya bersama memberi deteksi dini dan pencegahan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Sertifikat asing di log CT marketplace",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Record CAA", terima: ["Batasi CA yang boleh menerbitkan dan alamat laporan pelanggaran"], opsi: ["Batasi CA yang boleh menerbitkan dan alamat laporan pelanggaran", "Biarkan kosong agar fleksibel"] },
            { label: "Pantauan CT", terima: ["Pantau semua domain dan subdomain penting terus-menerus"], opsi: ["Pantau semua domain dan subdomain penting terus-menerus", "Cek hanya saat ada insiden"] },
          ],
          "Record CAA: {0}. Pantauan CT: {1}.",
          ["CT adalah deteksi, bukan pencegahan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "CT membuat salah terbit terlihat, CAA mencegah CA asing menerbitkan; keduanya bersama memberi deteksi dini dan pencegahan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "CT membuat salah terbit terlihat, CAA mencegah CA asing menerbitkan; keduanya bersama memberi deteksi dini dan pencegahan.",
      ["Pantau log CT", "Pasang CAA", "Eskalasi ke CA penerbit"]
    ),
    sesi(
      "Rotasi sertifikat logistik Semarang",
      "Perusahaan logistik Semarang menemukan 240 sertifikat internal dan publik tanpa inventaris pemilik. Satu sertifikat API mitra kedaluwarsa semalaman dan kunci server lain dicurigai bocor.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Rotasi sertifikat logistik Semarang",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Tidak ada inventaris pemilik dan tanggal kedaluwarsa", "kedaluwarsa tidak terpantau"],
            ["Perpanjangan selalu memakai kunci yang sama", "risiko kunci bocor terbawa"],
            ["Sertifikat 90 hari diperpanjang otomatis", "rotasi terencana tanpa downtime"],
            ["Kunci dicurigai bocor belum dirotasi", "sertifikat lama masih bisa disalahgunakan"],
            ["Runbook rotasi darurat pernah dilatih", "respons cepat terbukti"],
          ],
          [0, 1, 3],
          ["Kedaluwarsa adalah insiden yang bisa diprediksi persis.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Rotasi sejati mengganti kunci, dan inventaris plus otomatisasi menghapus insiden kedaluwarsa yang tanggalnya sebenarnya bisa diprediksi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Rotasi sertifikat logistik Semarang",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Inventarisasi semua sertifikat, otomatiskan rotasi dengan ganti kunci, rotasi segera yang bocor dan cabut lama", true, "Benar. Rotasi sejati mengganti kunci, dan inventaris plus otomatisasi menghapus insiden kedaluwarsa yang tanggalnya sebenarnya bisa diprediksi."],
            ["Perpanjang sertifikat bocor dengan kunci sama", false, "Belum tepat. Kunci yang bocor tetap bisa menyamar sebagai layanan"],
            ["Matikan kedaluwarsa sertifikat internal", false, "Belum tepat. Kunci bocor berlaku selamanya tanpa batas"],
          ],
          ["Kedaluwarsa adalah insiden yang bisa diprediksi persis.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Rotasi sejati mengganti kunci, dan inventaris plus otomatisasi menghapus insiden kedaluwarsa yang tanggalnya sebenarnya bisa diprediksi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Rotasi sertifikat logistik Semarang",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Inventaris", terima: ["Semua sertifikat tercatat pemilik dan tanggal kedaluwarsanya"], opsi: ["Semua sertifikat tercatat pemilik dan tanggal kedaluwarsanya", "Hanya sertifikat publik yang dicatat"] },
            { label: "Rotasi", terima: ["Ganti sertifikat dan pasangan kuncinya, otomatis"], opsi: ["Ganti sertifikat dan pasangan kuncinya, otomatis", "Perpanjang sertifikat, kunci tetap"] },
          ],
          "Inventaris: {0}. Rotasi: {1}.",
          ["Kedaluwarsa adalah insiden yang bisa diprediksi persis.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Rotasi sejati mengganti kunci, dan inventaris plus otomatisasi menghapus insiden kedaluwarsa yang tanggalnya sebenarnya bisa diprediksi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Rotasi sejati mengganti kunci, dan inventaris plus otomatisasi menghapus insiden kedaluwarsa yang tanggalnya sebenarnya bisa diprediksi.",
      ["Inventaris lengkap", "Ganti kunci tiap rotasi", "Latih rotasi darurat"]
    ),
  ],
  62: [
    sesi(
      "Harvest now decrypt later rumah sakit",
      "Rumah sakit Surabaya mengirim rekam medis yang harus rahasia puluhan tahun lewat TLS klasik di internet. Direksi bertanya apakah harus menunggu komputer kuantum benar-benar ada.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Harvest now decrypt later rumah sakit",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Data berumur rahasia puluhan tahun melintasi internet", "direkam sekarang dibuka nanti"],
            ["TLS masih pertukaran kunci klasik saja", "rentan Shor kelak"],
            ["AES-256 untuk data tersimpan", "Grover cukup dilawan kunci panjang"],
            ["Tanda tangan firmware berlaku 10 tahun", "verifikasi jangka panjang ikut terancam"],
            ["Sesi internal berumur pendek data biasa", "prioritas migrasi lebih rendah"],
          ],
          [0, 1, 3],
          ["Yang direkam hari ini bisa dibuka besok.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Harvest now decrypt later membuat ancaman kuantum relevan hari ini untuk data berumur rahasia panjang, terutama pertukaran kunci dan tanda tangan jangka panjang.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Harvest now decrypt later rumah sakit",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Prioritaskan migrasi koneksi data berumur rahasia panjang sekarang, jangan menunggu komputer kuantum ada", true, "Benar. Harvest now decrypt later membuat ancaman kuantum relevan hari ini untuk data berumur rahasia panjang, terutama pertukaran kunci dan tanda tangan jangka panjang."],
            ["Tunggu sampai RSA benar-benar jebol", false, "Belum tepat. Rekaman lalu lintas hari ini sudah terlanjur tersimpan penyerang"],
            ["Ganti AES jadi algoritma buatan sendiri", false, "Belum tepat. Ancaman utama di kunci publik, bukan AES-256"],
          ],
          ["Yang direkam hari ini bisa dibuka besok.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Harvest now decrypt later membuat ancaman kuantum relevan hari ini untuk data berumur rahasia panjang, terutama pertukaran kunci dan tanda tangan jangka panjang.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Harvest now decrypt later rumah sakit",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Prioritas pertama", terima: ["Koneksi membawa data rahasia berumur panjang"], opsi: ["Koneksi membawa data rahasia berumur panjang", "Semua sistem sekaligus tanpa urutan"] },
            { label: "Data tersimpan", terima: ["AES-256 tetap dipakai, fokus ke pertukaran kunci dan tanda tangan"], opsi: ["AES-256 tetap dipakai, fokus ke pertukaran kunci dan tanda tangan", "AES harus diganti total sekarang"] },
          ],
          "Prioritas pertama: {0}. Data tersimpan: {1}.",
          ["Yang direkam hari ini bisa dibuka besok.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Harvest now decrypt later membuat ancaman kuantum relevan hari ini untuk data berumur rahasia panjang, terutama pertukaran kunci dan tanda tangan jangka panjang.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Harvest now decrypt later membuat ancaman kuantum relevan hari ini untuk data berumur rahasia panjang, terutama pertukaran kunci dan tanda tangan jangka panjang.",
      ["Nilai umur rahasia data", "Prioritaskan jalur data panjang", "AES kunci panjang tetap kuat"]
    ),
    sesi(
      "Lattice untuk tim kripto",
      "Tim keamanan diminta menjelaskan kenapa standar PQC memilih lattice. Seorang engineer mengusulkan membuat skema lattice sendiri agar lebih ringan dari ML-KEM.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Lattice untuk tim kripto",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Masalah vektor terdekat di kisi dimensi tinggi sulit", "fondasi keamanan lattice"],
            ["Usulan skema buatan sendiri tanpa analisis publik", "kripto rakitan sendiri berbahaya"],
            ["ML-KEM sudah distandardisasi FIPS 203", "parameter teruji publik"],
            ["Parameter kecil demi kecepatan tanpa kajian", "keamanan bisa runtuh diam-diam"],
            ["Implementasi memakai library terpelihara", "mengurangi kesalahan implementasi"],
          ],
          [0, 1, 3],
          ["Standar dan analisis publik adalah bagian keamanannya.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Lattice memberi masalah sulit yang tahan kuantum, tetapi keamanannya hanya berlaku pada skema dan parameter standar yang dianalisis publik.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Lattice untuk tim kripto",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Pakai standar lattice FIPS dan library terpelihara, jangan merancang skema atau parameter sendiri", true, "Benar. Lattice memberi masalah sulit yang tahan kuantum, tetapi keamanannya hanya berlaku pada skema dan parameter standar yang dianalisis publik."],
            ["Skema sendiri lebih aman karena tidak dikenal penyerang", false, "Belum tepat. Keamanan karena tidak dikenal bukan keamanan, tanpa analisis publik"],
            ["Perkecil parameter agar cepat", false, "Belum tepat. Parameter standar dipilih dari analisis keamanan bertahun-tahun"],
          ],
          ["Standar dan analisis publik adalah bagian keamanannya.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Lattice memberi masalah sulit yang tahan kuantum, tetapi keamanannya hanya berlaku pada skema dan parameter standar yang dianalisis publik.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Lattice untuk tim kripto",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Algoritma", terima: ["ML-KEM dan ML-DSA standar FIPS"], opsi: ["ML-KEM dan ML-DSA standar FIPS", "Skema lattice buatan tim sendiri"] },
            { label: "Implementasi", terima: ["Library terpelihara dan teruji"], opsi: ["Library terpelihara dan teruji", "Tulis sendiri dari paper"] },
          ],
          "Algoritma: {0}. Implementasi: {1}.",
          ["Standar dan analisis publik adalah bagian keamanannya.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Lattice memberi masalah sulit yang tahan kuantum, tetapi keamanannya hanya berlaku pada skema dan parameter standar yang dianalisis publik.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Lattice memberi masalah sulit yang tahan kuantum, tetapi keamanannya hanya berlaku pada skema dan parameter standar yang dianalisis publik.",
      ["Pakai standar FIPS", "Jangan rancang kripto sendiri", "Library terpelihara"]
    ),
    sesi(
      "ML-KEM mengganti pertukaran kunci",
      "Aplikasi perbankan menguji ML-KEM-768 untuk menyepakati shared secret sesi TLS. Engineer bertanya apakah ML-KEM juga menggantikan tanda tangan sertifikat server.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: ML-KEM mengganti pertukaran kunci",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["ML-KEM dipakai enkapsulasi kunci sesi", "peran yang benar FIPS 203"],
            ["ML-KEM diusulkan menandatangani sertifikat", "itu peran ML-DSA, bukan KEM"],
            ["Kunci publik ML-KEM lebih besar dari X25519", "dampak ukuran handshake perlu diukur"],
            ["Shared secret diturunkan jadi kunci sesi", "alur KEM yang benar"],
            ["Uji kompatibilitas klien lama belum dilakukan", "handshake bisa gagal di lapangan"],
          ],
          [1, 2, 4],
          ["Bedakan enkapsulasi kunci dan tanda tangan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "ML-KEM adalah mekanisme enkapsulasi kunci FIPS 203 untuk shared secret; tanda tangan adalah pekerjaan algoritma lain dan ukuran lebih besar harus diuji.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: ML-KEM mengganti pertukaran kunci",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["ML-KEM untuk kesepakatan kunci sesi, tanda tangan tetap algoritma tanda tangan, ukur dampak ukuran dan kompatibilitas", true, "Benar. ML-KEM adalah mekanisme enkapsulasi kunci FIPS 203 untuk shared secret; tanda tangan adalah pekerjaan algoritma lain dan ukuran lebih besar harus diuji."],
            ["ML-KEM menggantikan semua kripto termasuk tanda tangan", false, "Belum tepat. KEM tidak menandatangani, peran ML-DSA berbeda"],
            ["Abaikan ukuran kunci dan klien lama", false, "Belum tepat. Handshake besar dan klien lama bisa memutus layanan"],
          ],
          ["Bedakan enkapsulasi kunci dan tanda tangan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "ML-KEM adalah mekanisme enkapsulasi kunci FIPS 203 untuk shared secret; tanda tangan adalah pekerjaan algoritma lain dan ukuran lebih besar harus diuji.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan ML-KEM mengganti pertukaran kunci",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Peran ML-KEM", terima: ["Enkapsulasi kunci untuk shared secret sesi"], opsi: ["Enkapsulasi kunci untuk shared secret sesi", "Tanda tangan sertifikat server"] },
            { label: "Pengujian", terima: ["Ukur handshake dan kompatibilitas klien sebelum produksi"], opsi: ["Ukur handshake dan kompatibilitas klien sebelum produksi", "Langsung produksi tanpa uji"] },
          ],
          "Peran ML-KEM: {0}. Pengujian: {1}.",
          ["Bedakan enkapsulasi kunci dan tanda tangan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "ML-KEM adalah mekanisme enkapsulasi kunci FIPS 203 untuk shared secret; tanda tangan adalah pekerjaan algoritma lain dan ukuran lebih besar harus diuji.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "ML-KEM adalah mekanisme enkapsulasi kunci FIPS 203 untuk shared secret; tanda tangan adalah pekerjaan algoritma lain dan ukuran lebih besar harus diuji.",
      ["ML-KEM untuk kunci sesi", "Tanda tangan bukan KEM", "Uji ukuran dan kompatibilitas"]
    ),
    sesi(
      "ML-DSA tanda tangan firmware",
      "Vendor perangkat IoT menandatangani firmware yang berlaku sepuluh tahun dengan ECDSA. Tim merencanakan ML-DSA tetapi khawatir ukuran tanda tangan dan dukungan bootloader lama.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: ML-DSA tanda tangan firmware",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Firmware berlaku 10 tahun masih ECDSA", "tanda tangan jangka panjang terancam"],
            ["Tanda tangan ML-DSA lebih besar", "ruang dan bandwidth perlu direncanakan"],
            ["Bootloader lama belum mendukung ML-DSA", "jalur verifikasi harus diperbarui"],
            ["Kunci penandatanganan di HSM", "perlindungan kunci yang benar"],
            ["Rencana tanda tangan ganda masa transisi", "perangkat lama dan baru sama-sama terlayani"],
          ],
          [0, 1, 2],
          ["Umur verifikasi menentukan urgensi.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "ML-DSA FIPS 204 menggantikan tanda tangan klasik untuk kebutuhan jangka panjang, dengan transisi tanda tangan ganda dan verifikasi yang teruji.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: ML-DSA tanda tangan firmware",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Rencanakan ML-DSA dengan tanda tangan ganda masa transisi dan perbarui jalur verifikasi bootloader", true, "Benar. ML-DSA FIPS 204 menggantikan tanda tangan klasik untuk kebutuhan jangka panjang, dengan transisi tanda tangan ganda dan verifikasi yang teruji."],
            ["Tetap ECDSA karena firmware jarang diperbarui", false, "Belum tepat. Justru umur panjang membuatnya prioritas migrasi"],
            ["Ganti tanda tangan tanpa uji bootloader", false, "Belum tepat. Perangkat bisa menolak firmware sah dan berhenti menerima update"],
          ],
          ["Umur verifikasi menentukan urgensi.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "ML-DSA FIPS 204 menggantikan tanda tangan klasik untuk kebutuhan jangka panjang, dengan transisi tanda tangan ganda dan verifikasi yang teruji.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan ML-DSA tanda tangan firmware",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Masa transisi", terima: ["Tanda tangan ganda klasik dan ML-DSA"], opsi: ["Tanda tangan ganda klasik dan ML-DSA", "Putus total ke ML-DSA semalam"] },
            { label: "Kunci penandatangan", terima: ["Di HSM dengan prosedur terkendali"], opsi: ["Di HSM dengan prosedur terkendali", "Di laptop engineer rilis"] },
          ],
          "Masa transisi: {0}. Kunci penandatangan: {1}.",
          ["Umur verifikasi menentukan urgensi.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "ML-DSA FIPS 204 menggantikan tanda tangan klasik untuk kebutuhan jangka panjang, dengan transisi tanda tangan ganda dan verifikasi yang teruji.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "ML-DSA FIPS 204 menggantikan tanda tangan klasik untuk kebutuhan jangka panjang, dengan transisi tanda tangan ganda dan verifikasi yang teruji.",
      ["Prioritaskan tanda tangan berumur panjang", "Tanda tangan ganda transisi", "Uji jalur verifikasi"]
    ),
    sesi(
      "Hybrid TLS X25519 ML-KEM",
      "Layanan pembayaran mengaktifkan hybrid TLS X25519 bersama ML-KEM-768. Dashboard menunjukkan sebagian klien lama jatuh ke klasik saja tanpa tercatat.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Hybrid TLS X25519 ML-KEM",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Hybrid menggabungkan klasik dan PQC", "aman selama salah satu kuat"],
            ["Klien lama jatuh ke klasik tanpa catatan", "downgrade tidak terlihat"],
            ["Proporsi handshake hybrid tidak dipantau", "kemajuan migrasi tidak terukur"],
            ["Klien modern berhasil hybrid", "jalur baru bekerja"],
            ["Fallback klasik untuk data rekam medis", "data panjang kehilangan perlindungan PQC"],
          ],
          [1, 2, 4],
          ["Downgrade yang tidak terlihat adalah celah.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Hybrid TLS memberi keamanan selama salah satu algoritma kuat dan jalur migrasi bertahap, asal fallback terpantau dan dibatasi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Hybrid TLS X25519 ML-KEM",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Pertahankan hybrid, pantau proporsi handshake dan fallback, batasi fallback klasik untuk data sensitif", true, "Benar. Hybrid TLS memberi keamanan selama salah satu algoritma kuat dan jalur migrasi bertahap, asal fallback terpantau dan dibatasi."],
            ["Langsung ML-KEM murni untuk semua klien", false, "Belum tepat. Klien lama terputus dan risiko implementasi baru menanggung sendiri"],
            ["Matikan PQC karena ada fallback", false, "Belum tepat. Hybrid justru memberi perlindungan bertahap yang aman"],
          ],
          ["Downgrade yang tidak terlihat adalah celah.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Hybrid TLS memberi keamanan selama salah satu algoritma kuat dan jalur migrasi bertahap, asal fallback terpantau dan dibatasi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Hybrid TLS X25519 ML-KEM",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pemantauan", terima: ["Proporsi hybrid dan fallback tercatat di dashboard"], opsi: ["Proporsi hybrid dan fallback tercatat di dashboard", "Tidak perlu tahu klien mana yang klasik"] },
            { label: "Fallback", terima: ["Dibatasi dan ditinjau untuk data sensitif"], opsi: ["Dibatasi dan ditinjau untuk data sensitif", "Fallback klasik bebas tanpa catatan"] },
          ],
          "Pemantauan: {0}. Fallback: {1}.",
          ["Downgrade yang tidak terlihat adalah celah.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Hybrid TLS memberi keamanan selama salah satu algoritma kuat dan jalur migrasi bertahap, asal fallback terpantau dan dibatasi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Hybrid TLS memberi keamanan selama salah satu algoritma kuat dan jalur migrasi bertahap, asal fallback terpantau dan dibatasi.",
      ["Hybrid klasik plus PQC", "Pantau proporsi handshake", "Batasi fallback sensitif"]
    ),
    sesi(
      "Crypto agility aplikasi inti",
      "Aplikasi inti perusahaan menanam nama algoritma dan ukuran kunci langsung di kode bisnis di ratusan tempat. Setiap pergantian algoritma menjadi proyek besar.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Crypto agility aplikasi inti",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Algoritma tertanam di ratusan tempat kode", "pergantian jadi proyek besar"],
            ["Tidak ada lapisan abstraksi kripto", "aplikasi terikat satu algoritma"],
            ["Konfigurasi algoritma terpusat di layanan baru", "agility mulai dibangun"],
            ["Format data tidak mencatat versi algoritma", "data lama sulit dibaca setelah ganti"],
            ["Uji pergantian algoritma pernah dilakukan di lab", "kemampuan terbukti"],
          ],
          [0, 1, 3],
          ["Kemampuan mengganti adalah kontrolnya.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Crypto agility membuat pergantian algoritma jadi perubahan konfigurasi teruji, bukan proyek penulisan ulang.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Crypto agility aplikasi inti",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Bangun abstraksi dan konfigurasi terpusat, catat versi algoritma di format data, uji pergantian berkala", true, "Benar. Crypto agility membuat pergantian algoritma jadi perubahan konfigurasi teruji, bukan proyek penulisan ulang."],
            ["Tulis ulang seluruh aplikasi sekaligus", false, "Belum tepat. Risiko besar, agility dibangun bertahap lewat abstraksi"],
            ["Tetapkan satu algoritma selamanya", false, "Belum tepat. Algoritma bisa melemah, agility adalah pelajarannya"],
          ],
          ["Kemampuan mengganti adalah kontrolnya.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Crypto agility membuat pergantian algoritma jadi perubahan konfigurasi teruji, bukan proyek penulisan ulang.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Crypto agility aplikasi inti",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Abstraksi", terima: ["Layanan kripto terpusat, aplikasi tidak menyebut algoritma langsung"], opsi: ["Layanan kripto terpusat, aplikasi tidak menyebut algoritma langsung", "Algoritma tertanam di kode bisnis"] },
            { label: "Format data", terima: ["Mencatat versi algoritma untuk migrasi data lama"], opsi: ["Mencatat versi algoritma untuk migrasi data lama", "Tanpa penanda versi"] },
          ],
          "Abstraksi: {0}. Format data: {1}.",
          ["Kemampuan mengganti adalah kontrolnya.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Crypto agility membuat pergantian algoritma jadi perubahan konfigurasi teruji, bukan proyek penulisan ulang.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Crypto agility membuat pergantian algoritma jadi perubahan konfigurasi teruji, bukan proyek penulisan ulang.",
      ["Abstraksi kripto", "Versi algoritma di data", "Uji pergantian berkala"]
    ),
    sesi(
      "Inventaris kripto perusahaan",
      "Manajemen meminta rencana migrasi PQC, tetapi tidak ada daftar di mana RSA, ECDSA, dan TLS lama dipakai. Sertifikat, library, dan protokol tersebar tanpa pemilik.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Inventaris kripto perusahaan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Tidak ada daftar pemakaian RSA dan ECDSA", "migrasi tanpa peta"],
            ["Sertifikat tanpa pemilik tercatat", "tidak ada yang bertanggung jawab"],
            ["Library kripto terdaftar versinya", "bagian inventaris yang benar"],
            ["Protokol lama di sistem mitra tidak diketahui", "titik buta migrasi"],
            ["Inventaris diperbarui dari pemindaian berkala", "data tetap segar"],
          ],
          [0, 1, 3],
          ["Tidak bisa memigrasi yang tidak diketahui.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Tanpa inventaris kripto, migrasi PQC hanya menebak; peta lengkap menentukan urutan dan membuktikan kemajuan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Inventaris kripto perusahaan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Susun inventaris lengkap algoritma, kunci, sertifikat, library, protokol, dan pemilik sebelum migrasi", true, "Benar. Tanpa inventaris kripto, migrasi PQC hanya menebak; peta lengkap menentukan urutan dan membuktikan kemajuan."],
            ["Langsung ganti TLS ke ML-KEM murni bulan depan", false, "Belum tepat. Tanpa inventaris, sistem yang terlewat tetap klasik diam-diam"],
            ["Inventaris cukup daftar server saja", false, "Belum tepat. Algoritma di aplikasi, sertifikat, dan mitra ikut menentukan risiko"],
          ],
          ["Tidak bisa memigrasi yang tidak diketahui.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Tanpa inventaris kripto, migrasi PQC hanya menebak; peta lengkap menentukan urutan dan membuktikan kemajuan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Inventaris kripto perusahaan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Isi inventaris", terima: ["Algoritma, ukuran kunci, library, sertifikat, protokol, pemilik"], opsi: ["Algoritma, ukuran kunci, library, sertifikat, protokol, pemilik", "Nama server saja"] },
            { label: "Pembaruan", terima: ["Pemindaian dan peninjauan berkala"], opsi: ["Pemindaian dan peninjauan berkala", "Sekali susun lalu dilupakan"] },
          ],
          "Isi inventaris: {0}. Pembaruan: {1}.",
          ["Tidak bisa memigrasi yang tidak diketahui.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Tanpa inventaris kripto, migrasi PQC hanya menebak; peta lengkap menentukan urutan dan membuktikan kemajuan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Tanpa inventaris kripto, migrasi PQC hanya menebak; peta lengkap menentukan urutan dan membuktikan kemajuan.",
      ["Inventaris sebelum migrasi", "Pemilik tiap pemakaian", "Perbarui berkala"]
    ),
    sesi(
      "Program migrasi PQC bertahap",
      "Perusahaan menyusun migrasi PQC: data rekam medis dan tanda tangan firmware dulu, hybrid TLS, lalu sistem internal berumur pendek. Vendor lama belum mendukung PQC.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Program migrasi PQC bertahap",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Prioritas data berumur rahasia panjang", "urutan berbasis risiko"],
            ["Rencana ganti semua sekaligus semalam", "risiko gangguan dan kompatibilitas besar"],
            ["Vendor lama tanpa dukungan PQC belum ada rencana", "ketergantungan tidak terkelola"],
            ["Hybrid sebagai jembatan transisi", "migrasi bertahap aman"],
            ["Tidak ada ukuran kemajuan migrasi", "manajemen tidak bisa menilai"],
          ],
          [1, 2, 4],
          ["Bertahap dan terukur, bukan semalam.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Migrasi PQC adalah program bertahap berbasis risiko: inventaris, hybrid, prioritas data panjang, vendor, dan metrik kemajuan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Program migrasi PQC bertahap",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Migrasi bertahap berbasis risiko dengan hybrid, kelola vendor, dan ukur kemajuan handshake serta inventaris", true, "Benar. Migrasi PQC adalah program bertahap berbasis risiko: inventaris, hybrid, prioritas data panjang, vendor, dan metrik kemajuan."],
            ["Ganti semua ke PQC murni sekaligus", false, "Belum tepat. Kompatibilitas dan implementasi baru menanggung risiko penuh"],
            ["Tunggu vendor dan komputer kuantum dulu", false, "Belum tepat. Data panjang yang direkam hari ini tidak menunggu"],
          ],
          ["Bertahap dan terukur, bukan semalam.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Migrasi PQC adalah program bertahap berbasis risiko: inventaris, hybrid, prioritas data panjang, vendor, dan metrik kemajuan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Program migrasi PQC bertahap",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Urutan", terima: ["Risiko dan umur rahasia data menentukan prioritas"], opsi: ["Risiko dan umur rahasia data menentukan prioritas", "Sistem termudah dulu tanpa kaitan risiko"] },
            { label: "Ukuran kemajuan", terima: ["Proporsi hybrid dan sisa pemakaian klasik terpantau"], opsi: ["Proporsi hybrid dan sisa pemakaian klasik terpantau", "Tanpa metrik, cukup laporan naratif"] },
          ],
          "Urutan: {0}. Ukuran kemajuan: {1}.",
          ["Bertahap dan terukur, bukan semalam.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Migrasi PQC adalah program bertahap berbasis risiko: inventaris, hybrid, prioritas data panjang, vendor, dan metrik kemajuan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Migrasi PQC adalah program bertahap berbasis risiko: inventaris, hybrid, prioritas data panjang, vendor, dan metrik kemajuan.",
      ["Urutan berbasis risiko", "Hybrid sebagai jembatan", "Metrik kemajuan"]
    ),
  ],
}
