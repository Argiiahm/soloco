import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai, urut } from "./practice-build"

/* Praktik Keamanan Siber course 49-50 (16 lesson): CTF Fundamentals dan Cybersecurity Career Lab.
   Pentest dan CTF hanya lab legal berizin dan target simulasi:
   fokus metodologi, scope, bukti, dan remediasi. */

export const PRACTICE_CYBER_Y: Record<number, PracticeSession[]> = {
  49: [
    // CTF
    sesi(
      "CTF: latihan di arena legal",
      "Kamu ikut CTF kampus pertama kali. Semua target adalah tantangan yang memang disediakan panitia.",
      "Kamu bisa mengenali bukti CTF, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: CTF",
          "Tandai baris yang menjadi bukti atau tanda penting CTF pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Target tantangan disediakan panitia untuk diserang", "arena legal"],
            ["Aturan lomba dan batas target jelas", "arena legal"],
            ["Menyerang situs kampus di luar tantangan", "melanggar"],
            ["Flag diserahkan ke sistem penilaian", "cara menang"],
            ["Belajar teknik baru dari tiap tantangan", "nilai CTF"],
          ],
          [0, 1, 3, 4],
          ["Pisahkan tanda CTF dari aktivitas normal di daftar itu.", "CTF adalah arena legal untuk berlatih."],
          "CTF adalah arena legal untuk berlatih. Baris yang ditandai adalah buktinya.",
          "Bukti CTF terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: CTF",
          "CTF aman dan legal karena apa?",
          [
            ["Targetnya memang disediakan untuk diuji dalam aturan lomba", true, "Benar. CTF adalah arena legal untuk berlatih."],
            ["Tekniknya berbeda dari serangan nyata", false, "Belum tepat. Aturan lomba adalah batasnya."],
            ["Tidak ada yang mengawasi", false, "Belum tepat. Aturan lomba adalah batasnya."],
          ],
          ["Ingat tujuan CTF pada konteks di atas.", "CTF adalah arena legal untuk berlatih."],
          "Targetnya memang disediakan untuk diuji dalam aturan lomba.",
          "Keputusan CTF diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan CTF",
          "Isi keputusan penerapan CTF untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Keterampilan CTF yang terbawa ke kerja", terima: ["Analisis, ketekunan, dan dokumentasi langkah"], opsi: ["Keberanian menyerang tanpa izin", "Menghafal flag orang lain", "Analisis, ketekunan, dan dokumentasi langkah"] },
            { label: "Tantangan terlalu sulit ditangani dengan", terima: ["Pecah masalah, cari petunjuk, catat percobaan"], opsi: ["Menyerang platform penilaian", "Menyalin flag tim lain", "Pecah masalah, cari petunjuk, catat percobaan"] },
          ],
          "Keterampilan CTF yang terbawa ke kerja: {0}; Tantangan terlalu sulit ditangani dengan: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Proses berpikir adalah hadiah utamanya."],
          "Proses berpikir adalah hadiah utamanya.",
          "Penerapan CTF tercatat sebagai keputusan tim."
        ),
      ],
      "CTF adalah arena legal untuk berlatih. Aturan lomba adalah batasnya.",
      ["CTF adalah arena legal untuk berlatih", "Aturan lomba adalah batasnya", "Proses berpikir adalah hadiah utamanya"]
    ),
    // Flag
    sesi(
      "Flag sebagai bukti selesai",
      "Tantangan memberi string panjang berakhiran tanda sama dengan dan meminta flag format lomba.",
      "Kamu bisa mengenali bukti Flag, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Flag",
          "Tandai baris yang menjadi bukti atau tanda penting Flag pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Flag berformat khusus panitia, misalnya CTF{...}", "bukti selesai"],
            ["Flag ditemukan setelah memecahkan tantangan", "bukti selesai"],
            ["Flag ditebak dari nama tantangan", "bukan bukti"],
            ["Flag tim lain diserahkan sebagai milikmu", "curang"],
            ["Flag diserahkan lewat sistem penilaian resmi", "cara sah"],
          ],
          [0, 1, 4],
          ["Pisahkan tanda Flag dari aktivitas normal di daftar itu.", "Flag adalah bukti pemecahan."],
          "Flag adalah bukti pemecahan. Baris yang ditandai adalah buktinya.",
          "Bukti Flag terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Flag",
          "Flag dalam CTF berfungsi sebagai apa?",
          [
            ["Hiasan nama tim", false, "Belum tepat. Flag orang lain bukan milikmu."],
            ["Kata sandi akun panitia", false, "Belum tepat. Flag orang lain bukan milikmu."],
            ["Bukti tantangan benar-benar dipecahkan, diserahkan ke penilaian", true, "Benar. Flag adalah bukti pemecahan."],
          ],
          ["Ingat tujuan Flag pada konteks di atas.", "Flag adalah bukti pemecahan."],
          "Bukti tantangan benar-benar dipecahkan, diserahkan ke penilaian.",
          "Keputusan Flag diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Flag",
          "Isi keputusan penerapan Flag untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Flag yang bocor dari tim lain", terima: ["Tidak dipakai; selesaikan tantangan sendiri"], opsi: ["Dijual ke tim lain", "Tidak dipakai; selesaikan tantangan sendiri", "Segera diserahkan sebelum ketahuan"] },
            { label: "Format flag membantu", terima: ["Mengenali jawaban benar di antara data tantangan"], opsi: ["Menghindari pengerjaan tantangan", "Mengenali jawaban benar di antara data tantangan", "Menebak isi flag"] },
          ],
          "Flag yang bocor dari tim lain: {0}; Format flag membantu: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Format flag menandai jawaban."],
          "Format flag menandai jawaban.",
          "Penerapan Flag tercatat sebagai keputusan tim."
        ),
      ],
      "Flag adalah bukti pemecahan. Flag orang lain bukan milikmu.",
      ["Flag adalah bukti pemecahan", "Flag orang lain bukan milikmu", "Format flag menandai jawaban"]
    ),
    // Jeopardy
    sesi(
      "Jeopardy: pilih tantanganmu",
      "Papan jeopardy berisi kategori web, kripto, forensik, dan misc dengan poin berbeda.",
      "Kamu bisa mengenali bukti Jeopardy, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Jeopardy",
          "Tandai baris yang menjadi bukti atau tanda penting Jeopardy pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Tantangan dipilih bebas dari papan kategori", "jeopardy"],
            ["Poin lebih besar untuk tantangan lebih sulit", "jeopardy"],
            ["Semua tim menyerang server tim lain", "bukan jeopardy"],
            ["Petunjuk bisa dibeli dengan poin", "jeopardy"],
            ["Waktu lomba terbatas, strategi memilih penting", "jeopardy"],
          ],
          [0, 1, 3, 4],
          ["Pisahkan tanda Jeopardy dari aktivitas normal di daftar itu.", "Jeopardy soal memilih tantangan dengan strategi."],
          "Jeopardy soal memilih tantangan dengan strategi. Baris yang ditandai adalah buktinya.",
          "Bukti Jeopardy terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Jeopardy",
          "Strategi jeopardy yang baik apa?",
          [
            ["Satu tantangan dikerjakan semua orang berjam-jam", false, "Belum tepat. Poin per waktu menentukan prioritas."],
            ["Kerjakan yang sesuai kekuatan tim dan nilai poin per waktu", true, "Benar. Jeopardy soal memilih tantangan dengan strategi."],
            ["Selalu mulai dari poin terbesar tersulit", false, "Belum tepat. Poin per waktu menentukan prioritas."],
          ],
          ["Ingat tujuan Jeopardy pada konteks di atas.", "Jeopardy soal memilih tantangan dengan strategi."],
          "Kerjakan yang sesuai kekuatan tim dan nilai poin per waktu.",
          "Keputusan Jeopardy diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Jeopardy",
          "Isi keputusan penerapan Jeopardy untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Tim membagi tantangan berdasarkan", terima: ["Keahlian anggota dan kategori"], opsi: ["Keahlian anggota dan kategori", "Siapa paling keras berteriak", "Urutan abjad saja"] },
            { label: "Petunjuk berbayar poin dipakai", terima: ["Bila buntu dan nilai tantangannya sepadan"], opsi: ["Bila buntu dan nilai tantangannya sepadan", "Selalu di awal semua tantangan", "Tidak pernah dalam keadaan apa pun"] },
          ],
          "Tim membagi tantangan berdasarkan: {0}; Petunjuk berbayar poin dipakai: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Kerja tim membagi kategori."],
          "Kerja tim membagi kategori.",
          "Penerapan Jeopardy tercatat sebagai keputusan tim."
        ),
      ],
      "Jeopardy soal memilih tantangan dengan strategi. Poin per waktu menentukan prioritas.",
      ["Jeopardy soal memilih tantangan dengan strategi", "Poin per waktu menentukan prioritas", "Kerja tim membagi kategori"]
    ),
    // Attack-Defense
    sesi(
      "Attack-defense: serang dan jaga",
      "Di final CTF, tiap tim menjaga layanan sendiri sambil menyerang layanan tim lain yang disediakan lomba.",
      "Kamu bisa mengenali bukti Attack-Defense, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Attack-Defense",
          "Tandai baris yang menjadi bukti atau tanda penting Attack-Defense pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Layanan tim sendiri harus tetap hidup dan aman", "defense"],
            ["Menyerang layanan tim lain dalam arena lomba", "attack sah"],
            ["Menyerang infrastruktur panitia", "melanggar"],
            ["Patch celah layanan sendiri tanpa mematikan layanan", "defense"],
            ["Mematikan layanan sendiri agar tidak diserang", "kalah poin ketersediaan"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Attack-Defense dari aktivitas normal di daftar itu.", "Serang dan jaga berjalan bersamaan."],
          "Serang dan jaga berjalan bersamaan. Baris yang ditandai adalah buktinya.",
          "Bukti Attack-Defense terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Attack-Defense",
          "Attack-defense melatih keseimbangan apa?",
          [
            ["Menyerang dalam arena sambil menjaga layanan sendiri tetap aman dan hidup", true, "Benar. Serang dan jaga berjalan bersamaan."],
            ["Menyerang tanpa peduli pertahanan", false, "Belum tepat. Ketersediaan layanan ikut dinilai."],
            ["Bertahan dengan mematikan semua layanan", false, "Belum tepat. Ketersediaan layanan ikut dinilai."],
          ],
          ["Ingat tujuan Attack-Defense pada konteks di atas.", "Serang dan jaga berjalan bersamaan."],
          "Menyerang dalam arena sambil menjaga layanan sendiri tetap aman dan hidup.",
          "Keputusan Attack-Defense diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Attack-Defense",
          "Isi keputusan penerapan Attack-Defense untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Celah ditemukan di layanan sendiri", terima: ["Patch cepat sambil layanan tetap berjalan"], opsi: ["Biarkan agar tim lain senang", "Matikan layanan selamanya", "Patch cepat sambil layanan tetap berjalan"] },
            { label: "Pelajaran attack-defense untuk kerja nyata", terima: ["Patch dan ketersediaan harus berjalan bersama"], opsi: ["Keamanan mengalahkan semua layanan", "Serangan adalah satu-satunya keterampilan", "Patch dan ketersediaan harus berjalan bersama"] },
          ],
          "Celah ditemukan di layanan sendiri: {0}; Pelajaran attack-defense untuk kerja nyata: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Patch cepat adalah keterampilan bertahan."],
          "Patch cepat adalah keterampilan bertahan.",
          "Penerapan Attack-Defense tercatat sebagai keputusan tim."
        ),
      ],
      "Serang dan jaga berjalan bersamaan. Ketersediaan layanan ikut dinilai.",
      ["Serang dan jaga berjalan bersamaan", "Ketersediaan layanan ikut dinilai", "Patch cepat adalah keterampilan bertahan"]
    ),
    // Encoding vs Encryption
    sesi(
      "Encoding bukan enkripsi",
      "String berakhiran tanda sama dengan ternyata Base64. Temanmu menyebutnya terenkripsi kuat.",
      "Kamu bisa mengenali bukti Encoding vs Encryption, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Encoding vs Encryption",
          "Tandai baris yang menjadi bukti atau tanda penting Encoding vs Encryption pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Base64 bisa dibalik siapa pun tanpa kunci", "encoding"],
            ["Enkripsi butuh kunci untuk membuka", "enkripsi"],
            ["Base64 melindungi kerahasiaan data", "keliru"],
            ["Hash tidak bisa dibalik ke data asal", "hashing"],
            ["Encoding mengubah bentuk, bukan menyembunyikan", "encoding"],
          ],
          [0, 1, 3, 4],
          ["Pisahkan tanda Encoding vs Encryption dari aktivitas normal di daftar itu.", "Encoding bukan perlindungan kerahasiaan."],
          "Encoding bukan perlindungan kerahasiaan. Baris yang ditandai adalah buktinya.",
          "Bukti Encoding vs Encryption terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Encoding vs Encryption",
          "Encoding berbeda dari enkripsi bagaimana?",
          [
            ["Encoding lebih kuat dari enkripsi", false, "Belum tepat. Kunci membedakan enkripsi."],
            ["Enkripsi tidak butuh kunci", false, "Belum tepat. Kunci membedakan enkripsi."],
            ["Encoding hanya mengubah bentuk tanpa kunci, enkripsi menjaga kerahasiaan dengan kunci", true, "Benar. Encoding bukan perlindungan kerahasiaan."],
          ],
          ["Ingat tujuan Encoding vs Encryption pada konteks di atas.", "Encoding bukan perlindungan kerahasiaan."],
          "Encoding hanya mengubah bentuk tanpa kunci, enkripsi menjaga kerahasiaan dengan kunci.",
          "Keputusan Encoding vs Encryption diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Encoding vs Encryption",
          "Isi keputusan penerapan Encoding vs Encryption untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Data rahasia dikirim aman memakai", terima: ["Enkripsi dengan kunci yang terjaga"], opsi: ["Dibalik urutan hurufnya", "Enkripsi dengan kunci yang terjaga", "Base64 dua kali"] },
            { label: "Mengenali Base64 dari tanda sama dengan membantu", terima: ["Memilih alat dekode yang tepat di tantangan"], opsi: ["Melewati tantangan", "Memilih alat dekode yang tepat di tantangan", "Menganggapnya pasti flag"] },
          ],
          "Data rahasia dikirim aman memakai: {0}; Mengenali Base64 dari tanda sama dengan membantu: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Hash berbeda dari keduanya."],
          "Hash berbeda dari keduanya.",
          "Penerapan Encoding vs Encryption tercatat sebagai keputusan tim."
        ),
      ],
      "Encoding bukan perlindungan kerahasiaan. Kunci membedakan enkripsi.",
      ["Encoding bukan perlindungan kerahasiaan", "Kunci membedakan enkripsi", "Hash berbeda dari keduanya"]
    ),
    // Steganography
    sesi(
      "Steganografi: pesan di gambar",
      "Berkas gambar tantangan tampak biasa, tapi ukurannya jauh lebih besar dari gambar sejenis.",
      "Kamu bisa mengenali bukti Steganography, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Steganography",
          "Tandai baris yang menjadi bukti atau tanda penting Steganography pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Ukuran berkas tidak wajar untuk isinya", "petunjuk stego"],
            ["Data tersembunyi di bit piksel gambar", "steganografi"],
            ["Metadata berkas menyimpan petunjuk", "petunjuk stego"],
            ["Gambar berwarna cerah", "bukan petunjuk"],
            ["Nama berkas yang lucu", "bukan petunjuk"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Steganography dari aktivitas normal di daftar itu.", "Berkas biasa bisa menyimpan pesan."],
          "Berkas biasa bisa menyimpan pesan. Baris yang ditandai adalah buktinya.",
          "Bukti Steganography terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Steganography",
          "Langkah awal memeriksa dugaan steganografi apa?",
          [
            ["Hapus berkasnya", false, "Belum tepat. Metadata dan ukuran adalah petunjuk awal."],
            ["Periksa metadata, ukuran, dan struktur berkas dengan alat analisis", true, "Benar. Berkas biasa bisa menyimpan pesan."],
            ["Ubah warna gambar sampai pesan muncul", false, "Belum tepat. Metadata dan ukuran adalah petunjuk awal."],
          ],
          ["Ingat tujuan Steganography pada konteks di atas.", "Berkas biasa bisa menyimpan pesan."],
          "Periksa metadata, ukuran, dan struktur berkas dengan alat analisis.",
          "Keputusan Steganography diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Steganography",
          "Isi keputusan penerapan Steganography untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Alat analisis berkas membantu melihat", terima: ["Metadata dan data tersembunyi di struktur berkas"], opsi: ["Metadata dan data tersembunyi di struktur berkas", "Isi pikiran pembuat tantangan", "Flag tanpa usaha"] },
            { label: "Steganografi di dunia nyata berarti", terima: ["Data bisa disembunyikan di berkas yang tampak biasa"], opsi: ["Data bisa disembunyikan di berkas yang tampak biasa", "Semua gambar berbahaya", "Enkripsi tidak diperlukan lagi"] },
          ],
          "Alat analisis berkas membantu melihat: {0}; Steganografi di dunia nyata berarti: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Alat analisis membuka struktur berkas."],
          "Alat analisis membuka struktur berkas.",
          "Penerapan Steganography tercatat sebagai keputusan tim."
        ),
      ],
      "Berkas biasa bisa menyimpan pesan. Metadata dan ukuran adalah petunjuk awal.",
      ["Berkas biasa bisa menyimpan pesan", "Metadata dan ukuran adalah petunjuk awal", "Alat analisis membuka struktur berkas"]
    ),
    // Writeup
    sesi(
      "Writeup setelah lomba",
      "Lomba selesai. Kamu menulis writeup tantangan web yang berhasil dipecahkan timmu.",
      "Kamu bisa mengenali bukti Writeup, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Writeup",
          "Tandai baris yang menjadi bukti atau tanda penting Writeup pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Langkah pemecahan dijelaskan runtut", "writeup baik"],
            ["Alat dan alasan tiap langkah disebut", "writeup baik"],
            ["Hanya flag yang dipamerkan tanpa cara", "tidak mendidik"],
            ["Writeup diterbitkan setelah lomba berakhir", "etika writeup"],
            ["Kegagalan dan jalan buntu ikut diceritakan", "writeup jujur"],
          ],
          [0, 1, 3, 4],
          ["Pisahkan tanda Writeup dari aktivitas normal di daftar itu.", "Writeup mengajarkan cara berpikir."],
          "Writeup mengajarkan cara berpikir. Baris yang ditandai adalah buktinya.",
          "Bukti Writeup terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Writeup",
          "Writeup yang baik memberi apa ke pembaca?",
          [
            ["Cara berpikir dan langkah yang bisa dipelajari ulang", true, "Benar. Writeup mengajarkan cara berpikir."],
            ["Hanya bukti kamu menang", false, "Belum tepat. Terbit setelah lomba, bukan di tengah."],
            ["Flag untuk lomba berikutnya", false, "Belum tepat. Terbit setelah lomba, bukan di tengah."],
          ],
          ["Ingat tujuan Writeup pada konteks di atas.", "Writeup mengajarkan cara berpikir."],
          "Cara berpikir dan langkah yang bisa dipelajari ulang.",
          "Keputusan Writeup diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Writeup",
          "Isi keputusan penerapan Writeup untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Writeup diterbitkan kapan", terima: ["Setelah lomba selesai, sesuai aturan panitia"], opsi: ["Di tengah lomba agar tim lain terbantu", "Tidak pernah", "Setelah lomba selesai, sesuai aturan panitia"] },
            { label: "Menulis writeup melatih", terima: ["Dokumentasi dan komunikasi teknis untuk kerja nyata"], opsi: ["Kecepatan mengetik saja", "Menghafal flag", "Dokumentasi dan komunikasi teknis untuk kerja nyata"] },
          ],
          "Writeup diterbitkan kapan: {0}; Menulis writeup melatih: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Dokumentasi adalah keterampilan kerja."],
          "Dokumentasi adalah keterampilan kerja.",
          "Penerapan Writeup tercatat sebagai keputusan tim."
        ),
      ],
      "Writeup mengajarkan cara berpikir. Terbit setelah lomba, bukan di tengah.",
      ["Writeup mengajarkan cara berpikir", "Terbit setelah lomba, bukan di tengah", "Dokumentasi adalah keterampilan kerja"]
    ),
    // Rules
    sesi(
      "Aturan lomba adalah batas",
      "Kamu menemukan celah pada platform penilaian lomba, bukan pada tantangan yang disediakan.",
      "Kamu bisa mengenali bukti Rules, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Rules",
          "Tandai baris yang menjadi bukti atau tanda penting Rules pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Platform penilaian bukan target tantangan", "di luar arena"],
            ["Aturan melarang menyerang infrastruktur lomba", "batas tegas"],
            ["Flag tim lain ditawarkan teman", "curang"],
            ["Melaporkan celah platform ke panitia", "tindakan benar"],
            ["Berbagi flag saat lomba berjalan", "melanggar"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Rules dari aktivitas normal di daftar itu.", "Arena lomba punya batas tegas."],
          "Arena lomba punya batas tegas. Baris yang ditandai adalah buktinya.",
          "Bukti Rules terpetakan untuk langkah berikutnya."
        ),
        urut(
          "Urutkan proses: Rules",
          "Celah di platform lomba ditangani bagaimana?",
          [
            "Baca aturan dan batas target lomba",
            "Pilih tantangan sesuai kekuatan tim",
            "Pecahkan dan catat langkah percobaan",
            "Serahkan flag lewat sistem penilaian",
            "Tulis writeup setelah lomba selesai",
          ],
          ["Mulai dari langkah yang membuat langkah berikutnya aman dan sah.", "Celah di luar target dilaporkan, bukan dipakai."],
          "Celah di luar target dilaporkan, bukan dipakai. Urutan ini menjaga bukti dan izin tetap utuh.",
          "Urutan Rules tersusun dan siap dijalankan."
        ),
        isi(
          "Tantangan: terapkan Rules",
          "Isi keputusan penerapan Rules untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Etika CTF yang sama berlaku di kerja", terima: ["Hanya uji yang diizinkan, laporkan temuan di luar scope"], opsi: ["Ambil keuntungan dari celah siapa pun", "Hanya uji yang diizinkan, laporkan temuan di luar scope", "Serang dulu, izin belakangan"] },
            { label: "Melanggar aturan lomba berakibat", terima: ["Diskualifikasi dan reputasi rusak"], opsi: ["Tidak ada akibat", "Diskualifikasi dan reputasi rusak", "Poin tambahan"] },
          ],
          "Etika CTF yang sama berlaku di kerja: {0}; Melanggar aturan lomba berakibat: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Etika lomba adalah etika kerja."],
          "Etika lomba adalah etika kerja.",
          "Penerapan Rules tercatat sebagai keputusan tim."
        ),
      ],
      "Arena lomba punya batas tegas. Celah di luar target dilaporkan, bukan dipakai.",
      ["Arena lomba punya batas tegas", "Celah di luar target dilaporkan, bukan dipakai", "Etika lomba adalah etika kerja"]
    ),
  ],
  50: [
    // SOC Analyst
    sesi(
      "Hari kerja analis SOC",
      "Lowongan SOC analyst L1 di Jakarta meminta dasar jaringan, log, dan kesediaan shift.",
      "Kamu bisa mengenali bukti SOC Analyst, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: SOC Analyst",
          "Tandai baris yang menjadi bukti atau tanda penting SOC Analyst pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Triase alert dan eskalasi sesuai playbook", "kerja SOC"],
            ["Membaca log identitas dan endpoint", "kerja SOC"],
            ["Merancang arsitektur cloud perusahaan", "bukan L1"],
            ["Handover shift tertulis", "kerja SOC"],
            ["Menulis laporan insiden yang jelas", "kerja SOC"],
          ],
          [0, 1, 3, 4],
          ["Pisahkan tanda SOC Analyst dari aktivitas normal di daftar itu.", "SOC L1 adalah triase dan komunikasi."],
          "SOC L1 adalah triase dan komunikasi. Baris yang ditandai adalah buktinya.",
          "Bukti SOC Analyst terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: SOC Analyst",
          "Persiapan terkuat untuk SOC L1 apa?",
          [
            ["Dasar jaringan dan sistem, membaca log, dan komunikasi tertulis yang rapi", true, "Benar. SOC L1 adalah triase dan komunikasi."],
            ["Menghafal semua alat mahal", false, "Belum tepat. Log adalah bahan kerja harian."],
            ["Menunggu sertifikat termahal dulu", false, "Belum tepat. Log adalah bahan kerja harian."],
          ],
          ["Ingat tujuan SOC Analyst pada konteks di atas.", "SOC L1 adalah triase dan komunikasi."],
          "Dasar jaringan dan sistem, membaca log, dan komunikasi tertulis yang rapi.",
          "Keputusan SOC Analyst diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan SOC Analyst",
          "Isi keputusan penerapan SOC Analyst untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Pengalaman lab yang relevan", terima: ["Menganalisis log dan alert di lab sendiri terdokumentasi"], opsi: ["Klaim tanpa bukti", "Hanya menonton video", "Menganalisis log dan alert di lab sendiri terdokumentasi"] },
            { label: "Kerja shift SOC menuntut", terima: ["Kedisiplinan handover dan ketenangan saat insiden"], opsi: ["Bekerja tanpa catatan", "Mengabaikan SLA", "Kedisiplinan handover dan ketenangan saat insiden"] },
          ],
          "Pengalaman lab yang relevan: {0}; Kerja shift SOC menuntut: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Bukti lab mengalahkan klaim."],
          "Bukti lab mengalahkan klaim.",
          "Penerapan SOC Analyst tercatat sebagai keputusan tim."
        ),
      ],
      "SOC L1 adalah triase dan komunikasi. Log adalah bahan kerja harian.",
      ["SOC L1 adalah triase dan komunikasi", "Log adalah bahan kerja harian", "Bukti lab mengalahkan klaim"]
    ),
    // Security Engineer
    sesi(
      "Security engineer membangun kontrol",
      "Perusahaan e-commerce butuh orang yang memasang dan mengotomatiskan kontrol keamanan di pipeline.",
      "Kamu bisa mengenali bukti Security Engineer, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Security Engineer",
          "Tandai baris yang menjadi bukti atau tanda penting Security Engineer pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Membangun pemindaian secret di pipeline", "kerja engineer"],
            ["Mengotomatiskan pengerasan server", "kerja engineer"],
            ["Triase alert shift malam saja", "bukan fokus utama"],
            ["Merancang segmentasi jaringan bersama tim infra", "kerja engineer"],
            ["Menulis kode dan infrastruktur sebagai kode", "kerja engineer"],
          ],
          [0, 1, 3, 4],
          ["Pisahkan tanda Security Engineer dari aktivitas normal di daftar itu.", "Engineer membangun kontrol yang bekerja."],
          "Engineer membangun kontrol yang bekerja. Baris yang ditandai adalah buktinya.",
          "Bukti Security Engineer terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Security Engineer",
          "Security engineer dibedakan oleh apa?",
          [
            ["Hanya membaca alert", false, "Belum tepat. Otomatisasi adalah senjatanya."],
            ["Hanya menulis kebijakan", false, "Belum tepat. Otomatisasi adalah senjatanya."],
            ["Membangun dan mengotomatiskan kontrol, bukan hanya memantau", true, "Benar. Engineer membangun kontrol yang bekerja."],
          ],
          ["Ingat tujuan Security Engineer pada konteks di atas.", "Engineer membangun kontrol yang bekerja."],
          "Membangun dan mengotomatiskan kontrol, bukan hanya memantau.",
          "Keputusan Security Engineer diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Security Engineer",
          "Isi keputusan penerapan Security Engineer untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Bekal engineer yang kuat", terima: ["Pemrograman, sistem, jaringan, dan cloud"], opsi: ["Hanya pengalaman menjual alat", "Pemrograman, sistem, jaringan, dan cloud", "Hanya sertifikat teori"] },
            { label: "Kontrol yang dibangun engineer harus", terima: ["Terukur, teruji, dan tidak menghalangi bisnis tanpa alasan"], opsi: ["Rahasia dari tim lain", "Terukur, teruji, dan tidak menghalangi bisnis tanpa alasan", "Sebanyak mungkin tanpa prioritas"] },
          ],
          "Bekal engineer yang kuat: {0}; Kontrol yang dibangun engineer harus: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Kode dan sistem adalah fondasi."],
          "Kode dan sistem adalah fondasi.",
          "Penerapan Security Engineer tercatat sebagai keputusan tim."
        ),
      ],
      "Engineer membangun kontrol yang bekerja. Otomatisasi adalah senjatanya.",
      ["Engineer membangun kontrol yang bekerja", "Otomatisasi adalah senjatanya", "Kode dan sistem adalah fondasi"]
    ),
    // Pentester
    sesi(
      "Pentester profesional",
      "Klien meminta pentest, tapi yang dicari bukan sekadar bisa memakai alat pemindai.",
      "Kamu bisa mengenali bukti Pentester, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Pentester",
          "Tandai baris yang menjadi bukti atau tanda penting Pentester pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Metodologi dan scope yang jelas", "pentester pro"],
            ["Laporan risiko yang bisa ditindaklanjuti", "pentester pro"],
            ["Menyerang tanpa izin demi portofolio", "melanggar hukum"],
            ["Memahami aplikasi dan jaringan secara dalam", "pentester pro"],
            ["Etika dan kerahasiaan data klien", "pentester pro"],
          ],
          [0, 1, 3, 4],
          ["Pisahkan tanda Pentester dari aktivitas normal di daftar itu.", "Pentest adalah profesi berizin dan beretika."],
          "Pentest adalah profesi berizin dan beretika. Baris yang ditandai adalah buktinya.",
          "Bukti Pentester terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Pentester",
          "Pentester profesional dinilai dari apa?",
          [
            ["Keberanian menyerang tanpa izin", false, "Belum tepat. Laporan adalah produk utamanya."],
            ["Metodologi, bukti, laporan, dan etika, bukan daftar alat", true, "Benar. Pentest adalah profesi berizin dan beretika."],
            ["Jumlah alat yang pernah dibuka", false, "Belum tepat. Laporan adalah produk utamanya."],
          ],
          ["Ingat tujuan Pentester pada konteks di atas.", "Pentest adalah profesi berizin dan beretika."],
          "Metodologi, bukti, laporan, dan etika, bukan daftar alat.",
          "Keputusan Pentester diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Pentester",
          "Isi keputusan penerapan Pentester untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Portofolio pentester yang sah", terima: ["Lab, CTF, dan writeup tanpa data klien"], opsi: ["Lab, CTF, dan writeup tanpa data klien", "Data hasil bobolan situs nyata", "Klaim membobol perusahaan terkenal"] },
            { label: "Keterampilan pendukung pentester", terima: ["Menulis laporan dan berkomunikasi dengan manajemen"], opsi: ["Menulis laporan dan berkomunikasi dengan manajemen", "Hanya keterampilan teknis", "Menghindari dokumentasi"] },
          ],
          "Portofolio pentester yang sah: {0}; Keterampilan pendukung pentester: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Lab dan CTF membangun portofolio sah."],
          "Lab dan CTF membangun portofolio sah.",
          "Penerapan Pentester tercatat sebagai keputusan tim."
        ),
      ],
      "Pentest adalah profesi berizin dan beretika. Laporan adalah produk utamanya.",
      ["Pentest adalah profesi berizin dan beretika", "Laporan adalah produk utamanya", "Lab dan CTF membangun portofolio sah"]
    ),
    // GRC
    sesi(
      "GRC menjaga kepatuhan",
      "Bank daerah harus membuktikan kepatuhan regulasi dan mengelola risiko teknologi ke direksi.",
      "Kamu bisa mengenali bukti GRC, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: GRC",
          "Tandai baris yang menjadi bukti atau tanda penting GRC pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Memetakan kontrol ke kewajiban regulasi", "kerja GRC"],
            ["Register risiko dengan pemilik dan tenggat", "kerja GRC"],
            ["Triase alert harian", "bukan GRC"],
            ["Audit dan bukti kepatuhan disiapkan", "kerja GRC"],
            ["Kebijakan keamanan ditulis dan ditinjau", "kerja GRC"],
          ],
          [0, 1, 3, 4],
          ["Pisahkan tanda GRC dari aktivitas normal di daftar itu.", "GRC menghubungkan risiko, regulasi, dan bukti."],
          "GRC menghubungkan risiko, regulasi, dan bukti. Baris yang ditandai adalah buktinya.",
          "Bukti GRC terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: GRC",
          "GRC memberi nilai apa ke organisasi?",
          [
            ["Risiko dan kepatuhan terkelola terbukti, bukan sekadar alat terpasang", true, "Benar. GRC menghubungkan risiko, regulasi, dan bukti."],
            ["Alert tertangani lebih cepat", false, "Belum tepat. Kebijakan harus terbukti berjalan."],
            ["Kode lebih cepat ditulis", false, "Belum tepat. Kebijakan harus terbukti berjalan."],
          ],
          ["Ingat tujuan GRC pada konteks di atas.", "GRC menghubungkan risiko, regulasi, dan bukti."],
          "Risiko dan kepatuhan terkelola terbukti, bukan sekadar alat terpasang.",
          "Keputusan GRC diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan GRC",
          "Isi keputusan penerapan GRC untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Bekal GRC yang kuat", terima: ["Pemahaman regulasi, risiko, dan proses bisnis"], opsi: ["Hanya keterampilan menyerang", "Hanya desain grafis", "Pemahaman regulasi, risiko, dan proses bisnis"] },
            { label: "Kebijakan tanpa bukti pelaksanaan", terima: ["Tidak lulus audit dan tidak mengurangi risiko"], opsi: ["Cukup untuk kepatuhan", "Lebih baik dari kontrol nyata", "Tidak lulus audit dan tidak mengurangi risiko"] },
          ],
          "Bekal GRC yang kuat: {0}; Kebijakan tanpa bukti pelaksanaan: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Komunikasi ke direksi adalah senjatanya."],
          "Komunikasi ke direksi adalah senjatanya.",
          "Penerapan GRC tercatat sebagai keputusan tim."
        ),
      ],
      "GRC menghubungkan risiko, regulasi, dan bukti. Kebijakan harus terbukti berjalan.",
      ["GRC menghubungkan risiko, regulasi, dan bukti", "Kebijakan harus terbukti berjalan", "Komunikasi ke direksi adalah senjatanya"]
    ),
    // Home Lab
    sesi(
      "Home lab yang aman dan murah",
      "Kamu ingin berlatih di rumah dengan laptop lama tanpa mengganggu jaringan keluarga.",
      "Kamu bisa mengenali bukti Home Lab, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Home Lab",
          "Tandai baris yang menjadi bukti atau tanda penting Home Lab pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Mesin virtual terisolasi untuk lab", "lab aman"],
            ["Jaringan lab terpisah dari jaringan rumah", "lab aman"],
            ["Menyerang Wi-Fi tetangga untuk latihan", "ilegal"],
            ["Snapshot sebelum eksperimen berisiko", "lab aman"],
            ["Catatan hasil lab ditulis rapi", "lab berguna"],
          ],
          [0, 1, 3, 4],
          ["Pisahkan tanda Home Lab dari aktivitas normal di daftar itu.", "Lab terisolasi melindungi rumah dan tetangga."],
          "Lab terisolasi melindungi rumah dan tetangga. Baris yang ditandai adalah buktinya.",
          "Bukti Home Lab terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Home Lab",
          "Home lab yang baik dibangun bagaimana?",
          [
            ["Memakai jaringan tetangga sebagai target", false, "Belum tepat. Target latihan harus sah."],
            ["Tanpa catatan apa pun", false, "Belum tepat. Target latihan harus sah."],
            ["Terisolasi, terdokumentasi, dan targetnya milik sendiri atau disediakan untuk latihan", true, "Benar. Lab terisolasi melindungi rumah dan tetangga."],
          ],
          ["Ingat tujuan Home Lab pada konteks di atas.", "Lab terisolasi melindungi rumah dan tetangga."],
          "Terisolasi, terdokumentasi, dan targetnya milik sendiri atau disediakan untuk latihan.",
          "Keputusan Home Lab diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Home Lab",
          "Isi keputusan penerapan Home Lab untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Lab murah bisa dimulai dengan", terima: ["Mesin virtual dan tantangan legal gratis"], opsi: ["Alat bajakan", "Mesin virtual dan tantangan legal gratis", "Server mahal wajib"] },
            { label: "Dokumentasi lab berguna untuk", terima: ["Portofolio dan mengingat pelajaran"], opsi: ["Menghabiskan waktu saja", "Portofolio dan mengingat pelajaran", "Tidak ada gunanya"] },
          ],
          "Lab murah bisa dimulai dengan: {0}; Dokumentasi lab berguna untuk: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Catatan lab menjadi portofolio."],
          "Catatan lab menjadi portofolio.",
          "Penerapan Home Lab tercatat sebagai keputusan tim."
        ),
      ],
      "Lab terisolasi melindungi rumah dan tetangga. Target latihan harus sah.",
      ["Lab terisolasi melindungi rumah dan tetangga", "Target latihan harus sah", "Catatan lab menjadi portofolio"]
    ),
    // Portfolio
    sesi(
      "Portofolio yang membuktikan",
      "Rekruter melihat ratusan CV berisi daftar alat. Portofoliomu harus membuktikan kemampuan.",
      "Kamu bisa mengenali bukti Portfolio, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Portfolio",
          "Tandai baris yang menjadi bukti atau tanda penting Portfolio pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Writeup lab dan CTF dengan langkah jelas", "bukti kemampuan"],
            ["Proyek kecil yang selesai dan terdokumentasi", "bukti kemampuan"],
            ["Daftar 50 alat tanpa bukti pakai", "klaim kosong"],
            ["Repositori rapi dengan README yang jelas", "bukti kemampuan"],
            ["Sertifikat kursus tanpa praktik", "bukti lemah"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Portfolio dari aktivitas normal di daftar itu.", "Bukti mengalahkan klaim."],
          "Bukti mengalahkan klaim. Baris yang ditandai adalah buktinya.",
          "Bukti Portfolio terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Portfolio",
          "Portofolio pemula yang kuat berisi apa?",
          [
            ["Klaim membobol tanpa izin", false, "Belum tepat. Proyek selesai lebih kuat dari daftar alat."],
            ["Bukti kerja nyata: proyek, writeup, dan penjelasan cara berpikir", true, "Benar. Bukti mengalahkan klaim."],
            ["Daftar alat terpanjang", false, "Belum tepat. Proyek selesai lebih kuat dari daftar alat."],
          ],
          ["Ingat tujuan Portfolio pada konteks di atas.", "Bukti mengalahkan klaim."],
          "Bukti kerja nyata: proyek, writeup, dan penjelasan cara berpikir.",
          "Keputusan Portfolio diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Portfolio",
          "Isi keputusan penerapan Portfolio untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Satu proyek selesai yang terdokumentasi", terima: ["Mengalahkan sepuluh proyek terbengkalai"], opsi: ["Mengalahkan sepuluh proyek terbengkalai", "Kalah dari daftar alat", "Tidak dilihat rekruter"] },
            { label: "Portofolio diperbarui", terima: ["Berkala mengikuti keterampilan terbaru"], opsi: ["Berkala mengikuti keterampilan terbaru", "Sekali seumur hidup", "Hanya saat melamar"] },
          ],
          "Satu proyek selesai yang terdokumentasi: {0}; Portofolio diperbarui: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Cara berpikir adalah yang dinilai."],
          "Cara berpikir adalah yang dinilai.",
          "Penerapan Portfolio tercatat sebagai keputusan tim."
        ),
      ],
      "Bukti mengalahkan klaim. Proyek selesai lebih kuat dari daftar alat.",
      ["Bukti mengalahkan klaim", "Proyek selesai lebih kuat dari daftar alat", "Cara berpikir adalah yang dinilai"]
    ),
    // Certification Path
    sesi(
      "Jalur sertifikasi yang masuk akal",
      "Kamu pemula dengan dana terbatas, bingung memilih sertifikasi keamanan pertama.",
      "Kamu bisa mengenali bukti Certification Path, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Certification Path",
          "Tandai baris yang menjadi bukti atau tanda penting Certification Path pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Sertifikasi dasar sesuai peran target", "jalur masuk akal"],
            ["Belajar fondasi sebelum ujian mahal", "jalur masuk akal"],
            ["Sertifikasi termahal dulu tanpa pengalaman", "tidak masuk akal"],
            ["Sertifikasi praktik untuk peran teknis", "sesuai peran"],
            ["Mengumpulkan sertifikat tanpa praktik", "lemah"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Certification Path dari aktivitas normal di daftar itu.", "Sertifikasi mengikuti peran dan fondasi."],
          "Sertifikasi mengikuti peran dan fondasi. Baris yang ditandai adalah buktinya.",
          "Bukti Certification Path terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Certification Path",
          "Sertifikasi dipilih berdasarkan apa?",
          [
            ["Peran target, fondasi yang sudah dimiliki, dan dana yang realistis", true, "Benar. Sertifikasi mengikuti peran dan fondasi."],
            ["Yang paling mahal dan terkenal", false, "Belum tepat. Praktik menguatkan sertifikat."],
            ["Yang paling banyak dikumpulkan", false, "Belum tepat. Praktik menguatkan sertifikat."],
          ],
          ["Ingat tujuan Certification Path pada konteks di atas.", "Sertifikasi mengikuti peran dan fondasi."],
          "Peran target, fondasi yang sudah dimiliki, dan dana yang realistis.",
          "Keputusan Certification Path diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Certification Path",
          "Isi keputusan penerapan Certification Path untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Sertifikasi tanpa praktik", terima: ["Kalah dari pengalaman lab yang terdokumentasi"], opsi: ["Menjamin diterima kerja", "Menggantikan fondasi", "Kalah dari pengalaman lab yang terdokumentasi"] },
            { label: "Urutan belajar yang sehat", terima: ["Fondasi, praktik lab, lalu sertifikasi penguat"], opsi: ["Ujian dulu, belajar belakangan", "Sertifikasi saja cukup", "Fondasi, praktik lab, lalu sertifikasi penguat"] },
          ],
          "Sertifikasi tanpa praktik: {0}; Urutan belajar yang sehat: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Dana terbatas memilih yang relevan."],
          "Dana terbatas memilih yang relevan.",
          "Penerapan Certification Path tercatat sebagai keputusan tim."
        ),
      ],
      "Sertifikasi mengikuti peran dan fondasi. Praktik menguatkan sertifikat.",
      ["Sertifikasi mengikuti peran dan fondasi", "Praktik menguatkan sertifikat", "Dana terbatas memilih yang relevan"]
    ),
    // Continuous Learning
    sesi(
      "Belajar terus tanpa burnout",
      "Bidang keamanan berubah cepat. Kamu menyusun ritme belajar mingguan yang berkelanjutan.",
      "Kamu bisa mengenali bukti Continuous Learning, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Continuous Learning",
          "Tandai baris yang menjadi bukti atau tanda penting Continuous Learning pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Jadwal belajar kecil tapi konsisten", "ritme sehat"],
            ["Satu topik didalami sampai praktik", "ritme sehat"],
            ["Belajar 14 jam sehari tanpa istirahat", "burnout"],
            ["Komunitas dan mentor untuk bertanya", "dukungan belajar"],
            ["Catatan pelajaran ditinjau berkala", "ritme sehat"],
          ],
          [0, 1, 3, 4],
          ["Pisahkan tanda Continuous Learning dari aktivitas normal di daftar itu.", "Konsistensi mengalahkan maraton."],
          "Konsistensi mengalahkan maraton. Baris yang ditandai adalah buktinya.",
          "Bukti Continuous Learning terpetakan untuk langkah berikutnya."
        ),
        urut(
          "Urutkan proses: Continuous Learning",
          "Belajar berkelanjutan yang realistis seperti apa?",
          [
            "Tentukan peran target dan fondasi yang dibutuhkan",
            "Bangun home lab legal dan berlatih rutin",
            "Dokumentasikan proyek dan writeup sebagai portofolio",
            "Ambil sertifikasi penguat sesuai peran",
            "Lamar, evaluasi, dan terus belajar konsisten",
          ],
          ["Mulai dari langkah yang membuat langkah berikutnya aman dan sah.", "Praktik mengubah tahu menjadi bisa."],
          "Praktik mengubah tahu menjadi bisa. Urutan ini menjaga bukti dan izin tetap utuh.",
          "Urutan Continuous Learning tersusun dan siap dijalankan."
        ),
        isi(
          "Tantangan: terapkan Continuous Learning",
          "Isi keputusan penerapan Continuous Learning untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Sumber belajar dipilih", terima: ["Resmi dan tepercaya, lalu dipraktikkan di lab"], opsi: ["Tanpa praktik sama sekali", "Resmi dan tepercaya, lalu dipraktikkan di lab", "Rumor media sosial saja"] },
            { label: "Kemajuan diukur dengan", terima: ["Bukti praktik dan proyek yang bertambah"], opsi: ["Perbandingan dengan orang lain terus-menerus", "Bukti praktik dan proyek yang bertambah", "Jumlah video ditonton saja"] },
          ],
          "Sumber belajar dipilih: {0}; Kemajuan diukur dengan: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Istirahat bagian dari belajar."],
          "Istirahat bagian dari belajar.",
          "Penerapan Continuous Learning tercatat sebagai keputusan tim."
        ),
      ],
      "Konsistensi mengalahkan maraton. Praktik mengubah tahu menjadi bisa.",
      ["Konsistensi mengalahkan maraton", "Praktik mengubah tahu menjadi bisa", "Istirahat bagian dari belajar"]
    ),
  ],
}
