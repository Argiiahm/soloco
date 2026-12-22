import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai, term, urut } from "./practice-build"

/* Praktik Keamanan Siber course 33-34 (16 lesson):
   Log Analysis dan Incident Response.
   Defensif dan legal: malware hanya analisis aman di lab terisolasi
   tanpa membuat atau menyebarkan malware, social engineering untuk
   kesadaran dan verifikasi. */

export const PRACTICE_CYBER_Q: Record<number, PracticeSession[]> = {
  33: [
    // Timestamp
    sesi(
      "Jam yang tidak sepakat",
      "Log firewall dan server aplikasi beda 7 jam sehingga urutan kejadian mustahil disusun. Kamu membenahi timestamp.",
      "Kamu bisa mengenali bukti Timestamp, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Timestamp",
          "Tandai baris yang menjadi bukti atau tanda penting Timestamp pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Firewall mencatat 16:40, server 23:40 untuk event sama", "zona waktu berbeda"],
            ["Satu server jamnya mundur 12 menit", "drift jam"],
            ["Format tanggal campuran 03/04 dan 04/03", "ambiguitas format"],
            ["Event berurutan rapi di satu sumber", "normal"],
            ["Timestamp menyertakan zona +07:00", "praktik baik"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Timestamp dari aktivitas normal di daftar itu.", "Korelasi mustahil tanpa jam sepakat."],
          "Korelasi mustahil tanpa jam sepakat. Baris yang ditandai adalah buktinya.",
          "Bukti Timestamp terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Timestamp",
          "Standar timestamp yang membuat korelasi mungkin?",
          [
            ["Semua sumber sinkron NTP, format ISO 8601 dengan zona waktu eksplisit, disimpan dalam UTC", true, "Benar. Korelasi mustahil tanpa jam sepakat."],
            ["Ikuti jam tiap admin", false, "Belum tepat. NTP dan UTC adalah fondasi."],
            ["Cukup tanggal tanpa jam", false, "Belum tepat. Zona waktu harus eksplisit."],
          ],
          ["Ingat tujuan Timestamp pada konteks di atas.", "Korelasi mustahil tanpa jam sepakat."],
          "Semua sumber sinkron NTP, format ISO 8601 dengan zona waktu eksplisit, disimpan dalam UTC.",
          "Keputusan Timestamp diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Timestamp",
          "Isi keputusan penerapan Timestamp untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Sumber waktu bersama", terima: ["ntp untuk semua server dan"], opsi: ["Jam dinding kantor", "Perkiraan analis", "NTP untuk semua server dan perangkat"] },
            { label: "Format yang dipakai", terima: ["iso 8601 dengan zona waktu"], opsi: ["Format bebas per aplikasi", "Tanpa zona waktu", "ISO 8601 dengan zona waktu eksplisit"] },
          ],
          "Sumber waktu bersama: {{0}}; Format yang dipakai: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Zona waktu harus eksplisit."],
          "Zona waktu harus eksplisit.",
          "Penerapan Timestamp tercatat sebagai keputusan tim."
        ),
      ],
      "Korelasi mustahil tanpa jam sepakat. NTP dan UTC adalah fondasi.",
      ["Korelasi mustahil tanpa jam sepakat", "NTP dan UTC adalah fondasi", "Zona waktu harus eksplisit"]
    ),
    // Auth Log
    sesi(
      "Membaca log autentikasi teller",
      "Kamu menelaah auth log BPR semalam untuk akun teller.rani.",
      "Kamu bisa mengenali bukti Auth Log, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Auth Log",
          "Tandai baris yang menjadi bukti atau tanda penting Auth Log pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["23:31-23:39 login gagal x60 dari IP asing", "serangan tebak password"],
            ["23:40 login berhasil perangkat asing", "kemungkinan jebol"],
            ["23:41 password diganti", "pengambilalihan akun"],
            ["08:02 login berhasil dari PC cabang", "kerja normal"],
            ["12:15 login gagal sekali, lalu berhasil PC cabang", "salah ketik wajar"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Auth Log dari aktivitas normal di daftar itu.", "Rangkaian gagal-berhasil-ganti password adalah pola pengambilalihan."],
          "Rangkaian gagal-berhasil-ganti password adalah pola pengambilalihan. Baris yang ditandai adalah buktinya.",
          "Bukti Auth Log terpetakan untuk langkah berikutnya."
        ),
        term(
          "Saring auth log di terminal lab",
          "Di terminal lab, tampilkan baris login gagal untuk teller.rani dari berkas auth.log memakai grep.",
          "Server lab BPR\nBerkas: auth.log\nTujuan: baris FAILED untuk teller.rani.",
          ["grep.*(failed|gagal).*teller\\.rani|grep.*teller\\.rani.*(failed|gagal)"],
          ["Perintahnya singkat dan langsung menyasar buktinya.", "60 baris login gagal teller.rani dari IP asing tampil berurutan."],
          "Auth log dibaca sebagai cerita.",
          "Hasil perintah tampil di workspace dan menguatkan bukti. ",
          [["grep -i 'FAILED' auth.log | grep 'teller.rani'", "Perintah itu belum menyasar bukti yang diminta; periksa lagi tugasnya."]]
        ),
        isi(
          "Tantangan: terapkan Auth Log",
          "Isi keputusan penerapan Auth Log untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Tindakan segera untuk akun", terima: ["bekukan sesi dan reset kredensial"], opsi: ["Hapus akun permanen", "Bekukan sesi dan reset kredensial lewat jalur terverifikasi", "Biarkan sampai pagi"] },
            { label: "Pemeriksaan lanjutan mencakup", terima: ["aktivitas akun setelah login asing,"], opsi: ["Tidak ada", "Aktivitas akun setelah login asing, termasuk transaksi", "Hanya login gagalnya"] },
          ],
          "Tindakan segera untuk akun: {{0}}; Pemeriksaan lanjutan mencakup: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Respons cepat membatasi kerugian."],
          "Respons cepat membatasi kerugian.",
          "Penerapan Auth Log tercatat sebagai keputusan tim."
        ),
      ],
      "Rangkaian gagal-berhasil-ganti password adalah pola pengambilalihan. Auth log dibaca sebagai cerita.",
      ["Rangkaian gagal-berhasil-ganti password adalah pola pengambilalihan", "Auth log dibaca sebagai cerita", "Respons cepat membatasi kerugian"]
    ),
    // Web Access Log
    sesi(
      "Jejak di access log toko online",
      "Toko online UMKM di Bandung lambat dan ada pesanan aneh. Kamu membaca access log-nya.",
      "Kamu bisa mengenali bukti Web Access Log, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Web Access Log",
          "Tandai baris yang menjadi bukti atau tanda penting Web Access Log pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Ribuan GET /login dari satu IP dalam semenit", "credential stuffing"],
            ["GET /admin/.env berulang dari IP asing", "pemindaian berkas sensitif"],
            ["POST /checkout sukses dari pelanggan biasa", "transaksi normal"],
            ["User agent kosong mengakses /api/users?page=1..500", "scraping data"],
            ["GET /produk/sepatu 200 dari browser umum", "normal"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Web Access Log dari aktivitas normal di daftar itu.", "Access log menunjukkan niat penyerang."],
          "Access log menunjukkan niat penyerang. Baris yang ditandai adalah buktinya.",
          "Bukti Web Access Log terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Web Access Log",
          "Baris mana yang menuntut tindakan lebih dulu?",
          [
            ["Checkout sukses", false, "Belum tepat. Pola beruntun lebih penting dari satu baris."],
            ["Pemindaian .env dan credential stuffing: blokir sumber, periksa apakah .env pernah terakses 200", true, "Benar. Access log menunjukkan niat penyerang."],
            ["Halaman produk populer", false, "Belum tepat. Status code menentukan berhasil tidaknya."],
          ],
          ["Ingat tujuan Web Access Log pada konteks di atas.", "Access log menunjukkan niat penyerang."],
          "Pemindaian .env dan credential stuffing: blokir sumber, periksa apakah .env pernah terakses 200.",
          "Keputusan Web Access Log diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Web Access Log",
          "Isi keputusan penerapan Web Access Log untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Pemeriksaan kritis pertama", terima: ["apakah .env pernah dibalas 200"], opsi: ["Apakah .env pernah dibalas 200 ke IP asing", "Berapa produk terjual", "Warna tombol checkout"] },
            { label: "Sumber pemindaian ditangani dengan", terima: ["blokir dan rate limit di"], opsi: ["Blokir dan rate limit di tepi aplikasi", "Dibiarkan karena 404", "Server dimatikan"] },
          ],
          "Pemeriksaan kritis pertama: {{0}}; Sumber pemindaian ditangani dengan: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Pola beruntun lebih penting dari satu baris."],
          "Pola beruntun lebih penting dari satu baris.",
          "Penerapan Web Access Log tercatat sebagai keputusan tim."
        ),
      ],
      "Access log menunjukkan niat penyerang. Status code menentukan berhasil tidaknya.",
      ["Access log menunjukkan niat penyerang", "Status code menentukan berhasil tidaknya", "Pola beruntun lebih penting dari satu baris"]
    ),
    // User Agent
    sesi(
      "Browser yang mengaku-ngaku",
      "Log menunjukkan user agent peramban lama yang mengakses API jauh lebih cepat dari manusia. Kamu menilainya.",
      "Kamu bisa mengenali bukti User Agent, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: User Agent",
          "Tandai baris yang menjadi bukti atau tanda penting User Agent pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["User agent Chrome 49 tetapi TLS fingerprint bot modern", "identitas palsu"],
            ["500 request per menit dari satu sesi", "bukan kecepatan manusia"],
            ["User agent kosong pada endpoint API publik", "klien tidak wajar"],
            ["Browser pelanggan dengan pola klik wajar", "normal"],
            ["Aplikasi mobile resmi dengan versi dikenal", "normal"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda User Agent dari aktivitas normal di daftar itu.", "User agent adalah klaim, bukan bukti."],
          "User agent adalah klaim, bukan bukti. Baris yang ditandai adalah buktinya.",
          "Bukti User Agent terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: User Agent",
          "User agent bisa dipercaya sebagai identitas?",
          [
            ["Tidak, mudah dipalsukan; pakai sebagai petunjuk yang digabung perilaku dan fingerprint lain", true, "Benar. User agent adalah klaim, bukan bukti."],
            ["Ya, selalu jujur", false, "Belum tepat. Perilaku mengalahkan label."],
            ["Hanya untuk browser lama", false, "Belum tepat. Gabungkan banyak sinyal."],
          ],
          ["Ingat tujuan User Agent pada konteks di atas.", "User agent adalah klaim, bukan bukti."],
          "Tidak, mudah dipalsukan; pakai sebagai petunjuk yang digabung perilaku dan fingerprint lain.",
          "Keputusan User Agent diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan User Agent",
          "Isi keputusan penerapan User Agent untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Keputusan blokir didasarkan pada", terima: ["perilaku dan pola request, bukan"], opsi: ["User agent saja", "Alamat IP saja selamanya", "Perilaku dan pola request, bukan user agent saja"] },
            { label: "Klien API sah diarahkan memakai", terima: ["kunci api dan rate limit"], opsi: ["User agent rahasia", "Tanpa batas", "Kunci API dan rate limit yang jelas"] },
          ],
          "Keputusan blokir didasarkan pada: {{0}}; Klien API sah diarahkan memakai: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Gabungkan banyak sinyal."],
          "Gabungkan banyak sinyal.",
          "Penerapan User Agent tercatat sebagai keputusan tim."
        ),
      ],
      "User agent adalah klaim, bukan bukti. Perilaku mengalahkan label.",
      ["User agent adalah klaim, bukan bukti", "Perilaku mengalahkan label", "Gabungkan banyak sinyal"]
    ),
    // Frequency
    sesi(
      "Frekuensi yang berteriak",
      "Satu laptop membuat 14 ribu query DNS ke subdomain acak dalam sejam. Kamu memakai analisis frekuensi.",
      "Kamu bisa mengenali bukti Frequency, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Frequency",
          "Tandai baris yang menjadi bukti atau tanda penting Frequency pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["14.000 query subdomain acak per jam dari satu laptop", "tunneling atau DGA"],
            ["Subdomain panjang berisi data ter-encode", "eksfiltrasi lewat DNS"],
            ["Query ke domain kerja yang sama berulang wajar", "normal"],
            ["Satu laptop jauh di atas rekan-rekannya", "outlier frekuensi"],
            ["Update antivirus query berkala dikenal", "normal"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Frequency dari aktivitas normal di daftar itu.", "Frekuensi mengungkap yang tersembunyi di volume."],
          "Frekuensi mengungkap yang tersembunyi di volume. Baris yang ditandai adalah buktinya.",
          "Bukti Frequency terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Frequency",
          "Langkah analisis frekuensi yang benar?",
          [
            ["Lihat total query perusahaan saja", false, "Belum tepat. Outlier per host adalah petunjuk."],
            ["Blokir semua DNS", false, "Belum tepat. DNS bisa jadi saluran eksfiltrasi."],
            ["Bandingkan volume per host dan per domain terhadap baseline, lalu pivot ke host outlier", true, "Benar. Frekuensi mengungkap yang tersembunyi di volume."],
          ],
          ["Ingat tujuan Frequency pada konteks di atas.", "Frekuensi mengungkap yang tersembunyi di volume."],
          "Bandingkan volume per host dan per domain terhadap baseline, lalu pivot ke host outlier.",
          "Keputusan Frequency diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Frequency",
          "Isi keputusan penerapan Frequency untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Host outlier ditangani dengan", terima: ["isolasi dan periksa proses pembuat"], opsi: ["Restart tanpa mencatat", "Isolasi dan periksa proses pembuat query", "Dibiarkan sampai besok"] },
            { label: "Domain acak tersebut", terima: ["diblokir dan dicari keberadaannya di"], opsi: ["Diizinkan agar cepat", "Diblokir dan dicari keberadaannya di host lain", "Diabaikan"] },
          ],
          "Host outlier ditangani dengan: {{0}}; Domain acak tersebut: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "DNS bisa jadi saluran eksfiltrasi."],
          "DNS bisa jadi saluran eksfiltrasi.",
          "Penerapan Frequency tercatat sebagai keputusan tim."
        ),
      ],
      "Frekuensi mengungkap yang tersembunyi di volume. Outlier per host adalah petunjuk.",
      ["Frekuensi mengungkap yang tersembunyi di volume", "Outlier per host adalah petunjuk", "DNS bisa jadi saluran eksfiltrasi"]
    ),
    // Pivoting
    sesi(
      "Dari satu IP ke seluruh cerita",
      "Dari IP asing pada login teller.rani, kamu pivot ke sumber lain untuk melihat gerak penyerang.",
      "Kamu bisa mengenali bukti Pivoting, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Pivoting",
          "Tandai baris yang menjadi bukti atau tanda penting Pivoting pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["IP sama muncul di VPN gagal 2 hari sebelumnya", "jejak lebih awal"],
            ["IP sama memindai web perusahaan", "pengintaian"],
            ["Akun lain dicoba dari IP yang sama", "target lebih luas"],
            ["IP pelanggan toko yang berbeda", "tidak terkait"],
            ["Login sah teller dari cabang", "tidak terkait"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Pivoting dari aktivitas normal di daftar itu.", "Satu indikator membuka seluruh cerita."],
          "Satu indikator membuka seluruh cerita. Baris yang ditandai adalah buktinya.",
          "Bukti Pivoting terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Pivoting",
          "Pivoting yang efektif bergerak dari apa ke apa?",
          [
            ["Hanya di satu berkas log", false, "Belum tepat. Ruang lingkup ditentukan bukti."],
            ["Dari satu indikator (IP, akun, host) ke semua sumber yang menyebutnya, memperluas ruang lingkup insiden", true, "Benar. Satu indikator membuka seluruh cerita."],
            ["Dari satu alert ke alert acak", false, "Belum tepat. Pivot lintas sumber."],
          ],
          ["Ingat tujuan Pivoting pada konteks di atas.", "Satu indikator membuka seluruh cerita."],
          "Dari satu indikator (IP, akun, host) ke semua sumber yang menyebutnya, memperluas ruang lingkup insiden.",
          "Keputusan Pivoting diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Pivoting",
          "Isi keputusan penerapan Pivoting untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Ruang lingkup insiden diperluas ke", terima: ["akun lain yang dicoba ip"], opsi: ["Akun lain yang dicoba IP yang sama", "Hanya teller.rani", "Seluruh perusahaan tanpa bukti"] },
            { label: "Hasil pivot dicatat sebagai", terima: ["indikator dan garis waktu untuk"], opsi: ["Indikator dan garis waktu untuk tim respons", "Ingatan analis", "Tidak dicatat"] },
          ],
          "Ruang lingkup insiden diperluas ke: {{0}}; Hasil pivot dicatat sebagai: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Ruang lingkup ditentukan bukti."],
          "Ruang lingkup ditentukan bukti.",
          "Penerapan Pivoting tercatat sebagai keputusan tim."
        ),
      ],
      "Satu indikator membuka seluruh cerita. Pivot lintas sumber.",
      ["Satu indikator membuka seluruh cerita", "Pivot lintas sumber", "Ruang lingkup ditentukan bukti"]
    ),
    // Tampering
    sesi(
      "Log yang hilang di tengah malam",
      "Log server hilang 01:05-03:40, padahal firewall mencatat unggahan besar pada rentang itu. Kamu menilai penghapusan log.",
      "Kamu bisa mengenali bukti Tampering, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Tampering",
          "Tandai baris yang menjadi bukti atau tanda penting Tampering pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Celah log 2,5 jam di server saja", "penghapusan selektif"],
            ["Unggahan besar tercatat di firewall rentang sama", "aktivitas disembunyikan"],
            ["Event log Windows dibersihkan 03:41", "jejak pembersihan"],
            ["Rotasi log terjadwal terdokumentasi", "normal"],
            ["Backup log terpusat utuh", "bukti selamat"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Tampering dari aktivitas normal di daftar itu.", "Celah log adalah bukti, bukan ketiadaan bukti."],
          "Celah log adalah bukti, bukan ketiadaan bukti. Baris yang ditandai adalah buktinya.",
          "Bukti Tampering terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Tampering",
          "Kenapa log terpusat menyelamatkan investigasi ini?",
          [
            ["Salinan terpusat di luar jangkauan penyerang tetap ada meski log lokal dibersihkan", true, "Benar. Celah log adalah bukti, bukan ketiadaan bukti."],
            ["Log lokal selalu utuh", false, "Belum tepat. Log terpusat anti-tampering."],
            ["Firewall mencatat segalanya", false, "Belum tepat. Unggahan di firewall mengisi celah cerita."],
          ],
          ["Ingat tujuan Tampering pada konteks di atas.", "Celah log adalah bukti, bukan ketiadaan bukti."],
          "Salinan terpusat di luar jangkauan penyerang tetap ada meski log lokal dibersihkan.",
          "Keputusan Tampering diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Tampering",
          "Isi keputusan penerapan Tampering untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Celah log diperlakukan sebagai", terima: ["bukti tampering dan bagian insiden"], opsi: ["Gangguan biasa", "Alasan menutup kasus", "Bukti tampering dan bagian insiden"] },
            { label: "Perlindungan log ditambah dengan", terima: ["pengiriman real-time ke penyimpanan yang"], opsi: ["Log hanya di server itu", "Hapus log lebih sering", "Pengiriman real-time ke penyimpanan yang tidak bisa diubah penyerang"] },
          ],
          "Celah log diperlakukan sebagai: {{0}}; Perlindungan log ditambah dengan: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Unggahan di firewall mengisi celah cerita."],
          "Unggahan di firewall mengisi celah cerita.",
          "Penerapan Tampering tercatat sebagai keputusan tim."
        ),
      ],
      "Celah log adalah bukti, bukan ketiadaan bukti. Log terpusat anti-tampering.",
      ["Celah log adalah bukti, bukan ketiadaan bukti", "Log terpusat anti-tampering", "Unggahan di firewall mengisi celah cerita"]
    ),
    // Timeline
    sesi(
      "Menyusun garis waktu insiden",
      "Pimpinan meminta kronologi insiden BPR yang bisa dipertanggungjawabkan. Kamu menyusun timeline dari banyak sumber.",
      "Kamu bisa mengenali bukti Timeline, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Timeline",
          "Tandai baris yang menjadi bukti atau tanda penting Timeline pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["23:31 login gagal beruntun mulai", "awal serangan"],
            ["23:40 login berhasil asing", "akses didapat"],
            ["23:41 password diganti", "penguasaan akun"],
            ["23:55 transfer mencurigakan dibuat", "dampak bisnis"],
            ["08:00 cabang buka seperti biasa", "bukan bagian insiden"],
          ],
          [0, 1, 2, 3],
          ["Pisahkan tanda Timeline dari aktivitas normal di daftar itu.", "Timeline adalah tulang punggung laporan."],
          "Timeline adalah tulang punggung laporan. Baris yang ditandai adalah buktinya.",
          "Bukti Timeline terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Timeline",
          "Timeline yang baik disusun bagaimana?",
          [
            ["Dari ingatan analis", false, "Belum tepat. Satu zona waktu untuk semua."],
            ["Hanya event terakhir", false, "Belum tepat. Celah diakui, bukan dikarang."],
            ["Semua event dinormalkan ke satu zona waktu, diurutkan, dan tiap baris menyebut sumber buktinya", true, "Benar. Timeline adalah tulang punggung laporan."],
          ],
          ["Ingat tujuan Timeline pada konteks di atas.", "Timeline adalah tulang punggung laporan."],
          "Semua event dinormalkan ke satu zona waktu, diurutkan, dan tiap baris menyebut sumber buktinya.",
          "Keputusan Timeline diambil dan dicatat untuk tim."
        ),
        urut(
          "Tantangan: Urutkan menyusun timeline",
          "Susun langkah menyusun timeline insiden BPR. Klik langkah dalam urutan yang benar.",
          ["Kumpulkan log semua sumber terkait", "Normalkan timestamp ke satu zona waktu", "Urutkan event dan tandai yang kunci", "Pivot indikator untuk mengisi celah", "Tulis kronologi dengan sumber bukti tiap baris"],
          ["Mulai dari yang paling mendasar dan aman.", "Celah diakui, bukan dikarang."],
          "Celah diakui, bukan dikarang.",
          "Urutan kerja Timeline tersusun dan siap dijalankan."
        ),
      ],
      "Timeline adalah tulang punggung laporan. Satu zona waktu untuk semua.",
      ["Timeline adalah tulang punggung laporan", "Satu zona waktu untuk semua", "Celah diakui, bukan dikarang"]
    ),
  ],
  34: [
    // Incident
    sesi(
      "Kejadian atau insiden?",
      "Ransomware sedang mengenkripsi file server pabrik di Cikarang. Kamu menentukan status dan eskalasinya.",
      "Kamu bisa mengenali bukti Incident, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Incident",
          "Tandai baris yang menjadi bukti atau tanda penting Incident pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["File server berubah ekstensi dan tidak bisa dibuka", "enkripsi berjalan"],
            ["Catatan tebusan muncul di share", "ransomware aktif"],
            ["Produksi terganggu karena file tidak terakses", "dampak bisnis"],
            ["Satu PC lambat karena update", "kejadian biasa"],
            ["Printer macet di kantor", "kejadian biasa"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Incident dari aktivitas normal di daftar itu.", "Insiden = dampak + kebutuhan respons terkoordinasi."],
          "Insiden = dampak + kebutuhan respons terkoordinasi. Baris yang ditandai adalah buktinya.",
          "Bukti Incident terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Incident",
          "Kenapa ini dinyatakan insiden, bukan sekadar kejadian?",
          [
            ["Ada dampak nyata pada kerahasiaan/ketersediaan dan butuh respons terkoordinasi lintas tim", true, "Benar. Insiden = dampak + kebutuhan respons terkoordinasi."],
            ["Karena bunyinya menakutkan", false, "Belum tepat. Penetapan status memicu playbook."],
            ["Semua kejadian adalah insiden", false, "Belum tepat. Eskalasi cepat membatasi dampak."],
          ],
          ["Ingat tujuan Incident pada konteks di atas.", "Insiden = dampak + kebutuhan respons terkoordinasi."],
          "Ada dampak nyata pada kerahasiaan/ketersediaan dan butuh respons terkoordinasi lintas tim.",
          "Keputusan Incident diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Incident",
          "Isi keputusan penerapan Incident untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Status dinyatakan oleh", terima: ["komandan insiden yang ditunjuk sesuai"], opsi: ["Siapa saja yang panik", "Vendor antivirus", "Komandan insiden yang ditunjuk sesuai playbook"] },
            { label: "Eskalasi awal ditujukan ke", terima: ["tim respons dan pimpinan operasional"], opsi: ["Grup chat umum", "Media sosial", "Tim respons dan pimpinan operasional pabrik"] },
          ],
          "Status dinyatakan oleh: {{0}}; Eskalasi awal ditujukan ke: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Eskalasi cepat membatasi dampak."],
          "Eskalasi cepat membatasi dampak.",
          "Penerapan Incident tercatat sebagai keputusan tim."
        ),
      ],
      "Insiden = dampak + kebutuhan respons terkoordinasi. Penetapan status memicu playbook.",
      ["Insiden = dampak + kebutuhan respons terkoordinasi", "Penetapan status memicu playbook", "Eskalasi cepat membatasi dampak"]
    ),
    // Preparation
    sesi(
      "Siap sebelum kejadian",
      "Sebelum insiden berikutnya, kamu menyiapkan pabrik agar respons tidak improvisasi.",
      "Kamu bisa mengenali bukti Preparation, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Preparation",
          "Tandai baris yang menjadi bukti atau tanda penting Preparation pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Playbook ransomware teruji lewat tabletop", "kesiapan proses"],
            ["Backup offline teruji restore bulan lalu", "kesiapan pemulihan"],
            ["Daftar kontak eskalasi mutakhir", "kesiapan koordinasi"],
            ["Password admin ditempel di monitor", "risiko, bukan kesiapan"],
            ["Tidak ada yang tahu lokasi backup", "celah kesiapan"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Preparation dari aktivitas normal di daftar itu.", "Respons dimenangkan sebelum insiden."],
          "Respons dimenangkan sebelum insiden. Baris yang ditandai adalah buktinya.",
          "Bukti Preparation terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Preparation",
          "Persiapan yang paling menentukan hasil insiden?",
          [
            ["Alat termahal", false, "Belum tepat. Backup teruji, bukan sekadar ada."],
            ["Menunggu insiden untuk belajar", false, "Belum tepat. Wewenang jelas mempercepat containment."],
            ["Playbook terlatih, backup teruji, dan wewenang keputusan yang jelas sebelum kejadian", true, "Benar. Respons dimenangkan sebelum insiden."],
          ],
          ["Ingat tujuan Preparation pada konteks di atas.", "Respons dimenangkan sebelum insiden."],
          "Playbook terlatih, backup teruji, dan wewenang keputusan yang jelas sebelum kejadian.",
          "Keputusan Preparation diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Preparation",
          "Isi keputusan penerapan Preparation untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Latihan tabletop dilakukan", terima: ["berkala dengan skenario realistis pabrik"], opsi: ["Tidak perlu", "Berkala dengan skenario realistis pabrik", "Sekali seumur perusahaan"] },
            { label: "Wewenang isolasi jaringan diberikan ke", terima: ["peran yang ditunjuk di playbook,"], opsi: ["Tidak ada yang boleh", "Peran yang ditunjuk di playbook, tanpa menunggu rapat", "Semua karyawan"] },
          ],
          "Latihan tabletop dilakukan: {{0}}; Wewenang isolasi jaringan diberikan ke: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Wewenang jelas mempercepat containment."],
          "Wewenang jelas mempercepat containment.",
          "Penerapan Preparation tercatat sebagai keputusan tim."
        ),
      ],
      "Respons dimenangkan sebelum insiden. Backup teruji, bukan sekadar ada.",
      ["Respons dimenangkan sebelum insiden", "Backup teruji, bukan sekadar ada", "Wewenang jelas mempercepat containment"]
    ),
    // Identification
    sesi(
      "Memastikan dan memetakan ruang lingkup",
      "Alert EDR berbunyi di satu host gudang. Kamu mengidentifikasi apakah ini insiden dan seluas apa.",
      "Kamu bisa mengenali bukti Identification, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Identification",
          "Tandai baris yang menjadi bukti atau tanda penting Identification pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Enkripsi terverifikasi di file server", "insiden nyata"],
            ["Tiga host lain menunjukkan proses sama", "ruang lingkup meluas"],
            ["Akun admin dipakai dari host asing", "kredensial terlibat"],
            ["Satu alert false positive deployment", "bukan insiden"],
            ["Pengguna melaporkan email spam biasa", "kejadian rutin"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Identification dari aktivitas normal di daftar itu.", "Identifikasi memetakan ruang lingkup."],
          "Identifikasi memetakan ruang lingkup. Baris yang ditandai adalah buktinya.",
          "Bukti Identification terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Identification",
          "Identifikasi yang baik menjawab apa sebelum containment?",
          [
            ["Berapa biaya alat baru", false, "Belum tepat. Masih berlangsung atau sudah berhenti menentukan urgensi."],
            ["Apa yang terjadi, host dan akun mana terlibat, dan apakah masih berlangsung", true, "Benar. Identifikasi memetakan ruang lingkup."],
            ["Siapa yang harus disalahkan", false, "Belum tepat. Bukti dijaga sejak awal."],
          ],
          ["Ingat tujuan Identification pada konteks di atas.", "Identifikasi memetakan ruang lingkup."],
          "Apa yang terjadi, host dan akun mana terlibat, dan apakah masih berlangsung.",
          "Keputusan Identification diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Identification",
          "Isi keputusan penerapan Identification untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Ruang lingkup awal dipetakan dari", terima: ["edr, log identitas, dan jaringan"], opsi: ["EDR, log identitas, dan jaringan", "Satu alert saja", "Dugaan"] },
            { label: "Selama identifikasi, bukti", terima: ["dijaga agar tidak terhapus tindakan"], opsi: ["Dijaga agar tidak terhapus tindakan terburu-buru", "Dihapus agar bersih", "Diabaikan"] },
          ],
          "Ruang lingkup awal dipetakan dari: {{0}}; Selama identifikasi, bukti: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Masih berlangsung atau sudah berhenti menentukan urgensi."],
          "Masih berlangsung atau sudah berhenti menentukan urgensi.",
          "Penerapan Identification tercatat sebagai keputusan tim."
        ),
      ],
      "Identifikasi memetakan ruang lingkup. Bukti dijaga sejak awal.",
      ["Identifikasi memetakan ruang lingkup", "Bukti dijaga sejak awal", "Masih berlangsung atau sudah berhenti menentukan urgensi"]
    ),
    // Containment
    sesi(
      "Membatasi gerak penyerang",
      "Ransomware masih mengenkripsi. Kamu membatasi penyebaran tanpa menghancurkan bukti.",
      "Kamu bisa mengenali bukti Containment, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Containment",
          "Tandai baris yang menjadi bukti atau tanda penting Containment pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Isolasi segmen server yang terlibat", "containment jaringan"],
            ["Nonaktifkan akun admin yang disusupi", "containment identitas"],
            ["Blokir domain C2 di firewall", "containment komunikasi"],
            ["Matikan seluruh pabrik tanpa penilaian", "berlebihan tanpa dasar"],
            ["Biarkan agar bisa diamati berhari-hari", "penyebaran berlanjut"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Containment dari aktivitas normal di daftar itu.", "Containment menghentikan penyebaran."],
          "Containment menghentikan penyebaran. Baris yang ditandai adalah buktinya.",
          "Bukti Containment terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Containment",
          "Containment yang seimbang itu seperti apa?",
          [
            ["Cukup cepat menghentikan penyebaran dan dampak, sambil menjaga bukti dan layanan kritis yang belum terlibat", true, "Benar. Containment menghentikan penyebaran."],
            ["Matikan semuanya selamanya", false, "Belum tepat. Isolasi jaringan, jaga bukti volatil."],
            ["Tidak melakukan apa-apa demi bukti", false, "Belum tepat. Identitas juga harus dibatasi."],
          ],
          ["Ingat tujuan Containment pada konteks di atas.", "Containment menghentikan penyebaran."],
          "Cukup cepat menghentikan penyebaran dan dampak, sambil menjaga bukti dan layanan kritis yang belum terlibat.",
          "Keputusan Containment diambil dan dicatat untuk tim."
        ),
        urut(
          "Tantangan: Urutkan containment ransomware",
          "Susun langkah containment saat enkripsi masih berjalan. Klik langkah dalam urutan yang benar.",
          ["Verifikasi enkripsi dan petakan host serta akun terlibat", "Isolasi segmen server yang terlibat dari jaringan", "Nonaktifkan akun admin yang disusupi dan cabut sesinya", "Blokir indikator C2 di firewall dan DNS", "Pantau host lain untuk tanda penyebaran"],
          ["Mulai dari yang paling mendasar dan aman.", "Identitas juga harus dibatasi."],
          "Identitas juga harus dibatasi.",
          "Urutan kerja Containment tersusun dan siap dijalankan."
        ),
      ],
      "Containment menghentikan penyebaran. Isolasi jaringan, jaga bukti volatil.",
      ["Containment menghentikan penyebaran", "Isolasi jaringan, jaga bukti volatil", "Identitas juga harus dibatasi"]
    ),
    // Eradication
    sesi(
      "Mencabut akar, bukan gejala",
      "Setelah containment, kamu memastikan penyerang benar-benar keluar sebelum pemulihan.",
      "Kamu bisa mengenali bukti Eradication, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Eradication",
          "Tandai baris yang menjadi bukti atau tanda penting Eradication pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Scheduled task persistence ditemukan dan dicabut", "akar dicabut"],
            ["Backdoor akun baru dihapus", "akar dicabut"],
            ["Jalur masuk awal (VPN tanpa MFA) ditutup", "celah ditutup"],
            ["File terenkripsi dihapus saja", "gejala, bukan akar"],
            ["Antivirus dijalankan sekali", "belum cukup"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Eradication dari aktivitas normal di daftar itu.", "Eradication mencabut persistence dan jalur masuk."],
          "Eradication mencabut persistence dan jalur masuk. Baris yang ditandai adalah buktinya.",
          "Bukti Eradication terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Eradication",
          "Eradication selesai kapan?",
          [
            ["File jahat terlihat hilang", false, "Belum tepat. Rotasi kredensial menyeluruh."],
            ["Satu scan bersih", false, "Belum tepat. Bangun ulang lebih aman dari bersih-bersih."],
            ["Persistence dan backdoor dicabut, kredensial dirotasi, dan jalur masuk awal ditutup", true, "Benar. Eradication mencabut persistence dan jalur masuk."],
          ],
          ["Ingat tujuan Eradication pada konteks di atas.", "Eradication mencabut persistence dan jalur masuk."],
          "Persistence dan backdoor dicabut, kredensial dirotasi, dan jalur masuk awal ditutup.",
          "Keputusan Eradication diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Eradication",
          "Isi keputusan penerapan Eradication untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Kredensial yang dirotasi mencakup", terima: ["akun terlibat dan rahasia yang"], opsi: ["Tidak ada", "Akun terlibat dan rahasia yang mungkin bocor", "Hanya satu password"] },
            { label: "Host yang sangat terkompromi sebaiknya", terima: ["dibangun ulang dari citra bersih"], opsi: ["Dipakai lagi langsung", "Dibangun ulang dari citra bersih", "Dibersihkan seadanya"] },
          ],
          "Kredensial yang dirotasi mencakup: {{0}}; Host yang sangat terkompromi sebaiknya: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Bangun ulang lebih aman dari bersih-bersih."],
          "Bangun ulang lebih aman dari bersih-bersih.",
          "Penerapan Eradication tercatat sebagai keputusan tim."
        ),
      ],
      "Eradication mencabut persistence dan jalur masuk. Rotasi kredensial menyeluruh.",
      ["Eradication mencabut persistence dan jalur masuk", "Rotasi kredensial menyeluruh", "Bangun ulang lebih aman dari bersih-bersih"]
    ),
    // Recovery
    sesi(
      "Pulih dari backup bersih",
      "Layanan pabrik harus jalan lagi dari backup sebelum kompromi, dengan pemantauan ketat.",
      "Kamu bisa mengenali bukti Recovery, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Recovery",
          "Tandai baris yang menjadi bukti atau tanda penting Recovery pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Backup dipilih dari sebelum akses awal", "titik bersih"],
            ["Restore diuji di lingkungan terpisah dulu", "validasi aman"],
            ["Pemantauan EDR diperketat pasca-restore", "jaga-jaga kambuh"],
            ["Backup terbaru setelah enkripsi langsung dipakai", "berisiko membawa malware"],
            ["Semua layanan dinyalakan sekaligus tanpa urutan", "tanpa prioritas"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Recovery dari aktivitas normal di daftar itu.", "Recovery dari titik bersih."],
          "Recovery dari titik bersih. Baris yang ditandai adalah buktinya.",
          "Bukti Recovery terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Recovery",
          "Urutan recovery yang aman?",
          [
            ["Pakai backup paling baru apa pun isinya", false, "Belum tepat. Kambuh adalah risiko nyata."],
            ["Validasi backup bersih, pulihkan layanan kritis bertahap, pantau ketat, baru normalkan", true, "Benar. Recovery dari titik bersih."],
            ["Nyalakan semua secepatnya", false, "Belum tepat. Bertahap dan terpantau."],
          ],
          ["Ingat tujuan Recovery pada konteks di atas.", "Recovery dari titik bersih."],
          "Validasi backup bersih, pulihkan layanan kritis bertahap, pantau ketat, baru normalkan.",
          "Keputusan Recovery diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Recovery",
          "Isi keputusan penerapan Recovery untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Titik restore dipilih", terima: ["sebelum kompromi terawal yang diketahui"], opsi: ["Sebelum kompromi terawal yang diketahui", "Sesudah enkripsi", "Yang paling besar ukurannya"] },
            { label: "Setelah pulih, pemantauan", terima: ["diperketat selama periode waspada yang"], opsi: ["Diperketat selama periode waspada yang ditetapkan", "Kembali longgar langsung", "Dimatikan"] },
          ],
          "Titik restore dipilih: {{0}}; Setelah pulih, pemantauan: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Kambuh adalah risiko nyata."],
          "Kambuh adalah risiko nyata.",
          "Penerapan Recovery tercatat sebagai keputusan tim."
        ),
      ],
      "Recovery dari titik bersih. Bertahap dan terpantau.",
      ["Recovery dari titik bersih", "Bertahap dan terpantau", "Kambuh adalah risiko nyata"]
    ),
    // Lessons Learned
    sesi(
      "Belajar agar tidak terulang",
      "Insiden selesai, tetapi celah VPN tanpa MFA dan backup yang belum teruji harus berubah. Kamu memimpin peninjauan.",
      "Kamu bisa mengenali bukti Lessons Learned, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Lessons Learned",
          "Tandai baris yang menjadi bukti atau tanda penting Lessons Learned pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Tindakan perbaikan berpemilik dan bertenggat", "hasil peninjauan nyata"],
            ["Garis waktu dan keputusan ditelaah tanpa menyalahkan", "budaya belajar"],
            ["Playbook diperbarui dari temuan", "perbaikan proses"],
            ["Rapat menyalahkan satu admin", "tidak memperbaiki sistem"],
            ["Laporan disimpan tanpa tindak lanjut", "tidak ada perubahan"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Lessons Learned dari aktivitas normal di daftar itu.", "Peninjauan tanpa menyalahkan."],
          "Peninjauan tanpa menyalahkan. Baris yang ditandai adalah buktinya.",
          "Bukti Lessons Learned terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Lessons Learned",
          "Lessons learned yang berhasil menghasilkan apa?",
          [
            ["Perubahan konkret berpemilik dan bertenggat yang diverifikasi selesai", true, "Benar. Peninjauan tanpa menyalahkan."],
            ["Dokumen tebal", false, "Belum tepat. Tindakan berpemilik bertenggat."],
            ["Kambing hitam", false, "Belum tepat. Playbook ikut diperbarui."],
          ],
          ["Ingat tujuan Lessons Learned pada konteks di atas.", "Peninjauan tanpa menyalahkan."],
          "Perubahan konkret berpemilik dan bertenggat yang diverifikasi selesai.",
          "Keputusan Lessons Learned diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Lessons Learned",
          "Isi keputusan penerapan Lessons Learned untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Setiap tindakan perbaikan punya", terima: ["pemilik dan tenggat yang jelas"], opsi: ["Tidak ada pemilik", "Tenggat kapan-kapan", "Pemilik dan tenggat yang jelas"] },
            { label: "Kemajuan tindakan ditinjau", terima: ["berkala sampai tuntas dan terverifikasi"], opsi: ["Tidak pernah", "Hanya saat insiden berikutnya", "Berkala sampai tuntas dan terverifikasi"] },
          ],
          "Setiap tindakan perbaikan punya: {{0}}; Kemajuan tindakan ditinjau: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Playbook ikut diperbarui."],
          "Playbook ikut diperbarui.",
          "Penerapan Lessons Learned tercatat sebagai keputusan tim."
        ),
      ],
      "Peninjauan tanpa menyalahkan. Tindakan berpemilik bertenggat.",
      ["Peninjauan tanpa menyalahkan", "Tindakan berpemilik bertenggat", "Playbook ikut diperbarui"]
    ),
    // Playbook
    sesi(
      "Playbook yang bisa dijalankan jam 2 pagi",
      "Analis jaga malam butuh panduan ransomware yang jelas tanpa menunggu senior bangun.",
      "Kamu bisa mengenali bukti Playbook, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Playbook",
          "Tandai baris yang menjadi bukti atau tanda penting Playbook pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Langkah containment berurutan dengan kriteria keputusan", "bisa dijalankan"],
            ["Kontak eskalasi dan wewenang tertulis", "keputusan cepat"],
            ["Templat komunikasi ke pimpinan dan pelanggan", "komunikasi siap"],
            ["Dokumen 90 halaman teori umum", "tidak praktis saat krisis"],
            ["Playbook tidak pernah diuji", "belum terbukti"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Playbook dari aktivitas normal di daftar itu.", "Playbook untuk jam 2 pagi, bukan rak buku."],
          "Playbook untuk jam 2 pagi, bukan rak buku. Baris yang ditandai adalah buktinya.",
          "Bukti Playbook terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Playbook",
          "Playbook yang baik diuji bagaimana?",
          [
            ["Dibaca sekali saat dibuat", false, "Belum tepat. Kriteria keputusan yang tegas."],
            ["Menunggu insiden asli", false, "Belum tepat. Diuji dan diperbarui berkala."],
            ["Tabletop dan simulasi berkala, lalu diperbarui dari temuan latihan dan insiden nyata", true, "Benar. Playbook untuk jam 2 pagi, bukan rak buku."],
          ],
          ["Ingat tujuan Playbook pada konteks di atas.", "Playbook untuk jam 2 pagi, bukan rak buku."],
          "Tabletop dan simulasi berkala, lalu diperbarui dari temuan latihan dan insiden nyata.",
          "Keputusan Playbook diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Playbook",
          "Isi keputusan penerapan Playbook untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Playbook ransomware memuat", terima: ["kriteria isolasi dan eskalasi yang"], opsi: ["Daftar vendor", "Kriteria isolasi dan eskalasi yang tegas", "Teori kriptografi"] },
            { label: "Versi playbook yang berlaku", terima: ["satu sumber resmi yang mudah"], opsi: ["Di laptop satu orang", "Satu sumber resmi yang mudah diakses jaga malam", "Banyak versi berserakan"] },
          ],
          "Playbook ransomware memuat: {{0}}; Versi playbook yang berlaku: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Diuji dan diperbarui berkala."],
          "Diuji dan diperbarui berkala.",
          "Penerapan Playbook tercatat sebagai keputusan tim."
        ),
      ],
      "Playbook untuk jam 2 pagi, bukan rak buku. Kriteria keputusan yang tegas.",
      ["Playbook untuk jam 2 pagi, bukan rak buku", "Kriteria keputusan yang tegas", "Diuji dan diperbarui berkala"]
    ),
  ],
}
