import type { PracticeSession } from "./practice"
import { isi, kode, pilih, sesi, tandai, term, urut } from "./practice-build"

/* Praktik Keamanan Siber course 5-6 (16 lesson). */

export const PRACTICE_CYBER_C: Record<number, PracticeSession[]> = {
  5: [
    // Method
    sesi(
      "Menyusun request ke API toko",
      "Kamu developer junior di startup e-commerce Jakarta. Kamu harus mengambil daftar produk, membuat pesanan baru, dan menghapus produk lama lewat API internal.",
      "Kamu bisa memilih method HTTP yang benar dan menyusun request-nya.",
      [
        isi(
          "Susun request ambil dan buat data",
          "Isi method yang benar untuk dua kebutuhan ini.",
          [
            {
              label: "Mengambil daftar produk",
              terima: ["get"],
              opsi: ["GET", "POST", "DELETE"],
            },
            {
              label: "Membuat pesanan baru",
              terima: ["post"],
              opsi: ["POST", "GET", "HEAD"],
            },
          ],
          "{0} /api/produk untuk membaca daftar. {1} /api/pesanan untuk membuat pesanan baru.",
          [
            "Membaca data memakai method yang aman dan tidak mengubah keadaan.",
            "GET untuk membaca, POST untuk membuat yang baru.",
          ],
          "Method menyatakan niat: GET membaca, POST membuat, PUT/PATCH mengubah, DELETE menghapus.",
          "Request tersusun: GET daftar produk, POST pesanan baru."
        ),
        pilih(
          "Hapus produk lewat tautan",
          "Rekanmu membuat tombol hapus produk yang cukup diklik sebagai tautan GET. Penilaianmu?",
          [
            [
              "Berbahaya: GET harus aman, penghapusan lewat GET bisa terpicu prefetcher, crawler, atau tautan jahat",
              true,
              "Benar. Method aman tidak boleh mengubah keadaan. Penghapusan wajib DELETE dengan autentikasi dan token anti-CSRF.",
            ],
            [
              "Praktis dan aman karena tautannya hanya untuk admin",
              false,
              "Tautan GET bisa terpicu tanpa niat admin: pratinjau tautan, crawler, atau halaman jahat yang memuat URL itu.",
            ],
            [
              "Aman asal URL-nya panjang dan sulit ditebak",
              false,
              "URL sulit ditebak bukan kendali akses. Method yang salah tetap salah.",
            ],
          ],
          [
            "GET adalah method aman yang boleh diulang dan di-prefetch mesin.",
            "Mengubah keadaan lewat GET membuka penghapusan tidak sengaja dan CSRF.",
          ],
          "Semantik method adalah kontrak keamanan, bukan sekadar gaya.",
          "Tombol hapus diubah memakai DELETE terautentikasi dengan token anti-CSRF."
        ),
        isi(
          "Tantangan: idempotensi",
          "Koneksi putus setelah kamu mengirim request ubah alamat. Isi method yang aman diulang tanpa efek ganda.",
          [
            {
              label: "Method mengganti alamat secara idempoten",
              terima: ["put"],
              opsi: ["PUT", "POST", "GET"],
            },
            {
              label: "Method yang tidak idempoten, pengulangan bisa membuat data ganda",
              terima: ["post"],
              opsi: ["POST", "PUT", "DELETE"],
            },
          ],
          "{0} /api/alamat/7 aman diulang, hasilnya sama. {1} /api/pesanan yang diulang bisa membuat dua pesanan.",
          [
            "Idempoten berarti diulang berapa kali pun hasilnya sama.",
            "PUT idempoten, POST tidak.",
          ],
          "Memahami idempotensi mencegah pesanan ganda saat jaringan tidak stabil.",
          "Strategi retry ditetapkan: PUT boleh diulang, POST memakai kunci idempotensi."
        ),
      ],
      "Method HTTP menyatakan niat dan kontrak keamanan: GET aman, POST membuat, PUT idempoten, DELETE menghapus.",
      [
        "GET tidak boleh mengubah keadaan",
        "POST membuat, PUT mengganti secara idempoten",
        "Penghapusan wajib method dan autentikasi yang benar",
      ]
    ),
    // Status Code
    sesi(
      "Membaca jawaban server",
      "Aplikasi mobile perusahaan logistik di Surabaya menampilkan error membingungkan ke pengguna. Kamu memeriksa log respons API untuk menemukan penyebabnya.",
      "Kamu bisa membaca status code dan membedakan kesalahan klien dari kesalahan server.",
      [
        tandai(
          "Pisahkan kesalahan klien dan server",
          "Tandai baris yang merupakan kesalahan sisi SERVER (5xx).",
          ["Respons", "Keterangan"],
          [
            ["404 Not Found", "produk tidak ditemukan"],
            ["500 Internal Server Error", "server crash saat memproses"],
            ["401 Unauthorized", "token kedaluwarsa"],
            ["503 Service Unavailable", "server kelebihan beban"],
            ["400 Bad Request", "format data salah dari aplikasi"],
          ],
          [1, 3],
          [
            "4xx salah klien, 5xx salah server.",
            "500 dan 503 adalah 5xx. 404, 401, 400 adalah 4xx.",
          ],
          "Digit pertama status code langsung memberi tahu siapa yang harus memperbaiki.",
          "Kesalahan server terpisah: 500 dan 503 untuk ditangani tim backend."
        ),
        isi(
          "Pilih status code yang tepat",
          "API harus menjawab tiga keadaan ini. Isi status code-nya.",
          [
            { label: "Pesanan baru berhasil dibuat", terima: ["201"], placeholder: "angka" },
            { label: "Pengguna belum login", terima: ["401"], placeholder: "angka" },
            { label: "Pengguna login tetapi tidak berhak", terima: ["403"], placeholder: "angka" },
          ],
          "Buat pesanan: {0} Created. Belum login: {1}. Login tapi tidak berhak: {2} Forbidden.",
          [
            "2xx berhasil, 401 soal autentikasi, 403 soal otorisasi.",
            "201 Created, 401 Unauthorized, 403 Forbidden.",
          ],
          "Status code yang tepat membuat aplikasi klien bisa bereaksi dengan benar.",
          "Kontrak API diperbaiki: 201, 401, 403 dipakai sesuai makna."
        ),
        pilih(
          "Tantangan: error yang membocorkan isi server",
          "Respons 500 aplikasi menampilkan stack trace lengkap dan query SQL ke pengguna. Tindakanmu?",
          [
            [
              "Tampilkan pesan umum ke pengguna, catat detailnya di log server saja",
              true,
              "Pengguna mendapat pesan yang sopan, detail teknis tetap tersedia untuk tim di log.",
            ],
            [
              "Biarkan, detail error membantu pengguna memahami masalah",
              false,
              "Stack trace dan query SQL adalah peta harta karun bagi penyerang untuk menyusun serangan berikutnya.",
            ],
            [
              "Ganti semua error menjadi 200 OK agar terlihat berhasil",
              false,
              "Menyembunyikan kegagalan merusak pemantauan dan membuat klien salah bereaksi.",
            ],
          ],
          [
            "Detail error adalah informasi untuk timmu, bukan untuk publik.",
            "Pesan umum keluar, detail masuk log.",
          ],
          "Error handling yang aman adalah bagian dari keamanan aplikasi.",
          "Respons error kini umum di luar, detail di log server."
        ),
      ],
      "Status code adalah bahasa jawaban server: 2xx berhasil, 4xx salah klien, 5xx salah server.",
      [
        "401 belum login, 403 tidak berhak",
        "201 untuk sumber daya baru yang dibuat",
        "Detail error hanya untuk log, bukan pengguna",
      ]
    ),
    // Header
    sesi(
      "Header yang melindungi website",
      "Website profil perusahaan jasa di Bandung baru diaudit. Pemindai keamanan menandai beberapa header perlindungan yang hilang.",
      "Kamu bisa memasang header keamanan yang benar dan memahami fungsinya.",
      [
        tandai(
          "Kenali header perlindungan",
          "Tandai baris yang merupakan header keamanan yang sebaiknya dipasang website.",
          ["Header", "Fungsi"],
          [
            ["Strict-Transport-Security", "memaksa HTTPS"],
            ["X-Powered-By: PHP/7.4", "membocorkan versi teknologi"],
            ["Content-Security-Policy", "membatasi sumber skrip"],
            ["X-Content-Type-Options: nosniff", "mencegah tebakan tipe konten"],
            ["Server: Apache/2.4.41 (Ubuntu)", "membocorkan versi server"],
          ],
          [0, 2, 3],
          [
            "Header keamanan melindungi, header versi membocorkan informasi.",
            "HSTS, CSP, dan nosniff adalah perlindungan. X-Powered-By dan Server versi sebaiknya disembunyikan.",
          ],
          "Header adalah instruksi server ke browser tentang cara memperlakukan halaman dengan aman.",
          "3 header perlindungan teridentifikasi, 2 header pembocor versi ditandai untuk disembunyikan."
        ),
        kode(
          "Pasang header di konfigurasi server",
          "Lengkapi konfigurasi nginx simulasi ini dengan HSTS dan nosniff.",
          "konfigurasi nginx",
          "server {\n    listen 443 ssl;\n    server_name perusahaan.id;\n    # tambahkan header keamanan di sini\n}",
          [
            ["HSTS terpasang", "Strict-Transport-Security"],
            ["nosniff terpasang", "X-Content-Type-Options.*nosniff"],
          ],
          "server {\n    listen 443 ssl;\n    server_name perusahaan.id;\n    add_header Strict-Transport-Security \"max-age=31536000; includeSubDomains\" always;\n    add_header X-Content-Type-Options \"nosniff\" always;\n}",
          [
            "Format nginx: add_header Nama \"nilai\" always;",
            "add_header Strict-Transport-Security \"max-age=31536000\" always; dan X-Content-Type-Options \"nosniff\".",
          ],
          "HSTS memaksa HTTPS, nosniff mencegah browser menebak tipe konten yang bisa disalahgunakan.",
          "Konfigurasi diterapkan: HSTS dan nosniff aktif di website perusahaan."
        ),
        pilih(
          "Tantangan: CSP yang terlalu longgar",
          "Developer memasang Content-Security-Policy: default-src * agar tidak ada yang rusak. Penilaianmu?",
          [
            [
              "CSP itu tidak melindungi apa-apa, izinkan hanya sumber yang benar-benar dibutuhkan",
              true,
              "Benar. CSP bintang sama dengan tidak ada CSP. Daftar izinkan harus spesifik.",
            ],
            [
              "Bagus, CSP terpasang berarti aman",
              false,
              "Terpasang belum berarti melindungi. Nilai kebijakannya yang menentukan.",
            ],
            [
              "Hapus CSP saja agar website cepat",
              false,
              "CSP yang spesifik adalah pertahanan penting melawan XSS. Perbaiki, bukan hapus.",
            ],
          ],
          [
            "Kebijakan yang mengizinkan segalanya tidak membatasi apa pun.",
            "CSP bekerja dengan daftar izinkan yang spesifik.",
          ],
          "Header keamanan hanya sekuat nilai yang dipasang.",
          "CSP diperketat ke sumber yang benar-benar dipakai website."
        ),
      ],
      "Header keamanan adalah instruksi perlindungan server ke browser, dan nilainya menentukan kekuatannya.",
      [
        "HSTS memaksa HTTPS, CSP membatasi skrip",
        "Sembunyikan header pembocor versi",
        "CSP bintang sama dengan tanpa CSP",
      ]
    ),
    // Cookie
    sesi(
      "Cookie sesi yang aman",
      "Aplikasi web HR perusahaan di Jakarta menyimpan sesi login di cookie. Audit menemukan cookie itu bisa dibaca JavaScript dan terkirim lewat HTTP polos.",
      "Kamu bisa memasang flag cookie yang benar untuk sesi login.",
      [
        kode(
          "Perbaiki header Set-Cookie",
          "Lengkapi header cookie sesi ini dengan flag perlindungan yang benar.",
          "header HTTP",
          "Set-Cookie: sesi=abc123; Path=/",
          [
            ["HttpOnly terpasang", "HttpOnly"],
            ["Secure terpasang", "Secure"],
            ["SameSite terpasang", "SameSite=(Lax|Strict)"],
          ],
          "Set-Cookie: sesi=abc123; Path=/; HttpOnly; Secure; SameSite=Lax",
          [
            "Tiga flag: satu melawan JavaScript, satu memaksa HTTPS, satu melawan CSRF.",
            "Tambahkan ; HttpOnly; Secure; SameSite=Lax",
          ],
          "HttpOnly menahan pencurian lewat XSS, Secure memaksa HTTPS, SameSite menahan CSRF.",
          "Cookie sesi kini HttpOnly, Secure, SameSite=Lax."
        ),
        tandai(
          "Audit cookie lain di aplikasi",
          "Tandai baris cookie yang berbahaya untuk data sensitif.",
          ["Cookie", "Pengaturan"],
          [
            ["sesi", "HttpOnly, Secure, SameSite=Lax"],
            ["token_ingat_saya", "tanpa HttpOnly, berlaku 1 tahun"],
            ["preferensi_bahasa", "tanpa flag, isi id/en"],
            ["id_pengguna_admin", "Secure saja, bisa dibaca JavaScript"],
            ["keranjang", "Secure, SameSite=Lax"],
          ],
          [1, 3],
          [
            "Cookie sensitif tanpa HttpOnly bisa dicuri skrip jahat.",
            "Token ingat saya setahun tanpa HttpOnly dan id admin yang terbaca JavaScript adalah berbahaya.",
          ],
          "Semakin lama umur dan semakin besar kuasa cookie, semakin ketat flag-nya.",
          "2 cookie berbahaya ditandai untuk diperketat dan dipersingkat umurnya."
        ),
        pilih(
          "Tantangan: sesi tidak pernah kedaluwarsa",
          "Cookie sesi aplikasi berlaku selamanya agar pengguna tidak perlu login lagi. Penilaianmu?",
          [
            [
              "Bahaya: sesi curian berlaku selamanya, beri kedaluwarsa dan cabut saat logout atau ganti password",
              true,
              "Benar. Umur sesi terbatas dan pencabutan di server membatasi dampak pencurian.",
            ],
            [
              "Nyaman dan aman karena cookie-nya HttpOnly",
              false,
              "HttpOnly menahan satu jalur pencurian, bukan semua. Sesi abadi tetap risiko besar.",
            ],
            [
              "Aman asal password pengguna kuat",
              false,
              "Sesi yang sudah login melewati password. Kekuatan password tidak menolong sesi curian.",
            ],
          ],
          [
            "Sesi adalah bukti login yang berjalan-jalan di browser.",
            "Batasi umur sesi dan sediakan pencabutan di server.",
          ],
          "Cookie aman adalah gabungan flag yang benar dan umur yang masuk akal.",
          "Sesi kini kedaluwarsa 12 jam dan dicabut saat logout serta ganti password."
        ),
      ],
      "Cookie sesi dilindungi HttpOnly, Secure, SameSite, dan umur yang terbatas.",
      [
        "HttpOnly melawan pencurian lewat skrip",
        "Secure memaksa HTTPS, SameSite menahan CSRF",
        "Sesi harus kedaluwarsa dan bisa dicabut",
      ]
    ),
    // TLS
    sesi(
      "Gembok di browser itu bekerja bagaimana",
      "Pelanggan toko online di Yogyakarta bertanya apakah data kartunya aman saat checkout. Kamu menjelaskan dan memeriksa TLS toko tersebut.",
      "Kamu bisa menjelaskan jaminan TLS dan memeriksa sertifikat yang terpasang.",
      [
        urut(
          "Urutkan jabat tangan TLS",
          "Susun urutan terbentuknya koneksi HTTPS yang aman.",
          [
            "Browser menyapa dan menawarkan versi serta cipher yang didukung",
            "Server membalas dengan sertifikatnya",
            "Browser memverifikasi sertifikat: nama cocok, diterbitkan CA tepercaya, belum kedaluwarsa",
            "Keduanya menyepakati kunci sesi dan data terenkripsi mengalir",
          ],
          [
            "Sertifikat diperiksa sebelum kunci sesi dipercaya.",
            "Sapa, sertifikat, verifikasi, kunci sesi.",
          ],
          "Verifikasi sertifikat memastikan kamu terenkripsi ke server yang benar, bukan penyamar.",
          "Jabat tangan TLS tersusun dari sapaan sampai data terenkripsi."
        ),
        tandai(
          "Periksa sertifikat toko",
          "Tandai baris yang merupakan masalah pada sertifikat toko ini.",
          ["Aspek", "Keadaan"],
          [
            ["Nama domain", "toko.id, cocok dengan alamat"],
            ["Penerbit", "CA publik tepercaya"],
            ["Masa berlaku", "kedaluwarsa 3 hari lalu"],
            ["Versi TLS", "TLS 1.2 dan 1.3 aktif"],
            ["TLS 1.0", "masih aktif untuk kompatibilitas lama"],
          ],
          [2, 4],
          [
            "Cari yang kedaluwarsa dan versi protokol yang sudah usang.",
            "Sertifikat kedaluwarsa dan TLS 1.0 aktif adalah masalahnya.",
          ],
          "Sertifikat kedaluwarsa membuat browser memperingatkan semua pelanggan, TLS lama membuka serangan lama.",
          "2 masalah TLS ditandai: perbarui sertifikat, matikan TLS 1.0."
        ),
        pilih(
          "Tantangan: apa yang tidak dijamin TLS",
          "Manajer menganggap website dengan HTTPS pasti aman dari penipuan. Koreksimu?",
          [
            [
              "TLS menjamin enkripsi dan identitas domain, bukan kejujuran pemilik website",
              true,
              "Tepat. Situs penipuan pun bisa punya sertifikat sah untuk domainnya sendiri.",
            ],
            [
              "Benar, gembok berarti website terpercaya",
              false,
              "Gembok berarti koneksi terenkripsi ke domain itu. Pemiliknya bisa saja penipu.",
            ],
            [
              "TLS tidak menjamin apa-apa",
              false,
              "TLS menjamin kerahasiaan dan integritas di jalur serta identitas domain. Itu jaminan besar, hanya bukan jaminan kejujuran.",
            ],
          ],
          [
            "Bedakan keamanan jalur dan kepercayaan pada pemilik.",
            "TLS mengamankan perjalanan data, bukan niat penerimanya.",
          ],
          "Memahami batas TLS mencegah rasa aman yang salah tempat.",
          "Manajer paham: HTTPS wajib, tetapi verifikasi penjual tetap perlu."
        ),
      ],
      "TLS mengenkripsi jalur dan memverifikasi identitas domain lewat sertifikat.",
      [
        "Verifikasi sertifikat sebelum percaya kunci sesi",
        "Sertifikat kedaluwarsa dan TLS lama adalah masalah",
        "Gembok bukan jaminan kejujuran pemilik situs",
      ]
    ),
    // Certificate Authority
    sesi(
      "Siapa yang menjamin sertifikat ini",
      "Perusahaan fintech di Jakarta akan meluncurkan aplikasi baru dan butuh sertifikat TLS. Kamu memilih dan memasangnya dengan benar.",
      "Kamu bisa menjelaskan peran CA dan rantai kepercayaan sertifikat.",
      [
        urut(
          "Urutkan rantai kepercayaan sertifikat",
          "Susun dari yang paling dipercaya browser sampai sertifikat aplikasi perusahaanmu.",
          [
            "Root CA tertanam di browser dan sistem operasi",
            "Intermediate CA ditandatangani root",
            "Sertifikat aplikasi perusahaan ditandatangani intermediate",
            "Browser memeriksa rantai tanda tangan sampai root yang dikenalnya",
          ],
          [
            "Kepercayaan mengalir dari root yang tertanam di perangkat.",
            "Root, intermediate, sertifikat aplikasi, pemeriksaan rantai.",
          ],
          "Browser percaya sertifikatmu karena rantainya bermuara ke root yang sudah dikenalnya.",
          "Rantai kepercayaan sertifikat tersusun dari root sampai aplikasi."
        ),
        pilih(
          "Pilih sertifikat untuk aplikasi publik",
          "Aplikasi akan diakses publik dari browser dan ponsel. Sertifikat yang tepat?",
          [
            [
              "Sertifikat dari CA publik tepercaya, misalnya lewat ACME otomatis",
              true,
              "Browser dan ponsel langsung mempercayainya tanpa peringatan, dan perpanjangan bisa otomatis.",
            ],
            [
              "Sertifikat self-signed buatan sendiri",
              false,
              "Browser akan memperingatkan semua pengguna karena penerbitnya tidak dikenal.",
            ],
            [
              "Tanpa sertifikat, cukup HTTP",
              false,
              "Data pengguna berjalan tanpa enkripsi dan browser menandai tidak aman.",
            ],
          ],
          [
            "Publik berarti harus dipercaya perangkat yang tidak kamu kendalikan.",
            "CA publik tepercaya adalah jawabannya, ACME mengotomatiskan perpanjangan.",
          ],
          "Self-signed hanya cocok untuk lab internal, bukan layanan publik.",
          "Sertifikat CA publik terpasang dengan perpanjangan otomatis ACME."
        ),
        tandai(
          "Tantangan: jaga kunci privat sertifikat",
          "Tandai baris penanganan kunci privat yang berbahaya.",
          ["Penanganan", "Keterangan"],
          [
            ["Kunci privat di server dengan izin file 600", "hanya root yang membaca"],
            ["Kunci privat dikirim lewat email ke vendor", "untuk dipasang vendor"],
            ["Kunci privat masuk repositori Git publik", "agar tim mudah mengambil"],
            ["Cadangan kunci terenkripsi di brankas digital", "akses terbatas tercatat"],
            ["Kunci privat dipakai bersama 5 server berbeda", "satu bocor semua kena"],
          ],
          [1, 2, 4],
          [
            "Kunci privat yang tersebar sama dengan identitas yang bisa dipalsukan siapa pun.",
            "Email ke vendor, Git publik, dan dipakai bersama banyak server adalah berbahaya.",
          ],
          "Siapa memegang kunci privat bisa menyamar sebagai domainmu.",
          "3 penanganan berbahaya dihentikan, kunci dirotasi dan dibatasi per server."
        ),
      ],
      "CA adalah pihak tepercaya yang menandatangani sertifikat, dan kunci privat adalah identitas yang wajib dijaga.",
      [
        "Rantai root, intermediate, sertifikat aplikasi",
        "Publik memakai CA tepercaya, bukan self-signed",
        "Kunci privat tidak disebar atau dipakai bersama",
      ]
    ),
    // HSTS
    sesi(
      "Pengguna diarahkan turun ke HTTP",
      "Di Wi-Fi publik, pengguna aplikasi perbankan diarahkan penyerang ke versi HTTP polos sebelum sempat mencapai HTTPS. Kamu memasang pertahanan di server.",
      "Kamu bisa menerapkan HSTS untuk mencegah penurunan ke HTTP.",
      [
        pilih(
          "Pilih pertahanan dari sisi server",
          "Pertahanan apa yang membuat browser menolak HTTP untuk domain bank ini?",
          [
            [
              "Header HSTS: browser mengingat domain ini hanya boleh HTTPS",
              true,
              "Setelah kunjungan HTTPS pertama, browser menolak HTTP untuk domain ini selama masa HSTS.",
            ],
            [
              "Pengalihan HTTP ke HTTPS saja sudah cukup",
              false,
              "Pengalihan terjadi setelah request HTTP polos terkirim dan bisa dicegat penyerang di tengah.",
            ],
            [
              "Ganti nama domain bank",
              false,
              "Nama baru tidak menghentikan penurunan protokol di jaringan yang disadap.",
            ],
          ],
          [
            "Masalahnya request pertama yang masih polos.",
            "HSTS membuat browser langsung memakai HTTPS tanpa bertanya dulu.",
          ],
          "HSTS menutup celah kunjungan pertama yang polos setelah browser pernah melihat headernya.",
          "HSTS aktif di domain bank, browser menolak HTTP untuk domain tersebut."
        ),
        kode(
          "Pasang HSTS dengan benar",
          "Lengkapi konfigurasi nginx simulasi ini dengan HSTS setahun termasuk subdomain.",
          "konfigurasi nginx",
          "server {\n    listen 443 ssl;\n    server_name bank.id;\n}",
          [
            ["Header HSTS terpasang", "Strict-Transport-Security"],
            ["Masa berlaku setahun", "max-age=31536000"],
            ["Mencakup subdomain", "includeSubDomains"],
          ],
          "server {\n    listen 443 ssl;\n    server_name bank.id;\n    add_header Strict-Transport-Security \"max-age=31536000; includeSubDomains\" always;\n}",
          [
            "max-age dalam detik: setahun adalah 31536000.",
            "add_header Strict-Transport-Security \"max-age=31536000; includeSubDomains\" always;",
          ],
          "max-age panjang dan includeSubDomains membuat perlindungan HSTS menyeluruh.",
          "HSTS setahun termasuk subdomain terpasang di bank.id."
        ),
        tandai(
          "Tantangan: sebelum includeSubDomains",
          "Tandai hal yang wajib diperiksa sebelum HSTS includeSubDomains diaktifkan.",
          ["Pemeriksaan", "Keterangan"],
          [
            ["Semua subdomain mendukung HTTPS valid", "termasuk yang jarang dipakai"],
            ["Subdomain lama masih HTTP saja", "akan tidak bisa dibuka browser"],
            ["Sertifikat wildcard atau per subdomain siap", "agar tidak ada peringatan"],
            ["Warna logo subdomain", "tidak berhubungan"],
          ],
          [0, 1, 2],
          [
            "includeSubDomains memaksa semua subdomain ke HTTPS tanpa kecuali.",
            "Subdomain HTTP saja akan putus. Semua harus HTTPS valid lebih dulu.",
          ],
          "HSTS bersifat memaksa dan sulit dibatalkan cepat. Periksa semua subdomain dulu.",
          "Pemeriksaan selesai: satu subdomain lama diperbaiki sebelum includeSubDomains."
        ),
      ],
      "HSTS memerintahkan browser hanya memakai HTTPS untuk domainmu, menutup serangan penurunan protokol.",
      [
        "Pengalihan saja tidak cukup melawan penyadap",
        "max-age panjang dan includeSubDomains setelah siap",
        "Periksa semua subdomain sebelum memaksa",
      ]
    ),
    // Same-Origin Policy
    sesi(
      "Website jahat membaca data bank",
      "Kamu meninjau keamanan aplikasi web koperasi simpan pinjam. Pertanyaannya: bisakah website jahat yang dibuka anggota membaca saldo dari aplikasi koperasi yang sedang login?",
      "Kamu bisa menjelaskan same-origin policy dan batas CORS.",
      [
        pilih(
          "Bisakah website jahat membaca respons aplikasi",
          "Anggota login di aplikasi koperasi, lalu membuka website jahat di tab lain. Website jahat mencoba membaca data saldo lewat JavaScript. Hasilnya?",
          [
            [
              "Browser memblokir pembacaan respons karena origin berbeda, itulah same-origin policy",
              true,
              "Benar. Skrip dari origin lain tidak boleh membaca respons aplikasi koperasi.",
            ],
            [
              "Website jahat bebas membaca karena anggota sedang login",
              false,
              "Login tidak menghapus batas origin. Browser tetap memisahkan origin yang berbeda.",
            ],
            [
              "Tergantung kecepatan internet anggota",
              false,
              "Batas origin adalah aturan browser, bukan soal kecepatan.",
            ],
          ],
          [
            "Origin adalah gabungan skema, host, dan port.",
            "Same-origin policy melarang skrip origin lain membaca responsmu.",
          ],
          "SOP adalah tembok dasar web yang membuat login di satu situs tidak bocor ke situs lain.",
          "Penjelasan tercatat: SOP memblokir pembacaan lintas origin."
        ),
        isi(
          "Tentukan origin yang sama",
          "Aplikasi di https://koperasi.id:443. Isi apakah alamat berikut satu origin dengannya.",
          [
            {
              label: "https://koperasi.id/dashboard",
              terima: ["sama", "satu origin", "ya"],
              opsi: ["Sama", "Beda"],
            },
            {
              label: "http://koperasi.id",
              terima: ["beda", "tidak"],
              opsi: ["Beda", "Sama"],
            },
            {
              label: "https://api.koperasi.id",
              terima: ["beda", "tidak"],
              opsi: ["Beda", "Sama"],
            },
          ],
          "Path berbeda: {0} origin. Skema HTTP: {1}. Subdomain api: {2}.",
          [
            "Origin hanya peduli skema, host, port. Path tidak dihitung.",
            "Path beda tetap sama. Skema beda dan subdomain beda berarti origin beda.",
          ],
          "Subdomain pun adalah origin yang berbeda di mata browser.",
          "Peta origin aplikasi koperasi dipahami tim pengembang."
        ),
        kode(
          "Tantangan: CORS yang terlalu longgar",
          "Perbaiki header CORS API simulasi ini yang mengizinkan semua origin membaca data dengan kredensial.",
          "header HTTP",
          "Access-Control-Allow-Origin: *\nAccess-Control-Allow-Credentials: true",
          [
            ["Origin dibatasi ke aplikasi resmi", "Access-Control-Allow-Origin:\\s*https://koperasi\\.id"],
            ["Tidak lagi mengizinkan semua origin", "^(?!.*Allow-Origin:\\s*\\*)[\\s\\S]*$"],
          ],
          "Access-Control-Allow-Origin: https://koperasi.id\nAccess-Control-Allow-Credentials: true\nVary: Origin",
          [
            "Ganti bintang dengan origin aplikasi resmi persis.",
            "Access-Control-Allow-Origin: https://koperasi.id",
          ],
          "CORS adalah pelonggaran SOP yang disengaja. Melonggarkan ke semua origin dengan kredensial membuka data anggota.",
          "CORS diperketat hanya ke origin aplikasi resmi koperasi."
        ),
      ],
      "Same-origin policy memisahkan origin di browser, CORS melonggarkannya secara terkendali.",
      [
        "Origin adalah skema, host, dan port",
        "Subdomain adalah origin berbeda",
        "CORS bintang dengan kredensial berbahaya",
      ]
    ),
  ],
  6: [
    // Shell
    sesi(
      "Hari pertama di terminal Linux",
      "Kamu admin baru server aplikasi UMKM di Malang. Atasan memintamu memeriksa isi folder aplikasi dan ruang disk yang tersisa, semua lewat terminal.",
      "Kamu bisa bergerak di shell dengan perintah dasar yang aman.",
      [
        term(
          "Lihat isi folder aplikasi",
          "Kamu berada di folder aplikasi. Jalankan perintah untuk melihat isi folder saat ini beserta detailnya.",
          "admin@server:/opt/aplikasi$ (lihat isi folder dengan detail)",
          ["^ls\\s+-[a-z]*l", "^ls\\s+-la\\b", "^ls\\s+-al\\b"],
          [
            "Perintah daftar isi folder adalah ls, opsi detailnya -l.",
            "Coba: ls -la",
          ],
          "ls -la menampilkan semua file termasuk yang tersembunyi, beserta izin dan pemiliknya.",
          "drwxr-xr-x 2 admin admin 4096 app\n-rw-r--r-- 1 admin admin 2048 config.yml\n-rw------- 1 admin admin  512 .env",
          [
            ["^dir\\b", "dir adalah perintah Windows. Di Linux pakai ls."],
            ["^cd\\b", "cd berpindah folder, bukan menampilkan isinya."],
          ]
        ),
        term(
          "Periksa ruang disk",
          "Jalankan perintah untuk melihat sisa ruang disk dalam format yang mudah dibaca manusia.",
          "admin@server:/opt/aplikasi$ (lihat ruang disk, format manusia)",
          ["^df\\s+-h\\b", "^df\\s+--human-readable"],
          [
            "Perintah ruang disk filesystem adalah df, opsi manusia -h.",
            "Coba: df -h",
          ],
          "df -h menunjukkan kapasitas, terpakai, dan sisa tiap filesystem dalam GB/MB.",
          "/dev/sda1  50G  38G  12G  76% /",
          [["^du\\b", "du menghitung ukuran folder, bukan sisa ruang filesystem."]]
        ),
        tandai(
          "Tantangan: baca hasil ls tadi",
          "Dari hasil ls -la di langkah pertama, tandai file yang paling sensitif dan harus dijaga izinnya.",
          ["File", "Izin", "Keterangan"],
          [
            ["app/", "drwxr-xr-x", "folder aplikasi"],
            ["config.yml", "-rw-r--r--", "konfigurasi umum"],
            [".env", "-rw-------", "berisi rahasia dan kunci API"],
          ],
          [2],
          [
            "File tersembunyi berawalan titik sering menyimpan rahasia.",
            ".env berisi kunci API dan izinnya 600, hanya pemilik yang bisa membaca. Itu yang sensitif.",
          ],
          "Mengenali file sensitif dari nama dan izinnya adalah insting admin yang penting.",
          "File .env ditandai sensitif, izin 600 terverifikasi benar."
        ),
      ],
      "Shell adalah alat kendali utama server Linux: ls, cd, df, dan membaca izin file.",
      [
        "ls -la melihat isi dan izin folder",
        "df -h memeriksa sisa disk",
        "File .env adalah rahasia, izinnya ketat",
      ]
    ),
    // Filesystem
    sesi(
      "Peta folder Linux",
      "Server aplikasi perusahaan di Semarang penuh dan aplikasi error. Kamu harus tahu folder mana untuk apa sebelum menghapus apa pun.",
      "Kamu bisa memetakan direktori standar Linux dan menemukan biang disk penuh dengan aman.",
      [
        isi(
          "Cocokkan folder dengan isinya",
          "Isi folder standar untuk tiap kebutuhan.",
          [
            {
              label: "Log sistem dan aplikasi",
              terima: ["/var/log", "var/log"],
              opsi: ["/var/log", "/etc", "/home"],
            },
            {
              label: "File konfigurasi sistem",
              terima: ["/etc", "etc"],
              opsi: ["/etc", "/tmp", "/usr"],
            },
            {
              label: "Folder pribadi pengguna",
              terima: ["/home", "home"],
              opsi: ["/home", "/var", "/boot"],
            },
          ],
          "Log di {0}, konfigurasi di {1}, pengguna di {2}.",
          [
            "Log itu variabel yang tumbuh, konfigurasi itu etc, pengguna itu home.",
            "/var/log, /etc, /home secara berurutan.",
          ],
          "Struktur folder Linux yang standar membuatmu cepat menemukan apa pun di server mana pun.",
          "Peta folder server dipahami: log, konfigurasi, dan home terpetakan."
        ),
        term(
          "Cari folder terbesar di /var",
          "Jalankan perintah untuk melihat ukuran tiap folder di /var, diurutkan dari yang terbesar.",
          "admin@server:~$ (ukuran folder /var, terbesar dulu)",
          ["^du\\s+-h.*\\/var.*sort", "^du\\s+-sh\\s+\\/var\\/\\*", "^ncdu\\s+\\/var"],
          [
            "du menghitung ukuran, sort mengurutkan.",
            "Coba: du -h /var | sort -hr | head",
          ],
          "du yang diurutkan menunjukkan folder mana yang memakan disk tanpa menebak.",
          "18G /var/log\n2.1G /var/lib\n340M /var/cache",
          [["^df\\b", "df menunjukkan sisa filesystem, bukan ukuran tiap folder."]]
        ),
        pilih(
          "Tantangan: disk penuh oleh log",
          "/var/log memakan 18G dan disk hampir penuh. Tindakan yang benar?",
          [
            [
              "Periksa log mana yang membengkak, atur rotasi log, arsipkan yang lama sesuai kebijakan",
              true,
              "Penyebabnya ditangani dan rotasi mencegah terulang. Bukti log lama tetap terjaga sesuai kebijakan.",
            ],
            [
              "Hapus semua isi /var/log sekarang juga",
              false,
              "Menghapus membabi buta menghilangkan bukti insiden dan bisa membuat layanan yang memegang file log tetap memenuhi disk.",
            ],
            [
              "Hapus folder /etc agar ada ruang",
              false,
              "Menghapus konfigurasi sistem akan merusak server. Itu bukan sumber masalahnya.",
            ],
          ],
          [
            "Tangani penyebab dan cegah terulang, jangan hapus membabi buta.",
            "Rotasi log adalah jawaban standarnya.",
          ],
          "Disk penuh oleh log diselesaikan dengan rotasi dan kebijakan arsip, bukan penghapusan panik.",
          "Rotasi log diatur, arsip lama dipindah, disk lega kembali."
        ),
      ],
      "Filesystem Linux terstruktur: /etc konfigurasi, /var/log log, /home pengguna.",
      [
        "Kenali folder standar sebelum menghapus",
        "du terurut menemukan pemakan disk",
        "Rotasi log mencegah disk penuh terulang",
      ]
    ),
    // Permission
    sesi(
      "Izin file yang terlalu terbuka",
      "Aplikasi web perusahaan di Depok gagal membaca file konfigurasi, dan developer mengusulkan chmod 777 agar cepat beres. Kamu admin yang harus memutuskan.",
      "Kamu bisa membaca izin Linux dan memberi izin seminimal yang dibutuhkan.",
      [
        isi(
          "Baca izin file",
          "File berizin -rw-r----- dimiliki admin:aplikasi. Isi siapa yang bisa apa.",
          [
            {
              label: "Pemilik (admin) bisa",
              terima: ["baca dan tulis", "baca tulis", "rw"],
              opsi: ["Baca dan tulis", "Baca saja", "Tidak bisa apa-apa"],
            },
            {
              label: "Pengguna lain di luar grup bisa",
              terima: ["tidak bisa apa-apa", "tidak ada akses", "tidak bisa"],
              opsi: ["Tidak bisa apa-apa", "Baca saja", "Baca dan tulis"],
            },
          ],
          "Pemilik: {0}. Grup aplikasi: baca saja. Lainnya: {1}.",
          [
            "Tiga kelompok izin: pemilik, grup, lainnya. r baca, w tulis, x eksekusi.",
            "rw- untuk pemilik berarti baca tulis. --- untuk lainnya berarti tanpa akses.",
          ],
          "Membaca izin adalah keterampilan harian admin Linux.",
          "Izin file terbaca: pemilik baca-tulis, grup baca, lainnya tanpa akses."
        ),
        pilih(
          "Tolak chmod 777",
          "Developer meminta chmod 777 pada folder aplikasi. Keputusanmu?",
          [
            [
              "Menolak dan memberi izin tepat: pemilik aplikasi yang menulis, grup membaca, lainnya tanpa akses",
              true,
              "Aplikasi jalan, dan pengguna lain di server tidak bisa mengubah file aplikasi.",
            ],
            [
              "Setuju agar cepat, nanti diperbaiki",
              false,
              "777 berarti siapa pun bisa mengubah file aplikasi, termasuk akun yang terkompromi. Nanti sering tidak pernah datang.",
            ],
            [
              "Matikan aplikasi sampai developer pulang",
              false,
              "Terlalu ekstrem. Izin yang tepat menyelesaikan masalah tanpa menghentikan layanan.",
            ],
          ],
          [
            "777 memberi baca, tulis, eksekusi ke semua orang.",
            "Beri izin seminimal yang dibutuhkan aplikasi.",
          ],
          "Least privilege berlaku juga untuk izin file.",
          "Izin folder diatur 750 dengan pemilik aplikasi, layanan jalan tanpa 777."
        ),
        term(
          "Tantangan: perketat file rahasia",
          "File .env berisi kunci API dan izinnya masih 644. Jalankan perintah untuk mengubahnya menjadi hanya pemilik yang bisa baca-tulis.",
          "admin@server:/opt/aplikasi$ (ubah izin .env menjadi 600)",
          ["^chmod\\s+600\\s+\\.env\\b", "^chmod\\s+u=rw,go=\\s+\\.env\\b"],
          [
            "Perintah ubah izin adalah chmod diikuti angka oktal.",
            "Coba: chmod 600 .env",
          ],
          "600 berarti pemilik baca-tulis, grup dan lainnya tanpa akses. Standar untuk file rahasia.",
          "admin@server:/opt/aplikasi$ ls -l .env\n-rw------- 1 admin admin 512 .env",
          [
            ["^chmod\\s+777", "777 justru membuka file rahasia ke semua orang. Kebalikannya."],
            ["^chown", "chown mengubah pemilik, bukan izin. Yang diminta izin 600."],
          ]
        ),
      ],
      "Izin Linux mengatur siapa bisa membaca, menulis, dan mengeksekusi. Beri seminimal yang dibutuhkan.",
      [
        "rwx untuk pemilik, grup, lainnya",
        "777 hampir selalu jawaban yang salah",
        "File rahasia berizin 600",
      ]
    ),
    // Process
    sesi(
      "Proses misterius memakan CPU",
      "Server aplikasi perusahaan di Bekasi tiba-tiba lambat. CPU 100 persen padahal jam sepi. Kamu memeriksa proses yang berjalan.",
      "Kamu bisa menemukan proses bermasalah dan menanganinya dengan aman.",
      [
        term(
          "Lihat proses teratas",
          "Jalankan perintah untuk melihat proses yang paling banyak memakai CPU saat ini.",
          "admin@server:~$ (lihat proses, urut CPU terbesar)",
          ["^top\\b", "^htop\\b", "^ps\\s+aux.*sort", "^ps\\s+-eo.*%cpu"],
          [
            "Alat klasik pemantau proses adalah top.",
            "Coba: top",
          ],
          "top menunjukkan proses hidup beserta pemakaian CPU dan memorinya secara real-time.",
          "PID USER  %CPU %MEM COMMAND\n4821 www-data 98.0 12.0 penambang\n1204 mysql    3.0  20.0 mysqld\n 980 admin    1.0   2.0 sshd",
          [["^ls\\b", "ls melihat file, bukan proses."]]
        ),
        tandai(
          "Identifikasi proses mencurigakan",
          "Dari hasil top di atas, tandai proses yang mencurigakan.",
          ["PID", "Pengguna", "CPU", "Perintah"],
          [
            ["4821", "www-data", "98%", "penambang"],
            ["1204", "mysql", "3%", "mysqld"],
            ["980", "admin", "1%", "sshd"],
          ],
          [0],
          [
            "Proses atas nama pengguna web yang memakan hampir semua CPU dengan nama asing.",
            "penambang berjalan sebagai www-data dengan CPU 98 persen: penambang kripto hasil kompromi aplikasi web.",
          ],
          "Proses asing ber-CPU penuh atas nama pengguna layanan adalah tanda klasik kompromi.",
          "Proses penambang ditandai sebagai insiden keamanan, bukan sekadar lambat."
        ),
        urut(
          "Tantangan: tangani proses jahat",
          "Susun urutan penanganan proses penambang ini.",
          [
            "Catat detail proses: PID, pengguna, perintah, koneksi jaringannya",
            "Isolasi server dari jaringan publik bila eksfiltrasi dicurigai",
            "Hentikan proses dan temukan celah masuknya di aplikasi web",
            "Tambal celah, ganti kredensial terkait, pantau agar tidak kembali",
          ],
          [
            "Bukti dulu sebelum membunuh proses, akar masalah sebelum selesai.",
            "Catat, isolasi, hentikan dan cari celah, tambal dan pantau.",
          ],
          "Membunuh proses tanpa menutup celah hanya memberi jeda sebelum ia kembali.",
          "Penambang dihentikan, celah aplikasi ditambal, kredensial diganti, pemantauan aktif."
        ),
      ],
      "Proses adalah program yang hidup. top dan ps adalah mata admin untuk melihatnya.",
      [
        "top menunjukkan pemakai CPU terbesar",
        "Proses asing atas nama layanan adalah tanda kompromi",
        "Tutup celah masuknya, bukan hanya bunuh prosesnya",
      ]
    ),
    // Package
    sesi(
      "Memasang dan memperbarui perangkat lunak",
      "Server Ubuntu perusahaan di Palembang butuh nginx terpasang dan semua paket diperbarui karena ada celah keamanan yang diumumkan.",
      "Kamu bisa mengelola paket dengan manajer paket secara aman.",
      [
        urut(
          "Urutkan pemasangan yang benar",
          "Susun urutan memasang nginx di Ubuntu dengan benar.",
          [
            "Perbarui daftar paket dari repositori",
            "Pasang paket nginx",
            "Aktifkan dan jalankan layanan nginx",
            "Verifikasi nginx melayani halaman",
          ],
          [
            "Daftar paket segar dulu, baru pasang.",
            "apt update, apt install, systemctl enable --now, verifikasi.",
          ],
          "Manajer paket memastikan perangkat lunak berasal dari repositori resmi dan dependensinya terpenuhi.",
          "nginx terpasang dari repositori resmi dan melayani halaman."
        ),
        term(
          "Perbarui semua paket",
          "Jalankan perintah untuk memperbarui daftar paket lalu meningkatkan semua paket yang terpasang.",
          "admin@server:~$ (update daftar paket dan upgrade semua)",
          ["^sudo\\s+apt\\s+update\\s*&&\\s*sudo\\s+apt\\s+(upgrade|full-upgrade)", "^sudo\\s+apt-get\\s+update\\s*&&\\s*sudo\\s+apt-get\\s+upgrade"],
          [
            "Dua perintah apt digabung &&, diawali sudo.",
            "Coba: sudo apt update && sudo apt upgrade",
          ],
          "Update menyegarkan daftar, upgrade memasang versi terbaru termasuk tambalan keamanan.",
          "12 paket ditingkatkan, termasuk openssl dengan tambalan keamanan.",
          [
            ["^apt\\s+install", "Itu memasang paket baru, bukan memperbarui yang terpasang."],
          ]
        ),
        pilih(
          "Tantangan: skrip instalasi dari internet",
          "Vendor menyuruh menjalankan curl dari situsnya langsung di-pipe ke bash sebagai root. Sikapmu?",
          [
            [
              "Unduh dulu, periksa isinya, verifikasi sumbernya, baru jalankan dengan sadar",
              true,
              "Benar. Skrip yang belum dibaca tidak boleh berjalan sebagai root.",
            ],
            [
              "Jalankan saja, vendor besar pasti aman",
              false,
              "Situs vendor bisa diretas dan skrip bisa berubah. Root tidak diberikan ke kode yang belum diperiksa.",
            ],
            [
              "Jalankan sebagai pengguna biasa tanpa memeriksa",
              false,
              "Tetap menjalankan kode asing yang belum diperiksa, hanya dampaknya sedikit lebih kecil.",
            ],
          ],
          [
            "Kode yang berjalan sebagai root menguasai seluruh server.",
            "Periksa dulu, verifikasi sumber, baru jalankan.",
          ],
          "Rantai pasok perangkat lunak adalah permukaan serangan nyata.",
          "Skrip vendor diperiksa isinya sebelum dijalankan, sumbernya terverifikasi."
        ),
      ],
      "Manajer paket adalah jalur resmi memasang dan menambal perangkat lunak Linux.",
      [
        "apt update sebelum install dan upgrade",
        "Tambalan keamanan datang lewat upgrade rutin",
        "Jangan pipe skrip asing langsung ke root",
      ]
    ),
    // Service
    sesi(
      "Layanan yang harus hidup sendiri",
      "Aplikasi perusahaan di Makassar mati setiap server restart karena layanannya tidak diatur menyala otomatis. Kamu memperbaikinya dengan systemd.",
      "Kamu bisa mengelola layanan systemd: status, mulai, dan menyala otomatis.",
      [
        term(
          "Periksa status layanan",
          "Jalankan perintah untuk melihat status layanan aplikasi bernama aplikasi.",
          "admin@server:~$ (status layanan aplikasi)",
          ["^systemctl\\s+status\\s+aplikasi\\b"],
          [
            "Pengelola layanan modern adalah systemctl.",
            "Coba: systemctl status aplikasi",
          ],
          "systemctl status menunjukkan layanan hidup atau mati, sejak kapan, dan log terakhirnya.",
          "aplikasi.service - Aplikasi Perusahaan\n   Active: inactive (dead)\n   Loaded: loaded; disabled",
          [["^service\\s+", "Perintah lama. Server ini memakai systemd: systemctl."]]
        ),
        term(
          "Nyalakan dan aktifkan otomatis",
          "Jalankan perintah untuk menyalakan layanan aplikasi sekarang sekaligus mengaktifkannya saat boot.",
          "admin@server:~$ (nyalakan aplikasi sekarang dan saat boot)",
          ["^sudo\\s+systemctl\\s+enable\\s+--now\\s+aplikasi\\b", "^sudo\\s+systemctl\\s+enable\\s+aplikasi\\s*&&\\s*sudo\\s+systemctl\\s+start\\s+aplikasi"],
          [
            "enable untuk boot, --now untuk langsung menyalakan.",
            "Coba: sudo systemctl enable --now aplikasi",
          ],
          "enable mendaftarkan layanan ke urutan boot, --now menyalakannya saat itu juga.",
          "Created symlink aplikasi.service. Active: active (running)",
          [
            ["^sudo\\s+systemctl\\s+start\\s+aplikasi$", "start hanya menyalakan sekarang, tidak saat boot berikutnya. Tambahkan enable --now."],
          ]
        ),
        tandai(
          "Tantangan: baca log layanan yang gagal",
          "Layanan lain gagal menyala. Tandai baris log yang menunjukkan akar masalahnya.",
          ["Baris log", "Keterangan"],
          [
            ["aplikasi.service: Started", "layanan mulai"],
            ["bind: address already in use port 8080", "port sudah dipakai proses lain"],
            ["aplikasi.service: Main process exited code=1", "proses keluar dengan error"],
            ["Reached target multi-user", "boot selesai"],
          ],
          [1],
          [
            "Cari baris yang menyebut penyebab, bukan akibat.",
            "Port 8080 sudah dipakai proses lain adalah akar masalahnya.",
          ],
          "Log layanan menunjukkan sebab, bukan hanya gejala gagal menyala.",
          "Akar masalah ditemukan: port 8080 bentrok dengan proses lama."
        ),
      ],
      "systemd mengelola layanan: status, start, enable untuk boot, dan log lewat journal.",
      [
        "systemctl status melihat keadaan layanan",
        "enable --now menyalakan sekarang dan saat boot",
        "Log menunjukkan akar masalah layanan gagal",
      ]
    ),
    // User
    sesi(
      "Pengguna dan grup di server bersama",
      "Server tim pengembang di Yogyakarta dipakai 8 orang. Semua berbagi satu akun admin dan passwordnya ditempel di dinding. Kamu menertibkannya.",
      "Kamu bisa mengelola pengguna dan grup dengan prinsip akun pribadi dan hak minimal.",
      [
        pilih(
          "Perbaiki kebiasaan akun bersama",
          "Langkah pertama yang benar untuk server tim ini?",
          [
            [
              "Buat akun pribadi tiap anggota, beri sudo hanya yang butuh, matikan login akun bersama",
              true,
              "Setiap tindakan kini tercatat atas nama orangnya, dan akses bisa dicabut per orang.",
            ],
            [
              "Ganti password bersama tiap bulan dan tempel yang baru",
              false,
              "Akun bersama tetap tidak bisa diaudit siapa melakukan apa, seberapa sering pun diganti.",
            ],
            [
              "Biarkan, tim kecil saling percaya",
              false,
              "Kepercayaan tidak menggantikan audit. Satu password bocor menguasai server untuk semua.",
            ],
          ],
          [
            "Masalah akun bersama adalah tidak ada akuntabilitas.",
            "Akun pribadi plus sudo terbatas adalah standarnya.",
          ],
          "Akun pribadi membuat audit mungkin dan pencabutan akses menjadi per orang.",
          "8 akun pribadi dibuat, sudo terbatas, akun bersama dimatikan."
        ),
        term(
          "Buat pengguna baru",
          "Jalankan perintah untuk membuat pengguna baru bernama sari beserta folder home-nya.",
          "admin@server:~$ (buat pengguna sari dengan home)",
          ["^sudo\\s+useradd\\s+-m\\s+sari\\b", "^sudo\\s+adduser\\s+sari\\b"],
          [
            "Perintahnya useradd, opsi -m membuat folder home.",
            "Coba: sudo useradd -m sari",
          ],
          "useradd -m membuat akun beserta folder home dan pengaturan dasarnya.",
          "Pengguna sari dibuat, home di /home/sari.",
          [["^useradd\\s+sari$", "Tanpa sudo perintah ini ditolak, dan tanpa -m tidak ada folder home."]]
        ),
        tandai(
          "Tantangan: audit akun di server",
          "Tandai baris akun yang harus segera ditindaklanjuti.",
          ["Akun", "Keterangan"],
          [
            ["sari", "aktif, login kemarin"],
            ["budi", "keluar perusahaan 2 bulan lalu, akun masih aktif"],
            ["root", "login SSH langsung dengan password diizinkan"],
            ["deploy", "akun layanan, hanya kunci SSH, tanpa password"],
            ["tamu", "password tamu123, anggota grup sudo"],
          ],
          [1, 2, 4],
          [
            "Cari akun mantan karyawan, root yang terbuka, dan password lemah berkuasa besar.",
            "Akun budi, root SSH password, dan tamu sudo berpassword lemah adalah tiga masalahnya.",
          ],
          "Audit akun berkala menemukan pintu yang ditinggalkan pemiliknya.",
          "3 akun bermasalah ditindaklanjuti: budi dimatikan, root SSH ditutup, tamu dicabut sudo-nya."
        ),
      ],
      "Pengguna dan grup adalah fondasi kendali akses Linux: akun pribadi, sudo terbatas, audit berkala.",
      [
        "Akun bersama menghancurkan akuntabilitas",
        "useradd -m membuat pengguna dengan home",
        "Akun mantan karyawan segera dimatikan",
      ]
    ),
    // Log
    sesi(
      "Membaca log saat ada yang aneh",
      "Aplikasi perusahaan di Surabaya error sejak semalam. Kamu membuka log untuk menemukan apa yang terjadi, bukan menebak.",
      "Kamu bisa membaca dan menyaring log Linux untuk menemukan kejadian penting.",
      [
        term(
          "Ikuti log aplikasi secara langsung",
          "Jalankan perintah untuk mengikuti log layanan aplikasi secara real-time.",
          "admin@server:~$ (ikuti log layanan aplikasi)",
          ["^journalctl\\s+-u\\s+aplikasi\\s+-f\\b", "^journalctl\\s+-fu\\s+aplikasi\\b", "^tail\\s+-f\\s+\\/var\\/log\\/"],
          [
            "Log systemd dibaca journalctl, -u untuk unit, -f untuk mengikuti.",
            "Coba: journalctl -u aplikasi -f",
          ],
          "journalctl -u memilih layanan, -f mengikuti baris baru seperti tail -f.",
          "23:14:02 aplikasi: ERROR database connection refused\n23:14:07 aplikasi: retrying...",
          [["^cat\\s+", "cat menumpahkan seluruh file. Ikuti log layanan dengan journalctl -f."]]
        ),
        tandai(
          "Temukan kejadian penting di log autentikasi",
          "Tandai baris yang menunjukkan percobaan masuk yang berbahaya.",
          ["Baris log", "Keterangan"],
          [
            ["Accepted publickey for sari", "login sah dengan kunci"],
            ["Failed password for root from 45.90.1.7 port 51234", "percobaan root dari luar"],
            ["Failed password for root from 45.90.1.7 port 51235", "percobaan beruntun"],
            ["session opened for user deploy", "sesi layanan normal"],
            ["Failed password for admin from 45.90.1.7 port 51236", "tebakan akun lain"],
          ],
          [1, 2, 4],
          [
            "Kegagalan beruntun dari satu alamat luar adalah pola brute force.",
            "Tiga Failed password dari 45.90.1.7 adalah percobaan berbahaya.",
          ],
          "Log autentikasi adalah saksi pertama serangan brute force.",
          "Brute force dari 45.90.1.7 teridentifikasi dari log autentikasi."
        ),
        pilih(
          "Tantangan: tanggapi brute force SSH",
          "Alamat 45.90.1.7 terus menebak password SSH. Tanggapan berlapis yang benar?",
          [
            [
              "Matikan login password SSH, wajibkan kunci, batasi sumber, dan pasang fail2ban",
              true,
              "Tebakan password tidak lagi punya sasaran, dan alamat penyerang diblokir otomatis.",
            ],
            [
              "Ganti password root menjadi lebih panjang saja",
              false,
              "Password panjang membantu, tetapi pintu tebakan tetap terbuka untuk dicoba selamanya.",
            ],
            [
              "Matikan pencatatan log agar tidak penuh",
              false,
              "Mematikan log membutakan diri sendiri, serangan tetap berjalan tanpa saksi.",
            ],
          ],
          [
            "Tutup metode yang ditebak, batasi siapa yang bisa mencoba.",
            "Kunci SSH, pembatasan sumber, dan fail2ban adalah lapisannya.",
          ],
          "Log yang dibaca dan ditindaklanjuti mengubah serangan menjadi perbaikan.",
          "SSH kini hanya kunci dari jaringan tepercaya, fail2ban aktif."
        ),
      ],
      "Log adalah saksi kejadian di server. journalctl dan penyaringan pola adalah alat bacanya.",
      [
        "journalctl -u layanan -f mengikuti log",
        "Failed password beruntun adalah brute force",
        "Tindak lanjuti log dengan perbaikan berlapis",
      ]
    ),
  ],
}
