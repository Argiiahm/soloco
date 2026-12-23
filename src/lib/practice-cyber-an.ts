import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai } from "./practice-build"

/* Praktik Keamanan Siber course 79-80 (16 lesson): OSINT dan DDoS Defense. OSINT hanya sumber publik dan etika privasi, DDoS fokus ketahanan. */

export const PRACTICE_CYBER_AN: Record<number, PracticeSession[]> = {
  79: [
    sesi(
      "Search operator menemukan paparan",
      "Tim keamanan perusahaan ekspedisi ingin tahu dokumen internal apa yang terindeks publik. Mereka belum pernah memakai operator pencarian untuk memeriksa paparan sendiri.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Search operator menemukan paparan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Dokumen internal mungkin terindeks publik", "paparan belum diketahui"],
            ["Domain perusahaan jelas", "ruang pencarian terdefinisi"],
            ["Pemeriksaan paparan belum pernah dilakukan", "buta terhadap jejak sendiri"],
            ["Hanya sumber publik yang akan dipakai", "batas sah terjaga"],
            ["Subdomain lama tidak terpantau", "permukaan terlupakan"],
          ],
          [0, 2, 4],
          ["Cari paparan sendiri sebelum penyerang.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Search operator seperti site: dan filetype: mempersempit pencarian paparan publik organisasi sendiri dari sumber yang sah.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Search operator menemukan paparan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Gunakan operator pencarian pada domain sendiri, catat paparan yang ditemukan, dan tutup atau batasi aksesnya", true, "Benar. Search operator seperti site: dan filetype: mempersempit pencarian paparan publik organisasi sendiri dari sumber yang sah."],
            ["Unduh semua dokumen yang ditemukan untuk dibaca", false, "Belum tepat. memanfaatkan paparan melanggar etika"],
            ["Abaikan karena terindeks berarti publik", false, "Belum tepat. paparan dibiarkan"],
          ],
          ["Cari paparan sendiri sebelum penyerang.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Search operator seperti site: dan filetype: mempersempit pencarian paparan publik organisasi sendiri dari sumber yang sah.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Search operator menemukan paparan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Ruang pencarian", terima: ["Domain sendiri, sumber publik sah"], opsi: ["Domain sendiri, sumber publik sah", "Data pribadi orang lain"] },
            { label: "Tindak lanjut", terima: ["Paparan ditutup dan diverifikasi"], opsi: ["Paparan ditutup dan diverifikasi", "Dibiarkan terindeks"] },
          ],
          "Ruang pencarian: {0}. Tindak lanjut: {1}.",
          ["Cari paparan sendiri sebelum penyerang.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Search operator seperti site: dan filetype: mempersempit pencarian paparan publik organisasi sendiri dari sumber yang sah.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Search operator seperti site: dan filetype: mempersempit pencarian paparan publik organisasi sendiri dari sumber yang sah.",
      ["Operator mempersempit pencarian", "Periksa paparan sendiri", "Tutup yang terekspos"]
    ),
    sesi(
      "Social media dan spear phishing",
      "Unggahan perusahaan menyebut klien, teknologi, dan nama seluruh tim proyek. Penyerang bisa menyusun pesan penipuan yang sangat meyakinkan dari peta orang dan sistem itu.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Social media dan spear phishing",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Unggahan bertujuan promosi sah", "kebutuhan bisnis nyata"],
            ["Nama tim dan klien diumumkan lengkap", "pretexting mudah disusun"],
            ["Teknologi internal disebut terbuka", "penyerang tahu sasaran"],
            ["Karyawan bisa diedukasi privasi", "perbaikan perilaku mungkin"],
            ["Tidak ada panduan publikasi", "paparan tak terkendali"],
          ],
          [1, 2, 4],
          ["Peta publik memudahkan penipuan terarah.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Informasi publik terstruktur adalah bahan social engineering; panduan publikasi dan edukasi privasi mengurangi paparan tanpa mengawasi akun pribadi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Social media dan spear phishing",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Buat panduan publikasi yang membatasi detail orang dan sistem, edukasi karyawan, dan nilai paparan dari sudut penyerang", true, "Benar. Informasi publik terstruktur adalah bahan social engineering; panduan publikasi dan edukasi privasi mengurangi paparan tanpa mengawasi akun pribadi."],
            ["Awasi akun pribadi karyawan diam-diam", false, "Belum tepat. melanggar privasi dan kepercayaan"],
            ["Larang semua unggahan perusahaan", false, "Belum tepat. promosi bisnis mati"],
          ],
          ["Peta publik memudahkan penipuan terarah.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Informasi publik terstruktur adalah bahan social engineering; panduan publikasi dan edukasi privasi mengurangi paparan tanpa mengawasi akun pribadi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Social media dan spear phishing",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Panduan publikasi", terima: ["Batasi detail tim, klien, teknologi"], opsi: ["Batasi detail tim, klien, teknologi", "Semua detail diumumkan"] },
            { label: "Akun pribadi", terima: ["Edukasi privasi, bukan pengawasan"], opsi: ["Edukasi privasi, bukan pengawasan", "Diawasi diam-diam"] },
          ],
          "Panduan publikasi: {0}. Akun pribadi: {1}.",
          ["Peta publik memudahkan penipuan terarah.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Informasi publik terstruktur adalah bahan social engineering; panduan publikasi dan edukasi privasi mengurangi paparan tanpa mengawasi akun pribadi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Informasi publik terstruktur adalah bahan social engineering; panduan publikasi dan edukasi privasi mengurangi paparan tanpa mengawasi akun pribadi.",
      ["Publik terstruktur berbahaya", "Panduan publikasi kontrolnya", "Privasi karyawan dihormati"]
    ),
    sesi(
      "Metadata foto fasilitas",
      "Foto peresmian gudang yang diunggah perusahaan memuat koordinat GPS dan waktu persis di metadata. Lokasi fasilitas yang tidak diumumkan jadi diketahui publik.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Metadata foto fasilitas",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Koordinat GPS ada di metadata foto", "lokasi fasilitas bocor"],
            ["Foto sudah terunggah publik", "paparan sudah terjadi"],
            ["Foto asli tersimpan internal", "versi bersih bisa dibuat"],
            ["Tidak ada proses bersih metadata", "kebocoran berulang"],
            ["Kanal publikasi bisa diperbarui", "perbaikan mungkin"],
          ],
          [0, 1, 3],
          ["File membawa data tentang data.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Metadata file bisa membocorkan lokasi, waktu, dan perangkat; bersihkan sebelum publikasi dan periksa yang sudah terlanjur keluar.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Metadata foto fasilitas",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Ganti unggahan dengan versi metadata bersih, terapkan pembersihan sebelum publikasi, dan periksa arsip publik lain", true, "Benar. Metadata file bisa membocorkan lokasi, waktu, dan perangkat; bersihkan sebelum publikasi dan periksa yang sudah terlanjur keluar."],
            ["Biarkan karena foto terlihat biasa", false, "Belum tepat. metadata tetap membocorkan"],
            ["Hapus foto dan larang dokumentasi", false, "Belum tepat. kebutuhan komunikasi mati"],
          ],
          ["File membawa data tentang data.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Metadata file bisa membocorkan lokasi, waktu, dan perangkat; bersihkan sebelum publikasi dan periksa yang sudah terlanjur keluar.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Metadata foto fasilitas",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Sebelum publikasi", terima: ["Metadata dibersihkan dan diperiksa"], opsi: ["Metadata dibersihkan dan diperiksa", "Unggah apa adanya"] },
            { label: "Arsip lama", terima: ["Diperiksa dan dibersihkan"], opsi: ["Diperiksa dan dibersihkan", "Diabaikan"] },
          ],
          "Sebelum publikasi: {0}. Arsip lama: {1}.",
          ["File membawa data tentang data.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Metadata file bisa membocorkan lokasi, waktu, dan perangkat; bersihkan sebelum publikasi dan periksa yang sudah terlanjur keluar.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Metadata file bisa membocorkan lokasi, waktu, dan perangkat; bersihkan sebelum publikasi dan periksa yang sudah terlanjur keluar.",
      ["Metadata membocorkan konteks", "Bersihkan sebelum unggah", "Periksa arsip publik"]
    ),
    sesi(
      "Domain intel subdomain yatim",
      "Pemeriksaan domain perusahaan menemukan subdomain lama menunjuk layanan cloud yang sudah dimatikan. Subdomain yatim seperti itu bisa diambil alih pihak lain.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Domain intel subdomain yatim",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Subdomain menunjuk layanan mati", "pengambilalihan mungkin"],
            ["Catatan DNS bisa diaudit", "bukti tersedia"],
            ["Inventaris DNS tidak ditinjau", "catatan yatim menumpuk"],
            ["Layanan aktif terinventarisasi", "yang yatim bisa dibedakan"],
            ["Subdomain memakai nama tepercaya perusahaan", "phishing meyakinkan"],
          ],
          [0, 2, 4],
          ["Subdomain yatim adalah pintu pengambilalihan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Domain intel memetakan subdomain dan catatan DNS; yang yatim dicabut agar tidak diambil alih untuk phishing atas nama perusahaan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Domain intel subdomain yatim",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Audit catatan DNS, cabut subdomain yatim, dan jadwalkan peninjauan domain berkala dengan pemilik tiap catatan", true, "Benar. Domain intel memetakan subdomain dan catatan DNS; yang yatim dicabut agar tidak diambil alih untuk phishing atas nama perusahaan."],
            ["Biarkan subdomain lama untuk kenangan", false, "Belum tepat. pintu pengambilalihan terbuka"],
            ["Ganti nama perusahaan", false, "Belum tepat. masalah DNS tidak selesai"],
          ],
          ["Subdomain yatim adalah pintu pengambilalihan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Domain intel memetakan subdomain dan catatan DNS; yang yatim dicabut agar tidak diambil alih untuk phishing atas nama perusahaan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Domain intel subdomain yatim",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Catatan yatim", terima: ["Dicabut setelah diverifikasi mati"], opsi: ["Dicabut setelah diverifikasi mati", "Dibiarkan menunjuk layanan mati"] },
            { label: "Peninjauan DNS", terima: ["Berkala berpenilik tiap catatan"], opsi: ["Berkala berpenilik tiap catatan", "Tidak pernah ditinjau"] },
          ],
          "Catatan yatim: {0}. Peninjauan DNS: {1}.",
          ["Subdomain yatim adalah pintu pengambilalihan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Domain intel memetakan subdomain dan catatan DNS; yang yatim dicabut agar tidak diambil alih untuk phishing atas nama perusahaan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Domain intel memetakan subdomain dan catatan DNS; yang yatim dicabut agar tidak diambil alih untuk phishing atas nama perusahaan.",
      ["Subdomain yatim berbahaya", "Audit DNS berkala", "Pemilik tiap catatan"]
    ),
    sesi(
      "Image verification foto viral",
      "Foto kerusakan fasilitas yang viral diklaim dari perusahaanmu, padahal mungkin foto lama dari tempat lain. Manajemen ingin segera membantah tanpa memeriksa.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Image verification foto viral",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Foto viral tersimpan untuk diperiksa", "bahan verifikasi ada"],
            ["Klaim foto belum terverifikasi", "kesimpulan prematur"],
            ["Foto mungkin lama dari tempat lain", "konteks bisa palsu"],
            ["Catatan fasilitas perusahaan tersedia", "pembanding nyata ada"],
            ["Bantahan tanpa bukti disiapkan", "kredibilitas dipertaruhkan"],
          ],
          [1, 2, 4],
          ["Periksa asal gambar sebelum bereaksi.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Verifikasi gambar memeriksa asal, waktu, dan konteks lewat pencarian balik dan petunjuk visual sebelum menyimpulkan atau membantah.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Image verification foto viral",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Verifikasi asal dan waktu foto, bandingkan petunjuk visual dengan fasilitas nyata, lalu tanggapi berdasarkan bukti", true, "Benar. Verifikasi gambar memeriksa asal, waktu, dan konteks lewat pencarian balik dan petunjuk visual sebelum menyimpulkan atau membantah."],
            ["Bantah segera tanpa memeriksa", false, "Belum tepat. bantahan bisa salah"],
            ["Akui saja agar cepat selesai", false, "Belum tepat. pengakuan palsu merugikan"],
          ],
          ["Periksa asal gambar sebelum bereaksi.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Verifikasi gambar memeriksa asal, waktu, dan konteks lewat pencarian balik dan petunjuk visual sebelum menyimpulkan atau membantah.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Image verification foto viral",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Verifikasi gambar", terima: ["Asal, waktu, konteks diperiksa"], opsi: ["Asal, waktu, konteks diperiksa", "Percaya klaim viral"] },
            { label: "Tanggapan publik", terima: ["Berdasarkan bukti terverifikasi"], opsi: ["Berdasarkan bukti terverifikasi", "Reaksi tanpa pemeriksaan"] },
          ],
          "Verifikasi gambar: {0}. Tanggapan publik: {1}.",
          ["Periksa asal gambar sebelum bereaksi.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Verifikasi gambar memeriksa asal, waktu, dan konteks lewat pencarian balik dan petunjuk visual sebelum menyimpulkan atau membantah.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Verifikasi gambar memeriksa asal, waktu, dan konteks lewat pencarian balik dan petunjuk visual sebelum menyimpulkan atau membantah.",
      ["Asal gambar diperiksa", "Konteks menentukan makna", "Bukti sebelum bantahan"]
    ),
    sesi(
      "Privacy dan etika OSINT",
      "Analis menemukan alamat rumah dan sekolah anak eksekutif dari sumber publik saat menilai paparan perusahaan. Ia ingin mencantumkannya lengkap di laporan sebagai bukti kemampuan.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Privacy dan etika OSINT",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Detail keluarga eksekutif ditemukan", "data membahayakan orang"],
            ["Rencana mencantumkan lengkap di laporan", "penyebaran memperbesar risiko"],
            ["Temuan berasal sumber publik sah", "cara perolehan tidak melanggar"],
            ["Tujuan penilaian paparan perusahaan terlampaui", "pengumpulan melebihi kebutuhan"],
            ["Risiko paparan nyata perlu disampaikan", "nilai defensif ada"],
          ],
          [0, 1, 3],
          ["Publik tidak berarti bebas disebar.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "OSINT etis membatasi tujuan, meminimalkan data pribadi, dan tidak menyebar detail yang membahayakan; laporkan risiko secara umum ke pihak berwenang.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Privacy dan etika OSINT",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Sampaikan risiko secara umum tanpa detail membahayakan, sarankan pengurangan jejak, dan hapus data pribadi tak perlu", true, "Benar. OSINT etis membatasi tujuan, meminimalkan data pribadi, dan tidak menyebar detail yang membahayakan; laporkan risiko secara umum ke pihak berwenang."],
            ["Cantumkan lengkap sebagai bukti kemampuan", false, "Belum tepat. doxxing berkedok laporan"],
            ["Bagikan ke seluruh karyawan", false, "Belum tepat. penyebaran membahayakan keluarga"],
          ],
          ["Publik tidak berarti bebas disebar.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "OSINT etis membatasi tujuan, meminimalkan data pribadi, dan tidak menyebar detail yang membahayakan; laporkan risiko secara umum ke pihak berwenang.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Privacy dan etika OSINT",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Isi laporan", terima: ["Risiko umum tanpa detail membahayakan"], opsi: ["Risiko umum tanpa detail membahayakan", "Alamat dan sekolah anak lengkap"] },
            { label: "Data pribadi temuan", terima: ["Diminimalkan dan dihapus yang tak perlu"], opsi: ["Diminimalkan dan dihapus yang tak perlu", "Disimpan selamanya"] },
          ],
          "Isi laporan: {0}. Data pribadi temuan: {1}.",
          ["Publik tidak berarti bebas disebar.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "OSINT etis membatasi tujuan, meminimalkan data pribadi, dan tidak menyebar detail yang membahayakan; laporkan risiko secara umum ke pihak berwenang.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "OSINT etis membatasi tujuan, meminimalkan data pribadi, dan tidak menyebar detail yang membahayakan; laporkan risiko secara umum ke pihak berwenang.",
      ["Etika membatasi OSINT", "Minimisasi data pribadi", "Jangan sebar yang membahayakan"]
    ),
    sesi(
      "Source validation klaim kebocoran",
      "Akun anonim mengklaim data pelanggan perusahaan bocor dan menjual contohnya. Belum ada sumber independen yang menguatkan dan contohnya mirip data lama.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Source validation klaim kebocoran",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Klaim dari akun anonim penjual", "kepentingan meragukan"],
            ["Contoh data bisa dibandingkan internal", "verifikasi teknis mungkin"],
            ["Contoh mirip data lama", "kebaruan diragukan"],
            ["Log sistem perusahaan tersedia", "jejak kebocoran bisa dicari"],
            ["Tidak ada penguat independen", "kesimpulan belum berdasar"],
          ],
          [0, 2, 4],
          ["Klaim anonim butuh penguat.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Validasi sumber menilai penerbit, kepentingan, kebaruan, dan penguat independen sebelum kesimpulan; satu unggahan bukan bukti.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Source validation klaim kebocoran",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Nilai keandalan sumber, bandingkan contoh dengan data internal secara aman, cari penguat independen, dan nyatakan tingkat keyakinan", true, "Benar. Validasi sumber menilai penerbit, kepentingan, kebaruan, dan penguat independen sebelum kesimpulan; satu unggahan bukan bukti."],
            ["Umumkan kebocoran berdasarkan klaim saja", false, "Belum tepat. kepanikan tanpa bukti"],
            ["Abaikan total tanpa memeriksa", false, "Belum tepat. kebocoran nyata bisa terlewat"],
          ],
          ["Klaim anonim butuh penguat.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Validasi sumber menilai penerbit, kepentingan, kebaruan, dan penguat independen sebelum kesimpulan; satu unggahan bukan bukti.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Source validation klaim kebocoran",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Penilaian klaim", terima: ["Sumber, kebaruan, penguat dinilai"], opsi: ["Sumber, kebaruan, penguat dinilai", "Percaya unggahan tunggal"] },
            { label: "Kesimpulan", terima: ["Tingkat keyakinan dinyatakan"], opsi: ["Tingkat keyakinan dinyatakan", "Vonis tanpa bukti"] },
          ],
          "Penilaian klaim: {0}. Kesimpulan: {1}.",
          ["Klaim anonim butuh penguat.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Validasi sumber menilai penerbit, kepentingan, kebaruan, dan penguat independen sebelum kesimpulan; satu unggahan bukan bukti.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Validasi sumber menilai penerbit, kepentingan, kebaruan, dan penguat independen sebelum kesimpulan; satu unggahan bukan bukti.",
      ["Sumber dinilai kritis", "Penguat independen dicari", "Keyakinan dinyatakan jujur"]
    ),
    sesi(
      "Report OSINT yang ditindaklanjuti",
      "Laporan OSINT triwulanan perusahaan asuransi berisi 90 halaman tangkapan layar tanpa prioritas. Tidak ada perbaikan yang terjadi dari laporan sebelumnya.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Report OSINT yang ditindaklanjuti",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Temuan paparan nyata terkumpul", "bahan laporan ada"],
            ["Sembilan puluh halaman tanpa prioritas", "temuan tenggelam"],
            ["Tidak ada pemilik perbaikan", "tindakan tak terjadi"],
            ["Manajemen membaca ringkasan", "format ringkas akan dipakai"],
            ["Data pribadi berlebih di laporan", "minimisasi dilanggar"],
          ],
          [1, 2, 4],
          ["Laporan dinilai dari tindakan yang lahir.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Laporan OSINT yang baik menyaring temuan berisiko dengan bukti, keyakinan, rekomendasi berpenilik, dan ringkasan keputusan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Report OSINT yang ditindaklanjuti",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Saring temuan menurut risiko, beri bukti dan rekomendasi berpenilik bertenggat, dan ringkas untuk pengambil keputusan", true, "Benar. Laporan OSINT yang baik menyaring temuan berisiko dengan bukti, keyakinan, rekomendasi berpenilik, dan ringkasan keputusan."],
            ["Tambah tangkapan layar agar lengkap", false, "Belum tepat. kebisingan membesar"],
            ["Kirim laporan ke semua karyawan", false, "Belum tepat. paparan menyebar"],
          ],
          ["Laporan dinilai dari tindakan yang lahir.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Laporan OSINT yang baik menyaring temuan berisiko dengan bukti, keyakinan, rekomendasi berpenilik, dan ringkasan keputusan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Report OSINT yang ditindaklanjuti",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Isi laporan", terima: ["Prioritas risiko, bukti, rekomendasi berpenilik"], opsi: ["Prioritas risiko, bukti, rekomendasi berpenilik", "Semua tangkapan layar"] },
            { label: "Keberhasilan laporan", terima: ["Perbaikan terjadi dan tak berulang"], opsi: ["Perbaikan terjadi dan tak berulang", "Halaman makin tebal"] },
          ],
          "Isi laporan: {0}. Keberhasilan laporan: {1}.",
          ["Laporan dinilai dari tindakan yang lahir.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Laporan OSINT yang baik menyaring temuan berisiko dengan bukti, keyakinan, rekomendasi berpenilik, dan ringkasan keputusan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Laporan OSINT yang baik menyaring temuan berisiko dengan bukti, keyakinan, rekomendasi berpenilik, dan ringkasan keputusan.",
      ["Prioritas menggerakkan tindakan", "Pemilik dan tenggat jelas", "Minimisasi sampai laporan"]
    ),
  ],
  80: [
    sesi(
      "Volumetric attack membanjiri pipa",
      "Situs perusahaan travel lumpuh saat promo karena lalu lintas raksasa menjenuhkan jalur internet. Server sendiri sehat tetapi pengguna sah tidak bisa lewat.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Volumetric attack membanjiri pipa",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Jalur internet jenuh lalu lintas raksasa", "kapasitas pipa habis"],
            ["CDN sudah dipakai sebagian", "jalur mitigasi hulu tersedia"],
            ["Server sehat tetapi tak terjangkau", "masalah di jaringan hulu"],
            ["Penyedia internet bisa dihubungi", "eskalasi hulu mungkin"],
            ["Penyaringan hanya di server sendiri", "terlambat dan tak cukup kapasitas"],
          ],
          [0, 2, 4],
          ["Banjir disaring sebelum pipa sempit.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Serangan volumetrik menyerang kapasitas jaringan; penyaringan harus terjadi di hulu berkapasitas besar seperti CDN atau penyedia mitigasi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Volumetric attack membanjiri pipa",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Alihkan lalu lintas lewat mitigasi hulu berkapasitas besar, aktifkan mode serangan, dan pantau pengguna sah tetap lewat", true, "Benar. Serangan volumetrik menyerang kapasitas jaringan; penyaringan harus terjadi di hulu berkapasitas besar seperti CDN atau penyedia mitigasi."],
            ["Tambah server aplikasi", false, "Belum tepat. pipa tetap jenuh"],
            ["Blokir semua lalu lintas luar negeri", false, "Belum tepat. pelanggan sah ikut terputus"],
          ],
          ["Banjir disaring sebelum pipa sempit.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Serangan volumetrik menyerang kapasitas jaringan; penyaringan harus terjadi di hulu berkapasitas besar seperti CDN atau penyedia mitigasi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Volumetric attack membanjiri pipa",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Titik saring", terima: ["Hulu berkapasitas besar sebelum pipa sempit"], opsi: ["Hulu berkapasitas besar sebelum pipa sempit", "Di server sendiri saja"] },
            { label: "Keberhasilan", terima: ["Pengguna sah tetap bisa transaksi"], opsi: ["Pengguna sah tetap bisa transaksi", "Server sehat tapi tak terjangkau"] },
          ],
          "Titik saring: {0}. Keberhasilan: {1}.",
          ["Banjir disaring sebelum pipa sempit.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Serangan volumetrik menyerang kapasitas jaringan; penyaringan harus terjadi di hulu berkapasitas besar seperti CDN atau penyedia mitigasi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Serangan volumetrik menyerang kapasitas jaringan; penyaringan harus terjadi di hulu berkapasitas besar seperti CDN atau penyedia mitigasi.",
      ["Volumetrik menyerang pipa", "Saring di hulu besar", "Ukur pengguna sah lewat"]
    ),
    sesi(
      "Protocol attack menghabiskan koneksi",
      "Server perusahaan pembayaran kehabisan tabel koneksi oleh banjir permintaan jabat tangan setengah terbuka. Bandwidth tidak penuh tetapi koneksi baru ditolak.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Protocol attack menghabiskan koneksi",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Pola serangan terlihat di log jaringan", "diagnosis jelas"],
            ["Tabel koneksi penuh jabat tangan setengah", "sumber daya protokol habis"],
            ["Koneksi sah baru ditolak", "layanan lumpuh"],
            ["Penyedia mitigasi mendukung saring protokol", "bantuan hulu tersedia"],
            ["Tidak ada batas koneksi per sumber", "banjir tak terkendali"],
          ],
          [1, 2, 4],
          ["Koneksi habis walau pipa lega.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Serangan protokol menghabiskan sumber daya koneksi; pertahanan memakai penyaringan hulu, batas koneksi, dan pengaturan antrean yang tepat.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Protocol attack menghabiskan koneksi",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Aktifkan mitigasi protokol di hulu, batasi koneksi setengah terbuka, dan pantau keberhasilan koneksi sah", true, "Benar. Serangan protokol menghabiskan sumber daya koneksi; pertahanan memakai penyaringan hulu, batas koneksi, dan pengaturan antrean yang tepat."],
            ["Tambah bandwidth saja", false, "Belum tepat. tabel koneksi tetap habis"],
            ["Restart server berulang", false, "Belum tepat. serangan mengisi lagi"],
          ],
          ["Koneksi habis walau pipa lega.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Serangan protokol menghabiskan sumber daya koneksi; pertahanan memakai penyaringan hulu, batas koneksi, dan pengaturan antrean yang tepat.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Protocol attack menghabiskan koneksi",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pertahanan protokol", terima: ["Saring hulu dan batasi koneksi setengah"], opsi: ["Saring hulu dan batasi koneksi setengah", "Bandwidth lebih besar saja"] },
            { label: "Pemantauan", terima: ["Koneksi sah berhasil terukur"], opsi: ["Koneksi sah berhasil terukur", "Hanya lihat bandwidth"] },
          ],
          "Pertahanan protokol: {0}. Pemantauan: {1}.",
          ["Koneksi habis walau pipa lega.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Serangan protokol menghabiskan sumber daya koneksi; pertahanan memakai penyaringan hulu, batas koneksi, dan pengaturan antrean yang tepat.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Serangan protokol menghabiskan sumber daya koneksi; pertahanan memakai penyaringan hulu, batas koneksi, dan pengaturan antrean yang tepat.",
      ["Protokol menghabiskan koneksi", "Batasi setengah terbuka", "Saring di hulu"]
    ),
    sesi(
      "Application layer request mahal",
      "Situs e-commerce lambat oleh sedikit request ke pencarian dan laporan mahal yang diulang terus. Volume kecil tetapi CPU server habis.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Application layer request mahal",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Request pencarian mahal diulang terus", "CPU habis oleh sedikit lalu lintas"],
            ["Tidak ada cache hasil pencarian", "kerja mahal berulang"],
            ["Endpoint mahal teridentifikasi", "sasaran pertahanan jelas"],
            ["Rate limit hanya per alamat kasar", "pola perilaku lolos"],
            ["CDN mendukung cache dan aturan", "alat mitigasi tersedia"],
          ],
          [0, 1, 3],
          ["Sedikit request mahal bisa melumpuhkan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Serangan lapis aplikasi menyerang request mahal; pertahanan memakai cache, rate limit per perilaku, dan tantangan bot yang proporsional.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Application layer request mahal",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Cache hasil yang bisa, batasi laju per perilaku pada endpoint mahal, dan tantang bot tanpa menghalangi pelanggan sah", true, "Benar. Serangan lapis aplikasi menyerang request mahal; pertahanan memakai cache, rate limit per perilaku, dan tantangan bot yang proporsional."],
            ["Blokir endpoint pencarian untuk semua", false, "Belum tepat. fitur bisnis mati"],
            ["Tambah CPU tanpa batas", false, "Belum tepat. biaya membengkak serangan menang"],
          ],
          ["Sedikit request mahal bisa melumpuhkan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Serangan lapis aplikasi menyerang request mahal; pertahanan memakai cache, rate limit per perilaku, dan tantangan bot yang proporsional.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Application layer request mahal",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Perlindungan endpoint", terima: ["Cache, rate limit perilaku, tantangan bot"], opsi: ["Cache, rate limit perilaku, tantangan bot", "Dibiarkan mahal tanpa batas"] },
            { label: "Pelanggan sah", terima: ["Tetap bisa mencari dan membeli"], opsi: ["Tetap bisa mencari dan membeli", "Ikut terblokir semua"] },
          ],
          "Perlindungan endpoint: {0}. Pelanggan sah: {1}.",
          ["Sedikit request mahal bisa melumpuhkan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Serangan lapis aplikasi menyerang request mahal; pertahanan memakai cache, rate limit per perilaku, dan tantangan bot yang proporsional.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Serangan lapis aplikasi menyerang request mahal; pertahanan memakai cache, rate limit per perilaku, dan tantangan bot yang proporsional.",
      ["Request mahal sasaran serangan", "Cache mengurangi kerja", "Batas per perilaku"]
    ),
    sesi(
      "CDN scrubbing saat serangan",
      "Perusahaan media belum mengarahkan semua lalu lintas lewat CDN. Saat serangan datang, alamat asal server diketahui dan diserang langsung melewati CDN.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: CDN scrubbing saat serangan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Alamat asal server diketahui publik", "serangan melewati CDN"],
            ["CDN dengan scrubbing tersedia", "kapasitas saring ada"],
            ["Sebagian lalu lintas tak lewat CDN", "jalur tak tersaring"],
            ["DNS bisa diarahkan penuh", "pengalihan mungkin"],
            ["Asal menerima koneksi dari mana pun", "perisai bisa dilewati"],
          ],
          [0, 2, 4],
          ["Asal yang terekspos melewati perisai.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Scrubbing CDN efektif bila lalu lintas wajib lewat CDN dan asal server disembunyikan serta hanya menerima dari CDN.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: CDN scrubbing saat serangan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Arahkan semua lalu lintas lewat CDN, sembunyikan dan kunci asal hanya untuk CDN, dan uji mode serangan", true, "Benar. Scrubbing CDN efektif bila lalu lintas wajib lewat CDN dan asal server disembunyikan serta hanya menerima dari CDN."],
            ["Aktifkan scrubbing tanpa mengunci asal", false, "Belum tepat. penyerang tetap langsung ke asal"],
            ["Sembunyikan asal tanpa CDN", false, "Belum tepat. tidak ada kapasitas saring"],
          ],
          ["Asal yang terekspos melewati perisai.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Scrubbing CDN efektif bila lalu lintas wajib lewat CDN dan asal server disembunyikan serta hanya menerima dari CDN.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan CDN scrubbing saat serangan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Jalur lalu lintas", terima: ["Wajib lewat CDN scrubbing"], opsi: ["Wajib lewat CDN scrubbing", "Sebagian langsung ke asal"] },
            { label: "Asal server", terima: ["Tersembunyi, hanya menerima CDN"], opsi: ["Tersembunyi, hanya menerima CDN", "Terbuka untuk semua"] },
          ],
          "Jalur lalu lintas: {0}. Asal server: {1}.",
          ["Asal yang terekspos melewati perisai.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Scrubbing CDN efektif bila lalu lintas wajib lewat CDN dan asal server disembunyikan serta hanya menerima dari CDN.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Scrubbing CDN efektif bila lalu lintas wajib lewat CDN dan asal server disembunyikan serta hanya menerima dari CDN.",
      ["Semua lewat CDN", "Asal dikunci tersembunyi", "Uji mode serangan"]
    ),
    sesi(
      "Rate limiting yang adil",
      "API perusahaan logistik dibanjiri request dari sedikit kunci. Rate limit global yang dipasang justru memblokir semua pelanggan saat jam sibuk.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Rate limiting yang adil",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Kunci API per pelanggan teridentifikasi", "pembatasan per klien mungkin"],
            ["Banjir dari sedikit kunci API", "pelaku terkonsentrasi"],
            ["Batas global memblokir semua pelanggan", "hukuman kolektif"],
            ["Pola pemakaian normal diketahui", "kuota wajar bisa ditetapkan"],
            ["Kuota tak sesuai kebutuhan klien", "pelanggan besar ikut tersendat"],
          ],
          [1, 2, 4],
          ["Batasi pelaku, bukan semua orang.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Rate limit yang adil membatasi per klien dan perilaku dengan kuota sesuai kebutuhan, melindungi layanan tanpa menghukum pelanggan sah.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Rate limiting yang adil",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Terapkan rate limit per kunci dan perilaku dengan kuota kebutuhan, beri respons batas yang jelas, dan pantau pelanggan sah", true, "Benar. Rate limit yang adil membatasi per klien dan perilaku dengan kuota sesuai kebutuhan, melindungi layanan tanpa menghukum pelanggan sah."],
            ["Turunkan batas global lebih rendah", false, "Belum tepat. semua pelanggan makin terblokir"],
            ["Matikan rate limit agar adil", false, "Belum tepat. banjir melumpuhkan API"],
          ],
          ["Batasi pelaku, bukan semua orang.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Rate limit yang adil membatasi per klien dan perilaku dengan kuota sesuai kebutuhan, melindungi layanan tanpa menghukum pelanggan sah.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Rate limiting yang adil",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pembatasan laju", terima: ["Per kunci dan perilaku berkuota wajar"], opsi: ["Per kunci dan perilaku berkuota wajar", "Global memblokir semua"] },
            { label: "Respons batas", terima: ["Jelas agar klien sah menyesuaikan"], opsi: ["Jelas agar klien sah menyesuaikan", "Putus tanpa keterangan"] },
          ],
          "Pembatasan laju: {0}. Respons batas: {1}.",
          ["Batasi pelaku, bukan semua orang.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Rate limit yang adil membatasi per klien dan perilaku dengan kuota sesuai kebutuhan, melindungi layanan tanpa menghukum pelanggan sah.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Rate limit yang adil membatasi per klien dan perilaku dengan kuota sesuai kebutuhan, melindungi layanan tanpa menghukum pelanggan sah.",
      ["Batas per pelaku", "Kuota sesuai kebutuhan", "Pelanggan sah terlindungi"]
    ),
    sesi(
      "Anycast menyebar beban serangan",
      "Layanan DNS perusahaan hanya di satu lokasi. Serangan ke lokasi itu melumpuhkan resolusi untuk semua cabang di Indonesia.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Anycast menyebar beban serangan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["DNS hanya satu lokasi", "titik gagal tunggal"],
            ["Serangan satu lokasi melumpuhkan semua", "dampak nasional"],
            ["Penyedia anycast tersedia", "solusi siap pakai"],
            ["Cabang jauh dilayani lokasi tunggal", "latensi dan risiko"],
            ["Catatan DNS terkelola rapi", "migrasi terbantu"],
          ],
          [0, 1, 3],
          ["Banyak titik, serangan terbagi.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Anycast mengumumkan alamat yang sama dari banyak lokasi sehingga beban dan serangan tersebar dan pengguna dilayani titik terdekat.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Anycast menyebar beban serangan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Pindahkan DNS ke anycast banyak lokasi, uji resolusi dari cabang, dan pantau kesehatan tiap titik", true, "Benar. Anycast mengumumkan alamat yang sama dari banyak lokasi sehingga beban dan serangan tersebar dan pengguna dilayani titik terdekat."],
            ["Perbesar server DNS tunggal", false, "Belum tepat. titik gagal tetap satu"],
            ["Buat DNS cadangan manual tak terumumkan", false, "Belum tepat. pengalihan lambat saat serangan"],
          ],
          ["Banyak titik, serangan terbagi.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Anycast mengumumkan alamat yang sama dari banyak lokasi sehingga beban dan serangan tersebar dan pengguna dilayani titik terdekat.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Anycast menyebar beban serangan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Arsitektur DNS", terima: ["Anycast banyak lokasi"], opsi: ["Anycast banyak lokasi", "Satu lokasi untuk semua"] },
            { label: "Pengujian", terima: ["Resolusi cabang terverifikasi"], opsi: ["Resolusi cabang terverifikasi", "Diasumsikan bekerja"] },
          ],
          "Arsitektur DNS: {0}. Pengujian: {1}.",
          ["Banyak titik, serangan terbagi.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Anycast mengumumkan alamat yang sama dari banyak lokasi sehingga beban dan serangan tersebar dan pengguna dilayani titik terdekat.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Anycast mengumumkan alamat yang sama dari banyak lokasi sehingga beban dan serangan tersebar dan pengguna dilayani titik terdekat.",
      ["Anycast menyebar beban", "Hilangkan titik gagal", "Uji dari cabang"]
    ),
    sesi(
      "Runbook DDoS saat promo",
      "Menjelang promo besar, tim e-commerce belum punya runbook DDoS. Kontak penyedia mitigasi dan ambang aktivasi mode serangan tidak jelas.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Runbook DDoS saat promo",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Runbook DDoS belum ada", "respons improvisasi"],
            ["Mitigasi CDN tersedia", "alat respons ada"],
            ["Kontak penyedia mitigasi tidak jelas", "eskalasi terlambat"],
            ["Jadwal promo diketahui", "persiapan bisa direncanakan"],
            ["Ambang mode serangan tak ditetapkan", "keputusan ragu saat krisis"],
          ],
          [0, 2, 4],
          ["Siapkan sebelum promo, bukan saat banjir.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Runbook DDoS menetapkan pemantauan, ambang aktivasi, kontak penyedia, dan komunikasi pelanggan sebelum serangan terjadi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Runbook DDoS saat promo",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tulis dan latih runbook berisi ambang aktivasi, kontak, langkah mitigasi, dan komunikasi, lalu uji sebelum promo", true, "Benar. Runbook DDoS menetapkan pemantauan, ambang aktivasi, kontak penyedia, dan komunikasi pelanggan sebelum serangan terjadi."],
            ["Percaya CDN menangani semuanya otomatis", false, "Belum tepat. aktivasi dan komunikasi tetap butuh manusia"],
            ["Susun runbook saat serangan pertama", false, "Belum tepat. terlambat"],
          ],
          ["Siapkan sebelum promo, bukan saat banjir.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Runbook DDoS menetapkan pemantauan, ambang aktivasi, kontak penyedia, dan komunikasi pelanggan sebelum serangan terjadi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Runbook DDoS saat promo",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Isi runbook", terima: ["Ambang, kontak, langkah, komunikasi"], opsi: ["Ambang, kontak, langkah, komunikasi", "Daftar alat saja"] },
            { label: "Latihan", terima: ["Diuji sebelum promo besar"], opsi: ["Diuji sebelum promo besar", "Belum pernah dilatih"] },
          ],
          "Isi runbook: {0}. Latihan: {1}.",
          ["Siapkan sebelum promo, bukan saat banjir.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Runbook DDoS menetapkan pemantauan, ambang aktivasi, kontak penyedia, dan komunikasi pelanggan sebelum serangan terjadi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Runbook DDoS menetapkan pemantauan, ambang aktivasi, kontak penyedia, dan komunikasi pelanggan sebelum serangan terjadi.",
      ["Runbook sebelum krisis", "Ambang aktivasi jelas", "Latih tim respons"]
    ),
    sesi(
      "Postmortem setelah serangan",
      "Setelah serangan DDoS mereda, tim langsung kembali ke pekerjaan biasa. Celah asal server terekspos dan lambatnya aktivasi mitigasi tidak dicatat untuk diperbaiki.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Postmortem setelah serangan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Log serangan tersimpan", "bahan garis waktu ada"],
            ["Tidak ada postmortem setelah serangan", "pelajaran terbuang"],
            ["Asal server terekspos belum diperbaiki", "serangan berikut lebih mudah"],
            ["Tim masih ingat kejadian", "wawancara segar mungkin"],
            ["Aktivasi mitigasi lambat tak dianalisis", "kelambatan berulang"],
          ],
          [1, 2, 4],
          ["Serangan selesai, pelajaran dimulai.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Postmortem tanpa menyalahkan mengubah serangan menjadi perbaikan: garis waktu, celah, dan tindakan berpenilik bertenggat.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Postmortem setelah serangan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Adakan postmortem tanpa menyalahkan, tetapkan perbaikan berpenilik dan tenggat, dan uji kesiapan menghadapi serangan berikut", true, "Benar. Postmortem tanpa menyalahkan mengubah serangan menjadi perbaikan: garis waktu, celah, dan tindakan berpenilik bertenggat."],
            ["Salahkan penyedia mitigasi saja", false, "Belum tepat. celah sendiri tak diperbaiki"],
            ["Lupakan karena layanan sudah pulih", false, "Belum tepat. serangan berikut mengulang dampak"],
          ],
          ["Serangan selesai, pelajaran dimulai.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Postmortem tanpa menyalahkan mengubah serangan menjadi perbaikan: garis waktu, celah, dan tindakan berpenilik bertenggat.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Postmortem setelah serangan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Postmortem", terima: ["Garis waktu, celah, tindakan berpenilik"], opsi: ["Garis waktu, celah, tindakan berpenilik", "Tidak dilakukan"] },
            { label: "Perbaikan", terima: ["Bertenggat dan diuji kesiapannya"], opsi: ["Bertenggat dan diuji kesiapannya", "Wacana tanpa tenggat"] },
          ],
          "Postmortem: {0}. Perbaikan: {1}.",
          ["Serangan selesai, pelajaran dimulai.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Postmortem tanpa menyalahkan mengubah serangan menjadi perbaikan: garis waktu, celah, dan tindakan berpenilik bertenggat.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Postmortem tanpa menyalahkan mengubah serangan menjadi perbaikan: garis waktu, celah, dan tindakan berpenilik bertenggat.",
      ["Postmortem tanpa menyalahkan", "Perbaikan berpenilik", "Uji kesiapan berikut"]
    ),
  ],
}
