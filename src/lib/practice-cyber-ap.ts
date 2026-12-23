import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai } from "./practice-build"

/* Praktik Keamanan Siber course 83-84 (16 lesson): Threat Modeling dan Reverse Engineering. Reverse engineering hanya sampel lab aman dan sah. */

export const PRACTICE_CYBER_AP: Record<number, PracticeSession[]> = {
  83: [
    sesi(
      "Aset pembayaran belum terdaftar",
      "Fitur pembayaran baru akan rilis, tetapi belum ada daftar aset, pemilik, dan dampak bila data transaksi bocor atau diubah. Tim langsung ingin membahas serangan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Aset pembayaran belum terdaftar",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Tidak ada daftar aset fitur", "ruang lingkup kabur"],
            ["Pemilik data transaksi belum jelas", "akuntabilitas kosong"],
            ["Dampak kebocoran belum dinilai", "prioritas tak berdasar"],
            ["Tim antusias membahas serangan", "energi tersedia"],
            ["Fitur belum rilis", "masih bisa diperbaiki murah"],
          ],
          [0, 1, 2],
          ["Aset dulu, ancaman kemudian.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Threat modeling mulai dari aset dan dampaknya; tanpa itu ancaman tidak bisa diprioritaskan terhadap kerugian bisnis nyata.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Aset pembayaran belum terdaftar",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Daftarkan aset, pemilik, dan dampak kegagalannya sebelum menggambar aliran data dan ancaman", true, "Benar. Threat modeling mulai dari aset dan dampaknya; tanpa itu ancaman tidak bisa diprioritaskan terhadap kerugian bisnis nyata."],
            ["Langsung daftar serangan paling canggih", false, "Belum tepat. ancaman tanpa aset tak terprioritas"],
            ["Lewati pemodelan karena fitur kecil", false, "Belum tepat. pembayaran tetap sensitif"],
          ],
          ["Aset dulu, ancaman kemudian.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Threat modeling mulai dari aset dan dampaknya; tanpa itu ancaman tidak bisa diprioritaskan terhadap kerugian bisnis nyata.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Aset pembayaran belum terdaftar",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Langkah pertama", terima: ["Aset, pemilik, dampak"], opsi: ["Aset, pemilik, dampak", "Daftar serangan"] },
            { label: "Prioritas ancaman", terima: ["Berdasarkan dampak aset"], opsi: ["Berdasarkan dampak aset", "Berdasarkan kecanggihan"] },
          ],
          "Langkah pertama: {0}. Prioritas ancaman: {1}.",
          ["Aset dulu, ancaman kemudian.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Threat modeling mulai dari aset dan dampaknya; tanpa itu ancaman tidak bisa diprioritaskan terhadap kerugian bisnis nyata.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Threat modeling mulai dari aset dan dampaknya; tanpa itu ancaman tidak bisa diprioritaskan terhadap kerugian bisnis nyata.",
      ["Aset menentukan nilai perlindungan", "Pemilik membuat akuntabilitas", "Dampak memandu prioritas"]
    ),
    sesi(
      "DFD tanpa batas kepercayaan",
      "Diagram aliran data aplikasi pendaftaran pasien menunjukkan semua komponen dalam satu kotak besar. API publik dan basis data internal tampak setara.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: DFD tanpa batas kepercayaan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Semua komponen satu kotak", "aliran tak terlihat"],
            ["API publik setara basis data", "batas kepercayaan hilang"],
            ["Aliran data pasien tak tergambar", "data sensitif tak terlacak"],
            ["Tim produk hadir di sesi", "pemilik aliran tersedia"],
            ["Diagram masih draf", "bisa diperbaiki sekarang"],
          ],
          [0, 1, 2],
          ["Batas kepercayaan titik kritisnya.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Data-flow diagram dengan batas kepercayaan menunjukkan di mana data menyeberang dari tak tepercaya ke tepercaya, titik yang paling perlu kontrol.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: DFD tanpa batas kepercayaan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Gambar ulang DFD per komponen, tandai batas kepercayaan, dan beri label data yang menyeberang tiap aliran", true, "Benar. Data-flow diagram dengan batas kepercayaan menunjukkan di mana data menyeberang dari tak tepercaya ke tepercaya, titik yang paling perlu kontrol."],
            ["Biarkan diagram besar agar sederhana", false, "Belum tepat. titik kritis tak pernah terlihat"],
            ["Hapus API publik dari diagram", false, "Belum tepat. permukaan serangan disembunyikan"],
          ],
          ["Batas kepercayaan titik kritisnya.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Data-flow diagram dengan batas kepercayaan menunjukkan di mana data menyeberang dari tak tepercaya ke tepercaya, titik yang paling perlu kontrol.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan DFD tanpa batas kepercayaan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "DFD", terima: ["Komponen dan aliran berlabel"], opsi: ["Komponen dan aliran berlabel", "Satu kotak besar"] },
            { label: "Batas kepercayaan", terima: ["Ditandai eksplisit"], opsi: ["Ditandai eksplisit", "Tidak digambar"] },
          ],
          "DFD: {0}. Batas kepercayaan: {1}.",
          ["Batas kepercayaan titik kritisnya.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Data-flow diagram dengan batas kepercayaan menunjukkan di mana data menyeberang dari tak tepercaya ke tepercaya, titik yang paling perlu kontrol.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Data-flow diagram dengan batas kepercayaan menunjukkan di mana data menyeberang dari tak tepercaya ke tepercaya, titik yang paling perlu kontrol.",
      ["DFD memetakan aliran nyata", "Batas kepercayaan fokus kontrol", "Label data menentukan perlindungan"]
    ),
    sesi(
      "STRIDE menemukan ancaman lupa",
      "Sesi STRIDE fitur transfer menemukan ancaman penyangkalan transaksi dan pengungkapan saldo yang tidak pernah terpikir tim. Tiap kategori memaksa pertanyaan berbeda.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: STRIDE menemukan ancaman lupa",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Ancaman penyangkalan belum terpikir", "kategori membuka mata"],
            ["Pengungkapan saldo lewat API", "elemen aliran berisiko"],
            ["Belum ada log transaksi tak terbantahkan", "repudiation belum tertangani"],
            ["Tim sudah memikirkan spoofing", "sebagian kategori tercakup"],
            ["DFD tersedia lengkap", "bahan STRIDE siap"],
          ],
          [0, 1, 2],
          ["Enam lensa, ancaman tak terlewat.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "STRIDE memeriksa spoofing, tampering, repudiation, information disclosure, denial of service, dan elevation of privilege per elemen DFD.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: STRIDE menemukan ancaman lupa",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Jalankan STRIDE per elemen DFD dan catat ancaman beserta mitigasi dan pemiliknya", true, "Benar. STRIDE memeriksa spoofing, tampering, repudiation, information disclosure, denial of service, dan elevation of privilege per elemen DFD."],
            ["Cukup bahas spoofing saja", false, "Belum tepat. lima kategori lain terlewat"],
            ["Tunda STRIDE sampai setelah rilis", false, "Belum tepat. perbaikan jadi mahal"],
          ],
          ["Enam lensa, ancaman tak terlewat.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "STRIDE memeriksa spoofing, tampering, repudiation, information disclosure, denial of service, dan elevation of privilege per elemen DFD.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan STRIDE menemukan ancaman lupa",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Cakupan STRIDE", terima: ["Semua kategori per elemen"], opsi: ["Semua kategori per elemen", "Satu kategori favorit"] },
            { label: "Hasil sesi", terima: ["Ancaman, mitigasi, pemilik tercatat"], opsi: ["Ancaman, mitigasi, pemilik tercatat", "Diskusi tanpa catatan"] },
          ],
          "Cakupan STRIDE: {0}. Hasil sesi: {1}.",
          ["Enam lensa, ancaman tak terlewat.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "STRIDE memeriksa spoofing, tampering, repudiation, information disclosure, denial of service, dan elevation of privilege per elemen DFD.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "STRIDE memeriksa spoofing, tampering, repudiation, information disclosure, denial of service, dan elevation of privilege per elemen DFD.",
      ["STRIDE sistematis per elemen", "Kategori memaksa pertanyaan baru", "Catatan membuat tindak lanjut nyata"]
    ),
    sesi(
      "Attack tree menuju saldo palsu",
      "Tim menyusun attack tree dengan tujuan akhir penyerang membuat saldo palsu, lalu memecahnya jadi jalur lewat API, sesi admin, dan manipulasi antrean.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Attack tree menuju saldo palsu",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Jalur API tanpa validasi jumlah", "cabang murah bagi penyerang"],
            ["Sesi admin tanpa MFA", "cabang privilege terbuka"],
            ["Antrean bisa dimanipulasi ulang", "cabang integritas lemah"],
            ["Tujuan akhir jelas terdefinisi", "pohon terarah"],
            ["Tim lintas fungsi hadir", "jalur beragam terlihat"],
          ],
          [0, 1, 2],
          ["Pecah tujuan, putus cabang termurah.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Attack tree memecah tujuan penyerang jadi jalur-jalur konkret sehingga mitigasi bisa memutus cabang termurah bagi penyerang.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Attack tree menuju saldo palsu",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Nilai tiap cabang dari biaya penyerang dan dampak, lalu mitigasi cabang termurah lebih dulu", true, "Benar. Attack tree memecah tujuan penyerang jadi jalur-jalur konkret sehingga mitigasi bisa memutus cabang termurah bagi penyerang."],
            ["Fokus hanya jalur paling canggih", false, "Belum tepat. penyerang memilih yang termudah"],
            ["Gambar pohon tanpa penilaian", false, "Belum tepat. mitigasi tak terprioritas"],
          ],
          ["Pecah tujuan, putus cabang termurah.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Attack tree memecah tujuan penyerang jadi jalur-jalur konkret sehingga mitigasi bisa memutus cabang termurah bagi penyerang.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Attack tree menuju saldo palsu",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Penilaian cabang", terima: ["Biaya penyerang dan dampak"], opsi: ["Biaya penyerang dan dampak", "Tanpa penilaian"] },
            { label: "Mitigasi pertama", terima: ["Cabang termurah diputus"], opsi: ["Cabang termurah diputus", "Cabang tercanggih saja"] },
          ],
          "Penilaian cabang: {0}. Mitigasi pertama: {1}.",
          ["Pecah tujuan, putus cabang termurah.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Attack tree memecah tujuan penyerang jadi jalur-jalur konkret sehingga mitigasi bisa memutus cabang termurah bagi penyerang.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Attack tree memecah tujuan penyerang jadi jalur-jalur konkret sehingga mitigasi bisa memutus cabang termurah bagi penyerang.",
      ["Tujuan dipecah jadi jalur", "Penyerang memilih jalan murah", "Mitigasi memutus cabang kritis"]
    ),
    sesi(
      "Mitigasi tanpa pemilik dan tenggat",
      "Daftar mitigasi threat model berisi dua belas item bagus, tetapi tidak ada pemilik, tenggat, atau keputusan terima untuk yang tidak dikerjakan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Mitigasi tanpa pemilik dan tenggat",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Tidak ada pemilik mitigasi", "tak ada yang mengerjakan"],
            ["Tidak ada tenggat", "penundaan tak berujung"],
            ["Ancaman sisa tak diputuskan", "risiko menggantung"],
            ["Dua belas mitigasi relevan", "isi daftar berkualitas"],
            ["Pimpinan produk mendukung", "dukungan tersedia"],
          ],
          [0, 1, 2],
          ["Keputusan tercatat, bukan keinginan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Mitigasi tanpa pemilik dan tenggat adalah daftar keinginan; tiap ancaman butuh keputusan mitigasi, terima, atau hindari yang tercatat.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Mitigasi tanpa pemilik dan tenggat",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tetapkan pemilik dan tenggat tiap mitigasi, dan catat penerimaan risiko untuk sisanya dengan persetujuan pemilik aset", true, "Benar. Mitigasi tanpa pemilik dan tenggat adalah daftar keinginan; tiap ancaman butuh keputusan mitigasi, terima, atau hindari yang tercatat."],
            ["Simpan daftar untuk dibaca nanti", false, "Belum tepat. tak ada yang bergerak"],
            ["Kerjakan yang paling mudah saja", false, "Belum tepat. ancaman berat terabaikan"],
          ],
          ["Keputusan tercatat, bukan keinginan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Mitigasi tanpa pemilik dan tenggat adalah daftar keinginan; tiap ancaman butuh keputusan mitigasi, terima, atau hindari yang tercatat.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Mitigasi tanpa pemilik dan tenggat",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Tiap mitigasi", terima: ["Pemilik dan tenggat jelas"], opsi: ["Pemilik dan tenggat jelas", "Tanpa pemilik"] },
            { label: "Ancaman tak dimitigasi", terima: ["Penerimaan risiko tercatat"], opsi: ["Penerimaan risiko tercatat", "Dibiarkan menggantung"] },
          ],
          "Tiap mitigasi: {0}. Ancaman tak dimitigasi: {1}.",
          ["Keputusan tercatat, bukan keinginan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Mitigasi tanpa pemilik dan tenggat adalah daftar keinginan; tiap ancaman butuh keputusan mitigasi, terima, atau hindari yang tercatat.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Mitigasi tanpa pemilik dan tenggat adalah daftar keinginan; tiap ancaman butuh keputusan mitigasi, terima, atau hindari yang tercatat.",
      ["Pemilik membuat mitigasi nyata", "Tenggat mencegah penundaan", "Penerimaan risiko keputusan sadar"]
    ),
    sesi(
      "Risiko sisa diterima diam-diam",
      "Setelah mitigasi, masih ada risiko penipuan kecil yang tersisa. Tim menganggapnya wajar tanpa pernah meminta persetujuan pemilik bisnis.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Risiko sisa diterima diam-diam",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Penerimaan tanpa persetujuan pemilik", "keputusan tak sah"],
            ["Batas kerugian tak ditetapkan", "risiko tak terukur"],
            ["Tidak ada pemantauan penipuan sisa", "penyimpangan tak terlihat"],
            ["Mitigasi utama sudah diterapkan", "risiko memang mengecil"],
            ["Tim teknis memahami risikonya", "analisis tersedia"],
          ],
          [0, 1, 2],
          ["Risiko sisa keputusan pemilik aset.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Residual risk harus diterima secara sadar oleh pemilik aset dengan batas dan pemantauan, bukan diasumsikan wajar oleh tim teknis.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Risiko sisa diterima diam-diam",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Ajukan risiko sisa ke pemilik aset dengan estimasi dampak, batas toleransi, dan pemantauan berkala", true, "Benar. Residual risk harus diterima secara sadar oleh pemilik aset dengan batas dan pemantauan, bukan diasumsikan wajar oleh tim teknis."],
            ["Anggap wajar dan lanjut rilis", false, "Belum tepat. pemilik bisnis tak pernah memutuskan"],
            ["Batalkan fitur karena risiko tak nol", false, "Belum tepat. risiko nol tidak pernah ada"],
          ],
          ["Risiko sisa keputusan pemilik aset.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Residual risk harus diterima secara sadar oleh pemilik aset dengan batas dan pemantauan, bukan diasumsikan wajar oleh tim teknis.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Risiko sisa diterima diam-diam",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Penerimaan risiko", terima: ["Pemilik aset menyetujui tertulis"], opsi: ["Pemilik aset menyetujui tertulis", "Tim teknis mengasumsikan"] },
            { label: "Pemantauan", terima: ["Indikator risiko sisa dipantau"], opsi: ["Indikator risiko sisa dipantau", "Tidak dipantau"] },
          ],
          "Penerimaan risiko: {0}. Pemantauan: {1}.",
          ["Risiko sisa keputusan pemilik aset.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Residual risk harus diterima secara sadar oleh pemilik aset dengan batas dan pemantauan, bukan diasumsikan wajar oleh tim teknis.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Residual risk harus diterima secara sadar oleh pemilik aset dengan batas dan pemantauan, bukan diasumsikan wajar oleh tim teknis.",
      ["Risiko sisa tak pernah nol", "Pemilik aset yang menerima", "Batas dan pantauan wajib"]
    ),
    sesi(
      "Workshop threat model yang hidup",
      "Workshop threat modeling pertama di perusahaan fintech hanya dihadiri tim keamanan. Developer dan produk merasa hasilnya tidak relevan dengan keputusan mereka.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Workshop threat model yang hidup",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Hanya tim keamanan hadir", "sistem nyata tak terwakili"],
            ["Hasil tak masuk backlog produk", "mitigasi tak dikerjakan"],
            ["Developer merasa tak relevan", "kepemilikan rendah"],
            ["Sesi berjalan dua jam fokus", "format cukup"],
            ["Fasilitator berpengalaman", "proses terjaga"],
          ],
          [0, 1, 2],
          ["Model bersama, mitigasi masuk backlog.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Workshop yang efektif melibatkan produk, developer, dan keamanan agar model mencerminkan sistem nyata dan mitigasi masuk backlog.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Workshop threat model yang hidup",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Libatkan produk dan developer, batasi sesi pada satu fitur, dan masukkan mitigasi ke backlog dengan pemilik", true, "Benar. Workshop yang efektif melibatkan produk, developer, dan keamanan agar model mencerminkan sistem nyata dan mitigasi masuk backlog."],
            ["Tim keamanan memodelkan sendiri lebih cepat", false, "Belum tepat. model lepas dari realitas sistem"],
            ["Undang seluruh perusahaan", false, "Belum tepat. sesi kehilangan fokus"],
          ],
          ["Model bersama, mitigasi masuk backlog.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Workshop yang efektif melibatkan produk, developer, dan keamanan agar model mencerminkan sistem nyata dan mitigasi masuk backlog.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Workshop threat model yang hidup",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Peserta", terima: ["Produk, developer, keamanan"], opsi: ["Produk, developer, keamanan", "Keamanan saja"] },
            { label: "Keluaran", terima: ["Mitigasi masuk backlog"], opsi: ["Mitigasi masuk backlog", "Dokumen tersimpan saja"] },
          ],
          "Peserta: {0}. Keluaran: {1}.",
          ["Model bersama, mitigasi masuk backlog.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Workshop yang efektif melibatkan produk, developer, dan keamanan agar model mencerminkan sistem nyata dan mitigasi masuk backlog.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Workshop yang efektif melibatkan produk, developer, dan keamanan agar model mencerminkan sistem nyata dan mitigasi masuk backlog.",
      ["Lintas fungsi melihat sistem nyata", "Kepemilikan bersama menggerakkan mitigasi", "Satu fitur per sesi fokus"]
    ),
    sesi(
      "Model basi setelah vendor berubah",
      "Threat model aplikasi logistik dibuat dua tahun lalu. Sejak itu vendor pembayaran berganti dan fitur pelacakan publik ditambah, model tak pernah ditinjau.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Model basi setelah vendor berubah",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Vendor pembayaran berganti", "batas kepercayaan berubah"],
            ["Fitur publik baru ditambah", "permukaan serangan membesar"],
            ["Model berusia dua tahun", "asumsi kedaluwarsa"],
            ["Model awal terdokumentasi baik", "bahan tinjauan tersedia"],
            ["Tidak ada insiden besar", "bukan bukti model akurat"],
          ],
          [0, 1, 2],
          ["Perubahan memicu tinjauan model.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Threat model harus ditinjau saat fitur, vendor, atau insiden berubah; model basi memberi rasa aman palsu.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Model basi setelah vendor berubah",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tinjau ulang model pada perubahan vendor dan fitur, dan jadwalkan tinjauan berkala berikutnya", true, "Benar. Threat model harus ditinjau saat fitur, vendor, atau insiden berubah; model basi memberi rasa aman palsu."],
            ["Pakai model lama karena belum ada insiden", false, "Belum tepat. asumsi lama tak lagi berlaku"],
            ["Buang model dan mulai dari nol tiap kali", false, "Belum tepat. pengetahuan lama terbuang"],
          ],
          ["Perubahan memicu tinjauan model.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Threat model harus ditinjau saat fitur, vendor, atau insiden berubah; model basi memberi rasa aman palsu.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Model basi setelah vendor berubah",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pemicu tinjauan", terima: ["Perubahan fitur, vendor, insiden"], opsi: ["Perubahan fitur, vendor, insiden", "Tidak pernah ditinjau"] },
            { label: "Jadwal", terima: ["Berkala dan tercatat"], opsi: ["Berkala dan tercatat", "Hanya bila ingat"] },
          ],
          "Pemicu tinjauan: {0}. Jadwal: {1}.",
          ["Perubahan memicu tinjauan model.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Threat model harus ditinjau saat fitur, vendor, atau insiden berubah; model basi memberi rasa aman palsu.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Threat model harus ditinjau saat fitur, vendor, atau insiden berubah; model basi memberi rasa aman palsu.",
      ["Model hidup mengikuti sistem", "Perubahan mengubah ancaman", "Tinjauan mencegah rasa aman palsu"]
    ),
  ],
  84: [
    sesi(
      "Analisis statis sampel lab aman",
      "Di lab terisolasi, analis memeriksa binary sampel pelatihan tanpa menjalankannya. Hash, impor, dan struktur berkas dicatat sebelum langkah berikutnya.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Analisis statis sampel lab aman",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Sampel berasal dari lab resmi", "sumber sah dan aman"],
            ["Impor jaringan dan kripto terlihat", "kemampuan terpetakan"],
            ["Hash belum dicatat di laporan", "identitas sampel kabur"],
            ["VM lab terisolasi dari jaringan", "lingkungan aman"],
            ["Analis memakai snapshot bersih", "pemulihan mudah"],
          ],
          [0, 1, 2],
          ["Tanpa eksekusi, peta kemampuan dulu.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Analisis statis memeriksa binary tanpa eksekusi untuk memetakan kemampuan dan risiko; hanya sampel lab yang sah dan terisolasi yang boleh dianalisis.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Analisis statis sampel lab aman",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Catat hash dan impor, nilai kemampuan dari struktur, dan tentukan langkah dinamis yang aman di lab", true, "Benar. Analisis statis memeriksa binary tanpa eksekusi untuk memetakan kemampuan dan risiko; hanya sampel lab yang sah dan terisolasi yang boleh dianalisis."],
            ["Jalankan sampel di laptop kerja untuk cepat tahu", false, "Belum tepat. risiko menyebar ke lingkungan nyata"],
            ["Abaikan hash karena sampel pelatihan", false, "Belum tepat. laporan tak bisa dirujuk ulang"],
          ],
          ["Tanpa eksekusi, peta kemampuan dulu.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Analisis statis memeriksa binary tanpa eksekusi untuk memetakan kemampuan dan risiko; hanya sampel lab yang sah dan terisolasi yang boleh dianalisis.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Analisis statis sampel lab aman",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Identitas sampel", terima: ["Hash tercatat di laporan"], opsi: ["Hash tercatat di laporan", "Tanpa hash"] },
            { label: "Lingkungan", terima: ["Lab terisolasi bersnapshot"], opsi: ["Lab terisolasi bersnapshot", "Laptop kerja harian"] },
          ],
          "Identitas sampel: {0}. Lingkungan: {1}.",
          ["Tanpa eksekusi, peta kemampuan dulu.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Analisis statis memeriksa binary tanpa eksekusi untuk memetakan kemampuan dan risiko; hanya sampel lab yang sah dan terisolasi yang boleh dianalisis.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Analisis statis memeriksa binary tanpa eksekusi untuk memetakan kemampuan dan risiko; hanya sampel lab yang sah dan terisolasi yang boleh dianalisis.",
      ["Statis tanpa eksekusi", "Hash identitas sampel", "Lab terisolasi syarat mutlak"]
    ),
    sesi(
      "Sampel diam di VM lab",
      "Sampel lab tidak melakukan apa pun di VM kecil, tetapi setelah sumber daya lab disesuaikan ia menghubungi domain uji berkala. Perilaku dinamisnya berubah mengikuti lingkungan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Sampel diam di VM lab",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Sampel memeriksa jumlah prosesor", "cek lingkungan terdeteksi"],
            ["Domain uji dihubungi berkala", "perilaku jaringan muncul"],
            ["VM awal terlalu kecil", "pemicu diam teridentifikasi"],
            ["Jaringan lab berupa sinkhole uji", "aman terkendali"],
            ["Snapshot diambil sebelum eksekusi", "bisa diulang bersih"],
          ],
          [0, 1, 2],
          ["Diam bukan berarti aman.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Analisis dinamis mengamati perilaku saat berjalan di lab terkendali; sampel bisa memeriksa lingkungan dan menahan perilaku, jadi ketiadaan aktivitas bukan bukti aman.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Sampel diam di VM lab",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Sesuaikan lingkungan lab secara terkendali, catat perilaku dan domain uji, dan jangan simpulkan aman dari kediaman awal", true, "Benar. Analisis dinamis mengamati perilaku saat berjalan di lab terkendali; sampel bisa memeriksa lingkungan dan menahan perilaku, jadi ketiadaan aktivitas bukan bukti aman."],
            ["Nyatakan sampel aman karena diam", false, "Belum tepat. cek lingkungan menipu kesimpulan"],
            ["Jalankan di jaringan kantor agar berperilaku asli", false, "Belum tepat. membahayakan lingkungan nyata"],
          ],
          ["Diam bukan berarti aman.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Analisis dinamis mengamati perilaku saat berjalan di lab terkendali; sampel bisa memeriksa lingkungan dan menahan perilaku, jadi ketiadaan aktivitas bukan bukti aman.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Sampel diam di VM lab",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Kesimpulan dari diam", terima: ["Belum terbukti aman"], opsi: ["Belum terbukti aman", "Pasti aman"] },
            { label: "Jaringan pengamatan", terima: ["Sinkhole lab terkendali"], opsi: ["Sinkhole lab terkendali", "Jaringan kantor asli"] },
          ],
          "Kesimpulan dari diam: {0}. Jaringan pengamatan: {1}.",
          ["Diam bukan berarti aman.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Analisis dinamis mengamati perilaku saat berjalan di lab terkendali; sampel bisa memeriksa lingkungan dan menahan perilaku, jadi ketiadaan aktivitas bukan bukti aman.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Analisis dinamis mengamati perilaku saat berjalan di lab terkendali; sampel bisa memeriksa lingkungan dan menahan perilaku, jadi ketiadaan aktivitas bukan bukti aman.",
      ["Dinamis mengamati perilaku nyata", "Cek lingkungan menyembunyikan aksi", "Sinkhole menjaga keamanan lab"]
    ),
    sesi(
      "Debugger menelusuri cabang logika",
      "Analis memakai debugger di lab untuk mengikuti cabang keputusan sampel pelatihan dan menemukan kondisi pemicu dekripsi muatan uji.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Debugger menelusuri cabang logika",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Cabang logika menentukan dekripsi", "titik kritis ditemukan"],
            ["Kondisi pemicu belum terdokumentasi", "temuan belum tercatat"],
            ["Sampel memeriksa debugger", "anti-debug mungkin aktif"],
            ["Snapshot lab tersedia", "eksperimen bisa diulang"],
            ["Sampel pelatihan resmi", "legal dianalisis"],
          ],
          [0, 1, 2],
          ["Ikuti cabang, temukan pemicu.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Debugger memungkinkan pengamatan langkah demi langkah dan titik henti pada fungsi penting, selalu di lab terisolasi dengan sampel yang sah.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Debugger menelusuri cabang logika",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Pasang titik henti pada fungsi kunci, dokumentasikan kondisi pemicu, dan verifikasi lewat pengulangan snapshot", true, "Benar. Debugger memungkinkan pengamatan langkah demi langkah dan titik henti pada fungsi penting, selalu di lab terisolasi dengan sampel yang sah."],
            ["Lewati debugger dan tebak perilakunya", false, "Belum tepat. kesimpulan tanpa bukti langkah"],
            ["Debug di mesin produksi", false, "Belum tepat. risiko dan gangguan layanan"],
          ],
          ["Ikuti cabang, temukan pemicu.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Debugger memungkinkan pengamatan langkah demi langkah dan titik henti pada fungsi penting, selalu di lab terisolasi dengan sampel yang sah.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Debugger menelusuri cabang logika",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pengamatan", terima: ["Titik henti fungsi kunci"], opsi: ["Titik henti fungsi kunci", "Tebakan perilaku"] },
            { label: "Dokumentasi", terima: ["Kondisi pemicu tercatat"], opsi: ["Kondisi pemicu tercatat", "Hanya di ingatan analis"] },
          ],
          "Pengamatan: {0}. Dokumentasi: {1}.",
          ["Ikuti cabang, temukan pemicu.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Debugger memungkinkan pengamatan langkah demi langkah dan titik henti pada fungsi penting, selalu di lab terisolasi dengan sampel yang sah.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Debugger memungkinkan pengamatan langkah demi langkah dan titik henti pada fungsi penting, selalu di lab terisolasi dengan sampel yang sah.",
      ["Debugger melihat langkah nyata", "Titik henti fokus fungsi kunci", "Dokumentasi membuat temuan berguna"]
    ),
    sesi(
      "Disassembly melawan dekompilasi",
      "Hasil dekompilasi dan disassembly sampel lab berbeda pada satu cabang logika. Analis harus memutuskan mana yang dipercaya untuk laporan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Disassembly melawan dekompilasi",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Perbedaan pada cabang logika", "kesimpulan bisa berbalik"],
            ["Dekompilasi tampak lebih rapi", "kerapian bukan kebenaran"],
            ["Belum diverifikasi di debugger", "bukti langkah belum ada"],
            ["Kedua alat tersedia di lab", "perbandingan mungkin"],
            ["Sampel pelatihan terdokumentasi", "konteks jelas"],
          ],
          [0, 1, 2],
          ["Instruksi asli penentu akhir.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Disassembly adalah representasi instruksi yang lebih dekat ke binary; dekompilasi membantu membaca tetapi bisa keliru menafsirkan cabang.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Disassembly melawan dekompilasi",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Percaya disassembly untuk cabang itu, verifikasi dengan debugger, dan catat perbedaan alat di laporan", true, "Benar. Disassembly adalah representasi instruksi yang lebih dekat ke binary; dekompilasi membantu membaca tetapi bisa keliru menafsirkan cabang."],
            ["Percaya dekompilasi karena lebih mudah dibaca", false, "Belum tepat. tafsir keliru masuk laporan"],
            ["Abaikan perbedaan itu", false, "Belum tepat. cabang kritis tak terjelaskan"],
          ],
          ["Instruksi asli penentu akhir.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Disassembly adalah representasi instruksi yang lebih dekat ke binary; dekompilasi membantu membaca tetapi bisa keliru menafsirkan cabang.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Disassembly melawan dekompilasi",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Sumber kebenaran", terima: ["Disassembly dan debugger"], opsi: ["Disassembly dan debugger", "Dekompilasi paling rapi"] },
            { label: "Perbedaan alat", terima: ["Dicatat di laporan"], opsi: ["Dicatat di laporan", "Disembunyikan"] },
          ],
          "Sumber kebenaran: {0}. Perbedaan alat: {1}.",
          ["Instruksi asli penentu akhir.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Disassembly adalah representasi instruksi yang lebih dekat ke binary; dekompilasi membantu membaca tetapi bisa keliru menafsirkan cabang.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Disassembly adalah representasi instruksi yang lebih dekat ke binary; dekompilasi membantu membaca tetapi bisa keliru menafsirkan cabang.",
      ["Dekompilasi alat bantu baca", "Disassembly dekat ke instruksi", "Verifikasi dinamis menutup ragu"]
    ),
    sesi(
      "String minim, entropi tinggi",
      "Sampel lab menunjukkan entropi tinggi, string sangat minim, dan impor sedikit. Analis mencurigai muatan terkompresi atau terenkripsi.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: String minim, entropi tinggi",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Entropi sangat tinggi", "data terkompresi atau terenkripsi"],
            ["String hampir tidak ada", "teks disembunyikan"],
            ["Impor sangat sedikit", "fungsi dimuat belakangan"],
            ["Ukuran berkas wajar", "bukan anomali utama"],
            ["Hash sudah tercatat", "identitas jelas"],
          ],
          [0, 1, 2],
          ["Ciri packer terbaca dari statistik.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Kombinasi entropi tinggi, string minim, dan impor sedikit adalah ciri packer; analisis lanjut fokus pada tahap pembongkaran di lab.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: String minim, entropi tinggi",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tandai sampel terindikasi packer, cari tahap unpacking di lab, dan jangan simpulkan kemampuan dari string yang minim", true, "Benar. Kombinasi entropi tinggi, string minim, dan impor sedikit adalah ciri packer; analisis lanjut fokus pada tahap pembongkaran di lab."],
            ["Simpulkan sampel tidak berbahaya karena string kosong", false, "Belum tepat. muatan tersembunyi terlewat"],
            ["Paksa baca string dengan alat lain saja", false, "Belum tepat. akar penyembunyian tak ditangani"],
          ],
          ["Ciri packer terbaca dari statistik.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Kombinasi entropi tinggi, string minim, dan impor sedikit adalah ciri packer; analisis lanjut fokus pada tahap pembongkaran di lab.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan String minim, entropi tinggi",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Indikasi packer", terima: ["Entropi, string, impor dinilai bersama"], opsi: ["Entropi, string, impor dinilai bersama", "Satu ciri saja"] },
            { label: "Langkah lanjut", terima: ["Tahap unpacking di lab"], opsi: ["Tahap unpacking di lab", "Kesimpulan aman"] },
          ],
          "Indikasi packer: {0}. Langkah lanjut: {1}.",
          ["Ciri packer terbaca dari statistik.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Kombinasi entropi tinggi, string minim, dan impor sedikit adalah ciri packer; analisis lanjut fokus pada tahap pembongkaran di lab.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Kombinasi entropi tinggi, string minim, dan impor sedikit adalah ciri packer; analisis lanjut fokus pada tahap pembongkaran di lab.",
      ["Statistik mengungkap penyembunyian", "String minim bukan bukti aman", "Packer menunda kemampuan asli"]
    ),
    sesi(
      "Packer membungkus muatan uji",
      "Sampel pelatihan terbukti memakai packer sederhana. Setelah tahap pembongkaran di lab, impor dan string asli muncul dan kemampuan sebenarnya terbaca.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Packer membungkus muatan uji",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Impor asli muncul pasca unpacking", "muatan terbuka"],
            ["String domain uji terbaca", "indikator baru tersedia"],
            ["Analisis awal meremehkan kemampuan", "kesimpulan lama harus direvisi"],
            ["Proses lab terisolasi", "aman terkendali"],
            ["Snapshot sebelum unpacking ada", "bisa diulang"],
          ],
          [0, 1, 2],
          ["Kemampuan asli muncul setelah bongkar.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Packer membungkus binary asli dan membongkarnya di memori saat berjalan; analis lab menangkap tahap setelah unpacking untuk melihat kemampuan sebenarnya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Packer membungkus muatan uji",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Analisis ulang muatan hasil unpacking, revisi penilaian kemampuan, dan catat indikator barunya", true, "Benar. Packer membungkus binary asli dan membongkarnya di memori saat berjalan; analis lab menangkap tahap setelah unpacking untuk melihat kemampuan sebenarnya."],
            ["Pertahankan penilaian awal yang ringan", false, "Belum tepat. kemampuan asli terlewat"],
            ["Sebarkan teknik packer ke luar lab", false, "Belum tepat. di luar tujuan defensif"],
          ],
          ["Kemampuan asli muncul setelah bongkar.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Packer membungkus binary asli dan membongkarnya di memori saat berjalan; analis lab menangkap tahap setelah unpacking untuk melihat kemampuan sebenarnya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Packer membungkus muatan uji",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Penilaian kemampuan", terima: ["Direvisi dari muatan asli"], opsi: ["Direvisi dari muatan asli", "Tetap penilaian awal"] },
            { label: "Indikator baru", terima: ["Dicatat untuk deteksi"], opsi: ["Dicatat untuk deteksi", "Diabaikan"] },
          ],
          "Penilaian kemampuan: {0}. Indikator baru: {1}.",
          ["Kemampuan asli muncul setelah bongkar.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Packer membungkus binary asli dan membongkarnya di memori saat berjalan; analis lab menangkap tahap setelah unpacking untuk melihat kemampuan sebenarnya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Packer membungkus binary asli dan membongkarnya di memori saat berjalan; analis lab menangkap tahap setelah unpacking untuk melihat kemampuan sebenarnya.",
      ["Packer menunda keterbacaan", "Unpacking membuka kemampuan", "Revisi kesimpulan itu wajar"]
    ),
    sesi(
      "Anti-debug menipu pengamatan",
      "Sampel lab berperilaku berbeda saat debugger terpasang: jalur bersih diambil, jalur muatan dilewati. Analis hampir menyimpulkan sampel jinak.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Anti-debug menipu pengamatan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Jalur berbeda dengan debugger", "anti-debug aktif"],
            ["Kesimpulan jinak hampir diambil", "pengamatan menipu"],
            ["Cek debugger terdeteksi di kode", "mekanisme teridentifikasi"],
            ["Perilaku tanpa debugger tercatat", "pembanding tersedia"],
            ["Lab terisolasi dan sah", "eksperimen aman"],
          ],
          [0, 1, 2],
          ["Perilaku berubah saat diamati.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Anti-debug membuat sampel mengubah perilaku saat diamati; analis membandingkan perilaku dengan dan tanpa debugger di lab untuk melihat jalur sebenarnya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Anti-debug menipu pengamatan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Bandingkan perilaku dua kondisi, dokumentasikan cek anti-debugnya, dan simpulkan dari jalur tanpa pengamatan", true, "Benar. Anti-debug membuat sampel mengubah perilaku saat diamati; analis membandingkan perilaku dengan dan tanpa debugger di lab untuk melihat jalur sebenarnya."],
            ["Percaya jalur bersih saat debugger", false, "Belum tepat. muatan sebenarnya terlewat"],
            ["Hentikan analisis karena sulit", false, "Belum tepat. temuan penting hilang"],
          ],
          ["Perilaku berubah saat diamati.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Anti-debug membuat sampel mengubah perilaku saat diamati; analis membandingkan perilaku dengan dan tanpa debugger di lab untuk melihat jalur sebenarnya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Anti-debug menipu pengamatan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pembanding perilaku", terima: ["Dengan dan tanpa debugger"], opsi: ["Dengan dan tanpa debugger", "Satu kondisi saja"] },
            { label: "Kesimpulan", terima: ["Dari jalur sebenarnya"], opsi: ["Dari jalur sebenarnya", "Dari jalur bersih semu"] },
          ],
          "Pembanding perilaku: {0}. Kesimpulan: {1}.",
          ["Perilaku berubah saat diamati.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Anti-debug membuat sampel mengubah perilaku saat diamati; analis membandingkan perilaku dengan dan tanpa debugger di lab untuk melihat jalur sebenarnya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Anti-debug membuat sampel mengubah perilaku saat diamati; analis membandingkan perilaku dengan dan tanpa debugger di lab untuk melihat jalur sebenarnya.",
      ["Anti-debug mengubah perilaku", "Perbandingan membuka jalur asli", "Diamati bukan berarti jinak"]
    ),
    sesi(
      "Laporan IOC yang bisa dipakai SOC",
      "Analisis lab selesai, tetapi laporan hanya berisi cerita panjang tanpa hash, domain, dan perilaku yang bisa dijadikan deteksi oleh SOC.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Laporan IOC yang bisa dipakai SOC",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Hash tidak dicantumkan", "SOC tak bisa mencocokkan"],
            ["Domain uji tak terdaftar rapi", "indikator jaringan hilang"],
            ["Perilaku tak diterjemahkan jadi deteksi", "temuan tak operasional"],
            ["Cerita analisis lengkap", "konteks tersedia"],
            ["Sampel lab terdokumentasi", "sumber jelas"],
          ],
          [0, 1, 2],
          ["Laporan berguna bila bisa dideteksi.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Laporan IOC yang baik memberi hash, domain, perilaku, dan konteks kepercayaan agar SOC bisa mendeteksi dan memburu indikator yang sama.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Laporan IOC yang bisa dipakai SOC",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Susun IOC terstruktur berisi hash, domain, perilaku, dan saran deteksi, lalu serahkan ke SOC", true, "Benar. Laporan IOC yang baik memberi hash, domain, perilaku, dan konteks kepercayaan agar SOC bisa mendeteksi dan memburu indikator yang sama."],
            ["Kirim cerita panjang apa adanya", false, "Belum tepat. SOC tak bisa bertindak"],
            ["Simpan temuan untuk tim lab saja", false, "Belum tepat. deteksi organisasi tak membaik"],
          ],
          ["Laporan berguna bila bisa dideteksi.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Laporan IOC yang baik memberi hash, domain, perilaku, dan konteks kepercayaan agar SOC bisa mendeteksi dan memburu indikator yang sama.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Laporan IOC yang bisa dipakai SOC",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Isi laporan", terima: ["IOC terstruktur dan deteksi"], opsi: ["IOC terstruktur dan deteksi", "Cerita tanpa indikator"] },
            { label: "Penerima", terima: ["SOC untuk perburuan"], opsi: ["SOC untuk perburuan", "Arsip lab saja"] },
          ],
          "Isi laporan: {0}. Penerima: {1}.",
          ["Laporan berguna bila bisa dideteksi.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Laporan IOC yang baik memberi hash, domain, perilaku, dan konteks kepercayaan agar SOC bisa mendeteksi dan memburu indikator yang sama.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Laporan IOC yang baik memberi hash, domain, perilaku, dan konteks kepercayaan agar SOC bisa mendeteksi dan memburu indikator yang sama.",
      ["IOC menjembatani lab ke SOC", "Struktur membuat bisa dideteksi", "Konteks kepercayaan menyertai indikator"]
    ),
  ],
}
