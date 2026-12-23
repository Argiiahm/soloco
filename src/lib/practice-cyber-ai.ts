import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai, urut } from "./practice-build"

/* Praktik Keamanan Siber course 69-70 (16 lesson): Bug Bounty dan Purple Team Operations. Bug bounty hanya scope berizin, emulasi terkendali. */

export const PRACTICE_CYBER_AI: Record<number, PracticeSession[]> = {
  69: [
    sesi(
      "Scope bug bounty fintech",
      "Program bug bounty fintech mencantumkan aplikasi web dan API dalam scope, tetapi subdomain lama dan aplikasi mitra tidak tercantum. Peneliti menemukan celah di subdomain lama itu.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Scope bug bounty fintech",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Subdomain lama tidak tercantum scope", "menguji di luar izin"],
            ["Aplikasi web dan API tercantum jelas", "ruang uji yang sah"],
            ["Aplikasi mitra milik pihak lain", "bukan hak program memberi izin"],
            ["Aturan jenis pengujian tertulis", "batas cara uji jelas"],
            ["Peneliti sudah menguji subdomain lama", "tindakan di luar scope sudah terjadi"],
          ],
          [0, 2, 4],
          ["Izin tertulis menentukan sah tidaknya.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Scope adalah garis antara penelitian sah dan akses ilegal; hanya aset tercantum yang boleh diuji.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Scope bug bounty fintech",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Berhenti menguji di luar scope, laporkan temuan yang terlanjur terlihat secara bertanggung jawab, uji hanya aset tercantum", true, "Benar. Scope adalah garis antara penelitian sah dan akses ilegal; hanya aset tercantum yang boleh diuji."],
            ["Lanjutkan karena subdomain milik perusahaan sama", false, "Belum tepat. Scope adalah garis izin, kepemilikan sama tidak memperluasnya"],
            ["Publikasikan celah subdomain lama", false, "Belum tepat. Di luar scope dan tanpa disclosure justru memperburuk"],
          ],
          ["Izin tertulis menentukan sah tidaknya.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Scope adalah garis antara penelitian sah dan akses ilegal; hanya aset tercantum yang boleh diuji.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Scope bug bounty fintech",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Ruang uji", terima: ["Hanya aset dan jenis pengujian tercantum scope"], opsi: ["Hanya aset dan jenis pengujian tercantum scope", "Semua aset perusahaan terkait"] },
            { label: "Temuan di luar scope", terima: ["Dilaporkan privat tanpa pengujian lanjutan"], opsi: ["Dilaporkan privat tanpa pengujian lanjutan", "Dieksploitasi lebih dalam untuk bukti"] },
          ],
          "Ruang uji: {0}. Temuan di luar scope: {1}.",
          ["Izin tertulis menentukan sah tidaknya.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Scope adalah garis antara penelitian sah dan akses ilegal; hanya aset tercantum yang boleh diuji.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Scope adalah garis antara penelitian sah dan akses ilegal; hanya aset tercantum yang boleh diuji.",
      ["Uji hanya dalam scope", "Mitra bukan aset program", "Laporkan tanpa lanjut uji"]
    ),
    sesi(
      "Recon sopan dalam scope",
      "Peneliti memetakan subdomain dan teknologi aplikasi dalam scope. Ia berniat memindai agresif semua port dan mencoba brute force login untuk mempercepat temuan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Recon sopan dalam scope",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Pemetaan subdomain pasif dalam scope", "recon yang sopan dan sah"],
            ["Pemindaian agresif semua port", "beban dan risiko gangguan layanan"],
            ["Brute force login direncanakan", "jenis uji yang biasanya dilarang"],
            ["Teknologi dan fitur dipetakan dari respons publik", "permukaan serangan terlihat aman"],
            ["Batas laju program belum dibaca", "aturan program bisa dilanggar"],
          ],
          [1, 2, 4],
          ["Memetakan bukan menyerang.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Recon bug bounty memetakan permukaan serangan secara pasif dan sopan dalam aturan program, bukan menyerang membabi buta.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Recon sopan dalam scope",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Recon pasif dan sopan dalam scope, patuhi batas laju dan larangan program, fokus area yang jarang diperiksa", true, "Benar. Recon bug bounty memetakan permukaan serangan secara pasif dan sopan dalam aturan program, bukan menyerang membabi buta."],
            ["Scan agresif agar cepat menemukan", false, "Belum tepat. Kecepatan mengorbankan layanan dan melanggar aturan program"],
            ["Brute force karena login dalam scope", false, "Belum tepat. Scope aset bukan izin semua jenis serangan"],
          ],
          ["Memetakan bukan menyerang.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Recon bug bounty memetakan permukaan serangan secara pasif dan sopan dalam aturan program, bukan menyerang membabi buta.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Recon sopan dalam scope",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Cara recon", terima: ["Pasif, sopan, dalam batas laju program"], opsi: ["Pasif, sopan, dalam batas laju program", "Agresif semua port dan brute force"] },
            { label: "Fokus recon", terima: ["Fitur dan area jarang diperiksa peneliti lain"], opsi: ["Fitur dan area jarang diperiksa peneliti lain", "Halaman utama yang sudah ramai diuji"] },
          ],
          "Cara recon: {0}. Fokus recon: {1}.",
          ["Memetakan bukan menyerang.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Recon bug bounty memetakan permukaan serangan secara pasif dan sopan dalam aturan program, bukan menyerang membabi buta.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Recon bug bounty memetakan permukaan serangan secara pasif dan sopan dalam aturan program, bukan menyerang membabi buta.",
      ["Recon pasif sopan", "Patuhi batas program", "Fokus area jarang diperiksa"]
    ),
    sesi(
      "Laporan temuan yang bisa direproduksi",
      "Peneliti mengirim laporan satu kalimat ada XSS di aplikasi tanpa langkah reproduksi, akun uji, atau dampak. Tim keamanan tidak bisa memverifikasi dan laporan terancam ditutup.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Laporan temuan yang bisa direproduksi",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Laporan tanpa langkah reproduksi", "tim tidak bisa memverifikasi"],
            ["Akun dan peran uji tidak disebut", "konteks temuan hilang"],
            ["Dampak tidak dijelaskan", "severity tidak bisa dinilai"],
            ["Judul temuan menyebut jenis celah", "awal laporan yang jelas"],
            ["Tidak ada bukti tangkapan atau permintaan", "klaim tanpa bukti"],
          ],
          [0, 1, 2, 4],
          ["Laporan bagus menghemat pertanyaan balik.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Report writing yang jelas memungkinkan reproduksi, penilaian, dan perbaikan tanpa tanya balik, dan sering menentukan hadiah.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Laporan temuan yang bisa direproduksi",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tulis laporan lengkap: ringkasan, langkah reproduksi, akun uji, bukti, dampak, dan saran perbaikan", true, "Benar. Report writing yang jelas memungkinkan reproduksi, penilaian, dan perbaikan tanpa tanya balik, dan sering menentukan hadiah."],
            ["Kirim video saja tanpa langkah tertulis", false, "Belum tepat. Tim tetap butuh langkah yang bisa diulang persis"],
            ["Ancam publikasi agar laporan diterima", false, "Belum tepat. Tekanan merusak hubungan dan melanggar etika disclosure"],
          ],
          ["Laporan bagus menghemat pertanyaan balik.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Report writing yang jelas memungkinkan reproduksi, penilaian, dan perbaikan tanpa tanya balik, dan sering menentukan hadiah.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Laporan temuan yang bisa direproduksi",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Isi laporan", terima: ["Langkah reproduksi, bukti, dampak, saran perbaikan"], opsi: ["Langkah reproduksi, bukti, dampak, saran perbaikan", "Satu kalimat klaim celah"] },
            { label: "Tujuan laporan", terima: ["Tim bisa reproduksi dan perbaiki tanpa bertanya balik"], opsi: ["Tim bisa reproduksi dan perbaiki tanpa bertanya balik", "Tim menebak sendiri temuannya"] },
          ],
          "Isi laporan: {0}. Tujuan laporan: {1}.",
          ["Laporan bagus menghemat pertanyaan balik.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Report writing yang jelas memungkinkan reproduksi, penilaian, dan perbaikan tanpa tanya balik, dan sering menentukan hadiah.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Report writing yang jelas memungkinkan reproduksi, penilaian, dan perbaikan tanpa tanya balik, dan sering menentukan hadiah.",
      ["Langkah reproduksi persis", "Bukti dan dampak jelas", "Saran perbaikan disertakan"]
    ),
    sesi(
      "Severity temuan IDOR",
      "Temuan IDOR memungkinkan pengguna biasa membaca invoice pelanggan lain dengan mengganti nomor. Peneliti mengklaim kritis, program menilai sedang karena hanya baca dan butuh akun.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Severity temuan IDOR",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Data invoice pelanggan lain terbaca", "dampak kerahasiaan nyata"],
            ["Butuh akun pengguna biasa", "kemudahan eksploitasi sedang"],
            ["Hanya baca, tidak bisa mengubah", "dampak terbatas dibanding tulis"],
            ["Nomor invoice mudah ditebak berurutan", "eksploitasi massal mungkin"],
            ["Klaim kritis tanpa uraian dampak", "penilaian tanpa dasar kerangka"],
          ],
          [0, 3, 4],
          ["Label tanpa uraian tidak meyakinkan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Severity dinilai dari dampak dan kemudahan eksploitasi menurut kerangka program; uraian skala yang jelas membuat penilaian adil.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Severity temuan IDOR",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Nilai severity dari dampak dan kemudahan eksploitasi dengan kerangka program, uraikan skala data yang terpapar", true, "Benar. Severity dinilai dari dampak dan kemudahan eksploitasi menurut kerangka program; uraian skala yang jelas membuat penilaian adil."],
            ["Pertahankan klaim kritis karena data pelanggan", false, "Belum tepat. Severity butuh uraian dampak dan eksploitasi, bukan label"],
            ["Terima penilaian terendah tanpa uraian", false, "Belum tepat. Skala tebakan nomor mengubah penilaian dan layak diuraikan"],
          ],
          ["Label tanpa uraian tidak meyakinkan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Severity dinilai dari dampak dan kemudahan eksploitasi menurut kerangka program; uraian skala yang jelas membuat penilaian adil.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Severity temuan IDOR",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Dasar severity", terima: ["Dampak, kemudahan eksploitasi, skala data"], opsi: ["Dampak, kemudahan eksploitasi, skala data", "Label klaim peneliti saja"] },
            { label: "Uraian ke program", terima: ["Bukti skala dan kemudahan dengan sopan"], opsi: ["Bukti skala dan kemudahan dengan sopan", "Ancaman publikasi untuk menaikkan nilai"] },
          ],
          "Dasar severity: {0}. Uraian ke program: {1}.",
          ["Label tanpa uraian tidak meyakinkan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Severity dinilai dari dampak dan kemudahan eksploitasi menurut kerangka program; uraian skala yang jelas membuat penilaian adil.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Severity dinilai dari dampak dan kemudahan eksploitasi menurut kerangka program; uraian skala yang jelas membuat penilaian adil.",
      ["Dampak dan eksploitasi", "Skala data terpapar", "Ikuti kerangka program"]
    ),
    sesi(
      "Duplikat laporan bug bounty",
      "Laporan celah peneliti ditutup sebagai duplikat karena peneliti lain melaporkannya dua hari lebih dulu. Peneliti tergoda mempublikasikan temuannya sebagai protes.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Duplikat laporan bug bounty",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Laporan lain masuk dua hari lebih dulu", "duplikat yang sah menurut aturan"],
            ["Temuan sama persis akar masalahnya", "bukan varian baru"],
            ["Godaan publikasi sebagai protes", "melanggar disclosure dan etika"],
            ["Peneliti tidak memeriksa area yang lebih jarang", "peluang duplikat memang tinggi"],
            ["Program memberi penjelasan duplikat", "transparansi proses ada"],
          ],
          [2, 3],
          ["Kalah cepat bukan berarti dicurangi.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Duplicate adalah bagian normal bug bounty kompetitif; respons etis dan strategi area riset menentukan hasil jangka panjang.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Duplikat laporan bug bounty",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Terima duplikat sebagai bagian kompetisi, jangan publikasikan, arahkan riset ke area jarang diperiksa dan laporkan lebih cepat", true, "Benar. Duplicate adalah bagian normal bug bounty kompetitif; respons etis dan strategi area riset menentukan hasil jangka panjang."],
            ["Publikasikan temuan sebagai protes", false, "Belum tepat. Celah belum diperbaiki dan disclosure dilanggar"],
            ["Kirim laporan sama berulang kali", false, "Belum tepat. Spam laporan merusak reputasi peneliti"],
          ],
          ["Kalah cepat bukan berarti dicurangi.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Duplicate adalah bagian normal bug bounty kompetitif; respons etis dan strategi area riset menentukan hasil jangka panjang.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Duplikat laporan bug bounty",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Sikap duplikat", terima: ["Terima, belajar, pindah area riset"], opsi: ["Terima, belajar, pindah area riset", "Protes dengan publikasi celah"] },
            { label: "Strategi berikutnya", terima: ["Area jarang diperiksa dan laporan cepat berkualitas"], opsi: ["Area jarang diperiksa dan laporan cepat berkualitas", "Celah umum yang ramai diburu"] },
          ],
          "Sikap duplikat: {0}. Strategi berikutnya: {1}.",
          ["Kalah cepat bukan berarti dicurangi.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Duplicate adalah bagian normal bug bounty kompetitif; respons etis dan strategi area riset menentukan hasil jangka panjang.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Duplicate adalah bagian normal bug bounty kompetitif; respons etis dan strategi area riset menentukan hasil jangka panjang.",
      ["Duplikat itu normal", "Jangan publikasikan protes", "Riset area jarang diperiksa"]
    ),
    sesi(
      "Responsible disclosure celah kritis",
      "Peneliti menemukan celah kritis di luar program bounty pada layanan publik. Ia ingin segera mempublikasikan detail eksploitasi agar perusahaan bergerak cepat.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Responsible disclosure celah kritis",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Detail eksploitasi akan dipublikasikan segera", "pengguna terpapar sebelum perbaikan"],
            ["Layanan publik tanpa program bounty", "jalur laporan privat harus dicari"],
            ["Celah kritis berdampak luas", "urgensi perbaikan tinggi"],
            ["Bukti secukupnya sudah dikumpulkan", "tidak perlu eksploitasi lebih dalam"],
            ["Tidak ada tenggat wajar yang diberikan", "perusahaan tidak diberi kesempatan memperbaiki"],
          ],
          [0, 1, 4],
          ["Cepat viral bukan cepat aman.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Responsible disclosure melaporkan celah privat dan memberi waktu wajar perbaikan sebelum publikasi demi keselamatan pengguna.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Responsible disclosure celah kritis",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Laporkan privat ke pemilik dengan bukti secukupnya, beri waktu wajar perbaikan, publikasikan setelah aman sesuai kesepakatan", true, "Benar. Responsible disclosure melaporkan celah privat dan memberi waktu wajar perbaikan sebelum publikasi demi keselamatan pengguna."],
            ["Publikasikan detail sekarang agar viral", false, "Belum tepat. Tekanan viral membahayakan pengguna yang belum terlindungi"],
            ["Diam saja karena tidak ada hadiah", false, "Belum tepat. Celah kritis layanan publik tetap layak dilaporkan bertanggung jawab"],
          ],
          ["Cepat viral bukan cepat aman.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Responsible disclosure melaporkan celah privat dan memberi waktu wajar perbaikan sebelum publikasi demi keselamatan pengguna.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Responsible disclosure celah kritis",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Jalur laporan", terima: ["Privat ke pemilik sistem lebih dulu"], opsi: ["Privat ke pemilik sistem lebih dulu", "Publikasi detail eksploitasi langsung"] },
            { label: "Waktu perbaikan", terima: ["Tenggat wajar disepakati sebelum publikasi"], opsi: ["Tenggat wajar disepakati sebelum publikasi", "Tanpa tenggat, langsung umumkan"] },
          ],
          "Jalur laporan: {0}. Waktu perbaikan: {1}.",
          ["Cepat viral bukan cepat aman.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Responsible disclosure melaporkan celah privat dan memberi waktu wajar perbaikan sebelum publikasi demi keselamatan pengguna.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Responsible disclosure melaporkan celah privat dan memberi waktu wajar perbaikan sebelum publikasi demi keselamatan pengguna.",
      ["Lapor privat dulu", "Bukti secukupnya", "Tenggat wajar perbaikan"]
    ),
    sesi(
      "Otomasi bug bounty dalam aturan",
      "Peneliti memakai alat pemetaan subdomain dan pemantauan perubahan aset dalam scope. Alat lain direncanakan memindai celah agresif ke semua aset tiap jam.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Otomasi bug bounty dalam aturan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Pemetaan subdomain dalam scope otomatis", "tugas berulang yang tepat diotomasi"],
            ["Pemindaian agresif tiap jam ke semua aset", "beban layanan dan langgar aturan laju"],
            ["Pemantauan perubahan aset baru", "peluang temuan dari aset baru"],
            ["Hasil alat tidak diverifikasi manual", "laporan palsu membanjiri program"],
            ["Batas aturan program belum dimasukkan alat", "otomasi bisa melanggar tanpa sadar"],
          ],
          [1, 3, 4],
          ["Alat cepat tetap terikat izin.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Automation bug bounty mempercepat tugas berulang dalam aturan program; verifikasi manual menjaga kualitas laporan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Otomasi bug bounty dalam aturan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Otomasi tugas berulang dalam batas aturan, verifikasi temuan manual sebelum lapor, pantau perubahan aset", true, "Benar. Automation bug bounty mempercepat tugas berulang dalam aturan program; verifikasi manual menjaga kualitas laporan."],
            ["Otomasi semua termasuk eksploitasi agresif", false, "Belum tepat. Aturan program dan keselamatan layanan tetap mengikat alat"],
            ["Kirim semua hasil alat sebagai laporan", false, "Belum tepat. Laporan belum terverifikasi merusak reputasi dan membebani program"],
          ],
          ["Alat cepat tetap terikat izin.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Automation bug bounty mempercepat tugas berulang dalam aturan program; verifikasi manual menjaga kualitas laporan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Otomasi bug bounty dalam aturan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Yang diotomasi", terima: ["Pemetaan, pemantauan perubahan, pola umum dalam batas"], opsi: ["Pemetaan, pemantauan perubahan, pola umum dalam batas", "Serangan agresif terjadwal"] },
            { label: "Sebelum lapor", terima: ["Verifikasi manual temuan alat"], opsi: ["Verifikasi manual temuan alat", "Kirim mentah hasil alat"] },
          ],
          "Yang diotomasi: {0}. Sebelum lapor: {1}.",
          ["Alat cepat tetap terikat izin.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Automation bug bounty mempercepat tugas berulang dalam aturan program; verifikasi manual menjaga kualitas laporan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Automation bug bounty mempercepat tugas berulang dalam aturan program; verifikasi manual menjaga kualitas laporan.",
      ["Otomasi dalam batas aturan", "Verifikasi sebelum lapor", "Pantau aset baru"]
    ),
    sesi(
      "Etika peneliti keamanan",
      "Saat menguji dalam scope, peneliti tidak sengaja mengakses data pelanggan asli lebih dari yang dibutuhkan untuk bukti. Ia bisa mengunduh seluruh database untuk memperkuat laporan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Etika peneliti keamanan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Data pelanggan asli terakses melebihi kebutuhan", "dampak harus diminimalkan segera"],
            ["Godaan mengunduh seluruh database", "bukti berlebihan membahayakan data orang"],
            ["Pengujian masih dalam scope", "izin uji tetap berlaku"],
            ["Bukti minimal sudah cukup menunjukkan celah", "tidak perlu data lebih banyak"],
            ["Belum melaporkan paparan data ke program", "transparansi ke pemilik tertunda"],
          ],
          [0, 1, 4],
          ["Data orang bukan trofi bukti.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Ethics bug bounty menjaga penelitian sah: uji yang diizinkan, minimalkan dampak, lindungi data orang lain, dan jujur soal paparan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Etika peneliti keamanan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Berhenti mengakses data, simpan bukti minimal, laporkan paparan itu jujur ke program, dan hapus data yang terlanjur terlihat", true, "Benar. Ethics bug bounty menjaga penelitian sah: uji yang diizinkan, minimalkan dampak, lindungi data orang lain, dan jujur soal paparan."],
            ["Unduh database agar laporan meyakinkan", false, "Belum tepat. Data orang lain bukan bahan bukti berlebihan"],
            ["Sembunyikan paparan data dari program", false, "Belum tepat. Kejujuran paparan adalah bagian etika penelitian"],
          ],
          ["Data orang bukan trofi bukti.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Ethics bug bounty menjaga penelitian sah: uji yang diizinkan, minimalkan dampak, lindungi data orang lain, dan jujur soal paparan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Etika peneliti keamanan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Bukti yang disimpan", terima: ["Minimal secukupnya menunjukkan celah"], opsi: ["Minimal secukupnya menunjukkan celah", "Seluruh data yang bisa diakses"] },
            { label: "Paparan tak sengaja", terima: ["Dilaporkan jujur dan data dihapus"], opsi: ["Dilaporkan jujur dan data dihapus", "Disembunyikan dari program"] },
          ],
          "Bukti yang disimpan: {0}. Paparan tak sengaja: {1}.",
          ["Data orang bukan trofi bukti.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Ethics bug bounty menjaga penelitian sah: uji yang diizinkan, minimalkan dampak, lindungi data orang lain, dan jujur soal paparan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Ethics bug bounty menjaga penelitian sah: uji yang diizinkan, minimalkan dampak, lindungi data orang lain, dan jujur soal paparan.",
      ["Minimalkan dampak", "Bukti minimal cukup", "Jujur soal paparan data"]
    ),
  ],
  70: [
    sesi(
      "Objective latihan purple team",
      "Latihan purple team direncanakan tanpa tujuan terukur, hanya ingin mencoba serangan. SOC dan tim serang tidak sepakat teknik apa yang dibuktikan deteksinya.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Objective latihan purple team",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Latihan tanpa tujuan terukur", "keberhasilan tidak bisa dinilai"],
            ["Teknik yang dibuktikan belum disepakati", "tim bekerja tanpa arah bersama"],
            ["Waktu latihan dan peserta jelas", "logistik siap"],
            ["Lingkungan lab menyerupai produksi", "tempat latihan layak"],
            ["Tidak ada kriteria deteksi berhasil", "hasil latihan jadi perdebatan"],
          ],
          [0, 1, 4],
          ["Latihan tanpa tujuan tidak bisa dinilai.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Objective purple team yang terukur membuat latihan membuktikan deteksi tertentu, bukan sekadar mencoba serangan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Objective latihan purple team",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tetapkan objective terukur: teknik yang dibuktikan, kriteria terdeteksi dan tertindaklanjuti, peserta dan batas latihan", true, "Benar. Objective purple team yang terukur membuat latihan membuktikan deteksi tertentu, bukan sekadar mencoba serangan."],
            ["Jalankan saja, tujuan terlihat di tengah jalan", false, "Belum tepat. Tanpa objective, temuan tidak bisa dinilai atau ditindaklanjuti"],
            ["Tujuan sebesar mungkin semua teknik sekaligus", false, "Belum tepat. Latihan kehilangan fokus dan kedalaman pembuktian"],
          ],
          ["Latihan tanpa tujuan tidak bisa dinilai.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Objective purple team yang terukur membuat latihan membuktikan deteksi tertentu, bukan sekadar mencoba serangan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Objective latihan purple team",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Objective", terima: ["Teknik, kriteria deteksi, dan tindak lanjut terukur"], opsi: ["Teknik, kriteria deteksi, dan tindak lanjut terukur", "Mencoba serangan secara umum"] },
            { label: "Kesepakatan", terima: ["Tim serang dan bertahan menyepakati sebelum mulai"], opsi: ["Tim serang dan bertahan menyepakati sebelum mulai", "Masing-masing dengan tujuan sendiri"] },
          ],
          "Objective: {0}. Kesepakatan: {1}.",
          ["Latihan tanpa tujuan tidak bisa dinilai.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Objective purple team yang terukur membuat latihan membuktikan deteksi tertentu, bukan sekadar mencoba serangan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Objective purple team yang terukur membuat latihan membuktikan deteksi tertentu, bukan sekadar mencoba serangan.",
      ["Objective terukur", "Teknik disepakati bersama", "Kriteria berhasil jelas"]
    ),
    sesi(
      "Emulasi perilaku penyerang nyata",
      "Tim serang meniru teknik pencurian kredensial dari laporan ancaman industri, memakai akun dan host lab yang disetujui, tanpa malware sungguhan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Emulasi perilaku penyerang nyata",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Teknik meniru laporan ancaman nyata", "emulasi berbasis ancaman relevan"],
            ["Akun dan host lab disetujui", "batas latihan aman"],
            ["Usulan memakai malware sungguhan agar realistis", "risiko di luar kendali latihan"],
            ["Prosedur tiap langkah terdokumentasi", "deteksi bisa dikaitkan langkahnya"],
            ["Teknik di luar persetujuan ingin dicoba spontan", "melanggar batas latihan"],
          ],
          [2, 4],
          ["Realistis tetap harus terkendali.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Emulation meniru perilaku penyerang nyata secara terkendali dan terdokumentasi agar deteksi bisa dinilai per langkah.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Emulasi perilaku penyerang nyata",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Emulasi teknik terdokumentasi dalam batas disetujui, tanpa malware sungguhan, tiap langkah tercatat untuk dinilai deteksinya", true, "Benar. Emulation meniru perilaku penyerang nyata secara terkendali dan terdokumentasi agar deteksi bisa dinilai per langkah."],
            ["Pakai malware asli agar benar-benar realistis", false, "Belum tepat. Realisme tidak sebanding risiko kehilangan kendali"],
            ["Improvisasi teknik di luar rencana", false, "Belum tepat. Deteksi tidak siap menilai dan batas keselamatan dilanggar"],
          ],
          ["Realistis tetap harus terkendali.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Emulation meniru perilaku penyerang nyata secara terkendali dan terdokumentasi agar deteksi bisa dinilai per langkah.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Emulasi perilaku penyerang nyata",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Sumber emulasi", terima: ["Teknik dan prosedur dari ancaman nyata terdokumentasi"], opsi: ["Teknik dan prosedur dari ancaman nyata terdokumentasi", "Serangan acak tanpa acuan"] },
            { label: "Batas emulasi", terima: ["Akun, host, dan teknik disetujui tertulis"], opsi: ["Akun, host, dan teknik disetujui tertulis", "Spontan di luar persetujuan"] },
          ],
          "Sumber emulasi: {0}. Batas emulasi: {1}.",
          ["Realistis tetap harus terkendali.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Emulation meniru perilaku penyerang nyata secara terkendali dan terdokumentasi agar deteksi bisa dinilai per langkah.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Emulation meniru perilaku penyerang nyata secara terkendali dan terdokumentasi agar deteksi bisa dinilai per langkah.",
      ["Tiru ancaman nyata", "Dalam batas disetujui", "Tanpa malware sungguhan"]
    ),
    sesi(
      "Uji deteksi tiap langkah emulasi",
      "Saat emulasi berjalan, sebagian langkah terlihat di log tetapi tidak jadi alert, dan satu alert muncul 2 jam kemudian tanpa tindak lanjut SOC.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Uji deteksi tiap langkah emulasi",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Langkah terlihat di log tanpa alert", "telemetri ada, deteksi belum"],
            ["Alert muncul 2 jam kemudian", "waktu deteksi terlalu lambat"],
            ["Alert tanpa tindak lanjut SOC", "rantai respons putus"],
            ["Sebagian langkah teralert cepat dan ditindaklanjuti", "deteksi bekerja di titik itu"],
            ["Catatan waktu tiap langkah emulasi lengkap", "pengukuran deteksi bisa dilakukan"],
          ],
          [0, 1, 2],
          ["Terlihat di log belum terdeteksi.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Detection test menilai rantai penuh terlihat-teralert-ditindaklanjuti beserta waktunya, bukan sekadar bunyi alert.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Uji deteksi tiap langkah emulasi",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Nilai tiap langkah: terlihat, teralert, berapa lama, dan ditindaklanjuti, lalu perbaiki mata rantai yang putus", true, "Benar. Detection test menilai rantai penuh terlihat-teralert-ditindaklanjuti beserta waktunya, bukan sekadar bunyi alert."],
            ["Nilai latihan berhasil karena ada alert", false, "Belum tepat. Alert lambat tanpa tindak lanjut bukan deteksi yang bekerja"],
            ["Salahkan SOC saja", false, "Belum tepat. Mata rantai log, aturan, dan proses semua dinilai"],
          ],
          ["Terlihat di log belum terdeteksi.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Detection test menilai rantai penuh terlihat-teralert-ditindaklanjuti beserta waktunya, bukan sekadar bunyi alert.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Uji deteksi tiap langkah emulasi",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Penilaian langkah", terima: ["Terlihat, teralert, waktu, tindak lanjut"], opsi: ["Terlihat, teralert, waktu, tindak lanjut", "Bunyi atau tidak saja"] },
            { label: "Perbaikan", terima: ["Aturan, telemetri, dan proses respons yang putus"], opsi: ["Aturan, telemetri, dan proses respons yang putus", "Hanya menambah aturan baru"] },
          ],
          "Penilaian langkah: {0}. Perbaikan: {1}.",
          ["Terlihat di log belum terdeteksi.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Detection test menilai rantai penuh terlihat-teralert-ditindaklanjuti beserta waktunya, bukan sekadar bunyi alert.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Detection test menilai rantai penuh terlihat-teralert-ditindaklanjuti beserta waktunya, bukan sekadar bunyi alert.",
      ["Nilai rantai penuh", "Ukur waktu deteksi", "Perbaiki mata rantai putus"]
    ),
    sesi(
      "Kolaborasi satu ruangan purple",
      "Berbeda dari latihan sebelumnya yang saling merahasiakan, kali ini tim serang, SOC, detection engineering, dan pemilik sistem duduk bersama selama emulasi berjalan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Kolaborasi satu ruangan purple",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Semua tim dalam satu percakapan latihan", "kolaborasi inti purple team"],
            ["Pemilik sistem ikut menjelaskan konteks", "alert dinilai dengan konteks bisnis"],
            ["Usulan merahasiakan langkah dari SOC agar realistis", "itu red team, bukan purple"],
            ["Perbaikan aturan dicoba langsung saat latihan", "pembelajaran seketika"],
            ["Tidak ada fasilitator yang menjaga alur", "diskusi bisa melebar tanpa keputusan"],
          ],
          [2, 4],
          ["Purple berarti belajar bersama.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Collaboration adalah inti purple team: serang dan bertahan belajar bersama dalam satu percakapan selama latihan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Kolaborasi satu ruangan purple",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Pertahankan kolaborasi terbuka dengan fasilitator: langkah dibahas bersama dan perbaikan diuji langsung", true, "Benar. Collaboration adalah inti purple team: serang dan bertahan belajar bersama dalam satu percakapan selama latihan."],
            ["Rahasiakan dari SOC agar seperti serangan asli", false, "Belum tepat. Purple team justru belajar dari keterbukaan bersama"],
            ["Keluarkan pemilik sistem agar teknis murni", false, "Belum tepat. Konteks bisnis menentukan penilaian alert"],
          ],
          ["Purple berarti belajar bersama.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Collaboration adalah inti purple team: serang dan bertahan belajar bersama dalam satu percakapan selama latihan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Kolaborasi satu ruangan purple",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Format latihan", terima: ["Terbuka, bersama, perbaikan diuji langsung"], opsi: ["Terbuka, bersama, perbaikan diuji langsung", "Saling merahasiakan seperti red team"] },
            { label: "Fasilitasi", terima: ["Fasilitator menjaga alur dan keputusan tercatat"], opsi: ["Fasilitator menjaga alur dan keputusan tercatat", "Diskusi bebas tanpa pencatat"] },
          ],
          "Format latihan: {0}. Fasilitasi: {1}.",
          ["Purple berarti belajar bersama.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Collaboration adalah inti purple team: serang dan bertahan belajar bersama dalam satu percakapan selama latihan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Collaboration adalah inti purple team: serang dan bertahan belajar bersama dalam satu percakapan selama latihan.",
      ["Terbuka dan bersama", "Pemilik sistem terlibat", "Perbaikan diuji langsung"]
    ),
    sesi(
      "Metrik kemajuan purple team",
      "Manajemen bertanya apakah pertahanan membaik dari latihan ke latihan. Tim hanya punya cerita kualitatif tanpa angka cakupan, waktu deteksi, dan perbaikan selesai.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Metrik kemajuan purple team",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Tidak ada angka cakupan teknik terdeteksi", "kemajuan tidak terukur"],
            ["Waktu deteksi tidak dicatat antarlatihan", "kecepatan membaik tidak terbukti"],
            ["Cerita latihan terdokumentasi rapi", "bahan kualitatif tersedia"],
            ["Proporsi perbaikan selesai tidak diketahui", "tindak lanjut tidak terpantau"],
            ["Teknik yang diuji konsisten antarlatihan", "perbandingan adil bisa dibuat"],
          ],
          [0, 1, 3],
          ["Kemajuan harus bisa diangka-kan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Metrics purple team menunjukkan kemajuan pertahanan secara kuantitatif dari latihan ke latihan, bukan sekadar cerita.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Metrik kemajuan purple team",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Ukur cakupan terdeteksi, waktu deteksi dan respons, serta proporsi perbaikan selesai dari latihan ke latihan", true, "Benar. Metrics purple team menunjukkan kemajuan pertahanan secara kuantitatif dari latihan ke latihan, bukan sekadar cerita."],
            ["Laporkan kesan tim bahwa sudah membaik", false, "Belum tepat. Kesan tanpa angka tidak bisa dipertanggungjawabkan"],
            ["Ukur jumlah alert terbanyak", false, "Belum tepat. Banyak alert bukan berarti pertahanan membaik"],
          ],
          ["Kemajuan harus bisa diangka-kan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Metrics purple team menunjukkan kemajuan pertahanan secara kuantitatif dari latihan ke latihan, bukan sekadar cerita.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Metrik kemajuan purple team",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Metrik utama", terima: ["Cakupan, waktu deteksi respons, perbaikan selesai"], opsi: ["Cakupan, waktu deteksi respons, perbaikan selesai", "Jumlah alert dan cerita saja"] },
            { label: "Perbandingan", terima: ["Teknik dan cara ukur konsisten antarlatihan"], opsi: ["Teknik dan cara ukur konsisten antarlatihan", "Cara ukur berubah tiap latihan"] },
          ],
          "Metrik utama: {0}. Perbandingan: {1}.",
          ["Kemajuan harus bisa diangka-kan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Metrics purple team menunjukkan kemajuan pertahanan secara kuantitatif dari latihan ke latihan, bukan sekadar cerita.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Metrics purple team menunjukkan kemajuan pertahanan secara kuantitatif dari latihan ke latihan, bukan sekadar cerita.",
      ["Cakupan terdeteksi terukur", "Waktu deteksi dan respons", "Perbaikan selesai terpantau"]
    ),
    sesi(
      "Skenario serangan berantai",
      "Skenario latihan menghubungkan phishing, pencurian kredensial, pergerakan lateral, sampai eksfiltrasi simulasi dalam satu alur yang masuk akal untuk industri perusahaan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        urut(
          "Urutkan: alur skenario purple team",
          "Urutkan tahap skenario serangan berantai untuk latihan purple team.",
          ["Phishing simulasi ke akun lab", "Pencurian kredensial akun lab", "Pergerakan lateral ke server lab lain", "Pengumpulan data simulasi", "Eksfiltrasi data simulasi dan penilaian deteksi tiap tahap"],
          ["Ikuti alur serangan nyata dari akses awal.", "Dampak dan penilaian deteksi di akhir rangkaian."],
          "Skenario berantai dari akses awal sampai dampak simulasi dengan deteksi dinilai per tahap.",
          "Alur skenario tersusun di workspace."
        ),
        pilih(
          "Keputusan: Skenario serangan berantai",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Susun skenario berantai realistis industri dengan data simulasi, titik deteksi per tahap, dan jalur lanjut bila terdeteksi awal", true, "Benar. Scenario menghubungkan teknik menjadi alur serangan masuk akal dari akses awal sampai dampak untuk diuji rantainya."],
            ["Skenario teknik acak tidak berhubungan", false, "Belum tepat. Alur nyata menguji rantai deteksi dan respons"],
            ["Pakai data pelanggan asli untuk eksfiltrasi", false, "Belum tepat. Data simulasi membuktikan dampak tanpa membahayakan data"],
          ],
          ["Cerita serangan menguji rantai pertahanan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Scenario menghubungkan teknik menjadi alur serangan masuk akal dari akses awal sampai dampak untuk diuji rantainya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Skenario serangan berantai",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Alur skenario", terima: ["Akses awal sampai dampak terhubung masuk akal"], opsi: ["Akses awal sampai dampak terhubung masuk akal", "Teknik acak tanpa cerita"] },
            { label: "Data latihan", terima: ["Simulasi yang menyerupai asli"], opsi: ["Simulasi yang menyerupai asli", "Data pelanggan sungguhan"] },
          ],
          "Alur skenario: {0}. Data latihan: {1}.",
          ["Cerita serangan menguji rantai pertahanan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Scenario menghubungkan teknik menjadi alur serangan masuk akal dari akses awal sampai dampak untuk diuji rantainya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Scenario menghubungkan teknik menjadi alur serangan masuk akal dari akses awal sampai dampak untuk diuji rantainya.",
      ["Alur berantai realistis", "Data simulasi aman", "Titik deteksi per tahap"]
    ),
    sesi(
      "Debrief setelah latihan",
      "Latihan selesai sore hari dan peserta bubar tanpa debrief. Temuan aturan yang gagal dan telemetri hilang hanya diingat sebagian peserta.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Debrief setelah latihan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Peserta bubar tanpa debrief", "temuan hilang bersama ingatan"],
            ["Aturan gagal belum disepakati akar masalahnya", "perbaikan tidak terarah"],
            ["Catatan langkah dan alert lengkap", "bahan debrief tersedia"],
            ["Tidak ada pemilik perbaikan", "tindak lanjut menggantung"],
            ["Yang berjalan baik belum diakui", "praktik baik tidak dipertahankan"],
          ],
          [0, 1, 3, 4],
          ["Latihan tanpa debrief kehilangan pelajarannya.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Debrief mengubah pengalaman latihan menjadi temuan dan perbaikan yang disepakati bersama sebelum ingatan memudar.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Debrief setelah latihan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Debrief bersama segera: sepakati temuan, akar masalah, pemilik dan tenggat perbaikan, catat yang berjalan baik", true, "Benar. Debrief mengubah pengalaman latihan menjadi temuan dan perbaikan yang disepakati bersama sebelum ingatan memudar."],
            ["Tunggu laporan tertulis bulan depan", false, "Belum tepat. Ingatan latihan memudar dan perbaikan tertunda"],
            ["Debrief hanya tim serang menyampaikan hasil", false, "Belum tepat. Kesepakatan bersama adalah inti debrief purple"],
          ],
          ["Latihan tanpa debrief kehilangan pelajarannya.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Debrief mengubah pengalaman latihan menjadi temuan dan perbaikan yang disepakati bersama sebelum ingatan memudar.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Debrief setelah latihan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Waktu debrief", terima: ["Segera setelah latihan saat ingatan segar"], opsi: ["Segera setelah latihan saat ingatan segar", "Bulan depan setelah laporan jadi"] },
            { label: "Hasil debrief", terima: ["Temuan, akar masalah, pemilik, tenggat perbaikan"], opsi: ["Temuan, akar masalah, pemilik, tenggat perbaikan", "Cerita pengalaman tanpa keputusan"] },
          ],
          "Waktu debrief: {0}. Hasil debrief: {1}.",
          ["Latihan tanpa debrief kehilangan pelajarannya.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Debrief mengubah pengalaman latihan menjadi temuan dan perbaikan yang disepakati bersama sebelum ingatan memudar.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Debrief mengubah pengalaman latihan menjadi temuan dan perbaikan yang disepakati bersama sebelum ingatan memudar.",
      ["Debrief segera bersama", "Sepakati akar masalah", "Pemilik dan tenggat jelas"]
    ),
    sesi(
      "Perbaikan berkelanjutan purple",
      "Temuan latihan menjadi aturan baru, telemetri tambahan, dan pelatihan SOC. Latihan berikutnya direncanakan menguji ulang teknik yang sama untuk memverifikasi perbaikan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Perbaikan berkelanjutan purple",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Temuan menjadi aturan dan telemetri baru", "perbaikan nyata dari latihan"],
            ["Pelatihan SOC dari celah yang ditemukan", "manusia ikut diperbaiki, bukan hanya alat"],
            ["Uji ulang teknik sama direncanakan", "verifikasi perbaikan terbukti"],
            ["Sebagian perbaikan tanpa pemilik sejak debrief", "tindak lanjut bisa menggantung"],
            ["Tidak ada tenggat verifikasi perbaikan", "perbaikan bisa tertunda tanpa terlihat"],
          ],
          [3, 4],
          ["Perbaikan belum selesai sebelum terverifikasi.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Improvement purple team adalah siklus temuan menjadi aturan, telemetri, dan pelatihan yang terverifikasi pada latihan berikutnya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Perbaikan berkelanjutan purple",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Kejar perbaikan berpemilik dan tenggat, lalu verifikasi dengan uji ulang teknik yang sama di latihan berikutnya", true, "Benar. Improvement purple team adalah siklus temuan menjadi aturan, telemetri, dan pelatihan yang terverifikasi pada latihan berikutnya."],
            ["Anggap aturan baru pasti bekerja tanpa uji ulang", false, "Belum tepat. Aturan belum teruji adalah harapan, bukan perbaikan"],
            ["Pindah teknik baru dan lupakan temuan lama", false, "Belum tepat. Celah lama tetap terbuka di belakang"],
          ],
          ["Perbaikan belum selesai sebelum terverifikasi.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Improvement purple team adalah siklus temuan menjadi aturan, telemetri, dan pelatihan yang terverifikasi pada latihan berikutnya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Perbaikan berkelanjutan purple",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Siklus perbaikan", terima: ["Temuan, perbaikan, uji ulang verifikasi"], opsi: ["Temuan, perbaikan, uji ulang verifikasi", "Temuan dicatat lalu dilupakan"] },
            { label: "Akuntabilitas", terima: ["Pemilik dan tenggat tiap perbaikan terpantau"], opsi: ["Pemilik dan tenggat tiap perbaikan terpantau", "Perbaikan tanpa pemilik"] },
          ],
          "Siklus perbaikan: {0}. Akuntabilitas: {1}.",
          ["Perbaikan belum selesai sebelum terverifikasi.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Improvement purple team adalah siklus temuan menjadi aturan, telemetri, dan pelatihan yang terverifikasi pada latihan berikutnya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Improvement purple team adalah siklus temuan menjadi aturan, telemetri, dan pelatihan yang terverifikasi pada latihan berikutnya.",
      ["Perbaikan berpemilik tenggat", "Uji ulang verifikasi", "Manusia dan alat diperbaiki"]
    ),
  ],
}
