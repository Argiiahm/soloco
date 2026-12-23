import type { PracticeSession } from "./practice"
import { isi, kode, pilih, sesi, tandai } from "./practice-build"

/* Praktik Keamanan Siber course 63-64 (16 lesson): Detection Engineering dan Threat Hunting. Defensif lab legal, simulasi aman. */

export const PRACTICE_CYBER_AF: Record<number, PracticeSession[]> = {
  63: [
    sesi(
      "Hipotesis deteksi sebelum aturan",
      "SOC perusahaan logistik ingin deteksi pencurian kredensial. Analis langsung menulis aturan login gagal banyak tanpa hipotesis teknik dan data yang dibutuhkan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Hipotesis deteksi sebelum aturan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Aturan ditulis tanpa hipotesis teknik", "tidak jelas perilaku apa yang dicari"],
            ["Login gagal sah dari lupa password ikut tertangkap", "noise tanpa konteks"],
            ["Hipotesis menyebut password spraying dari satu sumber ke banyak akun", "pernyataan teruji yang jelas"],
            ["Data autentikasi tersedia lengkap", "telemetri mendukung hipotesis"],
            ["Tidak ada kriteria keberhasilan deteksi", "tidak bisa menilai aturan bekerja"],
          ],
          [0, 1, 4],
          ["Perilaku apa, terlihat di data apa.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Hipotesis deteksi yang teruji mengarahkan data, logika, dan pengujian; aturan tanpa hipotesis hanya menebak.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Hipotesis deteksi sebelum aturan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Rumuskan hipotesis teruji: teknik, perilaku teramati, data yang dibutuhkan, dan kriteria berhasil, baru tulis aturan", true, "Benar. Hipotesis deteksi yang teruji mengarahkan data, logika, dan pengujian; aturan tanpa hipotesis hanya menebak."],
            ["Tambah ambang login gagal lebih tinggi saja", false, "Belum tepat. Tanpa hipotesis, spraying lambat tetap lolos dan noise tetap ada"],
            ["Salin aturan dari internet apa adanya", false, "Belum tepat. Lingkungan dan data perusahaan berbeda dari sumber aturan"],
          ],
          ["Perilaku apa, terlihat di data apa.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Hipotesis deteksi yang teruji mengarahkan data, logika, dan pengujian; aturan tanpa hipotesis hanya menebak.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Hipotesis deteksi sebelum aturan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Hipotesis", terima: ["Teknik, perilaku, data, dan kriteria keberhasilan tertulis"], opsi: ["Teknik, perilaku, data, dan kriteria keberhasilan tertulis", "Langsung aturan tanpa hipotesis"] },
            { label: "Evaluasi", terima: ["Uji apakah perilaku hipotesis benar tertangkap"], opsi: ["Uji apakah perilaku hipotesis benar tertangkap", "Nilai dari banyaknya alert saja"] },
          ],
          "Hipotesis: {0}. Evaluasi: {1}.",
          ["Perilaku apa, terlihat di data apa.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Hipotesis deteksi yang teruji mengarahkan data, logika, dan pengujian; aturan tanpa hipotesis hanya menebak.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Hipotesis deteksi yang teruji mengarahkan data, logika, dan pengujian; aturan tanpa hipotesis hanya menebak.",
      ["Hipotesis sebelum aturan", "Sebut teknik dan data", "Kriteria keberhasilan jelas"]
    ),
    sesi(
      "Sumber log deteksi e-commerce",
      "Aturan deteksi e-commerce Jakarta tidak pernah berbunyi. Pemeriksaan menunjukkan log DNS dan proxy tidak masuk SIEM, jam server tidak sinkron, dan field pengguna kosong di log aplikasi.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Sumber log deteksi e-commerce",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Log DNS dan proxy tidak masuk SIEM", "telemetri kunci hilang"],
            ["Jam antarserver selisih 20 menit", "korelasi waktu rusak"],
            ["Field pengguna kosong di log aplikasi", "atribusi tidak mungkin"],
            ["Log autentikasi masuk lengkap", "sumber yang sehat"],
            ["Retensi log 90 hari", "cukup untuk investigasi"],
          ],
          [0, 1, 2],
          ["Periksa datanya sebelum menyalahkan aturannya.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Kualitas deteksi tidak melebihi kualitas log; sumber lengkap, waktu sinkron, dan field konsisten adalah fondasinya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Sumber log deteksi e-commerce",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Perbaiki pipa log: sumber lengkap, sinkronisasi waktu, field wajib terisi, dan pantau kesehatan sumber", true, "Benar. Kualitas deteksi tidak melebihi kualitas log; sumber lengkap, waktu sinkron, dan field konsisten adalah fondasinya."],
            ["Tulis aturan lebih agresif agar berbunyi", false, "Belum tepat. Aturan tidak bisa menangkap data yang tidak pernah tiba"],
            ["Tambah dashboard baru", false, "Belum tepat. Visualisasi tidak memperbaiki telemetri yang hilang"],
          ],
          ["Periksa datanya sebelum menyalahkan aturannya.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Kualitas deteksi tidak melebihi kualitas log; sumber lengkap, waktu sinkron, dan field konsisten adalah fondasinya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Sumber log deteksi e-commerce",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Kesehatan sumber", terima: ["Volume dan keterlambatan tiap sumber terpantau"], opsi: ["Volume dan keterlambatan tiap sumber terpantau", "Sumber dianggap jalan selamanya"] },
            { label: "Field wajib", terima: ["Pengguna, waktu, dan aset terisi konsisten"], opsi: ["Pengguna, waktu, dan aset terisi konsisten", "Field kosong diterima apa adanya"] },
          ],
          "Kesehatan sumber: {0}. Field wajib: {1}.",
          ["Periksa datanya sebelum menyalahkan aturannya.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Kualitas deteksi tidak melebihi kualitas log; sumber lengkap, waktu sinkron, dan field konsisten adalah fondasinya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Kualitas deteksi tidak melebihi kualitas log; sumber lengkap, waktu sinkron, dan field konsisten adalah fondasinya.",
      ["Sumber log lengkap", "Waktu sinkron", "Field wajib konsisten"]
    ),
    sesi(
      "Logika aturan proses asing",
      "Aturan SOC berbunyi tiap PowerShell berjalan, termasuk skrip sah tim IT. Serangan lab memakai PowerShell ter-encode dari Word, tetapi tenggelam di antara ratusan alert sah.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Logika aturan proses asing",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Aturan berbunyi untuk semua PowerShell", "terlalu luas, noise tinggi"],
            ["PowerShell ter-encode dari Word tidak dibedakan", "perilaku jahat spesifik terlewat"],
            ["Proses induk dan baris perintah tercatat", "konteks tersedia untuk logika"],
            ["Pengecualian untuk skrip IT bertanda tangan", "penyempitan yang sehat"],
            ["Alert sah ratusan per hari", "analis berhenti membaca"],
          ],
          [0, 1, 4],
          ["Nama proses bukan perilaku.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Logika deteksi yang baik spesifik pada perilaku jahat dan melewatkan aktivitas sah yang mirip lewat konteks.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Logika aturan proses asing",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Persempit logika ke perilaku spesifik: induk tidak wajar, encoded command, dan pengecualian sah yang sempit", true, "Benar. Logika deteksi yang baik spesifik pada perilaku jahat dan melewatkan aktivitas sah yang mirip lewat konteks."],
            ["Matikan aturan PowerShell sepenuhnya", false, "Belum tepat. Perilaku jahat spesifik ikut tidak terdeteksi"],
            ["Naikkan prioritas semua alert PowerShell", false, "Belum tepat. Noise yang sama hanya lebih mendesak"],
          ],
          ["Nama proses bukan perilaku.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Logika deteksi yang baik spesifik pada perilaku jahat dan melewatkan aktivitas sah yang mirip lewat konteks.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Logika aturan proses asing",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Logika aturan", terima: ["Kombinasi induk, argumen, dan konteks pengguna"], opsi: ["Kombinasi induk, argumen, dan konteks pengguna", "Nama proses saja cukup"] },
            { label: "Pengecualian", terima: ["Sempit, terdokumentasi, dan ditinjau berkala"], opsi: ["Sempit, terdokumentasi, dan ditinjau berkala", "Pengecualian luas untuk semua IT"] },
          ],
          "Logika aturan: {0}. Pengecualian: {1}.",
          ["Nama proses bukan perilaku.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Logika deteksi yang baik spesifik pada perilaku jahat dan melewatkan aktivitas sah yang mirip lewat konteks.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Logika deteksi yang baik spesifik pada perilaku jahat dan melewatkan aktivitas sah yang mirip lewat konteks.",
      ["Spesifik pada perilaku", "Pakai konteks induk dan argumen", "Pengecualian sempit"]
    ),
    sesi(
      "Pengujian deteksi di lab",
      "Aturan deteksi baru dipasang ke produksi tanpa pernah diuji. Saat insiden sungguhan, aturan tidak berbunyi karena nama field di SIEM berbeda dari yang diasumsikan penulisnya.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Pengujian deteksi di lab",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Aturan produksi belum pernah diuji", "kegagalan baru ketahuan saat insiden"],
            ["Nama field SIEM berbeda dari asumsi", "logika tidak pernah cocok"],
            ["Atomic test aman tersedia di lab", "sarana pengujian terkendali"],
            ["Hasil uji dicatat per aturan", "bukti deteksi bekerja"],
            ["Tidak ada uji regresi setelah perubahan log", "perubahan pipa memutus aturan diam-diam"],
          ],
          [0, 1, 4],
          ["Valid sintaks belum tentu mendeteksi.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Deteksi yang tidak diuji adalah harapan; simulasi aman dan regresi membuktikan aturan benar-benar berbunyi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Pengujian deteksi di lab",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Uji aturan dengan simulasi aman di lab sebelum produksi dan uji regresi tiap perubahan sumber log", true, "Benar. Deteksi yang tidak diuji adalah harapan; simulasi aman dan regresi membuktikan aturan benar-benar berbunyi."],
            ["Percaya aturan karena sintaksnya valid", false, "Belum tepat. Sintaks benar tidak berarti logika cocok dengan data nyata"],
            ["Tunggu insiden berikutnya sebagai pengujian", false, "Belum tepat. Insiden bukan sarana uji yang aman"],
          ],
          ["Valid sintaks belum tentu mendeteksi.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Deteksi yang tidak diuji adalah harapan; simulasi aman dan regresi membuktikan aturan benar-benar berbunyi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Pengujian deteksi di lab",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Sebelum produksi", terima: ["Simulasi perilaku di lab dan buktikan alert muncul"], opsi: ["Simulasi perilaku di lab dan buktikan alert muncul", "Langsung produksi, pantau saja"] },
            { label: "Setelah perubahan log", terima: ["Uji regresi aturan terdampak"], opsi: ["Uji regresi aturan terdampak", "Anggap aturan tetap bekerja"] },
          ],
          "Sebelum produksi: {0}. Setelah perubahan log: {1}.",
          ["Valid sintaks belum tentu mendeteksi.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Deteksi yang tidak diuji adalah harapan; simulasi aman dan regresi membuktikan aturan benar-benar berbunyi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Deteksi yang tidak diuji adalah harapan; simulasi aman dan regresi membuktikan aturan benar-benar berbunyi.",
      ["Uji di lab dulu", "Buktikan alert muncul", "Regresi setelah perubahan"]
    ),
    sesi(
      "Tuning alert login perjalanan",
      "Aturan login dari negara asing berbunyi tiap direksi bepergian, tetapi juga pernah menangkap login penyerang. Analis mengusulkan mematikan aturan selama musim liburan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Tuning alert login perjalanan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Alert sah dari perjalanan direksi berulang", "pola sah yang bisa dikenali"],
            ["Login penyerang pernah tertangkap aturan ini", "nilai deteksi terbukti"],
            ["Usulan mematikan aturan semusim", "celah deteksi terbuka lebar"],
            ["Data perjalanan dinas tersedia", "konteks untuk mempersempit"],
            ["Pengecualian per akun tanpa batas waktu", "pengecualian abadi berisiko"],
          ],
          [0, 2, 4],
          ["Persempit, bukan padamkan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Tuning yang sehat mempersempit logika dengan konteks tanpa menutup celah; mematikan aturan bukan tuning.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Tuning alert login perjalanan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tuning dengan konteks perjalanan dan perangkat dikenal, pengecualian berbatas waktu, aturan tetap hidup", true, "Benar. Tuning yang sehat mempersempit logika dengan konteks tanpa menutup celah; mematikan aturan bukan tuning."],
            ["Matikan aturan selama liburan", false, "Belum tepat. Penyerang tidak ikut libur, celah terbuka persis saat pengawasan longgar"],
            ["Abaikan semua alert negara asing", false, "Belum tepat. Alert yang diabaikan sama dengan tidak ada deteksi"],
          ],
          ["Persempit, bukan padamkan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Tuning yang sehat mempersempit logika dengan konteks tanpa menutup celah; mematikan aturan bukan tuning.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Tuning alert login perjalanan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Penyempitan", terima: ["Konteks perjalanan, perangkat, dan perilaku sesi"], opsi: ["Konteks perjalanan, perangkat, dan perilaku sesi", "Matikan aturan saat noise naik"] },
            { label: "Pengecualian", terima: ["Berbatas waktu dan ditinjau"], opsi: ["Berbatas waktu dan ditinjau", "Pengecualian abadi per akun"] },
          ],
          "Penyempitan: {0}. Pengecualian: {1}.",
          ["Persempit, bukan padamkan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Tuning yang sehat mempersempit logika dengan konteks tanpa menutup celah; mematikan aturan bukan tuning.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Tuning yang sehat mempersempit logika dengan konteks tanpa menutup celah; mematikan aturan bukan tuning.",
      ["Tuning pakai konteks", "Pengecualian berbatas waktu", "Jangan matikan deteksi"]
    ),
    sesi(
      "Peta cakupan MITRE SOC",
      "Manajemen bertanya seberapa luas deteksi SOC. Tim menunjukkan matriks ATT&CK hijau hampir semua, tetapi sebagian besar hanya berdasarkan log tersedia, belum pernah diuji.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Peta cakupan MITRE SOC",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Matriks hijau dari ketersediaan log saja", "cakupan diklaim tanpa bukti uji"],
            ["Teknik relevan industri belum diprioritaskan", "semua dianggap sama penting"],
            ["Teknik teruji dibedakan dari sekadar terlog", "kejujuran cakupan yang benar"],
            ["Celah teknik pencurian kredensial diketahui", "prioritas perbaikan jelas"],
            ["Tidak ada rencana menutup celah", "peta tanpa tindak lanjut"],
          ],
          [0, 1, 4],
          ["Hijau tanpa uji adalah klaim, bukan cakupan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Coverage yang jujur membedakan terdeteksi teruji dari sekadar ada log, dan mengarahkan perbaikan ke teknik paling relevan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Peta cakupan MITRE SOC",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Petakan cakupan jujur: teruji, terlog, atau celah, prioritaskan teknik relevan, dan rencanakan penutupannya", true, "Benar. Coverage yang jujur membedakan terdeteksi teruji dari sekadar ada log, dan mengarahkan perbaikan ke teknik paling relevan."],
            ["Warnai semua hijau agar manajemen tenang", false, "Belum tepat. Klaim palsu menunda perbaikan celah nyata"],
            ["Fokus jumlah aturan terbanyak", false, "Belum tepat. Banyak aturan di satu teknik tidak menutup teknik lain"],
          ],
          ["Hijau tanpa uji adalah klaim, bukan cakupan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Coverage yang jujur membedakan terdeteksi teruji dari sekadar ada log, dan mengarahkan perbaikan ke teknik paling relevan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Peta cakupan MITRE SOC",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Status cakupan", terima: ["Teruji, terlog saja, dan celah dibedakan"], opsi: ["Teruji, terlog saja, dan celah dibedakan", "Hijau untuk semua yang ada lognya"] },
            { label: "Prioritas", terima: ["Teknik relevan ancaman industri didahulukan"], opsi: ["Teknik relevan ancaman industri didahulukan", "Semua teknik sama rata"] },
          ],
          "Status cakupan: {0}. Prioritas: {1}.",
          ["Hijau tanpa uji adalah klaim, bukan cakupan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Coverage yang jujur membedakan terdeteksi teruji dari sekadar ada log, dan mengarahkan perbaikan ke teknik paling relevan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Coverage yang jujur membedakan terdeteksi teruji dari sekadar ada log, dan mengarahkan perbaikan ke teknik paling relevan.",
      ["Bedakan teruji dan terlog", "Prioritas teknik relevan", "Rencana tutup celah"]
    ),
    sesi(
      "Aturan Sigma lintas SIEM",
      "Perusahaan berpindah SIEM dan ratusan aturan lama harus ditulis ulang. Tim mengadopsi Sigma agar logika deteksi bisa dikonversi dan ditinjau seperti kode.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        kode(
          "Tulis aturan Sigma: PowerShell ter-encode dari Word",
          "Lengkapi aturan Sigma ini agar menangkap PowerShell ter-encode yang dilahirkan Word. Isi bagian selection dan condition.",
          "yaml",
          "title: PowerShell Encoded dari Word\nlogsource:\n  product: windows\n  category: process_creation\ndetection:\n  selection:\n    ParentImage|endswith: '\\\\WINWORD.EXE'\n    # lengkapi field proses dan argumen encoded di sini\n  condition: selection\nlevel: high",
          [["Image PowerShell", "Image.*powershell"], ["CommandLine encoded", "CommandLine.*-enc"], ["Induk Word", "ParentImage.*WINWORD"]],
          "title: PowerShell Encoded dari Word\nlogsource:\n  product: windows\n  category: process_creation\ndetection:\n  selection:\n    ParentImage|endswith: '\\\\WINWORD.EXE'\n    Image|endswith: '\\\\powershell.exe'\n    CommandLine|contains: ' -enc '\n  condition: selection\nlevel: high",
          ["Sigma selection menyebut field dan nilai yang dicocokkan.", "Tambahkan Image powershell.exe dan CommandLine contains -enc."],
          "Aturan Sigma menangkap perilaku spesifik: induk Word, PowerShell, argumen ter-encode.",
          "Aturan Sigma lengkap dan siap dikonversi serta diuji."
        ),
        pilih(
          "Keputusan: Aturan Sigma lintas SIEM",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Simpan aturan Sigma berversi dengan referensi teknik, konversi dengan field mapping, dan uji hasil di SIEM tujuan", true, "Benar. Sigma memisahkan logika deteksi dari produk SIEM, asalkan field mapping dan pengujian hasil konversi tetap dilakukan."],
            ["Tulis ulang manual tanpa dokumentasi", false, "Belum tepat. Logika dan alasan aturan lama hilang di migrasi"],
            ["Konversi lalu langsung produksi tanpa uji", false, "Belum tepat. Perbedaan field membuat aturan diam"],
          ],
          ["Portabel logikanya, tetap uji hasilnya.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Sigma memisahkan logika deteksi dari produk SIEM, asalkan field mapping dan pengujian hasil konversi tetap dilakukan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Aturan Sigma lintas SIEM",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Penyimpanan aturan", terima: ["Repositori berversi dengan peninjauan"], opsi: ["Repositori berversi dengan peninjauan", "Berkas pribadi analis"] },
            { label: "Konversi", terima: ["Field mapping jelas dan hasil diuji"], opsi: ["Field mapping jelas dan hasil diuji", "Konversi buta langsung produksi"] },
          ],
          "Penyimpanan aturan: {0}. Konversi: {1}.",
          ["Portabel logikanya, tetap uji hasilnya.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Sigma memisahkan logika deteksi dari produk SIEM, asalkan field mapping dan pengujian hasil konversi tetap dilakukan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Sigma memisahkan logika deteksi dari produk SIEM, asalkan field mapping dan pengujian hasil konversi tetap dilakukan.",
      ["Sigma berversi di repo", "Field mapping jelas", "Uji hasil konversi"]
    ),
    sesi(
      "Siklus hidup aturan deteksi",
      "SIEM perusahaan punya 900 aturan, separuh tidak pernah berbunyi setahun, sebagian berbunyi ribuan kali tanpa ditindaklanjuti. Tidak ada pemilik aturan yang tercatat.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Siklus hidup aturan deteksi",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["450 aturan tidak berbunyi setahun tanpa peninjauan", "aturan mati atau data hilang tidak diketahui"],
            ["Aturan ribuan alert tanpa tindak lanjut", "noise menghabiskan analis"],
            ["Tidak ada pemilik aturan", "tidak ada yang bertanggung jawab"],
            ["Aturan baru melewati peninjauan dan uji", "gerbang kualitas yang benar"],
            ["Kinerja aturan dipantau di dashboard", "bahan peninjauan berkala"],
          ],
          [0, 1, 2],
          ["Aturan langka belum tentu tidak berguna.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Aturan deteksi punya siklus hidup dari usulan sampai pensiun; tanpa pemilik dan peninjauan, SIEM jadi gudang noise.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Siklus hidup aturan deteksi",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Kelola siklus hidup: pemilik, peninjauan berkala, uji, tuning, dan pensiunkan aturan yang tidak lagi berguna", true, "Benar. Aturan deteksi punya siklus hidup dari usulan sampai pensiun; tanpa pemilik dan peninjauan, SIEM jadi gudang noise."],
            ["Hapus semua aturan yang jarang berbunyi", false, "Belum tepat. Aturan langka bisa jadi deteksi insiden besar yang memang jarang"],
            ["Tambah aturan baru terus tanpa meninjau lama", false, "Belum tepat. Noise dan aturan mati makin menumpuk"],
          ],
          ["Aturan langka belum tentu tidak berguna.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Aturan deteksi punya siklus hidup dari usulan sampai pensiun; tanpa pemilik dan peninjauan, SIEM jadi gudang noise.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Siklus hidup aturan deteksi",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pemilik aturan", terima: ["Tercatat dan meninjau kinerja berkala"], opsi: ["Tercatat dan meninjau kinerja berkala", "Aturan tanpa pemilik"] },
            { label: "Pensiun aturan", terima: ["Berdasarkan bukti tidak relevan atau digantikan"], opsi: ["Berdasarkan bukti tidak relevan atau digantikan", "Tidak pernah menghapus aturan"] },
          ],
          "Pemilik aturan: {0}. Pensiun aturan: {1}.",
          ["Aturan langka belum tentu tidak berguna.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Aturan deteksi punya siklus hidup dari usulan sampai pensiun; tanpa pemilik dan peninjauan, SIEM jadi gudang noise.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Aturan deteksi punya siklus hidup dari usulan sampai pensiun; tanpa pemilik dan peninjauan, SIEM jadi gudang noise.",
      ["Pemilik tiap aturan", "Tinjau kinerja berkala", "Pensiunkan yang tidak berguna"]
    ),
  ],
  64: [
    sesi(
      "Hipotesis hunt akun layanan",
      "Threat hunter menduga akun layanan cadangan dipakai penyerang untuk login interaktif. Ia menyusun hunt berangkat dari dugaan itu, bukan menelusuri log tanpa arah.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Hipotesis hunt akun layanan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Hipotesis menyebut akun layanan login interaktif", "dugaan terarah dan teruji"],
            ["Hunt tanpa pertanyaan yang bisa disangkal", "penelusuran tanpa arah"],
            ["Data autentikasi 90 hari tersedia", "bahan pembuktian cukup"],
            ["Kriteria temuan belum didefinisikan", "hasil hunt tidak bisa disimpulkan"],
            ["Akun layanan normalnya hanya login terjadwal", "baseline pembanding jelas"],
          ],
          [1, 3],
          ["Hunt yang baik bisa disangkal datanya.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Hunting hypothesis yang terarah membuat pencarian bisa dibuktikan atau disangkal dan hasilnya berguna meski negatif.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Hipotesis hunt akun layanan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Rumuskan hipotesis yang bisa dibuktikan atau disangkal, definisikan data dan kriteria temuan sebelum query", true, "Benar. Hunting hypothesis yang terarah membuat pencarian bisa dibuktikan atau disangkal dan hasilnya berguna meski negatif."],
            ["Telusuri semua log sampai menemukan sesuatu", false, "Belum tepat. Tanpa hipotesis, hunt jadi pencarian jarum tanpa peta"],
            ["Tunggu alert SIEM saja", false, "Belum tepat. Hunting justru mencari yang lolos dari alert"],
          ],
          ["Hunt yang baik bisa disangkal datanya.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Hunting hypothesis yang terarah membuat pencarian bisa dibuktikan atau disangkal dan hasilnya berguna meski negatif.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Hipotesis hunt akun layanan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Hipotesis", terima: ["Perilaku, aset, dan rentang waktu spesifik"], opsi: ["Perilaku, aset, dan rentang waktu spesifik", "Dugaan umum ada penyerang di suatu tempat"] },
            { label: "Kesimpulan hunt", terima: ["Dibuktikan, disangkal, atau data kurang, semua tercatat"], opsi: ["Dibuktikan, disangkal, atau data kurang, semua tercatat", "Hanya laporkan bila menemukan serangan"] },
          ],
          "Hipotesis: {0}. Kesimpulan hunt: {1}.",
          ["Hunt yang baik bisa disangkal datanya.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Hunting hypothesis yang terarah membuat pencarian bisa dibuktikan atau disangkal dan hasilnya berguna meski negatif.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Hunting hypothesis yang terarah membuat pencarian bisa dibuktikan atau disangkal dan hasilnya berguna meski negatif.",
      ["Hipotesis terarah", "Kriteria temuan jelas", "Hasil negatif tetap dicatat"]
    ),
    sesi(
      "Baseline login perusahaan",
      "Hunter menemukan login pukul 03.00 dari akun keuangan dan langsung menyimpulkan serangan. Ternyata tim keuangan memang menjalankan rekonsiliasi terjadwal tiap akhir bulan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Baseline login perusahaan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Kesimpulan serangan tanpa baseline", "anomali belum tentu serangan"],
            ["Rekonsiliasi akhir bulan terjadwal pukul 03.00", "pola normal yang terdokumentasi"],
            ["Baseline jam login per tim belum ada", "pembanding perilaku tidak tersedia"],
            ["Perangkat login adalah server rekonsiliasi dikenal", "konteks yang menenangkan"],
            ["Tidak ada catatan pola musiman bisnis", "akhir bulan selalu terlihat aneh"],
          ],
          [0, 2, 4],
          ["Normal harus diketahui sebelum abnormal dinilai.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Tanpa baseline, anomali tidak punya pembanding; baseline yang baik membuat penyimpangan nyata menonjol.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Baseline login perusahaan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Bangun baseline perilaku normal per tim, aset, dan musim bisnis sebelum menilai anomali", true, "Benar. Tanpa baseline, anomali tidak punya pembanding; baseline yang baik membuat penyimpangan nyata menonjol."],
            ["Eskalasi semua login malam sebagai insiden", false, "Belum tepat. Noise menghabiskan respons dan menenggelamkan sinyal nyata"],
            ["Abaikan login malam selamanya", false, "Belum tepat. Baseline bukan alasan menutup mata, penyimpangan tetap diselidiki"],
          ],
          ["Normal harus diketahui sebelum abnormal dinilai.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Tanpa baseline, anomali tidak punya pembanding; baseline yang baik membuat penyimpangan nyata menonjol.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Baseline login perusahaan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Baseline", terima: ["Pola login, proses, dan lalu lintas normal terdokumentasi"], opsi: ["Pola login, proses, dan lalu lintas normal terdokumentasi", "Perasaan analis saja"] },
            { label: "Penilaian anomali", terima: ["Bandingkan dengan baseline dan konteks aset"], opsi: ["Bandingkan dengan baseline dan konteks aset", "Jam tidak biasa langsung serangan"] },
          ],
          "Baseline: {0}. Penilaian anomali: {1}.",
          ["Normal harus diketahui sebelum abnormal dinilai.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Tanpa baseline, anomali tidak punya pembanding; baseline yang baik membuat penyimpangan nyata menonjol.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Tanpa baseline, anomali tidak punya pembanding; baseline yang baik membuat penyimpangan nyata menonjol.",
      ["Baseline per tim dan aset", "Catat pola musiman", "Anomali dibandingkan, bukan divonis"]
    ),
    sesi(
      "Anomali unduhan besar",
      "Sistem menandai unduhan 4 GB oleh akun magang dari server berkas. Magang itu sedang menyiapkan presentasi, tetapi berkas yang diunduh adalah dump database pelanggan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Anomali unduhan besar",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Unduhan 4 GB jauh di atas pola akun magang", "penyimpangan terukur"],
            ["Isi unduhan dump database pelanggan", "konteks risiko tinggi"],
            ["Alasan presentasi tidak cocok isi berkas", "penjelasan tidak konsisten"],
            ["Unduhan dari server internal resmi", "jalur sah, isi yang bermasalah"],
            ["Akun magang aksesnya terbatas waktu", "konteks tambahan penyelidikan"],
          ],
          [0, 1, 2],
          ["Angka besar plus isi sensitif mengubah penilaian.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Anomali adalah penyimpangan yang layak diselidiki; nilainya ditentukan konteks kelangkaan, risiko aset, dan konsistensi penjelasan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Anomali unduhan besar",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Selidiki anomali dengan konteks isi, kebutuhan kerja, dan risiko aset sebelum menyimpulkan", true, "Benar. Anomali adalah penyimpangan yang layak diselidiki; nilainya ditentukan konteks kelangkaan, risiko aset, dan konsistensi penjelasan."],
            ["Tutup karena ada alasan presentasi", false, "Belum tepat. Isi berkas tidak mendukung alasan itu"],
            ["Vonis pencurian data saat itu juga", false, "Belum tepat. Anomali adalah awal penyelidikan, bukan bukti akhir"],
          ],
          ["Angka besar plus isi sensitif mengubah penilaian.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Anomali adalah penyimpangan yang layak diselidiki; nilainya ditentukan konteks kelangkaan, risiko aset, dan konsistensi penjelasan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Anomali unduhan besar",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Penyelidikan", terima: ["Isi, tujuan, dan kebutuhan kerja diverifikasi"], opsi: ["Isi, tujuan, dan kebutuhan kerja diverifikasi", "Berhenti di angka ukuran unduhan"] },
            { label: "Eskalasi", terima: ["Berdasarkan risiko data dan bukti pendukung"], opsi: ["Berdasarkan risiko data dan bukti pendukung", "Semua anomali langsung insiden besar"] },
          ],
          "Penyelidikan: {0}. Eskalasi: {1}.",
          ["Angka besar plus isi sensitif mengubah penilaian.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Anomali adalah penyimpangan yang layak diselidiki; nilainya ditentukan konteks kelangkaan, risiko aset, dan konsistensi penjelasan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Anomali adalah penyimpangan yang layak diselidiki; nilainya ditentukan konteks kelangkaan, risiko aset, dan konsistensi penjelasan.",
      ["Anomali bukan vonis", "Periksa konteks isi", "Eskalasi berbasis risiko"]
    ),
    sesi(
      "Pivoting dari satu host",
      "Hunter menemukan proses asing di satu laptop sales. Dari sana ia menelusuri akun yang login, host lain yang dikunjungi akun itu, dan domain yang dihubungi proses asing.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Pivoting dari satu host",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Dari host ke akun yang login di sana", "pivot yang memperluas gambaran"],
            ["Berhenti di satu laptop tanpa menelusuri akun", "jangkauan kompromi tidak diketahui"],
            ["Domain asing dihubungi host lain juga", "keterkaitan antarhost terungkap"],
            ["Pivot tanpa mencatat jalur penelusuran", "temuan sulit diulang orang lain"],
            ["Akun yang sama login ke server berkas", "jalur pergerakan terlihat"],
          ],
          [1, 2, 3, 4],
          ["Satu petunjuk jarang berdiri sendiri.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Pivoting mengubah satu petunjuk menjadi peta jangkauan kompromi lewat keterkaitan host, akun, dan domain.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Pivoting dari satu host",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Pivot sistematis host-akun-host-domain dan catat tiap langkah agar jangkauan kompromi terpetakan", true, "Benar. Pivoting mengubah satu petunjuk menjadi peta jangkauan kompromi lewat keterkaitan host, akun, dan domain."],
            ["Isolasi laptop lalu selesai", false, "Belum tepat. Akun dan host lain yang terkait tetap berisiko"],
            ["Blokir semua domain yang pernah dihubungi", false, "Belum tepat. Pivot harus selektif berdasarkan keterkaitan bukti"],
          ],
          ["Satu petunjuk jarang berdiri sendiri.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Pivoting mengubah satu petunjuk menjadi peta jangkauan kompromi lewat keterkaitan host, akun, dan domain.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Pivoting dari satu host",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Jalur pivot", terima: ["Host, akun, host lain, domain, semua tercatat"], opsi: ["Host, akun, host lain, domain, semua tercatat", "Lompat acak tanpa catatan"] },
            { label: "Jangkauan", terima: ["Semua aset terkait terpetakan sebelum kesimpulan"], opsi: ["Semua aset terkait terpetakan sebelum kesimpulan", "Satu host dianggap seluruh insiden"] },
          ],
          "Jalur pivot: {0}. Jangkauan: {1}.",
          ["Satu petunjuk jarang berdiri sendiri.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Pivoting mengubah satu petunjuk menjadi peta jangkauan kompromi lewat keterkaitan host, akun, dan domain.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Pivoting mengubah satu petunjuk menjadi peta jangkauan kompromi lewat keterkaitan host, akun, dan domain.",
      ["Pivot host akun domain", "Catat jalur penelusuran", "Petakan jangkauan penuh"]
    ),
    sesi(
      "Stack counting proses langka",
      "Di 5.000 endpoint perusahaan, hunter mengurutkan nama proses berdasarkan frekuensi. Proses bernama mirip sistem muncul hanya di dua mesin dan tidak bertanda tangan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Stack counting proses langka",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Proses mirip sistem hanya di 2 dari 5.000 mesin", "kelangkaan yang mencolok"],
            ["Proses tidak bertanda tangan digital", "indikator pendukung"],
            ["Chrome muncul di 4.800 mesin", "frekuensi normal aplikasi umum"],
            ["Daftar proses belum diurutkan frekuensi", "yang langka tenggelam di daftar"],
            ["Proses langka berjalan dari folder Temp", "lokasi tidak wajar"],
          ],
          [0, 1, 3, 4],
          ["Yang muncul sekali layak ditanya.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Stack counting menonjolkan yang langka di tengah ribuan yang normal, tempat aktivitas penyerang sering bersembunyi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Stack counting proses langka",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Urutkan nilai berdasarkan frekuensi, periksa yang paling langka dengan konteks tanda tangan dan lokasi", true, "Benar. Stack counting menonjolkan yang langka di tengah ribuan yang normal, tempat aktivitas penyerang sering bersembunyi."],
            ["Periksa proses paling umum dulu", false, "Belum tepat. Yang umum justru paling kecil kemungkinannya menyembunyikan penyerang"],
            ["Hapus proses langka tanpa penyelidikan", false, "Belum tepat. Kelangkaan adalah petunjuk, bukan vonis, bukti bisa hilang"],
          ],
          ["Yang muncul sekali layak ditanya.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Stack counting menonjolkan yang langka di tengah ribuan yang normal, tempat aktivitas penyerang sering bersembunyi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Stack counting proses langka",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pengurutan", terima: ["Frekuensi menaik, yang langka diperiksa dulu"], opsi: ["Frekuensi menaik, yang langka diperiksa dulu", "Urutan abjad tanpa frekuensi"] },
            { label: "Konteks pemeriksaan", terima: ["Tanda tangan, lokasi, induk, dan prevalensi"], opsi: ["Tanda tangan, lokasi, induk, dan prevalensi", "Nama proses saja"] },
          ],
          "Pengurutan: {0}. Konteks pemeriksaan: {1}.",
          ["Yang muncul sekali layak ditanya.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Stack counting menonjolkan yang langka di tengah ribuan yang normal, tempat aktivitas penyerang sering bersembunyi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Stack counting menonjolkan yang langka di tengah ribuan yang normal, tempat aktivitas penyerang sering bersembunyi.",
      ["Urutkan frekuensi", "Periksa yang langka", "Konteks tanda tangan dan lokasi"]
    ),
    sesi(
      "Beaconing koneksi berkala",
      "Analisis frekuensi menemukan satu workstation menghubungi domain asing tiap tepat 60 detik selama 3 hari, termasuk saat pengguna cuti. Koneksi pengguna lain tidak beraturan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Beaconing koneksi berkala",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Koneksi tiap tepat 60 detik berhari-hari", "keteraturan mesin, bukan manusia"],
            ["Tetap berjalan saat pengguna cuti", "bukan aktivitas pengguna"],
            ["Domain asing tidak dikenal bisnis", "tujuan tidak punya alasan sah"],
            ["Koneksi aplikasi sah tidak beraturan", "pola manusia dan aplikasi normal"],
            ["Ukuran paket kecil dan seragam", "ciri beacon pemeriksaan tugas"],
          ],
          [0, 1, 2, 4],
          ["Manusia tidak sekonsisten mesin.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Frequency analysis mengungkap beaconing dari keteraturan yang tidak manusiawi; tindak lanjutnya proses dan host lain, bukan sekadar blokir.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Beaconing koneksi berkala",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Selidiki beaconing: isolasi terukur, identifikasi proses, dan cari host lain dengan pola sama", true, "Benar. Frequency analysis mengungkap beaconing dari keteraturan yang tidak manusiawi; tindak lanjutnya proses dan host lain, bukan sekadar blokir."],
            ["Abaikan karena paketnya kecil", false, "Belum tepat. Beacon kecil justru kanal kendali yang menunggu perintah"],
            ["Blokir domain lalu selesai tanpa cari proses", false, "Belum tepat. Proses di host tetap ada dan bisa ganti domain"],
          ],
          ["Manusia tidak sekonsisten mesin.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Frequency analysis mengungkap beaconing dari keteraturan yang tidak manusiawi; tindak lanjutnya proses dan host lain, bukan sekadar blokir.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Beaconing koneksi berkala",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Identifikasi", terima: ["Proses pemilik koneksi dan jadwalnya dipastikan"], opsi: ["Proses pemilik koneksi dan jadwalnya dipastikan", "Hanya blokir domain di firewall"] },
            { label: "Pencarian lanjutan", terima: ["Host lain dengan interval dan domain sama dicari"], opsi: ["Host lain dengan interval dan domain sama dicari", "Satu host dianggap selesai"] },
          ],
          "Identifikasi: {0}. Pencarian lanjutan: {1}.",
          ["Manusia tidak sekonsisten mesin.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Frequency analysis mengungkap beaconing dari keteraturan yang tidak manusiawi; tindak lanjutnya proses dan host lain, bukan sekadar blokir.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Frequency analysis mengungkap beaconing dari keteraturan yang tidak manusiawi; tindak lanjutnya proses dan host lain, bukan sekadar blokir.",
      ["Keteraturan adalah sinyal", "Identifikasi prosesnya", "Cari pola sama di host lain"]
    ),
    sesi(
      "Dokumentasi hunt yang bisa diulang",
      "Hunt menemukan akun layanan disalahgunakan, tetapi query dan datanya tidak dicatat. Tiga bulan kemudian tim lain tidak bisa mengulang hunt yang sama untuk memastikan bersih.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Dokumentasi hunt yang bisa diulang",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Query hunt tidak dicatat", "hunt tidak bisa diulang"],
            ["Temuan akun layanan terdokumentasi", "hasil utama tercatat"],
            ["Rentang data yang diperiksa tidak disebut", "cakupan kesimpulan tidak jelas"],
            ["Hipotesis awal tidak ditulis", "alasan hunt hilang"],
            ["Kesimpulan dan tindak lanjut tercatat", "keputusan bisa diaudit"],
          ],
          [0, 2, 3],
          ["Hunt yang tidak tercatat tidak bisa diulang.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Dokumentasi membuat hunt bisa diulang, diaudit, dan diteruskan; hunt tanpa catatan hilang bersama ingatan hunter-nya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Dokumentasi hunt yang bisa diulang",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Dokumentasikan hipotesis, query, data, temuan, dan kesimpulan agar hunt bisa diulang dan diaudit", true, "Benar. Dokumentasi membuat hunt bisa diulang, diaudit, dan diteruskan; hunt tanpa catatan hilang bersama ingatan hunter-nya."],
            ["Cukup laporkan temuannya saja", false, "Belum tepat. Tanpa query dan data, kesimpulan tidak bisa diverifikasi ulang"],
            ["Simpan di catatan pribadi hunter", false, "Belum tepat. Tim lain tidak bisa meneruskan atau mengulang"],
          ],
          ["Hunt yang tidak tercatat tidak bisa diulang.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Dokumentasi membuat hunt bisa diulang, diaudit, dan diteruskan; hunt tanpa catatan hilang bersama ingatan hunter-nya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Dokumentasi hunt yang bisa diulang",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Isi dokumentasi", terima: ["Hipotesis, query, rentang data, temuan, kesimpulan"], opsi: ["Hipotesis, query, rentang data, temuan, kesimpulan", "Temuan akhir saja"] },
            { label: "Penyimpanan", terima: ["Repositori tim yang bisa dicari ulang"], opsi: ["Repositori tim yang bisa dicari ulang", "Catatan pribadi masing-masing"] },
          ],
          "Isi dokumentasi: {0}. Penyimpanan: {1}.",
          ["Hunt yang tidak tercatat tidak bisa diulang.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Dokumentasi membuat hunt bisa diulang, diaudit, dan diteruskan; hunt tanpa catatan hilang bersama ingatan hunter-nya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Dokumentasi membuat hunt bisa diulang, diaudit, dan diteruskan; hunt tanpa catatan hilang bersama ingatan hunter-nya.",
      ["Catat query dan data", "Hipotesis tertulis", "Simpan di repo tim"]
    ),
    sesi(
      "Otomasi hunt berulang",
      "Tim menjalankan stack counting proses langka manual tiap minggu selama 3 jam. Indikator ancaman baru juga harus dicari ke data historis tiap kali terbit.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Otomasi hunt berulang",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Stack counting manual 3 jam tiap minggu", "pekerjaan berulang yang bisa diotomasi"],
            ["Pencarian indikator ke data historis manual", "terlambat dan tidak konsisten"],
            ["Hipotesis hunt baru tetap dirumuskan manusia", "kreativitas tidak diotomasi"],
            ["Query terjadwal dengan hasil ditinjau analis", "otomasi dengan pengawasan"],
            ["Otomasi tanpa peninjauan hasil", "temuan menumpuk tanpa tindak lanjut"],
          ],
          [0, 1, 4],
          ["Otomasi query, bukan penilaian.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Automation menjalankan pemeriksaan berulang secara konsisten, membebaskan hunter untuk hipotesis dan penyelidikan mendalam.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Otomasi hunt berulang",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Otomasi query berulang terjadwal dengan peninjauan analis, manusia fokus hipotesis dan penyelidikan", true, "Benar. Automation menjalankan pemeriksaan berulang secara konsisten, membebaskan hunter untuk hipotesis dan penyelidikan mendalam."],
            ["Otomasi seluruh hunting termasuk kesimpulan", false, "Belum tepat. Penilaian konteks tetap butuh analis"],
            ["Tetap manual agar lebih teliti", false, "Belum tepat. Manual berulang justru tidak konsisten dan menghabiskan waktu hunt"],
          ],
          ["Otomasi query, bukan penilaian.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Automation menjalankan pemeriksaan berulang secara konsisten, membebaskan hunter untuk hipotesis dan penyelidikan mendalam.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Otomasi hunt berulang",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Yang diotomasi", terima: ["Query berulang dan pencarian indikator historis"], opsi: ["Query berulang dan pencarian indikator historis", "Perumusan hipotesis dan vonis akhir"] },
            { label: "Pengawasan", terima: ["Hasil terjadwal ditinjau dan dieskalasi analis"], opsi: ["Hasil terjadwal ditinjau dan dieskalasi analis", "Hasil otomasi dibiarkan menumpuk"] },
          ],
          "Yang diotomasi: {0}. Pengawasan: {1}.",
          ["Otomasi query, bukan penilaian.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Automation menjalankan pemeriksaan berulang secara konsisten, membebaskan hunter untuk hipotesis dan penyelidikan mendalam.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Automation menjalankan pemeriksaan berulang secara konsisten, membebaskan hunter untuk hipotesis dan penyelidikan mendalam.",
      ["Otomasi yang berulang", "Manusia merumuskan hipotesis", "Hasil tetap ditinjau"]
    ),
  ],
}
