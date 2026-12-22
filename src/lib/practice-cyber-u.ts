import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai, urut } from "./practice-build"

/* Praktik Keamanan Siber course 41-42 (16 lesson): Security Operations dan Penetration Testing Fundamentals.
   Pentest dan CTF hanya lab legal berizin dan target simulasi:
   fokus metodologi, scope, bukti, dan remediasi. */

export const PRACTICE_CYBER_U: Record<number, PracticeSession[]> = {
  41: [
    // SOC
    sesi(
      "SOC bukan ruangan layar",
      "Kamu analis shift malam SOC bank daerah di Semarang. Layar penuh, tapi tiket semalam tidak ada yang tercatat.",
      "Kamu bisa mengenali bukti SOC, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: SOC",
          "Tandai baris yang menjadi bukti atau tanda penting SOC pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Telemetry EDR, email, dan identitas masuk ke SIEM", "sumber data SOC"],
            ["Playbook triase phishing disepakati dan teruji", "proses SOC"],
            ["Analis bergiliran 24 jam dengan handover tertulis", "orang SOC"],
            ["Ruangan berdinding kaca dengan 12 monitor", "bukan inti SOC"],
            ["Logo SOC di pintu ruangan", "bukan inti SOC"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda SOC dari aktivitas normal di daftar itu.", "SOC adalah fungsi, bukan ruangan."],
          "SOC adalah fungsi, bukan ruangan. Baris yang ditandai adalah buktinya.",
          "Bukti SOC terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: SOC",
          "Apa yang membuat SOC benar-benar berfungsi, bukan sekadar ruangan?",
          [
            ["Gabungan orang, proses, dan teknologi yang terhubung sampai tiket tuntas", true, "Benar. SOC adalah fungsi, bukan ruangan."],
            ["Monitor besar yang selalu menyala", false, "Belum tepat. Orang, proses, teknologi harus terhubung."],
            ["Jumlah alert terbanyak per hari", false, "Belum tepat. Orang, proses, teknologi harus terhubung."],
          ],
          ["Ingat tujuan SOC pada konteks di atas.", "SOC adalah fungsi, bukan ruangan."],
          "Gabungan orang, proses, dan teknologi yang terhubung sampai tiket tuntas.",
          "Keputusan SOC diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan SOC",
          "Isi keputusan penerapan SOC untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Alert terkonfirmasi diteruskan ke", terima: ["Tim respons lewat tiket berisi bukti dan kronologi"], opsi: ["Grup chat tanpa catatan", "Analis berikutnya tanpa konteks", "Tim respons lewat tiket berisi bukti dan kronologi"] },
            { label: "Keberhasilan SOC diukur dari", terima: ["Jarak waktu serangan terdeteksi sampai ditindak"], opsi: ["Jumlah layar di ruangan", "Banyaknya rule yang dibuat", "Jarak waktu serangan terdeteksi sampai ditindak"] },
          ],
          "Alert terkonfirmasi diteruskan ke: {0}; Keberhasilan SOC diukur dari: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Tiket membuat kerja bisa diaudit."],
          "Tiket membuat kerja bisa diaudit.",
          "Penerapan SOC tercatat sebagai keputusan tim."
        ),
      ],
      "SOC adalah fungsi, bukan ruangan. Orang, proses, teknologi harus terhubung.",
      ["SOC adalah fungsi, bukan ruangan", "Orang, proses, teknologi harus terhubung", "Tiket membuat kerja bisa diaudit"]
    ),
    // Triage
    sesi(
      "Triase antrean jam 2 pagi",
      "Antrean SOC berisi 40 alert. Satu login mustahil akun treasury disertai unduhan laporan besar.",
      "Kamu bisa mengenali bukti Triage, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Triage",
          "Tandai baris yang menjadi bukti atau tanda penting Triage pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Login akun treasury dari dua negara dalam 20 menit", "prioritas tinggi"],
            ["Unduhan laporan keuangan 2 GB setelah login itu", "prioritas tinggi"],
            ["Rule deployment IT terpicu 300 kali pola sama", "noise yang dikenal"],
            ["Printer lantai 3 kehabisan kertas", "bukan insiden"],
            ["Akun vendor gagal login sekali lalu berhasil dengan MFA", "wajar"],
          ],
          [0, 1],
          ["Pisahkan tanda Triage dari aktivitas normal di daftar itu.", "Triase menilai dampak dan bukti, bukan urutan datang."],
          "Triase menilai dampak dan bukti, bukan urutan datang. Baris yang ditandai adalah buktinya.",
          "Bukti Triage terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Triage",
          "Alert mana yang kamu kerjakan pertama?",
          [
            ["Rule deployment yang paling banyak muncul", false, "Belum tepat. Konteks aset menentukan prioritas."],
            ["Printer kehabisan kertas agar antrean cepat kosong", false, "Belum tepat. Konteks aset menentukan prioritas."],
            ["Login mustahil treasury plus unduhan besar, karena dampak dan bukti kuat", true, "Benar. Triase menilai dampak dan bukti, bukan urutan datang."],
          ],
          ["Ingat tujuan Triage pada konteks di atas.", "Triase menilai dampak dan bukti, bukan urutan datang."],
          "Login mustahil treasury plus unduhan besar, karena dampak dan bukti kuat.",
          "Keputusan Triage diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Triage",
          "Isi keputusan penerapan Triage untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Langkah triase pertama", terima: ["Validasi alert dengan konteks aset, akun, dan waktu"], opsi: ["Eskalasi semua alert sekaligus", "Validasi alert dengan konteks aset, akun, dan waktu", "Tutup semua alert lama"] },
            { label: "Noise rule deployment ditangani dengan", terima: ["Tuning rule bersama IT dan dicatat alasannya"], opsi: ["Dibiarkan memenuhi antrean", "Tuning rule bersama IT dan dicatat alasannya", "Dimatikan diam-diam selamanya"] },
          ],
          "Langkah triase pertama: {0}; Noise rule deployment ditangani dengan: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Noise dituning, bukan diabaikan diam-diam."],
          "Noise dituning, bukan diabaikan diam-diam.",
          "Penerapan Triage tercatat sebagai keputusan tim."
        ),
      ],
      "Triase menilai dampak dan bukti, bukan urutan datang. Konteks aset menentukan prioritas.",
      ["Triase menilai dampak dan bukti, bukan urutan datang", "Konteks aset menentukan prioritas", "Noise dituning, bukan diabaikan diam-diam"]
    ),
    // Escalation
    sesi(
      "Kapan harus eskalasi",
      "Kamu menemukan pola aneh di server pembayaran, bukti belum lengkap, tapi transaksi mulai gagal.",
      "Kamu bisa mengenali bukti Escalation, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Escalation",
          "Tandai baris yang menjadi bukti atau tanda penting Escalation pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Layanan pembayaran pelanggan mulai terganggu", "dampak bisnis nyata"],
            ["Bukti mengarah ke kompromi akun admin", "di luar wewenang analis L1"],
            ["Satu alert informasional dari scanner internal", "cukup dicatat"],
            ["Pertanyaan pengguna soal lupa kata sandi", "helpdesk biasa"],
            ["Waktu respons melewati SLA insiden kritis", "eskalasi wajib"],
          ],
          [0, 1, 4],
          ["Pisahkan tanda Escalation dari aktivitas normal di daftar itu.", "Eskalasi dini lebih baik daripada terlambat."],
          "Eskalasi dini lebih baik daripada terlambat. Baris yang ditandai adalah buktinya.",
          "Bukti Escalation terpetakan untuk langkah berikutnya."
        ),
        urut(
          "Urutkan proses: Escalation",
          "Apa tindakan eskalasi yang tepat?",
          [
            "Catat kronologi dan bukti awal di tiket",
            "Nilai dampak bisnis dan wewenang penanganan",
            "Eskalasi ke tim respons dengan ringkasan bukti",
            "Dampingi containment sesuai arahan tim respons",
            "Tutup loop dengan laporan dan pelajaran",
          ],
          ["Mulai dari langkah yang membuat langkah berikutnya aman dan sah.", "Eskalasi membawa bukti dan dampak."],
          "Eskalasi membawa bukti dan dampak. Urutan ini menjaga bukti dan izin tetap utuh.",
          "Urutan Escalation tersusun dan siap dijalankan."
        ),
        isi(
          "Tantangan: terapkan Escalation",
          "Isi keputusan penerapan Escalation untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Isi eskalasi yang baik", terima: ["Kronologi, bukti, dampak, dan bantuan yang dibutuhkan"], opsi: ["Kronologi, bukti, dampak, dan bantuan yang dibutuhkan", "Hanya kata darurat tanpa data", "Tangkapan layar tanpa konteks waktu"] },
            { label: "Selama menunggu tim respons", terima: ["Pertahankan bukti dan batasi penyebaran tanpa merusak forensik"], opsi: ["Pertahankan bukti dan batasi penyebaran tanpa merusak forensik", "Hapus log agar bersih", "Matikan semua server tanpa persetujuan"] },
          ],
          "Isi eskalasi yang baik: {0}; Selama menunggu tim respons: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Menjaga bukti sambil menunggu bantuan."],
          "Menjaga bukti sambil menunggu bantuan.",
          "Penerapan Escalation tercatat sebagai keputusan tim."
        ),
      ],
      "Eskalasi dini lebih baik daripada terlambat. Eskalasi membawa bukti dan dampak.",
      ["Eskalasi dini lebih baik daripada terlambat", "Eskalasi membawa bukti dan dampak", "Menjaga bukti sambil menunggu bantuan"]
    ),
    // SOAR
    sesi(
      "SOAR mengotomatiskan yang membosankan",
      "SOC menerima 200 alert phishing per hari. Analis habis waktu menyalin header email manual.",
      "Kamu bisa mengenali bukti SOAR, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: SOAR",
          "Tandai baris yang menjadi bukti atau tanda penting SOAR pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Ekstraksi header dan URL dari email laporan", "bisa diotomatiskan"],
            ["Pencarian hash file di threat intel", "bisa diotomatiskan"],
            ["Keputusan memblokir domain bisnis kritis", "perlu persetujuan manusia"],
            ["Pembuatan tiket dan pengayaan konteks aset", "bisa diotomatiskan"],
            ["Penilaian niat pelaku dari konteks politik", "penilaian manusia"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda SOAR dari aktivitas normal di daftar itu.", "Otomatiskan pengayaan, bukan penilaian akhir."],
          "Otomatiskan pengayaan, bukan penilaian akhir. Baris yang ditandai adalah buktinya.",
          "Bukti SOAR terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: SOAR",
          "Otomatisasi SOAR mana yang aman diterapkan dulu?",
          [
            ["Pengayaan bukti dan pembuatan tiket otomatis, keputusan berdampak tetap persetujuan analis", true, "Benar. Otomatiskan pengayaan, bukan penilaian akhir."],
            ["Blokir otomatis semua domain yang dilaporkan", false, "Belum tepat. Aksi berdampak perlu persetujuan manusia."],
            ["Hapus otomatis semua email masuk perusahaan", false, "Belum tepat. Aksi berdampak perlu persetujuan manusia."],
          ],
          ["Ingat tujuan SOAR pada konteks di atas.", "Otomatiskan pengayaan, bukan penilaian akhir."],
          "Pengayaan bukti dan pembuatan tiket otomatis, keputusan berdampak tetap persetujuan analis.",
          "Keputusan SOAR diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan SOAR",
          "Isi keputusan penerapan SOAR untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Playbook SOAR yang baik punya", terima: ["Syarat jalan, batas aksi, dan jalur persetujuan manusia"], opsi: ["Aksi tanpa catatan log", "Hak admin penuh tanpa batas", "Syarat jalan, batas aksi, dan jalur persetujuan manusia"] },
            { label: "Hasil otomatisasi tetap", terima: ["Tercatat di tiket agar bisa diaudit"], opsi: ["Dihapus setelah selesai", "Hanya diketahui sistem", "Tercatat di tiket agar bisa diaudit"] },
          ],
          "Playbook SOAR yang baik punya: {0}; Hasil otomatisasi tetap: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Semua aksi otomatis harus teraudit."],
          "Semua aksi otomatis harus teraudit.",
          "Penerapan SOAR tercatat sebagai keputusan tim."
        ),
      ],
      "Otomatiskan pengayaan, bukan penilaian akhir. Aksi berdampak perlu persetujuan manusia.",
      ["Otomatiskan pengayaan, bukan penilaian akhir", "Aksi berdampak perlu persetujuan manusia", "Semua aksi otomatis harus teraudit"]
    ),
    // MTTD
    sesi(
      "MTTD: seberapa cepat kita sadar",
      "Serangan ransomware di distributor Surabaya baru diketahui 9 hari setelah masuk lewat VPN lama.",
      "Kamu bisa mengenali bukti MTTD, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: MTTD",
          "Tandai baris yang menjadi bukti atau tanda penting MTTD pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Log VPN tersedia tapi tidak ada rule deteksi login aneh", "celah deteksi"],
            ["Alert EDR muncul hari pertama tapi tidak ditriase", "deteksi tanpa tindak"],
            ["Backup harian berjalan normal", "bukan soal deteksi"],
            ["Pelatihan kesadaran karyawan bulan lalu", "bukan bukti deteksi"],
            ["Tidak ada telemetry dari server file", "buta di aset kritis"],
          ],
          [0, 1, 4],
          ["Pisahkan tanda MTTD dari aktivitas normal di daftar itu.", "MTTD mengukur kecepatan menyadari serangan."],
          "MTTD mengukur kecepatan menyadari serangan. Baris yang ditandai adalah buktinya.",
          "Bukti MTTD terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: MTTD",
          "Perbaikan mana yang paling menurunkan MTTD?",
          [
            ["Beli monitor SOC lebih besar", false, "Belum tepat. Telemetry tanpa triase tidak mendeteksi."],
            ["Tambah pelatihan tanpa mengubah deteksi", false, "Belum tepat. Telemetry tanpa triase tidak mendeteksi."],
            ["Pasang telemetry dan rule deteksi di aset kritis plus triase alert tepat waktu", true, "Benar. MTTD mengukur kecepatan menyadari serangan."],
          ],
          ["Ingat tujuan MTTD pada konteks di atas.", "MTTD mengukur kecepatan menyadari serangan."],
          "Pasang telemetry dan rule deteksi di aset kritis plus triase alert tepat waktu.",
          "Keputusan MTTD diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan MTTD",
          "Isi keputusan penerapan MTTD untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "MTTD diukur dari", terima: ["Waktu serangan mulai sampai terdeteksi"], opsi: ["Waktu karyawan masuk kantor", "Waktu serangan mulai sampai terdeteksi", "Waktu tiket dibuat sampai ditutup"] },
            { label: "Alert yang tidak ditriase artinya", terima: ["Deteksi gagal berfungsi meski alat berbunyi"], opsi: ["Tidak perlu dicatat", "Deteksi gagal berfungsi meski alat berbunyi", "MTTD otomatis bagus"] },
          ],
          "MTTD diukur dari: {0}; Alert yang tidak ditriase artinya: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Aset kritis tidak boleh buta log."],
          "Aset kritis tidak boleh buta log.",
          "Penerapan MTTD tercatat sebagai keputusan tim."
        ),
      ],
      "MTTD mengukur kecepatan menyadari serangan. Telemetry tanpa triase tidak mendeteksi.",
      ["MTTD mengukur kecepatan menyadari serangan", "Telemetry tanpa triase tidak mendeteksi", "Aset kritis tidak boleh buta log"]
    ),
    // MTTR
    sesi(
      "MTTR: seberapa cepat pulih",
      "Layanan kasir minimarket terganggu malware. Manajemen bertanya kapan normal lagi.",
      "Kamu bisa mengenali bukti MTTR, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: MTTR",
          "Tandai baris yang menjadi bukti atau tanda penting MTTR pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Containment kasir terinfeksi selesai 30 menit", "respons berjalan"],
            ["Restore dari backup bersih teruji 2 jam", "pemulihan terencana"],
            ["Jumlah pengikut media sosial perusahaan", "tidak relevan"],
            ["Warna seragam teknisi", "tidak relevan"],
            ["Komunikasi status ke toko tiap jam", "mengurangi kebingungan"],
          ],
          [0, 1, 4],
          ["Pisahkan tanda MTTR dari aktivitas normal di daftar itu.", "MTTR mengukur kecepatan pulih setelah deteksi."],
          "MTTR mengukur kecepatan pulih setelah deteksi. Baris yang ditandai adalah buktinya.",
          "Bukti MTTR terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: MTTR",
          "Apa yang paling mempercepat MTTR pada insiden berikutnya?",
          [
            ["Membangun ulang semua sistem dari nol selalu", false, "Belum tepat. Backup teruji mempercepat pemulihan."],
            ["Playbook terlatih, backup teruji, dan wewenang containment yang jelas sejak awal", true, "Benar. MTTR mengukur kecepatan pulih setelah deteksi."],
            ["Menunggu persetujuan berlapis untuk setiap langkah", false, "Belum tepat. Backup teruji mempercepat pemulihan."],
          ],
          ["Ingat tujuan MTTR pada konteks di atas.", "MTTR mengukur kecepatan pulih setelah deteksi."],
          "Playbook terlatih, backup teruji, dan wewenang containment yang jelas sejak awal.",
          "Keputusan MTTR diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan MTTR",
          "Isi keputusan penerapan MTTR untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "MTTR diukur dari", terima: ["Deteksi sampai layanan pulih normal"], opsi: ["Deteksi sampai layanan pulih normal", "Serangan mulai sampai terdeteksi", "Tiket ditutup sampai laporan terbit"] },
            { label: "Restore yang aman memakai", terima: ["Backup bersih sebelum infeksi dan terverifikasi"], opsi: ["Backup bersih sebelum infeksi dan terverifikasi", "Backup terbaru tanpa periksa isi", "File dari komputer terinfeksi"] },
          ],
          "MTTR diukur dari: {0}; Restore yang aman memakai: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Wewenang jelas menghilangkan penundaan."],
          "Wewenang jelas menghilangkan penundaan.",
          "Penerapan MTTR tercatat sebagai keputusan tim."
        ),
      ],
      "MTTR mengukur kecepatan pulih setelah deteksi. Backup teruji mempercepat pemulihan.",
      ["MTTR mengukur kecepatan pulih setelah deteksi", "Backup teruji mempercepat pemulihan", "Wewenang jelas menghilangkan penundaan"]
    ),
    // Threat Hunting
    sesi(
      "Berburu ancaman tanpa alert",
      "Tidak ada alert minggu ini di perusahaan logistik. Kamu curiga itu bukan berarti aman.",
      "Kamu bisa mengenali bukti Threat Hunting, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Threat Hunting",
          "Tandai baris yang menjadi bukti atau tanda penting Threat Hunting pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Hipotesis: penyerang memakai akun vendor di luar jam kerja", "awal hunting"],
            ["Query log login vendor 30 hari terakhir", "pengujian hipotesis"],
            ["Menunggu alert berikutnya sambil santai", "bukan hunting"],
            ["Mengklik semua tautan mencurigakan untuk tes", "berbahaya"],
            ["Temuan hunting dijadikan rule deteksi baru", "hasil hunting"],
          ],
          [0, 1, 4],
          ["Pisahkan tanda Threat Hunting dari aktivitas normal di daftar itu.", "Hunting menguji hipotesis dengan data."],
          "Hunting menguji hipotesis dengan data. Baris yang ditandai adalah buktinya.",
          "Bukti Threat Hunting terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Threat Hunting",
          "Threat hunting yang benar dimulai dari apa?",
          [
            ["Hipotesis ancaman yang diuji dengan data telemetry yang tersedia", true, "Benar. Hunting menguji hipotesis dengan data."],
            ["Menebak tanpa data lalu menuduh pengguna", false, "Belum tepat. Tidak ada alert bukan berarti aman."],
            ["Memasang alat baru tanpa pertanyaan", false, "Belum tepat. Tidak ada alert bukan berarti aman."],
          ],
          ["Ingat tujuan Threat Hunting pada konteks di atas.", "Hunting menguji hipotesis dengan data."],
          "Hipotesis ancaman yang diuji dengan data telemetry yang tersedia.",
          "Keputusan Threat Hunting diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Threat Hunting",
          "Isi keputusan penerapan Threat Hunting untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Hunting tanpa temuan tetap berguna bila", terima: ["Celah telemetry dan rule baru terdokumentasi"], opsi: ["Tidak dicatat sama sekali", "Dianggap buang waktu selalu", "Celah telemetry dan rule baru terdokumentasi"] },
            { label: "Sumber data hunting yang kuat", terima: ["Log identitas, endpoint, dan jaringan yang lengkap"], opsi: ["Rumor grup chat", "Satu tangkapan layar", "Log identitas, endpoint, dan jaringan yang lengkap"] },
          ],
          "Hunting tanpa temuan tetap berguna bila: {0}; Sumber data hunting yang kuat: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Temuan hunting menjadi deteksi baru."],
          "Temuan hunting menjadi deteksi baru.",
          "Penerapan Threat Hunting tercatat sebagai keputusan tim."
        ),
      ],
      "Hunting menguji hipotesis dengan data. Tidak ada alert bukan berarti aman.",
      ["Hunting menguji hipotesis dengan data", "Tidak ada alert bukan berarti aman", "Temuan hunting menjadi deteksi baru"]
    ),
    // Shift Handover
    sesi(
      "Handover shift yang menyelamatkan",
      "Shift malam menemukan pola aneh tapi belum cukup bukti. Shift pagi datang tanpa catatan apa pun.",
      "Kamu bisa mengenali bukti Shift Handover, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Shift Handover",
          "Tandai baris yang menjadi bukti atau tanda penting Shift Handover pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Insiden terbuka dan status terakhirnya", "wajib handover"],
            ["Hipotesis dan bukti yang sudah diperiksa", "wajib handover"],
            ["Menu makan siang kantin", "tidak relevan"],
            ["Jadwal cuti bulan depan", "administrasi lain"],
            ["Alert yang menunggu vendor dan tenggatnya", "wajib handover"],
          ],
          [0, 1, 4],
          ["Pisahkan tanda Shift Handover dari aktivitas normal di daftar itu.", "Handover menjaga kesinambungan investigasi."],
          "Handover menjaga kesinambungan investigasi. Baris yang ditandai adalah buktinya.",
          "Bukti Shift Handover terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Shift Handover",
          "Handover yang baik berisi apa?",
          [
            ["Cerita lisan seingatnya saja", false, "Belum tepat. Hipotesis terbuka harus diteruskan."],
            ["Tidak perlu, shift pagi bisa mulai dari nol", false, "Belum tepat. Hipotesis terbuka harus diteruskan."],
            ["Insiden terbuka, bukti, langkah berikutnya, dan tenggat, tertulis di tiket", true, "Benar. Handover menjaga kesinambungan investigasi."],
          ],
          ["Ingat tujuan Shift Handover pada konteks di atas.", "Handover menjaga kesinambungan investigasi."],
          "Insiden terbuka, bukti, langkah berikutnya, dan tenggat, tertulis di tiket.",
          "Keputusan Shift Handover diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Shift Handover",
          "Isi keputusan penerapan Shift Handover untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Bukti belum cukup ditangani dengan", terima: ["Dicatat sebagai hipotesis terbuka untuk dilanjutkan"], opsi: ["Diumumkan sebagai serangan pasti", "Dicatat sebagai hipotesis terbuka untuk dilanjutkan", "Dibuang agar tiket bersih"] },
            { label: "Handover tertulis mencegah", terima: ["Investigasi diulang dan insiden terlupakan"], opsi: ["Tiket dibuat", "Investigasi diulang dan insiden terlupakan", "Analis bekerja sama"] },
          ],
          "Bukti belum cukup ditangani dengan: {0}; Handover tertulis mencegah: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Tertulis di tiket, bukan ingatan."],
          "Tertulis di tiket, bukan ingatan.",
          "Penerapan Shift Handover tercatat sebagai keputusan tim."
        ),
      ],
      "Handover menjaga kesinambungan investigasi. Hipotesis terbuka harus diteruskan.",
      ["Handover menjaga kesinambungan investigasi", "Hipotesis terbuka harus diteruskan", "Tertulis di tiket, bukan ingatan"]
    ),
  ],
  42: [
    // Penetration Test
    sesi(
      "Pentest itu izin plus bukti",
      "Direktur startup fintech Jakarta meminta pentest aplikasi pembayaran sebelum audit investor.",
      "Kamu bisa mengenali bukti Penetration Test, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Penetration Test",
          "Tandai baris yang menjadi bukti atau tanda penting Penetration Test pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Izin tertulis pemilik sistem sebelum pengujian", "syarat legal"],
            ["Target adalah aplikasi lab dan staging yang disepakati", "target sah"],
            ["Menguji situs pesaing tanpa izin", "ilegal"],
            ["Membeli data bocor dari forum", "bukan pentest"],
            ["Tujuan uji: membuktikan jalur serangan nyata", "nilai pentest"],
          ],
          [0, 1, 4],
          ["Pisahkan tanda Penetration Test dari aktivitas normal di daftar itu.", "Pentest sah karena izin tertulis."],
          "Pentest sah karena izin tertulis. Baris yang ditandai adalah buktinya.",
          "Bukti Penetration Test terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Penetration Test",
          "Apa yang membedakan pentest profesional dari peretasan?",
          [
            ["Izin tertulis, scope jelas, dan bukti jalur serangan untuk diperbaiki", true, "Benar. Pentest sah karena izin tertulis."],
            ["Kecepatan membobol tanpa ketahuan pemilik", false, "Belum tepat. Bukti jalur serangan adalah nilainya."],
            ["Jumlah data yang berhasil diambil", false, "Belum tepat. Bukti jalur serangan adalah nilainya."],
          ],
          ["Ingat tujuan Penetration Test pada konteks di atas.", "Pentest sah karena izin tertulis."],
          "Izin tertulis, scope jelas, dan bukti jalur serangan untuk diperbaiki.",
          "Keputusan Penetration Test diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Penetration Test",
          "Isi keputusan penerapan Penetration Test untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Hasil pentest yang berguna", terima: ["Jalur serangan terbukti dan rekomendasi perbaikan prioritas"], opsi: ["Daftar alat yang dipakai saja", "Klaim aman tanpa bukti", "Jalur serangan terbukti dan rekomendasi perbaikan prioritas"] },
            { label: "Pentest tanpa izin berisiko", terima: ["Pidana dan kerugian, meski niatnya baik"], opsi: ["Tidak ada risiko bila niat baik", "Hanya teguran lisan", "Pidana dan kerugian, meski niatnya baik"] },
          ],
          "Hasil pentest yang berguna: {0}; Pentest tanpa izin berisiko: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Tanpa izin itu peretasan."],
          "Tanpa izin itu peretasan.",
          "Penerapan Penetration Test tercatat sebagai keputusan tim."
        ),
      ],
      "Pentest sah karena izin tertulis. Bukti jalur serangan adalah nilainya.",
      ["Pentest sah karena izin tertulis", "Bukti jalur serangan adalah nilainya", "Tanpa izin itu peretasan"]
    ),
    // Scope
    sesi(
      "Scope yang tidak ambigu",
      "Scope tertulis hanya: uji aplikasi kami. Padahal ada domain utama, API, dan aplikasi mobile.",
      "Kamu bisa mengenali bukti Scope, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Scope",
          "Tandai baris yang menjadi bukti atau tanda penting Scope pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Daftar domain dan IP yang boleh diuji", "scope jelas"],
            ["Aset pihak ketiga dikeluarkan dari scope", "batas sah"],
            ["Semua yang terlihat di internet boleh diuji", "berbahaya"],
            ["Akun uji dan data uji disediakan pemilik", "scope aman"],
            ["Menguji tetangga server yang sama", "di luar izin"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Scope dari aktivitas normal di daftar itu.", "Scope eksplisit melindungi semua pihak."],
          "Scope eksplisit melindungi semua pihak. Baris yang ditandai adalah buktinya.",
          "Bukti Scope terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Scope",
          "Scope pentest yang aman ditulis bagaimana?",
          [
            ["Cukup nama perusahaan saja", false, "Belum tepat. Di luar scope berarti berhenti."],
            ["Semua aset digital apa pun yang ditemukan", false, "Belum tepat. Di luar scope berarti berhenti."],
            ["Aset, akun, waktu, dan larangan disebut eksplisit sebelum mulai", true, "Benar. Scope eksplisit melindungi semua pihak."],
          ],
          ["Ingat tujuan Scope pada konteks di atas.", "Scope eksplisit melindungi semua pihak."],
          "Aset, akun, waktu, dan larangan disebut eksplisit sebelum mulai.",
          "Keputusan Scope diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Scope",
          "Isi keputusan penerapan Scope untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Aset di luar scope ditemukan celah", terima: ["Laporkan tanpa menguji lebih jauh"], opsi: ["Abaikan dan rahasiakan", "Laporkan tanpa menguji lebih jauh", "Uji sekalian mumpung bisa"] },
            { label: "Scope berubah di tengah uji perlu", terima: ["Persetujuan tertulis baru dari pemilik"], opsi: ["Tidak perlu dicatat", "Persetujuan tertulis baru dari pemilik", "Keputusan penguji sendiri"] },
          ],
          "Aset di luar scope ditemukan celah: {0}; Scope berubah di tengah uji perlu: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Perubahan scope perlu izin baru."],
          "Perubahan scope perlu izin baru.",
          "Penerapan Scope tercatat sebagai keputusan tim."
        ),
      ],
      "Scope eksplisit melindungi semua pihak. Di luar scope berarti berhenti.",
      ["Scope eksplisit melindungi semua pihak", "Di luar scope berarti berhenti", "Perubahan scope perlu izin baru"]
    ),
    // Rules of Engagement
    sesi(
      "Rules of engagement",
      "Pengujian aplikasi rumah sakit tidak boleh mengganggu layanan pasien yang sedang berjalan.",
      "Kamu bisa mengenali bukti Rules of Engagement, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Rules of Engagement",
          "Tandai baris yang menjadi bukti atau tanda penting Rules of Engagement pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Jam uji di luar jam sibuk layanan", "aturan main"],
            ["Kontak darurat dan syarat berhenti uji", "aturan main"],
            ["Serangan denial of service bebas kapan saja", "dilarang di sini"],
            ["Data pasien asli dilarang disentuh", "batas etis"],
            ["Menghapus log agar tidak ketahuan", "melanggar aturan"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Rules of Engagement dari aktivitas normal di daftar itu.", "Aturan main menjaga layanan tetap aman."],
          "Aturan main menjaga layanan tetap aman. Baris yang ditandai adalah buktinya.",
          "Bukti Rules of Engagement terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Rules of Engagement",
          "Rules of engagement berfungsi untuk apa?",
          [
            ["Mengganti kebutuhan izin tertulis", false, "Belum tepat. Syarat berhenti disepakati di awal."],
            ["Menetapkan cara uji yang aman, batas, dan kapan harus berhenti", true, "Benar. Aturan main menjaga layanan tetap aman."],
            ["Memperlambat penguji tanpa alasan", false, "Belum tepat. Syarat berhenti disepakati di awal."],
          ],
          ["Ingat tujuan Rules of Engagement pada konteks di atas.", "Aturan main menjaga layanan tetap aman."],
          "Menetapkan cara uji yang aman, batas, dan kapan harus berhenti.",
          "Keputusan Rules of Engagement diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Rules of Engagement",
          "Isi keputusan penerapan Rules of Engagement untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Uji mulai mengganggu layanan", terima: ["Berhenti dan hubungi kontak darurat sesuai aturan"], opsi: ["Berhenti dan hubungi kontak darurat sesuai aturan", "Lanjutkan sampai selesai", "Sembunyikan dari pemilik"] },
            { label: "Teknik terlarang dalam aturan", terima: ["Tidak dipakai meski bisa membuktikan celah"], opsi: ["Tidak dipakai meski bisa membuktikan celah", "Dipakai diam-diam", "Dipakai bila penguji yakin aman"] },
          ],
          "Uji mulai mengganggu layanan: {0}; Teknik terlarang dalam aturan: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Teknik terlarang tidak dinegosiasikan sendiri."],
          "Teknik terlarang tidak dinegosiasikan sendiri.",
          "Penerapan Rules of Engagement tercatat sebagai keputusan tim."
        ),
      ],
      "Aturan main menjaga layanan tetap aman. Syarat berhenti disepakati di awal.",
      ["Aturan main menjaga layanan tetap aman", "Syarat berhenti disepakati di awal", "Teknik terlarang tidak dinegosiasikan sendiri"]
    ),
    // Recon
    sesi(
      "Recon dari sumber terbuka",
      "Sebelum menyentuh target lab, kamu memetakan permukaan serangan dari informasi publik klien.",
      "Kamu bisa mengenali bukti Recon, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Recon",
          "Tandai baris yang menjadi bukti atau tanda penting Recon pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Subdomain publik dari catatan DNS dan sertifikat", "recon pasif"],
            ["Teknologi yang terlihat di halaman publik", "recon pasif"],
            ["Menebak kata sandi karyawan", "bukan recon sah"],
            ["Mengirim phishing ke karyawan tanpa izin khusus", "di luar scope"],
            ["Dokumen publik menyebut versi CMS lama", "petunjuk permukaan"],
          ],
          [0, 1, 4],
          ["Pisahkan tanda Recon dari aktivitas normal di daftar itu.", "Recon pasif memetakan permukaan serangan."],
          "Recon pasif memetakan permukaan serangan. Baris yang ditandai adalah buktinya.",
          "Bukti Recon terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Recon",
          "Recon tahap awal yang sah dilakukan bagaimana?",
          [
            ["Mengumpulkan informasi publik aset dalam scope tanpa menyerang", true, "Benar. Recon pasif memetakan permukaan serangan."],
            ["Menyerang dulu baru memetakan", false, "Belum tepat. Informasi publik pun bisa jadi petunjuk."],
            ["Mengumpulkan data pribadi karyawan dari bocoran", false, "Belum tepat. Informasi publik pun bisa jadi petunjuk."],
          ],
          ["Ingat tujuan Recon pada konteks di atas.", "Recon pasif memetakan permukaan serangan."],
          "Mengumpulkan informasi publik aset dalam scope tanpa menyerang.",
          "Keputusan Recon diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Recon",
          "Isi keputusan penerapan Recon untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Hasil recon dipakai untuk", terima: ["Memprioritaskan permukaan yang akan dienumerasi"], opsi: ["Langsung mengklaim celah kritis", "Mengabaikan scope", "Memprioritaskan permukaan yang akan dienumerasi"] },
            { label: "Informasi sensitif ditemukan saat recon", terima: ["Dilaporkan ke pemilik sebagai temuan paparan"], opsi: ["Disebar ke publik", "Dipakai untuk pemerasan", "Dilaporkan ke pemilik sebagai temuan paparan"] },
          ],
          "Hasil recon dipakai untuk: {0}; Informasi sensitif ditemukan saat recon: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Recon tetap terikat scope."],
          "Recon tetap terikat scope.",
          "Penerapan Recon tercatat sebagai keputusan tim."
        ),
      ],
      "Recon pasif memetakan permukaan serangan. Informasi publik pun bisa jadi petunjuk.",
      ["Recon pasif memetakan permukaan serangan", "Informasi publik pun bisa jadi petunjuk", "Recon tetap terikat scope"]
    ),
    // Enumeration
    sesi(
      "Enumeration di lab",
      "Di lab simulasi, server uji membuka beberapa layanan. Kamu perlu tahu persis apa yang berjalan.",
      "Kamu bisa mengenali bukti Enumeration, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Enumeration",
          "Tandai baris yang menjadi bukti atau tanda penting Enumeration pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Port dan versi layanan server lab tercatat", "enumeration"],
            ["Direktori aplikasi uji yang bisa diakses akun uji", "enumeration"],
            ["Memindai jaringan kantor tetangga", "di luar scope"],
            ["Menyerang layanan produksi", "di luar scope"],
            ["Pengguna dan peran akun uji terpetakan", "enumeration"],
          ],
          [0, 1, 4],
          ["Pisahkan tanda Enumeration dari aktivitas normal di daftar itu.", "Enumeration memetakan yang benar-benar berjalan."],
          "Enumeration memetakan yang benar-benar berjalan. Baris yang ditandai adalah buktinya.",
          "Bukti Enumeration terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Enumeration",
          "Enumeration bertujuan apa?",
          [
            ["Membuktikan semua celah sekaligus", false, "Belum tepat. Versi lama adalah petunjuk, bukan vonis."],
            ["Mengambil data sebanyak mungkin", false, "Belum tepat. Versi lama adalah petunjuk, bukan vonis."],
            ["Memetakan layanan, versi, dan akses yang benar-benar ada di target scope", true, "Benar. Enumeration memetakan yang benar-benar berjalan."],
          ],
          ["Ingat tujuan Enumeration pada konteks di atas.", "Enumeration memetakan yang benar-benar berjalan."],
          "Memetakan layanan, versi, dan akses yang benar-benar ada di target scope.",
          "Keputusan Enumeration diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Enumeration",
          "Isi keputusan penerapan Enumeration untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Versi layanan lama ditemukan", terima: ["Divalidasi celahnya dengan cara aman dan berizin"], opsi: ["Dianggap pasti aman", "Divalidasi celahnya dengan cara aman dan berizin", "Langsung dieksploitasi di produksi"] },
            { label: "Hasil enumeration dicatat untuk", terima: ["Menentukan validasi berikutnya dan laporan"], opsi: ["Dibagikan ke forum publik", "Menentukan validasi berikutnya dan laporan", "Dihapus setelah uji"] },
          ],
          "Versi layanan lama ditemukan: {0}; Hasil enumeration dicatat untuk: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Semua tetap di dalam scope."],
          "Semua tetap di dalam scope.",
          "Penerapan Enumeration tercatat sebagai keputusan tim."
        ),
      ],
      "Enumeration memetakan yang benar-benar berjalan. Versi lama adalah petunjuk, bukan vonis.",
      ["Enumeration memetakan yang benar-benar berjalan", "Versi lama adalah petunjuk, bukan vonis", "Semua tetap di dalam scope"]
    ),
    // Vulnerability Validation
    sesi(
      "Validasi celah, bukti minimal",
      "Scanner menandai dugaan SQL injection di aplikasi lab. Kamu harus membuktikan tanpa merusak data.",
      "Kamu bisa mengenali bukti Vulnerability Validation, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Vulnerability Validation",
          "Tandai baris yang menjadi bukti atau tanda penting Vulnerability Validation pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Akun dan data uji khusus disediakan", "validasi aman"],
            ["Bukti minimal menunjukkan celah nyata", "cukup untuk laporan"],
            ["Mengunduh seluruh database pelanggan", "berlebihan dan melanggar"],
            ["Menghapus tabel untuk membuktikan akses", "merusak"],
            ["Langkah reproduksi tercatat rapi", "bukti laporan"],
          ],
          [0, 1, 4],
          ["Pisahkan tanda Vulnerability Validation dari aktivitas normal di daftar itu.", "Bukti minimal cukup dan aman."],
          "Bukti minimal cukup dan aman. Baris yang ditandai adalah buktinya.",
          "Bukti Vulnerability Validation terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Vulnerability Validation",
          "Validasi celah yang profesional berhenti di mana?",
          [
            ["Sampai sistem rusak", false, "Belum tepat. Data uji melindungi data asli."],
            ["Di bukti minimal yang membuktikan celah, dengan data uji", true, "Benar. Bukti minimal cukup dan aman."],
            ["Sampai data asli terbawa keluar", false, "Belum tepat. Data uji melindungi data asli."],
          ],
          ["Ingat tujuan Vulnerability Validation pada konteks di atas.", "Bukti minimal cukup dan aman."],
          "Di bukti minimal yang membuktikan celah, dengan data uji.",
          "Keputusan Vulnerability Validation diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Vulnerability Validation",
          "Isi keputusan penerapan Vulnerability Validation untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Dugaan scanner belum terbukti", terima: ["Ditandai belum tervalidasi, bukan temuan pasti"], opsi: ["Ditandai belum tervalidasi, bukan temuan pasti", "Dilaporkan sebagai kritis pasti", "Diabaikan tanpa catatan"] },
            { label: "Setelah validasi berhasil", terima: ["Dokumentasikan dan lanjut ke rekomendasi perbaikan"], opsi: ["Dokumentasikan dan lanjut ke rekomendasi perbaikan", "Perluas serangan ke aset lain", "Jual temuannya"] },
          ],
          "Dugaan scanner belum terbukti: {0}; Setelah validasi berhasil: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Dugaan scanner bukan vonis."],
          "Dugaan scanner bukan vonis.",
          "Penerapan Vulnerability Validation tercatat sebagai keputusan tim."
        ),
      ],
      "Bukti minimal cukup dan aman. Data uji melindungi data asli.",
      ["Bukti minimal cukup dan aman", "Data uji melindungi data asli", "Dugaan scanner bukan vonis"]
    ),
    // Report
    sesi(
      "Laporan yang diperbaiki orang",
      "Laporan pentest sebelumnya 200 halaman tangkapan layar, tidak ada yang diperbaiki.",
      "Kamu bisa mengenali bukti Report, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Report",
          "Tandai baris yang menjadi bukti atau tanda penting Report pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Ringkasan risiko untuk manajemen di awal", "laporan berguna"],
            ["Jalur serangan dan dampak bisnis dijelaskan", "laporan berguna"],
            ["Daftar alat tanpa konteks risiko", "tidak membantu"],
            ["Rekomendasi prioritas dengan pemilik perbaikan", "laporan berguna"],
            ["Istilah teknis tanpa penjelasan dampak", "sulit ditindak"],
          ],
          [0, 1, 3],
          ["Pisahkan tanda Report dari aktivitas normal di daftar itu.", "Laporan menjual perbaikan, bukan ketakutan."],
          "Laporan menjual perbaikan, bukan ketakutan. Baris yang ditandai adalah buktinya.",
          "Bukti Report terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Report",
          "Laporan pentest yang baik membuat apa terjadi?",
          [
            ["Perbaikan terprioritasi karena risiko dan langkahnya jelas", true, "Benar. Laporan menjual perbaikan, bukan ketakutan."],
            ["Ketakutan tanpa arah perbaikan", false, "Belum tepat. Dampak bisnis menggerakkan prioritas."],
            ["Penguji terlihat paling pintar", false, "Belum tepat. Dampak bisnis menggerakkan prioritas."],
          ],
          ["Ingat tujuan Report pada konteks di atas.", "Laporan menjual perbaikan, bukan ketakutan."],
          "Perbaikan terprioritasi karena risiko dan langkahnya jelas.",
          "Keputusan Report diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Report",
          "Isi keputusan penerapan Report untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Temuan kritis ditulis dengan", terima: ["Bukti, dampak, reproduksi aman, dan rekomendasi"], opsi: ["Hanya skor tanpa cerita", "Ancaman ke tim internal", "Bukti, dampak, reproduksi aman, dan rekomendasi"] },
            { label: "Laporan dibagikan ke", terima: ["Pihak berwenang di klien lewat jalur aman"], opsi: ["Media sosial", "Semua karyawan tanpa batas", "Pihak berwenang di klien lewat jalur aman"] },
          ],
          "Temuan kritis ditulis dengan: {0}; Laporan dibagikan ke: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Laporan rahasia dijaga jalurnya."],
          "Laporan rahasia dijaga jalurnya.",
          "Penerapan Report tercatat sebagai keputusan tim."
        ),
      ],
      "Laporan menjual perbaikan, bukan ketakutan. Dampak bisnis menggerakkan prioritas.",
      ["Laporan menjual perbaikan, bukan ketakutan", "Dampak bisnis menggerakkan prioritas", "Laporan rahasia dijaga jalurnya"]
    ),
    // Retest
    sesi(
      "Retest membuktikan tertutup",
      "Tim pengembang mengaku celah otorisasi sudah diperbaiki dan siap rilis.",
      "Kamu bisa mengenali bukti Retest, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Retest",
          "Tandai baris yang menjadi bukti atau tanda penting Retest pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Uji ulang kasus yang sama dengan akun uji", "retest"],
            ["Kasus tetangga sejenis ikut diperiksa", "regresi celah"],
            ["Percaya pengakuan tanpa uji", "bukan retest"],
            ["Rilis dulu, retest kapan-kapan", "berisiko"],
            ["Hasil retest tercatat lulus atau gagal", "bukti penutup"],
          ],
          [0, 1, 4],
          ["Pisahkan tanda Retest dari aktivitas normal di daftar itu.", "Retest membuktikan, bukan percaya."],
          "Retest membuktikan, bukan percaya. Baris yang ditandai adalah buktinya.",
          "Bukti Retest terpetakan untuk langkah berikutnya."
        ),
        urut(
          "Urutkan proses: Retest",
          "Retest yang benar membuktikan apa?",
          [
            "Sepakati scope dan izin tertulis pemilik sistem",
            "Recon dan enumeration aset dalam scope",
            "Validasi celah dengan data uji, bukti minimal",
            "Laporan risiko dan rekomendasi prioritas",
            "Retest setelah perbaikan membuktikan tertutup",
          ],
          ["Mulai dari langkah yang membuat langkah berikutnya aman dan sah.", "Varian sejenis ikut diuji."],
          "Varian sejenis ikut diuji. Urutan ini menjaga bukti dan izin tetap utuh.",
          "Urutan Retest tersusun dan siap dijalankan."
        ),
        isi(
          "Tantangan: terapkan Retest",
          "Isi keputusan penerapan Retest untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Retest masih gagal", terima: ["Temuan dibuka lagi dengan bukti baru"], opsi: ["Disembunyikan dari manajemen", "Temuan dibuka lagi dengan bukti baru", "Ditutup demi jadwal rilis"] },
            { label: "Retest lulus dicatat sebagai", terima: ["Penutup temuan dengan tanggal dan bukti uji"], opsi: ["Jaminan aman selamanya", "Penutup temuan dengan tanggal dan bukti uji", "Hapus seluruh riwayat temuan"] },
          ],
          "Retest masih gagal: {0}; Retest lulus dicatat sebagai: {1}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Lulus retest bukan jaminan selamanya."],
          "Lulus retest bukan jaminan selamanya.",
          "Penerapan Retest tercatat sebagai keputusan tim."
        ),
      ],
      "Retest membuktikan, bukan percaya. Varian sejenis ikut diuji.",
      ["Retest membuktikan, bukan percaya", "Varian sejenis ikut diuji", "Lulus retest bukan jaminan selamanya"]
    ),
  ],
}
