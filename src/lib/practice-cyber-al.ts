import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai } from "./practice-build"

/* Praktik Keamanan Siber course 75-76 (16 lesson): Risk Management & GRC dan GDPR & Privacy Compliance. Defensif lab legal. */

export const PRACTICE_CYBER_AL: Record<number, PracticeSession[]> = {
  75: [
    sesi(
      "Risk register yang hidup",
      "Daftar risiko perusahaan logistik terakhir diperbarui dua tahun lalu. Risiko ransomware dan vendor baru belum masuk, sementara risiko lama yang sudah selesai masih tercantum.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Risk register yang hidup",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Register dua tahun tidak diperbarui", "gambaran risiko kedaluwarsa"],
            ["Format register sudah ada", "tinggal dihidupkan kembali"],
            ["Risiko vendor baru belum tercatat", "paparan tak terkelola"],
            ["Pemilik risiko tiap bidang dikenal", "penanggung jawab jelas"],
            ["Risiko selesai masih tercantum", "prioritas terdistorsi"],
          ],
          [0, 2, 4],
          ["Register usang memberi rasa aman palsu.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Risk register mencatat risiko, pemilik, penilaian, dan perlakuan; ia hidup mengikuti perubahan ancaman dan bisnis, bukan dokumen sekali tulis.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Risk register yang hidup",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Perbarui register bersama pemilik risiko, nilai ulang risiko lama, tambah risiko baru, dan jadwalkan tinjauan berkala", true, "Benar. Risk register mencatat risiko, pemilik, penilaian, dan perlakuan; ia hidup mengikuti perubahan ancaman dan bisnis, bukan dokumen sekali tulis."],
            ["Tambah risiko baru saja tanpa menilai ulang", false, "Belum tepat. register tetap menyesatkan"],
            ["Buat register baru terpisah tiap divisi", false, "Belum tepat. gambaran utuh hilang"],
          ],
          ["Register usang memberi rasa aman palsu.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Risk register mencatat risiko, pemilik, penilaian, dan perlakuan; ia hidup mengikuti perubahan ancaman dan bisnis, bukan dokumen sekali tulis.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Risk register yang hidup",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Isi register", terima: ["Risiko, pemilik, penilaian, perlakuan mutakhir"], opsi: ["Risiko, pemilik, penilaian, perlakuan mutakhir", "Daftar lama dua tahun"] },
            { label: "Tinjauan", terima: ["Berkala mengikuti perubahan bisnis"], opsi: ["Berkala mengikuti perubahan bisnis", "Sekali tulis selamanya"] },
          ],
          "Isi register: {0}. Tinjauan: {1}.",
          ["Register usang memberi rasa aman palsu.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Risk register mencatat risiko, pemilik, penilaian, dan perlakuan; ia hidup mengikuti perubahan ancaman dan bisnis, bukan dokumen sekali tulis.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Risk register mencatat risiko, pemilik, penilaian, dan perlakuan; ia hidup mengikuti perubahan ancaman dan bisnis, bukan dokumen sekali tulis.",
      ["Register harus hidup", "Pemilik tiap risiko", "Tinjau berkala"]
    ),
    sesi(
      "Likelihood dan impact yang jujur",
      "Tim menilai semua risiko sebagai sedang agar tidak perlu bertindak. Risiko kebocoran data pelanggan yang dampaknya besar dan pernah nyaris terjadi ikut dinilai sedang.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Likelihood dan impact yang jujur",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Skala penilaian tertulis", "alat ukur tersedia"],
            ["Semua risiko dinilai sedang", "prioritas hilang"],
            ["Nyaris insiden tidak menaikkan likelihood", "bukti diabaikan"],
            ["Data nyaris insiden tercatat", "bukti likelihood ada"],
            ["Dampak kebocoran pelanggan diremehkan", "skala tidak konsisten"],
          ],
          [1, 2, 4],
          ["Semua sedang berarti tanpa prioritas.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Penilaian likelihood dan impact memakai bukti dan skala yang konsisten agar prioritas mencerminkan kenyataan, bukan kenyamanan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Likelihood dan impact yang jujur",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Nilai ulang dengan skala konsisten dan bukti kejadian, pisahkan likelihood dari impact, dan prioritaskan yang tertinggi", true, "Benar. Penilaian likelihood dan impact memakai bukti dan skala yang konsisten agar prioritas mencerminkan kenyataan, bukan kenyamanan."],
            ["Pertahankan sedang agar anggaran aman", false, "Belum tepat. risiko besar tak ditangani"],
            ["Naikkan semua jadi tinggi", false, "Belum tepat. prioritas tetap hilang"],
          ],
          ["Semua sedang berarti tanpa prioritas.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Penilaian likelihood dan impact memakai bukti dan skala yang konsisten agar prioritas mencerminkan kenyataan, bukan kenyamanan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Likelihood dan impact yang jujur",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Penilaian risiko", terima: ["Skala konsisten berbasis bukti"], opsi: ["Skala konsisten berbasis bukti", "Semua sedang demi nyaman"] },
            { label: "Prioritas", terima: ["Risiko tertinggi ditangani lebih dulu"], opsi: ["Risiko tertinggi ditangani lebih dulu", "Urutan acak"] },
          ],
          "Penilaian risiko: {0}. Prioritas: {1}.",
          ["Semua sedang berarti tanpa prioritas.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Penilaian likelihood dan impact memakai bukti dan skala yang konsisten agar prioritas mencerminkan kenyataan, bukan kenyamanan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Penilaian likelihood dan impact memakai bukti dan skala yang konsisten agar prioritas mencerminkan kenyataan, bukan kenyamanan.",
      ["Skala konsisten wajib", "Bukti menaikkan likelihood", "Prioritas dari penilaian jujur"]
    ),
    sesi(
      "Risk treatment bukan sekadar terima",
      "Risiko akses vendor ke jaringan produksi perusahaan manufaktur diterima begitu saja tanpa persetujuan pimpinan dan tanpa batas waktu peninjauan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Risk treatment bukan sekadar terima",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Risiko diterima tanpa persetujuan pimpinan", "keputusan tanpa wewenang"],
            ["Tidak ada batas waktu peninjauan", "penerimaan selamanya"],
            ["Risiko teridentifikasi dan tercatat", "titik awal jelas"],
            ["Alternatif pengurangan belum dikaji", "pilihan tidak dibandingkan"],
            ["Opsi segmentasi jaringan tersedia", "pengurangan mungkin"],
          ],
          [0, 1, 3],
          ["Menerima risiko adalah keputusan, bukan kelalaian.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Perlakuan risiko bisa mengurangi, menghindari, mengalihkan, atau menerima; penerimaan harus disetujui pemilik berwenang dan ditinjau berkala.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Risk treatment bukan sekadar terima",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Kaji opsi perlakuan, kurangi dengan segmentasi dan akses terbatas, dan minta persetujuan resmi untuk sisa risiko", true, "Benar. Perlakuan risiko bisa mengurangi, menghindari, mengalihkan, atau menerima; penerimaan harus disetujui pemilik berwenang dan ditinjau berkala."],
            ["Biarkan diterima diam-diam", false, "Belum tepat. tanggung jawab tidak jelas"],
            ["Putus vendor mendadak tanpa pengganti", false, "Belum tepat. produksi terganggu"],
          ],
          ["Menerima risiko adalah keputusan, bukan kelalaian.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Perlakuan risiko bisa mengurangi, menghindari, mengalihkan, atau menerima; penerimaan harus disetujui pemilik berwenang dan ditinjau berkala.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Risk treatment bukan sekadar terima",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Perlakuan risiko", terima: ["Dikaji, dikurangi, sisa disetujui resmi"], opsi: ["Dikaji, dikurangi, sisa disetujui resmi", "Diterima diam-diam selamanya"] },
            { label: "Peninjauan", terima: ["Berkala dengan batas waktu jelas"], opsi: ["Berkala dengan batas waktu jelas", "Tidak pernah ditinjau"] },
          ],
          "Perlakuan risiko: {0}. Peninjauan: {1}.",
          ["Menerima risiko adalah keputusan, bukan kelalaian.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Perlakuan risiko bisa mengurangi, menghindari, mengalihkan, atau menerima; penerimaan harus disetujui pemilik berwenang dan ditinjau berkala.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Perlakuan risiko bisa mengurangi, menghindari, mengalihkan, atau menerima; penerimaan harus disetujui pemilik berwenang dan ditinjau berkala.",
      ["Penerimaan butuh persetujuan", "Kaji semua opsi", "Sisa risiko ditinjau"]
    ),
    sesi(
      "Control mapping satu bukti banyak kerangka",
      "Perusahaan SaaS di Jakarta menjawab kuesioner pelanggan, ISO 27001, dan CIS secara terpisah dengan bukti yang sama dibuat tiga kali. Tim kelelahan dan jawaban tidak konsisten.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Control mapping satu bukti banyak kerangka",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Bukti sama dibuat tiga kali", "kerja berulang sia-sia"],
            ["Kontrol MFA dan backup sudah berjalan", "bahan mapping tersedia"],
            ["Jawaban antar kerangka tidak konsisten", "kepercayaan auditor turun"],
            ["Bukti konfigurasi tersimpan rapi", "bukti bersama siap"],
            ["Celah kewajiban tidak terlihat", "mapping belum ada"],
          ],
          [0, 2, 4],
          ["Satu kontrol, banyak kerangka, satu bukti.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Control mapping memetakan satu kontrol ke banyak kerangka sehingga satu bukti melayani banyak kewajiban dan celah terlihat jelas.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Control mapping satu bukti banyak kerangka",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Petakan kontrol ke kerangka terkait, pakai bukti bersama, dan jadikan celah mapping daftar kerja prioritas", true, "Benar. Control mapping memetakan satu kontrol ke banyak kerangka sehingga satu bukti melayani banyak kewajiban dan celah terlihat jelas."],
            ["Tambah staf khusus tiap kerangka", false, "Belum tepat. pengulangan tetap terjadi"],
            ["Jawab kuesioner dari ingatan", false, "Belum tepat. inkonsistensi membesar"],
          ],
          ["Satu kontrol, banyak kerangka, satu bukti.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Control mapping memetakan satu kontrol ke banyak kerangka sehingga satu bukti melayani banyak kewajiban dan celah terlihat jelas.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Control mapping satu bukti banyak kerangka",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pemetaan kontrol", terima: ["Satu kontrol ke banyak kerangka"], opsi: ["Satu kontrol ke banyak kerangka", "Tiga pekerjaan terpisah"] },
            { label: "Celah mapping", terima: ["Menjadi daftar kerja berprioritas"], opsi: ["Menjadi daftar kerja berprioritas", "Disembunyikan dari auditor"] },
          ],
          "Pemetaan kontrol: {0}. Celah mapping: {1}.",
          ["Satu kontrol, banyak kerangka, satu bukti.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Control mapping memetakan satu kontrol ke banyak kerangka sehingga satu bukti melayani banyak kewajiban dan celah terlihat jelas.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Control mapping memetakan satu kontrol ke banyak kerangka sehingga satu bukti melayani banyak kewajiban dan celah terlihat jelas.",
      ["Mapping menghemat bukti", "Konsistensi antar kerangka", "Celah jadi daftar kerja"]
    ),
    sesi(
      "Audit yang menemukan akar",
      "Audit internal perusahaan asuransi menemukan temuan yang sama tiga tahun berturut-turut: akses karyawan resign tidak dicabut tepat waktu. Perbaikan tiap tahun hanya membersihkan daftar saat itu.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Audit yang menemukan akar",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Audit berjalan berkala", "pengawasan ada"],
            ["Temuan sama tiga tahun berturut-turut", "akar masalah tak disentuh"],
            ["Perbaikan hanya membersihkan daftar", "proses pencabutan tetap lambat"],
            ["Data karyawan resign tersedia", "bahan perbaikan proses ada"],
            ["Tidak ada pemilik proses HR-IT", "tanggung jawab kabur"],
          ],
          [1, 2, 4],
          ["Temuan berulang berarti proses rusak.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Audit menilai efektivitas kontrol dan akar masalah; temuan berulang menandakan prosesnya yang rusak, bukan sekadar daftarnya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Audit yang menemukan akar",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Perbaiki proses pencabutan akses dari pemicu HR, tetapkan pemilik dan tenggat, lalu buktikan lewat audit berikutnya", true, "Benar. Audit menilai efektivitas kontrol dan akar masalah; temuan berulang menandakan prosesnya yang rusak, bukan sekadar daftarnya."],
            ["Bersihkan daftar lagi tahun ini", false, "Belum tepat. temuan berulang keempat"],
            ["Salahkan auditor terlalu ketat", false, "Belum tepat. masalah nyata diabaikan"],
          ],
          ["Temuan berulang berarti proses rusak.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Audit menilai efektivitas kontrol dan akar masalah; temuan berulang menandakan prosesnya yang rusak, bukan sekadar daftarnya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Audit yang menemukan akar",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Perbaikan temuan", terima: ["Akar proses diperbaiki berpenilik"], opsi: ["Akar proses diperbaiki berpenilik", "Daftar dibersihkan sesaat"] },
            { label: "Pembuktian", terima: ["Audit berikutnya tanpa temuan berulang"], opsi: ["Audit berikutnya tanpa temuan berulang", "Klaim selesai tanpa bukti"] },
          ],
          "Perbaikan temuan: {0}. Pembuktian: {1}.",
          ["Temuan berulang berarti proses rusak.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Audit menilai efektivitas kontrol dan akar masalah; temuan berulang menandakan prosesnya yang rusak, bukan sekadar daftarnya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Audit menilai efektivitas kontrol dan akar masalah; temuan berulang menandakan prosesnya yang rusak, bukan sekadar daftarnya.",
      ["Akar masalah diperbaiki", "Pemilik proses jelas", "Bukti di audit berikut"]
    ),
    sesi(
      "Third party risk vendor cloud",
      "Perusahaan ritel memakai vendor analitik yang mengakses data transaksi pelanggan. Belum ada penilaian keamanan vendor dan kontrak tidak mengatur insiden.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Third party risk vendor cloud",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Vendor mengakses data transaksi tanpa penilaian", "paparan tak diketahui"],
            ["Kontrak diam soal insiden", "kewajiban kabur saat bocor"],
            ["Vendor dikenal dan kooperatif", "penilaian bisa dilakukan"],
            ["Akses vendor melebihi kebutuhan analitik", "data berlebih terekspos"],
            ["Data transaksi terklasifikasi", "kebutuhan akses bisa dibatasi"],
          ],
          [0, 1, 3],
          ["Vendor mewarisi risiko data kita.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Risiko pihak ketiga dinilai sebelum dan selama kerja sama: akses seminimal mungkin, kontrak mengatur keamanan dan pemberitahuan insiden.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Third party risk vendor cloud",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Nilai keamanan vendor, batasi akses seminimal kebutuhan, dan perbarui kontrak soal keamanan serta pemberitahuan insiden", true, "Benar. Risiko pihak ketiga dinilai sebelum dan selama kerja sama: akses seminimal mungkin, kontrak mengatur keamanan dan pemberitahuan insiden."],
            ["Percaya vendor karena terkenal", false, "Belum tepat. reputasi bukan penilaian"],
            ["Putus vendor tanpa rencana pengganti", false, "Belum tepat. analitik bisnis berhenti"],
          ],
          ["Vendor mewarisi risiko data kita.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Risiko pihak ketiga dinilai sebelum dan selama kerja sama: akses seminimal mungkin, kontrak mengatur keamanan dan pemberitahuan insiden.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Third party risk vendor cloud",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Penilaian vendor", terima: ["Keamanan dinilai sebelum dan berkala"], opsi: ["Keamanan dinilai sebelum dan berkala", "Tanpa penilaian sama sekali"] },
            { label: "Kontrak", terima: ["Mengatur keamanan dan notifikasi insiden"], opsi: ["Mengatur keamanan dan notifikasi insiden", "Diam soal insiden"] },
          ],
          "Penilaian vendor: {0}. Kontrak: {1}.",
          ["Vendor mewarisi risiko data kita.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Risiko pihak ketiga dinilai sebelum dan selama kerja sama: akses seminimal mungkin, kontrak mengatur keamanan dan pemberitahuan insiden.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Risiko pihak ketiga dinilai sebelum dan selama kerja sama: akses seminimal mungkin, kontrak mengatur keamanan dan pemberitahuan insiden.",
      ["Nilai vendor berkala", "Akses seminimal mungkin", "Kontrak mengatur insiden"]
    ),
    sesi(
      "KRI memberi peringatan dini",
      "Manajemen perusahaan fintech baru tahu masalah keamanan saat insiden besar. Indikator seperti patch tertinggal dan akses yatim tidak pernah dilaporkan sebagai sinyal risiko.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: KRI memberi peringatan dini",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Masalah baru diketahui saat insiden", "tidak ada peringatan dini"],
            ["Data patch dan akses tersedia", "bahan indikator ada"],
            ["Patch tertinggal tidak dilaporkan", "sinyal risiko terbuang"],
            ["Pemilik risiko tiap bidang jelas", "penerima laporan jelas"],
            ["Tidak ada ambang eskalasi", "angka tanpa tindakan"],
          ],
          [0, 2, 4],
          ["Indikator dini mencegah kejutan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Key risk indicator adalah metrik ambang yang memberi peringatan dini sebelum risiko menjadi insiden, dilaporkan berkala ke pemilik risiko.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: KRI memberi peringatan dini",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tetapkan KRI berambang untuk sinyal utama, laporkan berkala, dan eskalasikan pelanggaran ambang ke pemilik risiko", true, "Benar. Key risk indicator adalah metrik ambang yang memberi peringatan dini sebelum risiko menjadi insiden, dilaporkan berkala ke pemilik risiko."],
            ["Laporkan semua metrik tanpa ambang", false, "Belum tepat. sinyal tenggelam dalam kebisingan"],
            ["Tunggu insiden sebagai indikator", false, "Belum tepat. terlambat"],
          ],
          ["Indikator dini mencegah kejutan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Key risk indicator adalah metrik ambang yang memberi peringatan dini sebelum risiko menjadi insiden, dilaporkan berkala ke pemilik risiko.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan KRI memberi peringatan dini",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Indikator risiko", terima: ["KRI berambang dilaporkan berkala"], opsi: ["KRI berambang dilaporkan berkala", "Tanpa indikator dini"] },
            { label: "Pelanggaran ambang", terima: ["Dieskalasikan ke pemilik risiko"], opsi: ["Dieskalasikan ke pemilik risiko", "Dicatat tanpa tindakan"] },
          ],
          "Indikator risiko: {0}. Pelanggaran ambang: {1}.",
          ["Indikator dini mencegah kejutan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Key risk indicator adalah metrik ambang yang memberi peringatan dini sebelum risiko menjadi insiden, dilaporkan berkala ke pemilik risiko.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Key risk indicator adalah metrik ambang yang memberi peringatan dini sebelum risiko menjadi insiden, dilaporkan berkala ke pemilik risiko.",
      ["KRI peringatan dini", "Ambang memicu eskalasi", "Lapor ke pemilik risiko"]
    ),
    sesi(
      "Board reporting bahasa bisnis",
      "Laporan keamanan ke direksi perusahaan properti penuh istilah teknis dan jumlah serangan yang diblokir. Direksi tidak bisa memutuskan investasi dari laporan itu.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Board reporting bahasa bisnis",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Data risiko dan insiden tersedia", "bahan laporan ada"],
            ["Laporan penuh jargon teknis", "pimpinan tak bisa menilai"],
            ["Angka serangan tanpa konteks bisnis", "tidak mendukung keputusan"],
            ["Direksi peduli kelangsungan bisnis", "bahasa dampak akan nyambung"],
            ["Kebutuhan keputusan tidak dinyatakan", "investasi menggantung"],
          ],
          [1, 2, 4],
          ["Direksi memutuskan dari dampak bisnis.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Pelaporan ke dewan menerjemahkan risiko teknis menjadi dampak bisnis, tren, dan keputusan yang dibutuhkan pimpinan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Board reporting bahasa bisnis",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Susun laporan berisi risiko utama berdampak bisnis, tren, sisa risiko, dan keputusan investasi yang diminta", true, "Benar. Pelaporan ke dewan menerjemahkan risiko teknis menjadi dampak bisnis, tren, dan keputusan yang dibutuhkan pimpinan."],
            ["Tambah grafik serangan lebih banyak", false, "Belum tepat. kebisingan bertambah"],
            ["Sembunyikan risiko besar agar tenang", false, "Belum tepat. keputusan tanpa fakta"],
          ],
          ["Direksi memutuskan dari dampak bisnis.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Pelaporan ke dewan menerjemahkan risiko teknis menjadi dampak bisnis, tren, dan keputusan yang dibutuhkan pimpinan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Board reporting bahasa bisnis",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Isi laporan dewan", terima: ["Dampak bisnis, tren, keputusan diminta"], opsi: ["Dampak bisnis, tren, keputusan diminta", "Jargon dan hitungan serangan"] },
            { label: "Sisa risiko", terima: ["Dinyatakan jujur untuk diputuskan"], opsi: ["Dinyatakan jujur untuk diputuskan", "Disembunyikan"] },
          ],
          "Isi laporan dewan: {0}. Sisa risiko: {1}.",
          ["Direksi memutuskan dari dampak bisnis.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Pelaporan ke dewan menerjemahkan risiko teknis menjadi dampak bisnis, tren, dan keputusan yang dibutuhkan pimpinan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Pelaporan ke dewan menerjemahkan risiko teknis menjadi dampak bisnis, tren, dan keputusan yang dibutuhkan pimpinan.",
      ["Bahasa dampak bisnis", "Tren dan sisa risiko", "Keputusan diminta jelas"]
    ),
  ],
  76: [
    sesi(
      "Lawful basis pemrosesan pelanggan",
      "Aplikasi belanja di Indonesia memakai data lokasi pelanggan untuk iklan tanpa dasar pemrosesan yang jelas. Tim beralasan semua pengguna sudah menyetujui syarat layanan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Lawful basis pemrosesan pelanggan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Data lokasi dipakai iklan tanpa dasar jelas", "tujuan tanpa landasan"],
            ["Tujuan pemrosesan bisa dirumuskan", "dasar bisa dinilai"],
            ["Persetujuan syarat layanan dianggap mencakup semua", "persetujuan tidak spesifik"],
            ["Pengguna terinformasi soal layanan", "transparansi awal ada"],
            ["Dasar pemrosesan tidak tercatat", "tak bisa dibuktikan"],
          ],
          [0, 2, 4],
          ["Tanpa dasar sah, pemrosesan melanggar sejak awal.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Setiap pemrosesan data pribadi butuh dasar hukum yang sah dan tercatat; persetujuan bukan jawaban universal untuk semua tujuan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Lawful basis pemrosesan pelanggan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Petakan tujuan pemrosesan, tetapkan dasar sah tiap tujuan, catat, dan hentikan pemrosesan tanpa dasar", true, "Benar. Setiap pemrosesan data pribadi butuh dasar hukum yang sah dan tercatat; persetujuan bukan jawaban universal untuk semua tujuan."],
            ["Tambah kalimat persetujuan lebih panjang", false, "Belum tepat. persetujuan tetap tidak spesifik"],
            ["Sembunyikan pemakaian data lokasi", false, "Belum tepat. pelanggaran membesar"],
          ],
          ["Tanpa dasar sah, pemrosesan melanggar sejak awal.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Setiap pemrosesan data pribadi butuh dasar hukum yang sah dan tercatat; persetujuan bukan jawaban universal untuk semua tujuan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Lawful basis pemrosesan pelanggan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Dasar pemrosesan", terima: ["Sah, spesifik, tercatat per tujuan"], opsi: ["Sah, spesifik, tercatat per tujuan", "Syarat layanan mencakup semua"] },
            { label: "Pemrosesan tanpa dasar", terima: ["Dihentikan sampai ada landasan"], opsi: ["Dihentikan sampai ada landasan", "Dilanjutkan diam-diam"] },
          ],
          "Dasar pemrosesan: {0}. Pemrosesan tanpa dasar: {1}.",
          ["Tanpa dasar sah, pemrosesan melanggar sejak awal.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Setiap pemrosesan data pribadi butuh dasar hukum yang sah dan tercatat; persetujuan bukan jawaban universal untuk semua tujuan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Setiap pemrosesan data pribadi butuh dasar hukum yang sah dan tercatat; persetujuan bukan jawaban universal untuk semua tujuan.",
      ["Dasar sah per tujuan", "Persetujuan harus spesifik", "Catat landasannya"]
    ),
    sesi(
      "Data subject rights permintaan hapus",
      "Pelanggan meminta datanya dihapus dari aplikasi keuangan. Tim tidak tahu data pelanggan tersebar di sistem mana saja dan permintaan sudah dua minggu tak dijawab.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Data subject rights permintaan hapus",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Kanal permintaan tersedia", "permintaan masuk tercatat"],
            ["Sebaran data pelanggan tidak diketahui", "permintaan tak bisa dipenuhi"],
            ["Permintaan dua minggu tak dijawab", "tenggat terancam lewat"],
            ["Identitas peminta bisa diverifikasi", "penyalahgunaan dicegah"],
            ["Vendor pemroses belum dilibatkan", "data di vendor tertinggal"],
          ],
          [1, 2, 4],
          ["Hak tanpa kemampuan menemukan data adalah janji kosong.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Hak subjek data nyata bila perusahaan bisa menemukan data seseorang di semua sistem dan menindaklanjuti dalam tenggat dengan pengecualian yang dijelaskan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Data subject rights permintaan hapus",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Verifikasi peminta, cari data di semua sistem termasuk vendor, hapus yang wajib, dan jawab dalam tenggat dengan pengecualian dijelaskan", true, "Benar. Hak subjek data nyata bila perusahaan bisa menemukan data seseorang di semua sistem dan menindaklanjuti dalam tenggat dengan pengecualian yang dijelaskan."],
            ["Abaikan permintaan sampai pelanggan menyerah", false, "Belum tepat. hak dilanggar"],
            ["Hapus akun saja dan anggap selesai", false, "Belum tepat. data lain tertinggal"],
          ],
          ["Hak tanpa kemampuan menemukan data adalah janji kosong.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Hak subjek data nyata bila perusahaan bisa menemukan data seseorang di semua sistem dan menindaklanjuti dalam tenggat dengan pengecualian yang dijelaskan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Data subject rights permintaan hapus",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pemenuhan hak", terima: ["Cari semua sistem, tindak dalam tenggat"], opsi: ["Cari semua sistem, tindak dalam tenggat", "Diamkan permintaan"] },
            { label: "Pengecualian hapus", terima: ["Dijelaskan bila hukum mewajibkan simpan"], opsi: ["Dijelaskan bila hukum mewajibkan simpan", "Ditolak tanpa alasan"] },
          ],
          "Pemenuhan hak: {0}. Pengecualian hapus: {1}.",
          ["Hak tanpa kemampuan menemukan data adalah janji kosong.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Hak subjek data nyata bila perusahaan bisa menemukan data seseorang di semua sistem dan menindaklanjuti dalam tenggat dengan pengecualian yang dijelaskan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Hak subjek data nyata bila perusahaan bisa menemukan data seseorang di semua sistem dan menindaklanjuti dalam tenggat dengan pengecualian yang dijelaskan.",
      ["Temukan data di semua sistem", "Jawab dalam tenggat", "Jelaskan pengecualian"]
    ),
    sesi(
      "DPIA sebelum fitur pemantauan",
      "Perusahaan akan meluncurkan pemantauan lokasi karyawan lapangan secara terus-menerus. Penilaian dampak privasi belum dilakukan dan fitur siap rilis minggu depan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: DPIA sebelum fitur pemantauan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Pemantauan terus-menerus berisiko tinggi", "dampak privasi besar"],
            ["DPIA belum dilakukan menjelang rilis", "penilaian terlambat"],
            ["Tujuan pemantauan operasional jelas", "kebutuhan bisa dinilai"],
            ["Retensi data lokasi belum dibatasi", "data menumpuk tanpa batas"],
            ["Alternatif pemantauan terbatas ada", "mitigasi tersedia"],
          ],
          [0, 1, 3],
          ["Nilai dampak sebelum rilis, bukan sesudah.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "DPIA menilai risiko pemrosesan berisiko tinggi sebelum dimulai, saat desain masih murah diubah dengan mitigasi seperti minimisasi dan retensi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: DPIA sebelum fitur pemantauan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Lakukan DPIA sebelum rilis, batasi pemantauan seminimal tujuan, tetapkan retensi, dan konsultasikan risiko sisa tinggi", true, "Benar. DPIA menilai risiko pemrosesan berisiko tinggi sebelum dimulai, saat desain masih murah diubah dengan mitigasi seperti minimisasi dan retensi."],
            ["Rilis dulu, DPIA menyusul", false, "Belum tepat. desain terlanjur mengunci risiko"],
            ["Sembunyikan pemantauan dari karyawan", false, "Belum tepat. kepercayaan dan hukum dilanggar"],
          ],
          ["Nilai dampak sebelum rilis, bukan sesudah.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "DPIA menilai risiko pemrosesan berisiko tinggi sebelum dimulai, saat desain masih murah diubah dengan mitigasi seperti minimisasi dan retensi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan DPIA sebelum fitur pemantauan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Waktu DPIA", terima: ["Sebelum pemrosesan dimulai"], opsi: ["Sebelum pemrosesan dimulai", "Setelah fitur berjalan"] },
            { label: "Mitigasi", terima: ["Minimisasi, retensi, transparansi"], opsi: ["Minimisasi, retensi, transparansi", "Kumpulkan semua selamanya"] },
          ],
          "Waktu DPIA: {0}. Mitigasi: {1}.",
          ["Nilai dampak sebelum rilis, bukan sesudah.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "DPIA menilai risiko pemrosesan berisiko tinggi sebelum dimulai, saat desain masih murah diubah dengan mitigasi seperti minimisasi dan retensi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "DPIA menilai risiko pemrosesan berisiko tinggi sebelum dimulai, saat desain masih murah diubah dengan mitigasi seperti minimisasi dan retensi.",
      ["DPIA sebelum rilis", "Minimisasi dan retensi", "Risiko sisa dikonsultasikan"]
    ),
    sesi(
      "Processor vendor yang memakai data",
      "Vendor dukungan memakai data pelanggan perusahaan SaaS untuk melatih modelnya sendiri. Kontrak hanya menyebut vendor sebagai pemroses data.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Processor vendor yang memakai data",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Vendor melatih model dari data pelanggan", "tujuan sendiri di luar instruksi"],
            ["Peran controller dan processor tercatat", "dasar penindakan jelas"],
            ["Kontrak tidak melarang pemakaian lain", "celah perjanjian"],
            ["Vendor bisa diaudit", "kepatuhan bisa diperiksa"],
            ["Sub-processor vendor tidak diketahui", "rantai pemrosesan kabur"],
          ],
          [0, 2, 4],
          ["Pemroses tak boleh punya tujuan sendiri.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Processor hanya memproses atas instruksi controller; memakai data untuk tujuan sendiri mengubah peran dan melanggar perjanjian pemrosesan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Processor vendor yang memakai data",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Hentikan pemakaian di luar instruksi, perbarui perjanjian pemrosesan, dan petakan sub-processor beserta pengamannya", true, "Benar. Processor hanya memproses atas instruksi controller; memakai data untuk tujuan sendiri mengubah peran dan melanggar perjanjian pemrosesan."],
            ["Izinkan karena model membaik untuk semua", false, "Belum tepat. data pelanggan bukan milik vendor"],
            ["Diamkan asal layanan lancar", false, "Belum tepat. pelanggaran berlanjut"],
          ],
          ["Pemroses tak boleh punya tujuan sendiri.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Processor hanya memproses atas instruksi controller; memakai data untuk tujuan sendiri mengubah peran dan melanggar perjanjian pemrosesan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Processor vendor yang memakai data",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Perjanjian pemrosesan", terima: ["Tujuan, keamanan, sub-processor, penghapusan diatur"], opsi: ["Tujuan, keamanan, sub-processor, penghapusan diatur", "Diam soal pemakaian data"] },
            { label: "Pemakaian sendiri", terima: ["Dihentikan dan ditindaklanjuti"], opsi: ["Dihentikan dan ditindaklanjuti", "Diizinkan diam-diam"] },
          ],
          "Perjanjian pemrosesan: {0}. Pemakaian sendiri: {1}.",
          ["Pemroses tak boleh punya tujuan sendiri.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Processor hanya memproses atas instruksi controller; memakai data untuk tujuan sendiri mengubah peran dan melanggar perjanjian pemrosesan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Processor hanya memproses atas instruksi controller; memakai data untuk tujuan sendiri mengubah peran dan melanggar perjanjian pemrosesan.",
      ["Processor ikut instruksi", "Kontrak mengatur rantai", "Tujuan sendiri dilarang"]
    ),
    sesi(
      "Data transfer lintas negara",
      "Perusahaan Indonesia memakai analitik dan dukungan vendor luar negeri yang mengakses data pelanggan. Aliran lintas negara ini belum dipetakan dan dasar transfernya belum dinilai.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Data transfer lintas negara",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Vendor dan aliran data bisa diinventarisasi", "pemetaan mungkin"],
            ["Akses dukungan luar negeri belum dipetakan", "transfer tak disadari"],
            ["Dasar transfer belum dinilai", "landasan hukum kosong"],
            ["Enkripsi transmisi aktif", "pengaman teknis sebagian ada"],
            ["Analitik global mengirim data pelanggan", "aliran keluar tak terkendali"],
          ],
          [1, 2, 4],
          ["Aliran tersembunyi tetap transfer.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Transfer data pribadi lintas negara butuh pemetaan aliran, dasar yang sah, dan pengaman; kepatuhan satu rezim tidak otomatis memenuhi rezim lain.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Data transfer lintas negara",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Petakan semua aliran lintas negara, nilai dasar dan pengamannya, dan batasi data yang dikirim seminimal perlu", true, "Benar. Transfer data pribadi lintas negara butuh pemetaan aliran, dasar yang sah, dan pengaman; kepatuhan satu rezim tidak otomatis memenuhi rezim lain."],
            ["Anggap akses dukungan bukan transfer", false, "Belum tepat. aliran nyata diabaikan"],
            ["Kirim semua data demi analitik lengkap", false, "Belum tepat. minimisasi dilanggar"],
          ],
          ["Aliran tersembunyi tetap transfer.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Transfer data pribadi lintas negara butuh pemetaan aliran, dasar yang sah, dan pengaman; kepatuhan satu rezim tidak otomatis memenuhi rezim lain.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Data transfer lintas negara",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pemetaan transfer", terima: ["Semua aliran termasuk vendor dipetakan"], opsi: ["Semua aliran termasuk vendor dipetakan", "Hanya transfer yang disadari"] },
            { label: "Pengaman", terima: ["Kontraktual dan teknis dinilai kecukupannya"], opsi: ["Kontraktual dan teknis dinilai kecukupannya", "Tanpa pengaman"] },
          ],
          "Pemetaan transfer: {0}. Pengaman: {1}.",
          ["Aliran tersembunyi tetap transfer.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Transfer data pribadi lintas negara butuh pemetaan aliran, dasar yang sah, dan pengaman; kepatuhan satu rezim tidak otomatis memenuhi rezim lain.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Transfer data pribadi lintas negara butuh pemetaan aliran, dasar yang sah, dan pengaman; kepatuhan satu rezim tidak otomatis memenuhi rezim lain.",
      ["Petakan aliran tersembunyi", "Dasar dan pengaman dinilai", "Minimisasi data terkirim"]
    ),
    sesi(
      "Breach 72 jam yang berdetak",
      "Kebocoran data pelanggan diketahui Senin pagi, tetapi tim menunggu investigasi tuntas sebelum memberi tahu siapa pun. Hari Kamis belum ada notifikasi.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Breach 72 jam yang berdetak",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Notifikasi menunggu investigasi tuntas", "tenggat 72 jam terlewat"],
            ["Sudah tiga hari tanpa pemberitahuan", "kewajiban dilanggar"],
            ["Waktu diketahui tercatat", "titik awal tenggat jelas"],
            ["Fakta awal belum dicatat rapi", "notifikasi sulit disusun"],
            ["Tim hukum dan DPO bisa dilibatkan", "penilaian kewajiban tersedia"],
          ],
          [0, 1, 3],
          ["Jam breach mulai saat tahu.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Notifikasi breach wajib paling lambat 72 jam sejak diketahui; jam berdetak saat mengetahui, bukan saat investigasi selesai, dan notifikasi bertahap dimungkinkan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Breach 72 jam yang berdetak",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Notifikasikan otoritas dalam 72 jam dengan fakta yang diketahui, lanjutkan investigasi, dan beri tahu subjek data bila berisiko tinggi", true, "Benar. Notifikasi breach wajib paling lambat 72 jam sejak diketahui; jam berdetak saat mengetahui, bukan saat investigasi selesai, dan notifikasi bertahap dimungkinkan."],
            ["Tunggu semua fakta lengkap berminggu-minggu", false, "Belum tepat. tenggat hukum lewat"],
            ["Sembunyikan kebocoran dari semua pihak", false, "Belum tepat. pelanggaran dan kepercayaan runtuh"],
          ],
          ["Jam breach mulai saat tahu.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Notifikasi breach wajib paling lambat 72 jam sejak diketahui; jam berdetak saat mengetahui, bukan saat investigasi selesai, dan notifikasi bertahap dimungkinkan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Breach 72 jam yang berdetak",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Notifikasi breach", terima: ["Dalam 72 jam sejak diketahui, bertahap bila perlu"], opsi: ["Dalam 72 jam sejak diketahui, bertahap bila perlu", "Setelah investigasi tuntas"] },
            { label: "Subjek data", terima: ["Diberi tahu bila risiko tinggi"], opsi: ["Diberi tahu bila risiko tinggi", "Tidak pernah diberi tahu"] },
          ],
          "Notifikasi breach: {0}. Subjek data: {1}.",
          ["Jam breach mulai saat tahu.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Notifikasi breach wajib paling lambat 72 jam sejak diketahui; jam berdetak saat mengetahui, bukan saat investigasi selesai, dan notifikasi bertahap dimungkinkan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Notifikasi breach wajib paling lambat 72 jam sejak diketahui; jam berdetak saat mengetahui, bukan saat investigasi selesai, dan notifikasi bertahap dimungkinkan.",
      ["72 jam sejak tahu", "Notifikasi bertahap boleh", "Catat fakta awal"]
    ),
    sesi(
      "Records of processing yang kosong",
      "Perusahaan tidak punya catatan aktivitas pemrosesan. Saat pelanggan bertanya data apa yang disimpan dan untuk apa, tidak ada yang bisa menjawab pasti.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Records of processing yang kosong",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Tidak ada catatan aktivitas pemrosesan", "inventaris data kosong"],
            ["Sistem utama perusahaan terinventarisasi", "titik mulai pemetaan ada"],
            ["Tujuan dan retensi tiap data tak jelas", "pemrosesan tanpa peta"],
            ["Pemilik tiap proses bisnis dikenal", "sumber keterangan jelas"],
            ["Penerima data tidak tercatat", "aliran tak diketahui"],
          ],
          [0, 2, 4],
          ["Tanpa catatan, perusahaan tak tahu datanya.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Catatan pemrosesan memuat tujuan, kategori data, penerima, transfer, retensi, dan pengaman; ia tulang punggung hak subjek dan notifikasi breach.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Records of processing yang kosong",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Susun catatan pemrosesan per aktivitas bersama pemilik proses dan perbarui tiap ada pemrosesan baru", true, "Benar. Catatan pemrosesan memuat tujuan, kategori data, penerima, transfer, retensi, dan pengaman; ia tulang punggung hak subjek dan notifikasi breach."],
            ["Buat catatan sekali dari tebakan", false, "Belum tepat. catatan tidak akurat menyesatkan"],
            ["Tunggu diminta regulator", false, "Belum tepat. kewajiban dan hak subjek gagal"],
          ],
          ["Tanpa catatan, perusahaan tak tahu datanya.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Catatan pemrosesan memuat tujuan, kategori data, penerima, transfer, retensi, dan pengaman; ia tulang punggung hak subjek dan notifikasi breach.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Records of processing yang kosong",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Isi catatan", terima: ["Tujuan, kategori, penerima, retensi, pengaman"], opsi: ["Tujuan, kategori, penerima, retensi, pengaman", "Nama sistem saja"] },
            { label: "Pemeliharaan", terima: ["Diperbarui tiap pemrosesan berubah"], opsi: ["Diperbarui tiap pemrosesan berubah", "Sekali buat selamanya"] },
          ],
          "Isi catatan: {0}. Pemeliharaan: {1}.",
          ["Tanpa catatan, perusahaan tak tahu datanya.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Catatan pemrosesan memuat tujuan, kategori data, penerima, transfer, retensi, dan pengaman; ia tulang punggung hak subjek dan notifikasi breach.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Catatan pemrosesan memuat tujuan, kategori data, penerima, transfer, retensi, dan pengaman; ia tulang punggung hak subjek dan notifikasi breach.",
      ["Catatan tulang punggung kepatuhan", "Per aktivitas pemrosesan", "Diperbarui terus"]
    ),
    sesi(
      "DPO yang tidak independen",
      "Pejabat pelindungan data perusahaan juga kepala pemasaran yang menentukan pemakaian data pelanggan. Ia menilai kepatuhan keputusannya sendiri.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: DPO yang tidak independen",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Peran DPO sudah ditunjuk", "fungsi dikenal organisasi"],
            ["DPO merangkap penentu pemakaian data", "konflik kepentingan nyata"],
            ["Ia menilai keputusan sendiri", "pengawasan tidak independen"],
            ["Manajemen mendukung kepatuhan", "perbaikan peran mungkin"],
            ["Kontak subjek data tidak jelas", "hak sulit dijalankan"],
          ],
          [1, 2, 4],
          ["Pengawas tak boleh menilai dirinya.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "DPO mengawasi kepatuhan secara independen dan menjadi kontak otoritas serta subjek data; konflik kepentingan merusak fungsi itu.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: DPO yang tidak independen",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Pisahkan peran DPO dari penentu pemrosesan, jamin independensi dan aksesnya, dan umumkan kontaknya ke subjek data", true, "Benar. DPO mengawasi kepatuhan secara independen dan menjadi kontak otoritas serta subjek data; konflik kepentingan merusak fungsi itu."],
            ["Biarkan rangkap demi efisiensi", false, "Belum tepat. pengawasan kehilangan makna"],
            ["Hapus peran DPO sekalian", false, "Belum tepat. kewajiban dan kontak hilang"],
          ],
          ["Pengawas tak boleh menilai dirinya.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "DPO mengawasi kepatuhan secara independen dan menjadi kontak otoritas serta subjek data; konflik kepentingan merusak fungsi itu.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan DPO yang tidak independen",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Independensi DPO", terima: ["Bebas konflik, akses ke pimpinan"], opsi: ["Bebas konflik, akses ke pimpinan", "Menilai keputusan sendiri"] },
            { label: "Kontak DPO", terima: ["Diumumkan ke subjek dan otoritas"], opsi: ["Diumumkan ke subjek dan otoritas", "Dirahasiakan"] },
          ],
          "Independensi DPO: {0}. Kontak DPO: {1}.",
          ["Pengawas tak boleh menilai dirinya.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "DPO mengawasi kepatuhan secara independen dan menjadi kontak otoritas serta subjek data; konflik kepentingan merusak fungsi itu.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "DPO mengawasi kepatuhan secara independen dan menjadi kontak otoritas serta subjek data; konflik kepentingan merusak fungsi itu.",
      ["DPO independen wajib", "Konflik kepentingan dihindari", "Kontak DPO terbuka"]
    ),
  ],
}
