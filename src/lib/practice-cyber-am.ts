import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai } from "./practice-build"

/* Praktik Keamanan Siber course 77-78 (16 lesson): ISO 27001 & SOC 2 dan Security Awareness Programs. Defensif lab legal. */

export const PRACTICE_CYBER_AM: Record<number, PracticeSession[]> = {
  77: [
    sesi(
      "ISMS bukan sekadar sertifikat",
      "Perusahaan SaaS Jakarta mengejar sertifikat ISO 27001 untuk tender, tetapi ruang lingkup, penilaian risiko, dan pemilik kontrol belum jelas. Targetnya hanya lulus audit.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: ISMS bukan sekadar sertifikat",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Ruang lingkup ISMS belum jelas", "janji tak terdefinisi"],
            ["Manajemen mendukung sertifikasi", "komitmen awal ada"],
            ["Penilaian risiko belum dilakukan", "kontrol tanpa dasar"],
            ["Kontrol teknis dasar berjalan", "bahan ISMS tersedia"],
            ["Pemilik kontrol belum ditetapkan", "tanggung jawab kabur"],
          ],
          [0, 2, 4],
          ["Sistem yang hidup, bukan pajangan sertifikat.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "ISMS adalah sistem manajemen: ruang lingkup, risiko, kontrol berpenilik, dan tinjauan berkala; sertifikat adalah hasil, bukan tujuan tunggal.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: ISMS bukan sekadar sertifikat",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tetapkan ruang lingkup, nilai risiko, tetapkan pemilik kontrol dan tinjauan berkala, lalu kejar sertifikasi di atas sistem itu", true, "Benar. ISMS adalah sistem manajemen: ruang lingkup, risiko, kontrol berpenilik, dan tinjauan berkala; sertifikat adalah hasil, bukan tujuan tunggal."],
            ["Sewa konsultan membuat dokumen saja", false, "Belum tepat. sistem tidak hidup"],
            ["Perluas ruang lingkup ke semua hal", false, "Belum tepat. fokus dan bukti buyar"],
          ],
          ["Sistem yang hidup, bukan pajangan sertifikat.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "ISMS adalah sistem manajemen: ruang lingkup, risiko, kontrol berpenilik, dan tinjauan berkala; sertifikat adalah hasil, bukan tujuan tunggal.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan ISMS bukan sekadar sertifikat",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Fondasi ISMS", terima: ["Ruang lingkup, risiko, pemilik, tinjauan"], opsi: ["Ruang lingkup, risiko, pemilik, tinjauan", "Dokumen demi audit saja"] },
            { label: "Sertifikat", terima: ["Hasil sistem yang bekerja"], opsi: ["Hasil sistem yang bekerja", "Tujuan tunggal"] },
          ],
          "Fondasi ISMS: {0}. Sertifikat: {1}.",
          ["Sistem yang hidup, bukan pajangan sertifikat.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "ISMS adalah sistem manajemen: ruang lingkup, risiko, kontrol berpenilik, dan tinjauan berkala; sertifikat adalah hasil, bukan tujuan tunggal.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "ISMS adalah sistem manajemen: ruang lingkup, risiko, kontrol berpenilik, dan tinjauan berkala; sertifikat adalah hasil, bukan tujuan tunggal.",
      ["Ruang lingkup jelas", "Risiko menentukan kontrol", "Tinjauan berkala hidup"]
    ),
    sesi(
      "Annex A dipilih dari risiko",
      "Tim menerapkan semua kontrol Annex A sekaligus tanpa penilaian risiko. Sumber daya habis untuk kontrol tak relevan sementara risiko utama belum tertangani.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Annex A dipilih dari risiko",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Daftar Annex A tersedia sebagai referensi", "katalog kontrol jelas"],
            ["Semua kontrol diterapkan tanpa penilaian", "sumber daya salah arah"],
            ["Risiko utama belum tertangani", "prioritas terbalik"],
            ["Risiko utama perusahaan dikenal", "dasar pemilihan ada"],
            ["Kontrol tak relevan menghabiskan anggaran", "efisiensi hilang"],
          ],
          [1, 2, 4],
          ["Pilih kontrol dari risiko, bukan daftar.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Kontrol Annex A dipilih dan disesuaikan berdasarkan penilaian risiko, bukan diterapkan membabi buta semuanya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Annex A dipilih dari risiko",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Nilai risiko, pilih kontrol Annex A yang relevan dan proporsional, dan dokumentasikan alasan tiap pilihan", true, "Benar. Kontrol Annex A dipilih dan disesuaikan berdasarkan penilaian risiko, bukan diterapkan membabi buta semuanya."],
            ["Terapkan semua agar terlihat lengkap", false, "Belum tepat. beban tanpa manfaat"],
            ["Pilih kontrol termurah saja", false, "Belum tepat. risiko utama terabaikan"],
          ],
          ["Pilih kontrol dari risiko, bukan daftar.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Kontrol Annex A dipilih dan disesuaikan berdasarkan penilaian risiko, bukan diterapkan membabi buta semuanya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Annex A dipilih dari risiko",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pemilihan kontrol", terima: ["Berdasarkan risiko dan proporsional"], opsi: ["Berdasarkan risiko dan proporsional", "Semua sekaligus tanpa nilai"] },
            { label: "Alasan pilihan", terima: ["Terdokumentasi dan bisa diaudit"], opsi: ["Terdokumentasi dan bisa diaudit", "Tanpa alasan"] },
          ],
          "Pemilihan kontrol: {0}. Alasan pilihan: {1}.",
          ["Pilih kontrol dari risiko, bukan daftar.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Kontrol Annex A dipilih dan disesuaikan berdasarkan penilaian risiko, bukan diterapkan membabi buta semuanya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Kontrol Annex A dipilih dan disesuaikan berdasarkan penilaian risiko, bukan diterapkan membabi buta semuanya.",
      ["Risiko memilih kontrol", "Proporsional terhadap ancaman", "Alasan terdokumentasi"]
    ),
    sesi(
      "Statement of Applicability jujur",
      "SoA perusahaan menyatakan semua kontrol berlaku dan sudah diterapkan, padahal beberapa belum berjalan. Auditor akan menguji pernyataan itu.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Statement of Applicability jujur",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Kontrol belum berjalan dinyatakan diterapkan", "pernyataan tidak benar"],
            ["Alasan ketidakberlakuan kosong", "justifikasi hilang"],
            ["Daftar kontrol Annex A terpetakan", "bahan SoA ada"],
            ["Status penerapan tidak dibedakan", "kemajuan tak terlihat"],
            ["Penilaian risiko selesai", "dasar keberlakuan tersedia"],
          ],
          [0, 1, 3],
          ["SoA adalah janji yang diuji auditor.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "SoA menyatakan kontrol mana berlaku, mana tidak, alasannya, dan status penerapannya; kejujuran membuatnya bisa diuji dan dipercaya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Statement of Applicability jujur",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Perbaiki SoA dengan keberlakuan, alasan, dan status jujur tiap kontrol, lalu jadikan yang belum berjalan rencana bertenggat", true, "Benar. SoA menyatakan kontrol mana berlaku, mana tidak, alasannya, dan status penerapannya; kejujuran membuatnya bisa diuji dan dipercaya."],
            ["Pertahankan klaim semua diterapkan", false, "Belum tepat. audit menemukan kebohongan"],
            ["Hapus kontrol sulit dari SoA diam-diam", false, "Belum tepat. justifikasi tetap hilang"],
          ],
          ["SoA adalah janji yang diuji auditor.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "SoA menyatakan kontrol mana berlaku, mana tidak, alasannya, dan status penerapannya; kejujuran membuatnya bisa diuji dan dipercaya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Statement of Applicability jujur",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Isi SoA", terima: ["Berlaku atau tidak, alasan, status jujur"], opsi: ["Berlaku atau tidak, alasan, status jujur", "Semua diklaim diterapkan"] },
            { label: "Kontrol belum jalan", terima: ["Rencana bertenggat berpenilik"], opsi: ["Rencana bertenggat berpenilik", "Disembunyikan"] },
          ],
          "Isi SoA: {0}. Kontrol belum jalan: {1}.",
          ["SoA adalah janji yang diuji auditor.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "SoA menyatakan kontrol mana berlaku, mana tidak, alasannya, dan status penerapannya; kejujuran membuatnya bisa diuji dan dipercaya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "SoA menyatakan kontrol mana berlaku, mana tidak, alasannya, dan status penerapannya; kejujuran membuatnya bisa diuji dan dipercaya.",
      ["SoA jujur bisa diuji", "Alasan tiap kontrol", "Status apa adanya"]
    ),
    sesi(
      "Trust criteria SOC 2 dipilih nyata",
      "Pelanggan Amerika meminta SOC 2. Perusahaan ingin mengambil semua kriteria kepercayaan termasuk yang tidak dijanjikan ke pelanggan, demi terlihat hebat.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Trust criteria SOC 2 dipilih nyata",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Kriteria diambil tanpa komitmen pelanggan", "beban dan klaim kosong"],
            ["Kontrol keamanan dasar berjalan", "kriteria keamanan siap"],
            ["Kontrol untuk kriteria itu belum ada", "pemeriksaan akan gagal"],
            ["Permintaan pelanggan jelas", "kebutuhan nyata diketahui"],
            ["Janji ke pelanggan belum dipetakan", "dasar pemilihan kabur"],
          ],
          [0, 2, 4],
          ["Pilih kriteria sesuai janji nyata.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Kriteria SOC 2 dipilih sesuai komitmen nyata ke pelanggan; mengambil kriteria tanpa komitmen membebani dan menyesatkan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Trust criteria SOC 2 dipilih nyata",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Pilih kriteria sesuai komitmen layanan, rancang kontrol dan buktinya, dan petakan ke ISO 27001 bila berjalan bersama", true, "Benar. Kriteria SOC 2 dipilih sesuai komitmen nyata ke pelanggan; mengambil kriteria tanpa komitmen membebani dan menyesatkan."],
            ["Ambil semua kriteria demi gengsi", false, "Belum tepat. pemeriksaan gagal dan menyesatkan"],
            ["Kirim sertifikat ISO sebagai SOC 2", false, "Belum tepat. keduanya berbeda sifat"],
          ],
          ["Pilih kriteria sesuai janji nyata.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Kriteria SOC 2 dipilih sesuai komitmen nyata ke pelanggan; mengambil kriteria tanpa komitmen membebani dan menyesatkan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Trust criteria SOC 2 dipilih nyata",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pemilihan kriteria", terima: ["Sesuai komitmen ke pelanggan"], opsi: ["Sesuai komitmen ke pelanggan", "Semua kriteria tanpa janji"] },
            { label: "Hubungan ISO", terima: ["Kontrol sama dipetakan, laporan berbeda"], opsi: ["Kontrol sama dipetakan, laporan berbeda", "Dianggap sertifikat yang sama"] },
          ],
          "Pemilihan kriteria: {0}. Hubungan ISO: {1}.",
          ["Pilih kriteria sesuai janji nyata.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Kriteria SOC 2 dipilih sesuai komitmen nyata ke pelanggan; mengambil kriteria tanpa komitmen membebani dan menyesatkan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Kriteria SOC 2 dipilih sesuai komitmen nyata ke pelanggan; mengambil kriteria tanpa komitmen membebani dan menyesatkan.",
      ["Kriteria ikut komitmen", "Kontrol dan bukti disiapkan", "ISO dan SOC 2 berbeda"]
    ),
    sesi(
      "Evidence dari proses sehari-hari",
      "Menjelang audit, tim membuat dokumen bukti sekaligus untuk setahun. Tanggal dan sumbernya seragam sehingga auditor meragukan kontrol benar-benar berjalan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Evidence dari proses sehari-hari",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Kontrol sebenarnya berjalan", "tinggal membuktikan"],
            ["Bukti dibuat sekaligus menjelang audit", "konsistensi waktu mencurigakan"],
            ["Log dan tiket asli tidak disimpan", "bukti proses hilang"],
            ["Sistem tiket dan log tersedia", "sumber bukti ada"],
            ["Kontrol berjalan tanpa jejak", "tak bisa dibuktikan"],
          ],
          [1, 2, 4],
          ["Bukti harian mengalahkan dokumen dadakan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Bukti audit yang meyakinkan dihasilkan proses sehari-hari: konfigurasi, log, dan tiket dengan konsistensi waktu dan sumber.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Evidence dari proses sehari-hari",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Hasilkan bukti dari proses harian, simpan log dan tiket persetujuan, dan tinjau kelengkapannya berkala sebelum audit", true, "Benar. Bukti audit yang meyakinkan dihasilkan proses sehari-hari: konfigurasi, log, dan tiket dengan konsistensi waktu dan sumber."],
            ["Buat dokumen lebih rapi lagi", false, "Belum tepat. keaslian tetap diragukan"],
            ["Minta auditor percaya presentasi", false, "Belum tepat. auditor menguji bukti"],
          ],
          ["Bukti harian mengalahkan dokumen dadakan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Bukti audit yang meyakinkan dihasilkan proses sehari-hari: konfigurasi, log, dan tiket dengan konsistensi waktu dan sumber.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Evidence dari proses sehari-hari",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Sumber bukti", terima: ["Log, tiket, konfigurasi dari proses harian"], opsi: ["Log, tiket, konfigurasi dari proses harian", "Dokumen dadakan menjelang audit"] },
            { label: "Peninjauan bukti", terima: ["Berkala sebelum periode audit berakhir"], opsi: ["Berkala sebelum periode audit berakhir", "Sekali di akhir"] },
          ],
          "Sumber bukti: {0}. Peninjauan bukti: {1}.",
          ["Bukti harian mengalahkan dokumen dadakan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Bukti audit yang meyakinkan dihasilkan proses sehari-hari: konfigurasi, log, dan tiket dengan konsistensi waktu dan sumber.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Bukti audit yang meyakinkan dihasilkan proses sehari-hari: konfigurasi, log, dan tiket dengan konsistensi waktu dan sumber.",
      ["Bukti dari proses nyata", "Konsistensi waktu penting", "Simpan jejak kontrol"]
    ),
    sesi(
      "Audit Type I dan II berbeda",
      "Perusahaan baru merancang kontrol dan langsung mengincar laporan SOC 2 Type II untuk tender bulan depan. Kontrolnya belum berjalan selama periode apa pun.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Audit Type I dan II berbeda",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Kontrol baru dirancang belum beroperasi", "periode bukti belum ada"],
            ["Type II diincar bulan depan", "jadwal tidak realistis"],
            ["Desain kontrol sudah dirumuskan", "Type I bisa ditempuh"],
            ["Tender mengira Type II bisa instan", "ekspektasi keliru"],
            ["Pelanggan memahami tahapan bila dijelaskan", "komunikasi bisa meluruskan"],
          ],
          [0, 1, 3],
          ["Desain dulu, operasi terbukti kemudian.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Type I menilai desain kontrol pada satu titik, Type II menilai efektivitas operasi selama periode; urutannya tidak bisa dilompati.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Audit Type I dan II berbeda",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tempuh Type I untuk desain, operasikan kontrol selama periode dengan bukti, lalu lanjut Type II dan komunikasikan jadwal jujur", true, "Benar. Type I menilai desain kontrol pada satu titik, Type II menilai efektivitas operasi selama periode; urutannya tidak bisa dilompati."],
            ["Klaim Type II dari desain saja", false, "Belum tepat. klaim tidak benar"],
            ["Buat bukti periode mundur", false, "Belum tepat. pemalsuan bukti"],
          ],
          ["Desain dulu, operasi terbukti kemudian.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Type I menilai desain kontrol pada satu titik, Type II menilai efektivitas operasi selama periode; urutannya tidak bisa dilompati.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Audit Type I dan II berbeda",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Urutan audit", terima: ["Type I desain, lalu Type II operasi berperiode"], opsi: ["Type I desain, lalu Type II operasi berperiode", "Langsung Type II instan"] },
            { label: "Komunikasi tender", terima: ["Jadwal dan tahap dinyatakan jujur"], opsi: ["Jadwal dan tahap dinyatakan jujur", "Janji laporan mustahil"] },
          ],
          "Urutan audit: {0}. Komunikasi tender: {1}.",
          ["Desain dulu, operasi terbukti kemudian.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Type I menilai desain kontrol pada satu titik, Type II menilai efektivitas operasi selama periode; urutannya tidak bisa dilompati.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Type I menilai desain kontrol pada satu titik, Type II menilai efektivitas operasi selama periode; urutannya tidak bisa dilompati.",
      ["Type I soal desain", "Type II soal operasi berperiode", "Jadwal jujur ke pelanggan"]
    ),
    sesi(
      "Control owner yang bertanggung jawab",
      "Kontrol tinjauan akses tidak punya pemilik. Saat auditor bertanya siapa menjalankan dan meninjau hasilnya, semua saling menunjuk.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Control owner yang bertanggung jawab",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Tinjauan akses tanpa pemilik", "tidak ada penanggung jawab"],
            ["Prosedur tinjauan tertulis", "cara kerja jelas"],
            ["Hasil tinjauan tidak ditindaklanjuti", "kontrol formalitas"],
            ["Data akses tersedia", "bahan tinjauan ada"],
            ["Pengganti pemilik tidak disiapkan", "kontrol putus saat mutasi"],
          ],
          [0, 2, 4],
          ["Kontrol tanpa pemilik akan mati.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Setiap kontrol punya pemilik yang menjalankan, memantau, dan memperbaiki; tanpa pemilik kontrol berhenti saat orang berganti.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Control owner yang bertanggung jawab",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tetapkan pemilik dan pengganti tiap kontrol, jadwalkan pelaksanaan dan peninjauan hasil, dan laporkan ke manajemen", true, "Benar. Setiap kontrol punya pemilik yang menjalankan, memantau, dan memperbaiki; tanpa pemilik kontrol berhenti saat orang berganti."],
            ["Tunjuk tim umum sebagai pemilik", false, "Belum tepat. tanggung jawab tetap kabur"],
            ["Jalankan tinjauan hanya saat audit", false, "Belum tepat. kontrol tidak beroperasi"],
          ],
          ["Kontrol tanpa pemilik akan mati.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Setiap kontrol punya pemilik yang menjalankan, memantau, dan memperbaiki; tanpa pemilik kontrol berhenti saat orang berganti.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Control owner yang bertanggung jawab",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Kepemilikan kontrol", terima: ["Pemilik dan pengganti bernama jelas"], opsi: ["Pemilik dan pengganti bernama jelas", "Milik semua orang"] },
            { label: "Hasil kontrol", terima: ["Ditinjau dan ditindaklanjuti"], opsi: ["Ditinjau dan ditindaklanjuti", "Diarsipkan tanpa dibaca"] },
          ],
          "Kepemilikan kontrol: {0}. Hasil kontrol: {1}.",
          ["Kontrol tanpa pemilik akan mati.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Setiap kontrol punya pemilik yang menjalankan, memantau, dan memperbaiki; tanpa pemilik kontrol berhenti saat orang berganti.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Setiap kontrol punya pemilik yang menjalankan, memantau, dan memperbaiki; tanpa pemilik kontrol berhenti saat orang berganti.",
      ["Pemilik bernama jelas", "Pengganti disiapkan", "Hasil ditindaklanjuti"]
    ),
    sesi(
      "Continual improvement dari temuan",
      "Setelah sertifikasi, perusahaan berhenti memperbaiki keamanan. Temuan audit kecil dan insiden phishing tidak menghasilkan perubahan apa pun.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Continual improvement dari temuan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["ISMS dan sertifikasi tercapai", "fondasi kuat ada"],
            ["Perbaikan berhenti setelah sertifikasi", "sistem membeku"],
            ["Temuan kecil tidak ditindaklanjuti", "celah menumpuk"],
            ["Data insiden dan temuan tercatat", "bahan perbaikan tersedia"],
            ["Insiden tidak menghasilkan perubahan", "pelajaran terbuang"],
          ],
          [1, 2, 4],
          ["Sertifikat bukan garis finis.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Perbaikan berkelanjutan memakai temuan audit, insiden, dan pengukuran untuk menyesuaikan kontrol; keamanan yang berhenti belajar tertinggal ancaman.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Continual improvement dari temuan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Jadikan temuan dan insiden daftar perbaikan berpenilik dan bertenggat, ukur hasilnya, dan tinjau di manajemen berkala", true, "Benar. Perbaikan berkelanjutan memakai temuan audit, insiden, dan pengukuran untuk menyesuaikan kontrol; keamanan yang berhenti belajar tertinggal ancaman."],
            ["Tunggu audit berikutnya untuk bergerak", false, "Belum tepat. ketertinggalan membesar"],
            ["Rayakan sertifikat dan bubarkan tim", false, "Belum tepat. sistem runtuh perlahan"],
          ],
          ["Sertifikat bukan garis finis.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Perbaikan berkelanjutan memakai temuan audit, insiden, dan pengukuran untuk menyesuaikan kontrol; keamanan yang berhenti belajar tertinggal ancaman.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Continual improvement dari temuan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Sumber perbaikan", terima: ["Temuan, insiden, pengukuran"], opsi: ["Temuan, insiden, pengukuran", "Tidak ada setelah sertifikasi"] },
            { label: "Pengukuran", terima: ["Temuan berulang menurun terbukti"], opsi: ["Temuan berulang menurun terbukti", "Klaim membaik tanpa data"] },
          ],
          "Sumber perbaikan: {0}. Pengukuran: {1}.",
          ["Sertifikat bukan garis finis.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Perbaikan berkelanjutan memakai temuan audit, insiden, dan pengukuran untuk menyesuaikan kontrol; keamanan yang berhenti belajar tertinggal ancaman.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Perbaikan berkelanjutan memakai temuan audit, insiden, dan pengukuran untuk menyesuaikan kontrol; keamanan yang berhenti belajar tertinggal ancaman.",
      ["Perbaikan terus-menerus", "Temuan jadi tindakan", "Ukur tidak berulang"]
    ),
  ],
  78: [
    sesi(
      "Behavior change bukan sekadar tahu",
      "Karyawan perusahaan jasa lulus kuis keamanan tiap tahun, tetapi tetap memakai kata sandi sama dan mengklik tautan asing. Pengetahuan tidak berubah jadi perilaku.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Behavior change bukan sekadar tahu",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Nilai kuis tinggi perilaku tetap buruk", "pengetahuan tak jadi kebiasaan"],
            ["Materi pelatihan tersedia", "dasar pengetahuan ada"],
            ["Kata sandi sama dipakai berulang", "perilaku berisiko berlanjut"],
            ["Karyawan kooperatif mengikuti kuis", "keterlibatan awal baik"],
            ["Klik tautan asing tetap terjadi", "latihan praktis kurang"],
          ],
          [0, 2, 4],
          ["Tahu belum tentu melakukan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Program awareness berhasil bila perilaku berubah terukur, bukan sekadar nilai kuis; latihan praktis dan pengingat tepat konteks membentuk kebiasaan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Behavior change bukan sekadar tahu",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Rancang latihan perilaku praktis, pengingat tepat konteks, dan ukur perubahan perilaku nyata bukan hanya nilai kuis", true, "Benar. Program awareness berhasil bila perilaku berubah terukur, bukan sekadar nilai kuis; latihan praktis dan pengingat tepat konteks membentuk kebiasaan."],
            ["Tambah soal kuis lebih banyak", false, "Belum tepat. pengetahuan bukan masalahnya"],
            ["Hukum karyawan yang klik", false, "Belum tepat. ketakutan menyembunyikan insiden"],
          ],
          ["Tahu belum tentu melakukan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Program awareness berhasil bila perilaku berubah terukur, bukan sekadar nilai kuis; latihan praktis dan pengingat tepat konteks membentuk kebiasaan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Behavior change bukan sekadar tahu",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Sasaran program", terima: ["Perubahan perilaku terukur"], opsi: ["Perubahan perilaku terukur", "Nilai kuis semata"] },
            { label: "Metode", terima: ["Latihan praktis dan pengingat konteks"], opsi: ["Latihan praktis dan pengingat konteks", "Ceramah tahunan saja"] },
          ],
          "Sasaran program: {0}. Metode: {1}.",
          ["Tahu belum tentu melakukan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Program awareness berhasil bila perilaku berubah terukur, bukan sekadar nilai kuis; latihan praktis dan pengingat tepat konteks membentuk kebiasaan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Program awareness berhasil bila perilaku berubah terukur, bukan sekadar nilai kuis; latihan praktis dan pengingat tepat konteks membentuk kebiasaan.",
      ["Perilaku adalah sasaran", "Latihan membentuk kebiasaan", "Ukur tindakan nyata"]
    ),
    sesi(
      "Phishing simulation yang mendidik",
      "Simulasi phishing perusahaan ritel mempermalukan karyawan yang klik dengan mengumumkan namanya. Karyawan jadi takut melapor email mencurigakan sungguhan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Phishing simulation yang mendidik",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Simulasi berjalan berkala", "mekanisme latihan ada"],
            ["Nama yang klik diumumkan", "rasa malu menghambat laporan"],
            ["Tidak ada umpan balik edukatif", "kesalahan tak jadi pelajaran"],
            ["Tombol lapor phishing tersedia", "jalur benar tersedia"],
            ["Laporan email asli menurun", "kepercayaan rusak"],
          ],
          [1, 2, 4],
          ["Simulasi mengajar, bukan mempermalukan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Simulasi phishing mendidik tanpa mempermalukan: umpan balik seketika, latihan mengenali tanda, dan laporan justru dihargai.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Phishing simulation yang mendidik",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Ubah simulasi jadi edukatif dengan umpan balik seketika, tanpa mempermalukan, dan hargai karyawan yang melapor", true, "Benar. Simulasi phishing mendidik tanpa mempermalukan: umpan balik seketika, latihan mengenali tanda, dan laporan justru dihargai."],
            ["Perkeras hukuman bagi yang klik", false, "Belum tepat. laporan makin disembunyikan"],
            ["Hentikan simulasi selamanya", false, "Belum tepat. latihan hilang"],
          ],
          ["Simulasi mengajar, bukan mempermalukan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Simulasi phishing mendidik tanpa mempermalukan: umpan balik seketika, latihan mengenali tanda, dan laporan justru dihargai.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Phishing simulation yang mendidik",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Sifat simulasi", terima: ["Edukatif, umpan balik seketika, tanpa malu"], opsi: ["Edukatif, umpan balik seketika, tanpa malu", "Mempermalukan yang klik"] },
            { label: "Pelaporan", terima: ["Dihargai dan dipermudah"], opsi: ["Dihargai dan dipermudah", "Dihukum"] },
          ],
          "Sifat simulasi: {0}. Pelaporan: {1}.",
          ["Simulasi mengajar, bukan mempermalukan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Simulasi phishing mendidik tanpa mempermalukan: umpan balik seketika, latihan mengenali tanda, dan laporan justru dihargai.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Simulasi phishing mendidik tanpa mempermalukan: umpan balik seketika, latihan mengenali tanda, dan laporan justru dihargai.",
      ["Edukasi bukan malu", "Umpan balik seketika", "Hargai pelapor"]
    ),
    sesi(
      "Metrics awareness yang bermakna",
      "Laporan program awareness hanya menyebut jumlah karyawan yang menyelesaikan pelatihan. Manajemen tidak tahu apakah risiko phishing menurun.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Metrics awareness yang bermakna",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Metrik hanya penyelesaian pelatihan", "hasil tak terukur"],
            ["Tingkat lapor phishing tidak diketahui", "perilaku baik tak terlihat"],
            ["Data simulasi tersimpan", "bahan metrik hasil ada"],
            ["Insiden berulang tidak dilacak", "program tak bisa diperbaiki"],
            ["Manajemen meminta laporan berkala", "forum peninjauan tersedia"],
          ],
          [0, 1, 3],
          ["Selesai pelatihan bukan berarti aman.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Metrik awareness mengukur hasil: tingkat klik dan lapor simulasi, laporan email asli, dan insiden berulang, bukan sekadar penyelesaian.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Metrics awareness yang bermakna",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Laporkan metrik hasil seperti klik, lapor, dan insiden berulang, lalu sesuaikan program berdasarkan trennya", true, "Benar. Metrik awareness mengukur hasil: tingkat klik dan lapor simulasi, laporan email asli, dan insiden berulang, bukan sekadar penyelesaian."],
            ["Perbesar angka penyelesaian saja", false, "Belum tepat. metrik kosong membesar"],
            ["Berhenti mengukur program", false, "Belum tepat. perbaikan tanpa arah"],
          ],
          ["Selesai pelatihan bukan berarti aman.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Metrik awareness mengukur hasil: tingkat klik dan lapor simulasi, laporan email asli, dan insiden berulang, bukan sekadar penyelesaian.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Metrics awareness yang bermakna",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Metrik program", terima: ["Klik, lapor, insiden berulang"], opsi: ["Klik, lapor, insiden berulang", "Penyelesaian pelatihan saja"] },
            { label: "Penggunaan metrik", terima: ["Menyesuaikan materi dan sasaran"], opsi: ["Menyesuaikan materi dan sasaran", "Pajangan laporan"] },
          ],
          "Metrik program: {0}. Penggunaan metrik: {1}.",
          ["Selesai pelatihan bukan berarti aman.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Metrik awareness mengukur hasil: tingkat klik dan lapor simulasi, laporan email asli, dan insiden berulang, bukan sekadar penyelesaian.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Metrik awareness mengukur hasil: tingkat klik dan lapor simulasi, laporan email asli, dan insiden berulang, bukan sekadar penyelesaian.",
      ["Ukur hasil perilaku", "Tren menentukan perbaikan", "Lapor lebih penting dari klik"]
    ),
    sesi(
      "Security champion di tiap tim",
      "Tim keamanan kecil kewalahan menjawab pertanyaan 800 karyawan. Tidak ada perwakilan keamanan di divisi yang memahami konteks kerja masing-masing.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Security champion di tiap tim",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Tim keamanan kecil untuk 800 karyawan", "pertanyaan menumpuk"],
            ["Karyawan antusias teknologi ada di tiap divisi", "calon champion tersedia"],
            ["Tidak ada perwakilan di divisi", "konteks kerja tak terjembatani"],
            ["Tim keamanan mau melatih", "dukungan pelatihan ada"],
            ["Isu keamanan divisi terlambat sampai", "deteksi dini hilang"],
          ],
          [0, 2, 4],
          ["Champion menyebar budaya aman.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Security champion adalah perwakilan terlatih di tiap tim yang menjembatani praktik aman dengan konteks kerja dan meneruskan isu ke tim keamanan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Security champion di tiap tim",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Rekrut dan latih champion tiap tim, beri jalur eskalasi jelas, dan hargai peran mereka secara resmi", true, "Benar. Security champion adalah perwakilan terlatih di tiap tim yang menjembatani praktik aman dengan konteks kerja dan meneruskan isu ke tim keamanan."],
            ["Tambah aturan tanpa perwakilan", false, "Belum tepat. aturan tak membumi"],
            ["Serahkan semua ke tim keamanan pusat", false, "Belum tepat. kewalahan berlanjut"],
          ],
          ["Champion menyebar budaya aman.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Security champion adalah perwakilan terlatih di tiap tim yang menjembatani praktik aman dengan konteks kerja dan meneruskan isu ke tim keamanan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Security champion di tiap tim",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Peran champion", terima: ["Jembatan praktik aman di timnya"], opsi: ["Jembatan praktik aman di timnya", "Sekadar gelar tanpa tugas"] },
            { label: "Dukungan", terima: ["Pelatihan, jalur eskalasi, penghargaan"], opsi: ["Pelatihan, jalur eskalasi, penghargaan", "Dibiarkan sendiri"] },
          ],
          "Peran champion: {0}. Dukungan: {1}.",
          ["Champion menyebar budaya aman.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Security champion adalah perwakilan terlatih di tiap tim yang menjembatani praktik aman dengan konteks kerja dan meneruskan isu ke tim keamanan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Security champion adalah perwakilan terlatih di tiap tim yang menjembatani praktik aman dengan konteks kerja dan meneruskan isu ke tim keamanan.",
      ["Champion per tim", "Latih dan dukung resmi", "Eskalasi jelas"]
    ),
    sesi(
      "Onboarding aman sejak hari pertama",
      "Karyawan baru perusahaan logistik menerima akses sistem di hari pertama, tetapi pelatihan keamanan baru diberikan tiga bulan kemudian. Ia sudah terlanjur berbagi kata sandi dengan rekan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Onboarding aman sejak hari pertama",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Proses onboarding HR terstruktur", "titik sisip pelatihan ada"],
            ["Akses diberikan sebelum pelatihan", "karyawan belum tahu aturan"],
            ["Kata sandi dibagikan ke rekan", "kebiasaan buruk terbentuk"],
            ["Materi keamanan dasar tersedia", "bahan siap pakai"],
            ["Pelatihan tiga bulan terlambat", "jendela risiko panjang"],
          ],
          [1, 2, 4],
          ["Akses setelah bekal, bukan sebelumnya.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Onboarding keamanan sejak hari pertama membekali karyawan baru sebelum akses diberikan dan membentuk kebiasaan benar sejak awal.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Onboarding aman sejak hari pertama",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Sisipkan pelatihan dan praktik aman di onboarding sebelum akses penuh, dampingi minggu pertama, dan verifikasi pemahaman", true, "Benar. Onboarding keamanan sejak hari pertama membekali karyawan baru sebelum akses diberikan dan membentuk kebiasaan benar sejak awal."],
            ["Percepat akses tanpa bekal demi produktivitas", false, "Belum tepat. risiko sejak hari pertama"],
            ["Hukum karyawan baru yang berbagi kata sandi", false, "Belum tepat. sistem onboarding yang salah"],
          ],
          ["Akses setelah bekal, bukan sebelumnya.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Onboarding keamanan sejak hari pertama membekali karyawan baru sebelum akses diberikan dan membentuk kebiasaan benar sejak awal.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Onboarding aman sejak hari pertama",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Urutan onboarding", terima: ["Bekal keamanan sebelum akses penuh"], opsi: ["Bekal keamanan sebelum akses penuh", "Akses dulu pelatihan menyusul"] },
            { label: "Pendampingan", terima: ["Minggu pertama dibimbing champion"], opsi: ["Minggu pertama dibimbing champion", "Dilepas sendiri"] },
          ],
          "Urutan onboarding: {0}. Pendampingan: {1}.",
          ["Akses setelah bekal, bukan sebelumnya.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Onboarding keamanan sejak hari pertama membekali karyawan baru sebelum akses diberikan dan membentuk kebiasaan benar sejak awal.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Onboarding keamanan sejak hari pertama membekali karyawan baru sebelum akses diberikan dan membentuk kebiasaan benar sejak awal.",
      ["Bekal sebelum akses", "Kebiasaan benar sejak awal", "Verifikasi pemahaman"]
    ),
    sesi(
      "Culture keamanan yang melapor",
      "Karyawan perusahaan manufaktur takut melapor kesalahan klik tautan karena pernah dimarahi atasan. Insiden kecil disembunyikan sampai membesar.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Culture keamanan yang melapor",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Karyawan takut melapor kesalahan", "insiden disembunyikan"],
            ["Atasan memarahi pelapor", "budaya menyalahkan"],
            ["Kanal laporan tersedia", "jalur teknis ada"],
            ["Insiden kecil membesar diam-diam", "respons terlambat"],
            ["Pimpinan ingin insiden cepat tertangani", "dukungan perubahan ada"],
          ],
          [0, 1, 3],
          ["Lapor cepat lebih berharga dari diam sempurna.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Budaya keamanan yang sehat menghargai laporan cepat tanpa menyalahkan, sehingga insiden kecil tertangani sebelum membesar.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Culture keamanan yang melapor",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tetapkan kebijakan tanpa menyalahkan pelapor, latih atasan merespons laporan, dan publikasikan apresiasi laporan cepat", true, "Benar. Budaya keamanan yang sehat menghargai laporan cepat tanpa menyalahkan, sehingga insiden kecil tertangani sebelum membesar."],
            ["Perketat hukuman kesalahan klik", false, "Belum tepat. penyembunyian membesar"],
            ["Minta karyawan lebih berani saja", false, "Belum tepat. budaya tak berubah"],
          ],
          ["Lapor cepat lebih berharga dari diam sempurna.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Budaya keamanan yang sehat menghargai laporan cepat tanpa menyalahkan, sehingga insiden kecil tertangani sebelum membesar.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Culture keamanan yang melapor",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Respons laporan", terima: ["Dihargai, tanpa menyalahkan"], opsi: ["Dihargai, tanpa menyalahkan", "Dimarahi atasan"] },
            { label: "Peran atasan", terima: ["Dilatih menyambut laporan"], opsi: ["Dilatih menyambut laporan", "Menghukum pelapor"] },
          ],
          "Respons laporan: {0}. Peran atasan: {1}.",
          ["Lapor cepat lebih berharga dari diam sempurna.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Budaya keamanan yang sehat menghargai laporan cepat tanpa menyalahkan, sehingga insiden kecil tertangani sebelum membesar.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Budaya keamanan yang sehat menghargai laporan cepat tanpa menyalahkan, sehingga insiden kecil tertangani sebelum membesar.",
      ["Budaya tanpa menyalahkan", "Laporan cepat dihargai", "Atasan memberi contoh"]
    ),
    sesi(
      "Reporting phishing dipermudah",
      "Melapor email mencurigakan di perusahaan asuransi harus meneruskan email ke alamat panjang dan mengisi formulir. Hampir tidak ada karyawan yang melapor.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Reporting phishing dipermudah",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Proses lapor rumit berformulir", "karyawan enggan melapor"],
            ["Email perusahaan mendukung tombol tambahan", "solusi teknis tersedia"],
            ["Alamat lapor sulit diingat", "jalur tak dipakai"],
            ["Tim keamanan siap menerima laporan", "tindak lanjut ada"],
            ["Pelapor tidak dapat umpan balik", "motivasi lapor hilang"],
          ],
          [0, 2, 4],
          ["Semudah mungkin untuk melapor.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Pelaporan yang mudah, misalnya tombol sekali klik dengan umpan balik, menaikkan laporan dan mempercepat respons tim keamanan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Reporting phishing dipermudah",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Sediakan tombol lapor sekali klik, beri umpan balik ke pelapor, dan ukur kenaikan laporan serta kecepatan respons", true, "Benar. Pelaporan yang mudah, misalnya tombol sekali klik dengan umpan balik, menaikkan laporan dan mempercepat respons tim keamanan."],
            ["Sosialisasikan formulir lebih gencar", false, "Belum tepat. kerumitan tetap menghambat"],
            ["Anggap tidak lapor berarti aman", false, "Belum tepat. buta terhadap serangan"],
          ],
          ["Semudah mungkin untuk melapor.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Pelaporan yang mudah, misalnya tombol sekali klik dengan umpan balik, menaikkan laporan dan mempercepat respons tim keamanan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Reporting phishing dipermudah",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Jalur lapor", terima: ["Tombol sekali klik di email"], opsi: ["Tombol sekali klik di email", "Formulir panjang manual"] },
            { label: "Umpan balik", terima: ["Pelapor diberi tahu hasilnya"], opsi: ["Pelapor diberi tahu hasilnya", "Diam tanpa kabar"] },
          ],
          "Jalur lapor: {0}. Umpan balik: {1}.",
          ["Semudah mungkin untuk melapor.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Pelaporan yang mudah, misalnya tombol sekali klik dengan umpan balik, menaikkan laporan dan mempercepat respons tim keamanan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Pelaporan yang mudah, misalnya tombol sekali klik dengan umpan balik, menaikkan laporan dan mempercepat respons tim keamanan.",
      ["Lapor semudah klik", "Umpan balik memotivasi", "Ukur laporan masuk"]
    ),
    sesi(
      "Program evaluation tahunan",
      "Program awareness berjalan sama persis tiga tahun. Ancaman berubah ke penipuan suara dan QR, tetapi materi masih soal lampiran email lama.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Program evaluation tahunan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Data insiden dan simulasi tersedia", "bahan evaluasi ada"],
            ["Materi sama tiga tahun", "ketinggalan ancaman"],
            ["Penipuan suara dan QR belum dibahas", "risiko baru tak dilatih"],
            ["Materi baru bisa disusun", "perubahan mungkin"],
            ["Efektivitas metode tak dievaluasi", "yang tak bekerja diteruskan"],
          ],
          [1, 2, 4],
          ["Ancaman berubah, program harus berubah.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Evaluasi program menyesuaikan materi dan metode dengan ancaman serta hasil pengukuran terbaru, menghentikan yang tak efektif.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Program evaluation tahunan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Evaluasi hasil dan ancaman terbaru, perbarui materi ke risiko nyata, dan hentikan metode yang terbukti tak efektif", true, "Benar. Evaluasi program menyesuaikan materi dan metode dengan ancaman serta hasil pengukuran terbaru, menghentikan yang tak efektif."],
            ["Ulangi program yang sama demi konsistensi", false, "Belum tepat. ketertinggalan berlanjut"],
            ["Tambah materi tanpa evaluasi", false, "Belum tepat. beban tanpa arah"],
          ],
          ["Ancaman berubah, program harus berubah.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Evaluasi program menyesuaikan materi dan metode dengan ancaman serta hasil pengukuran terbaru, menghentikan yang tak efektif.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Program evaluation tahunan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Evaluasi program", terima: ["Hasil dan ancaman terbaru ditinjau"], opsi: ["Hasil dan ancaman terbaru ditinjau", "Tanpa evaluasi tahunan"] },
            { label: "Materi", terima: ["Mengikuti risiko nyata karyawan"], opsi: ["Mengikuti risiko nyata karyawan", "Lampiran email lama saja"] },
          ],
          "Evaluasi program: {0}. Materi: {1}.",
          ["Ancaman berubah, program harus berubah.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Evaluasi program menyesuaikan materi dan metode dengan ancaman serta hasil pengukuran terbaru, menghentikan yang tak efektif.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Evaluasi program menyesuaikan materi dan metode dengan ancaman serta hasil pengukuran terbaru, menghentikan yang tak efektif.",
      ["Evaluasi berkala wajib", "Materi ikut ancaman", "Hentikan yang tak efektif"]
    ),
  ],
}
