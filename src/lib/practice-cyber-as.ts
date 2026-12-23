import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai } from "./practice-build"

/* Praktik Keamanan Siber course 89-90 (16 lesson): Privacy Engineering dan Security Leadership */

export const PRACTICE_CYBER_AS: Record<number, PracticeSession[]> = {
  89: [
    sesi(
      "Inventaris data yang tak diketahui",
      "Perusahaan ritel tak tahu data pelanggan apa saja tersimpan di mana. Salinan basis data lama ditemukan di server uji yang terbuka ke internet.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Inventaris data yang tak diketahui",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Salinan basis data di server uji terbuka", "paparan data pribadi"],
            ["Lokasi data tak terpetakan", "inventaris kosong"],
            ["Pemilik data tak jelas", "akuntabilitas hilang"],
            ["Server produksi terkelola baik", "sebagian sehat"],
            ["Alat pemindaian data tersedia", "pemetaan mungkin"],
          ],
          [0, 1, 2],
          ["Tak terpetakan berarti tak terlindungi.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Data inventory memetakan data pribadi, lokasi, dan pemiliknya; data tak dikenal tak bisa dilindungi maupun dihapus sesuai hak subjek.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Inventaris data yang tak diketahui",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Petakan data pribadi dan lokasinya, hapus salinan uji, dan tetapkan pemilik tiap himpunan data", true, "Benar. Data inventory memetakan data pribadi, lokasi, dan pemiliknya; data tak dikenal tak bisa dilindungi maupun dihapus sesuai hak subjek."],
            ["Fokus amankan server produksi saja", false, "Belum tepat. salinan uji tetap terbuka"],
            ["Biarkan salinan untuk kenyamanan uji", false, "Belum tepat. data asli tak perlu di lingkungan uji"],
          ],
          ["Tak terpetakan berarti tak terlindungi.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Data inventory memetakan data pribadi, lokasi, dan pemiliknya; data tak dikenal tak bisa dilindungi maupun dihapus sesuai hak subjek.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Inventaris data yang tak diketahui",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Inventaris data", terima: ["Lokasi dan pemilik terpetakan"], opsi: ["Lokasi dan pemilik terpetakan", "Tidak diketahui"] },
            { label: "Data di lingkungan uji", terima: ["Sintetis atau teranonimkan"], opsi: ["Sintetis atau teranonimkan", "Salinan produksi asli"] },
          ],
          "Inventaris data: {0}. Data di lingkungan uji: {1}.",
          ["Tak terpetakan berarti tak terlindungi.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Data inventory memetakan data pribadi, lokasi, dan pemiliknya; data tak dikenal tak bisa dilindungi maupun dihapus sesuai hak subjek.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Data inventory memetakan data pribadi, lokasi, dan pemiliknya; data tak dikenal tak bisa dilindungi maupun dihapus sesuai hak subjek.",
      ["Inventaris fondasi privasi", "Salinan terlupakan sumber bocor", "Pemilik membuat akuntabilitas"]
    ),
    sesi(
      "Minimisasi formulir pendaftaran",
      "Formulir pendaftaran aplikasi kebugaran meminta NIK, alamat lengkap, dan tanggal lahir persis, padahal layanan hanya butuh email dan rentang usia.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Minimisasi formulir pendaftaran",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["NIK diminta tanpa kebutuhan", "pengumpulan berlebihan"],
            ["Tanggal lahir persis padahal rentang cukup", "presisi tak perlu"],
            ["Alamat lengkap tak dipakai layanan", "data menganggur berisiko"],
            ["Email memang dibutuhkan akun", "kebutuhan sah"],
            ["Rentang usia relevan program", "tujuan jelas"],
          ],
          [0, 1, 2],
          ["Data terbaik adalah yang tak dikumpulkan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Minimization mengumpulkan data sesedikit yang dibutuhkan tujuan; data tak dikumpulkan tak bisa bocor.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Minimisasi formulir pendaftaran",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Hapus field tak perlu, ganti tanggal lahir dengan rentang usia, dan jelaskan tujuan tiap field tersisa", true, "Benar. Minimization mengumpulkan data sesedikit yang dibutuhkan tujuan; data tak dikumpulkan tak bisa bocor."],
            ["Kumpulkan semua untuk jaga-jaga", false, "Belum tepat. tiap field adalah risiko bocor"],
            ["Sembunyikan field tetapi tetap kumpulkan", false, "Belum tepat. pengumpulan diam-diam lebih buruk"],
          ],
          ["Data terbaik adalah yang tak dikumpulkan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Minimization mengumpulkan data sesedikit yang dibutuhkan tujuan; data tak dikumpulkan tak bisa bocor.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Minimisasi formulir pendaftaran",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Field formulir", terima: ["Hanya yang dibutuhkan tujuan"], opsi: ["Hanya yang dibutuhkan tujuan", "Sebanyak mungkin"] },
            { label: "Presisi data", terima: ["Serendah kebutuhan layanan"], opsi: ["Serendah kebutuhan layanan", "Sepersis mungkin"] },
          ],
          "Field formulir: {0}. Presisi data: {1}.",
          ["Data terbaik adalah yang tak dikumpulkan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Minimization mengumpulkan data sesedikit yang dibutuhkan tujuan; data tak dikumpulkan tak bisa bocor.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Minimization mengumpulkan data sesedikit yang dibutuhkan tujuan; data tak dikumpulkan tak bisa bocor.",
      ["Minimisasi mengurangi risiko bocor", "Tujuan membenarkan tiap field", "Presisi rendah sering cukup"]
    ),
    sesi(
      "Privasi diferensial untuk statistik",
      "Dinas kesehatan ingin menerbitkan statistik penyakit per kecamatan. Kelompok kecil membuat individu bisa ditebak dari angka yang terlalu persis.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Privasi diferensial untuk statistik",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Kelompok sangat kecil per kecamatan", "individu mudah ditebak"],
            ["Angka persis diterbitkan", "pengungkapan lewat presisi"],
            ["Data kesehatan sangat sensitif", "dampak ungkap besar"],
            ["Statistik agregat bermanfaat publik", "tujuan sah"],
            ["Teknik derau tersedia", "solusi ada"],
          ],
          [0, 1, 2],
          ["Derau terukur melindungi individu.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Differential privacy menambahkan derau terkalibrasi agar statistik agregat berguna tanpa mengungkap individu, terutama kelompok kecil.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Privasi diferensial untuk statistik",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Terapkan privasi diferensial dan ambang kelompok minimum sebelum menerbitkan statistik", true, "Benar. Differential privacy menambahkan derau terkalibrasi agar statistik agregat berguna tanpa mengungkap individu, terutama kelompok kecil."],
            ["Terbitkan angka persis demi transparansi", false, "Belum tepat. individu terbaca dari kelompok kecil"],
            ["Batalkan semua statistik", false, "Belum tepat. manfaat publik hilang"],
          ],
          ["Derau terukur melindungi individu.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Differential privacy menambahkan derau terkalibrasi agar statistik agregat berguna tanpa mengungkap individu, terutama kelompok kecil.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Privasi diferensial untuk statistik",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Statistik terbit", terima: ["Berderau terkalibrasi"], opsi: ["Berderau terkalibrasi", "Angka persis kelompok kecil"] },
            { label: "Kelompok minimum", terima: ["Ambang sebelum diterbitkan"], opsi: ["Ambang sebelum diterbitkan", "Semua ukuran diterbitkan"] },
          ],
          "Statistik terbit: {0}. Kelompok minimum: {1}.",
          ["Derau terukur melindungi individu.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Differential privacy menambahkan derau terkalibrasi agar statistik agregat berguna tanpa mengungkap individu, terutama kelompok kecil.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Differential privacy menambahkan derau terkalibrasi agar statistik agregat berguna tanpa mengungkap individu, terutama kelompok kecil.",
      ["Agregat pun bisa mengungkap", "Derau melindungi tanpa membatalkan manfaat", "Kelompok kecil butuh ambang"]
    ),
    sesi(
      "Anonimisasi yang bisa dibalik",
      "Dataset riset dianonimkan dengan menghapus nama, tetapi kode pos, tanggal lahir, dan jenis kelamin tetap ada. Kombinasinya menunjuk individu unik.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Anonimisasi yang bisa dibalik",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Kombinasi pengenal semu tetap ada", "pengaitan ulang mudah"],
            ["Individu unik dalam dataset", "identitas terbaca"],
            ["Dataset dibagikan ke pihak luar", "paparan meluas"],
            ["Nama sudah dihapus", "langkah awal ada"],
            ["Tujuan riset sah", "manfaat nyata"],
          ],
          [0, 1, 2],
          ["Hapus nama saja tidak anonim.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Anonymization harus tahan pengaitan ulang; pengenal semu seperti kode pos dan tanggal lahir bersama-sama mengidentifikasi orang.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Anonimisasi yang bisa dibalik",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Generalisasi atau hapus pengenal semu, uji risiko pengaitan ulang, dan batasi pembagian dataset", true, "Benar. Anonymization harus tahan pengaitan ulang; pengenal semu seperti kode pos dan tanggal lahir bersama-sama mengidentifikasi orang."],
            ["Anggap anonim karena nama hilang", false, "Belum tepat. kombinasi tetap menunjuk orang"],
            ["Bagikan lebih luas agar riset cepat", false, "Belum tepat. risiko identifikasi menyebar"],
          ],
          ["Hapus nama saja tidak anonim.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Anonymization harus tahan pengaitan ulang; pengenal semu seperti kode pos dan tanggal lahir bersama-sama mengidentifikasi orang.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Anonimisasi yang bisa dibalik",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pengenal semu", terima: ["Digeneralisasi atau dihapus"], opsi: ["Digeneralisasi atau dihapus", "Dibiarkan persis"] },
            { label: "Uji anonimisasi", terima: ["Risiko pengaitan ulang diuji"], opsi: ["Risiko pengaitan ulang diuji", "Diasumsikan aman"] },
          ],
          "Pengenal semu: {0}. Uji anonimisasi: {1}.",
          ["Hapus nama saja tidak anonim.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Anonymization harus tahan pengaitan ulang; pengenal semu seperti kode pos dan tanggal lahir bersama-sama mengidentifikasi orang.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Anonymization harus tahan pengaitan ulang; pengenal semu seperti kode pos dan tanggal lahir bersama-sama mengidentifikasi orang.",
      ["Anonim harus tahan pengaitan", "Pengenal semu berbahaya bersama", "Uji sebelum membagikan"]
    ),
    sesi(
      "Persetujuan yang benar-benar bebas",
      "Aplikasi memaksa persetujuan pelacakan lokasi dengan tombol terima besar dan tolak yang disembunyikan. Layanan dasar menolak jalan tanpa pelacakan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Persetujuan yang benar-benar bebas",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Tombol tolak disembunyikan", "pola gelap"],
            ["Layanan dasar dikunci tanpa pelacakan", "paksaan tak sebanding"],
            ["Penarikan persetujuan tak disediakan", "hak pengguna hilang"],
            ["Pelacakan memberi fitur tambahan nyata", "manfaat bisa ditawarkan jujur"],
            ["Pengguna bisa memilih bila jelas", "pilihan bebas mungkin"],
          ],
          [0, 1, 2],
          ["Persetujuan terpaksa bukan persetujuan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Consent yang sah bebas, spesifik, dan bisa ditarik; pola gelap dan paksaan membatalkan makna persetujuan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Persetujuan yang benar-benar bebas",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tampilkan terima dan tolak setara, pisahkan layanan dasar dari pelacakan, dan sediakan penarikan mudah", true, "Benar. Consent yang sah bebas, spesifik, dan bisa ditarik; pola gelap dan paksaan membatalkan makna persetujuan."],
            ["Pertahankan pola gelap karena konversi tinggi", false, "Belum tepat. persetujuan tak sah dan kepercayaan rusak"],
            ["Hapus fitur lokasi seluruhnya", false, "Belum tepat. manfaat sah ikut hilang"],
          ],
          ["Persetujuan terpaksa bukan persetujuan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Consent yang sah bebas, spesifik, dan bisa ditarik; pola gelap dan paksaan membatalkan makna persetujuan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Persetujuan yang benar-benar bebas",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pilihan persetujuan", terima: ["Terima dan tolak setara jelas"], opsi: ["Terima dan tolak setara jelas", "Tolak disembunyikan"] },
            { label: "Penarikan", terima: ["Mudah kapan pun"], opsi: ["Mudah kapan pun", "Tidak disediakan"] },
          ],
          "Pilihan persetujuan: {0}. Penarikan: {1}.",
          ["Persetujuan terpaksa bukan persetujuan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Consent yang sah bebas, spesifik, dan bisa ditarik; pola gelap dan paksaan membatalkan makna persetujuan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Consent yang sah bebas, spesifik, dan bisa ditarik; pola gelap dan paksaan membatalkan makna persetujuan.",
      ["Persetujuan bebas dan spesifik", "Pola gelap membatalkan makna", "Penarikan hak yang nyata"]
    ),
    sesi(
      "Retensi data tanpa akhir",
      "Data lamaran kerja disimpan selamanya di perusahaan, termasuk KTP pelamar yang tak diterima sepuluh tahun lalu. Tak ada jadwal penghapusan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Retensi data tanpa akhir",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["KTP pelamar lama disimpan selamanya", "data sensitif menganggur"],
            ["Tidak ada jadwal penghapusan", "retensi tak terkendali"],
            ["Tujuan rekrutmen sudah lama selesai", "dasar simpan hilang"],
            ["Sebagian data wajib disimpan hukum", "pengecualian sah terbatas"],
            ["Sistem arsip mendukung penghapusan", "pelaksanaan mungkin"],
          ],
          [0, 1, 2],
          ["Simpan seperlunya, hapus terjadwal.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Retention membatasi penyimpanan sesuai tujuan dan kewajiban hukum; data lama tanpa tujuan adalah risiko bocor tanpa manfaat.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Retensi data tanpa akhir",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tetapkan retensi per jenis data, hapus yang kedaluwarsa, dan dokumentasikan pengecualian hukum", true, "Benar. Retention membatasi penyimpanan sesuai tujuan dan kewajiban hukum; data lama tanpa tujuan adalah risiko bocor tanpa manfaat."],
            ["Simpan semua untuk jaga-jaga", false, "Belum tepat. risiko tanpa manfaat"],
            ["Hapus semua termasuk yang wajib hukum", false, "Belum tepat. kewajiban hukum dilanggar"],
          ],
          ["Simpan seperlunya, hapus terjadwal.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Retention membatasi penyimpanan sesuai tujuan dan kewajiban hukum; data lama tanpa tujuan adalah risiko bocor tanpa manfaat.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Retensi data tanpa akhir",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Jadwal retensi", terima: ["Per jenis data dan tujuan"], opsi: ["Per jenis data dan tujuan", "Selamanya tanpa jadwal"] },
            { label: "Data kedaluwarsa", terima: ["Dihapus terjadwal"], opsi: ["Dihapus terjadwal", "Dibiarkan menumpuk"] },
          ],
          "Jadwal retensi: {0}. Data kedaluwarsa: {1}.",
          ["Simpan seperlunya, hapus terjadwal.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Retention membatasi penyimpanan sesuai tujuan dan kewajiban hukum; data lama tanpa tujuan adalah risiko bocor tanpa manfaat.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Retention membatasi penyimpanan sesuai tujuan dan kewajiban hukum; data lama tanpa tujuan adalah risiko bocor tanpa manfaat.",
      ["Retensi mengikuti tujuan", "Data lama risiko tanpa manfaat", "Pengecualian hukum terdokumentasi"]
    ),
    sesi(
      "Teknologi peningkat privasi",
      "Dua rumah sakit ingin riset bersama tanpa saling membuka data pasien mentah. Mereka menilai komputasi aman dan pembelajaran terfederasi.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Teknologi peningkat privasi",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Data pasien mentah tak boleh berpindah", "batasan utama jelas"],
            ["Riset bersama butuh pola gabungan", "kebutuhan analisis nyata"],
            ["Metode belum dinilai ancamannya", "pilihan belum berdasar"],
            ["Kedua pihak punya tim data", "kapasitas tersedia"],
            ["Persetujuan etik bisa diajukan", "jalur tata kelola ada"],
          ],
          [0, 1, 2],
          ["Analisis bersama, data tetap di tempat.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Privacy enhancing tech memungkinkan analisis bersama tanpa memusatkan data mentah, dipilih sesuai ancaman dan kebutuhan akurasi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Teknologi peningkat privasi",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Nilai PET yang sesuai ancaman, uji akurasinya, dan jalankan dengan tata kelola etik bersama", true, "Benar. Privacy enhancing tech memungkinkan analisis bersama tanpa memusatkan data mentah, dipilih sesuai ancaman dan kebutuhan akurasi."],
            ["Kirim data mentah ke satu pihak saja", false, "Belum tepat. privasi pasien dikorbankan"],
            ["Batalkan riset bersama", false, "Belum tepat. manfaat kesehatan hilang"],
          ],
          ["Analisis bersama, data tetap di tempat.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Privacy enhancing tech memungkinkan analisis bersama tanpa memusatkan data mentah, dipilih sesuai ancaman dan kebutuhan akurasi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Teknologi peningkat privasi",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Data mentah", terima: ["Tetap di pemilik masing-masing"], opsi: ["Tetap di pemilik masing-masing", "Dipusatkan ke satu pihak"] },
            { label: "Pemilihan PET", terima: ["Berdasarkan ancaman dan akurasi"], opsi: ["Berdasarkan ancaman dan akurasi", "Ikut tren tanpa penilaian"] },
          ],
          "Data mentah: {0}. Pemilihan PET: {1}.",
          ["Analisis bersama, data tetap di tempat.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Privacy enhancing tech memungkinkan analisis bersama tanpa memusatkan data mentah, dipilih sesuai ancaman dan kebutuhan akurasi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Privacy enhancing tech memungkinkan analisis bersama tanpa memusatkan data mentah, dipilih sesuai ancaman dan kebutuhan akurasi.",
      ["PET analisis tanpa memusatkan data", "Pilihan mengikuti ancaman", "Tata kelola menyertai teknologi"]
    ),
    sesi(
      "Pengujian privasi sebelum rilis",
      "Fitur rekomendasi baru akan rilis. Tim menguji apakah data pengguna bisa ditebak dari keluaran rekomendasi dan apakah penghapusan akun benar-benar menghapus.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Pengujian privasi sebelum rilis",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Keluaran rekomendasi bisa mengungkap data", "kebocoran lewat fitur"],
            ["Penghapusan akun belum terverifikasi", "hak hapus tak terbukti"],
            ["Rilis tinggal seminggu", "waktu uji sempit"],
            ["Lingkungan uji tersedia", "pengujian mungkin"],
            ["Kasus uji privasi bisa disusun", "bahan siap"],
          ],
          [0, 1, 2],
          ["Uji privasi sebelum pengguna jadi penguji.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Privacy testing memverifikasi kebocoran lewat keluaran dan penghapusan yang tuntas sebelum rilis, bukan setelah keluhan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Pengujian privasi sebelum rilis",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Uji inferensi dari keluaran dan penghapusan menyeluruh, perbaiki temuan sebelum rilis", true, "Benar. Privacy testing memverifikasi kebocoran lewat keluaran dan penghapusan yang tuntas sebelum rilis, bukan setelah keluhan."],
            ["Rilis dulu, perbaiki bila ada keluhan", false, "Belum tepat. pengguna menanggung kebocoran"],
            ["Lewati uji karena fitur kecil", false, "Belum tepat. rekomendasi tetap memproses data pribadi"],
          ],
          ["Uji privasi sebelum pengguna jadi penguji.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Privacy testing memverifikasi kebocoran lewat keluaran dan penghapusan yang tuntas sebelum rilis, bukan setelah keluhan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Pengujian privasi sebelum rilis",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Uji keluaran", terima: ["Inferensi data pengguna diuji"], opsi: ["Inferensi data pengguna diuji", "Tidak diuji"] },
            { label: "Penghapusan akun", terima: ["Terverifikasi tuntas"], opsi: ["Terverifikasi tuntas", "Diasumsikan terhapus"] },
          ],
          "Uji keluaran: {0}. Penghapusan akun: {1}.",
          ["Uji privasi sebelum pengguna jadi penguji.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Privacy testing memverifikasi kebocoran lewat keluaran dan penghapusan yang tuntas sebelum rilis, bukan setelah keluhan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Privacy testing memverifikasi kebocoran lewat keluaran dan penghapusan yang tuntas sebelum rilis, bukan setelah keluhan.",
      ["Keluaran bisa membocorkan data", "Penghapusan harus terbukti", "Uji mendahului rilis"]
    ),
  ],
  90: [
    sesi(
      "Strategi keamanan terhubung bisnis",
      "Proposal keamanan berisi daftar alat terbaru tanpa kaitan risiko bisnis. Direksi tak melihat alasan mendanainya.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Strategi keamanan terhubung bisnis",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Alat tanpa kaitan risiko", "proposal tak berdasar"],
            ["Hasil yang diharapkan tak disebut", "keberhasilan tak terukur"],
            ["Prioritas semua sama penting", "sumber daya tersebar"],
            ["Alat yang diusulkan berkualitas", "teknologi bukan masalah"],
            ["Direksi mau mendengar", "kesempatan tersedia"],
          ],
          [0, 1, 2],
          ["Strategi mulai dari risiko bisnis.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Strategy keamanan menerjemahkan risiko bisnis jadi prioritas dan hasil terukur, bukan katalog alat.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Strategi keamanan terhubung bisnis",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Susun strategi dari risiko bisnis utama, prioritas hasil, dan ukuran keberhasilannya", true, "Benar. Strategy keamanan menerjemahkan risiko bisnis jadi prioritas dan hasil terukur, bukan katalog alat."],
            ["Beli alat tercanggih agar terlihat maju", false, "Belum tepat. belanja tanpa arah risiko"],
            ["Minta anggaran lebih besar tanpa alasan", false, "Belum tepat. kepercayaan direksi hilang"],
          ],
          ["Strategi mulai dari risiko bisnis.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Strategy keamanan menerjemahkan risiko bisnis jadi prioritas dan hasil terukur, bukan katalog alat.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Strategi keamanan terhubung bisnis",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Dasar proposal", terima: ["Risiko dan hasil bisnis"], opsi: ["Risiko dan hasil bisnis", "Katalog alat terbaru"] },
            { label: "Prioritas", terima: ["Sedikit dan terurut dampak"], opsi: ["Sedikit dan terurut dampak", "Semua sama penting"] },
          ],
          "Dasar proposal: {0}. Prioritas: {1}.",
          ["Strategi mulai dari risiko bisnis.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Strategy keamanan menerjemahkan risiko bisnis jadi prioritas dan hasil terukur, bukan katalog alat.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Strategy keamanan menerjemahkan risiko bisnis jadi prioritas dan hasil terukur, bukan katalog alat.",
      ["Strategi menerjemahkan risiko bisnis", "Hasil terukur meyakinkan direksi", "Prioritas memusatkan sumber daya"]
    ),
    sesi(
      "Anggaran untuk operator, bukan hanya alat",
      "Platform keamanan mahal dibeli, tetapi tak ada operator yang membaca alert-nya. Lisensi berjalan, risiko tak berkurang.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Anggaran untuk operator, bukan hanya alat",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Alert tak ada yang membaca", "operasi kosong"],
            ["Anggaran habis di lisensi", "orang tak didanai"],
            ["Pelatihan tak dianggarkan", "kemampuan tak tumbuh"],
            ["Platformnya memang canggih", "alat bukan masalah"],
            ["Vendor menawarkan dukungan", "bantuan sebagian ada"],
          ],
          [0, 1, 2],
          ["Alat tanpa operator adalah pajangan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Budget keamanan harus mendanai orang, proses, dan operasi, bukan hanya lisensi alat.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Anggaran untuk operator, bukan hanya alat",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Alokasikan anggaran operator dan pelatihan, atau turunkan skala alat sesuai kapasitas operasi", true, "Benar. Budget keamanan harus mendanai orang, proses, dan operasi, bukan hanya lisensi alat."],
            ["Beli modul tambahan platform", false, "Belum tepat. pajangan makin mahal"],
            ["Matikan alert agar tenang", false, "Belum tepat. buta terhadap serangan"],
          ],
          ["Alat tanpa operator adalah pajangan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Budget keamanan harus mendanai orang, proses, dan operasi, bukan hanya lisensi alat.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Anggaran untuk operator, bukan hanya alat",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Komposisi anggaran", terima: ["Alat, orang, proses seimbang"], opsi: ["Alat, orang, proses seimbang", "Lisensi saja"] },
            { label: "Skala alat", terima: ["Sesuai kapasitas operator"], opsi: ["Sesuai kapasitas operator", "Melebihi kemampuan operasi"] },
          ],
          "Komposisi anggaran: {0}. Skala alat: {1}.",
          ["Alat tanpa operator adalah pajangan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Budget keamanan harus mendanai orang, proses, dan operasi, bukan hanya lisensi alat.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Budget keamanan harus mendanai orang, proses, dan operasi, bukan hanya lisensi alat.",
      ["Orang mengoperasikan alat", "Anggaran seimbang mengurangi risiko", "Lisensi tanpa operasi sia-sia"]
    ),
    sesi(
      "Komunikasi risiko ke direksi",
      "Presentasi ke direksi berisi 40 halaman daftar kerentanan tanpa keputusan yang diminta. Direksi pulang tanpa tindakan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Komunikasi risiko ke direksi",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["40 halaman daftar teknis", "bahasa tak sampai ke direksi"],
            ["Tidak ada keputusan diminta", "rapat tanpa hasil"],
            ["Dampak bisnis tak diterjemahkan", "risiko terasa abstrak"],
            ["Data kerentanan akurat", "bahan dasar benar"],
            ["Direksi hadir lengkap", "pengambil keputusan ada"],
          ],
          [0, 1, 2],
          ["Keputusan yang diminta harus eksplisit.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Risk communication menyampaikan dampak bisnis, pilihan, dan keputusan yang dibutuhkan dalam bahasa pimpinan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Komunikasi risiko ke direksi",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Ringkas jadi dampak bisnis, pilihan tindakan, biaya, dan keputusan yang diminta hari itu", true, "Benar. Risk communication menyampaikan dampak bisnis, pilihan, dan keputusan yang dibutuhkan dalam bahasa pimpinan."],
            ["Tambah halaman agar lengkap", false, "Belum tepat. kelelahan menggantikan keputusan"],
            ["Sembunyikan risiko agar direksi tenang", false, "Belum tepat. keputusan diambil tanpa tahu risiko"],
          ],
          ["Keputusan yang diminta harus eksplisit.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Risk communication menyampaikan dampak bisnis, pilihan, dan keputusan yang dibutuhkan dalam bahasa pimpinan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Komunikasi risiko ke direksi",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Isi presentasi", terima: ["Dampak, pilihan, keputusan"], opsi: ["Dampak, pilihan, keputusan", "Daftar teknis panjang"] },
            { label: "Bahasa", terima: ["Bisnis dan kerugian nyata"], opsi: ["Bisnis dan kerugian nyata", "Jargon alat"] },
          ],
          "Isi presentasi: {0}. Bahasa: {1}.",
          ["Keputusan yang diminta harus eksplisit.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Risk communication menyampaikan dampak bisnis, pilihan, dan keputusan yang dibutuhkan dalam bahasa pimpinan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Risk communication menyampaikan dampak bisnis, pilihan, dan keputusan yang dibutuhkan dalam bahasa pimpinan.",
      ["Direksi butuh dampak dan pilihan", "Keputusan eksplisit tujuan rapat", "Ringkas mengalahkan lengkap"]
    ),
    sesi(
      "Merekrut analis yang bisa tumbuh",
      "Lowongan analis SOC meminta sepuluh sertifikasi untuk posisi pemula. Tak ada pelamar, sementara tim kelelahan shift.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Merekrut analis yang bisa tumbuh",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Syarat sepuluh sertifikasi pemula", "tak realistis"],
            ["Tak ada pelamar masuk", "lowongan gagal"],
            ["Tim kelelahan shift", "kebutuhan mendesak nyata"],
            ["Pekerjaan butuh dasar teknis", "standar tetap perlu"],
            ["Mentor senior tersedia", "pelatihan mungkin"],
          ],
          [0, 1, 2],
          ["Rekrut potensi, latih keahlian.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Hiring keamanan yang sehat menilai kemampuan dasar dan kemauan belajar, lalu membangun jalur pelatihan, bukan menuntut unicorn.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Merekrut analis yang bisa tumbuh",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Turunkan syarat ke dasar yang relevan, uji cara berpikir, dan sediakan jalur pelatihan terstruktur", true, "Benar. Hiring keamanan yang sehat menilai kemampuan dasar dan kemauan belajar, lalu membangun jalur pelatihan, bukan menuntut unicorn."],
            ["Naikkan syarat agar dapat yang terbaik", false, "Belum tepat. lowongan makin kosong"],
            ["Rekrut tanpa standar apa pun", false, "Belum tepat. kualitas dan keselamatan turun"],
          ],
          ["Rekrut potensi, latih keahlian.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Hiring keamanan yang sehat menilai kemampuan dasar dan kemauan belajar, lalu membangun jalur pelatihan, bukan menuntut unicorn.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Merekrut analis yang bisa tumbuh",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Syarat lowongan", terima: ["Dasar relevan dan potensi"], opsi: ["Dasar relevan dan potensi", "Daftar sertifikasi mustahil"] },
            { label: "Setelah masuk", terima: ["Pelatihan dan mentor terstruktur"], opsi: ["Pelatihan dan mentor terstruktur", "Langsung shift sendiri"] },
          ],
          "Syarat lowongan: {0}. Setelah masuk: {1}.",
          ["Rekrut potensi, latih keahlian.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Hiring keamanan yang sehat menilai kemampuan dasar dan kemauan belajar, lalu membangun jalur pelatihan, bukan menuntut unicorn.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Hiring keamanan yang sehat menilai kemampuan dasar dan kemauan belajar, lalu membangun jalur pelatihan, bukan menuntut unicorn.",
      ["Syarat realistis membuka pelamar", "Potensi dan berpikir dinilai", "Pelatihan membangun keahlian"]
    ),
    sesi(
      "Metrik pimpinan yang memicu tindakan",
      "Laporan bulanan pimpinan keamanan memamerkan jumlah alert ditutup, sementara waktu penahanan insiden dan risiko sisa tak pernah dibahas.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Metrik pimpinan yang memicu tindakan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Jumlah alert ditutup jadi bintang", "aktivitas menggantikan hasil"],
            ["Waktu penahanan tak diukur", "kinerja insiden tak terlihat"],
            ["Risiko sisa tak dibahas", "pimpinan buta sisa risiko"],
            ["Data insiden tercatat", "metrik hasil bisa dihitung"],
            ["Laporan rutin berjalan", "forum tersedia"],
          ],
          [0, 1, 2],
          ["Hasil diukur, bukan aktivitas.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Metrics kepemimpinan mengukur hasil: waktu deteksi dan penahanan, risiko sisa, dan kemajuan prioritas strategi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Metrik pimpinan yang memicu tindakan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Ganti metrik utama jadi waktu deteksi-penahanan, risiko sisa, dan kemajuan prioritas", true, "Benar. Metrics kepemimpinan mengukur hasil: waktu deteksi dan penahanan, risiko sisa, dan kemajuan prioritas strategi."],
            ["Tambah grafik alert agar terlihat sibuk", false, "Belum tepat. kesibukan bukan keamanan"],
            ["Berhenti melapor ke pimpinan", false, "Belum tepat. dukungan dan pengawasan hilang"],
          ],
          ["Hasil diukur, bukan aktivitas.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Metrics kepemimpinan mengukur hasil: waktu deteksi dan penahanan, risiko sisa, dan kemajuan prioritas strategi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Metrik pimpinan yang memicu tindakan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Metrik utama", terima: ["Hasil dan risiko sisa"], opsi: ["Hasil dan risiko sisa", "Jumlah aktivitas"] },
            { label: "Pembahasan", terima: ["Keputusan perbaikan dari metrik"], opsi: ["Keputusan perbaikan dari metrik", "Pamer angka saja"] },
          ],
          "Metrik utama: {0}. Pembahasan: {1}.",
          ["Hasil diukur, bukan aktivitas.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Metrics kepemimpinan mengukur hasil: waktu deteksi dan penahanan, risiko sisa, dan kemajuan prioritas strategi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Metrics kepemimpinan mengukur hasil: waktu deteksi dan penahanan, risiko sisa, dan kemajuan prioritas strategi.",
      ["Metrik hasil memicu tindakan", "Aktivitas mudah terlihat sibuk", "Risiko sisa harus terlihat pimpinan"]
    ),
    sesi(
      "Kepemimpinan saat insiden ransomware",
      "Saat ransomware menyerang, lima manajer memberi instruksi berbeda ke tim teknis. Keputusan penahanan tertunda dan komunikasi kacau.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Kepemimpinan saat insiden ransomware",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Lima instruksi berbeda", "komando terpecah"],
            ["Penahanan tertunda perdebatan", "penyebaran berlanjut"],
            ["Komunikasi keluar tak terkendali", "pesan simpang siur"],
            ["Tim teknis kompeten", "eksekusi siap bila diarahkan"],
            ["Rencana insiden tertulis ada", "dasar tersedia"],
          ],
          [0, 1, 2],
          ["Satu komandan, satu suara.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Incident leadership menetapkan satu komandan insiden, jalur keputusan, dan komunikasi tunggal agar tim teknis bisa bekerja.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Kepemimpinan saat insiden ransomware",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tunjuk komandan insiden tunggal, tetapkan ritme keputusan, dan pusatkan komunikasi resmi", true, "Benar. Incident leadership menetapkan satu komandan insiden, jalur keputusan, dan komunikasi tunggal agar tim teknis bisa bekerja."],
            ["Biarkan semua manajer memimpin bidangnya tanpa koordinasi", false, "Belum tepat. instruksi bertabrakan terus"],
            ["Tim teknis memutuskan sendiri tanpa pimpinan", false, "Belum tepat. keputusan bisnis dan hukum terlewat"],
          ],
          ["Satu komandan, satu suara.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Incident leadership menetapkan satu komandan insiden, jalur keputusan, dan komunikasi tunggal agar tim teknis bisa bekerja.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Kepemimpinan saat insiden ransomware",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Komando insiden", terima: ["Satu komandan ditunjuk"], opsi: ["Satu komandan ditunjuk", "Banyak instruksi sejajar"] },
            { label: "Komunikasi resmi", terima: ["Satu jalur terkendali"], opsi: ["Satu jalur terkendali", "Siapa pun bicara keluar"] },
          ],
          "Komando insiden: {0}. Komunikasi resmi: {1}.",
          ["Satu komandan, satu suara.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Incident leadership menetapkan satu komandan insiden, jalur keputusan, dan komunikasi tunggal agar tim teknis bisa bekerja.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Incident leadership menetapkan satu komandan insiden, jalur keputusan, dan komunikasi tunggal agar tim teknis bisa bekerja.",
      ["Komando tunggal mempercepat penahanan", "Ritme keputusan menjaga arah", "Komunikasi tunggal menjaga kepercayaan"]
    ),
    sesi(
      "Hubungan dengan dewan yang sehat",
      "Dewan hanya mendengar keamanan saat insiden besar. Tak ada pembaruan risiko berkala, sehingga permintaan anggaran darurat selalu mengejutkan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Hubungan dengan dewan yang sehat",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Keamanan hanya muncul saat insiden", "hubungan reaktif"],
            ["Anggaran darurat mengejutkan dewan", "tak ada konteks sebelumnya"],
            ["Risiko utama tak pernah dipaparkan", "dewan buta risiko"],
            ["Dewan peduli kelangsungan bisnis", "kepentingan bersama ada"],
            ["Forum berkala tersedia", "saluran siap"],
          ],
          [0, 1, 2],
          ["Dewan mendengar sebelum krisis.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Board engagement yang sehat memberi pembaruan risiko berkala dalam bahasa bisnis sebelum krisis memaksa perhatian.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Hubungan dengan dewan yang sehat",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Jadwalkan pembaruan risiko berkala ke dewan dengan bahasa bisnis dan pilihan investasi", true, "Benar. Board engagement yang sehat memberi pembaruan risiko berkala dalam bahasa bisnis sebelum krisis memaksa perhatian."],
            ["Datang hanya saat butuh anggaran darurat", false, "Belum tepat. kepercayaan tak terbangun"],
            ["Banjiri dewan laporan teknis mingguan", false, "Belum tepat. perhatian tenggelam jargon"],
          ],
          ["Dewan mendengar sebelum krisis.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Board engagement yang sehat memberi pembaruan risiko berkala dalam bahasa bisnis sebelum krisis memaksa perhatian.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Hubungan dengan dewan yang sehat",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pembaruan dewan", terima: ["Berkala sebelum krisis"], opsi: ["Berkala sebelum krisis", "Hanya saat insiden"] },
            { label: "Bahasa paparan", terima: ["Risiko bisnis dan pilihan"], opsi: ["Risiko bisnis dan pilihan", "Teknis mentah"] },
          ],
          "Pembaruan dewan: {0}. Bahasa paparan: {1}.",
          ["Dewan mendengar sebelum krisis.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Board engagement yang sehat memberi pembaruan risiko berkala dalam bahasa bisnis sebelum krisis memaksa perhatian.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Board engagement yang sehat memberi pembaruan risiko berkala dalam bahasa bisnis sebelum krisis memaksa perhatian.",
      ["Dewan butuh konteks sebelum krisis", "Berkala membangun kepercayaan", "Bahasa bisnis membuka keputusan"]
    ),
    sesi(
      "Pertumbuhan karier keamanan berkelanjutan",
      "Analis senior merasa mentok: tak ada jalur spesialis maupun manajerial, pelatihan berhenti, dan ia mempertimbangkan resign.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Pertumbuhan karier keamanan berkelanjutan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Tak ada jalur karier jelas", "masa depan kabur"],
            ["Pelatihan berhenti bertahun-tahun", "keahlian menua"],
            ["Analis senior mau resign", "kehilangan talenta nyata"],
            ["Pekerjaan menantang tersedia", "bahan tumbuh ada"],
            ["Manajemen mau mempertahankan", "dukungan tersedia"],
          ],
          [0, 1, 2],
          ["Jalur tumbuh menahan talenta.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Career growth menyediakan jalur spesialis dan kepemimpinan, pembelajaran berkelanjutan, dan pengakuan agar talenta bertahan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Pertumbuhan karier keamanan berkelanjutan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Buat jalur spesialis dan kepemimpinan, anggaran belajar, dan rencana pengembangan per orang", true, "Benar. Career growth menyediakan jalur spesialis dan kepemimpinan, pembelajaran berkelanjutan, dan pengakuan agar talenta bertahan."],
            ["Naikkan gaji sekali tanpa jalur", false, "Belum tepat. masalah tumbuh tetap ada"],
            ["Biarkan resign dan rekrut pengganti", false, "Belum tepat. pengetahuan institusi hilang"],
          ],
          ["Jalur tumbuh menahan talenta.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Career growth menyediakan jalur spesialis dan kepemimpinan, pembelajaran berkelanjutan, dan pengakuan agar talenta bertahan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Pertumbuhan karier keamanan berkelanjutan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Jalur karier", terima: ["Spesialis dan kepemimpinan jelas"], opsi: ["Spesialis dan kepemimpinan jelas", "Mentok tanpa jalur"] },
            { label: "Pembelajaran", terima: ["Anggaran dan waktu belajar"], opsi: ["Anggaran dan waktu belajar", "Berhenti total"] },
          ],
          "Jalur karier: {0}. Pembelajaran: {1}.",
          ["Jalur tumbuh menahan talenta.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Career growth menyediakan jalur spesialis dan kepemimpinan, pembelajaran berkelanjutan, dan pengakuan agar talenta bertahan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Career growth menyediakan jalur spesialis dan kepemimpinan, pembelajaran berkelanjutan, dan pengakuan agar talenta bertahan.",
      ["Jalur ganda menghargai spesialis", "Belajar berkelanjutan menahan talenta", "Pengembangan per orang nyata"]
    ),
  ],
}
