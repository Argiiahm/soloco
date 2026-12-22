import type { PracticeSession } from "./practice"
import { isi, kode, pilih, sesi, tandai, urut } from "./practice-build"

/* Praktik Keamanan Siber course 15-16 (16 lesson).
   Contoh serangan hanya di aplikasi lab milik sendiri untuk diperbaiki. */

export const PRACTICE_CYBER_H: Record<number, PracticeSession[]> = {
  15: [
    // Identity Lifecycle
    sesi(
      "Karyawan keluar, aksesnya tinggal",
      "Di perusahaan ritel di Surabaya, karyawan yang resign bulan lalu masih bisa login ke aplikasi stok karena tidak ada proses pencabutan. HR tahu ia keluar, IT tidak pernah diberi tahu.",
      "Kamu bisa merancang lifecycle identitas joiner-mover-leaver yang otomatis.",
      [
        urut(
          "Alur leaver yang benar",
          "Susun alur pencabutan akses karyawan yang keluar.",
          [
            "HR mencatat tanggal keluar di sistem kepegawaian",
            "Sistem identitas menonaktifkan akun pada hari terakhir",
            "Semua sesi dan token aktif dicabut",
            "Akses aplikasi, VPN, dan grup dicabut otomatis",
            "Manajer mengonfirmasi tidak ada akses tersisa",
          ],
          [
            "Sumber kebenaran HR memicu pencabutan otomatis.",
            "HR catat, akun nonaktif, sesi dicabut, akses dicabut, konfirmasi manajer.",
          ],
          "Pencabutan yang bergantung ingatan manusia selalu ada yang tertinggal.",
          "Alur leaver otomatis dirancang."
        ),
        tandai(
          "Tiga fase lifecycle",
          "Tandai kejadian yang merupakan fase mover (pindah peran).",
          ["Kejadian", "Keterangan"],
          [
            ["Karyawan baru dibuatkan akun dan akses awal", "joiner"],
            ["Staf gudang pindah ke keuangan, akses gudang dicabut, akses keuangan diberi", "mover"],
            ["Karyawan resign, akun dinonaktifkan", "leaver"],
            ["Promosi jadi supervisor, hak persetujuan ditambah, hak lama ditinjau", "mover"],
            ["Magang selesai, akses dicabut pada tanggal akhir", "leaver"],
          ],
          [1, 3],
          [
            "Mover = orang sama, peran berubah; akses lama harus ikut berubah.",
            "Pindah divisi dan promosi adalah mover.",
          ],
          "Mover yang lalai menumpuk hak dari semua peran lama.",
          "Fase lifecycle terpetakan."
        ),
        pilih(
          "Tantangan: sumber kebenaran",
          "Data siapa yang harus jadi sumber kebenaran lifecycle identitas?",
          [
            ["Sistem HR: status karyawan menentukan akun hidup atau mati", true, "Benar. IT mengikuti HR secara otomatis, bukan kabar lisan."],
            ["Ingatan manajer masing-masing", false, "Itulah penyebab akses hantu di insiden ini."],
            ["Karyawan sendiri melapor saat keluar", false, "Yang keluar tidak berkepentingan melapor pencabutan aksesnya."],
          ],
          [
            "Siapa yang paling tahu orang masih bekerja atau tidak?",
            "Sistem HR adalah sumber kebenarannya.",
          ],
          "Lifecycle otomatis dimulai dari data HR yang akurat.",
          "Integrasi HR ke sistem identitas disepakati."
        ),
      ],
      "Lifecycle joiner-mover-leaver otomatis dari data HR.",
      ["Leaver: nonaktif + cabut sesi + cabut akses", "Mover menumpuk hak bila lalai", "HR sumber kebenaran"]
    ),
    // Federation
    sesi(
      "Login dengan akun perusahaan di aplikasi vendor",
      "Perusahaan logistik di Jakarta memakai aplikasi vendor absensi. Karyawan login memakai akun perusahaan lewat federation, tanpa password baru di vendor.",
      "Kamu bisa menilai keuntungan dan risiko federation identitas.",
      [
        pilih(
          "Keuntungan federation",
          "Keuntungan utama federation untuk karyawan dan perusahaan?",
          [
            ["Satu identitas perusahaan dipakai ke vendor; tidak ada password baru yang bisa bocor di vendor", true, "Benar. Vendor tidak menyimpan password karyawan, dan pencabutan terpusat."],
            ["Vendor bisa melihat password karyawan", false, "Justru federation dirancang agar vendor tidak pernah melihat password."],
            ["Karyawan bebas memakai akun pribadi", false, "Federation memakai identitas perusahaan yang terkelola."],
          ],
          [
            "Password tetap di perusahaan, vendor menerima bukti login.",
            "Tidak ada password baru di vendor, cabut terpusat.",
          ],
          "Federation memindahkan kepercayaan, bukan password.",
          "Keuntungan federation dipahami manajemen."
        ),
        tandai(
          "Risiko federation",
          "Tandai risiko yang harus dikelola dalam federation.",
          ["Risiko", "Keterangan"],
          [
            ["Penyedia identitas kompromi membuka semua aplikasi terhubung", "pemusatan risiko"],
            ["Vendor menerima atribut berlebihan, termasuk gaji", "data berlebih dibagikan"],
            ["Karyawan keluar tetapi akun vendor lokal tetap ada", "akun bayangan di luar federation"],
            ["Login lebih cepat untuk karyawan", "keuntungan, bukan risiko"],
            ["Sertifikat federation kedaluwarsa dan login massal gagal", "ketersediaan bergantung konfigurasi"],
          ],
          [0, 1, 2, 4],
          [
            "Pemusatan, atribut berlebih, akun bayangan, kedaluwarsa sertifikat.",
            "Semua kecuali login cepat adalah risiko federation.",
          ],
          "Federation memusatkan kendali dan risiko sekaligus.",
          "Risiko federation terdaftar untuk dikelola."
        ),
        isi(
          "Tantangan: atribut minimal",
          "Isi prinsip berbagi atribut ke vendor.",
          [
            { label: "Vendor hanya menerima atribut yang", terima: ["dibutuhkan", "perlu", "minimal"], opsi: ["Dibutuhkan saja", "Semua data HR", "Data gaji"] },
            { label: "Karyawan keluar, akses vendor putus karena akun perusahaan", terima: ["dinonaktifkan", "dicabut", "dimatikan"], opsi: ["Dinonaktifkan terpusat", "Tetap aktif", "Dipindah ke pribadi"] },
          ],
          "Atribut yang dibagikan hanya yang {0}; karyawan keluar aksesnya putus saat akun {1}.",
          [
            "Minimalisasi atribut dan pencabutan terpusat.",
            "Dibutuhkan saja, dinonaktifkan.",
          ],
          "Federation yang baik berbagi seminimal mungkin.",
          "Kebijakan atribut federation ditetapkan."
        ),
      ],
      "Federation: satu identitas, tanpa password di vendor, cabut terpusat.",
      ["Vendor tidak pegang password", "Atribut seminimal mungkin", "Penyedia identitas harus paling kuat"]
    ),
    // SAML
    sesi(
      "Assertion SAML yang tidak diverifikasi",
      "Aplikasi lab perusahaan menerima login SAML dari penyedia identitas, tetapi tidak memverifikasi tanda tangan assertion. Di lab, assertion yang diubah perannya jadi admin tetap diterima.",
      "Kamu bisa memasang verifikasi SAML yang benar: tanda tangan, audience, dan masa berlaku.",
      [
        tandai(
          "Temukan yang tidak diperiksa",
          "Tandai pemeriksaan SAML yang hilang di aplikasi lab.",
          ["Pemeriksaan", "Keterangan"],
          [
            ["Tanda tangan assertion diverifikasi dengan sertifikat IdP", "tidak dilakukan, assertion ubahan diterima"],
            ["Audience assertion cocok dengan aplikasi ini", "tidak diperiksa, assertion aplikasi lain bisa dipakai"],
            ["Nama pengguna ditampilkan di halaman", "tampilan, bukan pemeriksaan keamanan"],
            ["Masa berlaku assertion (NotOnOrAfter) diperiksa", "tidak diperiksa, assertion lama bisa diputar ulang"],
            ["Logo perusahaan tampil di halaman login", "tampilan"],
          ],
          [0, 1, 3],
          [
            "Tanda tangan, audience, masa berlaku adalah inti verifikasi SAML.",
            "Ketiganya hilang di lab ini.",
          ],
          "Assertion tanpa verifikasi adalah surat rekomendasi yang bisa ditulis siapa saja.",
          "Pemeriksaan SAML yang hilang terpetakan."
        ),
        pilih(
          "Perbaikan yang benar",
          "Perbaikan SAML yang benar untuk aplikasi ini?",
          [
            ["Pakai library SAML teruji yang memverifikasi tanda tangan, audience, dan masa berlaku secara bawaan", true, "Benar. Parsing XML dan verifikasi tanda tangan rakitan sendiri adalah sumber celah klasik."],
            ["Periksa tanda tangan dengan regex buatan sendiri", false, "Verifikasi XML signature sangat rumit; rakitan sendiri hampir pasti bolong."],
            ["Sembunyikan URL callback SAML", false, "URL tersembunyi bukan verifikasi."],
          ],
          [
            "Jangan rakit verifikasi kriptografi XML sendiri.",
            "Library teruji dengan verifikasi bawaan.",
          ],
          "SAML aman bila library teruji yang memverifikasi, bukan kode sendiri.",
          "Library SAML teruji dipilih."
        ),
        isi(
          "Tantangan: sertifikat IdP",
          "Isi pengelolaan sertifikat penyedia identitas.",
          [
            { label: "Sertifikat IdP yang dipercaya aplikasi harus diganti sebelum", terima: ["kedaluwarsa", "habis masa berlakunya"], opsi: ["Kedaluwarsa", "Diketahui orang", "Dicetak"] },
            { label: "Assertion yang tanda tangannya gagal harus", terima: ["ditolak", "dibuang"], opsi: ["Ditolak dan dicatat", "Tetap diterima", "Diabaikan diam-diam"] },
          ],
          "Sertifikat diganti sebelum {0}; assertion gagal verifikasi {1}.",
          [
            "Rotasi sertifikat terjadwal, penolakan keras.",
            "Kedaluwarsa dan ditolak.",
          ],
          "Kedaluwarsa sertifikat federation adalah penyebab login massal gagal yang klasik.",
          "Jadwal rotasi sertifikat SAML dibuat."
        ),
      ],
      "SAML wajib verifikasi tanda tangan, audience, masa berlaku via library teruji.",
      ["Assertion tak terverifikasi bisa dipalsukan", "Jangan rakit verifikasi XML sendiri", "Rotasi sertifikat sebelum kedaluwarsa"]
    ),
    // OAuth
    sesi(
      "OAuth bukan untuk login, itu untuk izin",
      "Aplikasi foto UMKM di Bandung memakai tombol login dengan akun Google dan menerima access token, lalu menganggap pengguna terautentikasi tanpa memeriksa identitasnya. Kamu meluruskan desainnya.",
      "Kamu bisa membedakan OAuth (otorisasi) dari OIDC (autentikasi) dan memilih alur yang benar.",
      [
        pilih(
          "OAuth sebenarnya untuk apa",
          "OAuth 2.0 dirancang untuk apa?",
          [
            ["Memberi aplikasi izin terbatas mengakses sumber daya atas nama pengguna", true, "Benar. OAuth adalah delegasi otorisasi; identitas login adalah tugas OIDC di atasnya."],
            ["Membuktikan identitas pengguna untuk login", false, "Itu OIDC. Access token OAuth tidak membuktikan siapa yang login."],
            ["Mengenkripsi koneksi", false, "Enkripsi koneksi tugas TLS."],
          ],
          [
            "OAuth = izin akses, bukan bukti identitas.",
            "Delegasi otorisasi terbatas.",
          ],
          "Memakai OAuth sebagai login tanpa OIDC adalah kesalahan desain klasik.",
          "Desain login diluruskan ke OIDC."
        ),
        tandai(
          "Pilah alur OAuth",
          "Tandai alur yang benar untuk aplikasi web dan mobile modern.",
          ["Alur", "Keterangan"],
          [
            ["Authorization code + PKCE untuk aplikasi mobile", "standar modern yang aman"],
            ["Implicit flow token di URL fragment", "usang, token bocor di riwayat dan log"],
            ["Authorization code untuk aplikasi web server-side", "client secret di server"],
            ["Password grant: aplikasi meminta password pengguna langsung", "melatih pengguna menyerahkan password"],
            ["Client credentials untuk layanan ke layanan tanpa pengguna", "tepat untuk backend"],
          ],
          [0, 2, 4],
          [
            "Code+PKCE, code server-side, client credentials adalah yang benar.",
            "Implicit dan password grant sudah ditinggalkan.",
          ],
          "Alur modern menghindari token di URL dan password di aplikasi.",
          "Alur OAuth yang benar dipilih."
        ),
        isi(
          "Tantangan: scope minimal",
          "Aplikasi foto hanya perlu membaca foto pengguna. Isi prinsip scope-nya.",
          [
            { label: "Scope yang diminta harus yang paling", terima: ["sempit", "minimal", "sedikit"], opsi: ["Sempit / minimal", "Luas", "Semua"] },
            { label: "Akses baca foto tidak boleh memberi izin", terima: ["menghapus", "menulis", "mengubah"], opsi: ["Menghapus foto", "Melihat foto", "Masuk aplikasi"] },
          ],
          "Scope paling {0}: baca saja, tanpa izin {1}.",
          [
            "Least privilege berlaku juga untuk scope OAuth.",
            "Minimal dan tanpa menghapus.",
          ],
          "Scope sempit membatasi kerusakan token yang bocor.",
          "Scope aplikasi dipangkas."
        ),
      ],
      "OAuth untuk izin terbatas; login identitas memakai OIDC.",
      ["Access token bukan bukti identitas", "Code + PKCE adalah standar", "Scope seminimal mungkin"]
    ),
    // OIDC
    sesi(
      "ID token yang harus diverifikasi",
      "Aplikasi HR perusahaan menerima ID token OIDC dari penyedia identitas, tetapi hanya membaca isinya tanpa memverifikasi tanda tangan, issuer, dan audience.",
      "Kamu bisa memverifikasi ID token dengan benar sebelum membuat sesi.",
      [
        tandai(
          "Pemeriksaan ID token",
          "Tandai pemeriksaan wajib sebelum ID token dipercaya.",
          ["Pemeriksaan", "Keterangan"],
          [
            ["Tanda tangan token valid menurut kunci publik issuer", "memastikan token asli"],
            ["Issuer (iss) cocok dengan penyedia identitas yang diharapkan", "token dari penerbit yang benar"],
            ["Warna tema aplikasi cocok", "tampilan"],
            ["Audience (aud) adalah client ID aplikasi ini", "token memang untuk aplikasi ini"],
            ["Token belum kedaluwarsa (exp)", "token lama tidak diputar ulang"],
          ],
          [0, 1, 3, 4],
          [
            "Tanda tangan, issuer, audience, kedaluwarsa.",
            "Semua kecuali warna tema adalah pemeriksaan wajib.",
          ],
          "ID token yang tidak diverifikasi bisa dibuat siapa saja.",
          "Daftar verifikasi ID token dibuat."
        ),
        pilih(
          "Nonce di OIDC",
          "Untuk apa nonce dalam alur OIDC?",
          [
            ["Mengikat ID token ke permintaan login ini, mencegah token lama diputar ulang", true, "Benar. Nonce yang cocok membuktikan token dibuat untuk sesi login ini."],
            ["Mengenkripsi password", false, "Nonce bukan enkripsi."],
            ["Mempercepat login", false, "Nonce adalah pengaman replay, bukan performa."],
          ],
          [
            "Nonce menghubungkan permintaan dan token.",
            "Anti-replay ID token.",
          ],
          "Nonce, state, dan PKCE masing-masing menutup serangan berbeda.",
          "Nonce diaktifkan di alur login."
        ),
        isi(
          "Tantangan: beda token",
          "Isi perbedaan ID token dan access token.",
          [
            { label: "ID token membuktikan", terima: ["identitas pengguna", "siapa yang login", "identitas"], opsi: ["Identitas pengguna", "Izin API", "Saldo"] },
            { label: "Access token dipakai memanggil", terima: ["api", "sumber daya", "resource server"], opsi: ["API / sumber daya", "Halaman login", "Printer"] },
          ],
          "ID token membuktikan {0}; access token untuk memanggil {1}.",
          [
            "Identitas vs izin akses.",
            "Identitas pengguna dan API.",
          ],
          "Mencampur dua token ini adalah sumber celah login.",
          "Tim paham beda ID token dan access token."
        ),
      ],
      "ID token diverifikasi tanda tangan, issuer, audience, exp, dan nonce.",
      ["Token tak terverifikasi bisa dipalsukan", "Nonce anti-replay", "ID token identitas, access token izin"]
    ),
    // PAM
    sesi(
      "Password admin bersama di spreadsheet",
      "Tim IT perusahaan di Makassar berbagi password administrator server lewat spreadsheet bersama. Tidak ada yang tahu siapa memakai kapan, dan password tidak pernah diganti walau anggota tim berganti.",
      "Kamu bisa menerapkan PAM: brankas, checkout tercatat, rotasi otomatis.",
      [
        tandai(
          "Masalah akun istimewa bersama",
          "Tandai masalah dari password admin bersama ini.",
          ["Masalah", "Keterangan"],
          [
            ["Tidak ada akuntabilitas siapa melakukan apa", "semua memakai akun sama"],
            ["Mantan anggota tim masih tahu passwordnya", "tidak pernah dirotasi"],
            ["Password kuat dan panjang", "bukan masalahnya"],
            ["Spreadsheet bisa tersalin ke mana saja", "rahasia menyebar tanpa kendali"],
            ["Tidak ada catatan sesi admin", "audit kosong"],
          ],
          [0, 1, 3, 4],
          [
            "Akuntabilitas, rotasi, penyebaran, audit adalah masalahnya.",
            "Semua kecuali kekuatan password adalah masalah.",
          ],
          "Akun istimewa bersama menghancurkan akuntabilitas.",
          "Masalah PAM terpetakan."
        ),
        urut(
          "Alur PAM yang benar",
          "Susun alur memakai akses admin lewat PAM.",
          [
            "Admin meminta akses istimewa dengan alasan tugas",
            "PAM memeriksa persetujuan dan memberi sesi terbatas waktu",
            "Sesi admin direkam dan semua perintah tercatat",
            "Selesai, akses dicabut dan password dirotasi otomatis",
            "Catatan sesi tersedia untuk audit",
          ],
          [
            "Minta, setujui terbatas, rekam, cabut+rotasi, audit.",
            "Permintaan, persetujuan terbatas waktu, perekaman, rotasi, audit.",
          ],
          "PAM memberi hak istimewa just-in-time, bukan menempel selamanya.",
          "Alur PAM dirancang."
        ),
        pilih(
          "Tantangan: akses darurat PAM",
          "PAM sedang gangguan dan server produksi harus diperbaiki sekarang. Mekanisme yang benar?",
          [
            ["Break-glass: kredensial darurat tersegel, pemakaiannya memicu alert dan wajib ditinjau", true, "Benar. Darurat tetap jalan, tetapi terlihat dan diaudit."],
            ["Kembali ke spreadsheet password bersama selamanya", false, "Darurat sesaat tidak membenarkan kemunduran permanen."],
            ["Tunggu PAM pulih walau produksi mati", false, "Ketersediaan layanan kritis butuh jalan darurat resmi."],
          ],
          [
            "Darurat resmi yang tercatat, bukan jalan pintas permanen.",
            "Break-glass tersegel dengan alert dan peninjauan.",
          ],
          "Break-glass menjaga keseimbangan keamanan dan ketersediaan.",
          "Prosedur break-glass PAM disiapkan."
        ),
      ],
      "PAM: akses istimewa just-in-time, terekam, dirotasi otomatis.",
      ["Akun bersama menghancurkan akuntabilitas", "Sesi admin direkam", "Break-glass untuk darurat"]
    ),
    // Service Account
    sesi(
      "Akun layanan berhak admin selamanya",
      "Aplikasi laporan perusahaan di Palembang berjalan memakai akun layanan berhak administrator domain, password-nya tidak pernah diganti sejak 2019, dan dipakai juga untuk login interaktif oleh staf.",
      "Kamu bisa merapikan akun layanan: hak minimal, tanpa login interaktif, rotasi.",
      [
        tandai(
          "Temukan kesalahan akun layanan",
          "Tandai praktik akun layanan yang berbahaya.",
          ["Praktik", "Keterangan"],
          [
            ["Hak administrator domain untuk aplikasi laporan baca saja", "hak jauh berlebih"],
            ["Password tidak diganti sejak 2019", "kredensial basi berumur panjang"],
            ["Akun layanan dipakai login interaktif staf", "bukan peruntukannya, akuntabilitas hilang"],
            ["Akun layanan khusus per aplikasi dengan hak minimal", "pola yang benar"],
            ["Satu akun layanan dipakai semua aplikasi", "satu bocor semua kena"],
          ],
          [0, 1, 2, 4],
          [
            "Hak berlebih, password basi, login interaktif, dipakai bersama.",
            "Semua kecuali akun khusus per aplikasi adalah kesalahan.",
          ],
          "Akun layanan adalah identitas mesin yang sering dilupakan dan berhak besar.",
          "Kesalahan akun layanan terpetakan."
        ),
        isi(
          "Rancang akun layanan yang benar",
          "Isi rancangan akun layanan aplikasi laporan.",
          [
            { label: "Haknya hanya membaca data yang", terima: ["dibutuhkan", "diperlukan laporan", "minimal"], opsi: ["Dibutuhkan laporan saja", "Semua domain", "Admin penuh"] },
            { label: "Login interaktif untuk akun layanan harus", terima: ["dilarang", "dimatikan", "diblokir"], opsi: ["Dilarang", "Dianjurkan", "Wajib"] },
            { label: "Kredensialnya dirotasi secara", terima: ["otomatis", "terjadwal otomatis"], opsi: ["Otomatis terjadwal", "Tidak pernah", "Saat ingat"] },
          ],
          "Hak hanya yang {0}, login interaktif {1}, kredensial dirotasi {2}.",
          [
            "Minimal, tanpa interaktif, rotasi otomatis.",
            "Dibutuhkan, dilarang, otomatis.",
          ],
          "Identitas mesin butuh lifecycle sama ketatnya dengan manusia.",
          "Rancangan akun layanan diperbaiki."
        ),
        pilih(
          "Tantangan: alternatif tanpa password",
          "Cara modern menghindari password akun layanan yang berumur panjang?",
          [
            ["Identitas workload dengan token berumur pendek yang diterbitkan otomatis", true, "Benar. Tidak ada password statis yang bisa bocor dan basi."],
            ["Password lebih panjang tetapi tetap tidak diganti", false, "Panjang tidak menyelesaikan kebasian dan penyebaran."],
            ["Sembunyikan password di kode aplikasi", false, "Rahasia di kode ikut ke mana pun kode pergi."],
          ],
          [
            "Token pendek otomatis mengalahkan password statis.",
            "Identitas workload berumur pendek.",
          ],
          "Kredensial berumur pendek membatasi jendela penyalahgunaan.",
          "Migrasi identitas workload direncanakan."
        ),
      ],
      "Akun layanan: hak minimal, tanpa login interaktif, kredensial berumur pendek.",
      ["Akun layanan sering berhak berlebih", "Satu akun per aplikasi", "Token pendek mengalahkan password basi"]
    ),
    // Provisioning
    sesi(
      "Akun dibuat manual, akses tertinggal di mana-mana",
      "Perusahaan jasa di Denpasar membuat akun karyawan manual di 9 aplikasi. Saat karyawan keluar, IT harus ingat mencabut di 9 tempat dan sering ada yang tertinggal.",
      "Kamu bisa menerapkan provisioning dan deprovisioning otomatis terpusat.",
      [
        pilih(
          "Provisioning otomatis",
          "Apa keuntungan provisioning otomatis dari sistem identitas pusat?",
          [
            ["Akun dibuat dan dicabut konsisten di semua aplikasi mengikuti status HR", true, "Benar. Satu sumber kebenaran menggerakkan semua aplikasi."],
            ["Karyawan bisa membuat akun sendiri tanpa persetujuan", false, "Otomatis bukan berarti tanpa kendali; tetap mengikuti kebijakan dan persetujuan."],
            ["Tidak perlu lagi review akses", false, "Review tetap perlu memeriksa pengecualian dan hak istimewa."],
          ],
          [
            "Konsistensi dan kecepatan dari satu sumber.",
            "Buat dan cabut konsisten mengikuti HR.",
          ],
          "Provisioning otomatis menutup celah tertinggal manual.",
          "Keuntungan provisioning dipahami."
        ),
        tandai(
          "Yang harus terhubung provisioning",
          "Tandai yang wajib masuk cakupan deprovisioning otomatis.",
          ["Akses", "Keterangan"],
          [
            ["Akun aplikasi bisnis utama", "akses data perusahaan"],
            ["VPN dan akses jaringan jarak jauh", "pintu masuk jaringan"],
            ["Grup email dan folder bersama", "data yang terus mengalir"],
            ["Akun pribadi karyawan di situs belanja", "di luar perusahaan"],
            ["Kunci API dan token yang dibuat karyawan", "akses mesin yang terlupakan"],
          ],
          [0, 1, 2, 4],
          [
            "Semua akses perusahaan termasuk token mesin.",
            "Aplikasi, VPN, grup/folder, kunci API. Akun pribadi bukan urusan perusahaan.",
          ],
          "Token dan kunci API adalah akses yang paling sering tertinggal.",
          "Cakupan deprovisioning ditetapkan."
        ),
        urut(
          "Tantangan: urutan onboarding",
          "Susun urutan provisioning karyawan baru yang aman.",
          [
            "HR mencatat karyawan baru dan peran awalnya",
            "Sistem identitas membuat akun pusat dengan MFA",
            "Akses aplikasi sesuai peran diberikan otomatis",
            "Manajer menyetujui akses tambahan di luar peran standar",
            "Karyawan menerima kredensial lewat jalur terverifikasi",
          ],
          [
            "HR dulu, akun pusat, akses peran, persetujuan ekstra, serah terima aman.",
            "Catat HR, akun+MFA, akses peran, setujui ekstra, serah terima.",
          ],
          "Onboarding aman memberi akses cukup sejak hari pertama, tidak berlebih.",
          "Urutan onboarding ditetapkan."
        ),
      ],
      "Provisioning terpusat membuat dan mencabut akses konsisten di semua aplikasi.",
      ["Satu sumber kebenaran HR", "Token API ikut dicabut", "Akses ekstra butuh persetujuan"]
    ),
  ],
  16: [
    // Trust Boundary
    sesi(
      "Data dari browser tidak pernah dipercaya",
      "Aplikasi pemesanan tiket di Yogyakarta menghitung total harga di browser lalu mengirimnya ke server, yang menyimpannya apa adanya. Di lab, harga diubah jadi Rp1 dan diterima.",
      "Kamu bisa memindahkan keputusan penting ke sisi server melewati trust boundary.",
      [
        kode(
          "Hitung harga di server",
          "Perbaiki endpoint pesan lab: server menghitung total dari harga database dan jumlah, mengabaikan total kiriman klien.",
          "JavaScript (Node.js)",
          "app.post('/pesan', requireAuth, (req, res) => {\n  const { tiketId, jumlah, total } = req.body;\n  db.buatPesanan(req.user.id, tiketId, jumlah, total);\n  res.sendStatus(201);\n});",
          [
            ["Harga diambil dari database server", "hargaTiket|db\\."],
            ["Total dihitung server", "harga.*jumlah|jumlah.*harga"],
            ["Total kiriman klien tidak dipakai", "^(?![\\s\\S]*buatPesanan\\([^)]*total\\))"],
          ],
          "app.post('/pesan', requireAuth, async (req, res) => {\n  const { tiketId, jumlah } = req.body;\n  const tiket = await db.hargaTiket(tiketId);\n  const total = tiket.harga * jumlah;\n  await db.buatPesanan(req.user.id, tiketId, jumlah, total);\n  res.sendStatus(201);\n});",
          [
            "Klien boleh mengirim pilihan, server yang menghitung nilai uang.",
            "Ambil harga dari db, hitung total di server.",
          ],
          "Semua yang datang dari klien bisa diubah klien.",
          "Harga Rp1 dari lab kini ditolak hitungan server."
        ),
        tandai(
          "Temukan pelanggaran trust boundary",
          "Tandai desain yang mempercayai klien secara berbahaya.",
          ["Desain", "Keterangan"],
          [
            ["Peran pengguna dibaca dari cookie yang bisa diubah", "klien menentukan haknya"],
            ["Server memverifikasi kepemilikan pesanan", "keputusan di server"],
            ["Diskon ditentukan field tersembunyi di form", "klien menentukan harga"],
            ["Validasi format email di browser dan server", "berlapis, server tetap memeriksa"],
            ["Batas kredit diperiksa hanya di aplikasi mobile", "klien bisa melewati"],
          ],
          [0, 2, 4],
          [
            "Hak, harga, dan batas yang ditentukan klien adalah pelanggaran.",
            "Peran dari cookie, diskon form, batas di mobile adalah lubangnya.",
          ],
          "Trust boundary memisahkan yang kita kendalikan dari yang tidak.",
          "Pelanggaran trust boundary terpetakan."
        ),
        pilih(
          "Tantangan: validasi di browser",
          "Validasi input di browser gunanya apa bila server tetap memeriksa?",
          [
            ["Pengalaman pengguna: umpan balik cepat; keamanan tetap keputusan server", true, "Benar. Validasi klien untuk kenyamanan, server untuk keamanan."],
            ["Menggantikan validasi server agar hemat", false, "Validasi klien bisa dilewati siapa pun yang memanggil API langsung."],
            ["Tidak ada gunanya sama sekali", false, "Umpan balik cepat itu berguna, hanya bukan kendali keamanan."],
          ],
          [
            "Cepat untuk pengguna, wajib di server untuk keamanan.",
            "UX di klien, keamanan di server.",
          ],
          "Dua validasi, dua tujuan berbeda.",
          "Peran validasi klien diluruskan."
        ),
      ],
      "Keputusan uang dan hak selalu di server; klien tidak dipercaya.",
      ["Harga dihitung server", "Peran tidak dari klien", "Validasi klien hanya untuk UX"]
    ),
    // Input Validation
    sesi(
      "Validasi allow-list untuk data pendaftaran",
      "Form pendaftaran pelatihan di Semarang menerima apa saja: umur negatif, email tanpa @, dan nama berisi skrip. Data kotor itu mengalir ke laporan dan halaman admin.",
      "Kamu bisa menerapkan validasi allow-list di server untuk tiap field.",
      [
        kode(
          "Validasi pendaftaran di server",
          "Perbaiki handler daftar lab: umur harus bilangan 17-65, email format wajar, nama hanya huruf dan spasi. Tolak 400 bila tidak lolos.",
          "JavaScript (Node.js)",
          "app.post('/daftar', (req, res) => {\n  db.simpanPendaftar(req.body);\n  res.sendStatus(201);\n});",
          [
            ["Umur diperiksa rentangnya", "umur"],
            ["Email diperiksa formatnya", "@"],
            ["Penolakan 400 untuk tidak valid", "400"],
          ],
          "app.post('/daftar', (req, res) => {\n  const { nama, email, umur } = req.body;\n  const valid =\n    /^[A-Za-z ]{3,60}$/.test(nama) &&\n    /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(email) &&\n    Number.isInteger(umur) && umur >= 17 && umur <= 65;\n  if (!valid) return res.status(400).json({ error: 'data tidak valid' });\n  db.simpanPendaftar({ nama, email, umur });\n  res.sendStatus(201);\n});",
          [
            "Definisikan bentuk yang diizinkan per field, tolak sisanya.",
            "Regex nama dan email, rentang umur, balas 400.",
          ],
          "Allow-list menolak yang tidak dikenal, termasuk serangan yang belum terpikir.",
          "Data pendaftaran kotor kini ditolak 400."
        ),
        pilih(
          "Allow-list vs deny-list",
          "Kenapa allow-list lebih kuat dari deny-list (memblokir kata berbahaya)?",
          [
            ["Allow-list hanya menerima bentuk yang dikenal baik; deny-list selalu ketinggalan dari variasi serangan", true, "Benar. Penyerang menemukan ejaan yang tidak ada di daftar blokir."],
            ["Allow-list lebih cepat", false, "Bukan soal kecepatan, soal kelengkapan."],
            ["Deny-list dilarang hukum", false, "Tidak dilarang, hanya lemah sebagai pertahanan utama."],
          ],
          [
            "Daftar yang diizinkan terbatas; daftar yang dilarang tak berujung.",
            "Allow-list menang karena bentuk baik itu terbatas.",
          ],
          "Validasi yang baik mendefinisikan yang benar, bukan menebak yang jahat.",
          "Prinsip allow-list disepakati."
        ),
        tandai(
          "Tantangan: validasi tiap jenis data",
          "Tandai validasi yang tepat untuk field-nya.",
          ["Field dan validasi", "Keterangan"],
          [
            ["Tanggal lahir: tanggal valid dan tidak di masa depan", "bentuk dan kewajaran"],
            ["Jumlah beli: bilangan bulat positif dengan batas maksimum", "rentang wajar"],
            ["Komentar bebas: dibiarkan apa saja lalu ditampilkan mentah", "berbahaya saat ditampilkan"],
            ["Kode pos: tepat 5 digit angka", "bentuk tetap"],
            ["URL callback: host harus ada di daftar izin", "allow-list tujuan"],
          ],
          [0, 1, 3, 4],
          [
            "Bentuk, rentang, dan daftar izin per field.",
            "Tanggal, jumlah, kode pos, URL allow-list adalah tepat.",
          ],
          "Tiap field punya bentuk sahnya sendiri.",
          "Aturan validasi per field ditetapkan."
        ),
      ],
      "Validasi allow-list di server untuk tiap field.",
      ["Definisikan bentuk yang diizinkan", "Deny-list selalu ketinggalan", "Tolak 400 untuk yang tidak lolos"]
    ),
    // Output Encoding
    sesi(
      "Nama pengguna yang menjadi skrip",
      "Halaman admin aplikasi komunitas di Malang menampilkan nama pengguna apa adanya ke HTML. Nama berisi tag skrip di lab berjalan di browser admin.",
      "Kamu bisa menerapkan output encoding sesuai konteks tampilan.",
      [
        kode(
          "Encode nama sebelum tampil",
          "Perbaiki tampilan nama lab: gunakan textContent, bukan innerHTML, agar nama diperlakukan sebagai teks.",
          "JavaScript (browser)",
          "function tampilNama(nama) {\n  document.getElementById('nama').innerHTML = nama;\n}",
          [
            ["Memakai textContent", "textContent"],
            ["Tidak memakai innerHTML untuk data pengguna", "^(?![\\s\\S]*innerHTML)"],
          ],
          "function tampilNama(nama) {\n  document.getElementById('nama').textContent = nama;\n}",
          [
            "textContent tidak menafsirkan HTML.",
            "Ganti innerHTML dengan textContent.",
          ],
          "Data pengguna adalah teks, bukan markup, kecuali dibuktikan sebaliknya.",
          "Nama berisi skrip kini tampil sebagai teks biasa."
        ),
        tandai(
          "Encoding sesuai konteks",
          "Tandai pasangan konteks dan encoding yang tepat.",
          ["Konteks tampilan", "Keterangan"],
          [
            ["Di badan HTML: encode < > & menjadi entitas", "konteks HTML"],
            ["Di atribut href: validasi skema URL, tolak javascript:", "konteks URL"],
            ["Di string JavaScript: encode untuk konteks JS", "konteks skrip"],
            ["Satu encoding untuk semua konteks sekaligus", "konteks berbeda butuh aturan berbeda"],
            ["Di CSS: hindari data pengguna, pakai nilai dari daftar izin", "konteks gaya"],
          ],
          [0, 1, 2, 4],
          [
            "Tiap konteks punya karakter berbahaya sendiri.",
            "HTML, URL, JS, CSS masing-masing encodingnya. Satu untuk semua itu keliru.",
          ],
          "Output encoding yang benar selalu menyebut konteksnya.",
          "Peta encoding per konteks dibuat."
        ),
        pilih(
          "Tantangan: sanitasi vs encoding",
          "Kapan sanitasi HTML (mengizinkan sebagian tag) tepat dipakai?",
          [
            ["Saat pengguna memang perlu format kaya seperti tebal dan tautan, disanitasi library teruji", true, "Benar. Bila teks biasa cukup, encoding lebih sederhana dan aman."],
            ["Untuk semua data pengguna menggantikan encoding", false, "Sanitasi lebih rumit dan mudah bolong; encoding adalah bawaan."],
            ["Tidak pernah, HTML dari pengguna selalu dilarang", false, "Forum dan CMS memang butuh format kaya yang disanitasi dengan benar."],
          ],
          [
            "Format kaya butuh sanitasi; teks biasa cukup encoding.",
            "Sanitasi library teruji hanya bila format kaya memang perlu.",
          ],
          "Pilih alat sesuai kebutuhan tampilan.",
          "Panduan encoding vs sanitasi ditetapkan."
        ),
      ],
      "Output encoding sesuai konteks; data pengguna adalah teks.",
      ["textContent bukan innerHTML", "Encoding menyebut konteksnya", "Sanitasi hanya untuk format kaya"]
    ),
    // CSP
    sesi(
      "CSP yang melarang skrip asing",
      "Situs berita lokal di Pontianak ingin lapisan pertahanan bila ada XSS yang lolos: Content Security Policy yang hanya mengizinkan skrip dari domain sendiri dengan nonce.",
      "Kamu bisa menyusun CSP ketat dan mengujinya mode report-only dulu.",
      [
        isi(
          "Susun header CSP",
          "Isi kebijakan CSP untuk situs berita.",
          [
            { label: "Sumber bawaan semua konten", terima: ["'self'", "self"], opsi: ["'self'", "*", "'unsafe-inline'"] },
            { label: "Skrip inline diizinkan hanya dengan", terima: ["nonce", "nonce acak per respons"], opsi: ["Nonce acak per respons", "'unsafe-inline'", "Apa saja"] },
            { label: "Objek plugin (object-src) diatur", terima: ["'none'", "none"], opsi: ["'none'", "*", "'self'"] },
          ],
          "Content-Security-Policy: default-src {0}; script-src 'self' dengan {1}; object-src {2}; base-uri 'self'",
          [
            "Bawaan dari domain sendiri, inline hanya bernonce, plugin mati.",
            "'self', nonce acak, 'none'.",
          ],
          "CSP ketat membuat skrip suntikan tidak punya tempat berjalan.",
          "Header CSP situs berita disusun."
        ),
        pilih(
          "Kenapa unsafe-inline merusak CSP",
          "Kenapa script-src 'unsafe-inline' melemahkan CSP secara besar?",
          [
            ["Skrip inline suntikan penyerang ikut diizinkan berjalan", true, "Benar. Itulah persis yang ingin dilarang CSP."],
            ["Membuat situs lambat", false, "Bukan soal kecepatan."],
            ["Hanya berpengaruh di browser lama", false, "Browser modern pun menuruti izin itu."],
          ],
          [
            "Inline yang diizinkan termasuk inline penyerang.",
            "unsafe-inline membuka pintu yang ingin ditutup CSP.",
          ],
          "Nonce atau hash menggantikan unsafe-inline.",
          "unsafe-inline dijadwalkan dihapus."
        ),
        urut(
          "Tantangan: terapkan CSP tanpa mematahkan situs",
          "Susun urutan penerapan CSP yang aman.",
          [
            "Pasang CSP mode report-only dan kumpulkan laporan pelanggaran",
            "Perbaiki sumber sah yang terblokir dari laporan",
            "Pindahkan skrip inline ke file atau beri nonce",
            "Aktifkan CSP penegakan (enforce)",
            "Pantau laporan pelanggaran untuk serangan dan kerusakan",
          ],
          [
            "Amati dulu, perbaiki, baru tegakkan.",
            "Report-only, perbaiki, nonce, enforce, pantau.",
          ],
          "Report-only mencegah CSP mematahkan situs produksi.",
          "Rencana penerapan CSP disetujui."
        ),
      ],
      "CSP ketat dengan nonce adalah lapisan pertahanan XSS.",
      ["default-src 'self', object-src 'none'", "unsafe-inline merusak CSP", "Report-only sebelum enforce"]
    ),
    // CORS
    sesi(
      "CORS memantulkan semua origin dengan kredensial",
      "API aplikasi keuangan di Jakarta memantulkan Origin apa pun dan mengizinkan kredensial. Situs mana pun bisa membaca respons API atas nama pengguna yang sedang login, terbukti di lab.",
      "Kamu bisa membatasi CORS ke daftar origin tepercaya.",
      [
        kode(
          "Batasi origin CORS",
          "Perbaiki konfigurasi CORS lab: hanya https://app.perusahaan.id yang diizinkan dengan kredensial; origin lain tidak diberi header izin.",
          "JavaScript (Node.js)",
          "app.use(cors({\n  origin: (origin, cb) => cb(null, true),\n  credentials: true,\n}));",
          [
            ["Daftar izin origin eksplisit", "app\\.perusahaan\\.id"],
            ["Tidak memantulkan semua origin", "^(?![\\s\\S]*cb\\(null, true\\))"],
            ["Kredensial tetap terkendali", "credentials: true"],
          ],
          "const ORIGIN_DIIZINKAN = ['https://app.perusahaan.id'];\napp.use(cors({\n  origin: (origin, cb) => cb(null, ORIGIN_DIIZINKAN.includes(origin)),\n  credentials: true,\n}));",
          [
            "Bandingkan origin dengan daftar izin persis.",
            "includes(origin) terhadap daftar berisi domain aplikasi sendiri.",
          ],
          "CORS dengan kredensial tidak boleh memantulkan origin sembarang.",
          "Situs asing kini tidak bisa membaca respons API."
        ),
        pilih(
          "CORS sebenarnya melindungi apa",
          "CORS adalah mekanisme apa?",
          [
            ["Aturan browser tentang situs mana yang boleh membaca respons lintas origin", true, "Benar. CORS bukan autentikasi dan tidak menghentikan permintaan non-browser."],
            ["Pengganti autentikasi API", false, "API tetap butuh autentikasi dan otorisasi sendiri."],
            ["Firewall server", false, "CORS ditegakkan browser, bukan server."],
          ],
          [
            "CORS hidup di browser.",
            "Aturan baca lintas origin di browser.",
          ],
          "Memahami CORS mencegah rasa aman palsu.",
          "Peran CORS diluruskan di tim."
        ),
        tandai(
          "Tantangan: konfigurasi CORS berbahaya",
          "Tandai konfigurasi CORS yang berbahaya.",
          ["Konfigurasi", "Keterangan"],
          [
            ["Access-Control-Allow-Origin: * dengan kredensial", "semua situs membaca dengan cookie"],
            ["Memantulkan Origin apa pun + Allow-Credentials: true", "sama berbahayanya dengan bintang berkredensial"],
            ["Daftar izin dua domain sendiri + kredensial", "terkendali"],
            ["Origin null diizinkan dengan kredensial", "berkas lokal dan sandbox bisa membaca"],
            ["API publik tanpa kredensial, origin *", "memang untuk publik"],
          ],
          [0, 1, 3],
          [
            "Bahaya muncul saat kredensial digabung origin longgar.",
            "Bintang+kredensial, pantul+kredensial, null+kredensial berbahaya.",
          ],
          "Kredensial menuntut daftar origin yang ketat.",
          "Konfigurasi CORS berbahaya terpetakan."
        ),
      ],
      "CORS berkredensial wajib daftar origin eksplisit.",
      ["Jangan pantulkan origin sembarang", "CORS bukan autentikasi", "Origin null jangan diizinkan berkredensial"]
    ),
    // Clickjacking
    sesi(
      "Halaman pengaturan di dalam iframe asing",
      "Halaman ganti email aplikasi di Surabaya bisa di-iframe situs mana pun dan dibuat transparan di atas tombol hadiah. Pengguna lab mengklik tanpa sadar mengubah pengaturannya.",
      "Kamu bisa memasang perlindungan anti-clickjacking.",
      [
        isi(
          "Pasang header anti-frame",
          "Isi perlindungan agar halaman tidak bisa di-frame situs lain.",
          [
            { label: "Header CSP untuk membatasi siapa yang boleh mem-frame", terima: ["frame-ancestors"], opsi: ["frame-ancestors", "script-src", "img-src"] },
            { label: "Nilai agar hanya domain sendiri yang boleh", terima: ["'self'", "self"], opsi: ["'self'", "*", "'unsafe-inline'"] },
            { label: "Header lama pendampingnya", terima: ["x-frame-options"], opsi: ["X-Frame-Options", "X-Custom", "Server"] },
          ],
          "Content-Security-Policy: {0} {1}\n{2}: SAMEORIGIN",
          [
            "frame-ancestors adalah pengganti modern X-Frame-Options.",
            "frame-ancestors 'self' plus X-Frame-Options SAMEORIGIN.",
          ],
          "Dua header ini menutup clickjacking di browser modern dan lama.",
          "Halaman pengaturan tidak lagi bisa di-frame asing."
        ),
        pilih(
          "Kenapa SameSite cookie saja tidak cukup",
          "Cookie SameSite=Lax membantu, tetapi kenapa tetap butuh frame-ancestors?",
          [
            ["Clickjacking menyerang klik pengguna di halaman asli; membatasi frame adalah pertahanan langsungnya", true, "Benar. SameSite mengurangi cookie lintas situs, frame-ancestors melarang pembingkaian itu sendiri."],
            ["SameSite tidak didukung browser mana pun", false, "SameSite didukung luas; ia hanya bukan pertahanan clickjacking yang lengkap."],
            ["frame-ancestors menggantikan autentikasi", false, "Keduanya beda lapisan."],
          ],
          [
            "Pertahanan harus menyentuh mekanisme serangannya: pembingkaian.",
            "frame-ancestors melarang frame asing secara langsung.",
          ],
          "Lapisan pertahanan saling melengkapi, bukan saling mengganti.",
          "Dua lapisan anti-clickjacking dipasang."
        ),
        tandai(
          "Tantangan: halaman mana wajib dilindungi",
          "Tandai halaman yang wajib anti-clickjacking ketat.",
          ["Halaman", "Keterangan"],
          [
            ["Pengaturan akun dan ganti email", "tindakan sensitif sekali klik"],
            ["Halaman artikel publik yang memang disematkan mitra", "embed memang fitur"],
            ["Konfirmasi transfer dana", "klik berarti uang bergerak"],
            ["Persetujuan izin aplikasi (OAuth consent)", "klik memberi akses"],
            ["Halaman unduh brosur publik", "tanpa tindakan sensitif"],
          ],
          [0, 2, 3],
          [
            "Halaman dengan klik berdampak besar wajib dilindungi.",
            "Pengaturan, transfer, consent OAuth. Artikel embed dan brosur tidak.",
          ],
          "Perlindungan frame mengikuti sensitivitas tindakan di halaman.",
          "Daftar halaman wajib frame-ancestors dibuat."
        ),
      ],
      "Clickjacking ditutup frame-ancestors dan X-Frame-Options.",
      ["frame-ancestors 'self'", "SameSite bukan pengganti", "Lindungi halaman klik sensitif"]
    ),
    // Cookie Flags
    sesi(
      "Cookie sesi tanpa bendera pengaman",
      "Audit aplikasi toko online di Bekasi menemukan cookie sesi tanpa HttpOnly, tanpa Secure, dan tanpa SameSite. Skrip suntikan di lab bisa membaca cookie itu, dan cookie ikut terkirim lewat HTTP.",
      "Kamu bisa memasang bendera cookie sesi yang benar.",
      [
        kode(
          "Pasang bendera cookie sesi",
          "Perbaiki Set-Cookie lab: HttpOnly, Secure, SameSite=Lax, Path=/, dan umur terbatas.",
          "JavaScript (Node.js)",
          "res.cookie('sesi', token);",
          [
            ["HttpOnly aktif", "httpOnly: true"],
            ["Secure aktif", "secure: true"],
            ["SameSite diatur", "sameSite"],
          ],
          "res.cookie('sesi', token, {\n  httpOnly: true,\n  secure: true,\n  sameSite: 'lax',\n  path: '/',\n  maxAge: 8 * 60 * 60 * 1000,\n});",
          [
            "Tiga bendera utama: HttpOnly, Secure, SameSite.",
            "httpOnly true, secure true, sameSite lax.",
          ],
          "Tiap bendera menutup jalur pencurian cookie yang berbeda.",
          "Cookie sesi kini berbendera lengkap."
        ),
        tandai(
          "Fungsi tiap bendera",
          "Tandai pernyataan yang benar tentang bendera cookie.",
          ["Pernyataan", "Keterangan"],
          [
            ["HttpOnly: JavaScript tidak bisa membaca cookie", "melawan pencurian lewat XSS"],
            ["Secure: cookie hanya dikirim lewat HTTPS", "melawan penyadapan jalur"],
            ["SameSite: membatasi cookie pada permintaan lintas situs", "melawan CSRF"],
            ["HttpOnly membuat cookie tidak pernah kedaluwarsa", "umur diatur maxAge, bukan HttpOnly"],
            ["Secure membuat cookie terenkripsi di browser", "Secure soal jalur kirim, bukan penyimpanan"],
          ],
          [0, 1, 2],
          [
            "HttpOnly anti-XSS baca, Secure anti-sadap, SameSite anti-CSRF.",
            "Tiga pernyataan pertama benar.",
          ],
          "Bendera cookie adalah pertahanan murah berdampak besar.",
          "Fungsi bendera cookie dipahami tim."
        ),
        pilih(
          "Tantangan: prefix __Host-",
          "Apa keuntungan nama cookie berawalan __Host-?",
          [
            ["Browser mewajibkan Secure, Path=/, dan tanpa Domain, mencegah subdomain menimpa cookie", true, "Benar. Prefix ini mengunci cookie ke host persisnya."],
            ["Membuat cookie lebih cepat", false, "Bukan soal performa."],
            ["Menyembunyikan cookie dari pengguna", false, "Cookie tetap terlihat di alat pengembang."],
          ],
          [
            "Prefix __Host- adalah janji yang ditegakkan browser.",
            "Secure + Path=/ + tanpa Domain, anti timpa subdomain.",
          ],
          "__Host- adalah pengerasan cookie sesi modern.",
          "Cookie sesi diganti nama __Host-sesi."
        ),
      ],
      "Cookie sesi: HttpOnly, Secure, SameSite, umur terbatas.",
      ["HttpOnly melawan baca XSS", "Secure hanya HTTPS", "SameSite melawan CSRF"]
    ),
    // Security Headers
    sesi(
      "Audit header keamanan situs perusahaan",
      "Hasil audit situs perusahaan jasa di Jakarta: tidak ada HSTS, tidak ada CSP, X-Content-Type-Options hilang, dan header Server membocorkan versi perangkat lunak lama.",
      "Kamu bisa memasang header keamanan dasar dan membuang bocoran versi.",
      [
        tandai(
          "Temukan kekurangan header",
          "Tandai temuan header yang harus diperbaiki.",
          ["Temuan", "Keterangan"],
          [
            ["Tidak ada Strict-Transport-Security", "pengguna bisa diturunkan ke HTTP"],
            ["Tidak ada Content-Security-Policy", "tanpa lapisan anti-XSS"],
            ["X-Content-Type-Options: nosniff terpasang", "sudah benar"],
            ["Server: Apache/2.4.49 (versi lama bercelah)", "membocorkan versi rentan"],
            ["Referrer-Policy tidak diatur", "URL internal bisa bocor ke situs luar"],
          ],
          [0, 1, 3, 4],
          [
            "HSTS, CSP, bocoran versi, referrer adalah masalahnya.",
            "Semua kecuali nosniff yang sudah benar.",
          ],
          "Header keamanan adalah pengerasan murah di setiap respons.",
          "Kekurangan header terpetakan."
        ),
        isi(
          "Pasang header dasar",
          "Isi nilai header keamanan dasar situs.",
          [
            { label: "HSTS max-age minimal satu tahun dalam detik", terima: ["31536000"], opsi: ["31536000", "3600", "0"] },
            { label: "X-Content-Type-Options bernilai", terima: ["nosniff"], opsi: ["nosniff", "sniff", "text/html"] },
            { label: "Referrer-Policy yang membatasi bocoran URL", terima: ["strict-origin-when-cross-origin", "no-referrer", "same-origin"], opsi: ["strict-origin-when-cross-origin", "unsafe-url", "Semua URL penuh"] },
          ],
          "Strict-Transport-Security: max-age={0}; includeSubDomains\nX-Content-Type-Options: {1}\nReferrer-Policy: {2}",
          [
            "Satu tahun HSTS, nosniff, referrer terbatas.",
            "31536000, nosniff, strict-origin-when-cross-origin.",
          ],
          "Tiga header ini menutup penurunan protokol, sniffing, dan bocoran URL.",
          "Header dasar terpasang di semua respons."
        ),
        pilih(
          "Tantangan: HSTS preload",
          "Sebelum memasukkan domain ke daftar HSTS preload browser, apa yang harus dipastikan?",
          [
            ["Semua subdomain siap HTTPS selamanya, karena preload sulit dicabut", true, "Benar. Preload adalah komitmen jangka panjang untuk seluruh domain."],
            ["Situs punya logo baru", false, "Tidak relevan."],
            ["Server memakai versi terbaru saja", false, "Kesiapan HTTPS semua subdomain yang menentukan."],
          ],
          [
            "Preload menempel lama di browser pengguna.",
            "Semua subdomain HTTPS selamanya.",
          ],
          "HSTS preload kuat tetapi tidak mudah dibatalkan.",
          "Kesiapan preload dinilai sebelum diajukan."
        ),
      ],
      "Header keamanan dasar: HSTS, CSP, nosniff, referrer policy, tanpa bocoran versi.",
      ["HSTS mencegah turun ke HTTP", "nosniff mencegah tebak tipe konten", "Preload adalah komitmen panjang"]
    ),
  ],
}
