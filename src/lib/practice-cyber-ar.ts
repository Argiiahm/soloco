import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai } from "./practice-build"

/* Praktik Keamanan Siber course 87-88 (16 lesson): Network Traffic Analysis dan Secure Authentication Design */

export const PRACTICE_CYBER_AR: Record<number, PracticeSession[]> = {
  87: [
    sesi(
      "PCAP sebagai bukti lalu lintas",
      "Tim jaringan merekam PCAP saat insiden lambatnya aplikasi. Rekaman menunjukkan pengiriman ulang TCP masif ke satu server basis data.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: PCAP sebagai bukti lalu lintas",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Retransmisi TCP masif ke server basis data", "jalur atau server bermasalah"],
            ["Kelambatan bersamaan dengan retransmisi", "korelasi waktu kuat"],
            ["Dugaan awal menyalahkan aplikasi", "bukti mengoreksi dugaan"],
            ["Rekaman diambil saat insiden", "bukti relevan"],
            ["Stempel waktu sinkron", "korelasi bisa dipercaya"],
          ],
          [0, 1, 2],
          ["Paket mentah tak berbohong.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "PCAP adalah rekaman paket mentah yang menjadi bukti lalu lintas sebenarnya; retmisi masif menunjuk masalah jalur atau server, bukan aplikasi semata.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: PCAP sebagai bukti lalu lintas",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Telusuri jalur ke server basis data, periksa kehilangan paket, dan simpan PCAP sebagai bukti insiden", true, "Benar. PCAP adalah rekaman paket mentah yang menjadi bukti lalu lintas sebenarnya; retmisi masif menunjuk masalah jalur atau server, bukan aplikasi semata."],
            ["Tambah sumber daya aplikasi saja", false, "Belum tepat. akar jaringan tak tersentuh"],
            ["Hapus PCAP karena ukurannya besar", false, "Belum tepat. bukti insiden hilang"],
          ],
          ["Paket mentah tak berbohong.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "PCAP adalah rekaman paket mentah yang menjadi bukti lalu lintas sebenarnya; retmisi masif menunjuk masalah jalur atau server, bukan aplikasi semata.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan PCAP sebagai bukti lalu lintas",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Fokus analisis", terima: ["Kehilangan paket di jalur server"], opsi: ["Kehilangan paket di jalur server", "Tebakan aplikasi"] },
            { label: "PCAP insiden", terima: ["Disimpan sebagai bukti"], opsi: ["Disimpan sebagai bukti", "Dihapus segera"] },
          ],
          "Fokus analisis: {0}. PCAP insiden: {1}.",
          ["Paket mentah tak berbohong.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "PCAP adalah rekaman paket mentah yang menjadi bukti lalu lintas sebenarnya; retmisi masif menunjuk masalah jalur atau server, bukan aplikasi semata.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "PCAP adalah rekaman paket mentah yang menjadi bukti lalu lintas sebenarnya; retmisi masif menunjuk masalah jalur atau server, bukan aplikasi semata.",
      ["PCAP bukti lalu lintas nyata", "Retransmisi menunjuk kehilangan paket", "Bukti disimpan untuk korelasi"]
    ),
    sesi(
      "Display filter mempersempit lautan paket",
      "Analis menghadapi PCAP dua juta paket dan harus menemukan percakapan satu host ke domain mencurigakan tanpa membaca semuanya.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Display filter mempersempit lautan paket",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Dua juta paket dalam rekaman", "skala menuntut filter"],
            ["Host dan domain tujuan diketahui", "kriteria filter jelas"],
            ["Analis menggulir manual sejak tadi", "cara tak efisien"],
            ["Wireshark mendukung filter field", "alat siap"],
            ["PCAP lengkap tersimpan", "bahan utuh"],
          ],
          [0, 1, 2],
          ["Filter tajam mengalahkan gulir manual.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Display filter Wireshark mempersempit tampilan berdasarkan alamat, protokol, dan field sehingga percakapan relevan terlihat di lautan paket.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Display filter mempersempit lautan paket",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Susun display filter per host, protokol, dan domain, lalu ikuti aliran percakapannya", true, "Benar. Display filter Wireshark mempersempit tampilan berdasarkan alamat, protokol, dan field sehingga percakapan relevan terlihat di lautan paket."],
            ["Gulir manual sampai ketemu", false, "Belum tepat. waktu habis, temuan terlewat"],
            ["Hapus paket yang tak dikenal", false, "Belum tepat. bukti rusak"],
          ],
          ["Filter tajam mengalahkan gulir manual.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Display filter Wireshark mempersempit tampilan berdasarkan alamat, protokol, dan field sehingga percakapan relevan terlihat di lautan paket.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Display filter mempersempit lautan paket",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Cara mencari", terima: ["Display filter berlapis"], opsi: ["Display filter berlapis", "Gulir manual"] },
            { label: "Setelah ketemu", terima: ["Ikuti aliran percakapan"], opsi: ["Ikuti aliran percakapan", "Lihat satu paket saja"] },
          ],
          "Cara mencari: {0}. Setelah ketemu: {1}.",
          ["Filter tajam mengalahkan gulir manual.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Display filter Wireshark mempersempit tampilan berdasarkan alamat, protokol, dan field sehingga percakapan relevan terlihat di lautan paket.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Display filter Wireshark mempersempit tampilan berdasarkan alamat, protokol, dan field sehingga percakapan relevan terlihat di lautan paket.",
      ["Filter mempersempit lautan paket", "Field spesifik lebih tajam", "Aliran memberi konteks percakapan"]
    ),
    sesi(
      "Analisis DNS mengungkap tunneling",
      "Satu host mengirim 5.000 query TXT sejam dengan subdomain acak 50 karakter ke satu domain. Lalu lintas DNS biasa tak pernah seperti itu.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Analisis DNS mengungkap tunneling",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["5.000 query TXT sejam", "volume tak wajar"],
            ["Subdomain acak 50 karakter", "data tersandi di nama"],
            ["Satu domain tujuan saja", "kanal tunggal mencurigakan"],
            ["Host lain query normal", "pembanding sehat"],
            ["Log resolver tersedia", "bahan analisis lengkap"],
          ],
          [0, 1, 2],
          ["Pola query bercerita banyak.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "DNS analysis membaca pola query: volume, tipe TXT, dan subdomain acak panjang adalah ciri tunneling atau eksfiltrasi lewat DNS.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Analisis DNS mengungkap tunneling",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Isolasi host, blokir domain tunneling, dan periksa data apa yang mungkin keluar lewat query", true, "Benar. DNS analysis membaca pola query: volume, tipe TXT, dan subdomain acak panjang adalah ciri tunneling atau eksfiltrasi lewat DNS."],
            ["Anggap DNS selalu aman karena perlu", false, "Belum tepat. kanal eksfiltrasi dibiarkan"],
            ["Blokir semua DNS perusahaan", false, "Belum tepat. resolusi nama lumpuh total"],
          ],
          ["Pola query bercerita banyak.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "DNS analysis membaca pola query: volume, tipe TXT, dan subdomain acak panjang adalah ciri tunneling atau eksfiltrasi lewat DNS.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Analisis DNS mengungkap tunneling",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Host tunneling", terima: ["Diisolasi dan diselidiki"], opsi: ["Diisolasi dan diselidiki", "Dibiarkan karena DNS perlu"] },
            { label: "Domain tujuan", terima: ["Diblokir dan diburu di host lain"], opsi: ["Diblokir dan diburu di host lain", "Hanya dicatat"] },
          ],
          "Host tunneling: {0}. Domain tujuan: {1}.",
          ["Pola query bercerita banyak.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "DNS analysis membaca pola query: volume, tipe TXT, dan subdomain acak panjang adalah ciri tunneling atau eksfiltrasi lewat DNS.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "DNS analysis membaca pola query: volume, tipe TXT, dan subdomain acak panjang adalah ciri tunneling atau eksfiltrasi lewat DNS.",
      ["TXT dan subdomain acak ciri tunneling", "Volume membedakan dari normal", "DNS kanal eksfiltrasi nyata"]
    ),
    sesi(
      "Metadata TLS tanpa membuka isi",
      "Koneksi TLS terenkripsi ke IP asing tiap 300 detik persis, sertifikat berumur sehari dan nama domain baru. Isi tak terbaca, tetapi metadata bercerita.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Metadata TLS tanpa membuka isi",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Interval tepat 300 detik", "pola mesin, bukan manusia"],
            ["Sertifikat berumur sehari", "infrastruktur sekali pakai"],
            ["Domain baru didaftarkan", "reputasi belum terbentuk"],
            ["Enkripsi TLS kuat", "isi memang tak terbaca"],
            ["Koneksi keluar tercatat firewall", "bahan korelasi ada"],
          ],
          [0, 1, 2],
          ["Metadata cukup untuk menilai risiko.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "TLS metadata seperti SNI, sertifikat, dan pola waktu cukup untuk menilai risiko tanpa membuka enkripsi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Metadata TLS tanpa membuka isi",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Nilai gabungan metadata sebagai indikasi C2, isolasi host, dan buru pola yang sama di jaringan", true, "Benar. TLS metadata seperti SNI, sertifikat, dan pola waktu cukup untuk menilai risiko tanpa membuka enkripsi."],
            ["Anggap aman karena terenkripsi", false, "Belum tepat. enkripsi melindungi isi, bukan niat"],
            ["Buka paksa semua TLS karyawan", false, "Belum tepat. privasi dan kepercayaan rusak"],
          ],
          ["Metadata cukup untuk menilai risiko.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "TLS metadata seperti SNI, sertifikat, dan pola waktu cukup untuk menilai risiko tanpa membuka enkripsi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Metadata TLS tanpa membuka isi",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Penilaian risiko", terima: ["Dari metadata dan pola waktu"], opsi: ["Dari metadata dan pola waktu", "Menunggu isi terbaca"] },
            { label: "Host terkait", terima: ["Diisolasi dan diburu polanya"], opsi: ["Diisolasi dan diburu polanya", "Dibiarkan karena TLS"] },
          ],
          "Penilaian risiko: {0}. Host terkait: {1}.",
          ["Metadata cukup untuk menilai risiko.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "TLS metadata seperti SNI, sertifikat, dan pola waktu cukup untuk menilai risiko tanpa membuka enkripsi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "TLS metadata seperti SNI, sertifikat, dan pola waktu cukup untuk menilai risiko tanpa membuka enkripsi.",
      ["SNI dan sertifikat adalah sinyal", "Pola waktu mengungkap mesin", "Enkripsi bukan bukti aman"]
    ),
    sesi(
      "Beaconing tiap lima menit persis",
      "Laptop staf menghubungi server asing tiap 300 detik dengan ukuran paket nyaris sama, siang dan malam, termasuk saat pemiliknya cuti.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Beaconing tiap lima menit persis",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Interval persis berulang", "pola terprogram"],
            ["Ukuran paket nyaris sama", "muatan check-in kecil"],
            ["Berlanjut saat pemilik cuti", "bukan aktivitas manusia"],
            ["Server tujuan di luar negeri", "konteks tambahan"],
            ["Lalu lintas lain laptop normal", "pembanding tersedia"],
          ],
          [0, 1, 2],
          ["Keteraturan adalah sidik jari C2.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Beaconing adalah pola komunikasi berkala malware ke C2; keteraturan waktu dan ukuran membedakannya dari lalu lintas manusia.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Beaconing tiap lima menit persis",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Isolasi laptop, identifikasi proses pengirim, dan buru beacon serupa di seluruh jaringan", true, "Benar. Beaconing adalah pola komunikasi berkala malware ke C2; keteraturan waktu dan ukuran membedakannya dari lalu lintas manusia."],
            ["Anggap pembaruan aplikasi biasa tanpa verifikasi", false, "Belum tepat. C2 dibiarkan berkomunikasi"],
            ["Blokir IP saja dan selesai", false, "Belum tepat. host terinfeksi tetap tinggal"],
          ],
          ["Keteraturan adalah sidik jari C2.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Beaconing adalah pola komunikasi berkala malware ke C2; keteraturan waktu dan ukuran membedakannya dari lalu lintas manusia.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Beaconing tiap lima menit persis",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Verifikasi proses", terima: ["Proses pengirim diidentifikasi"], opsi: ["Proses pengirim diidentifikasi", "Diasumsikan aplikasi sah"] },
            { label: "Cakupan", terima: ["Beacon serupa diburu jaringan"], opsi: ["Beacon serupa diburu jaringan", "Satu host saja"] },
          ],
          "Verifikasi proses: {0}. Cakupan: {1}.",
          ["Keteraturan adalah sidik jari C2.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Beaconing adalah pola komunikasi berkala malware ke C2; keteraturan waktu dan ukuran membedakannya dari lalu lintas manusia.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Beaconing adalah pola komunikasi berkala malware ke C2; keteraturan waktu dan ukuran membedakannya dari lalu lintas manusia.",
      ["Beaconing keteraturan mesin", "Cuti pemilik menguatkan bukti", "Proses pengirim harus ditemukan"]
    ),
    sesi(
      "Eksfiltrasi menyamar unggahan biasa",
      "Staf yang baru resign mengunggah 3 GB ke layanan penyimpanan pribadi pukul 23.00, seminggu sebelum hari terakhirnya. Unggahan backup resmi berjalan terjadwal ke cloud perusahaan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Eksfiltrasi menyamar unggahan biasa",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Unggahan ke layanan pribadi", "tujuan tak resmi"],
            ["Pukul 23.00 di luar pola kerja", "waktu anomali"],
            ["Menjelang resign", "konteks risiko orang"],
            ["Backup resmi terjadwal ke cloud perusahaan", "pola sah pembanding"],
            ["Volume backup jauh lebih besar", "besar saja bukan bukti"],
          ],
          [0, 1, 2],
          ["Tujuan dan konteks membedakan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Exfiltration dibedakan dari unggahan sah lewat tujuan, waktu, volume, dan konteks orangnya; backup resmi terjadwal adalah pembandingnya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Eksfiltrasi menyamar unggahan biasa",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tahan akses unggahan pribadi, libatkan HR dan legal, dan periksa berkas apa yang keluar dari log DLP", true, "Benar. Exfiltration dibedakan dari unggahan sah lewat tujuan, waktu, volume, dan konteks orangnya; backup resmi terjadwal adalah pembandingnya."],
            ["Blokir semua unggahan cloud termasuk backup", false, "Belum tepat. operasional pemulihan rusak"],
            ["Abaikan karena volume lebih kecil dari backup", false, "Belum tepat. konteks resign terlewat"],
          ],
          ["Tujuan dan konteks membedakan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Exfiltration dibedakan dari unggahan sah lewat tujuan, waktu, volume, dan konteks orangnya; backup resmi terjadwal adalah pembandingnya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Eksfiltrasi menyamar unggahan biasa",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pembeda utama", terima: ["Tujuan, waktu, konteks orang"], opsi: ["Tujuan, waktu, konteks orang", "Volume semata"] },
            { label: "Penanganan", terima: ["HR, legal, dan log DLP"], opsi: ["HR, legal, dan log DLP", "Teknis sendirian"] },
          ],
          "Pembeda utama: {0}. Penanganan: {1}.",
          ["Tujuan dan konteks membedakan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Exfiltration dibedakan dari unggahan sah lewat tujuan, waktu, volume, dan konteks orangnya; backup resmi terjadwal adalah pembandingnya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Exfiltration dibedakan dari unggahan sah lewat tujuan, waktu, volume, dan konteks orangnya; backup resmi terjadwal adalah pembandingnya.",
      ["Eksfiltrasi dinilai dari konteks", "Backup sah adalah pembanding", "Orang dan waktu ikut dinilai"]
    ),
    sesi(
      "Zeek merangkum lalu lintas jadi log",
      "Tim tak sanggup menyimpan PCAP penuh berbulan-bulan. Zeek menghasilkan log koneksi, DNS, dan TLS yang ringkas untuk perburuan jangka panjang.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Zeek merangkum lalu lintas jadi log",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["PCAP penuh terlalu besar disimpan lama", "keterbatasan nyata"],
            ["Perburuan butuh riwayat berbulan-bulan", "kebutuhan ingatan panjang"],
            ["Log koneksi saat ini tak terstruktur", "pencarian sulit"],
            ["Sensor jaringan tersedia", "titik sadap ada"],
            ["SIEM siap menerima log", "tujuan pengiriman jelas"],
          ],
          [0, 1, 2],
          ["Log ringkas untuk ingatan panjang.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Zeek mengubah lalu lintas jadi log terstruktur yang hemat dan bisa dicari, melengkapi PCAP yang hanya disimpan singkat.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Zeek merangkum lalu lintas jadi log",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Pasang Zeek di titik sadap, kirim log koneksi DNS dan TLS ke SIEM, dan simpan PCAP hanya jangka pendek untuk pendalaman", true, "Benar. Zeek mengubah lalu lintas jadi log terstruktur yang hemat dan bisa dicari, melengkapi PCAP yang hanya disimpan singkat."],
            ["Simpan PCAP penuh selamanya", false, "Belum tepat. biaya dan privasi meledak"],
            ["Tanpa log lalu lintas sama sekali", false, "Belum tepat. perburuan masa lalu mustahil"],
          ],
          ["Log ringkas untuk ingatan panjang.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Zeek mengubah lalu lintas jadi log terstruktur yang hemat dan bisa dicari, melengkapi PCAP yang hanya disimpan singkat.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Zeek merangkum lalu lintas jadi log",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Ingatan panjang", terima: ["Log Zeek terstruktur di SIEM"], opsi: ["Log Zeek terstruktur di SIEM", "PCAP penuh selamanya"] },
            { label: "PCAP", terima: ["Jangka pendek untuk pendalaman"], opsi: ["Jangka pendek untuk pendalaman", "Satu-satunya sumber"] },
          ],
          "Ingatan panjang: {0}. PCAP: {1}.",
          ["Log ringkas untuk ingatan panjang.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Zeek mengubah lalu lintas jadi log terstruktur yang hemat dan bisa dicari, melengkapi PCAP yang hanya disimpan singkat.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Zeek mengubah lalu lintas jadi log terstruktur yang hemat dan bisa dicari, melengkapi PCAP yang hanya disimpan singkat.",
      ["Zeek log hemat dan terstruktur", "PCAP untuk pendalaman singkat", "Keduanya saling melengkapi"]
    ),
    sesi(
      "Garis waktu menyatukan temuan",
      "Temuan DNS, TLS, dan unggahan besar berasal dari tiga alat berbeda dengan jam yang tak sinkron. Analis kesulitan menentukan urutan kejadian sebenarnya.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Garis waktu menyatukan temuan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Jam antar alat berbeda menit", "korelasi meleset"],
            ["Urutan kejadian belum pasti", "sebab akibat kabur"],
            ["Tiga sumber belum disatukan", "gambar terpecah"],
            ["Semua log tersedia", "bahan penyatuan ada"],
            ["NTP bisa diterapkan", "perbaikan jelas"],
          ],
          [0, 1, 2],
          ["Urutan menentukan sebab.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Timeline yang akurat butuh sinkronisasi waktu antar sumber; urutan kejadian menentukan sebab dan cakupan insiden.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Garis waktu menyatukan temuan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Sinkronkan NTP semua sumber, normalisasi zona waktu, dan susun garis waktu tunggal insiden", true, "Benar. Timeline yang akurat butuh sinkronisasi waktu antar sumber; urutan kejadian menentukan sebab dan cakupan insiden."],
            ["Tebak urutan dari ingatan analis", false, "Belum tepat. kesimpulan sebab bisa terbalik"],
            ["Abaikan perbedaan jam kecil", false, "Belum tepat. menit menentukan urutan serangan"],
          ],
          ["Urutan menentukan sebab.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Timeline yang akurat butuh sinkronisasi waktu antar sumber; urutan kejadian menentukan sebab dan cakupan insiden.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Garis waktu menyatukan temuan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Sinkronisasi waktu", terima: ["NTP di semua sumber log"], opsi: ["NTP di semua sumber log", "Jam bebas tiap alat"] },
            { label: "Garis waktu", terima: ["Tunggal dan ternormalisasi"], opsi: ["Tunggal dan ternormalisasi", "Terpisah per alat"] },
          ],
          "Sinkronisasi waktu: {0}. Garis waktu: {1}.",
          ["Urutan menentukan sebab.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Timeline yang akurat butuh sinkronisasi waktu antar sumber; urutan kejadian menentukan sebab dan cakupan insiden.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Timeline yang akurat butuh sinkronisasi waktu antar sumber; urutan kejadian menentukan sebab dan cakupan insiden.",
      ["Waktu sinkron fondasi korelasi", "Garis waktu tunggal mengungkap sebab", "Zona waktu dinormalisasi"]
    ),
  ],
  88: [
    sesi(
      "Model ancaman autentikasi dulu",
      "Tim produk ingin menambah login sosial dan tautan ajaib tanpa memetakan ancaman: pengambilalihan akun, enumerasi, dan penyalahgunaan pemulihan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Model ancaman autentikasi dulu",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Jalur pengambilalihan belum dipetakan", "risiko tak terlihat"],
            ["Pemulihan akun belum dinilai", "jalur terlemah terlewat"],
            ["Enumerasi akun tak dibahas", "kebocoran keberadaan akun"],
            ["Fitur belum dibangun", "perbaikan masih murah"],
            ["Tim produk terbuka berdiskusi", "kolaborasi tersedia"],
          ],
          [0, 1, 2],
          ["Ancaman dulu, mekanisme kemudian.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Threat model auth memetakan penyerang dan jalur pengambilalihan sebelum memilih mekanisme, agar kemudahan tak membuka lubang.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Model ancaman autentikasi dulu",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Petakan ancaman pengambilalihan, enumerasi, dan pemulihan, lalu pilih mekanisme yang menutupnya", true, "Benar. Threat model auth memetakan penyerang dan jalur pengambilalihan sebelum memilih mekanisme, agar kemudahan tak membuka lubang."],
            ["Tambah semua cara login agar pengguna senang", false, "Belum tepat. tiap jalur adalah permukaan serangan"],
            ["Salin cara login pesaing", false, "Belum tepat. ancaman sendiri tak dinilai"],
          ],
          ["Ancaman dulu, mekanisme kemudian.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Threat model auth memetakan penyerang dan jalur pengambilalihan sebelum memilih mekanisme, agar kemudahan tak membuka lubang.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Model ancaman autentikasi dulu",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Langkah pertama", terima: ["Model ancaman autentikasi"], opsi: ["Model ancaman autentikasi", "Pilih mekanisme populer"] },
            { label: "Jalur pemulihan", terima: ["Dinilai setara login utama"], opsi: ["Dinilai setara login utama", "Dianggap urusan belakangan"] },
          ],
          "Langkah pertama: {0}. Jalur pemulihan: {1}.",
          ["Ancaman dulu, mekanisme kemudian.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Threat model auth memetakan penyerang dan jalur pengambilalihan sebelum memilih mekanisme, agar kemudahan tak membuka lubang.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Threat model auth memetakan penyerang dan jalur pengambilalihan sebelum memilih mekanisme, agar kemudahan tak membuka lubang.",
      ["Autentikasi dimodelkan ancamannya", "Pemulihan jalur terlemah tersering", "Tiap jalur menambah permukaan"]
    ),
    sesi(
      "Passwordless dengan passkey",
      "Perusahaan mengganti kata sandi karyawan dengan passkey terikat perangkat. Phishing tiruan tak lagi bisa memanen kredensial yang bisa dipakai ulang.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Passwordless dengan passkey",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Kata sandi lama sering dipanen phishing", "masalah akar jelas"],
            ["Passkey terikat domain asli", "tiruan tak bisa memakai"],
            ["Perangkat hilang belum ada prosedur", "pemulihan harus dirancang"],
            ["Browser modern mendukung passkey", "dukungan teknis ada"],
            ["Karyawan punya ponsel terkelola", "perangkat tersedia"],
          ],
          [0, 1, 2],
          ["Terikat domain, phishing kehilangan hasil.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Passwordless passkey mengikat autentikasi ke domain dan perangkat sehingga phishing tak menghasilkan kredensial yang bisa diputar ulang.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Passwordless dengan passkey",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Sebarkan passkey dengan prosedur perangkat hilang dan cadangan autentikator yang aman", true, "Benar. Passwordless passkey mengikat autentikasi ke domain dan perangkat sehingga phishing tak menghasilkan kredensial yang bisa diputar ulang."],
            ["Passkey tanpa rencana perangkat hilang", false, "Belum tepat. karyawan terkunci total"],
            ["Pertahankan kata sandi sebagai cadangan bebas", false, "Belum tepat. phishing tetap punya sasaran"],
          ],
          ["Terikat domain, phishing kehilangan hasil.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Passwordless passkey mengikat autentikasi ke domain dan perangkat sehingga phishing tak menghasilkan kredensial yang bisa diputar ulang.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Passwordless dengan passkey",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Cadangan autentikator", terima: ["Terdaftar dan aman"], opsi: ["Terdaftar dan aman", "Tidak direncanakan"] },
            { label: "Kata sandi lama", terima: ["Dihapus setelah migrasi"], opsi: ["Dihapus setelah migrasi", "Tetap aktif selamanya"] },
          ],
          "Cadangan autentikator: {0}. Kata sandi lama: {1}.",
          ["Terikat domain, phishing kehilangan hasil.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Passwordless passkey mengikat autentikasi ke domain dan perangkat sehingga phishing tak menghasilkan kredensial yang bisa diputar ulang.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Passwordless passkey mengikat autentikasi ke domain dan perangkat sehingga phishing tak menghasilkan kredensial yang bisa diputar ulang.",
      ["Passkey anti phishing secara desain", "Pemulihan dirancang sejak awal", "Cadangan tak boleh melemahkan"]
    ),
    sesi(
      "Pemulihan akun jalur terlemah",
      "Login utama memakai MFA kuat, tetapi pemulihan akun cukup menjawab tanggal lahir dan nama ibu. Penyerang masuk lewat pintu belakang itu.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Pemulihan akun jalur terlemah",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Pertanyaan mudah ditebak publik", "verifikasi lemah"],
            ["MFA kuat dilewati lewat pemulihan", "kontrol utama percuma"],
            ["Percobaan pemulihan tak dibatasi", "tebakan bebas"],
            ["Pengguna sah butuh jalan pulih", "kebutuhan nyata"],
            ["Saluran verifikasi lain tersedia", "alternatif ada"],
          ],
          [0, 1, 2],
          ["Pintu belakang sekuat pintu depan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Account recovery harus sekuat autentikasi utama; pertanyaan pengetahuan mudah ditebak dari data publik.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Pemulihan akun jalur terlemah",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Ganti pertanyaan pengetahuan dengan verifikasi kuat berlapis dan batasi percobaan pemulihan", true, "Benar. Account recovery harus sekuat autentikasi utama; pertanyaan pengetahuan mudah ditebak dari data publik."],
            ["Pertahankan pertanyaan agar mudah", false, "Belum tepat. penyerang memakai jalan termudah"],
            ["Hapus pemulihan sama sekali", false, "Belum tepat. pengguna sah terkunci permanen"],
          ],
          ["Pintu belakang sekuat pintu depan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Account recovery harus sekuat autentikasi utama; pertanyaan pengetahuan mudah ditebak dari data publik.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Pemulihan akun jalur terlemah",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Verifikasi pemulihan", terima: ["Kuat setara login utama"], opsi: ["Kuat setara login utama", "Tanggal lahir dan nama ibu"] },
            { label: "Percobaan", terima: ["Dibatasi dan dipantau"], opsi: ["Dibatasi dan dipantau", "Bebas tanpa batas"] },
          ],
          "Verifikasi pemulihan: {0}. Percobaan: {1}.",
          ["Pintu belakang sekuat pintu depan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Account recovery harus sekuat autentikasi utama; pertanyaan pengetahuan mudah ditebak dari data publik.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Account recovery harus sekuat autentikasi utama; pertanyaan pengetahuan mudah ditebak dari data publik.",
      ["Pemulihan menentukan kekuatan nyata", "Pengetahuan publik bukan rahasia", "Batas percobaan menahan tebakan"]
    ),
    sesi(
      "Sesi panjang tanpa batas",
      "Aplikasi keuangan membiarkan sesi login aktif 90 hari tanpa autentikasi ulang, termasuk untuk mengubah nomor rekening tujuan transfer.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Sesi panjang tanpa batas",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Sesi 90 hari tanpa batas wajar", "jendela curian panjang"],
            ["Ubah rekening tanpa autentikasi ulang", "tindakan sensitif tak dijaga"],
            ["Token sesi tak bisa dicabut pengguna", "kendali hilang"],
            ["Pengguna senang tak login ulang", "kenyamanan nyata yang ditimbang"],
            ["Perangkat terikat sesi", "satu sinyal sehat"],
          ],
          [0, 1, 2],
          ["Sesi curian harus cepat kedaluwarsa.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Session harus berbatas waktu dan tindakan sensitif butuh autentikasi ulang; sesi curian tak boleh berkuasa selamanya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Sesi panjang tanpa batas",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Batasi umur sesi, wajibkan autentikasi ulang untuk tindakan sensitif, dan sediakan pencabutan sesi", true, "Benar. Session harus berbatas waktu dan tindakan sensitif butuh autentikasi ulang; sesi curian tak boleh berkuasa selamanya."],
            ["Sesi selamanya demi kenyamanan", false, "Belum tepat. token curian berkuasa lama"],
            ["Login ulang tiap lima menit untuk semua", false, "Belum tepat. pengguna mencari jalan pintas"],
          ],
          ["Sesi curian harus cepat kedaluwarsa.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Session harus berbatas waktu dan tindakan sensitif butuh autentikasi ulang; sesi curian tak boleh berkuasa selamanya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Sesi panjang tanpa batas",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Umur sesi", terima: ["Berbatas dan diperbarui aman"], opsi: ["Berbatas dan diperbarui aman", "90 hari tanpa syarat"] },
            { label: "Tindakan sensitif", terima: ["Autentikasi ulang wajib"], opsi: ["Autentikasi ulang wajib", "Mengandalkan sesi lama"] },
          ],
          "Umur sesi: {0}. Tindakan sensitif: {1}.",
          ["Sesi curian harus cepat kedaluwarsa.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Session harus berbatas waktu dan tindakan sensitif butuh autentikasi ulang; sesi curian tak boleh berkuasa selamanya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Session harus berbatas waktu dan tindakan sensitif butuh autentikasi ulang; sesi curian tak boleh berkuasa selamanya.",
      ["Sesi berbatas waktu", "Sensitif butuh bukti segar", "Pencabutan memberi kendali"]
    ),
    sesi(
      "Kelelahan MFA dimanfaatkan",
      "Penyerang membanjiri ponsel karyawan dengan permintaan persetujuan MFA tengah malam sampai karyawan menekan setujui agar berhenti.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Kelelahan MFA dimanfaatkan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Permintaan beruntun tengah malam", "pola serangan kelelahan"],
            ["Persetujuan tanpa konteks lokasi", "pengguna menekan buta"],
            ["Tidak ada batas permintaan", "banjir tak tertahan"],
            ["MFA push terpasang luas", "fondasi ada"],
            ["Karyawan melapor setelah kejadian", "kesadaran tumbuh"],
          ],
          [0, 1, 2],
          ["Persetujuan harus sadar, bukan refleks.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "MFA fatigue memanfaatkan persetujuan buta; number matching dan pembatasan permintaan membuat persetujuan harus sadar konteks.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Kelelahan MFA dimanfaatkan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Aktifkan number matching, batasi permintaan beruntun, dan latih karyawan menolak permintaan tak dikenal", true, "Benar. MFA fatigue memanfaatkan persetujuan buta; number matching dan pembatasan permintaan membuat persetujuan harus sadar konteks."],
            ["Tambah jumlah permintaan agar cepat disetujui", false, "Belum tepat. kelelahan justru senjata penyerang"],
            ["Hapus MFA push tanpa pengganti", false, "Belum tepat. faktor kedua hilang"],
          ],
          ["Persetujuan harus sadar, bukan refleks.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "MFA fatigue memanfaatkan persetujuan buta; number matching dan pembatasan permintaan membuat persetujuan harus sadar konteks.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Kelelahan MFA dimanfaatkan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Persetujuan MFA", terima: ["Number matching berkontenks"], opsi: ["Number matching berkontenks", "Tekan setujui buta"] },
            { label: "Permintaan beruntun", terima: ["Dibatasi dan dialertkan"], opsi: ["Dibatasi dan dialertkan", "Tanpa batas"] },
          ],
          "Persetujuan MFA: {0}. Permintaan beruntun: {1}.",
          ["Persetujuan harus sadar, bukan refleks.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "MFA fatigue memanfaatkan persetujuan buta; number matching dan pembatasan permintaan membuat persetujuan harus sadar konteks.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "MFA fatigue memanfaatkan persetujuan buta; number matching dan pembatasan permintaan membuat persetujuan harus sadar konteks.",
      ["Kelelahan MFA serangan nyata", "Number matching memaksa kesadaran", "Batas permintaan menahan banjir"]
    ),
    sesi(
      "Sinyal risiko menyesuaikan tantangan",
      "Login dari perangkat dikenal di kota asal berjalan mulus, sedangkan login dari negara baru tengah malam diminta verifikasi tambahan dan ditahan untuk ditinjau.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Sinyal risiko menyesuaikan tantangan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Login negara baru tengah malam", "sinyal risiko kuat"],
            ["Perangkat tak dikenal", "konteks asing"],
            ["Semua login diperlakukan sama", "tantangan tak adaptif"],
            ["Data perangkat dan lokasi tersedia", "sinyal bisa dipakai"],
            ["Pengguna sah sesekali bepergian", "jalur verifikasi harus ada"],
          ],
          [0, 1, 2],
          ["Risiko tinggi, tantangan naik.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Risk signal seperti perangkat, lokasi, dan perilaku menyesuaikan kekuatan tantangan dengan risiko login saat itu.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Sinyal risiko menyesuaikan tantangan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Terapkan tantangan adaptif berbasis sinyal risiko dengan jalur verifikasi bagi pelancong sah", true, "Benar. Risk signal seperti perangkat, lokasi, dan perilaku menyesuaikan kekuatan tantangan dengan risiko login saat itu."],
            ["Blokir semua login luar negeri", false, "Belum tepat. pengguna sah ikut terhukum"],
            ["Biarkan semua login mulus", false, "Belum tepat. pengambilalihan tak tertahan"],
          ],
          ["Risiko tinggi, tantangan naik.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Risk signal seperti perangkat, lokasi, dan perilaku menyesuaikan kekuatan tantangan dengan risiko login saat itu.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Sinyal risiko menyesuaikan tantangan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Tantangan login", terima: ["Adaptif mengikuti risiko"], opsi: ["Adaptif mengikuti risiko", "Sama untuk semua"] },
            { label: "Pelancong sah", terima: ["Verifikasi tambahan tersedia"], opsi: ["Verifikasi tambahan tersedia", "Diblokir permanen"] },
          ],
          "Tantangan login: {0}. Pelancong sah: {1}.",
          ["Risiko tinggi, tantangan naik.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Risk signal seperti perangkat, lokasi, dan perilaku menyesuaikan kekuatan tantangan dengan risiko login saat itu.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Risk signal seperti perangkat, lokasi, dan perilaku menyesuaikan kekuatan tantangan dengan risiko login saat itu.",
      ["Sinyal risiko memandu tantangan", "Adaptif menyeimbang aman dan nyaman", "Blokir total menghukum yang sah"]
    ),
    sesi(
      "Aksesibilitas autentikasi untuk semua",
      "Autentikasi baru hanya mendukung sidik jari ponsel terbaru. Karyawan lansia dan pengguna dengan keterbatasan motorik terkunci dari sistem kerja.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Aksesibilitas autentikasi untuk semua",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Hanya sidik jari ponsel terbaru", "banyak pengguna terkecuali"],
            ["Karyawan lansia terkunci sistem", "dampak kerja nyata"],
            ["Alternatif yang ditawarkan kata sandi lemah", "pengecualian jadi lubang"],
            ["Autentikator perangkat keras tersedia", "pilihan setara ada"],
            ["Pengguna terdampak teridentifikasi", "kebutuhan terpetakan"],
          ],
          [0, 1, 2],
          ["Alternatif setara, bukan lebih lemah.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Accessibility dalam autentikasi menyediakan alternatif setara aman bagi semua pengguna, bukan jalan pintas lemah untuk yang terkecuali.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Aksesibilitas autentikasi untuk semua",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Sediakan autentikator alternatif setara aman dan uji bersama pengguna terdampak sebelum penyebaran", true, "Benar. Accessibility dalam autentikasi menyediakan alternatif setara aman bagi semua pengguna, bukan jalan pintas lemah untuk yang terkecuali."],
            ["Pengecualian kata sandi sederhana untuk mereka", false, "Belum tepat. jalur lemah jadi sasaran penyerang"],
            ["Paksa ganti ponsel pribadi", false, "Belum tepat. beban dan pengecualian berlanjut"],
          ],
          ["Alternatif setara, bukan lebih lemah.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Accessibility dalam autentikasi menyediakan alternatif setara aman bagi semua pengguna, bukan jalan pintas lemah untuk yang terkecuali.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Aksesibilitas autentikasi untuk semua",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Alternatif autentikasi", terima: ["Setara aman untuk semua"], opsi: ["Setara aman untuk semua", "Lebih lemah untuk terkecuali"] },
            { label: "Pengujian", terima: ["Bersama pengguna terdampak"], opsi: ["Bersama pengguna terdampak", "Tanpa melibatkan mereka"] },
          ],
          "Alternatif autentikasi: {0}. Pengujian: {1}.",
          ["Alternatif setara, bukan lebih lemah.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Accessibility dalam autentikasi menyediakan alternatif setara aman bagi semua pengguna, bukan jalan pintas lemah untuk yang terkecuali.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Accessibility dalam autentikasi menyediakan alternatif setara aman bagi semua pengguna, bukan jalan pintas lemah untuk yang terkecuali.",
      ["Aksesibilitas bagian dari keamanan", "Alternatif harus setara kuat", "Uji dengan pengguna nyata"]
    ),
    sesi(
      "Metrik autentikasi yang bermakna",
      "Tim merayakan nol pengambilalihan akun, tetapi 20 persen pengguna gagal login tiap minggu dan antrean reset membebani helpdesk.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Metrik autentikasi yang bermakna",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Kegagalan login 20 persen", "pengguna sah terhambat"],
            ["Antrean reset membebani helpdesk", "biaya tersembunyi besar"],
            ["Nol pengambilalihan dirayakan sendiri", "gambaran tak utuh"],
            ["Data login lengkap tercatat", "metrik bisa dihitung"],
            ["Helpdesk melaporkan beban", "sinyal tersedia"],
          ],
          [0, 1, 2],
          ["Aman tetapi tak bisa masuk bukan sukses.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Metrics autentikasi menyeimbangkan keamanan dan keberhasilan pengguna: pengambilalihan, kegagalan login, dan beban pemulihan dibaca bersama.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Metrik autentikasi yang bermakna",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Pantau pengambilalihan, keberhasilan login, dan beban pemulihan bersama, lalu perbaiki titik gagal terbesar", true, "Benar. Metrics autentikasi menyeimbangkan keamanan dan keberhasilan pengguna: pengambilalihan, kegagalan login, dan beban pemulihan dibaca bersama."],
            ["Rayakan nol pengambilalihan saja", false, "Belum tepat. pengguna sah dikorbankan diam-diam"],
            ["Longgarkan semua kontrol agar login mudah", false, "Belum tepat. keamanan runtuh"],
          ],
          ["Aman tetapi tak bisa masuk bukan sukses.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Metrics autentikasi menyeimbangkan keamanan dan keberhasilan pengguna: pengambilalihan, kegagalan login, dan beban pemulihan dibaca bersama.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Metrik autentikasi yang bermakna",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Metrik utama", terima: ["Keamanan dan keberhasilan bersama"], opsi: ["Keamanan dan keberhasilan bersama", "Satu angka keamanan"] },
            { label: "Titik gagal", terima: ["Diperbaiki berdasarkan data"], opsi: ["Diperbaiki berdasarkan data", "Diabaikan"] },
          ],
          "Metrik utama: {0}. Titik gagal: {1}.",
          ["Aman tetapi tak bisa masuk bukan sukses.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Metrics autentikasi menyeimbangkan keamanan dan keberhasilan pengguna: pengambilalihan, kegagalan login, dan beban pemulihan dibaca bersama.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Metrics autentikasi menyeimbangkan keamanan dan keberhasilan pengguna: pengambilalihan, kegagalan login, dan beban pemulihan dibaca bersama.",
      ["Metrik seimbang keamanan dan akses", "Kegagalan pengguna adalah sinyal", "Beban pemulihan biaya nyata"]
    ),
  ],
}
