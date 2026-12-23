import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai, term, urut } from "./practice-build"

/* Praktik Keamanan Siber course 65-66 (16 lesson): Memory Forensics dan Cloud Incident Response. Defensif lab legal. */

export const PRACTICE_CYBER_AG: Record<number, PracticeSession[]> = {
  65: [
    sesi(
      "RAM capture sebelum shutdown",
      "Laptop keuangan diduga terkompromi dan masih menyala dengan koneksi asing aktif. Teknisi berniat mematikan laptop lalu mencitrakan disknya besok.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: RAM capture sebelum shutdown",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Rencana mematikan laptop sebelum capture RAM", "bukti volatile hilang selamanya"],
            ["Koneksi asing masih aktif di memori", "bukti jaringan hanya di RAM"],
            ["Citra disk direncanakan setelah RAM", "urutan volatilitas yang benar"],
            ["Hash citra RAM belum direncanakan", "integritas bukti tidak terjaga"],
            ["Alat capture dari media eksternal tepercaya", "meminimalkan jejak di sistem target"],
          ],
          [0, 1, 3],
          ["Yang paling volatile diambil paling dulu.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "RAM capture menyelamatkan proses, koneksi, dan artefak volatile sebelum hilang; urutan volatilitas dan hash menjaga nilainya sebagai bukti.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: RAM capture sebelum shutdown",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Capture RAM dulu dengan alat tepercaya, hash hasilnya, baru citra disk dan isolasi jaringan terukur", true, "Benar. RAM capture menyelamatkan proses, koneksi, dan artefak volatile sebelum hilang; urutan volatilitas dan hash menjaga nilainya sebagai bukti."],
            ["Matikan laptop agar serangan berhenti", false, "Belum tepat. Proses, koneksi, dan kunci di RAM hilang bersama bukti terpenting"],
            ["Tunggu besok saat tim lengkap", false, "Belum tepat. Memori berubah tiap detik, bukti menyusut"],
          ],
          ["Yang paling volatile diambil paling dulu.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "RAM capture menyelamatkan proses, koneksi, dan artefak volatile sebelum hilang; urutan volatilitas dan hash menjaga nilainya sebagai bukti.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan RAM capture sebelum shutdown",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Urutan bukti", terima: ["RAM dulu, lalu disk, sesuai volatilitas"], opsi: ["RAM dulu, lalu disk, sesuai volatilitas", "Disk dulu, RAM kapan-kapan"] },
            { label: "Integritas", terima: ["Hash citra dan catat rantai penguasaan"], opsi: ["Hash citra dan catat rantai penguasaan", "Citra tanpa hash dan catatan"] },
          ],
          "Urutan bukti: {0}. Integritas: {1}.",
          ["Yang paling volatile diambil paling dulu.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "RAM capture menyelamatkan proses, koneksi, dan artefak volatile sebelum hilang; urutan volatilitas dan hash menjaga nilainya sebagai bukti.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "RAM capture menyelamatkan proses, koneksi, dan artefak volatile sebelum hilang; urutan volatilitas dan hash menjaga nilainya sebagai bukti.",
      ["RAM sebelum shutdown", "Alat tepercaya eksternal", "Hash dan rantai penguasaan"]
    ),
    sesi(
      "Pohon proses Word melahirkan PowerShell",
      "Citra RAM menunjukkan winword.exe melahirkan powershell.exe ter-encode, yang melahirkan svch0st.exe dari folder Temp pengguna.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Pohon proses Word melahirkan PowerShell",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Word melahirkan PowerShell ter-encode", "induk tidak wajar untuk shell"],
            ["svch0st.exe dari folder Temp", "nama mirip sistem, lokasi asing"],
            ["explorer.exe melahirkan aplikasi pengguna", "hubungan induk normal"],
            ["PID dan waktu mulai tercatat", "bahan timeline tersedia"],
            ["PowerShell tanpa jendela terlihat pengguna", "eksekusi tersembunyi"],
          ],
          [0, 1, 4],
          ["Siapa melahirkan siapa bercerita banyak.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Process tree menunjukkan siapa melahirkan siapa; induk tidak wajar dan jalur asing adalah prioritas penyelidikan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Pohon proses Word melahirkan PowerShell",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Telusuri rantai induk-anak yang tidak wajar itu sebagai prioritas, kaitkan dengan berkas dokumen pembukanya", true, "Benar. Process tree menunjukkan siapa melahirkan siapa; induk tidak wajar dan jalur asing adalah prioritas penyelidikan."],
            ["Fokus proses pemakaian CPU tertinggi saja", false, "Belum tepat. Induk tidak wajar lebih bercerita daripada beban CPU"],
            ["Hapus svch0st.exe langsung dari citra", false, "Belum tepat. Citra adalah bukti, analisis tidak mengubahnya"],
          ],
          ["Siapa melahirkan siapa bercerita banyak.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Process tree menunjukkan siapa melahirkan siapa; induk tidak wajar dan jalur asing adalah prioritas penyelidikan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Pohon proses Word melahirkan PowerShell",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Prioritas analisis", terima: ["Rantai Word PowerShell proses Temp"], opsi: ["Rantai Word PowerShell proses Temp", "Proses sistem bertanda tangan normal"] },
            { label: "Kaitan dokumen", terima: ["Dokumen yang dibuka Word diidentifikasi"], opsi: ["Dokumen yang dibuka Word diidentifikasi", "Dokumen pembuka diabaikan"] },
          ],
          "Prioritas analisis: {0}. Kaitan dokumen: {1}.",
          ["Siapa melahirkan siapa bercerita banyak.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Process tree menunjukkan siapa melahirkan siapa; induk tidak wajar dan jalur asing adalah prioritas penyelidikan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Process tree menunjukkan siapa melahirkan siapa; induk tidak wajar dan jalur asing adalah prioritas penyelidikan.",
      ["Baca hubungan induk anak", "Induk tidak wajar prioritas", "Jalur asing mencurigakan"]
    ),
    sesi(
      "Kode tersuntik di proses sah",
      "Analisis memori menemukan wilayah memori executable di dalam proses browser sah yang tidak terhubung berkas di disk, dengan thread mulai dari wilayah itu.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Kode tersuntik di proses sah",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Wilayah executable tanpa berkas pendukung", "ciri kode tersuntik"],
            ["Thread mulai dari wilayah asing itu", "eksekusi aktif dari injeksi"],
            ["Proses browser bertanda tangan sah", "wadah sah yang disalahgunakan"],
            ["Modul sah browser terpetakan dari disk", "bagian normal proses"],
            ["Koneksi asing berasal dari proses browser", "aktivitas jahat menyamar proses tepercaya"],
          ],
          [0, 1, 4],
          ["Proses sah bisa jadi wadah kode jahat.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Injected code membuat aktivitas jahat tampak berasal dari proses tepercaya; wilayah memori tanpa berkas pendukung adalah petunjuknya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Kode tersuntik di proses sah",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Ekstrak dan analisis wilayah tersuntik, kaitkan koneksi dan thread-nya, jangan percaya nama proses wadahnya", true, "Benar. Injected code membuat aktivitas jahat tampak berasal dari proses tepercaya; wilayah memori tanpa berkas pendukung adalah petunjuknya."],
            ["Nyatakan browser bersih karena bertanda tangan", false, "Belum tepat. Tanda tangan membuktikan berkas, bukan isi memori saat berjalan"],
            ["Tutup browser dan anggap selesai", false, "Belum tepat. Bukti injeksi dan jalur masuknya belum dipahami"],
          ],
          ["Proses sah bisa jadi wadah kode jahat.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Injected code membuat aktivitas jahat tampak berasal dari proses tepercaya; wilayah memori tanpa berkas pendukung adalah petunjuknya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Kode tersuntik di proses sah",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Bukti injeksi", terima: ["Wilayah executable tanpa berkas dan thread asing"], opsi: ["Wilayah executable tanpa berkas dan thread asing", "Nama proses yang terlihat sah"] },
            { label: "Tindak lanjut", terima: ["Ekstrak wilayah, analisis, cari jalur injeksinya"], opsi: ["Ekstrak wilayah, analisis, cari jalur injeksinya", "Hapus proses tanpa analisis"] },
          ],
          "Bukti injeksi: {0}. Tindak lanjut: {1}.",
          ["Proses sah bisa jadi wadah kode jahat.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Injected code membuat aktivitas jahat tampak berasal dari proses tepercaya; wilayah memori tanpa berkas pendukung adalah petunjuknya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Injected code membuat aktivitas jahat tampak berasal dari proses tepercaya; wilayah memori tanpa berkas pendukung adalah petunjuknya.",
      ["Executable tanpa berkas", "Thread dari wilayah asing", "Jangan percaya nama wadah"]
    ),
    sesi(
      "Artefak jaringan di RAM",
      "Dari citra RAM server aplikasi, analis menemukan soket aktif ke IP asing dan sisa koneksi tertutup yang proses pemiliknya sudah berakhir.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Artefak jaringan di RAM",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Soket aktif ke IP asing dari proses asing", "kanal kendali yang sedang hidup"],
            ["Sisa koneksi tertutup proses sudah berakhir", "artefak yang hanya ada di RAM"],
            ["Koneksi database internal yang dikenal", "lalu lintas aplikasi normal"],
            ["Port mendengarkan tidak dikenal", "pintu belakang yang mungkin"],
            ["Tabel koneksi kernel belum dibersihkan", "sumber artefak jaringan memori"],
          ],
          [0, 1, 3],
          ["Koneksi yang sudah tutup masih bercerita di RAM.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Network artifact di RAM mengaitkan koneksi aktif maupun sisa tertutup ke proses pemiliknya, bukti yang tidak ada di disk.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Artefak jaringan di RAM",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Petakan soket, port mendengarkan, dan sisa koneksi ke proses pemiliknya, lalu cari IP sama di log jaringan", true, "Benar. Network artifact di RAM mengaitkan koneksi aktif maupun sisa tertutup ke proses pemiliknya, bukti yang tidak ada di disk."],
            ["Abaikan koneksi tertutup karena sudah berakhir", false, "Belum tepat. Sisa koneksi membuktikan komunikasi yang sudah terjadi"],
            ["Fokus log firewall saja", false, "Belum tepat. Artefak RAM mengaitkan koneksi ke prosesnya"],
          ],
          ["Koneksi yang sudah tutup masih bercerita di RAM.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Network artifact di RAM mengaitkan koneksi aktif maupun sisa tertutup ke proses pemiliknya, bukti yang tidak ada di disk.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Artefak jaringan di RAM",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pemetaan", terima: ["Koneksi dikaitkan proses, PID, dan waktu"], opsi: ["Koneksi dikaitkan proses, PID, dan waktu", "Daftar IP tanpa pemilik proses"] },
            { label: "Korelasi", terima: ["IP asing dicari di log jaringan dan host lain"], opsi: ["IP asing dicari di log jaringan dan host lain", "Berhenti di satu citra RAM"] },
          ],
          "Pemetaan: {0}. Korelasi: {1}.",
          ["Koneksi yang sudah tutup masih bercerita di RAM.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Network artifact di RAM mengaitkan koneksi aktif maupun sisa tertutup ke proses pemiliknya, bukti yang tidak ada di disk.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Network artifact di RAM mengaitkan koneksi aktif maupun sisa tertutup ke proses pemiliknya, bukti yang tidak ada di disk.",
      ["Soket aktif dan sisa tertutup", "Kaitkan ke proses pemilik", "Korelasi log jaringan"]
    ),
    sesi(
      "Registry hive dari memori",
      "Citra RAM workstation menunjukkan kunci Run registry berisi program dari folder pengguna yang tidak dikenal, dan riwayat eksekusi program itu berkali-kali.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Registry hive dari memori",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Kunci Run menunjuk program folder pengguna", "persistensi tidak wajar"],
            ["Riwayat eksekusi berkali-kali tercatat", "program benar-benar berjalan"],
            ["Kunci Run aplikasi resmi bertanda tangan", "persistensi sah yang dikenal"],
            ["Hive dimuat kernel saat capture", "salinan registry hidup tersedia"],
            ["Program Run tidak ada di inventaris perangkat lunak", "tidak dikenal organisasi"],
          ],
          [0, 1, 4],
          ["Persistensi menunjukkan niat bertahan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Registry hive di memori menyimpan persistensi dan riwayat eksekusi yang menunjukkan cara malware bertahan dan berjalan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Registry hive dari memori",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Periksa kunci persistensi dan riwayat eksekusi dari hive memori, kaitkan programnya dengan artefak lain", true, "Benar. Registry hive di memori menyimpan persistensi dan riwayat eksekusi yang menunjukkan cara malware bertahan dan berjalan."],
            ["Hapus kunci Run dari citra agar bersih", false, "Belum tepat. Citra bukti tidak diubah, perbaikan di sistem hidup terpisah"],
            ["Abaikan karena programnya kecil", false, "Belum tepat. Persistensi kecil tetap pintu masuk berulang"],
          ],
          ["Persistensi menunjukkan niat bertahan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Registry hive di memori menyimpan persistensi dan riwayat eksekusi yang menunjukkan cara malware bertahan dan berjalan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Registry hive dari memori",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Fokus hive", terima: ["Persistensi, riwayat eksekusi, konfigurasi"], opsi: ["Persistensi, riwayat eksekusi, konfigurasi", "Hanya nama pengguna terakhir"] },
            { label: "Kaitan", terima: ["Program persistensi dikaitkan proses dan koneksi"], opsi: ["Program persistensi dikaitkan proses dan koneksi", "Kunci Run dinilai sendirian"] },
          ],
          "Fokus hive: {0}. Kaitan: {1}.",
          ["Persistensi menunjukkan niat bertahan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Registry hive di memori menyimpan persistensi dan riwayat eksekusi yang menunjukkan cara malware bertahan dan berjalan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Registry hive di memori menyimpan persistensi dan riwayat eksekusi yang menunjukkan cara malware bertahan dan berjalan.",
      ["Periksa kunci persistensi", "Riwayat eksekusi pendukung", "Kaitkan artefak lain"]
    ),
    sesi(
      "Timeline forensik memori",
      "Analis punya waktu mulai proses, koneksi dibuka, berkas dibuat, dan login pengguna dari citra RAM, tetapi jam sistem target ternyata meleset 7 menit dari waktu sebenarnya.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Timeline forensik memori",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Jam target meleset 7 menit", "timeline harus dikoreksi offset-nya"],
            ["Peristiwa dari banyak artefak belum diurutkan", "cerita insiden belum koheren"],
            ["Waktu capture tercatat dengan zona waktu", "jangkar waktu yang jelas"],
            ["Login pengguna sebelum proses asing mulai", "urutan sebab yang mungkin"],
            ["Sumber waktu tiap artefak tidak dicatat", "kualitas tiap cap waktu tidak dinilai"],
          ],
          [0, 1, 4],
          ["Urutan salah membuat sebab terbalik.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Timeline yang koheren butuh koreksi offset dan sumber waktu yang jelas agar urutan sebab tidak terbalik.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Timeline forensik memori",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Susun timeline terkoreksi offset jam, catat sumber dan zona waktu tiap peristiwa, baru tarik urutan sebab", true, "Benar. Timeline yang koheren butuh koreksi offset dan sumber waktu yang jelas agar urutan sebab tidak terbalik."],
            ["Urutkan apa adanya tanpa koreksi jam", false, "Belum tepat. Urutan sebab bisa terbalik karena offset"],
            ["Buang artefak yang waktunya tidak pasti", false, "Belum tepat. Tandai ketidakpastiannya, tetap berguna dengan catatan"],
          ],
          ["Urutan salah membuat sebab terbalik.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Timeline yang koheren butuh koreksi offset dan sumber waktu yang jelas agar urutan sebab tidak terbalik.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Timeline forensik memori",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Koreksi waktu", terima: ["Offset jam target dihitung dan diterapkan"], opsi: ["Offset jam target dihitung dan diterapkan", "Cap waktu diterima mentah"] },
            { label: "Penyajian", terima: ["Urutan peristiwa dengan sumber dan ketidakpastian"], opsi: ["Urutan peristiwa dengan sumber dan ketidakpastian", "Daftar waktu tanpa konteks"] },
          ],
          "Koreksi waktu: {0}. Penyajian: {1}.",
          ["Urutan salah membuat sebab terbalik.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Timeline yang koheren butuh koreksi offset dan sumber waktu yang jelas agar urutan sebab tidak terbalik.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Timeline yang koheren butuh koreksi offset dan sumber waktu yang jelas agar urutan sebab tidak terbalik.",
      ["Koreksi offset jam", "Catat sumber waktu", "Tandai ketidakpastian"]
    ),
    sesi(
      "Volatility menganalisis citra RAM",
      "Analis junior menjalankan plugin Volatility acak tanpa memastikan profil sistem citra dan menyimpan keluaran tanpa mencatat perintahnya.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        term(
          "Jalankan di terminal: Volatility pstree",
          "Analisis citra RAM lab dengan Volatility. Ketik perintah vol membaca citra.raw dengan plugin windows.pstree.",
          "Citra lab: citra.raw. Tugas: vol -f citra.raw windows.pstree",
          ["vol.*-f\\s+citra\\.raw.*windows\\.pstree", "volatility.*pstree"],
          ["Plugin pohon proses Windows di Volatility 3 adalah windows.pstree.", "vol -f citra.raw windows.pstree"],
          "Pohon proses dari citra RAM tampil untuk dibaca hubungan induk-anaknya.",
          "Terminal menampilkan pohon proses citra lab.",
          [["strings\\s+citra\\.raw", "Strings mentah tidak memberi struktur pohon proses."]]
        ),
        pilih(
          "Keputusan: Volatility menganalisis citra RAM",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Kenali sistem citra, pilih plugin sesuai pertanyaan, catat perintah dan keluaran, verifikasi hash dulu", true, "Benar. Volatility kuat bila dipakai terarah: kenali citra, plugin sesuai pertanyaan, dan catat agar bisa diulang."],
            ["Jalankan semua plugin lalu baca yang menarik", false, "Belum tepat. Tanpa pertanyaan, keluaran menenggelamkan temuan"],
            ["Ubah citra agar plugin cocok", false, "Belum tepat. Citra bukti tidak pernah diubah"],
          ],
          ["Alat bagus tetap butuh pertanyaan jelas.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Volatility kuat bila dipakai terarah: kenali citra, plugin sesuai pertanyaan, dan catat agar bisa diulang.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Volatility menganalisis citra RAM",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Awal analisis", terima: ["Identifikasi sistem dan verifikasi hash citra"], opsi: ["Identifikasi sistem dan verifikasi hash citra", "Langsung plugin acak"] },
            { label: "Pencatatan", terima: ["Perintah, versi alat, dan keluaran tersimpan"], opsi: ["Perintah, versi alat, dan keluaran tersimpan", "Hanya kesimpulan akhir"] },
          ],
          "Awal analisis: {0}. Pencatatan: {1}.",
          ["Alat bagus tetap butuh pertanyaan jelas.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Volatility kuat bila dipakai terarah: kenali citra, plugin sesuai pertanyaan, dan catat agar bisa diulang.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Volatility kuat bila dipakai terarah: kenali citra, plugin sesuai pertanyaan, dan catat agar bisa diulang.",
      ["Kenali sistem citra", "Plugin sesuai pertanyaan", "Catat perintah dan hash"]
    ),
    sesi(
      "Laporan forensik memori",
      "Laporan analis mencampur fakta teramati, dugaan pelaku, dan rekomendasi dalam satu paragraf, tanpa menyebut metode dan batasan citra yang diambil terlambat.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Laporan forensik memori",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Fakta dan dugaan tercampur", "pembaca tidak bisa menilai kepastian"],
            ["Metode dan alat tidak disebut", "hasil tidak bisa diverifikasi ulang"],
            ["Hash citra dan rantai penguasaan terlampir", "integritas bukti jelas"],
            ["Batasan capture terlambat tidak disebut", "kesimpulan terlihat lebih pasti dari bukti"],
            ["Rekomendasi terpisah dari temuan", "struktur yang benar sebagian"],
          ],
          [0, 1, 3],
          ["Kepastian harus sebanding bukti.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Reporting forensik memisahkan fakta, penafsiran, dan rekomendasi lengkap dengan metode dan batasan agar bisa diverifikasi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Laporan forensik memori",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Pisahkan fakta, penafsiran, dan rekomendasi, sertakan metode, hash, dan batasan analisis", true, "Benar. Reporting forensik memisahkan fakta, penafsiran, dan rekomendasi lengkap dengan metode dan batasan agar bisa diverifikasi."],
            ["Tulis dugaan pelaku sebagai fakta agar tegas", false, "Belum tepat. Ketegasan palsu merusak kredibilitas laporan"],
            ["Sembunyikan batasan agar laporan meyakinkan", false, "Belum tepat. Batasan yang jujur justru menguatkan kesimpulan"],
          ],
          ["Kepastian harus sebanding bukti.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Reporting forensik memisahkan fakta, penafsiran, dan rekomendasi lengkap dengan metode dan batasan agar bisa diverifikasi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Laporan forensik memori",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Struktur laporan", terima: ["Fakta, penafsiran, rekomendasi terpisah"], opsi: ["Fakta, penafsiran, rekomendasi terpisah", "Semua tercampur satu narasi"] },
            { label: "Batasan", terima: ["Capture terlambat dan celah bukti disebut jujur"], opsi: ["Capture terlambat dan celah bukti disebut jujur", "Batasan disembunyikan"] },
          ],
          "Struktur laporan: {0}. Batasan: {1}.",
          ["Kepastian harus sebanding bukti.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Reporting forensik memisahkan fakta, penafsiran, dan rekomendasi lengkap dengan metode dan batasan agar bisa diverifikasi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Reporting forensik memisahkan fakta, penafsiran, dan rekomendasi lengkap dengan metode dan batasan agar bisa diverifikasi.",
      ["Pisahkan fakta dan tafsir", "Sertakan metode dan hash", "Jujur soal batasan"]
    ),
  ],
  66: [
    sesi(
      "Tanggung jawab bersama IR cloud",
      "Insiden bucket publik di cloud membuat manajemen menyalahkan penyedia cloud sepenuhnya. Konfigurasi bucket ternyata diatur tim sendiri dan kunci akses bocor dari repositori perusahaan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Tanggung jawab bersama IR cloud",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Bucket publik diatur tim sendiri", "tanggung jawab pelanggan"],
            ["Kunci akses bocor dari repo perusahaan", "kredensial pelanggan yang bocor"],
            ["Infrastruktur fisik penyedia aman", "bagian penyedia berjalan"],
            ["Tidak ada kontak eskalasi ke penyedia", "jalur bantuan belum disiapkan"],
            ["Log audit cloud aktif", "bukti tindakan tersedia"],
          ],
          [0, 1, 3],
          ["Di cloud bukan berarti lepas tangan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Shared responsibility IR: penyedia mengamankan cloud-nya, pelanggan mengamankan yang ditaruh di dalamnya, termasuk konfigurasi dan kredensial.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Tanggung jawab bersama IR cloud",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Akui bagian pelanggan: perbaiki konfigurasi dan kredensial, libatkan penyedia lewat jalur dukungan untuk bagian mereka", true, "Benar. Shared responsibility IR: penyedia mengamankan cloud-nya, pelanggan mengamankan yang ditaruh di dalamnya, termasuk konfigurasi dan kredensial."],
            ["Tuntut penyedia memperbaiki bucket perusahaan", false, "Belum tepat. Konfigurasi di dalam cloud adalah tanggung jawab pelanggan"],
            ["Sembunyikan insiden dari manajemen", false, "Belum tepat. Pembagian tanggung jawab harus jelas untuk perbaikan"],
          ],
          ["Di cloud bukan berarti lepas tangan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Shared responsibility IR: penyedia mengamankan cloud-nya, pelanggan mengamankan yang ditaruh di dalamnya, termasuk konfigurasi dan kredensial.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Tanggung jawab bersama IR cloud",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Bagian pelanggan", terima: ["Konfigurasi, identitas, dan data yang ditaruh di cloud"], opsi: ["Konfigurasi, identitas, dan data yang ditaruh di cloud", "Semua diserahkan penyedia"] },
            { label: "Bagian penyedia", terima: ["Infrastruktur cloud dan dukungan eskalasi"], opsi: ["Infrastruktur cloud dan dukungan eskalasi", "Tidak ada peran penyedia sama sekali"] },
          ],
          "Bagian pelanggan: {0}. Bagian penyedia: {1}.",
          ["Di cloud bukan berarti lepas tangan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Shared responsibility IR: penyedia mengamankan cloud-nya, pelanggan mengamankan yang ditaruh di dalamnya, termasuk konfigurasi dan kredensial.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Shared responsibility IR: penyedia mengamankan cloud-nya, pelanggan mengamankan yang ditaruh di dalamnya, termasuk konfigurasi dan kredensial.",
      ["Konfigurasi milik pelanggan", "Kredensial milik pelanggan", "Siapkan eskalasi penyedia"]
    ),
    sesi(
      "Snapshot instans terkompromi",
      "Instans cloud diduga terkompromi dan masih berjalan. Engineer berniat menghapus instans agar serangan berhenti, tanpa snapshot dan tanpa mencatat keadaan jaringannya.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Snapshot instans terkompromi",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Rencana hapus instans tanpa snapshot", "bukti disk hilang selamanya"],
            ["Keadaan jaringan dan metadata belum dicatat", "konteks insiden hilang"],
            ["Snapshot volume bisa diambil saat berjalan", "bukti bisa diamankan tanpa hapus"],
            ["Instans masih terhubung internet", "penyebaran harus dibatasi"],
            ["Tag snapshot untuk kasus insiden direncanakan", "bukti terkelola rapi"],
          ],
          [0, 1, 3],
          ["Amankan bukti sebelum membersihkan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Snapshot mengamankan bukti titik waktu untuk analisis dan pemulihan; menghapus instans menghancurkan keduanya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Snapshot instans terkompromi",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Isolasi jaringan instans, ambil snapshot bertanda kasus, catat metadata, baru analisis salinannya", true, "Benar. Snapshot mengamankan bukti titik waktu untuk analisis dan pemulihan; menghapus instans menghancurkan keduanya."],
            ["Hapus instans sekarang juga", false, "Belum tepat. Serangan berhenti tetapi bukti dan akar masalah ikut hilang"],
            ["Biarkan instans online untuk diamati bebas", false, "Belum tepat. Penyerang tetap punya akses selama pengamatan"],
          ],
          ["Amankan bukti sebelum membersihkan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Snapshot mengamankan bukti titik waktu untuk analisis dan pemulihan; menghapus instans menghancurkan keduanya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Snapshot instans terkompromi",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Urutan tindakan", terima: ["Isolasi, snapshot, catat, analisis salinan"], opsi: ["Isolasi, snapshot, catat, analisis salinan", "Hapus, lalu bertanya"] },
            { label: "Analisis", terima: ["Di salinan snapshot, bukan instans asli"], opsi: ["Di salinan snapshot, bukan instans asli", "Langsung di instans terkompromi"] },
          ],
          "Urutan tindakan: {0}. Analisis: {1}.",
          ["Amankan bukti sebelum membersihkan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Snapshot mengamankan bukti titik waktu untuk analisis dan pemulihan; menghapus instans menghancurkan keduanya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Snapshot mengamankan bukti titik waktu untuk analisis dan pemulihan; menghapus instans menghancurkan keduanya.",
      ["Isolasi sebelum hapus", "Snapshot bertanda kasus", "Analisis di salinan"]
    ),
    sesi(
      "Pencabutan IAM kunci bocor",
      "Access key pengembang bocor di repositori publik dan dipakai dari negara asing. Tim mengganti password konsol pengembang tetapi membiarkan access key dan sesi token sementara tetap aktif.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Pencabutan IAM kunci bocor",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Access key bocor masih aktif", "jalur penyerang tetap terbuka"],
            ["Sesi token sementara belum dicabut", "akses turunan masih hidup"],
            ["Password konsol sudah diganti", "satu jalur ditutup"],
            ["Peran yang diasumsikan kunci belum ditinjau", "hak turunan tidak diketahui"],
            ["Aktivitas kunci tercatat di log audit", "jejak pemakaian bisa ditelusuri"],
          ],
          [0, 1, 3],
          ["Satu identitas, banyak jalur akses.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "IAM revocation harus menutup semua jalur identitas bocor: kunci, sesi token, dan peran yang disalahgunakan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Pencabutan IAM kunci bocor",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Nonaktifkan access key bocor, cabut sesi token, tinjau peran turunan, lalu terbitkan kredensial baru seperlunya", true, "Benar. IAM revocation harus menutup semua jalur identitas bocor: kunci, sesi token, dan peran yang disalahgunakan."],
            ["Cukup ganti password konsol", false, "Belum tepat. Access key dan token adalah jalur terpisah yang tetap terbuka"],
            ["Tunggu kunci kedaluwarsa sendiri", false, "Belum tepat. Penyerang memakai kunci itu sekarang"],
          ],
          ["Satu identitas, banyak jalur akses.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "IAM revocation harus menutup semua jalur identitas bocor: kunci, sesi token, dan peran yang disalahgunakan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Pencabutan IAM kunci bocor",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pencabutan", terima: ["Access key, sesi token, dan peran turunan semuanya"], opsi: ["Access key, sesi token, dan peran turunan semuanya", "Password konsol saja"] },
            { label: "Kredensial baru", terima: ["Diterbitkan setelah jangkauan pemakaian dipahami"], opsi: ["Diterbitkan setelah jangkauan pemakaian dipahami", "Langsung terbitkan sebelum penelusuran"] },
          ],
          "Pencabutan: {0}. Kredensial baru: {1}.",
          ["Satu identitas, banyak jalur akses.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "IAM revocation harus menutup semua jalur identitas bocor: kunci, sesi token, dan peran yang disalahgunakan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "IAM revocation harus menutup semua jalur identitas bocor: kunci, sesi token, dan peran yang disalahgunakan.",
      ["Cabut kunci bocor", "Cabut sesi token", "Tinjau peran turunan"]
    ),
    sesi(
      "Hunt CloudTrail penyerang",
      "Log audit cloud menunjukkan panggilan API membuat pengguna baru, memasang kebijakan admin, dan mematikan pencatatan di satu region. Analis hanya memeriksa region utama.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        urut(
          "Urutkan: rekonstruksi CloudTrail",
          "Urutkan langkah menelusuri log audit cloud untuk merekonstruksi tindakan penyerang.",
          ["Tentukan identitas dan rentang waktu insiden", "Kumpulkan log audit semua region terkait", "Saring panggilan API perubahan identitas dan kebijakan", "Susun urutan waktu tindakan penyerang", "Tandai persistensi dan upaya menutup jejak untuk ditindaklanjuti"],
          ["Mulai dari identitas dan waktu, akhiri dengan tindak lanjut.", "Kumpulkan semua region sebelum menyaring agar tidak ada yang terlewat."],
          "Rekonstruksi CloudTrail berurutan dari identitas sampai persistensi yang ditindaklanjuti.",
          "Urutan rekonstruksi tersusun di workspace."
        ),
        pilih(
          "Keputusan: Hunt CloudTrail penyerang",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Telusuri log audit semua region: siapa memanggil API apa dari mana kapan, susun rekonstruksi tindakannya", true, "Benar. CloudTrail hunt merekonstruksi tindakan penyerang dari panggilan API di semua region, termasuk upaya mematikan pencatatan."],
            ["Fokus region utama saja", false, "Belum tepat. Penyerang sengaja memakai region yang tidak diawasi"],
            ["Hapus pengguna baru tanpa menelusuri log", false, "Belum tepat. Jejak tindakan lain penyerang belum diketahui"],
          ],
          ["Penyerang memilih region yang tidak diawasi.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "CloudTrail hunt merekonstruksi tindakan penyerang dari panggilan API di semua region, termasuk upaya mematikan pencatatan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Hunt CloudTrail penyerang",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Cakupan hunt", terima: ["Semua region dan layanan terkait"], opsi: ["Semua region dan layanan terkait", "Region utama saja"] },
            { label: "Rekonstruksi", terima: ["Urutan API, identitas, IP, dan waktu tersusun"], opsi: ["Urutan API, identitas, IP, dan waktu tersusun", "Daftar panggilan tanpa urutan"] },
          ],
          "Cakupan hunt: {0}. Rekonstruksi: {1}.",
          ["Penyerang memilih region yang tidak diawasi.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "CloudTrail hunt merekonstruksi tindakan penyerang dari panggilan API di semua region, termasuk upaya mematikan pencatatan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "CloudTrail hunt merekonstruksi tindakan penyerang dari panggilan API di semua region, termasuk upaya mematikan pencatatan.",
      ["Periksa semua region", "Susun urutan API", "Atribusi identitas dan IP"]
    ),
    sesi(
      "Containment cloud tanpa hapus bukti",
      "Instans terkompromi masih berkomunikasi ke luar dan identitas bocor masih aktif. Tim ingin containment cepat tanpa menghancurkan bukti untuk penyelidikan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Containment cloud tanpa hapus bukti",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Instans masih berkomunikasi ke internet", "kanal penyerang hidup"],
            ["Identitas bocor masih aktif", "jalur masuk kedua terbuka"],
            ["Security group karantina tersedia", "isolasi tanpa hapus instans"],
            ["Snapshot belum diambil", "bukti belum diamankan"],
            ["Perubahan konfigurasi dibekukan selama insiden", "keadaan tidak berubah liar"],
          ],
          [0, 1, 3],
          ["Batasi jangkauan, jaga bukti.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Containment cloud membatasi jangkauan insiden lewat karantina dan pemblokiran identitas tanpa menghancurkan bukti.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Containment cloud tanpa hapus bukti",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Pasang security group karantina, blokir identitas bocor, snapshot bukti, bekukan perubahan terkait", true, "Benar. Containment cloud membatasi jangkauan insiden lewat karantina dan pemblokiran identitas tanpa menghancurkan bukti."],
            ["Hapus instans dan identitas sekaligus", false, "Belum tepat. Bukti penyelidikan ikut terhapus"],
            ["Biarkan untuk mengumpulkan bukti lebih lama", false, "Belum tepat. Kerusakan berlanjut selama pengamatan bebas"],
          ],
          ["Batasi jangkauan, jaga bukti.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Containment cloud membatasi jangkauan insiden lewat karantina dan pemblokiran identitas tanpa menghancurkan bukti.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Containment cloud tanpa hapus bukti",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Isolasi instans", terima: ["Security group karantina tanpa menghapus"], opsi: ["Security group karantina tanpa menghapus", "Hapus instans seketika"] },
            { label: "Identitas", terima: ["Diblokir dan sesinya dicabut"], opsi: ["Diblokir dan sesinya dicabut", "Dibiarkan agar penyerang terlihat"] },
          ],
          "Isolasi instans: {0}. Identitas: {1}.",
          ["Batasi jangkauan, jaga bukti.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Containment cloud membatasi jangkauan insiden lewat karantina dan pemblokiran identitas tanpa menghancurkan bukti.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Containment cloud membatasi jangkauan insiden lewat karantina dan pemblokiran identitas tanpa menghancurkan bukti.",
      ["Karantina security group", "Blokir identitas bocor", "Snapshot sebelum bersih-bersih"]
    ),
    sesi(
      "Rotasi kunci setelah insiden cloud",
      "Setelah insiden, secret aplikasi dan kredensial database mungkin terpapar dari instans terkompromi. Tim hanya merotasi password admin cloud.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Rotasi kunci setelah insiden cloud",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Secret aplikasi mungkin terpapar belum dirotasi", "nilai lama masih bisa dipakai"],
            ["Kredensial database belum diganti", "jalur data tetap terbuka"],
            ["Password admin cloud sudah dirotasi", "satu kredensial ditutup"],
            ["Kunci enkripsi yang terkait belum dinilai", "paparan kunci belum diputuskan"],
            ["Inventaris secret tersedia", "daftar rotasi bisa disusun"],
          ],
          [0, 1, 3],
          ["Mungkin terpapar berarti harus diganti.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Key rotation insiden memutus nilai secret yang mungkin terpapar; cakupannya dari inventaris, bukan hanya password admin.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Rotasi kunci setelah insiden cloud",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Rotasi semua secret dan kredensial yang mungkin terpapar berdasarkan inventaris, nilai kunci enkripsi terkait", true, "Benar. Key rotation insiden memutus nilai secret yang mungkin terpapar; cakupannya dari inventaris, bukan hanya password admin."],
            ["Cukup password admin yang diganti", false, "Belum tepat. Secret aplikasi dan database adalah jalur terpisah"],
            ["Tunggu bukti pasti secret dipakai", false, "Belum tepat. Kemungkinan terpapar sudah cukup alasan rotasi"],
          ],
          ["Mungkin terpapar berarti harus diganti.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Key rotation insiden memutus nilai secret yang mungkin terpapar; cakupannya dari inventaris, bukan hanya password admin.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Rotasi kunci setelah insiden cloud",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Cakupan rotasi", terima: ["Secret, kredensial database, dan kunci terkait dinilai"], opsi: ["Secret, kredensial database, dan kunci terkait dinilai", "Password admin saja"] },
            { label: "Urutan", terima: ["Inventaris paparan menentukan daftar rotasi"], opsi: ["Inventaris paparan menentukan daftar rotasi", "Rotasi acak tanpa inventaris"] },
          ],
          "Cakupan rotasi: {0}. Urutan: {1}.",
          ["Mungkin terpapar berarti harus diganti.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Key rotation insiden memutus nilai secret yang mungkin terpapar; cakupannya dari inventaris, bukan hanya password admin.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Key rotation insiden memutus nilai secret yang mungkin terpapar; cakupannya dari inventaris, bukan hanya password admin.",
      ["Rotasi yang mungkin terpapar", "Nilai kunci enkripsi", "Berangkat dari inventaris"]
    ),
    sesi(
      "Komunikasi insiden cloud",
      "Data pelanggan mungkin terdampak insiden cloud. Tim teknis ingin diam sampai pasti, sementara pelanggan mulai bertanya di media sosial dan regulator punya kewajiban pemberitahuan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Komunikasi insiden cloud",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Kewajiban pemberitahuan regulator berlaku", "diam bisa melanggar kewajiban"],
            ["Pelanggan bertanya tanpa jawaban resmi", "kekosongan diisi spekulasi"],
            ["Fakta dampak belum sepenuhnya pasti", "pesan harus akurat soal ketidakpastian"],
            ["Juru bicara dan jalur eskalasi disiapkan", "komunikasi terkendali"],
            ["Penyedia cloud belum diberi tahu", "dukungan dan bukti penyedia tertunda"],
          ],
          [0, 1, 2, 4],
          ["Diam juga adalah pesan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Communication insiden menyampaikan pesan akurat tepat waktu ke pihak berhak, termasuk ketidakpastian yang masih ada.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Komunikasi insiden cloud",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Komunikasikan fakta yang diketahui dan belum diketahui ke manajemen, pelanggan terdampak, regulator, dan penyedia sesuai kewajiban", true, "Benar. Communication insiden menyampaikan pesan akurat tepat waktu ke pihak berhak, termasuk ketidakpastian yang masih ada."],
            ["Diam sampai semua pasti", false, "Belum tepat. Kewajiban dan kepercayaan pelanggan tidak menunggu kepastian penuh"],
            ["Umumkan dugaan terburuk sebagai fakta", false, "Belum tepat. Pesan tidak akurat merusak kepercayaan dan penyelidikan"],
          ],
          ["Diam juga adalah pesan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Communication insiden menyampaikan pesan akurat tepat waktu ke pihak berhak, termasuk ketidakpastian yang masih ada.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Komunikasi insiden cloud",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Isi pesan", terima: ["Fakta diketahui, belum diketahui, dan langkah berikutnya"], opsi: ["Fakta diketahui, belum diketahui, dan langkah berikutnya", "Dugaan disampaikan sebagai fakta"] },
            { label: "Penerima", terima: ["Manajemen, pelanggan terdampak, regulator, penyedia"], opsi: ["Manajemen, pelanggan terdampak, regulator, penyedia", "Hanya tim teknis internal"] },
          ],
          "Isi pesan: {0}. Penerima: {1}.",
          ["Diam juga adalah pesan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Communication insiden menyampaikan pesan akurat tepat waktu ke pihak berhak, termasuk ketidakpastian yang masih ada.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Communication insiden menyampaikan pesan akurat tepat waktu ke pihak berhak, termasuk ketidakpastian yang masih ada.",
      ["Akurat soal ketidakpastian", "Penuhi kewajiban pemberitahuan", "Libatkan penyedia cloud"]
    ),
    sesi(
      "Lessons learned insiden cloud",
      "Sebulan setelah insiden bucket publik, tim mengadakan peninjauan. Diskusi hanya menyalahkan engineer yang salah konfigurasi, tanpa tindakan perbaikan berpemilik dan tenggat.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Lessons learned insiden cloud",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Diskusi berhenti di menyalahkan orang", "akar sistem tidak diperbaiki"],
            ["Tidak ada tindakan berpemilik dan tenggat", "perbaikan tidak akan terjadi"],
            ["Kronologi insiden tersusun rapi", "bahan peninjauan tersedia"],
            ["Kontrol pencegahan bucket publik belum dibuat", "insiden sama bisa terulang"],
            ["Yang berjalan baik belum dicatat", "praktik baik tidak dipertahankan"],
          ],
          [0, 1, 3, 4],
          ["Perbaiki sistemnya, bukan hanya orangnya.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Lessons learned mengubah insiden menjadi perbaikan sistem berpemilik dan terverifikasi, bukan sesi menyalahkan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Lessons learned insiden cloud",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Peninjauan tanpa menyalahkan: akar penyebab, yang baik dan gagal, tindakan perbaikan berpemilik dan tenggat terverifikasi", true, "Benar. Lessons learned mengubah insiden menjadi perbaikan sistem berpemilik dan terverifikasi, bukan sesi menyalahkan."],
            ["Tegur engineer lalu tutup kasus", false, "Belum tepat. Orang lain akan mengulang kesalahan sistem yang sama"],
            ["Tulis laporan panjang tanpa tindakan", false, "Belum tepat. Dokumen tanpa perbaikan tidak mengubah risiko"],
          ],
          ["Perbaiki sistemnya, bukan hanya orangnya.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Lessons learned mengubah insiden menjadi perbaikan sistem berpemilik dan terverifikasi, bukan sesi menyalahkan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Lessons learned insiden cloud",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Hasil peninjauan", terima: ["Tindakan berpemilik, tenggat, dan verifikasi"], opsi: ["Tindakan berpemilik, tenggat, dan verifikasi", "Kesimpulan menyalahkan individu"] },
            { label: "Fokus perbaikan", terima: ["Kontrol sistem yang mencegah pengulangan"], opsi: ["Kontrol sistem yang mencegah pengulangan", "Kehati-hatian individu saja"] },
          ],
          "Hasil peninjauan: {0}. Fokus perbaikan: {1}.",
          ["Perbaiki sistemnya, bukan hanya orangnya.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Lessons learned mengubah insiden menjadi perbaikan sistem berpemilik dan terverifikasi, bukan sesi menyalahkan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Lessons learned mengubah insiden menjadi perbaikan sistem berpemilik dan terverifikasi, bukan sesi menyalahkan.",
      ["Tanpa menyalahkan orang", "Tindakan berpemilik tenggat", "Verifikasi perbaikan"]
    ),
  ],
}
