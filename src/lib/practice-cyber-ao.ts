import type { PracticeSession } from "./practice"
import { isi, pilih, sesi, tandai } from "./practice-build"

/* Praktik Keamanan Siber course 81-82 (16 lesson): Protective DNS dan Browser Security */

export const PRACTICE_CYBER_AO: Record<number, PracticeSession[]> = {
  81: [
    sesi(
      "RPZ memutus phishing absensi",
      "Staf dinas di Jawa Barat mengklik tautan portal absensi palsu, tetapi browser menampilkan error dan log resolver mencatat host yang mencoba. Tim IT ingin memastikan blokir ini memang kebijakan, bukan gangguan DNS.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: RPZ memutus phishing absensi",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Domain palsu dijawab NXDOMAIN oleh resolver kantor", "kebijakan RPZ bekerja"],
            ["Satu laptop mencoba 40 domain C2 sejam", "indikasi infeksi aktif"],
            ["Staf bisa dihubungi untuk edukasi", "tindak lanjut manusiawi"],
            ["Antivirus di laptop masih aktif", "lapisan lain tetap ada"],
            ["Firewall perimeter normal", "tidak ada anomali"],
          ],
          [0, 1, 2],
          ["Blokir sebelum koneksi terbentuk.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "RPZ membuat resolver menjawab domain berbahaya dengan NXDOMAIN atau sinkhole sehingga koneksi tidak pernah terbentuk; blokir adalah satu lapisan, bukan pengganti EDR dan patching.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: RPZ memutus phishing absensi",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Isolasi dan periksa laptop yang berulang mencoba C2, edukasi staf yang mengklik, dan kirim log blokir ke SIEM", true, "Benar. RPZ membuat resolver menjawab domain berbahaya dengan NXDOMAIN atau sinkhole sehingga koneksi tidak pernah terbentuk; blokir adalah satu lapisan, bukan pengganti EDR dan patching."],
            ["Abaikan karena semua koneksi terblokir", false, "Belum tepat. host terinfeksi dibiarkan"],
            ["Matikan RPZ agar error hilang", false, "Belum tepat. perlindungan dicabut"],
          ],
          ["Blokir sebelum koneksi terbentuk.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "RPZ membuat resolver menjawab domain berbahaya dengan NXDOMAIN atau sinkhole sehingga koneksi tidak pernah terbentuk; blokir adalah satu lapisan, bukan pengganti EDR dan patching.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan RPZ memutus phishing absensi",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Aksi blokir", terima: ["NXDOMAIN tercatat di SIEM"], opsi: ["NXDOMAIN tercatat di SIEM", "Dibiarkan lolos"] },
            { label: "Host berulang", terima: ["Diisolasi dan diselidiki"], opsi: ["Diisolasi dan diselidiki", "Diabaikan karena terblokir"] },
          ],
          "Aksi blokir: {0}. Host berulang: {1}.",
          ["Blokir sebelum koneksi terbentuk.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "RPZ membuat resolver menjawab domain berbahaya dengan NXDOMAIN atau sinkhole sehingga koneksi tidak pernah terbentuk; blokir adalah satu lapisan, bukan pengganti EDR dan patching.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "RPZ membuat resolver menjawab domain berbahaya dengan NXDOMAIN atau sinkhole sehingga koneksi tidak pernah terbentuk; blokir adalah satu lapisan, bukan pengganti EDR dan patching.",
      ["RPZ menjawab berdasarkan kebijakan", "Blokir mendahului koneksi", "Host berulang tetap insiden"]
    ),
    sesi(
      "Feed lambat membiarkan phishing baru",
      "Bank daerah di Sulawesi menemukan domain tiruan aplikasinya didaftarkan pagi hari untuk SMS phishing. Feed penyedia baru memblokirnya dua hari kemudian, setelah kampanye selesai.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Feed lambat membiarkan phishing baru",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Domain tiruan lolos dua hari", "feed terlalu lambat"],
            ["Kampanye SMS sudah selesai saat terblokir", "perlindungan terlambat"],
            ["Tidak ada daftar blokir lokal", "celah merek sendiri"],
            ["Feed memuat jutaan domain", "jumlah bukan kualitas"],
            ["Resolver kantor berfungsi normal", "bukan sumber masalah"],
          ],
          [0, 1, 2],
          ["Kecepatan dari temuan ke blokir kuncinya.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Kualitas threat feed diukur dari kecepatan dan akurasi, bukan jumlah indikator; indikator lokal untuk merek sendiri menutup celah feed global.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Feed lambat membiarkan phishing baru",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tambahkan domain tiruan ke daftar lokal segera, laporkan ke penyedia feed, dan nilai feed dari kecepatan update serta akurasi", true, "Benar. Kualitas threat feed diukur dari kecepatan dan akurasi, bukan jumlah indikator; indikator lokal untuk merek sendiri menutup celah feed global."],
            ["Pilih feed dengan daftar blokir terbesar", false, "Belum tepat. jumlah tidak menjamin tepat waktu"],
            ["Tunggu feed global memperbarui sendiri", false, "Belum tepat. kampanye berikutnya lolos lagi"],
          ],
          ["Kecepatan dari temuan ke blokir kuncinya.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Kualitas threat feed diukur dari kecepatan dan akurasi, bukan jumlah indikator; indikator lokal untuk merek sendiri menutup celah feed global.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Feed lambat membiarkan phishing baru",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Indikator lokal", terima: ["Domain tiruan diblokir hari yang sama"], opsi: ["Domain tiruan diblokir hari yang sama", "Menunggu feed global"] },
            { label: "Kriteria feed", terima: ["Kecepatan dan akurasi terukur"], opsi: ["Kecepatan dan akurasi terukur", "Jumlah domain terbanyak"] },
          ],
          "Indikator lokal: {0}. Kriteria feed: {1}.",
          ["Kecepatan dari temuan ke blokir kuncinya.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Kualitas threat feed diukur dari kecepatan dan akurasi, bukan jumlah indikator; indikator lokal untuk merek sendiri menutup celah feed global.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Kualitas threat feed diukur dari kecepatan dan akurasi, bukan jumlah indikator; indikator lokal untuk merek sendiri menutup celah feed global.",
      ["Feed adalah otak protective DNS", "Indikator lokal menutup celah", "Akurasi mengalahkan ukuran"]
    ),
    sesi(
      "Kategori konten bukan capaian keamanan",
      "Rumah sakit di Yogyakarta melaporkan 90 persen blokir protective DNS adalah streaming dan media sosial, sementara blokir phishing hampir nol. Manajemen mengira jaringan sangat aman.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Kategori konten bukan capaian keamanan",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Blokir phishing hampir nol", "kategori ancaman patut diperiksa"],
            ["Perangkat medis bisa browsing bebas", "allowlist belum diterapkan"],
            ["Laporan mencampur konten dan ancaman", "angka menyesatkan"],
            ["Kategori perjudian diblokir untuk staf", "kebijakan kantor sah"],
            ["Jurnal dokter terblokir kategori tak dikenal", "pengecualian per domain cukup"],
          ],
          [0, 1, 2],
          ["Pisahkan blokir ancaman dari kebijakan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Kategori ancaman dan kategori kebijakan kantor adalah dua hal berbeda; perangkat non-manusia paling aman dengan allowlist sempit.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Kategori konten bukan capaian keamanan",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Pisahkan laporan ancaman dari kebijakan, terapkan allowlist untuk perangkat medis, dan verifikasi kategori phishing aktif", true, "Benar. Kategori ancaman dan kategori kebijakan kantor adalah dua hal berbeda; perangkat non-manusia paling aman dengan allowlist sempit."],
            ["Klaim jaringan terbukti aman dari serangan", false, "Belum tepat. blokir konten bukan bukti keamanan"],
            ["Matikan kategori phishing karena jarang memblokir", false, "Belum tepat. perlindungan ancaman hilang"],
          ],
          ["Pisahkan blokir ancaman dari kebijakan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Kategori ancaman dan kategori kebijakan kantor adalah dua hal berbeda; perangkat non-manusia paling aman dengan allowlist sempit.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Kategori konten bukan capaian keamanan",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Laporan", terima: ["Ancaman dan kebijakan terpisah"], opsi: ["Ancaman dan kebijakan terpisah", "Semua blokir digabung"] },
            { label: "Perangkat medis", terima: ["Allowlist domain vendor saja"], opsi: ["Allowlist domain vendor saja", "Browsing bebas"] },
          ],
          "Laporan: {0}. Perangkat medis: {1}.",
          ["Pisahkan blokir ancaman dari kebijakan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Kategori ancaman dan kategori kebijakan kantor adalah dua hal berbeda; perangkat non-manusia paling aman dengan allowlist sempit.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Kategori ancaman dan kategori kebijakan kantor adalah dua hal berbeda; perangkat non-manusia paling aman dengan allowlist sempit.",
      ["Kategori memblokir per kelompok", "Konten bukan kontrol ancaman", "Allowlist untuk non-manusia"]
    ),
    sesi(
      "Log DNS bukan alat penilaian kinerja",
      "Perusahaan logistik di Bekasi menyimpan log DNS semua karyawan dua tahun dan bisa dibuka siapa saja di tim IT. Atasan meminta daftar situs seorang karyawan untuk penilaian kinerja.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Log DNS bukan alat penilaian kinerja",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Retensi dua tahun tanpa alasan", "terlalu lama"],
            ["Semua staf IT bisa melihat per pengguna", "akses terlalu longgar"],
            ["Permintaan di luar tujuan keamanan", "melanggar pembatasan tujuan"],
            ["Log membantu investigasi insiden", "manfaat sah"],
            ["Statistik kategori tersedia", "laporan agregat cukup"],
          ],
          [0, 1, 2],
          ["Tujuan log adalah keamanan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Log DNS adalah data pribadi yang mengungkap kebiasaan; retensi pendek, akses terbatas untuk investigasi, dan pembatasan tujuan sesuai UU PDP menjaga keseimbangannya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Log DNS bukan alat penilaian kinerja",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Tolak penggunaan untuk penilaian kinerja, pangkas retensi 30-90 hari, dan batasi akses per pengguna hanya investigasi yang disetujui", true, "Benar. Log DNS adalah data pribadi yang mengungkap kebiasaan; retensi pendek, akses terbatas untuk investigasi, dan pembatasan tujuan sesuai UU PDP menjaga keseimbangannya."],
            ["Berikan daftar situs karena log milik perusahaan", false, "Belum tepat. melanggar prinsip pembatasan tujuan"],
            ["Berikan sebagian agar atasan puas", false, "Belum tepat. tetap penyalahgunaan tujuan"],
          ],
          ["Tujuan log adalah keamanan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Log DNS adalah data pribadi yang mengungkap kebiasaan; retensi pendek, akses terbatas untuk investigasi, dan pembatasan tujuan sesuai UU PDP menjaga keseimbangannya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Log DNS bukan alat penilaian kinerja",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Retensi", terima: ["30-90 hari lalu hapus atau agregasi"], opsi: ["30-90 hari lalu hapus atau agregasi", "Bertahun-tahun"] },
            { label: "Akses per pengguna", terima: ["Investigasi disetujui dan tercatat"], opsi: ["Investigasi disetujui dan tercatat", "Semua staf IT bebas"] },
          ],
          "Retensi: {0}. Akses per pengguna: {1}.",
          ["Tujuan log adalah keamanan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Log DNS adalah data pribadi yang mengungkap kebiasaan; retensi pendek, akses terbatas untuk investigasi, dan pembatasan tujuan sesuai UU PDP menjaga keseimbangannya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Log DNS adalah data pribadi yang mengungkap kebiasaan; retensi pendek, akses terbatas untuk investigasi, dan pembatasan tujuan sesuai UU PDP menjaga keseimbangannya.",
      ["Log DNS data pribadi sensitif", "Retensi pendek dan akses ketat", "Tujuan terbatas dijaga"]
    ),
    sesi(
      "DoH browser membutakan resolver",
      "Kantor akuntan di Jakarta heran protective DNS jarang memblokir apa pun padahal staf aktif browsing. Browser ternyata memakai DoH bawaan ke resolver publik.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: DoH browser membutakan resolver",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Hampir tidak ada query tercatat", "jalur query bocor"],
            ["Browser memakai DoH publik", "bypass kebijakan"],
            ["Port 53 keluar terbuka bebas", "egress DNS tak terkontrol"],
            ["Layanan protective DNS aktif", "bukan kerusakan layanan"],
            ["Staf aktif browsing", "aktivitas nyata ada"],
          ],
          [0, 1, 2],
          ["Query yang tak tercatat tak sampai resolver.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Bypass DoH membutakan protective DNS; solusinya DoH menuju resolver protective organisasi plus menutup port DNS keluar, bukan mematikan enkripsi DNS.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: DoH browser membutakan resolver",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Arahkan DoH browser terkelola ke resolver protective dan tolak port 53/853 keluar kecuali dari resolver resmi", true, "Benar. Bypass DoH membutakan protective DNS; solusinya DoH menuju resolver protective organisasi plus menutup port DNS keluar, bukan mematikan enkripsi DNS."],
            ["Ganti penyedia protective DNS", false, "Belum tepat. masalahnya jalur query, bukan layanan"],
            ["Matikan enkripsi DNS di semua perangkat pribadi", false, "Belum tepat. mengorbankan privasi yang sah"],
          ],
          ["Query yang tak tercatat tak sampai resolver.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Bypass DoH membutakan protective DNS; solusinya DoH menuju resolver protective organisasi plus menutup port DNS keluar, bukan mematikan enkripsi DNS.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan DoH browser membutakan resolver",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "DoH browser", terima: ["Ke resolver protective organisasi"], opsi: ["Ke resolver protective organisasi", "Ke resolver publik asing"] },
            { label: "Egress DNS", terima: ["Hanya resolver resmi yang keluar"], opsi: ["Hanya resolver resmi yang keluar", "Semua perangkat bebas"] },
          ],
          "DoH browser: {0}. Egress DNS: {1}.",
          ["Query yang tak tercatat tak sampai resolver.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Bypass DoH membutakan protective DNS; solusinya DoH menuju resolver protective organisasi plus menutup port DNS keluar, bukan mematikan enkripsi DNS.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Bypass DoH membutakan protective DNS; solusinya DoH menuju resolver protective organisasi plus menutup port DNS keluar, bukan mematikan enkripsi DNS.",
      ["Bypass membutakan tanpa mematikan", "Enkripsi tetap baik ke resolver berkebijakan", "Kontrol egress pasangan wajib"]
    ),
    sesi(
      "Domain antrean puskesmas terblokir",
      "Domain sistem antrean puskesmas di Jawa Timur terblokir karena IP hosting bersamanya pernah dipakai situs phishing. Layanan pasien terancam berhenti di jam sibuk.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Domain antrean puskesmas terblokir",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Domain sah kena imbas IP bersama", "false positive klasik"],
            ["Layanan pasien terancam berhenti", "dampak operasional nyata"],
            ["Belum ada jalur melapor di halaman blokir", "pengguna buntu"],
            ["Feed bekerja dengan reputasi", "heuristik memang bisa keliru"],
            ["Staf melapor ke tim IT", "jalur komunikasi ada"],
          ],
          [0, 1, 2],
          ["Pengecualian terkendali lebih aman dari bypass liar.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "False positive pasti terjadi; pengecualian sempit berbatas waktu dengan persetujuan dan laporan ke penyedia feed menjaga operasional tanpa membuka jaringan.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Domain antrean puskesmas terblokir",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Buat pengecualian sementara tercatat dengan persetujuan piket, verifikasi domain, lalu laporkan ke penyedia feed untuk koreksi permanen", true, "Benar. False positive pasti terjadi; pengecualian sempit berbatas waktu dengan persetujuan dan laporan ke penyedia feed menjaga operasional tanpa membuka jaringan."],
            ["Matikan protective DNS sampai besok", false, "Belum tepat. membuka seluruh jaringan"],
            ["Suruh kasir memakai DNS publik manual", false, "Belum tepat. bypass menyebar tanpa catatan"],
          ],
          ["Pengecualian terkendali lebih aman dari bypass liar.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "False positive pasti terjadi; pengecualian sempit berbatas waktu dengan persetujuan dan laporan ke penyedia feed menjaga operasional tanpa membuka jaringan.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Domain antrean puskesmas terblokir",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Pengecualian", terima: ["Sempit, tercatat, berbatas waktu"], opsi: ["Sempit, tercatat, berbatas waktu", "Seluruh jaringan dibuka"] },
            { label: "Koreksi permanen", terima: ["Dilaporkan ke penyedia feed"], opsi: ["Dilaporkan ke penyedia feed", "Dibiarkan salah klasifikasi"] },
          ],
          "Pengecualian: {0}. Koreksi permanen: {1}.",
          ["Pengecualian terkendali lebih aman dari bypass liar.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "False positive pasti terjadi; pengecualian sempit berbatas waktu dengan persetujuan dan laporan ke penyedia feed menjaga operasional tanpa membuka jaringan.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "False positive pasti terjadi; pengecualian sempit berbatas waktu dengan persetujuan dan laporan ke penyedia feed menjaga operasional tanpa membuka jaringan.",
      ["False positive dirancang penanganannya", "Pengecualian tercatat dan kedaluwarsa", "Koreksi feed memperbaiki semua"]
    ),
    sesi(
      "Gerai sunyi dari log resolver",
      "Ritel dengan 40 gerai merasa terlindungi protective DNS, tetapi 12 gerai tidak pernah muncul di log. Audit menemukan DHCP gerai masih memakai DNS modem ISP.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Gerai sunyi dari log resolver",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["12 gerai tak pernah muncul di log", "cakupan bocor"],
            ["DHCP gerai memakai DNS ISP", "jalur lama tertinggal"],
            ["Tidak ada uji blokir per lokasi", "perlindungan diasumsikan"],
            ["Kantor pusat terblokir phishing dengan baik", "pusat memang terlindungi"],
            ["Vendor melaporkan blokir tinggi", "angka pusat saja"],
          ],
          [0, 1, 2],
          ["Sunyi berarti bocor, bukan bersih.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Cakupan menentukan perlindungan nyata; ketiadaan log dari lokasi berarti query tidak lewat resolver, dan uji blokir berkala membuktikannya.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Gerai sunyi dari log resolver",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Seragamkan konfigurasi DNS semua gerai, uji domain blokir dari tiap lokasi, dan pantau volume query per segmen", true, "Benar. Cakupan menentukan perlindungan nyata; ketiadaan log dari lokasi berarti query tidak lewat resolver, dan uji blokir berkala membuktikannya."],
            ["Anggap gerai aman karena tidak ada blokir", false, "Belum tepat. ketiadaan log bukan bukti bersih"],
            ["Salahkan vendor soal kantor pusat", false, "Belum tepat. masalahnya cakupan lokal"],
          ],
          ["Sunyi berarti bocor, bukan bersih.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Cakupan menentukan perlindungan nyata; ketiadaan log dari lokasi berarti query tidak lewat resolver, dan uji blokir berkala membuktikannya.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Gerai sunyi dari log resolver",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Konfigurasi gerai", terima: ["Resolver protective seragam"], opsi: ["Resolver protective seragam", "DNS modem ISP dibiarkan"] },
            { label: "Verifikasi", terima: ["Uji blokir berkala tiap lokasi"], opsi: ["Uji blokir berkala tiap lokasi", "Diasumsikan bekerja"] },
          ],
          "Konfigurasi gerai: {0}. Verifikasi: {1}.",
          ["Sunyi berarti bocor, bukan bersih.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Cakupan menentukan perlindungan nyata; ketiadaan log dari lokasi berarti query tidak lewat resolver, dan uji blokir berkala membuktikannya.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Cakupan menentukan perlindungan nyata; ketiadaan log dari lokasi berarti query tidak lewat resolver, dan uji blokir berkala membuktikannya.",
      ["Cakupan adalah perlindungan nyata", "Cabang titik bocor tersering", "Uji membuktikan, bukan asumsi"]
    ),
    sesi(
      "Total blokir naik 300 persen",
      "Universitas di Makassar melaporkan total blokir naik 300 persen, tetapi 95 persen berasal dari satu laptop yang mencoba domain C2 sama berulang kali.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Total blokir naik 300 persen",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Satu laptop mendominasi blokir", "host terinfeksi berteriak"],
            ["Laporan mengklaim capaian keamanan", "angka menyesatkan pimpinan"],
            ["Tindak lanjut host belum dilacak", "temuan tak ditutup"],
            ["Blokir C2 bekerja", "kontrol berfungsi"],
            ["Data log tersedia lengkap", "bahan analisis ada"],
          ],
          [0, 1, 2],
          ["Metrik baik memicu tindakan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Metrik protective DNS yang bermakna adalah host unik, waktu pembersihan, cakupan, dan false positive; total blokir mentah tidak membuktikan keamanan membaik.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Total blokir naik 300 persen",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Laporkan satu host terinfeksi yang sedang dibersihkan, lacak host unik dan waktu pembersihannya, bukan total blokir", true, "Benar. Metrik protective DNS yang bermakna adalah host unik, waktu pembersihan, cakupan, dan false positive; total blokir mentah tidak membuktikan keamanan membaik."],
            ["Klaim keamanan meningkat 300 persen", false, "Belum tepat. total blokir bukan capaian"],
            ["Ganti protective DNS karena terlalu banyak memblokir", false, "Belum tepat. kontrol justru bekerja"],
          ],
          ["Metrik baik memicu tindakan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Metrik protective DNS yang bermakna adalah host unik, waktu pembersihan, cakupan, dan false positive; total blokir mentah tidak membuktikan keamanan membaik.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Total blokir naik 300 persen",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Metrik utama", terima: ["Host unik dan waktu pembersihan"], opsi: ["Host unik dan waktu pembersihan", "Total blokir mentah"] },
            { label: "Laporan pimpinan", terima: ["Risiko dan tindak lanjut jujur"], opsi: ["Risiko dan tindak lanjut jujur", "Angka besar tanpa konteks"] },
          ],
          "Metrik utama: {0}. Laporan pimpinan: {1}.",
          ["Metrik baik memicu tindakan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Metrik protective DNS yang bermakna adalah host unik, waktu pembersihan, cakupan, dan false positive; total blokir mentah tidak membuktikan keamanan membaik.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Metrik protective DNS yang bermakna adalah host unik, waktu pembersihan, cakupan, dan false positive; total blokir mentah tidak membuktikan keamanan membaik.",
      ["Host unik lebih bermakna", "Blokir ancaman dipisah kebijakan", "Metrik terhubung risiko berkurang"]
    ),
  ],
  82: [
    sesi(
      "CORS bintang di aplikasi kasir",
      "Aplikasi kasir web toko di Semarang memuat API domain berbeda. Developer memasang CORS bintang agar error hilang, padahal kredensial ikut dikirim.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: CORS bintang di aplikasi kasir",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Access-Control-Allow-Origin bintang", "semua situs boleh membaca"],
            ["Kredensial ikut dikirim", "data pengguna terekspos"],
            ["Error hilang setelah bintang dipasang", "perbaikan semu"],
            ["API berada di domain berbeda", "kondisi wajar"],
            ["Browser menegakkan SOP", "mekanisme dasar bekerja"],
          ],
          [0, 1, 2],
          ["CORS izin membaca, bukan pelindung.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Same-Origin Policy mengisolasi origin; CORS adalah izin server agar origin tertentu boleh membaca, dan bintang bersama kredensial membuka data ke situs mana pun.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: CORS bintang di aplikasi kasir",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Batasi CORS hanya ke domain aplikasi kasir sendiri dan uji ulang alur login", true, "Benar. Same-Origin Policy mengisolasi origin; CORS adalah izin server agar origin tertentu boleh membaca, dan bintang bersama kredensial membuka data ke situs mana pun."],
            ["Biarkan bintang karena error sudah hilang", false, "Belum tepat. celah baca lintas origin tetap terbuka"],
            ["Matikan SOP di browser kasir", false, "Belum tepat. menghapus isolasi dasar web"],
          ],
          ["CORS izin membaca, bukan pelindung.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Same-Origin Policy mengisolasi origin; CORS adalah izin server agar origin tertentu boleh membaca, dan bintang bersama kredensial membuka data ke situs mana pun.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan CORS bintang di aplikasi kasir",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Allow-Origin", terima: ["Hanya domain aplikasi sendiri"], opsi: ["Hanya domain aplikasi sendiri", "Bintang untuk semua"] },
            { label: "Kredensial", terima: ["Hanya untuk origin tepercaya"], opsi: ["Hanya untuk origin tepercaya", "Dikirim ke origin mana pun"] },
          ],
          "Allow-Origin: {0}. Kredensial: {1}.",
          ["CORS izin membaca, bukan pelindung.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Same-Origin Policy mengisolasi origin; CORS adalah izin server agar origin tertentu boleh membaca, dan bintang bersama kredensial membuka data ke situs mana pun.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Same-Origin Policy mengisolasi origin; CORS adalah izin server agar origin tertentu boleh membaca, dan bintang bersama kredensial membuka data ke situs mana pun.",
      ["Origin adalah skema host port", "CORS izin sempit dari server", "Bintang plus kredensial berbahaya"]
    ),
    sesi(
      "Situs jahat terkurung sandbox",
      "Staf membuka situs berita palsu yang mencoba membaca file lokal dan menjalankan proses lain, tetapi browser mengurung tab itu di proses sandbox terbatas.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Situs jahat terkurung sandbox",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Tab jahat mencoba membaca file lokal", "upaya keluar kurungan"],
            ["Satu ekstensi lama meminta sandbox dimatikan", "tekanan melonggarkan kontrol"],
            ["Situs palsu lolos filter konten", "lapisan lain harus menahan"],
            ["Tab lain tetap berjalan normal", "isolasi bekerja"],
            ["Browser versi terbaru terpasang", "fondasi sehat"],
          ],
          [0, 1, 2],
          ["Isolasi proses membatasi ledakan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Sandbox browser membatasi dampak halaman jahat dengan privilege minimal dan isolasi proses; mematikan sandbox demi kompatibilitas menghapus lapisan penting.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Situs jahat terkurung sandbox",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Pertahankan sandbox, ganti ekstensi lama, dan laporkan situs palsu ke protective DNS", true, "Benar. Sandbox browser membatasi dampak halaman jahat dengan privilege minimal dan isolasi proses; mematikan sandbox demi kompatibilitas menghapus lapisan penting."],
            ["Matikan sandbox agar ekstensi lama jalan", false, "Belum tepat. halaman jahat dapat privilege penuh"],
            ["Biarkan karena tab lain normal", false, "Belum tepat. upaya kabur tak ditindaklanjuti"],
          ],
          ["Isolasi proses membatasi ledakan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Sandbox browser membatasi dampak halaman jahat dengan privilege minimal dan isolasi proses; mematikan sandbox demi kompatibilitas menghapus lapisan penting.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Situs jahat terkurung sandbox",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Sandbox", terima: ["Aktif untuk semua tab"], opsi: ["Aktif untuk semua tab", "Dimatikan demi ekstensi"] },
            { label: "Ekstensi lama", terima: ["Diganti yang terawat"], opsi: ["Diganti yang terawat", "Dipertahankan apa adanya"] },
          ],
          "Sandbox: {0}. Ekstensi lama: {1}.",
          ["Isolasi proses membatasi ledakan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Sandbox browser membatasi dampak halaman jahat dengan privilege minimal dan isolasi proses; mematikan sandbox demi kompatibilitas menghapus lapisan penting.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Sandbox browser membatasi dampak halaman jahat dengan privilege minimal dan isolasi proses; mematikan sandbox demi kompatibilitas menghapus lapisan penting.",
      ["Sandbox privilege minimal", "Isolasi per proses dan situs", "Jangan korbankan kurungan"]
    ),
    sesi(
      "Ekstensi kupon membaca semua situs",
      "Ekstensi kupon belanja gratis meminta izin membaca dan mengubah data di semua situs. Staf keuangan memasangnya di browser yang sama untuk internet banking.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Ekstensi kupon membaca semua situs",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Izin membaca semua situs", "akses jauh melebihi fungsi kupon"],
            ["Terpasang di browser internet banking", "konteks sensitif"],
            ["Penerbit ekstensi tidak jelas", "rantai pasok kabur"],
            ["Ekstensi memberi diskon nyata", "manfaat tidak menghapus risiko"],
            ["Browser memperingatkan izin saat pasang", "peringatan sempat muncul"],
          ],
          [0, 1, 2],
          ["Izin ekstensi adalah permukaan serangan.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Ekstensi berjalan dengan izin luas di dalam browser; izin semua situs pada browser keuangan adalah risiko pencurian data dan sesi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Ekstensi kupon membaca semua situs",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Hapus ekstensi dari browser keuangan, batasi ekstensi terkelola lewat kebijakan, dan pisahkan profil perbankan", true, "Benar. Ekstensi berjalan dengan izin luas di dalam browser; izin semua situs pada browser keuangan adalah risiko pencurian data dan sesi."],
            ["Biarkan karena diskonnya menguntungkan", false, "Belum tepat. data perbankan jadi taruhannya"],
            ["Pindah internet banking ke tab lain browser sama", false, "Belum tepat. ekstensi tetap membaca semua situs"],
          ],
          ["Izin ekstensi adalah permukaan serangan.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Ekstensi berjalan dengan izin luas di dalam browser; izin semua situs pada browser keuangan adalah risiko pencurian data dan sesi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Ekstensi kupon membaca semua situs",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Ekstensi kupon", terima: ["Dihapus dari browser keuangan"], opsi: ["Dihapus dari browser keuangan", "Dipertahankan demi diskon"] },
            { label: "Kebijakan ekstensi", terima: ["Allowlist terkelola organisasi"], opsi: ["Allowlist terkelola organisasi", "Semua bebas memasang"] },
          ],
          "Ekstensi kupon: {0}. Kebijakan ekstensi: {1}.",
          ["Izin ekstensi adalah permukaan serangan.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Ekstensi berjalan dengan izin luas di dalam browser; izin semua situs pada browser keuangan adalah risiko pencurian data dan sesi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Ekstensi berjalan dengan izin luas di dalam browser; izin semua situs pada browser keuangan adalah risiko pencurian data dan sesi.",
      ["Izin luas berarti kepercayaan luas", "Ekstensi bisa berubah pemilik", "Profil keuangan bebas ekstensi"]
    ),
    sesi(
      "Password manager mengalahkan phishing",
      "Staf hampir memasukkan kata sandi ke portal tiruan, tetapi password manager menolak mengisi karena domain tidak cocok. Kata sandi tiap layanan unik dan panjang.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Password manager mengalahkan phishing",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Portal tiruan mirip aslinya", "phishing meyakinkan"],
            ["Staf hampir mengisi manual", "manusia tetap bisa tertipu"],
            ["Beberapa akun lama belum masuk manager", "celah cakupan"],
            ["Manager menolak domain tak cocok", "kontrol bekerja"],
            ["Kata sandi unik per layanan", "dampak bocor terbatas"],
          ],
          [0, 1, 2],
          ["Domain tak cocok, isian menolak.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Password manager mengikat kredensial ke domain asli sehingga phishing tiruan tidak terisi otomatis; keunikan kata sandi membatasi dampak satu kebocoran.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Password manager mengalahkan phishing",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Laporkan portal tiruan, pindahkan akun lama ke manager, dan latih staf berhenti saat manager menolak mengisi", true, "Benar. Password manager mengikat kredensial ke domain asli sehingga phishing tiruan tidak terisi otomatis; keunikan kata sandi membatasi dampak satu kebocoran."],
            ["Isi manual karena tampilannya meyakinkan", false, "Belum tepat. kredensial jatuh ke penipu"],
            ["Pakai satu kata sandi kuat untuk semua", false, "Belum tepat. satu bocor membuka semua"],
          ],
          ["Domain tak cocok, isian menolak.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Password manager mengikat kredensial ke domain asli sehingga phishing tiruan tidak terisi otomatis; keunikan kata sandi membatasi dampak satu kebocoran.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Password manager mengalahkan phishing",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Saat manager menolak", terima: ["Berhenti dan verifikasi domain"], opsi: ["Berhenti dan verifikasi domain", "Isi manual saja"] },
            { label: "Cakupan akun", terima: ["Semua akun masuk manager"], opsi: ["Semua akun masuk manager", "Akun lama dibiarkan"] },
          ],
          "Saat manager menolak: {0}. Cakupan akun: {1}.",
          ["Domain tak cocok, isian menolak.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Password manager mengikat kredensial ke domain asli sehingga phishing tiruan tidak terisi otomatis; keunikan kata sandi membatasi dampak satu kebocoran.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Password manager mengikat kredensial ke domain asli sehingga phishing tiruan tidak terisi otomatis; keunikan kata sandi membatasi dampak satu kebocoran.",
      ["Manager terikat domain asli", "Unik membatasi ledakan bocor", "Penolakan isian adalah alarm"]
    ),
    sesi(
      "Unduhan invoice berubah jadi installer",
      "Staf mengunduh invoice dari email, berkasnya ternyata installer berekstensi ganda yang meminta hak admin. Browser menandainya sebagai unduhan tidak umum.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Unduhan invoice berubah jadi installer",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Ekstensi ganda menyamar dokumen", "penyamaran berkas"],
            ["Meminta hak admin untuk invoice", "privilege tak wajar"],
            ["Browser menandai tidak umum", "peringatan reputasi"],
            ["Email berasal dari alamat mirip mitra", "perlu verifikasi terpisah"],
            ["Antivirus endpoint aktif", "lapisan berikutnya siap"],
          ],
          [0, 1, 2],
          ["Dokumen tidak butuh hak admin.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Download safety menilai reputasi berkas dan asal unduhan; ekstensi ganda dan permintaan admin dari dokumen adalah tanda bahaya klasik.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Unduhan invoice berubah jadi installer",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Jangan jalankan berkas, verifikasi invoice lewat kanal resmi mitra, dan laporkan email ke tim keamanan", true, "Benar. Download safety menilai reputasi berkas dan asal unduhan; ekstensi ganda dan permintaan admin dari dokumen adalah tanda bahaya klasik."],
            ["Jalankan karena invoice ditunggu pembayaran", false, "Belum tepat. malware mendapat hak admin"],
            ["Ganti nama berkas lalu jalankan", false, "Belum tepat. isi berbahaya tak berubah"],
          ],
          ["Dokumen tidak butuh hak admin.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Download safety menilai reputasi berkas dan asal unduhan; ekstensi ganda dan permintaan admin dari dokumen adalah tanda bahaya klasik.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Unduhan invoice berubah jadi installer",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Berkas mencurigakan", terima: ["Dikarantina dan dilaporkan"], opsi: ["Dikarantina dan dilaporkan", "Dijalankan demi tenggat"] },
            { label: "Verifikasi mitra", terima: ["Kanal resmi terpisah"], opsi: ["Kanal resmi terpisah", "Balas email yang sama"] },
          ],
          "Berkas mencurigakan: {0}. Verifikasi mitra: {1}.",
          ["Dokumen tidak butuh hak admin.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Download safety menilai reputasi berkas dan asal unduhan; ekstensi ganda dan permintaan admin dari dokumen adalah tanda bahaya klasik.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Download safety menilai reputasi berkas dan asal unduhan; ekstensi ganda dan permintaan admin dari dokumen adalah tanda bahaya klasik.",
      ["Reputasi unduhan memberi peringatan", "Ekstensi ganda tanda penyamaran", "Verifikasi lewat kanal lain"]
    ),
    sesi(
      "Peringatan sertifikat di portal pajak",
      "Saat tenggat pelaporan, portal pajak menampilkan peringatan sertifikat tidak valid. Staf ingin mengeklik lanjutkan saja agar laporan terkirim tepat waktu.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Peringatan sertifikat di portal pajak",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Sertifikat tidak valid untuk domain itu", "identitas tak terverifikasi"],
            ["Jaringan WiFi kantor baru diganti vendor", "jalur bisa disusupi"],
            ["Tekanan tenggat mendorong klik lanjut", "keputusan terburu-buru"],
            ["Alamat portal diketik manual", "mengurangi salah ketik"],
            ["Browser menampilkan peringatan jelas", "kontrol bekerja"],
          ],
          [0, 1, 2],
          ["Peringatan sertifikat bukan formalitas.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Peringatan sertifikat berarti identitas situs tidak terverifikasi dan bisa jadi serangan di tengah; jalan aman adalah berhenti, periksa jaringan dan alamat, lalu hubungi kanal resmi.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Peringatan sertifikat di portal pajak",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Berhenti, coba jaringan tepercaya lain, verifikasi alamat resmi, dan laporkan ke IT sebelum memasukkan kredensial", true, "Benar. Peringatan sertifikat berarti identitas situs tidak terverifikasi dan bisa jadi serangan di tengah; jalan aman adalah berhenti, periksa jaringan dan alamat, lalu hubungi kanal resmi."],
            ["Klik lanjutkan karena tenggat mepet", false, "Belum tepat. kredensial bisa disadap di tengah"],
            ["Matikan peringatan sertifikat permanen", false, "Belum tepat. alarm penting hilang selamanya"],
          ],
          ["Peringatan sertifikat bukan formalitas.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Peringatan sertifikat berarti identitas situs tidak terverifikasi dan bisa jadi serangan di tengah; jalan aman adalah berhenti, periksa jaringan dan alamat, lalu hubungi kanal resmi.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Peringatan sertifikat di portal pajak",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Saat peringatan muncul", terima: ["Berhenti dan verifikasi"], opsi: ["Berhenti dan verifikasi", "Lanjutkan demi tenggat"] },
            { label: "Kredensial pajak", terima: ["Hanya di situs terverifikasi"], opsi: ["Hanya di situs terverifikasi", "Dimasukkan di halaman peringatan"] },
          ],
          "Saat peringatan muncul: {0}. Kredensial pajak: {1}.",
          ["Peringatan sertifikat bukan formalitas.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Peringatan sertifikat berarti identitas situs tidak terverifikasi dan bisa jadi serangan di tengah; jalan aman adalah berhenti, periksa jaringan dan alamat, lalu hubungi kanal resmi.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Peringatan sertifikat berarti identitas situs tidak terverifikasi dan bisa jadi serangan di tengah; jalan aman adalah berhenti, periksa jaringan dan alamat, lalu hubungi kanal resmi.",
      ["Sertifikat membuktikan identitas", "Klik lanjut membuka sadapan", "Tenggat tidak membenarkan risiko"]
    ),
    sesi(
      "Profil kerja dan pribadi tercampur",
      "Pemilik usaha kecil memakai satu profil browser untuk perbankan bisnis, media sosial, dan belanja keluarga. Satu ekstensi belanja membaca semua sesi yang terbuka.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Profil kerja dan pribadi tercampur",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Satu profil untuk semua konteks", "sesi tercampur"],
            ["Ekstensi belanja membaca sesi bank", "izin lintas konteks"],
            ["Cookie media sosial aktif saat perbankan", "pelacakan dan risiko sesi"],
            ["Kata sandi bank unik", "satu kontrol sehat"],
            ["Browser mendukung banyak profil", "solusi tersedia"],
          ],
          [0, 1, 2],
          ["Pisahkan konteks, pisahkan risiko.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Profile separation memisahkan cookie, ekstensi, dan sesi antar konteks; profil keuangan yang bersih mengurangi dampak situs atau ekstensi jahat.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Profil kerja dan pribadi tercampur",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Buat profil khusus keuangan tanpa ekstensi, profil kerja, dan profil pribadi, lalu pindahkan sesi masing-masing", true, "Benar. Profile separation memisahkan cookie, ekstensi, dan sesi antar konteks; profil keuangan yang bersih mengurangi dampak situs atau ekstensi jahat."],
            ["Tetap satu profil agar praktis", false, "Belum tepat. satu kompromi membuka semua"],
            ["Hapus cookie sesekali saja", false, "Belum tepat. ekstensi tetap membaca sesi aktif"],
          ],
          ["Pisahkan konteks, pisahkan risiko.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Profile separation memisahkan cookie, ekstensi, dan sesi antar konteks; profil keuangan yang bersih mengurangi dampak situs atau ekstensi jahat.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Profil kerja dan pribadi tercampur",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Profil keuangan", terima: ["Bersih tanpa ekstensi"], opsi: ["Bersih tanpa ekstensi", "Campur belanja keluarga"] },
            { label: "Sesi", terima: ["Terpisah per konteks"], opsi: ["Terpisah per konteks", "Semua dalam satu profil"] },
          ],
          "Profil keuangan: {0}. Sesi: {1}.",
          ["Pisahkan konteks, pisahkan risiko.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Profile separation memisahkan cookie, ekstensi, dan sesi antar konteks; profil keuangan yang bersih mengurangi dampak situs atau ekstensi jahat.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Profile separation memisahkan cookie, ekstensi, dan sesi antar konteks; profil keuangan yang bersih mengurangi dampak situs atau ekstensi jahat.",
      ["Profil memisahkan cookie dan ekstensi", "Keuangan butuh profil bersih", "Kenyamanan ditukar ledakan risiko"]
    ),
    sesi(
      "Browser tertinggal tiga versi",
      "Laptop staf keuangan belum memperbarui browser tiga versi karena takut aplikasi lama rusak. Celah renderer yang sudah ditambal publik masih terbuka di laptop itu.",
      "Kamu bisa menangani situasi ini secara langsung: mengenali buktinya, mengambil keputusan yang tepat, dan menerapkan kontrolnya sampai hasilnya terlihat di workspace.",
      [
        tandai(
          "Tandai bukti: Browser tertinggal tiga versi",
          "Tandai baris yang menjadi bukti masalah atau hal yang harus ditindaklanjuti pada situasi ini.",
          ["Temuan", "Keterangan"],
          [
            ["Tertinggal tiga versi", "celah dikenal terbuka"],
            ["Perangkat mengakses keuangan", "konteks sensitif"],
            ["Tidak ada jadwal update terkelola", "penundaan tak berujung"],
            ["Aplikasi lama perlu diuji", "kekhawatiran sah yang bisa dijadwalkan"],
            ["Update tersedia resmi", "perbaikan siap"],
          ],
          [0, 1, 2],
          ["Tambalan publik berarti eksploitasi menyusul.", "Baris yang wajar dan sesuai prosedur tidak perlu ditandai; fokus pada yang menyimpang atau berisiko."],
          "Update browser menutup celah yang sudah diketahui penyerang; penundaan panjang pada perangkat sensitif adalah risiko yang harus dikelola dengan jadwal dan pengujian.",
          "Bukti masalah terpetakan di workspace."
        ),
        pilih(
          "Keputusan: Browser tertinggal tiga versi",
          "Keputusan yang benar untuk situasi ini apa?",
          [
            ["Jadwalkan update terkelola dengan uji aplikasi lama di satu perangkat dulu, lalu sebarkan ke semua", true, "Benar. Update browser menutup celah yang sudah diketahui penyerang; penundaan panjang pada perangkat sensitif adalah risiko yang harus dikelola dengan jadwal dan pengujian."],
            ["Tunda sampai aplikasi lama diganti tahun depan", false, "Belum tepat. celah publik dibiarkan terbuka"],
            ["Matikan update otomatis permanen", false, "Belum tepat. ketertinggalan makin parah"],
          ],
          ["Tambalan publik berarti eksploitasi menyusul.", "Pilih tindakan yang menutup akar masalah tanpa merusak layanan atau bukti."],
          "Update browser menutup celah yang sudah diketahui penyerang; penundaan panjang pada perangkat sensitif adalah risiko yang harus dikelola dengan jadwal dan pengujian.",
          "Keputusan tercatat dan siap diterapkan."
        ),
        isi(
          "Tantangan: terapkan Browser tertinggal tiga versi",
          "Isi rencana tindak lanjutnya. Pratinjau berubah mengikuti pilihanmu.",
          [
            { label: "Update browser", terima: ["Terkelola dan terjadwal"], opsi: ["Terkelola dan terjadwal", "Ditunda tanpa batas"] },
            { label: "Aplikasi lama", terima: ["Diuji sebelum penyebaran"], opsi: ["Diuji sebelum penyebaran", "Jadi alasan berhenti total"] },
          ],
          "Update browser: {0}. Aplikasi lama: {1}.",
          ["Tambalan publik berarti eksploitasi menyusul.", "Rencana yang baik menyebut kontrolnya dan cara memverifikasinya."],
          "Update browser menutup celah yang sudah diketahui penyerang; penundaan panjang pada perangkat sensitif adalah risiko yang harus dikelola dengan jadwal dan pengujian.",
          "Rencana tindak lanjut tercatat di workspace."
        ),
      ],
      "Update browser menutup celah yang sudah diketahui penyerang; penundaan panjang pada perangkat sensitif adalah risiko yang harus dikelola dengan jadwal dan pengujian.",
      ["Update menutup celah dikenal", "Uji dulu lalu sebarkan", "Perangkat sensitif prioritas"]
    ),
  ],
}
