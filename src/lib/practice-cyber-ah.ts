import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai, urut } from "./practice-build"

/* Praktik Keamanan Siber course 67-68 (16 lesson): ICS dan OT Security dan AI dan LLM Security. Defensif, keselamatan proses diutamakan. */

export const PRACTICE_CYBER_AH: Record<number, PracticeSession[]> = {
  67: [
    sesi(
      "Model Purdue pabrik Karawang",
      "Pabrik Karawang menghubungkan jaringan kantor langsung ke jaringan kontrol produksi agar laporan cepat. Tidak ada zona demiliterisasi di antaranya.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Model Purdue pabrik Karawang",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Kantor terhubung langsung ke jaringan kontrol", "tidak ada pemisahan lapisan Purdue"],
            ["Tidak ada DMZ industri", "jalur serangan kantor ke proses terbuka"],
            ["PLC di lapisan kontrol terpisah ruangan", "penempatan fisik rapi"],
            ["Server historian di jaringan kontrol diakses kantor langsung", "data proses ditarik tanpa perantara"],
            ["Sensor dan aktuator di lapisan proses", "lapisan bawah sesuai model"],
          ],
          [0, 1, 3],
          ["Jangan hubungkan kantor ke proses langsung.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Purdue model mengorganisasi jaringan industri berlapis dengan DMZ di tengah agar kompromi bisnis tidak langsung menyentuh proses fisik.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Model Purdue pabrik Karawang",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Terapkan lapisan Purdue dengan DMZ industri: historian direplikasi ke DMZ, kantor tidak menyentuh jaringan kontrol langsung", true, "Benar. Purdue model mengorganisasi jaringan industri berlapis dengan DMZ di tengah agar kompromi bisnis tidak langsung menyentuh proses fisik."],
            ["Tambah password di PLC saja", false, "Belum tepat. Arsitektur datar tetap menghubungkan kantor ke proses"],
            ["Putus semua laporan produksi", false, "Belum tepat. Data bisa direplikasi aman lewat DMZ tanpa akses langsung"],
          ],
          ["Jangan hubungkan kantor ke proses langsung.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Purdue model mengorganisasi jaringan industri berlapis dengan DMZ di tengah agar kompromi bisnis tidak langsung menyentuh proses fisik.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Model Purdue pabrik Karawang",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Arsitektur", terima: ["Lapisan Purdue dengan DMZ industri di tengah"], opsi: ["Lapisan Purdue dengan DMZ industri di tengah", "Jaringan datar kantor ke kontrol"] },
            { label: "Akses data", terima: ["Replikasi historian ke DMZ untuk kantor"], opsi: ["Replikasi historian ke DMZ untuk kantor", "Kantor menarik langsung dari kontrol"] },
          ],
          "Arsitektur: {0}. Akses data: {1}.",
          ["Jangan hubungkan kantor ke proses langsung.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Purdue model mengorganisasi jaringan industri berlapis dengan DMZ di tengah agar kompromi bisnis tidak langsung menyentuh proses fisik.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Purdue model mengorganisasi jaringan industri berlapis dengan DMZ di tengah agar kompromi bisnis tidak langsung menyentuh proses fisik.",
      ["Lapisan Purdue terpisah", "DMZ industri di tengah", "Replikasi data, bukan akses langsung"]
    ),
    sesi(
      "PLC logika katup tekanan",
      "PLC mengendalikan katup berdasarkan sensor tekanan. Program logikanya bisa diubah dari workstation engineering mana pun di jaringan pabrik tanpa autentikasi.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: PLC logika katup tekanan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Logika PLC bisa diubah tanpa autentikasi", "siapa pun di jaringan bisa mengubah proses"],
            ["Workstation engineering tidak dibatasi", "titik ubah program terlalu luas"],
            ["Sensor tekanan terbaca PLC berkala", "fungsi kontrol normal"],
            ["Tidak ada cadangan program logika terverifikasi", "pemulihan perubahan jahat sulit"],
            ["Katup punya batas fisik pengaman", "lapisan keselamatan mekanis ada"],
          ],
          [0, 1, 3],
          ["Mengubah logika berarti mengubah proses.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "PLC menjalankan logika proses fisik; siapa yang boleh mengubah logikanya adalah kontrol keamanan sekaligus keselamatan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: PLC logika katup tekanan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Batasi perubahan logika ke workstation engineering terautentikasi, cadangkan program terverifikasi, pantau perubahan", true, "Benar. PLC menjalankan logika proses fisik; siapa yang boleh mengubah logikanya adalah kontrol keamanan sekaligus keselamatan."],
            ["Biarkan agar maintenance cepat", false, "Belum tepat. Kecepatan tidak sebanding risiko proses diubah pihak asing"],
            ["Matikan PLC saat tidak diawasi", false, "Belum tepat. Proses produksi dan keselamatan justru terganggu"],
          ],
          ["Mengubah logika berarti mengubah proses.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "PLC menjalankan logika proses fisik; siapa yang boleh mengubah logikanya adalah kontrol keamanan sekaligus keselamatan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan PLC logika katup tekanan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Perubahan logika", terima: ["Hanya workstation engineering terautentikasi dan tercatat"], opsi: ["Hanya workstation engineering terautentikasi dan tercatat", "Dari komputer mana pun di pabrik"] },
            { label: "Cadangan program", terima: ["Versi terverifikasi tersimpan dan bisa dipulihkan"], opsi: ["Versi terverifikasi tersimpan dan bisa dipulihkan", "Tanpa cadangan program"] },
          ],
          "Perubahan logika: {0}. Cadangan program: {1}.",
          ["Mengubah logika berarti mengubah proses.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "PLC menjalankan logika proses fisik; siapa yang boleh mengubah logikanya adalah kontrol keamanan sekaligus keselamatan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "PLC menjalankan logika proses fisik; siapa yang boleh mengubah logikanya adalah kontrol keamanan sekaligus keselamatan.",
      ["Batasi workstation engineering", "Autentikasi perubahan logika", "Cadangan program terverifikasi"]
    ),
    sesi(
      "SCADA pengawasan tersebar",
      "Operator SCADA perusahaan air memantau pompa dari banyak lokasi. Satu akun operator bersama dipakai semua shift dan bisa mengendalikan pompa dari jaringan kantor.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: SCADA pengawasan tersebar",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Akun operator bersama semua shift", "tindakan tidak bisa diatribusikan"],
            ["Kendali pompa bisa dari jaringan kantor", "jalur kendali terlalu luas"],
            ["Data pompa terkumpul terpusat", "fungsi pengawasan SCADA berjalan"],
            ["Alarm level air tampil ke operator", "pemantauan proses bekerja"],
            ["Tidak ada catatan siapa mengubah setpoint", "audit kendali hilang"],
          ],
          [0, 1, 4],
          ["Kendali terpusat butuh atribusi jelas.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "SCADA memberi pengawasan dan kendali terpusat; akun per orang dan jalur kendali terbatas menjaga siapa boleh mengubah proses.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: SCADA pengawasan tersebar",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Akun operator per orang, kendali hanya dari jaringan kontrol, dan audit setiap perubahan setpoint", true, "Benar. SCADA memberi pengawasan dan kendali terpusat; akun per orang dan jalur kendali terbatas menjaga siapa boleh mengubah proses."],
            ["Pertahankan akun bersama agar shift mudah", false, "Belum tepat. Kemudahan mengorbankan atribusi dan akuntabilitas kendali"],
            ["Matikan pengawasan terpusat", false, "Belum tepat. Operator kehilangan pandangan proses tersebar"],
          ],
          ["Kendali terpusat butuh atribusi jelas.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "SCADA memberi pengawasan dan kendali terpusat; akun per orang dan jalur kendali terbatas menjaga siapa boleh mengubah proses.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan SCADA pengawasan tersebar",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Akun operator", terima: ["Per orang dengan peran sesuai tugas"], opsi: ["Per orang dengan peran sesuai tugas", "Satu akun bersama semua shift"] },
            { label: "Jalur kendali", terima: ["Hanya dari jaringan kontrol terpisah"], opsi: ["Hanya dari jaringan kontrol terpisah", "Dari jaringan kantor mana pun"] },
          ],
          "Akun operator: {0}. Jalur kendali: {1}.",
          ["Kendali terpusat butuh atribusi jelas.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "SCADA memberi pengawasan dan kendali terpusat; akun per orang dan jalur kendali terbatas menjaga siapa boleh mengubah proses.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "SCADA memberi pengawasan dan kendali terpusat; akun per orang dan jalur kendali terbatas menjaga siapa boleh mengubah proses.",
      ["Akun per operator", "Kendali dari jaringan kontrol", "Audit perubahan setpoint"]
    ),
    sesi(
      "Keselamatan di atas kerahasiaan OT",
      "Tim IT mengusulkan enkripsi dan pemindaian aktif agresif ke perangkat OT tua yang rapuh. Perangkat itu mengendalikan proses bertekanan tinggi.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Keselamatan di atas kerahasiaan OT",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Pemindaian aktif ke perangkat OT rapuh", "bisa membuat perangkat berhenti"],
            ["Proses bertekanan tinggi bergantung perangkat itu", "gangguan berdampak fisik"],
            ["Usulan mengutamakan kerahasiaan data", "prioritas OT terbalik"],
            ["Pemantauan pasif tersedia sebagai alternatif", "visibilitas tanpa mengganggu"],
            ["Analisis keselamatan proses terdokumentasi", "bahan keputusan tersedia"],
          ],
          [0, 1, 2],
          ["Jangan sampai kontrol keamanan membahayakan proses.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Di OT urutan prioritas terbalik: keselamatan dan ketersediaan proses di atas kerahasiaan, kontrol dipilih yang tidak mengganggu fisik.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Keselamatan di atas kerahasiaan OT",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Prioritaskan keselamatan dan ketersediaan proses: pemantauan pasif, uji perubahan di lab, libatkan insinyur proses", true, "Benar. Di OT urutan prioritas terbalik: keselamatan dan ketersediaan proses di atas kerahasiaan, kontrol dipilih yang tidak mengganggu fisik."],
            ["Jalankan pemindaian aktif seperti di IT", false, "Belum tepat. Perangkat OT rapuh bisa tumbang dan membahayakan proses"],
            ["Abaikan keamanan OT sepenuhnya", false, "Belum tepat. Keselamatan bukan alasan tanpa kontrol, caranya yang disesuaikan"],
          ],
          ["Jangan sampai kontrol keamanan membahayakan proses.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Di OT urutan prioritas terbalik: keselamatan dan ketersediaan proses di atas kerahasiaan, kontrol dipilih yang tidak mengganggu fisik.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Keselamatan di atas kerahasiaan OT",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Prioritas OT", terima: ["Keselamatan manusia dan proses di atas kerahasiaan"], opsi: ["Keselamatan manusia dan proses di atas kerahasiaan", "Kerahasiaan data paling utama"] },
            { label: "Cara kontrol", terima: ["Pasif dan teruji di lab sebelum produksi"], opsi: ["Pasif dan teruji di lab sebelum produksi", "Aktif agresif langsung ke produksi"] },
          ],
          "Prioritas OT: {0}. Cara kontrol: {1}.",
          ["Jangan sampai kontrol keamanan membahayakan proses.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Di OT urutan prioritas terbalik: keselamatan dan ketersediaan proses di atas kerahasiaan, kontrol dipilih yang tidak mengganggu fisik.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Di OT urutan prioritas terbalik: keselamatan dan ketersediaan proses di atas kerahasiaan, kontrol dipilih yang tidak mengganggu fisik.",
      ["Keselamatan paling atas", "Pemantauan pasif", "Uji di lab dulu"]
    ),
    sesi(
      "Segmentasi zona OT",
      "Jaringan pabrik semen satu segmen besar: kantor, historian, HMI, dan PLC saling bisa menjangkau. Satu laptop kantor terinfeksi bisa memindai seluruh jaringan kontrol.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Segmentasi zona OT",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Satu segmen untuk kantor sampai PLC", "kompromi menyebar bebas"],
            ["Laptop kantor bisa memindai jaringan kontrol", "jalur lateral terbuka"],
            ["Zona per lini produksi direncanakan", "arah segmentasi benar"],
            ["Aturan antar-zona belum didefinisikan", "jalur sah belum dipetakan"],
            ["Inventaris aset OT tersedia", "bahan segmentasi lengkap"],
          ],
          [0, 1, 3],
          ["Batasi penyebaran sebelum terjadi.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Segmentation OT membatasi penyebaran kompromi antar-zona dengan jalur terkendali sesuai kebutuhan proses.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Segmentasi zona OT",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Bagi jaringan menjadi zona per fungsi dan lini, jalur antar-zona hanya yang dibutuhkan dan terpantau", true, "Benar. Segmentation OT membatasi penyebaran kompromi antar-zona dengan jalur terkendali sesuai kebutuhan proses."],
            ["Tambah antivirus di semua laptop saja", false, "Belum tepat. Segmentasi tetap dibutuhkan membatasi penyebaran"],
            ["Putus total antar lini tanpa jalur data", false, "Belum tepat. Produksi butuh jalur sah yang terkendali, bukan putus membabi buta"],
          ],
          ["Batasi penyebaran sebelum terjadi.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Segmentation OT membatasi penyebaran kompromi antar-zona dengan jalur terkendali sesuai kebutuhan proses.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Segmentasi zona OT",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pembagian zona", terima: ["Per fungsi dan lini produksi dengan jalur terkendali"], opsi: ["Per fungsi dan lini produksi dengan jalur terkendali", "Satu segmen besar untuk semua"] },
            { label: "Aturan antar-zona", terima: ["Hanya lalu lintas yang dibutuhkan, terpantau"], opsi: ["Hanya lalu lintas yang dibutuhkan, terpantau", "Semua lalu lintas antar-zona bebas"] },
          ],
          "Pembagian zona: {0}. Aturan antar-zona: {1}.",
          ["Batasi penyebaran sebelum terjadi.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Segmentation OT membatasi penyebaran kompromi antar-zona dengan jalur terkendali sesuai kebutuhan proses.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Segmentation OT membatasi penyebaran kompromi antar-zona dengan jalur terkendali sesuai kebutuhan proses.",
      ["Zona per fungsi", "Jalur antar-zona minimal", "Pantau lalu lintas antar-zona"]
    ),
    sesi(
      "Modbus tanpa autentikasi",
      "PLC lama memakai Modbus TCP untuk membaca dan menulis register. Protokol itu tanpa autentikasi dan bisa dijangkau dari segmen yang luas.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Modbus tanpa autentikasi",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Modbus tanpa autentikasi dan enkripsi", "siapa pun yang menjangkau bisa menulis register"],
            ["Register tulis bisa dijangkau segmen luas", "paparan kendali proses"],
            ["Pembacaan register sensor berjalan normal", "fungsi protokol bekerja"],
            ["Gateway pembatas fungsi belum ada", "tulis dan baca tidak dibedakan"],
            ["PLC tidak mendukung protokol aman baru", "kompensasi jaringan diperlukan"],
          ],
          [0, 1, 3, 4],
          ["Protokol tua butuh kompensasi jaringan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Modbus dirancang era jaringan tertutup tanpa autentikasi; segmentasi dan gateway adalah kompensasi yang membatasi siapa bisa menulis register.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Modbus tanpa autentikasi",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Kompensasi dengan segmentasi ketat dan gateway yang membatasi fungsi tulis hanya dari HMI sah", true, "Benar. Modbus dirancang era jaringan tertutup tanpa autentikasi; segmentasi dan gateway adalah kompensasi yang membatasi siapa bisa menulis register."],
            ["Tambah password di aplikasi HMI saja", false, "Belum tepat. Modbus di bawahnya tetap bisa ditulis siapa pun yang menjangkau"],
            ["Ganti semua PLC sekaligus minggu ini", false, "Belum tepat. Penggantian OT butuh perencanaan keselamatan dan downtime"],
          ],
          ["Protokol tua butuh kompensasi jaringan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Modbus dirancang era jaringan tertutup tanpa autentikasi; segmentasi dan gateway adalah kompensasi yang membatasi siapa bisa menulis register.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Modbus tanpa autentikasi",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Kompensasi", terima: ["Segmentasi dan gateway pembatas fungsi Modbus"], opsi: ["Segmentasi dan gateway pembatas fungsi Modbus", "Mengandalkan password aplikasi saja"] },
            { label: "Fungsi tulis", terima: ["Hanya dari HMI sah yang terdaftar"], opsi: ["Hanya dari HMI sah yang terdaftar", "Dari segmen mana pun yang menjangkau"] },
          ],
          "Kompensasi: {0}. Fungsi tulis: {1}.",
          ["Protokol tua butuh kompensasi jaringan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Modbus dirancang era jaringan tertutup tanpa autentikasi; segmentasi dan gateway adalah kompensasi yang membatasi siapa bisa menulis register.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Modbus dirancang era jaringan tertutup tanpa autentikasi; segmentasi dan gateway adalah kompensasi yang membatasi siapa bisa menulis register.",
      ["Modbus tanpa autentikasi", "Gateway batasi fungsi tulis", "Segmentasi ketat"]
    ),
    sesi(
      "Akses jarak jauh vendor OT",
      "Vendor mesin mengakses jaringan kontrol pabrik lewat VPN bersama yang selalu menyala dengan akun bersama. Akses tidak pernah ditinjau dan sesi tidak dicatat.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Akses jarak jauh vendor OT",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["VPN vendor selalu menyala", "jalur masuk permanen ke kontrol"],
            ["Akun vendor bersama", "tindakan tidak teratribusi"],
            ["Sesi vendor tidak dicatat", "tidak ada audit akses"],
            ["Vendor memang butuh maintenance berkala", "kebutuhan sah yang harus difasilitasi aman"],
            ["Jump host di DMZ tersedia", "titik masuk terkendali bisa dipakai"],
          ],
          [0, 1, 2],
          ["Jalur vendor jangan permanen.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Remote access OT adalah jalur serangan yang sering disalahgunakan; akses vendor harus sementara, teratribusi, dan terpantau.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Akses jarak jauh vendor OT",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Akses vendor per permintaan berbatas waktu lewat jump host DMZ, akun per orang, sesi tercatat dan ditinjau", true, "Benar. Remote access OT adalah jalur serangan yang sering disalahgunakan; akses vendor harus sementara, teratribusi, dan terpantau."],
            ["Putus akses vendor selamanya", false, "Belum tepat. Maintenance sah tetap dibutuhkan, jalurnya yang diamankan"],
            ["Biarkan VPN selalu menyala agar cepat", false, "Belum tepat. Jalur permanen adalah jalur serangan favorit"],
          ],
          ["Jalur vendor jangan permanen.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Remote access OT adalah jalur serangan yang sering disalahgunakan; akses vendor harus sementara, teratribusi, dan terpantau.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Akses jarak jauh vendor OT",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Model akses", terima: ["Per permintaan, berbatas waktu, disetujui operator"], opsi: ["Per permintaan, berbatas waktu, disetujui operator", "VPN bersama selalu menyala"] },
            { label: "Pengawasan sesi", terima: ["Tercatat dan ditinjau setelah maintenance"], opsi: ["Tercatat dan ditinjau setelah maintenance", "Tanpa catatan sesi"] },
          ],
          "Model akses: {0}. Pengawasan sesi: {1}.",
          ["Jalur vendor jangan permanen.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Remote access OT adalah jalur serangan yang sering disalahgunakan; akses vendor harus sementara, teratribusi, dan terpantau.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Remote access OT adalah jalur serangan yang sering disalahgunakan; akses vendor harus sementara, teratribusi, dan terpantau.",
      ["Akses berbatas waktu", "Akun per orang vendor", "Sesi tercatat ditinjau"]
    ),
    sesi(
      "Pemantauan pasif OT",
      "Pabrik ingin visibilitas aset dan lalu lintas OT tanpa mengganggu proses. Tim IT mengusulkan pemindaian aktif mingguan ke semua perangkat kontrol.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Pemantauan pasif OT",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Pemindaian aktif ke perangkat kontrol rapuh", "risiko gangguan proses"],
            ["Aset OT belum terinventaris dari lalu lintas", "visibilitas belum ada"],
            ["SPAN port untuk pemantauan pasif tersedia", "sarana aman tersedia"],
            ["Perilaku asing di jaringan OT belum terdeteksi", "tidak ada pemantauan berjalan"],
            ["Baseline komunikasi PLC-HMI bisa dipelajari pasif", "pola normal bisa dibangun aman"],
          ],
          [0, 1, 3],
          ["Lihat tanpa menyentuh.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "OT monitoring pasif memberi visibilitas dan deteksi tanpa mengganggu proses yang rapuh terhadap pemindaian aktif.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Pemantauan pasif OT",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Pemantauan pasif lewat SPAN atau tap: inventaris aset, baseline komunikasi, deteksi perilaku asing tanpa menyentuh perangkat", true, "Benar. OT monitoring pasif memberi visibilitas dan deteksi tanpa mengganggu proses yang rapuh terhadap pemindaian aktif."],
            ["Pemindaian aktif mingguan seperti IT", false, "Belum tepat. Perangkat OT rapuh bisa terganggu pemindaian"],
            ["Tidak usah memantau OT", false, "Belum tepat. Buta terhadap aset dan perilaku asing di jaringan kontrol"],
          ],
          ["Lihat tanpa menyentuh.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "OT monitoring pasif memberi visibilitas dan deteksi tanpa mengganggu proses yang rapuh terhadap pemindaian aktif.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Pemantauan pasif OT",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Cara memantau", terima: ["Pasif dari salinan lalu lintas"], opsi: ["Pasif dari salinan lalu lintas", "Aktif memindai perangkat produksi"] },
            { label: "Hasil pemantauan", terima: ["Inventaris, baseline, dan alert perilaku asing"], opsi: ["Inventaris, baseline, dan alert perilaku asing", "Daftar IP saja tanpa perilaku"] },
          ],
          "Cara memantau: {0}. Hasil pemantauan: {1}.",
          ["Lihat tanpa menyentuh.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "OT monitoring pasif memberi visibilitas dan deteksi tanpa mengganggu proses yang rapuh terhadap pemindaian aktif.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "OT monitoring pasif memberi visibilitas dan deteksi tanpa mengganggu proses yang rapuh terhadap pemindaian aktif.",
      ["Pasif, bukan memindai aktif", "Inventaris dari lalu lintas", "Baseline komunikasi proses"]
    ),
  ],
  68: [
    sesi(
      "Prompt injection chatbot bank",
      "Chatbot layanan bank membaca dokumen nasabah yang diunggah. Dokumen berisi instruksi tersembunyi menyuruh model mengabaikan aturan dan membocorkan instruksi sistem.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        urut(
          "Urutkan: menangani prompt injection",
          "Urutkan lapisan pertahanan chatbot yang membaca dokumen unggahan nasabah.",
          ["Pisahkan instruksi sistem dari isi dokumen sebagai data", "Saring masukan dokumen dari instruksi tersembunyi", "Batasi alat dan data yang bisa dijangkau model", "Saring keluaran sebelum tampil ke nasabah", "Uji kasus injeksi berkala dan perbaiki temuan"],
          ["Mulai dari pemisahan instruksi dan data.", "Penyaringan keluaran dan pengujian menutup rangkaian."],
          "Pertahanan injeksi berlapis dari pemisahan instruksi sampai pengujian berkala.",
          "Urutan lapisan pertahanan tersusun."
        ),
        pilih(
          "Keputusan: Prompt injection chatbot bank",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Perlakukan isi dokumen sebagai data tidak tepercaya, pisahkan instruksi sistem, saring keluaran, dan uji injeksi berkala", true, "Benar. Prompt injection membuat model mengikuti instruksi penyerang dari masukan; pertahanan berlapis memperlakukan masukan sebagai data dan menyaring keluaran."],
            ["Larangan di prompt saja agar model patuh", false, "Belum tepat. Prompt injection justru menyerang kepatuhan prompt itu sendiri"],
            ["Matikan fitur baca dokumen", false, "Belum tepat. Fungsi sah bisa dipertahankan dengan kontrol berlapis"],
          ],
          ["Jangan percaya instruksi dari data.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Prompt injection membuat model mengikuti instruksi penyerang dari masukan; pertahanan berlapis memperlakukan masukan sebagai data dan menyaring keluaran.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Prompt injection chatbot bank",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Perlakuan dokumen", terima: ["Data tidak tepercaya, bukan instruksi"], opsi: ["Data tidak tepercaya, bukan instruksi", "Instruksi dokumen diikuti model"] },
            { label: "Pertahanan", terima: ["Pemisahan instruksi, penyaringan keluaran, uji injeksi"], opsi: ["Pemisahan instruksi, penyaringan keluaran, uji injeksi", "Larangan tertulis di prompt saja"] },
          ],
          "Perlakuan dokumen: {0}. Pertahanan: {1}.",
          ["Jangan percaya instruksi dari data.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Prompt injection membuat model mengikuti instruksi penyerang dari masukan; pertahanan berlapis memperlakukan masukan sebagai data dan menyaring keluaran.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Prompt injection membuat model mengikuti instruksi penyerang dari masukan; pertahanan berlapis memperlakukan masukan sebagai data dan menyaring keluaran.",
      ["Masukan adalah data", "Pisahkan instruksi sistem", "Saring dan uji keluaran"]
    ),
    sesi(
      "Kebocoran data lewat LLM",
      "Asisten internal perusahaan dimuat konteks berisi data gaji semua karyawan untuk menjawab pertanyaan umum HR. Karyawan biasa berhasil memancing model menyebut gaji direksi.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Kebocoran data lewat LLM",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Konteks memuat gaji semua karyawan", "data sensitif berlebihan di konteks"],
            ["Karyawan biasa bisa memancing data direksi", "otorisasi data tidak ditegakkan"],
            ["Model menjawab pertanyaan HR umum dengan benar", "fungsi sah berjalan"],
            ["Tidak ada penyaringan data sensitif di keluaran", "kebocoran tidak tertahan"],
            ["Akses asisten untuk semua karyawan", "jangkauan paparan luas"],
          ],
          [0, 1, 3, 4],
          ["Yang tidak dimuat tidak bisa bocor.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Data leakage LLM dicegah dengan membatasi konteks sesuai hak akses dan menyaring keluaran, bukan sekadar melarang model.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Kebocoran data lewat LLM",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Batasi konteks per hak akses pengguna, jangan muat data sensitif yang tidak dibutuhkan, saring keluaran", true, "Benar. Data leakage LLM dicegah dengan membatasi konteks sesuai hak akses dan menyaring keluaran, bukan sekadar melarang model."],
            ["Perintahkan model jangan menyebut gaji", false, "Belum tepat. Instruksi prompt bisa dipancing, data di konteks tetap bocor"],
            ["Matikan asisten HR sepenuhnya", false, "Belum tepat. Fungsi sah bisa jalan dengan konteks terbatas hak akses"],
          ],
          ["Yang tidak dimuat tidak bisa bocor.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Data leakage LLM dicegah dengan membatasi konteks sesuai hak akses dan menyaring keluaran, bukan sekadar melarang model.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Kebocoran data lewat LLM",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Konteks model", terima: ["Hanya data yang berhak dilihat pengguna penanya"], opsi: ["Hanya data yang berhak dilihat pengguna penanya", "Seluruh data dimuat untuk semua"] },
            { label: "Keluaran", terima: ["Disaring data sensitif sebelum tampil"], opsi: ["Disaring data sensitif sebelum tampil", "Langsung tampil apa adanya"] },
          ],
          "Konteks model: {0}. Keluaran: {1}.",
          ["Yang tidak dimuat tidak bisa bocor.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Data leakage LLM dicegah dengan membatasi konteks sesuai hak akses dan menyaring keluaran, bukan sekadar melarang model.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Data leakage LLM dicegah dengan membatasi konteks sesuai hak akses dan menyaring keluaran, bukan sekadar melarang model.",
      ["Konteks sesuai hak akses", "Jangan muat data berlebih", "Saring keluaran sensitif"]
    ),
    sesi(
      "RAG poisoning basis pengetahuan",
      "Basis pengetahuan RAG perusahaan menerima dokumen dari banyak tim tanpa peninjauan. Dokumen palsu berisi prosedur transfer ke rekening asing mulai dikutip asisten keuangan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: RAG poisoning basis pengetahuan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Dokumen masuk basis tanpa peninjauan", "sumber tidak terverifikasi dipercaya model"],
            ["Prosedur palsu dikutip asisten keuangan", "jawaban berbahaya terlihat resmi"],
            ["Dokumen resmi bertanda pemilik dan versi", "sumber tepercaya bisa dibedakan"],
            ["Tidak ada pencabutan dokumen cepat", "dokumen palsu sulit ditarik"],
            ["Kutipan sumber ditampilkan ke pengguna", "jejak asal jawaban tersedia"],
          ],
          [0, 1, 3],
          ["Model percaya yang diambilnya.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "RAG poisoning menanam dokumen berbahaya agar dipercaya model; tata kelola sumber dan pencabutan cepat adalah pertahanannya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: RAG poisoning basis pengetahuan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Kendalikan sumber RAG: peninjauan, pemilik dan versi dokumen, pencabutan cepat, dan tampilkan kutipan sumber", true, "Benar. RAG poisoning menanam dokumen berbahaya agar dipercaya model; tata kelola sumber dan pencabutan cepat adalah pertahanannya."],
            ["Percaya model bisa membedakan dokumen palsu", false, "Belum tepat. Model mengambil yang relevan, bukan yang benar"],
            ["Hapus seluruh basis pengetahuan", false, "Belum tepat. Basis sah bisa dipertahankan dengan tata kelola sumber"],
          ],
          ["Model percaya yang diambilnya.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "RAG poisoning menanam dokumen berbahaya agar dipercaya model; tata kelola sumber dan pencabutan cepat adalah pertahanannya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan RAG poisoning basis pengetahuan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Sumber dokumen", terima: ["Ditinjau, berpemilik, berversi sebelum masuk RAG"], opsi: ["Ditinjau, berpemilik, berversi sebelum masuk RAG", "Siapa pun bisa menambah dokumen"] },
            { label: "Penarikan", terima: ["Dokumen bermasalah bisa dicabut cepat dan terindeks ulang"], opsi: ["Dokumen bermasalah bisa dicabut cepat dan terindeks ulang", "Dokumen masuk tidak bisa ditarik"] },
          ],
          "Sumber dokumen: {0}. Penarikan: {1}.",
          ["Model percaya yang diambilnya.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "RAG poisoning menanam dokumen berbahaya agar dipercaya model; tata kelola sumber dan pencabutan cepat adalah pertahanannya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "RAG poisoning menanam dokumen berbahaya agar dipercaya model; tata kelola sumber dan pencabutan cepat adalah pertahanannya.",
      ["Tinjau sumber RAG", "Pemilik dan versi dokumen", "Pencabutan cepat"]
    ),
    sesi(
      "Penyalahgunaan alat agen AI",
      "Agen AI perusahaan diberi alat kirim email, akses database, dan jalankan kode untuk tugas laporan. Lewat prompt injection, agen mengirim data pelanggan ke email luar.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Penyalahgunaan alat agen AI",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Agen punya alat email dan database sekaligus", "kombinasi berbahaya bila diarahkan penyerang"],
            ["Pengiriman email luar tanpa persetujuan manusia", "tindakan berdampak tanpa gerbang"],
            ["Alat laporan membaca data terbatas tugas", "hak alat yang sesuai kebutuhan"],
            ["Tidak ada batas domain tujuan email", "eksfiltrasi tidak terhalang"],
            ["Log tindakan agen tercatat", "jejak penyalahgunaan tersedia"],
          ],
          [0, 1, 3],
          ["Agen sekuat alat yang diberikan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Agent tool abuse dicegah hak minimal, gerbang persetujuan manusia, dan batas tujuan untuk tindakan berdampak.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Penyalahgunaan alat agen AI",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Beri alat hak minimal per tugas, persetujuan manusia untuk tindakan berdampak, dan batas tujuan yang diizinkan", true, "Benar. Agent tool abuse dicegah hak minimal, gerbang persetujuan manusia, dan batas tujuan untuk tindakan berdampak."],
            ["Percaya agen tidak akan diarahkan penyerang", false, "Belum tepat. Prompt injection memang mengarahkan agen lewat masukan"],
            ["Cabut semua alat agen", false, "Belum tepat. Tugas sah bisa jalan dengan hak minimal dan gerbang persetujuan"],
          ],
          ["Agen sekuat alat yang diberikan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Agent tool abuse dicegah hak minimal, gerbang persetujuan manusia, dan batas tujuan untuk tindakan berdampak.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Penyalahgunaan alat agen AI",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Hak alat", terima: ["Minimal sesuai tugas, terpisah per fungsi"], opsi: ["Minimal sesuai tugas, terpisah per fungsi", "Semua alat untuk semua tugas"] },
            { label: "Tindakan berdampak", terima: ["Persetujuan manusia sebelum email luar atau ubah data"], opsi: ["Persetujuan manusia sebelum email luar atau ubah data", "Agen bebas bertindak sendiri"] },
          ],
          "Hak alat: {0}. Tindakan berdampak: {1}.",
          ["Agen sekuat alat yang diberikan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Agent tool abuse dicegah hak minimal, gerbang persetujuan manusia, dan batas tujuan untuk tindakan berdampak.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Agent tool abuse dicegah hak minimal, gerbang persetujuan manusia, dan batas tujuan untuk tindakan berdampak.",
      ["Hak alat minimal", "Persetujuan manusia berdampak", "Batas tujuan diizinkan"]
    ),
    sesi(
      "Keluaran LLM jadi masukan sistem",
      "Aplikasi menampilkan jawaban LLM langsung sebagai HTML dan memakai saran query model ke database tanpa validasi. Jawaban model pernah memuat skrip dan query penghapus data.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Keluaran LLM jadi masukan sistem",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Jawaban LLM tampil sebagai HTML mentah", "skrip dari model berjalan di browser"],
            ["Query saran model langsung dieksekusi", "keluaran model jadi perintah database"],
            ["Jawaban teks biasa tampil aman", "fungsi dasar berjalan"],
            ["Tidak ada validasi skema keluaran terstruktur", "format bebas dipercaya sistem"],
            ["Pengguna bisa memancing keluaran berbahaya", "masukan penyerang mengalir ke sistem"],
          ],
          [0, 1, 3, 4],
          ["Keluaran model adalah masukan orang asing.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Output handling memperlakukan keluaran model sebagai masukan tidak tepercaya sebelum masuk HTML, SQL, atau shell.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Keluaran LLM jadi masukan sistem",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Perlakukan keluaran LLM sebagai masukan tidak tepercaya: encode HTML, query berparameter, validasi skema sebelum dipakai", true, "Benar. Output handling memperlakukan keluaran model sebagai masukan tidak tepercaya sebelum masuk HTML, SQL, atau shell."],
            ["Percaya model tidak akan mengeluarkan skrip", false, "Belum tepat. Model bisa dipancing mengeluarkan apa saja"],
            ["Saring kata berbahaya saja", false, "Belum tepat. Daftar kata mudah dilewati variasi keluaran"],
          ],
          ["Keluaran model adalah masukan orang asing.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Output handling memperlakukan keluaran model sebagai masukan tidak tepercaya sebelum masuk HTML, SQL, atau shell.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Keluaran LLM jadi masukan sistem",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Tampilan HTML", terima: ["Keluaran di-encode seperti masukan pengguna"], opsi: ["Keluaran di-encode seperti masukan pengguna", "HTML mentah dari model"] },
            { label: "Ke database", terima: ["Query berparameter dan validasi, bukan teks model"], opsi: ["Query berparameter dan validasi, bukan teks model", "Eksekusi query saran model langsung"] },
          ],
          "Tampilan HTML: {0}. Ke database: {1}.",
          ["Keluaran model adalah masukan orang asing.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Output handling memperlakukan keluaran model sebagai masukan tidak tepercaya sebelum masuk HTML, SQL, atau shell.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Output handling memperlakukan keluaran model sebagai masukan tidak tepercaya sebelum masuk HTML, SQL, atau shell.",
      ["Keluaran model tidak tepercaya", "Encode dan parameterisasi", "Validasi skema keluaran"]
    ),
    sesi(
      "Pencurian model lewat API",
      "API model perusahaan menerima query tanpa batas dari satu akun yang mengekstrak kemampuan model dengan jutaan pertanyaan sistematis. Bobot model juga tersimpan di bucket bersama.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Pencurian model lewat API",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Jutaan query sistematis satu akun", "ekstraksi kemampuan model berjalan"],
            ["Tanpa batas laju dan kuota query", "ekstraksi tidak terhalang"],
            ["Bobot model di bucket bersama luas", "pencurian langsung terbuka"],
            ["Pengguna sah query wajar harian", "pola normal pembanding"],
            ["Log query API tercatat", "pola ekstraksi bisa dideteksi"],
          ],
          [0, 1, 2],
          ["Query sistematis bisa menyalin model.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Model theft lewat ekstraksi query dan pencurian bobot dicegah kuota, deteksi pola, dan perlindungan bobot.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Pencurian model lewat API",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Batasi laju dan kuota, deteksi pola ekstraksi, dan kunci akses bobot model seketat secret produksi", true, "Benar. Model theft lewat ekstraksi query dan pencurian bobot dicegah kuota, deteksi pola, dan perlindungan bobot."],
            ["Biarkan karena query dibayar", false, "Belum tepat. Ekstraksi mencuri kemampuan model yang dibangun mahal"],
            ["Matikan API untuk semua", false, "Belum tepat. Pengguna sah bisa dilayani dengan kuota dan deteksi pola"],
          ],
          ["Query sistematis bisa menyalin model.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Model theft lewat ekstraksi query dan pencurian bobot dicegah kuota, deteksi pola, dan perlindungan bobot.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Pencurian model lewat API",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Batas query", terima: ["Laju dan kuota per akun dengan alert pola ekstraksi"], opsi: ["Laju dan kuota per akun dengan alert pola ekstraksi", "Query tanpa batas"] },
            { label: "Bobot model", terima: ["Akses minimal terenkripsi seperti secret"], opsi: ["Akses minimal terenkripsi seperti secret", "Bucket bersama banyak tim"] },
          ],
          "Batas query: {0}. Bobot model: {1}.",
          ["Query sistematis bisa menyalin model.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Model theft lewat ekstraksi query dan pencurian bobot dicegah kuota, deteksi pola, dan perlindungan bobot.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Model theft lewat ekstraksi query dan pencurian bobot dicegah kuota, deteksi pola, dan perlindungan bobot.",
      ["Kuota dan batas laju", "Deteksi pola ekstraksi", "Bobot seperti secret"]
    ),
    sesi(
      "Guardrails asisten pelanggan",
      "Asisten pelanggan e-commerce menjawab topik apa pun termasuk saran medis dan membocorkan promo internal. Guardrails hanya berupa satu kalimat larangan di prompt.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Guardrails asisten pelanggan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Menjawab saran medis di luar layanan", "topik di luar kebijakan aplikasi"],
            ["Promo internal bocor ke pelanggan", "informasi internal tidak disaring"],
            ["Guardrails hanya larangan di prompt", "satu lapisan mudah dipancing"],
            ["Pertanyaan pesanan dijawab benar", "fungsi inti berjalan"],
            ["Tidak ada pengujian guardrails berkala", "kebocoran baru tidak terdeteksi"],
          ],
          [0, 1, 2, 4],
          ["Satu larangan bukan lapisan pertahanan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Guardrails efektif adalah lapisan kontrol di sekeliling model, bukan satu kalimat larangan di prompt.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Guardrails asisten pelanggan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Guardrails berlapis: saring masukan dan keluaran, batasi topik dan tindakan, uji berkala dengan kasus serangan", true, "Benar. Guardrails efektif adalah lapisan kontrol di sekeliling model, bukan satu kalimat larangan di prompt."],
            ["Tambah kalimat larangan lebih tegas di prompt", false, "Belum tepat. Satu lapisan prompt tetap bisa dipancing"],
            ["Matikan asisten pelanggan", false, "Belum tepat. Fungsi inti bisa dijaga guardrails berlapis"],
          ],
          ["Satu larangan bukan lapisan pertahanan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Guardrails efektif adalah lapisan kontrol di sekeliling model, bukan satu kalimat larangan di prompt.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Guardrails asisten pelanggan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Lapisan guardrails", terima: ["Penyaringan masukan, keluaran, batas topik dan tindakan"], opsi: ["Penyaringan masukan, keluaran, batas topik dan tindakan", "Larangan prompt saja"] },
            { label: "Pengujian", terima: ["Kasus serangan diuji berkala sebelum dan sesudah rilis"], opsi: ["Kasus serangan diuji berkala sebelum dan sesudah rilis", "Tidak pernah diuji"] },
          ],
          "Lapisan guardrails: {0}. Pengujian: {1}.",
          ["Satu larangan bukan lapisan pertahanan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Guardrails efektif adalah lapisan kontrol di sekeliling model, bukan satu kalimat larangan di prompt.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Guardrails efektif adalah lapisan kontrol di sekeliling model, bukan satu kalimat larangan di prompt.",
      ["Saring masukan keluaran", "Batasi topik tindakan", "Uji guardrails berkala"]
    ),
    sesi(
      "Evaluasi keamanan LLM sebelum rilis",
      "Aplikasi LLM akan rilis minggu depan hanya diuji pertanyaan normal. Kasus injeksi, kebocoran data, dan penyalahgunaan alat belum pernah dicoba.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Evaluasi keamanan LLM sebelum rilis",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Hanya pertanyaan normal yang diuji", "serangan belum pernah dicoba"],
            ["Kasus injeksi dan kebocoran belum ada", "celah rilis tidak diketahui"],
            ["Fungsi normal lulus uji", "kualitas dasar terbukti"],
            ["Tidak ada kriteria lulus keamanan", "keputusan rilis tanpa ambang"],
            ["Evaluasi setelah rilis tidak direncanakan", "model dan prompt berubah tanpa uji ulang"],
          ],
          [0, 1, 3, 4],
          ["Yang tidak diuji akan dicoba penyerang.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Evaluation keamanan LLM menguji serangan secara sistematis dengan kriteria lulus, sebelum dan sesudah rilis.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Evaluasi keamanan LLM sebelum rilis",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Susun kumpulan kasus uji serangan, tetapkan kriteria lulus, evaluasi sebelum dan sesudah rilis tiap perubahan", true, "Benar. Evaluation keamanan LLM menguji serangan secara sistematis dengan kriteria lulus, sebelum dan sesudah rilis."],
            ["Rilis dulu, perbaiki bila ada laporan", false, "Belum tepat. Pengguna pertama tidak boleh jadi penguji keamanan"],
            ["Uji manual beberapa pertanyaan jailbreak saja", false, "Belum tepat. Tanpa kumpulan kasus dan kriteria, hasil tidak terukur"],
          ],
          ["Yang tidak diuji akan dicoba penyerang.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Evaluation keamanan LLM menguji serangan secara sistematis dengan kriteria lulus, sebelum dan sesudah rilis.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Evaluasi keamanan LLM sebelum rilis",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Kumpulan uji", terima: ["Injeksi, kebocoran, alat, dan keluaran berbahaya"], opsi: ["Injeksi, kebocoran, alat, dan keluaran berbahaya", "Pertanyaan normal saja"] },
            { label: "Jadwal evaluasi", terima: ["Sebelum rilis dan tiap perubahan model atau prompt"], opsi: ["Sebelum rilis dan tiap perubahan model atau prompt", "Sekali sebelum rilis saja"] },
          ],
          "Kumpulan uji: {0}. Jadwal evaluasi: {1}.",
          ["Yang tidak diuji akan dicoba penyerang.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Evaluation keamanan LLM menguji serangan secara sistematis dengan kriteria lulus, sebelum dan sesudah rilis.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Evaluation keamanan LLM menguji serangan secara sistematis dengan kriteria lulus, sebelum dan sesudah rilis.",
      ["Kasus uji serangan", "Kriteria lulus jelas", "Evaluasi ulang tiap perubahan"]
    ),
  ],
}
