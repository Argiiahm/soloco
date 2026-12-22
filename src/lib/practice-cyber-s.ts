import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai } from "./practice-build"

/* Praktik Keamanan Siber course 37-38 (16 lesson):
   Threat Intelligence dan Social Engineering Awareness.
   Defensif dan legal: malware hanya analisis aman di lab terisolasi
   tanpa membuat atau menyebarkan malware, social engineering untuk
   kesadaran dan verifikasi. */

export const PRACTICE_CYBER_S: Record<number, PracticeSession[]> = {
  37: [
    // Threat Intelligence
    sesi(
      "Intelijen yang mengubah keputusan",
      "Perusahaan menerima ribuan indikator tiap hari tetapi tidak ada keputusan yang berubah. Kamu membenahi threat intelligence.",
      "Kamu bisa mengenali bukti Threat Intelligence, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Threat Intelligence",
          "Tandai baris yang menjadi bukti atau tanda penting Threat Intelligence pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Laporan menyebut kelompok penyerang menargetkan logistik Indonesia", "relevan untuk keputusan"],
            ["Indikator terverifikasi dari kampanye aktif", "bisa diburu sekarang"],
            ["Penilaian risiko untuk pimpinan dengan rekomendasi", "mengubah keputusan"],
            ["Daftar 10 ribu IP tanpa konteks", "data mentah"],
            ["Berita serangan di negara lain tanpa kaitan", "belum jadi intelijen"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Threat Intelligence dari aktivitas normal di daftar itu.", "Intelijen mengubah keputusan."],
          "Intelijen mengubah keputusan. Baris yang ditandai adalah buktinya.",
          "Bukti Threat Intelligence terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Threat Intelligence",
          "Threat intelligence berbeda dari data mentah karena?",
          [
            ["Sudah dianalisis, relevan dengan organisasi, dan mengubah keputusan atau deteksi", true, "Benar. Intelijen mengubah keputusan."],
            ["Jumlahnya lebih banyak", false, "Belum tepat. Relevansi mengalahkan volume."],
            ["Datangnya dari vendor", false, "Belum tepat. Rekomendasi adalah penutup wajib."],
          ],
          ["Ingat tujuan Threat Intelligence pada konteks di atas.", "Intelijen mengubah keputusan."],
          "Sudah dianalisis, relevan dengan organisasi, dan mengubah keputusan atau deteksi.",
          "Keputusan Threat Intelligence diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Threat Intelligence",
          "Isi keputusan penerapan Threat Intelligence untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Kebutuhan intelijen dirumuskan dari", terima: ["risiko dan aset perusahaan logistik"], opsi: ["Semua ancaman dunia", "Tren media sosial", "Risiko dan aset perusahaan logistik"] },
            { label: "Setiap produk intelijen ditutup dengan", terima: ["rekomendasi tindakan yang jelas"], opsi: ["Daftar indikator saja", "Tidak ada kesimpulan", "Rekomendasi tindakan yang jelas"] },
          ],
          "Kebutuhan intelijen dirumuskan dari: {{0}}; Setiap produk intelijen ditutup dengan: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Rekomendasi adalah penutup wajib."],
          "Rekomendasi adalah penutup wajib.",
          "Penerapan Threat Intelligence tercatat sebagai keputusan tim."
        ),
      ],
      "Intelijen mengubah keputusan. Relevansi mengalahkan volume.",
      ["Intelijen mengubah keputusan", "Relevansi mengalahkan volume", "Rekomendasi adalah penutup wajib"]
    ),
    // Strategic
    sesi(
      "Intelijen untuk pimpinan",
      "Direksi bertanya apakah investasi keamanan tahun depan perlu naik. Kamu menyiapkan intelijen strategis.",
      "Kamu bisa mengenali bukti Strategic, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Strategic",
          "Tandai baris yang menjadi bukti atau tanda penting Strategic pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Tren serangan ransomware ke sektor logistik naik", "gambaran strategis"],
            ["Regulasi perlindungan data memperketat kewajiban", "konteks strategis"],
            ["Kelompok penyerang mengincar rantai pasok", "ancaman jangka panjang"],
            ["Hash malware hari ini", "taktis, bukan strategis"],
            ["IP C2 semalam", "taktis"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Strategic dari aktivitas normal di daftar itu.", "Strategis untuk keputusan pimpinan."],
          "Strategis untuk keputusan pimpinan. Baris yang ditandai adalah buktinya.",
          "Bukti Strategic terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Strategic",
          "Intelijen strategis menjawab pertanyaan siapa?",
          [
            ["Analis jaga malam: IP apa diblokir", false, "Belum tepat. Horizon panjang."],
            ["Helpdesk: password siapa direset", false, "Belum tepat. Risiko bisnis, bukan indikator."],
            ["Pimpinan: ancaman besar apa yang mengancam bisnis dan investasi apa yang masuk akal", true, "Benar. Strategis untuk keputusan pimpinan."],
          ],
          ["Ingat tujuan Strategic pada konteks di atas.", "Strategis untuk keputusan pimpinan."],
          "Pimpinan: ancaman besar apa yang mengancam bisnis dan investasi apa yang masuk akal.",
          "Keputusan Strategic diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Strategic",
          "Isi keputusan penerapan Strategic untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Produk strategis berbentuk", terima: ["penilaian risiko dan rekomendasi investasi"], opsi: ["Alert mentah", "Penilaian risiko dan rekomendasi investasi", "Daftar hash"] },
            { label: "Horizon strategis adalah", terima: ["bulan sampai tahun ke depan"], opsi: ["Kemarin", "Bulan sampai tahun ke depan", "Jam ini"] },
          ],
          "Produk strategis berbentuk: {{0}}; Horizon strategis adalah: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Risiko bisnis, bukan indikator."],
          "Risiko bisnis, bukan indikator.",
          "Penerapan Strategic tercatat sebagai keputusan tim."
        ),
      ],
      "Strategis untuk keputusan pimpinan. Horizon panjang.",
      ["Strategis untuk keputusan pimpinan", "Horizon panjang", "Risiko bisnis, bukan indikator"]
    ),
    // Tactical
    sesi(
      "Intelijen untuk analis deteksi",
      "Analis SOC butuh tahu teknik yang sedang dipakai penyerang agar rule-nya relevan. Kamu menyusun intelijen taktis.",
      "Kamu bisa mengenali bukti Tactical, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Tactical",
          "Tandai baris yang menjadi bukti atau tanda penting Tactical pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Teknik scheduled task dari Downloads sedang marak", "TTP untuk deteksi"],
            ["Pola beacon 60 detik ke domain baru", "perilaku terdeteksi"],
            ["Lampiran Word membuka PowerShell", "rantai serangan"],
            ["Visi perusahaan lima tahun", "bukan taktis"],
            ["Anggaran tahunan", "bukan taktis"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Tactical dari aktivitas normal di daftar itu.", "Taktis = teknik untuk deteksi."],
          "Taktis = teknik untuk deteksi. Baris yang ditandai adalah buktinya.",
          "Bukti Tactical terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Tactical",
          "Keluaran intelijen taktis yang berguna bagi SOC?",
          [
            ["Laporan tahunan", false, "Belum tepat. Log pendukung menentukan bisa tidaknya."],
            ["Teknik dan perilaku penyerang yang bisa diterjemahkan jadi rule deteksi dan hunting", true, "Benar. Taktis = teknik untuk deteksi."],
            ["Daftar IP tanpa konteks", false, "Belum tepat. ATT&CK menjembatani intelijen dan rule."],
          ],
          ["Ingat tujuan Tactical pada konteks di atas.", "Taktis = teknik untuk deteksi."],
          "Teknik dan perilaku penyerang yang bisa diterjemahkan jadi rule deteksi dan hunting.",
          "Keputusan Tactical diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Tactical",
          "Isi keputusan penerapan Tactical untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Setiap teknik taktis dipetakan ke", terima: ["mitre att&ck dan log yang"], opsi: ["MITRE ATT&CK dan log yang dibutuhkan", "Anggaran", "Struktur organisasi"] },
            { label: "Rule baru dari intelijen taktis", terima: ["diuji sebelum dipasang ke produksi"], opsi: ["Diuji sebelum dipasang ke produksi", "Langsung dipasang", "Tidak dibuat"] },
          ],
          "Setiap teknik taktis dipetakan ke: {{0}}; Rule baru dari intelijen taktis: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Log pendukung menentukan bisa tidaknya."],
          "Log pendukung menentukan bisa tidaknya.",
          "Penerapan Tactical tercatat sebagai keputusan tim."
        ),
      ],
      "Taktis = teknik untuk deteksi. ATT&CK menjembatani intelijen dan rule.",
      ["Taktis = teknik untuk deteksi", "ATT&CK menjembatani intelijen dan rule", "Log pendukung menentukan bisa tidaknya"]
    ),
    // Operational
    sesi(
      "Intelijen kampanye yang sedang berjalan",
      "Kampanye phishing menargetkan perusahaan logistik minggu ini. Kamu menyusun intelijen operasional.",
      "Kamu bisa mengenali bukti Operational, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Operational",
          "Tandai baris yang menjadi bukti atau tanda penting Operational pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Domain lookalike perusahaan terdaftar kemarin", "kampanye aktif"],
            ["Email phishing memakai nama proyek asli", "target spesifik"],
            ["Waktu kirim bertepatan jam sibuk gudang", "pola kampanye"],
            ["Tren serangan lima tahun lalu", "bukan operasional"],
            ["Hash malware lama 2020", "tidak aktif"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Operational dari aktivitas normal di daftar itu.", "Operasional = kampanye aktif saat ini."],
          "Operasional = kampanye aktif saat ini. Baris yang ditandai adalah buktinya.",
          "Bukti Operational terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Operational",
          "Tindakan operasional yang tepat minggu ini?",
          [
            ["Blokir domain lookalike, buru email serupa, dan peringatkan karyawan dengan contoh pola kampanye", true, "Benar. Operasional = kampanye aktif saat ini."],
            ["Tunggu laporan tahunan", false, "Belum tepat. Tindakan minggu ini, bukan tahun ini."],
            ["Abaikan karena belum ada korban", false, "Belum tepat. Peringatan spesifik menyelamatkan."],
          ],
          ["Ingat tujuan Operational pada konteks di atas.", "Operasional = kampanye aktif saat ini."],
          "Blokir domain lookalike, buru email serupa, dan peringatkan karyawan dengan contoh pola kampanye.",
          "Keputusan Operational diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Operational",
          "Isi keputusan penerapan Operational untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Peringatan ke karyawan menyebut", terima: ["pola email kampanye saat ini"], opsi: ["Nama karyawan yang klik", "Tidak ada peringatan", "Pola email kampanye saat ini tanpa menyalahkan"] },
            { label: "Indikator kampanye diburu di", terima: ["email gateway dan log dns"], opsi: ["Hanya inbox satu orang", "Tidak diburu", "Email gateway dan log DNS"] },
          ],
          "Peringatan ke karyawan menyebut: {{0}}; Indikator kampanye diburu di: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Peringatan spesifik menyelamatkan."],
          "Peringatan spesifik menyelamatkan.",
          "Penerapan Operational tercatat sebagai keputusan tim."
        ),
      ],
      "Operasional = kampanye aktif saat ini. Tindakan minggu ini, bukan tahun ini.",
      ["Operasional = kampanye aktif saat ini", "Tindakan minggu ini, bukan tahun ini", "Peringatan spesifik menyelamatkan"]
    ),
    // TTP
    sesi(
      "Teknik lebih awet dari indikator",
      "Penyerang mengganti domain dan hash tiap hari, tetapi caranya tetap sama. Kamu fokus ke TTP.",
      "Kamu bisa mengenali bukti TTP, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: TTP",
          "Tandai baris yang menjadi bukti atau tanda penting TTP pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Selalu masuk lewat lampiran Word", "taktik awal konsisten"],
            ["Selalu persistence scheduled task", "teknik konsisten"],
            ["Selalu beacon berkala kecil", "perilaku konsisten"],
            ["Domain berganti tiap hari", "indikator mudah berubah"],
            ["Hash berkas selalu baru", "indikator mudah berubah"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda TTP dari aktivitas normal di daftar itu.", "TTP mahal diubah penyerang."],
          "TTP mahal diubah penyerang. Baris yang ditandai adalah buktinya.",
          "Bukti TTP terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: TTP",
          "Kenapa deteksi berbasis TTP lebih tahan lama?",
          [
            ["TTP lebih mudah dihafal", false, "Belum tepat. Perilaku mengalahkan indikator."],
            ["Domain tidak bisa diblokir", false, "Belum tepat. Indikator untuk kecepatan, TTP untuk ketahanan."],
            ["Mengubah teknik memaksa penyerang mengubah cara kerja, jauh lebih mahal daripada mengganti domain", true, "Benar. TTP mahal diubah penyerang."],
          ],
          ["Ingat tujuan TTP pada konteks di atas.", "TTP mahal diubah penyerang."],
          "Mengubah teknik memaksa penyerang mengubah cara kerja, jauh lebih mahal daripada mengganti domain.",
          "Keputusan TTP diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan TTP",
          "Isi keputusan penerapan TTP untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Rule deteksi ditulis pada level", terima: ["perilaku dan teknik penyerang"], opsi: ["Satu hash saja", "Perilaku dan teknik penyerang", "Satu domain saja"] },
            { label: "Indikator mudah berubah tetap dipakai untuk", terima: ["hunting cepat jangka pendek"], opsi: ["Mengganti deteksi perilaku", "Hunting cepat jangka pendek", "Strategi lima tahun"] },
          ],
          "Rule deteksi ditulis pada level: {{0}}; Indikator mudah berubah tetap dipakai untuk: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Indikator untuk kecepatan, TTP untuk ketahanan."],
          "Indikator untuk kecepatan, TTP untuk ketahanan.",
          "Penerapan TTP tercatat sebagai keputusan tim."
        ),
      ],
      "TTP mahal diubah penyerang. Perilaku mengalahkan indikator.",
      ["TTP mahal diubah penyerang", "Perilaku mengalahkan indikator", "Indikator untuk kecepatan, TTP untuk ketahanan"]
    ),
    // Pyramid of Pain
    sesi(
      "Menyakiti penyerang di level yang tepat",
      "Kamu memilih level deteksi yang paling menyakitkan bagi penyerang menurut Pyramid of Pain.",
      "Kamu bisa mengenali bukti Pyramid of Pain, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Pyramid of Pain",
          "Tandai baris yang menjadi bukti atau tanda penting Pyramid of Pain pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Deteksi teknik persistence mereka", "level TTP, paling menyakitkan"],
            ["Blokir alat yang mereka pakai", "level tools"],
            ["Blokir domain C2 hari ini", "level domain, mudah diganti"],
            ["Blokir satu hash berkas", "level termudah diganti"],
            ["Blokir satu IP", "mudah diganti"],
          ],
          [0, 1],
          ["Pisahkan tanda Pyramid of Pain dari aktivitas normal di daftar itu.", "Semakin tinggi piramida, semakin sakit."],
          "Semakin tinggi piramida, semakin sakit. Baris yang ditandai adalah buktinya.",
          "Bukti Pyramid of Pain terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Pyramid of Pain",
          "Puncak Pyramid of Pain adalah apa?",
          [
            ["Alamat IP", false, "Belum tepat. Indikator tetap berguna jangka pendek."],
            ["TTP: memaksa penyerang mengubah perilaku adalah yang paling menyakitkan", true, "Benar. Semakin tinggi piramida, semakin sakit."],
            ["Hash berkas", false, "Belum tepat. TTP di puncak."],
          ],
          ["Ingat tujuan Pyramid of Pain pada konteks di atas.", "Semakin tinggi piramida, semakin sakit."],
          "TTP: memaksa penyerang mengubah perilaku adalah yang paling menyakitkan.",
          "Keputusan Pyramid of Pain diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Pyramid of Pain",
          "Isi keputusan penerapan Pyramid of Pain untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Investasi deteksi diarahkan ke", terima: ["perilaku dan teknik penyerang"], opsi: ["Perilaku dan teknik penyerang", "Hash harian saja", "IP harian saja"] },
            { label: "Blokir indikator tetap dilakukan untuk", terima: ["memutus kampanye yang sedang berjalan"], opsi: ["Memutus kampanye yang sedang berjalan", "Satu-satunya strategi", "Pamer jumlah blokir"] },
          ],
          "Investasi deteksi diarahkan ke: {{0}}; Blokir indikator tetap dilakukan untuk: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Indikator tetap berguna jangka pendek."],
          "Indikator tetap berguna jangka pendek.",
          "Penerapan Pyramid of Pain tercatat sebagai keputusan tim."
        ),
      ],
      "Semakin tinggi piramida, semakin sakit. TTP di puncak.",
      ["Semakin tinggi piramida, semakin sakit", "TTP di puncak", "Indikator tetap berguna jangka pendek"]
    ),
    // Threat Actor
    sesi(
      "Siapa yang mengincar kita",
      "Perusahaan logistik menilai kelompok penyerang mana yang realistis mengincarnya.",
      "Kamu bisa mengenali bukti Threat Actor, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Threat Actor",
          "Tandai baris yang menjadi bukti atau tanda penting Threat Actor pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Kelompok ransomware menargetkan logistik Asia Tenggara", "relevan"],
            ["Penipu BEC mengincar bagian keuangan", "relevan"],
            ["Orang dalam dengan akses gudang", "ancaman internal"],
            ["Kelompok negara yang mengincar satelit", "tidak relevan langsung"],
            ["Hacker film fiksi", "bukan ancaman nyata"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Threat Actor dari aktivitas normal di daftar itu.", "Relevansi aktor menentukan prioritas."],
          "Relevansi aktor menentukan prioritas. Baris yang ditandai adalah buktinya.",
          "Bukti Threat Actor terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Threat Actor",
          "Profil threat actor yang berguna memuat apa?",
          [
            ["Motivasi, kemampuan, target khas, dan teknik yang mereka pakai terhadap organisasi seperti kita", true, "Benar. Relevansi aktor menentukan prioritas."],
            ["Nama keren kelompoknya saja", false, "Belum tepat. Motivasi dan teknik, bukan nama."],
            ["Semua kelompok di dunia", false, "Belum tepat. Ancaman internal juga aktor."],
          ],
          ["Ingat tujuan Threat Actor pada konteks di atas.", "Relevansi aktor menentukan prioritas."],
          "Motivasi, kemampuan, target khas, dan teknik yang mereka pakai terhadap organisasi seperti kita.",
          "Keputusan Threat Actor diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Threat Actor",
          "Isi keputusan penerapan Threat Actor untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Prioritas pertahanan disusun dari", terima: ["aktor yang relevan dengan sektor"], opsi: ["Aktor paling terkenal", "Urutan abjad", "Aktor yang relevan dengan sektor dan ukuran perusahaan"] },
            { label: "Profil aktor diperbarui saat", terima: ["kampanye atau teknik mereka berubah"], opsi: ["Tidak pernah", "Tiap hari tanpa alasan", "Kampanye atau teknik mereka berubah"] },
          ],
          "Prioritas pertahanan disusun dari: {{0}}; Profil aktor diperbarui saat: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Ancaman internal juga aktor."],
          "Ancaman internal juga aktor.",
          "Penerapan Threat Actor tercatat sebagai keputusan tim."
        ),
      ],
      "Relevansi aktor menentukan prioritas. Motivasi dan teknik, bukan nama.",
      ["Relevansi aktor menentukan prioritas", "Motivasi dan teknik, bukan nama", "Ancaman internal juga aktor"]
    ),
    // STIX
    sesi(
      "Berbagi intelijen dengan format baku",
      "Komunitas keamanan sektor logistik berbagi indikator. Kamu memakai STIX agar mesin bisa membacanya.",
      "Kamu bisa mengenali bukti STIX, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: STIX",
          "Tandai baris yang menjadi bukti atau tanda penting STIX pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Indikator dengan pola, kepercayaan, dan masa berlaku", "objek STIX lengkap"],
            ["Hubungan kampanye memakai indikator tertentu", "relasi STIX"],
            ["Sumber dan waktu pengamatan tercatat", "provenans"],
            ["Tangkapan layar daftar IP", "tidak bisa diproses mesin"],
            ["Pesan chat tanpa struktur", "tidak baku"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda STIX dari aktivitas normal di daftar itu.", "STIX membuat intelijen bisa dipertukarkan mesin."],
          "STIX membuat intelijen bisa dipertukarkan mesin. Baris yang ditandai adalah buktinya.",
          "Bukti STIX terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: STIX",
          "Keunggulan format baku seperti STIX?",
          [
            ["Terlihat lebih resmi", false, "Belum tepat. Konteks dan kepercayaan wajib."],
            ["Lebih panjang", false, "Belum tepat. Verifikasi sebelum bertindak."],
            ["Intelijen bisa dipertukarkan dan diproses otomatis antarorganisasi tanpa tafsir manual", true, "Benar. STIX membuat intelijen bisa dipertukarkan mesin."],
          ],
          ["Ingat tujuan STIX pada konteks di atas.", "STIX membuat intelijen bisa dipertukarkan mesin."],
          "Intelijen bisa dipertukarkan dan diproses otomatis antarorganisasi tanpa tafsir manual.",
          "Keputusan STIX diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan STIX",
          "Isi keputusan penerapan STIX untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Setiap indikator dibagikan dengan", terima: ["konteks, kepercayaan, dan masa berlaku"], opsi: ["Selamanya berlaku", "Konteks, kepercayaan, dan masa berlaku", "Tanpa konteks"] },
            { label: "Indikator dari komunitas sebelum diblokir", terima: ["diverifikasi relevansi dan kepercayaannya"], opsi: ["Diabaikan semua", "Diverifikasi relevansi dan kepercayaannya", "Langsung blokir semua"] },
          ],
          "Setiap indikator dibagikan dengan: {{0}}; Indikator dari komunitas sebelum diblokir: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Verifikasi sebelum bertindak."],
          "Verifikasi sebelum bertindak.",
          "Penerapan STIX tercatat sebagai keputusan tim."
        ),
      ],
      "STIX membuat intelijen bisa dipertukarkan mesin. Konteks dan kepercayaan wajib.",
      ["STIX membuat intelijen bisa dipertukarkan mesin", "Konteks dan kepercayaan wajib", "Verifikasi sebelum bertindak"]
    ),
  ],
  38: [
    // Phishing
    sesi(
      "Kenali email pancingan",
      "Karyawan menerima email mengaku dari bank meminta verifikasi akun. Kamu melatih cara mengenalinya dengan aman.",
      "Kamu bisa mengenali bukti Phishing, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Phishing",
          "Tandai baris yang menjadi bukti atau tanda penting Phishing pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Pengirim dari domain mirip bank, bukan domain resmi", "pengirim palsu"],
            ["Mendesak klik dalam 1 jam atau akun ditutup", "tekanan waktu"],
            ["Tautan menuju halaman login tiruan", "tujuan palsu"],
            ["Email resmi dari domain bank tanpa tautan login", "ciri sah"],
            ["Notifikasi aplikasi bank di ponsel", "jalur resmi"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Phishing dari aktivitas normal di daftar itu.", "Tekanan waktu adalah senjata phishing."],
          "Tekanan waktu adalah senjata phishing. Baris yang ditandai adalah buktinya.",
          "Bukti Phishing terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Phishing",
          "Tindakan aman saat menerima email seperti itu?",
          [
            ["Jangan klik, laporkan ke tim keamanan, dan hubungi bank lewat nomor resmi di kartu", true, "Benar. Tekanan waktu adalah senjata phishing."],
            ["Klik untuk memeriksa", false, "Belum tepat. Verifikasi lewat jalur resmi."],
            ["Balas meminta bukti", false, "Belum tepat. Laporkan, jangan hanya hapus."],
          ],
          ["Ingat tujuan Phishing pada konteks di atas.", "Tekanan waktu adalah senjata phishing."],
          "Jangan klik, laporkan ke tim keamanan, dan hubungi bank lewat nomor resmi di kartu.",
          "Keputusan Phishing diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Phishing",
          "Isi keputusan penerapan Phishing untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Verifikasi dilakukan lewat", terima: ["jalur resmi yang dikenal, bukan"], opsi: ["Tautan di email", "Nomor di email itu", "Jalur resmi yang dikenal, bukan dari email itu"] },
            { label: "Email mencurigakan diteruskan sebagai", terima: ["laporan phishing ke tim keamanan"], opsi: ["Dihapus diam-diam", "Diteruskan ke rekan", "Laporan phishing ke tim keamanan"] },
          ],
          "Verifikasi dilakukan lewat: {{0}}; Email mencurigakan diteruskan sebagai: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Laporkan, jangan hanya hapus."],
          "Laporkan, jangan hanya hapus.",
          "Penerapan Phishing tercatat sebagai keputusan tim."
        ),
      ],
      "Tekanan waktu adalah senjata phishing. Verifikasi lewat jalur resmi.",
      ["Tekanan waktu adalah senjata phishing", "Verifikasi lewat jalur resmi", "Laporkan, jangan hanya hapus"]
    ),
    // Spear Phishing
    sesi(
      "Pancingan yang menyebut nama proyek",
      "Email menyebut nama proyek asli dan nama atasan, meminta transfer mendesak. Kamu menilai spear phishing.",
      "Kamu bisa mengenali bukti Spear Phishing, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Spear Phishing",
          "Tandai baris yang menjadi bukti atau tanda penting Spear Phishing pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Menyebut nama proyek dan jadwal asli", "riset target"],
            ["Mengaku direktur, meminta rahasia", "otoritas palsu"],
            ["Rekening tujuan baru belum pernah dipakai", "tanda BEC"],
            ["Email undangan rapat dari kalender resmi", "sah"],
            ["Pengumuman HR di portal internal", "sah"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Spear Phishing dari aktivitas normal di daftar itu.", "Personalisasi bukan keaslian."],
          "Personalisasi bukan keaslian. Baris yang ditandai adalah buktinya.",
          "Bukti Spear Phishing terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Spear Phishing",
          "Kenapa spear phishing lebih berbahaya dari phishing massal?",
          [
            ["Lampiran lebih besar", false, "Belum tepat. Verifikasi di luar email."],
            ["Dikirim lebih sering", false, "Belum tepat. Rahasia dan mendesak adalah bendera merah."],
            ["Personalisasi dari riset membuat pesan terasa sah dan melewati kewaspadaan umum", true, "Benar. Personalisasi bukan keaslian."],
          ],
          ["Ingat tujuan Spear Phishing pada konteks di atas.", "Personalisasi bukan keaslian."],
          "Personalisasi dari riset membuat pesan terasa sah dan melewati kewaspadaan umum.",
          "Keputusan Spear Phishing diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Spear Phishing",
          "Isi keputusan penerapan Spear Phishing untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Permintaan transfer mendesak selalu", terima: ["diverifikasi lewat telepon ke nomor"], opsi: ["Dirahasiakan dari tim", "Diverifikasi lewat telepon ke nomor yang dikenal", "Diproses karena dari direktur"] },
            { label: "Detail proyek asli di email", terima: ["bukan bukti keaslian pengirim"], opsi: ["Alasan untuk percaya", "Bukan bukti keaslian pengirim", "Membuktikan email sah"] },
          ],
          "Permintaan transfer mendesak selalu: {{0}}; Detail proyek asli di email: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Rahasia dan mendesak adalah bendera merah."],
          "Rahasia dan mendesak adalah bendera merah.",
          "Penerapan Spear Phishing tercatat sebagai keputusan tim."
        ),
      ],
      "Personalisasi bukan keaslian. Verifikasi di luar email.",
      ["Personalisasi bukan keaslian", "Verifikasi di luar email", "Rahasia dan mendesak adalah bendera merah"]
    ),
    // Pretexting
    sesi(
      "Cerita palsu yang meyakinkan",
      "Seseorang menelepon mengaku teknisi vendor meminta password untuk perbaikan mendesak. Kamu merespons pretexting.",
      "Kamu bisa mengenali bukti Pretexting, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Pretexting",
          "Tandai baris yang menjadi bukti atau tanda penting Pretexting pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Mengaku vendor tetapi tidak bisa menyebut nomor tiket", "identitas tak terverifikasi"],
            ["Meminta password lewat telepon", "tidak pernah sah"],
            ["Menekan dengan ancaman sistem mati", "tekanan psikologis"],
            ["Teknisi resmi datang dengan surat tugas terverifikasi", "sah"],
            ["Helpdesk mereset lewat prosedur resmi", "sah"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Pretexting dari aktivitas normal di daftar itu.", "Cerita meyakinkan bukan verifikasi."],
          "Cerita meyakinkan bukan verifikasi. Baris yang ditandai adalah buktinya.",
          "Bukti Pretexting terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Pretexting",
          "Respons yang benar terhadap penelepon itu?",
          [
            ["Berikan kode MFA saja", false, "Belum tepat. Laporkan percobaannya."],
            ["Tolak memberi kredensial, tutup, dan hubungi vendor lewat nomor resmi untuk verifikasi", true, "Benar. Cerita meyakinkan bukan verifikasi."],
            ["Berikan password sementara", false, "Belum tepat. Password tidak pernah lewat telepon."],
          ],
          ["Ingat tujuan Pretexting pada konteks di atas.", "Cerita meyakinkan bukan verifikasi."],
          "Tolak memberi kredensial, tutup, dan hubungi vendor lewat nomor resmi untuk verifikasi.",
          "Keputusan Pretexting diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Pretexting",
          "Isi keputusan penerapan Pretexting untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Kredensial tidak pernah diberikan lewat", terima: ["telepon atau chat kepada siapa"], opsi: ["Telepon atau chat kepada siapa pun", "Prosedur resmi helpdesk", "Portal resmi perusahaan"] },
            { label: "Percobaan pretexting dilaporkan ke", terima: ["tim keamanan dengan detail penelepon"], opsi: ["Tim keamanan dengan detail penelepon", "Tidak dilaporkan", "Grup umum"] },
          ],
          "Kredensial tidak pernah diberikan lewat: {{0}}; Percobaan pretexting dilaporkan ke: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Laporkan percobaannya."],
          "Laporkan percobaannya.",
          "Penerapan Pretexting tercatat sebagai keputusan tim."
        ),
      ],
      "Cerita meyakinkan bukan verifikasi. Password tidak pernah lewat telepon.",
      ["Cerita meyakinkan bukan verifikasi", "Password tidak pernah lewat telepon", "Laporkan percobaannya"]
    ),
    // BEC
    sesi(
      "Perubahan rekening vendor",
      "Bagian keuangan menerima email perubahan rekening vendor hari ini juga, rahasia, jangan telepon siapa pun. Kamu menghentikan BEC.",
      "Kamu bisa mengenali bukti BEC, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: BEC",
          "Tandai baris yang menjadi bukti atau tanda penting BEC pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Rekening vendor berubah mendadak", "pola BEC klasik"],
            ["Larangan menelepon untuk verifikasi", "menghalangi pemeriksaan"],
            ["Domain pengirim mirip domain vendor", "lookalike"],
            ["Invoice rutin rekening lama dari portal vendor", "sah"],
            ["Perubahan rekening lewat surat resmi terverifikasi", "prosedur sah"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda BEC dari aktivitas normal di daftar itu.", "BEC menyerang proses, bukan teknologi."],
          "BEC menyerang proses, bukan teknologi. Baris yang ditandai adalah buktinya.",
          "Bukti BEC terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: BEC",
          "Kontrol yang paling efektif menghentikan BEC?",
          [
            ["Verifikasi perubahan rekening lewat nomor lama yang dikenal dan persetujuan dua orang", true, "Benar. BEC menyerang proses, bukan teknologi."],
            ["Memeriksa ejaan email", false, "Belum tepat. Callback nomor lama menyelamatkan."],
            ["Membayar lebih cepat", false, "Belum tepat. Dua persetujuan untuk uang keluar."],
          ],
          ["Ingat tujuan BEC pada konteks di atas.", "BEC menyerang proses, bukan teknologi."],
          "Verifikasi perubahan rekening lewat nomor lama yang dikenal dan persetujuan dua orang.",
          "Keputusan BEC diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan BEC",
          "Isi keputusan penerapan BEC untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Perubahan rekening vendor wajib", terima: ["callback ke nomor lama dan"], opsi: ["Cukup email direktur", "Cukup invoice baru", "Callback ke nomor lama dan persetujuan dua orang"] },
            { label: "Email BEC yang terdeteksi", terima: ["dilaporkan dan diburu email serupa"], opsi: ["Dihapus satu saja", "Dibalas penipu", "Dilaporkan dan diburu email serupa di gateway"] },
          ],
          "Perubahan rekening vendor wajib: {{0}}; Email BEC yang terdeteksi: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Dua persetujuan untuk uang keluar."],
          "Dua persetujuan untuk uang keluar.",
          "Penerapan BEC tercatat sebagai keputusan tim."
        ),
      ],
      "BEC menyerang proses, bukan teknologi. Callback nomor lama menyelamatkan.",
      ["BEC menyerang proses, bukan teknologi", "Callback nomor lama menyelamatkan", "Dua persetujuan untuk uang keluar"]
    ),
    // Vishing
    sesi(
      "Suara yang mengaku bank",
      "Karyawan ditelepon mengaku bank, menyebut sebagian data asli, meminta kode OTP. Kamu melatih respons vishing.",
      "Kamu bisa mengenali bukti Vishing, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Vishing",
          "Tandai baris yang menjadi bukti atau tanda penting Vishing pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Meminta kode OTP lewat telepon", "tidak pernah sah"],
            ["Menyebut data pribadi sebagian", "hasil kebocoran data"],
            ["Mengancam rekening dibekukan hari ini", "tekanan"],
            ["Bank meminta datang ke cabang dengan KTP", "jalur resmi"],
            ["Notifikasi resmi di aplikasi bank", "jalur resmi"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Vishing dari aktivitas normal di daftar itu.", "OTP tidak pernah dibagikan."],
          "OTP tidak pernah dibagikan. Baris yang ditandai adalah buktinya.",
          "Bukti Vishing terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Vishing",
          "Kode OTP boleh diberikan kepada siapa?",
          [
            ["Petugas bank yang menelepon", false, "Belum tepat. Data bocor membuat penipu meyakinkan."],
            ["Atasan kantor", false, "Belum tepat. Jalur resmi dari kartu, bukan penelepon."],
            ["Tidak kepada siapa pun, termasuk yang mengaku bank; OTP hanya untuk dimasukkan sendiri di aplikasi resmi", true, "Benar. OTP tidak pernah dibagikan."],
          ],
          ["Ingat tujuan Vishing pada konteks di atas.", "OTP tidak pernah dibagikan."],
          "Tidak kepada siapa pun, termasuk yang mengaku bank; OTP hanya untuk dimasukkan sendiri di aplikasi resmi.",
          "Keputusan Vishing diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Vishing",
          "Isi keputusan penerapan Vishing untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Panggilan mencurigakan ditutup lalu", terima: ["hubungi bank lewat nomor resmi"], opsi: ["Tunggu ditelepon lagi", "Hubungi bank lewat nomor resmi di kartu", "Telepon balik nomor penelepon"] },
            { label: "Data pribadi yang disebut penelepon", terima: ["bukan bukti ia dari bank"], opsi: ["Alasan memberi OTP", "Bukan bukti ia dari bank", "Membuktikan keaslian"] },
          ],
          "Panggilan mencurigakan ditutup lalu: {{0}}; Data pribadi yang disebut penelepon: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Jalur resmi dari kartu, bukan penelepon."],
          "Jalur resmi dari kartu, bukan penelepon.",
          "Penerapan Vishing tercatat sebagai keputusan tim."
        ),
      ],
      "OTP tidak pernah dibagikan. Data bocor membuat penipu meyakinkan.",
      ["OTP tidak pernah dibagikan", "Data bocor membuat penipu meyakinkan", "Jalur resmi dari kartu, bukan penelepon"]
    ),
    // Tailgating
    sesi(
      "Mengikuti masuk tanpa kartu",
      "Orang asing membawa kardus mengikuti karyawan masuk ruang server tanpa tap kartu. Kamu menangani tailgating.",
      "Kamu bisa mengenali bukti Tailgating, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Tailgating",
          "Tandai baris yang menjadi bukti atau tanda penting Tailgating pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Masuk mengikuti tanpa tap akses sendiri", "tailgating"],
            ["Tidak memakai tanda pengenal tamu", "tanpa identitas"],
            ["Menuju area terbatas, bukan lobi", "tujuan sensitif"],
            ["Tamu terdaftar didampingi tuan rumah", "prosedur sah"],
            ["Karyawan tap kartu masing-masing", "prosedur sah"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Tailgating dari aktivitas normal di daftar itu.", "Tailgating melewati kontrol fisik."],
          "Tailgating melewati kontrol fisik. Baris yang ditandai adalah buktinya.",
          "Bukti Tailgating terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Tailgating",
          "Respons sopan tetapi tegas yang benar?",
          [
            ["Tuduh langsung di depan umum", false, "Belum tepat. Tap masing-masing tanpa kecuali."],
            ["Sapa dan arahkan ke resepsionis untuk registrasi, jangan biarkan masuk area terbatas tanpa pendamping", true, "Benar. Tailgating melewati kontrol fisik."],
            ["Biarkan karena membawa kardus", false, "Belum tepat. Sopan dan tegas bisa bersamaan."],
          ],
          ["Ingat tujuan Tailgating pada konteks di atas.", "Tailgating melewati kontrol fisik."],
          "Sapa dan arahkan ke resepsionis untuk registrasi, jangan biarkan masuk area terbatas tanpa pendamping.",
          "Keputusan Tailgating diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Tailgating",
          "Isi keputusan penerapan Tailgating untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Setiap orang tap kartu", terima: ["masing-masing, tanpa kecuali untuk siapa"], opsi: ["Masing-masing, tanpa kecuali untuk siapa pun", "Satu untuk rombongan", "Hanya tamu"] },
            { label: "Budaya yang dibangun adalah", terima: ["berani menyapa orang tanpa tanda"], opsi: ["Berani menyapa orang tanpa tanda pengenal dengan sopan", "Tidak peduli", "Curiga pada semua rekan"] },
          ],
          "Setiap orang tap kartu: {{0}}; Budaya yang dibangun adalah: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Tap masing-masing tanpa kecuali."],
          "Tap masing-masing tanpa kecuali.",
          "Penerapan Tailgating tercatat sebagai keputusan tim."
        ),
      ],
      "Tailgating melewati kontrol fisik. Sopan dan tegas bisa bersamaan.",
      ["Tailgating melewati kontrol fisik", "Sopan dan tegas bisa bersamaan", "Tap masing-masing tanpa kecuali"]
    ),
    // Lookalike Domain
    sesi(
      "Domain yang mirip sekali",
      "Domain perusahaan-contoh-aman.example dan perusahaan-contoh-aman-secure.example beredar. Kamu memeriksa lookalike domain.",
      "Kamu bisa mengenali bukti Lookalike Domain, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Lookalike Domain",
          "Tandai baris yang menjadi bukti atau tanda penting Lookalike Domain pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Huruf ditukar menyerupai domain resmi", "typosquatting"],
            ["Domain baru terdaftar kemarin", "baru dibuat untuk kampanye"],
            ["Sertifikat TLS valid untuk domain palsu", "gembok bukan jaminan"],
            ["Domain resmi lama perusahaan", "sah"],
            ["Subdomain resmi portal perusahaan", "sah"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Lookalike Domain dari aktivitas normal di daftar itu.", "Mirip bukan sama."],
          "Mirip bukan sama. Baris yang ditandai adalah buktinya.",
          "Bukti Lookalike Domain terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Lookalike Domain",
          "Gembok HTTPS pada domain lookalike membuktikan apa?",
          [
            ["Hanya koneksi terenkripsi ke domain itu, bukan bahwa domain itu milik perusahaan", true, "Benar. Mirip bukan sama."],
            ["Situs pasti resmi", false, "Belum tepat. Gembok bukan identitas."],
            ["Situs pasti aman", false, "Belum tepat. Domain baru adalah petunjuk."],
          ],
          ["Ingat tujuan Lookalike Domain pada konteks di atas.", "Mirip bukan sama."],
          "Hanya koneksi terenkripsi ke domain itu, bukan bahwa domain itu milik perusahaan.",
          "Keputusan Lookalike Domain diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Lookalike Domain",
          "Isi keputusan penerapan Lookalike Domain untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Domain lookalike yang menargetkan perusahaan", terima: ["dilaporkan untuk takedown dan diblokir"], opsi: ["Dibiarkan", "Dikunjungi untuk memeriksa", "Dilaporkan untuk takedown dan diblokir di gateway"] },
            { label: "Karyawan memeriksa pengirim dengan", terima: ["membaca domain huruf demi huruf"], opsi: ["Melihat logo saja", "Melihat gembok saja", "Membaca domain huruf demi huruf"] },
          ],
          "Domain lookalike yang menargetkan perusahaan: {{0}}; Karyawan memeriksa pengirim dengan: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Domain baru adalah petunjuk."],
          "Domain baru adalah petunjuk.",
          "Penerapan Lookalike Domain tercatat sebagai keputusan tim."
        ),
      ],
      "Mirip bukan sama. Gembok bukan identitas.",
      ["Mirip bukan sama", "Gembok bukan identitas", "Domain baru adalah petunjuk"]
    ),
    // Reporting Culture
    sesi(
      "Budaya melapor tanpa takut",
      "Karyawan yang klik tautan phishing takut dihukum sehingga diam. Kamu membangun budaya melapor.",
      "Kamu bisa mengenali bukti Reporting Culture, mengambil keputusan yang tepat, dan menerapkannya pada situasi kerja ini.",
      [
        tandai(
          "Tandai bukti: Reporting Culture",
          "Tandai baris yang menjadi bukti atau tanda penting Reporting Culture pada situasi ini. Baris lain adalah keadaan normal atau pengecoh.",
          ["Bukti", "Keterangan"],
          [
            ["Laporan cepat membuat akun bisa diamankan sebelum disalahgunakan", "nilai melapor cepat"],
            ["Karyawan dipuji karena melapor, bukan dihukum", "budaya aman"],
            ["Tombol lapor phishing satu klik di email", "kemudahan melapor"],
            ["Mengumumkan nama karyawan yang klik", "mematikan keberanian"],
            ["Hukuman untuk yang melapor", "mematikan laporan"],
          ],
          [0, 1, 2],
          ["Pisahkan tanda Reporting Culture dari aktivitas normal di daftar itu.", "Lapor cepat lebih berharga dari malu."],
          "Lapor cepat lebih berharga dari malu. Baris yang ditandai adalah buktinya.",
          "Bukti Reporting Culture terpetakan untuk langkah berikutnya."
        ),
        pilih(
          "Keputusan: Reporting Culture",
          "Kenapa budaya tanpa hukuman menyelamatkan perusahaan?",
          [
            ["Karyawan jadi santai", false, "Belum tepat. Tanpa hukuman, laporan mengalir."],
            ["Phishing berhenti datang", false, "Belum tepat. Ukur kecepatan melapor."],
            ["Laporan cepat memberi tim keamanan waktu membatasi dampak sebelum penyerang bergerak", true, "Benar. Lapor cepat lebih berharga dari malu."],
          ],
          ["Ingat tujuan Reporting Culture pada konteks di atas.", "Lapor cepat lebih berharga dari malu."],
          "Laporan cepat memberi tim keamanan waktu membatasi dampak sebelum penyerang bergerak.",
          "Keputusan Reporting Culture diambil dan dicatat untuk tim."
        ),
        isi(
          "Tantangan: terapkan Reporting Culture",
          "Isi keputusan penerapan Reporting Culture untuk situasi ini. Pratinjau di bawah berubah mengikuti pilihanmu.",
          [
            { label: "Karyawan yang sudah klik diarahkan untuk", terima: ["segera lapor dan ganti password"], opsi: ["Hapus emailnya", "Segera lapor dan ganti password lewat jalur resmi", "Diam saja"] },
            { label: "Keberhasilan program diukur dari", terima: ["kecepatan dan jumlah laporan, bukan"], opsi: ["Jumlah hukuman", "Kecepatan dan jumlah laporan, bukan nol klik", "Tidak ada yang pernah klik"] },
          ],
          "Karyawan yang sudah klik diarahkan untuk: {{0}}; Keberhasilan program diukur dari: {{1}}.",
          ["Pilih yang sesuai bukti yang kamu tandai.", "Ukur kecepatan melapor."],
          "Ukur kecepatan melapor.",
          "Penerapan Reporting Culture tercatat sebagai keputusan tim."
        ),
      ],
      "Lapor cepat lebih berharga dari malu. Tanpa hukuman, laporan mengalir.",
      ["Lapor cepat lebih berharga dari malu", "Tanpa hukuman, laporan mengalir", "Ukur kecepatan melapor"]
    ),
  ],
}
