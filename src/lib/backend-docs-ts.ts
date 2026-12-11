/* Dokumentasi lengkap jalur TypeScript (Fase BE-DOK-1):
   TypeScript dari Nol, Node.js Dasar, NestJS dari Nol. Urutan array
   sama dengan urutan lesson di backend-data.ts dan backend-be2.ts.
   Materi parafrase original Bahasa Indonesia, grounded ke
   typescriptlang.org, MDN, nodejs.org, dan docs.nestjs.com. */
import type { BeDocs } from "./backend-data"

export const DOCS_TS: Record<string, BeDocs[]> = {
  "typescript-dari-nol": [
    {
      definisi:
        "TypeScript adalah JavaScript dengan tipe statis yang diperiksa saat compile, lalu dihapus menjadi JavaScript biasa. Variabel dideklarasikan dengan const untuk nilai yang tidak diganti dan let untuk yang berubah; tipe bisa ditulis eksplisit atau disimpulkan dari nilai awal. Tipe dasarnya string, number, boolean, null, dan undefined.",
      sintaks: {
        lang: "typescript",
        code: `const nama: string = "Kopi Arabika";
const harga = 85000;        // number, disimpulkan
let stok: number = 12;
stok = stok - 1;
const aktif: boolean = true;
const diskon: number | null = null;`,
      },
      tabel: {
        judul: "Tipe dasar dan deklarasi",
        kolom: ["Tipe / kata kunci", "Contoh", "Catatan"],
        baris: [
          ["string", "\"Kopi\", \`harga \${harga}\`", "Template literal dengan backtick menyisipkan ekspresi."],
          ["number", "85000, 3.14, NaN, Infinity", "Satu tipe untuk bulat dan desimal, double 64-bit."],
          ["boolean", "true, false", "Hasil perbandingan dan logika."],
          ["null / undefined", "null, undefined", "null kosong disengaja, undefined belum ada nilai."],
          ["const", "const harga = 85000", "Ikatan tidak bisa diganti; isi object/array masih bisa berubah."],
          ["let", "let stok = 12", "Boleh diganti, tipe tetap."],
          ["any", "let x: any", "Mematikan pemeriksaan tipe. Hindari; pakai unknown untuk nilai tak dikenal."],
          ["unknown", "let x: unknown", "Harus diperiksa tipenya sebelum dipakai. Pengganti any yang aman."],
        ],
      },
      hasil:
        "Compiler menolak penugasan tipe yang salah sebelum program jalan, misalnya harga = \"mahal\". Hasil compile adalah JavaScript tanpa anotasi tipe.",
      contoh: {
        lang: "typescript",
        code: `const nama = "Teh Melati";
const harga = 25000;
let stok = 30;
stok -= 2;
console.log(\`\${nama}: Rp\${harga}, stok \${stok}\`);`,
        output: `Teh Melati: Rp25000, stok 28`,
      },
      error: [
        ["Type 'string' is not assignable to type 'number'", "Nilai string masuk variabel number. Periksa sumber datanya, konversi dengan Number(...) bila memang teks angka."],
        ["Cannot assign to 'harga' because it is a constant", "const diganti nilainya. Pakai let bila memang berubah."],
        ["Variable 'stok' is used before being assigned", "let bertipe tanpa nilai awal dipakai. Beri nilai awal atau periksa undefined."],
      ],
      catatan: [
        "Biarkan compiler menyimpulkan tipe dari nilai awal; tulis anotasi saat tidak ada nilai awal atau untuk kejelasan API.",
        "var sudah usang; pakai const secara default, let bila perlu berubah.",
        "strict mode (strict: true di tsconfig) menyalakan pemeriksaan terpenting, termasuk null. Selalu aktifkan.",
      ],
      refs: [
        ["TypeScript Handbook, Everyday Types", "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"],
      ],
    },
    {
      definisi:
        "Function bertipe menyatakan tipe tiap parameter dan nilai baliknya, sehingga panggilan yang salah ketahuan saat compile. Parameter bisa opsional (?), punya nilai default, atau variadic (...rest). Arrow function adalah bentuk ringkas yang umum untuk callback. void berarti tidak mengembalikan nilai.",
      sintaks: {
        lang: "typescript",
        code: `function totalHarga(harga: number, jumlah: number): number {
  return harga * jumlah;
}

function sapa(nama: string, gelar = "Kak"): string {
  return \`Halo, \${gelar} \${nama}\`;
}

const diskon = (harga: number, persen?: number): number =>
  persen ? harga - (harga * persen) / 100 : harga;

function jumlahkan(...angka: number[]): number {
  return angka.reduce((a, b) => a + b, 0);
}`,
      },
      tabel: {
        judul: "Bentuk parameter dan nilai balik",
        kolom: ["Bentuk", "Contoh", "Arti"],
        baris: [
          ["Parameter bertipe", "harga: number", "Wajib, tipe diperiksa di setiap panggilan."],
          ["Nilai balik", "): number", "Semua jalur return harus number."],
          ["void", "): void", "Tidak mengembalikan nilai, misalnya mencetak log."],
          ["Opsional", "persen?: number", "Boleh tidak dikirim, nilainya undefined. Letakkan di akhir."],
          ["Default", "gelar = \"Kak\"", "Dipakai bila argumen tidak dikirim atau undefined."],
          ["Rest", "...angka: number[]", "Kumpulkan argumen sisa menjadi array."],
          ["Tipe function", "type Operasi = (a: number, b: number) => number", "Function sebagai nilai bertipe, untuk callback."],
          ["Promise<T>", "async (): Promise<Produk>", "Nilai balik function async."],
        ],
      },
      hasil:
        "Panggilan dengan argumen kurang, berlebih, atau salah tipe ditolak compiler dengan pesan yang menunjuk posisinya.",
      contoh: {
        lang: "typescript",
        code: `function totalHarga(harga: number, jumlah: number): number {
  return harga * jumlah;
}
console.log(totalHarga(85000, 2));
console.log(totalHarga(25000, 3));`,
        output: `170000
75000`,
      },
      error: [
        ["Expected 2 arguments, but got 1", "Argumen wajib kurang. Kirim lengkap, atau jadikan parameter opsional/default."],
        ["Argument of type 'string' is not assignable to parameter of type 'number'", "Urutan atau tipe argumen salah. Periksa tanda tangan function-nya."],
        ["Function lacks ending return statement", "Ada jalur tanpa return padahal tipe balik bukan void."],
      ],
      catatan: [
        "Anotasikan parameter dan nilai balik function yang diekspor; di dalam function biarkan penyimpulan bekerja.",
        "Object parameter lebih terbaca daripada banyak parameter sejenis yang mudah tertukar urutannya.",
        "Arrow function tidak punya this sendiri; untuk method class pakai bentuk method biasa.",
      ],
      refs: [
        ["TypeScript Handbook, More on Functions", "https://www.typescriptlang.org/docs/handbook/2/functions.html"],
      ],
    },
    {
      definisi:
        "Array TypeScript bertipe elemen tetap, ditulis T[] atau Array<T>. Method transformasi seperti map, filter, dan reduce menghasilkan array atau nilai baru tanpa mengubah aslinya, pola utama mengolah daftar produk, pesanan, dan hasil query. Method mutasi seperti push dan sort mengubah array di tempat.",
      sintaks: {
        lang: "typescript",
        code: `const harga: number[] = [85000, 25000, 18000];
const namaProduk: string[] = ["Kopi", "Teh", "Gula"];

const denganPajak = harga.map((h) => Math.round(h * 1.11));
const mahal = harga.filter((h) => h >= 50000);
const total = harga.reduce((a, b) => a + b, 0);`,
      },
      tabel: {
        judul: "Method array penting",
        kolom: ["Method", "Hasil", "Mengubah asli?"],
        baris: [
          ["map(fn)", "Array baru, tiap elemen ditransformasi", "Tidak"],
          ["filter(fn)", "Array baru berisi elemen yang lolos uji", "Tidak"],
          ["reduce(fn, awal)", "Satu nilai akumulasi: total, gabungan", "Tidak"],
          ["find(fn)", "Elemen pertama yang cocok atau undefined", "Tidak"],
          ["some(fn) / every(fn)", "Boolean: ada yang cocok / semua cocok", "Tidak"],
          ["includes(x) / indexOf(x)", "Ada tidaknya / posisi elemen", "Tidak"],
          ["slice(a, b)", "Salinan sebagian array", "Tidak"],
          ["push(x) / pop()", "Tambah di akhir / ambil dari akhir", "Ya"],
          ["sort(compareFn)", "Urutkan di tempat", "Ya. Untuk angka wajib compareFn (a, b) => a - b."],
          ["join(\", \")", "Gabung jadi string", "Tidak"],
          ["length", "Jumlah elemen", "Properti, bukan method."],
        ],
      },
      hasil:
        "Rantai map-filter-reduce mengolah daftar secara deklaratif: nyatakan hasil yang diinginkan, bukan langkah indeksnya.",
      contoh: {
        lang: "typescript",
        code: `interface Produk { nama: string; harga: number; stok: number }
const produk: Produk[] = [
  { nama: "Kopi", harga: 85000, stok: 12 },
  { nama: "Teh", harga: 25000, stok: 0 },
  { nama: "Gula", harga: 18000, stok: 50 },
];
const tersedia = produk.filter((p) => p.stok > 0);
const nilai = tersedia.reduce((a, p) => a + p.harga * p.stok, 0);
console.log(tersedia.map((p) => p.nama));
console.log(nilai);`,
        output: `[ 'Kopi', 'Gula' ]
1920000`,
      },
      error: [
        ["sort angka menghasilkan urutan aneh: 100 sebelum 25", "sort default membandingkan sebagai string. Beri (a, b) => a - b."],
        ["Property 'harga' does not exist on type 'never[]'", "Array kosong tanpa anotasi disimpulkan never[]. Tulis const produk: Produk[] = []."],
        ["Mengubah array asli tanpa sengaja lewat sort/reverse", "Salin dulu: [...arr].sort(...) atau arr.toSorted() di runtime modern."],
      ],
      catatan: [
        "Akses indeks bisa undefined di luar jangkauan; noUncheckedIndexedAccess membuat compiler mengingatkan.",
        "Tuple [string, number] adalah array panjang tetap bertipe per posisi, misalnya pasangan kunci-nilai.",
        "readonly number[] melarang mutasi lewat referensi itu, berguna untuk parameter function.",
      ],
      refs: [
        ["MDN, Array", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array"],
        ["TypeScript Handbook, Everyday Types", "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"],
      ],
    },
    {
      definisi:
        "Interface memberi nama pada bentuk object: field apa saja, tipenya, mana yang opsional dan mana yang readonly. TypeScript bersifat struktural: object cocok bila bentuknya cocok, tanpa perlu deklarasi implements. Interface adalah kontrak data utama antara lapisan aplikasi dan response API.",
      sintaks: {
        lang: "typescript",
        code: `interface Produk {
  readonly id: number;
  nama: string;
  harga: number;
  diskon?: number;
  penjual: { id: number; nama: string };
}

const kopi: Produk = {
  id: 42,
  nama: "Kopi Arabika",
  harga: 85000,
  penjual: { id: 7, nama: "Toko Berkah" },
};`,
      },
      tabel: {
        judul: "Elemen interface dan object",
        kolom: ["Elemen", "Bentuk", "Arti"],
        baris: [
          ["Field wajib", "nama: string", "Object tanpa field ini ditolak."],
          ["Field opsional", "diskon?: number", "Boleh tidak ada; saat dibaca tipenya number | undefined."],
          ["readonly", "readonly id: number", "Tidak bisa diganti setelah object dibuat."],
          ["Object bersarang", "penjual: { id: number }", "Bentuk di dalam bentuk; beri interface sendiri bila dipakai ulang."],
          ["extends", "interface Admin extends Pengguna { level: number }", "Mewarisi field interface lain."],
          ["Index signature", "[kunci: string]: number", "Object kamus dengan kunci bebas."],
          ["type alias", "type Produk = { nama: string }", "Alternatif interface; bisa juga untuk union dan tuple."],
        ],
      },
      hasil:
        "Object literal diperiksa kelengkapan dan tipe field-nya saat compile. Kelebihan field pada literal segar juga ditolak, menangkap salah ketik nama field.",
      contoh: {
        lang: "typescript",
        code: `interface Pengguna {
  id: number;
  nama: string;
  email: string;
}
const budi: Pengguna = { id: 1, nama: "Budi", email: "budi@contoh.id" };
console.log(\`\${budi.nama} <\${budi.email}>\`);`,
        output: `Budi <budi@contoh.id>`,
      },
      error: [
        ["Property 'harga' is missing in type ... but required in type 'Produk'", "Field wajib belum diisi. Lengkapi, atau tandai opsional bila memang boleh kosong."],
        ["Object literal may only specify known properties", "Ada field yang tidak dikenal interface, sering salah ketik. Perbaiki namanya."],
        ["Cannot assign to 'id' because it is a read-only property", "Field readonly diganti. Buat object baru dengan nilai baru."],
      ],
      catatan: [
        "Interface hanya ada saat compile; data dari jaringan tetap harus divalidasi runtime, misalnya dengan DTO NestJS.",
        "Pilih interface untuk bentuk object, type untuk union, tuple, dan alias lain. Konsisten di satu proyek.",
        "Utility types Partial<T>, Pick<T, K>, Omit<T, K> menurunkan varian tanpa menulis ulang.",
      ],
      refs: [
        ["TypeScript Handbook, Object Types", "https://www.typescriptlang.org/docs/handbook/2/objects.html"],
        ["TypeScript Handbook, Everyday Types", "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"],
      ],
    },
    {
      definisi:
        "Union type berarti nilai boleh salah satu dari beberapa tipe, ditulis dengan |. Literal type membatasi ke nilai persis, misalnya status pesanan hanya empat string tertentu. Gabungannya menggantikan enum string yang longgar: typo status ketahuan compiler, dan switch atas union bisa diperiksa kelengkapannya.",
      sintaks: {
        lang: "typescript",
        code: `type StatusPesanan = "baru" | "dibayar" | "dikirim" | "selesai";
type Id = number | string;

function labelStatus(status: StatusPesanan): string {
  switch (status) {
    case "baru": return "Menunggu pembayaran";
    case "dibayar": return "Siap dikirim";
    case "dikirim": return "Dalam perjalanan";
    case "selesai": return "Selesai";
  }
}`,
      },
      tabel: {
        judul: "Union, literal, dan penyempitan tipe",
        kolom: ["Bentuk", "Contoh", "Arti"],
        baris: [
          ["Union tipe", "string | number", "Salah satu dari keduanya."],
          ["Literal string", "\"baru\" | \"dibayar\"", "Hanya nilai persis itu."],
          ["Literal number/boolean", "1 | 2 | 3, true", "Juga sah sebagai tipe."],
          ["typeof narrowing", "if (typeof x === \"string\")", "Di dalam blok, x menyempit jadi string."],
          ["in narrowing", "if (\"harga\" in x)", "Membedakan anggota union object dari field-nya."],
          ["Discriminated union", "{ jenis: \"sukses\", data } | { jenis: \"gagal\", error }", "Field pembeda membuat switch aman dan lengkap."],
          ["never", "const _cek: never = status", "Trik memastikan switch menangani semua anggota."],
        ],
      },
      hasil:
        "Status tidak sah tidak bisa masuk program. Menambah anggota union baru membuat compiler menunjuk semua switch yang belum menanganinya.",
      contoh: {
        lang: "typescript",
        code: `type Peran = "admin" | "editor" | "tamu";
function bolehEdit(peran: Peran): boolean {
  return peran === "admin" || peran === "editor";
}
console.log(bolehEdit("editor"));
console.log(bolehEdit("tamu"));`,
        output: `true
false`,
      },
      error: [
        ["Argument of type '\"dibayarr\"' is not assignable to parameter of type 'StatusPesanan'", "Typo literal tertangkap. Perbaiki ejaannya."],
        ["Property 'toUpperCase' does not exist on type 'string | number'", "Method hanya ada di satu anggota union. Sempitkan dulu dengan typeof."],
        ["Data JSON langsung dianggap union", "Compiler percaya, runtime tidak. Validasi nilai dari luar sebelum mengklaim tipenya."],
      ],
      catatan: [
        "Union literal lebih ringan daripada enum dan menghasilkan JavaScript polos.",
        "as const membekukan object/array menjadi literal readonly, sumber union dari daftar nilai.",
        "Discriminated union adalah pola hasil operasi yang aman: sukses membawa data, gagal membawa error.",
      ],
      refs: [
        ["TypeScript Handbook, Everyday Types", "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"],
      ],
    },
    {
      definisi:
        "Operasi jaringan dan berkas tidak selesai seketika; Promise mewakili nilai yang akan datang. async/await menulis alur asinkron seperti kode berurutan: await menunggu Promise selesai, try/catch menangkap kegagalannya. Function async selalu mengembalikan Promise.",
      sintaks: {
        lang: "typescript",
        code: `async function ambilProduk(id: number): Promise<Produk> {
  const res = await fetch(\`https://api.toko.id/produk/\${id}\`);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return (await res.json()) as Produk;
}

try {
  const produk = await ambilProduk(42);
  console.log(produk.nama);
} catch (err) {
  console.error("gagal mengambil produk", err);
}`,
      },
      tabel: {
        judul: "Promise dan async/await",
        kolom: ["Elemen", "Bentuk", "Arti"],
        baris: [
          ["Promise<T>", "Promise<Produk>", "Nilai Produk yang akan datang, atau kegagalan."],
          ["async function", "async () => { ... }", "Selalu mengembalikan Promise; throw menjadi penolakan."],
          ["await", "const x = await janji", "Tunggu selesai; hanya di dalam async atau top-level module."],
          ["try/catch", "try { await ... } catch (err) {}", "Menangkap penolakan Promise dan throw."],
          ["Promise.all([...])", "Jalankan bersamaan, tunggu semua", "Gagal bila satu gagal. Untuk panggilan bebas yang sejajar."],
          ["Promise.allSettled([...])", "Tunggu semua, laporkan tiap hasil", "Saat kegagalan sebagian boleh ditoleransi."],
          [".then/.catch", "janji.then(...).catch(...)", "Bentuk lama sebelum await; masih sah."],
        ],
      },
      hasil:
        "Kode menunggu tanpa memblokir thread: selama menunggu jaringan, program bisa melayani pekerjaan lain. Hasil atau error mengalir ke await dan catch.",
      contoh: {
        lang: "typescript",
        code: `function tunda(ms: number): Promise<string> {
  return new Promise((resolve) => setTimeout(() => resolve("selesai"), ms));
}
async function main(): Promise<void> {
  console.log("mulai");
  const hasil = await tunda(100);
  console.log(hasil);
}
main();`,
        output: `mulai
selesai`,
      },
      error: [
        ["Lupa await, yang tercetak Promise { <pending> }", "Function async mengembalikan Promise. Tambahkan await di pemanggil."],
        ["UnhandledPromiseRejection", "Promise gagal tanpa catch. Bungkus await dengan try/catch."],
        ["await berurutan untuk panggilan bebas", "Tiga fetch bebas yang di-await satu-satu tiga kali lebih lambat. Pakai Promise.all."],
      ],
      catatan: [
        "fetch tidak melempar error untuk status 404/500; periksa res.ok sendiri.",
        "Beri timeout pada panggilan jaringan, misalnya AbortSignal.timeout(5000).",
        "Jangan mencampur callback, .then, dan await dalam satu alur; pilih await.",
      ],
      refs: [
        ["MDN, async function", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function"],
        ["MDN, Promise", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"],
      ],
    },
    {
      definisi:
        "Class membungkus data (field) dan perilaku (method) menjadi cetakan object. Constructor mengisi field saat new, modifier public/private/protected mengatur akses, dan parameter properties menyingkat deklarasi field dari parameter constructor. Di backend NestJS, service dan controller adalah class.",
      sintaks: {
        lang: "typescript",
        code: `class Produk {
  constructor(
    public readonly id: number,
    public nama: string,
    private stok: number,
  ) {}

  nilaiStok(harga: number): number {
    return harga * this.stok;
  }

  kurangiStok(n: number): void {
    if (n > this.stok) throw new Error("stok tidak cukup");
    this.stok -= n;
  }
}

const kopi = new Produk(42, "Kopi Arabika", 12);`,
      },
      tabel: {
        judul: "Elemen class",
        kolom: ["Elemen", "Bentuk", "Arti"],
        baris: [
          ["constructor", "constructor(...) { }", "Dijalankan saat new; tempat mengisi field."],
          ["Parameter property", "constructor(private stok: number)", "Deklarasi field plus penugasan dalam satu baris."],
          ["public / private / protected", "private stok", "private hanya di class ini, protected termasuk turunan."],
          ["readonly", "readonly id: number", "Hanya bisa diisi di constructor."],
          ["Method", "kurangiStok(n: number): void", "Perilaku object; this menunjuk object-nya."],
          ["Getter/setter", "get label() { return ... }", "Properti hitungan yang dibaca seperti field."],
          ["static", "static buat(...)", "Milik class, bukan instance; dipanggil Produk.buat()."],
          ["extends / implements", "class Admin extends Pengguna", "Pewarisan dan pemenuhan interface."],
        ],
      },
      hasil:
        "Instance membawa datanya sendiri dan menjaga aturannya lewat method, misalnya stok tidak bisa dikurangi melebihi yang ada.",
      contoh: {
        lang: "typescript",
        code: `class Dompet {
  constructor(private saldo: number) {}
  tambah(jumlah: number): void {
    this.saldo += jumlah;
  }
  lihat(): number {
    return this.saldo;
  }
}
const dompet = new Dompet(10000);
dompet.tambah(5000);
console.log(dompet.lihat());`,
        output: `15000`,
      },
      error: [
        ["Property 'stok' is private and only accessible within class 'Produk'", "Field private diakses dari luar. Sediakan method atau getter."],
        ["Cannot read properties of undefined (reading 'stok')", "Method dipanggil tanpa object-nya, this hilang. Panggil lewat instance atau ikat dengan arrow function."],
        ["Class constructor cannot be invoked without 'new'", "Lupa kata new saat membuat instance."],
      ],
      catatan: [
        "private TypeScript hanya pagar compile; #field adalah privat runtime sungguhan.",
        "Komposisi sering lebih lentur daripada pewarisan dalam; extends seperlunya.",
        "Class untuk layanan berkeadaan dan framework; data polos cukup interface plus function.",
      ],
      refs: [
        ["TypeScript Handbook, Classes", "https://www.typescriptlang.org/docs/handbook/2/classes.html"],
      ],
    },
    {
      definisi:
        "Generics membuat function dan tipe bekerja untuk banyak tipe data sambil tetap diperiksa, dengan parameter tipe seperti <T>. Contoh klasiknya pembungkus response API Hasil<T> dan function ambilPertama<T>. Batasan (constraint) extends memastikan T punya kemampuan yang dibutuhkan.",
      sintaks: {
        lang: "typescript",
        code: `function pertama<T>(daftar: T[]): T | undefined {
  return daftar[0];
}

interface Hasil<T> {
  data: T;
  halaman: number;
}

function label<T extends { nama: string }>(item: T): string {
  return item.nama.toUpperCase();
}

const a = pertama([10, 20]);          // number | undefined
const b = pertama(["kopi", "teh"]);   // string | undefined`,
      },
      tabel: {
        judul: "Bentuk generics",
        kolom: ["Bentuk", "Contoh", "Arti"],
        baris: [
          ["Parameter tipe", "function f<T>(x: T): T", "T ditentukan dari argumen saat panggilan."],
          ["Interface generik", "interface Hasil<T> { data: T }", "Satu bentuk, banyak isi: Hasil<Produk>, Hasil<Pengguna>."],
          ["Batasan", "<T extends { nama: string }>", "T wajib punya field nama string."],
          ["Default tipe", "<T = string>", "Dipakai bila tidak bisa disimpulkan."],
          ["Banyak parameter", "<K, V> untuk pasangan kunci-nilai", "Map<K, V> bawaan adalah contohnya."],
          ["keyof", "keyof Produk", "Union nama field: \"id\" | \"nama\" | \"harga\"."],
        ],
      },
      hasil:
        "Satu implementasi melayani semua tipe tanpa any dan tanpa duplikasi. Tipe hasil mengalir dari argumen ke nilai balik.",
      contoh: {
        lang: "typescript",
        code: `interface Hasil<T> {
  data: T;
}
function bungkus<T>(data: T): Hasil<T> {
  return { data };
}
const hasil = bungkus({ id: 42, nama: "Kopi" });
console.log(hasil.data.nama);`,
        output: `Kopi`,
      },
      error: [
        ["Property 'nama' does not exist on type 'T'", "T belum dibatasi. Tambahkan extends { nama: string }."],
        ["Generics dipakai padahal satu tipe saja cukup", "Abstraksi dini membingungkan. Tambahkan generics saat tipe kedua benar-benar datang."],
        ["any menyamar sebagai generics", "function f(x: any): any kehilangan semua pemeriksaan. Pakai <T>."],
      ],
      catatan: [
        "Nama parameter satu huruf T, K, V adalah konvensi; nama deskriptif juga sah untuk kasus rumit.",
        "Compiler hampir selalu menyimpulkan T dari argumen; tulis eksplisit hanya bila perlu.",
        "Array<T>, Promise<T>, Map<K, V> adalah generics bawaan yang sudah kamu pakai.",
      ],
      refs: [
        ["TypeScript Handbook, Generics", "https://www.typescriptlang.org/docs/handbook/2/generics.html"],
      ],
    },
  ],
  "node-dasar": [
    {
      definisi:
        "Node.js adalah runtime JavaScript di luar browser, dibangun di atas mesin V8 Chrome, untuk menulis server dan alat baris perintah. Modelnya satu thread dengan event loop: operasi lambat (jaringan, berkas) diserahkan ke sistem dan hasilnya diproses lewat callback/Promise, sehingga satu proses melayani banyak koneksi bersamaan tanpa thread per koneksi.",
      sintaks: {
        lang: "bash",
        code: `node --version
node server.js
node -e "console.log('halo dari Node')"
npm --version`,
      },
      tabel: {
        judul: "Konsep runtime Node",
        kolom: ["Konsep", "Arti", "Implikasi"],
        baris: [
          ["Event loop", "Antrean tugas yang dijalankan satu per satu saat thread bebas", "Kode sinkron lama memblokir semua request."],
          ["Non-blocking I/O", "Operasi berkas/jaringan tidak menahan thread", "Ribuan koneksi bersamaan dalam satu proses."],
          ["Satu thread JavaScript", "Kode kamu berjalan di satu thread utama", "Tidak ada race pada variabel, tetapi CPU berat harus dihindari di jalur request."],
          ["libuv", "Pustaka di bawah Node untuk I/O dan thread pool", "Sebagian operasi (fs, crypto) memakai thread pool."],
          ["Global process", "Info dan kendali proses yang berjalan", "process.env, process.argv, process.exit."],
          ["Tanpa DOM", "Tidak ada window/document", "API-nya berkas, jaringan, proses, bukan halaman."],
        ],
      },
      hasil:
        "Program JavaScript/TypeScript berjalan sebagai proses server yang menunggu peristiwa: request masuk, berkas selesai dibaca, timer berbunyi.",
      contoh: {
        lang: "javascript",
        code: `console.log("mulai");
setTimeout(() => console.log("timer selesai"), 0);
console.log("selesai sinkron");`,
        output: `mulai
selesai sinkron
timer selesai`,
      },
      error: [
        ["ReferenceError: document is not defined", "Kode browser dijalankan di Node. DOM tidak ada di server."],
        ["Server membeku saat satu request berat", "Perhitungan sinkron lama memblokir event loop. Pecah, antrekan, atau pindah ke worker."],
        ["node: command not found", "Node belum terpasang atau tidak di PATH. Pasang dari nodejs.org."],
      ],
      catatan: [
        "Timer 0 ms tetap menunggu kode sinkron selesai; itulah event loop bekerja.",
        "Untuk CPU berat ada worker_threads; untuk banyak inti ada cluster atau banyak proses di belakang load balancer.",
        "Versi LTS adalah pilihan produksi; catat versi Node di package.json engines.",
      ],
      refs: [
        ["Node.js Learn, Introduction to Node.js", "https://nodejs.org/learn/getting-started/introduction-to-nodejs"],
      ],
    },
    {
      definisi:
        "Module membagi kode ke berkas-berkas dengan ekspor dan impor eksplisit. Node modern memakai ES modules (import/export) bila package.json bertipe module atau berkas .mjs; CommonJS lama memakai require/module.exports. TypeScript di NestJS dikompilasi ke salah satunya sesuai konfigurasi.",
      sintaks: {
        lang: "typescript",
        code: `// harga.ts
export function totalHarga(harga: number, jumlah: number): number {
  return harga * jumlah;
}
export const PAJAK = 0.11;

// main.ts
import { totalHarga, PAJAK } from "./harga.js";
console.log(totalHarga(85000, 2), PAJAK);`,
      },
      tabel: {
        judul: "Ekspor dan impor",
        kolom: ["Bentuk", "Arti", "Catatan"],
        baris: [
          ["export function/const", "Ekspor bernama, boleh banyak per berkas", "Diimpor dengan nama yang sama dalam kurung kurawal."],
          ["export default", "Satu ekspor utama per berkas", "Diimpor dengan nama bebas. Campur seperlunya."],
          ["import { a as b }", "Impor dengan nama lain", "Menghindari bentrok nama."],
          ["import * as modul", "Impor semua sebagai namespace", "modul.totalHarga(...)"],
          ["import fs from \"node:fs\"", "Module bawaan Node", "Awalan node: menegaskan bukan package npm."],
          ["require / module.exports", "CommonJS", "Format lama; kenali saat membaca kode lama."],
        ],
      },
      hasil:
        "Setiap berkas menyatakan jelas apa yang ia sediakan dan butuhkan. Module dimuat sekali dan di-cache; impor berikutnya memakai instance yang sama.",
      contoh: {
        lang: "bash",
        code: `node main.js`,
        output: `170000 0.11`,
      },
      error: [
        ["Cannot use import statement outside a module", "Berkas diperlakukan CommonJS. Tambahkan \"type\": \"module\" di package.json atau pakai ekstensi .mjs."],
        ["ERR_MODULE_NOT_FOUND", "Path impor salah atau ekstensi hilang. ESM mewajibkan ekstensi .js pada impor relatif."],
        ["Circular dependency, nilai undefined", "Dua module saling mengimpor. Pecah bagian bersama ke module ketiga."],
      ],
      catatan: [
        "Satu berkas satu tanggung jawab; nama berkas mencerminkan isinya.",
        "Ekspor bernama lebih mudah dilacak alat refactoring daripada default.",
        "Jangan menjalankan efek samping berat saat module diimpor; sediakan function untuk dipanggil.",
      ],
      refs: [
        ["Node.js API, ECMAScript modules", "https://nodejs.org/api/esm.html"],
      ],
    },
    {
      definisi:
        "Module fs membaca dan menulis berkas. Bentuk promise dari fs/promises dipasangkan dengan async/await dan merupakan pilihan utama di server. Bentuk sinkron (readFileSync) hanya untuk startup dan skrip kecil karena memblokir event loop.",
      sintaks: {
        lang: "typescript",
        code: `import { readFile, writeFile, appendFile, mkdir } from "node:fs/promises";

await mkdir("data", { recursive: true });
await writeFile("data/produk.json", JSON.stringify(produk, null, 2), "utf8");
const isi = await readFile("data/produk.json", "utf8");
const data = JSON.parse(isi);
await appendFile("data/app.log", "server mulai\\n");`,
      },
      tabel: {
        judul: "Fungsi fs/promises penting",
        kolom: ["Fungsi", "Arti", "Catatan"],
        baris: [
          ["readFile(path, \"utf8\")", "Baca seluruh berkas sebagai teks", "Tanpa encoding hasilnya Buffer."],
          ["writeFile(path, data)", "Tulis, menimpa isi lama", "Folder induk harus sudah ada."],
          ["appendFile(path, data)", "Tambah ke akhir berkas", "Untuk log sederhana."],
          ["mkdir(path, { recursive: true })", "Buat folder beserta induknya", "Tidak error bila sudah ada."],
          ["readdir(path)", "Daftar isi folder", "withFileTypes untuk info jenis."],
          ["stat(path)", "Metadata: ukuran, waktu, jenis", "Melempar ENOENT bila tidak ada."],
          ["rm(path, { recursive: true })", "Hapus berkas/folder", "Berbahaya; periksa path-nya."],
          ["createReadStream(path)", "Baca mengalir per potongan", "Untuk berkas besar agar memori tidak meledak."],
        ],
      },
      hasil:
        "Operasi berkas selesai secara asinkron dan hasilnya di-await. Kegagalan melempar error berkode, misalnya ENOENT untuk berkas tidak ada.",
      contoh: {
        lang: "typescript",
        code: `import { writeFile, readFile } from "node:fs/promises";

await writeFile("catatan.txt", "stok kopi 12\\n", "utf8");
const isi = await readFile("catatan.txt", "utf8");
console.log(isi.trim());`,
        output: `stok kopi 12`,
      },
      error: [
        ["ENOENT: no such file or directory", "Path salah atau folder belum ada. Periksa path relatif terhadap folder kerja proses, bukan berkas kode."],
        ["EACCES: permission denied", "Proses tidak berhak menulis di sana. Periksa kepemilikan dan izin folder."],
        ["JSON.parse melempar SyntaxError", "Isi berkas bukan JSON valid, sering karena berkas kosong atau terpotong saat ditulis."],
      ],
      catatan: [
        "Path relatif dihitung dari process.cwd(), tempat server dijalankan.",
        "Tulis berkas penting secara atomik: tulis ke berkas sementara lalu rename.",
        "Di server produksi, unggahan dan data pengguna lebih baik di object storage daripada disk lokal.",
      ],
      refs: [
        ["Node.js API, File system", "https://nodejs.org/api/fs.html"],
      ],
    },
    {
      definisi:
        "Module path menyusun dan membedah alamat berkas dengan benar di semua sistem operasi. path.join menggabungkan segmen, path.resolve menjadikannya absolut, dan path.dirname/basename/extname mengambil bagiannya. Di ESM, alamat berkas saat ini diambil dari import.meta.url.",
      sintaks: {
        lang: "typescript",
        code: `import path from "node:path";
import { fileURLToPath } from "node:url";

const berkasIni = fileURLToPath(import.meta.url);
const folderIni = path.dirname(berkasIni);
const alamatData = path.join(folderIni, "data", "produk.json");

console.log(path.basename(alamatData));
console.log(path.extname(alamatData));`,
      },
      tabel: {
        judul: "Fungsi path penting",
        kolom: ["Fungsi", "Hasil", "Contoh"],
        baris: [
          ["path.join(a, b, c)", "Gabungan segmen dengan pemisah OS", "path.join(\"data\", \"produk.json\")"],
          ["path.resolve(...)", "Path absolut dari cwd", "path.resolve(\"data\")"],
          ["path.dirname(p)", "Folder induk", "/app/data dari /app/data/produk.json"],
          ["path.basename(p)", "Nama berkas terakhir", "produk.json"],
          ["path.extname(p)", "Ekstensi termasuk titik", ".json"],
          ["path.parse(p)", "Object { dir, name, ext, base }", "Membongkar path sekaligus."],
          ["path.sep", "Pemisah folder OS ini", "/ di Linux/macOS, \\\\ di Windows"],
        ],
      },
      hasil:
        "Alamat berkas tersusun benar tanpa menempel string manual, dan kode yang sama jalan di Windows maupun Linux.",
      contoh: {
        lang: "typescript",
        code: `import path from "node:path";
const alamat = path.join("data", "unggahan", "foto.png");
console.log(alamat);
console.log(path.basename(alamat), path.extname(alamat));`,
        output: `data/unggahan/foto.png
foto.png .png`,
      },
      error: [
        ["Path rusak di Windows karena garis miring manual", "Menempel string dengan / atau \\\\. Pakai path.join."],
        ["__dirname is not defined in ES module scope", "Di ESM pakai fileURLToPath(import.meta.url) lalu path.dirname."],
        ["Path traversal dari input pengguna", "Nama berkas ../../etc/passwd lolos. Normalisasi dan pastikan hasil tetap di dalam folder tujuan."],
      ],
      catatan: [
        "Jangan pernah memakai nama berkas dari pengguna mentah-mentah sebagai path.",
        "path.posix dan path.win32 tersedia bila perlu gaya OS lain secara eksplisit.",
        "URL bukan path berkas; untuk URL pakai new URL dan URLSearchParams.",
      ],
      refs: [
        ["Node.js API, Path", "https://nodejs.org/api/path.html"],
        ["Node.js API, URL", "https://nodejs.org/api/url.html"],
      ],
    },
    {
      definisi:
        "Module http bawaan Node membuat server HTTP tanpa framework: createServer menerima handler (req, res), kamu membaca method dan url, mengumpulkan body dari aliran data, lalu menulis status, header, dan body response. Memahami lapisan ini membuat framework seperti NestJS tidak terasa ajaib.",
      sintaks: {
        lang: "typescript",
        code: `import { createServer } from "node:http";

const server = createServer((req, res) => {
  if (req.method === "GET" && req.url === "/ping") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ pesan: "pong" }));
    return;
  }
  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ error: "tidak ditemukan" }));
});

server.listen(3000, () => console.log("jalan di http://localhost:3000"));`,
      },
      tabel: {
        judul: "Objek request dan response",
        kolom: ["Properti / method", "Arti", "Catatan"],
        baris: [
          ["req.method", "Method HTTP: GET, POST, ...", "Huruf besar."],
          ["req.url", "Path plus query string mentah", "Parse dengan new URL(req.url, basis)."],
          ["req.headers", "Header request, nama huruf kecil", "req.headers[\"content-type\"]"],
          ["req.on(\"data\"/\"end\")", "Body datang per potongan aliran", "Kumpulkan, lalu gabung dan parse."],
          ["res.writeHead(status, header)", "Kirim status dan header", "Sekali saja, sebelum body."],
          ["res.end(body)", "Kirim body terakhir dan tutup", "Wajib dipanggil di semua jalur."],
          ["server.listen(port, cb)", "Mulai mendengarkan", "Callback saat siap."],
        ],
      },
      hasil:
        "Server menjawab request sesuai routing manualmu. Setiap request wajib diakhiri res.end, kalau tidak client menunggu selamanya.",
      contoh: {
        lang: "bash",
        code: `node server.js &
curl -i http://localhost:3000/ping`,
        output: `jalan di http://localhost:3000
HTTP/1.1 200 OK
Content-Type: application/json

{"pesan":"pong"}`,
      },
      error: [
        ["Client menggantung tanpa response", "Ada jalur handler tanpa res.end. Pastikan semua cabang mengakhiri response."],
        ["Body POST kosong saat dibaca", "Body adalah aliran; baca lewat peristiwa data/end atau async iteration, bukan properti langsung."],
        ["EADDRINUSE: address already in use", "Port dipakai proses lain. Ganti port atau matikan proses lama."],
      ],
      catatan: [
        "Batasi ukuran body yang dikumpulkan agar payload raksasa tidak menghabiskan memori.",
        "Framework menambahkan routing, parsing, dan middleware di atas fondasi persis ini.",
        "Tangani peristiwa error server dan sinyal SIGTERM untuk berhenti dengan rapi.",
      ],
      refs: [
        ["Node.js API, HTTP", "https://nodejs.org/api/http.html"],
      ],
    },
    {
      definisi:
        "npm adalah pengelola package Node. package.json mencatat nama proyek, skrip, dan dependensi; package-lock.json mengunci versi persis yang terpasang; node_modules berisi package hasil unduhan dan tidak ikut di-commit. dependencies untuk runtime, devDependencies untuk alat pengembangan.",
      sintaks: {
        lang: "bash",
        code: `npm init -y
npm install express
npm install -D typescript @types/node
npm run build
npm ci`,
      },
      tabel: {
        judul: "Perintah dan berkas npm",
        kolom: ["Perintah / berkas", "Arti", "Catatan"],
        baris: [
          ["npm install <package>", "Pasang dan catat ke dependencies", "Versi tercatat dengan tanda ^ (kompatibel)."],
          ["npm install -D <package>", "Pasang ke devDependencies", "TypeScript, test runner, linter."],
          ["npm run <skrip>", "Jalankan skrip dari package.json", "build, start, test, dev."],
          ["npm ci", "Pasang persis dari lockfile, hapus node_modules dulu", "Untuk CI dan deploy yang bisa diulang."],
          ["package.json", "Identitas, skrip, dependensi, engines", "Ikut di-commit."],
          ["package-lock.json", "Versi persis seluruh pohon dependensi", "Ikut di-commit, jangan disunting manual."],
          ["node_modules/", "Package terpasang", "Di .gitignore; dibuat ulang oleh npm install."],
          ["npx <alat>", "Jalankan binary package tanpa pasang global", "npx tsc --version"],
        ],
      },
      hasil:
        "Proyek bisa dipasang ulang identik di komputer mana pun dari package.json plus lockfile, dan skrip memberi perintah baku untuk tim.",
      contoh: {
        lang: "json",
        code: `{
  "name": "toko-api",
  "type": "module",
  "scripts": {
    "build": "tsc",
    "start": "node dist/main.js",
    "dev": "tsx watch src/main.ts"
  },
  "dependencies": { "@nestjs/core": "^11.0.0" },
  "devDependencies": { "typescript": "^5.0.0" }
}`,
        output: `npm run build mengompilasi, npm start menjalankan hasil build.`,
      },
      error: [
        ["Cannot find module 'express'", "Package belum terpasang di proyek ini. Jalankan npm install di folder proyek."],
        ["Versi package berbeda antar komputer", "Lockfile tidak di-commit atau npm ci tidak dipakai. Commit lockfile, deploy dengan npm ci."],
        ["Skrip tidak ditemukan: npm ERR! missing script", "Nama skrip salah ketik atau belum didefinisikan di package.json."],
      ],
      catatan: [
        "Tanda ^ mengizinkan update minor/patch; lockfile yang menjamin kesamaan persis.",
        "Audit dependensi berkala dengan npm audit dan perbarui yang rentan.",
        "Sedikit dependensi yang terawat lebih aman daripada banyak yang ditinggalkan.",
      ],
      refs: [
        ["npm Docs, package.json", "https://docs.npmjs.com/cli/v10/configuring-npm/package-json"],
        ["Node.js Learn, Introduction to Node.js", "https://nodejs.org/learn/getting-started/introduction-to-nodejs"],
      ],
    },
    {
      definisi:
        "Environment variable adalah konfigurasi yang disuntikkan dari luar kode lewat lingkungan proses: port, alamat database, rahasia. Kode membaca process.env, nilai yang sama tidak pernah di-hardcode. Berkas .env untuk lokal, variabel sungguhan dari platform saat deploy, dan .env tidak pernah di-commit.",
      sintaks: {
        lang: "typescript",
        code: `const port = Number(process.env.PORT ?? 3000);
const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL wajib diatur");
}
console.log(\`jalan di port \${port}\`);`,
      },
      tabel: {
        judul: "Environment variable",
        kolom: ["Elemen", "Bentuk", "Aturan"],
        baris: [
          ["process.env.NAMA", "Baca nilai, selalu string atau undefined", "Konversi angka/boolean secara eksplisit dan validasi."],
          ["?? nilaiDefault", "Cadangan bila tidak diatur", "Hanya untuk yang aman diberi default, bukan rahasia."],
          ["Berkas .env", "NAMA=nilai per baris", "Lokal saja, masuk .gitignore."],
          [".env.example", "Nama variabel tanpa nilai rahasia", "Di-commit sebagai dokumentasi kebutuhan konfigurasi."],
          ["process.argv", "Argumen baris perintah", "Untuk alat CLI, bukan konfigurasi server."],
          ["NODE_ENV", "development / production / test", "Mengubah perilaku framework dan log."],
        ],
      },
      hasil:
        "Kode yang sama berjalan di lokal, staging, dan produksi dengan konfigurasi berbeda, tanpa mengubah satu baris pun.",
      contoh: {
        lang: "bash",
        code: `PORT=8080 DATABASE_URL=postgres://localhost/toko node server.js`,
        output: `jalan di port 8080`,
      },
      error: [
        ["Rahasia ter-commit lewat .env", "Masukkan .env ke .gitignore sejak awal; rahasia yang bocor wajib diganti, bukan hanya dihapus."],
        ["Port terbaca sebagai string, perbandingan aneh", "process.env selalu string. Konversi Number(...) dan validasi rentangnya."],
        ["Aplikasi jalan lokal, gagal di server", "Variabel belum diatur di platform deploy. Gagal cepat dengan pesan jelas lebih baik daripada jalan setengah."],
      ],
      catatan: [
        "Validasi semua konfigurasi saat startup dan gagal segera bila kurang; jangan menunggu request pertama.",
        "Node modern bisa memuat .env sendiri dengan --env-file=.env atau process.loadEnvFile().",
        "Rahasia produksi tinggal di secret manager platform, bukan di berkas di server.",
      ],
      refs: [
        ["Node.js API, Process", "https://nodejs.org/api/process.html"],
      ],
    },
    {
      definisi:
        "API kecil dengan body JSON merangkum Node dasar: server http membaca aliran body, mem-parsing JSON dengan aman, merutekan berdasarkan method dan path, dan membalas JSON berstatus tepat. Ini versi tanpa framework dari yang nanti NestJS lakukan dengan dekorator.",
      sintaks: {
        lang: "typescript",
        code: `import { createServer } from "node:http";

const produk = [{ id: 1, nama: "Kopi", harga: 85000 }];

const server = createServer(async (req, res) => {
  const kirim = (status: number, data: unknown) => {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
  };

  if (req.method === "GET" && req.url === "/produk") {
    return kirim(200, produk);
  }
  if (req.method === "POST" && req.url === "/produk") {
    let body = "";
    for await (const potongan of req) body += potongan;
    try {
      const input = JSON.parse(body);
      const baru = { id: produk.length + 1, ...input };
      produk.push(baru);
      return kirim(201, baru);
    } catch {
      return kirim(400, { error: "JSON tidak valid" });
    }
  }
  return kirim(404, { error: "tidak ditemukan" });
});

server.listen(3000);`,
      },
      tabel: {
        judul: "Langkah menangani request JSON",
        kolom: ["Langkah", "Cara", "Jebakan"],
        baris: [
          ["Routing", "Cocokkan req.method dan pathname dari new URL", "req.url menyertakan query; pisahkan dulu."],
          ["Baca body", "for await (const potongan of req)", "Batasi total ukuran selama mengumpulkan."],
          ["Parse", "JSON.parse dalam try/catch", "JSON rusak adalah 400, bukan 500."],
          ["Validasi", "Periksa field dan tipe input", "JSON valid belum tentu data valid."],
          ["Response", "writeHead status + JSON.stringify", "Content-Type application/json selalu."],
        ],
      },
      hasil:
        "Endpoint GET dan POST /produk bekerja penuh. Pola baca-parse-validasi-balas ini berulang di semua API, framework hanya merapikannya.",
      contoh: {
        lang: "bash",
        code: `curl -X POST http://localhost:3000/produk \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Teh","harga":25000}'
curl http://localhost:3000/produk`,
        output: `{"id":2,"nama":"Teh","harga":25000}
[{"id":1,"nama":"Kopi","harga":85000},{"id":2,"nama":"Teh","harga":25000}]`,
      },
      error: [
        ["JSON.parse gagal pada body kosong", "POST tanpa body. Periksa body kosong sebelum parse, balas 400."],
        ["Response terkirim sebelum body selesai dibaca", "Handler tidak async atau tidak menunggu aliran selesai. Pakai async handler dan await."],
        ["Server crash karena satu request buruk", "Error tak tertangkap di handler async. Bungkus handler dengan try/catch terluar."],
      ],
      catatan: [
        "Periksa Content-Type sebelum mem-parsing; balas 415 untuk format lain.",
        "Data di memori hilang saat restart dan tidak terbagi antar proses; database adalah langkah berikutnya.",
        "Setelah paham pola mentah ini, NestJS terasa seperti singkatan, bukan sihir.",
      ],
      refs: [
        ["Node.js API, HTTP", "https://nodejs.org/api/http.html"],
        ["MDN, JSON", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON"],
      ],
    },
  ],
  "nestjs-dari-nol": [
    {
      definisi:
        "NestJS menyusun aplikasi backend dari tiga peran: module mengelompokkan fitur, controller menerima HTTP dan membalas response, service berisi logika bisnis. Dekorator seperti @Controller, @Get, dan @Injectable memberi tahu framework peran tiap class. Di bawahnya berjalan Express atau Fastify, tetapi kode kamu berbicara ke abstraksi Nest.",
      sintaks: {
        lang: "typescript",
        code: `@Controller("produk")
export class ProdukController {
  constructor(private readonly produkService: ProdukService) {}

  @Get()
  daftar() {
    return this.produkService.daftar();
  }

  @Get(":id")
  ambil(@Param("id") id: string) {
    return this.produkService.ambil(id);
  }
}

@Injectable()
export class ProdukService {
  daftar() {
    return [{ id: 42, nama: "Kopi Arabika", harga: 85000 }];
  }
}

@Module({
  controllers: [ProdukController],
  providers: [ProdukService],
})
export class ProdukModule {}`,
      },
      tabel: {
        judul: "Peran dan dekorator inti",
        kolom: ["Dekorator / peran", "Menempel di", "Tugas"],
        baris: [
          ["@Module({ controllers, providers })", "Class module", "Mengelompokkan fitur dan mendaftarkan isinya."],
          ["@Controller(\"produk\")", "Class controller", "Awalan path semua route di class ini."],
          ["@Get/@Post/@Patch/@Delete", "Method controller", "Route per method HTTP; @Get(\":id\") untuk param."],
          ["@Injectable()", "Class service/provider", "Bisa disuntikkan ke class lain oleh container DI."],
          ["@Param/@Query/@Body", "Parameter method", "Mengambil path param, query, dan body request."],
          ["@HttpCode(201)", "Method controller", "Status response khusus; POST default 201, lainnya 200."],
        ],
      },
      hasil:
        "GET /produk memanggil method daftar dan nilai baliknya otomatis menjadi JSON response. Controller tipis, logika tinggal di service yang bisa diuji sendiri.",
      contoh: {
        lang: "bash",
        code: `npm run start:dev
curl http://localhost:3000/produk`,
        output: `[{"id":42,"nama":"Kopi Arabika","harga":85000}]`,
      },
      error: [
        ["Nest can't resolve dependencies of the ProdukController", "Service belum terdaftar di providers module, atau module-nya belum diimpor. Periksa @Module."],
        ["Route membalas 404 padahal controller ada", "Controller belum masuk controllers module, atau awalan path berbeda dari yang dipanggil."],
        ["Cannot find module / dekorator tidak dikenal", "experimentalDecorators dan emitDecoratorMetadata belum aktif di tsconfig."],
      ],
      catatan: [
        "Satu fitur satu module: produk, pesanan, pengguna. AppModule mengimpor semuanya.",
        "Controller tidak berisi logika bisnis dan query database; ia menerjemahkan HTTP ke service.",
        "Nilai balik object/array otomatis JSON; string dibalas sebagai teks.",
      ],
      refs: [
        ["Dokumentasi NestJS, First steps", "https://docs.nestjs.com/first-steps"],
        ["Dokumentasi NestJS, Controllers", "https://docs.nestjs.com/controllers"],
        ["Dokumentasi NestJS, Modules", "https://docs.nestjs.com/modules"],
      ],
    },
    {
      definisi:
        "Dependency injection berarti class menerima kebutuhannya dari luar, bukan membuat sendiri. Container Nest membaca tipe parameter constructor, membuat atau mengambil instance provider yang cocok, dan menyuntikkannya. Hasilnya class longgar terhubung: service bisa diganti mock saat pengujian tanpa mengubah controller.",
      sintaks: {
        lang: "typescript",
        code: `@Injectable()
export class ProdukService {
  constructor(private readonly repo: ProdukRepository) {}
}

@Module({
  controllers: [ProdukController],
  providers: [ProdukService, ProdukRepository],
})
export class ProdukModule {}`,
      },
      tabel: {
        judul: "Cara provider didaftarkan dan disuntikkan",
        kolom: ["Bentuk", "Contoh", "Kapan dipakai"],
        baris: [
          ["Class provider", "providers: [ProdukService]", "Bentuk baku; token-nya class itu sendiri."],
          ["useClass", "{ provide: Repo, useClass: RepoPostgres }", "Token abstrak, implementasi konkret dipilih di module."],
          ["useValue", "{ provide: \"KONFIG\", useValue: {...} }", "Nilai siap pakai: konfigurasi, mock di test."],
          ["useFactory", "{ provide: X, useFactory: () => buat() }", "Pembuatan butuh logika atau dependensi lain."],
          ["@Inject(token)", "constructor(@Inject(\"KONFIG\") cfg)", "Menyuntik token bukan class."],
          ["exports: [ProdukService]", "Module membagikan provider-nya", "Module lain yang mengimpor bisa menyuntikkannya."],
          ["@Global()", "Module tersedia di mana-mana", "Hemat impor, tetapi menyembunyikan dependensi; pakai jarang."],
        ],
      },
      hasil:
        "Container merakit seluruh graf dependensi saat aplikasi mulai. Provider default-nya singleton: satu instance dipakai bersama di seluruh aplikasi.",
      contoh: {
        lang: "typescript",
        code: `// Di test, ganti repository asli dengan palsu:
const moduleRef = await Test.createTestingModule({
  controllers: [ProdukController],
  providers: [
    ProdukService,
    { provide: ProdukRepository, useValue: { daftar: () => [] } },
  ],
}).compile();`,
        output: `Controller teruji tanpa database sungguhan.`,
      },
      error: [
        ["Nest can't resolve dependencies ... argument ProdukRepository at index [0]", "Provider belum terdaftar di module ini dan tidak diekspor module yang diimpor."],
        ["Dua instance service berbeda, keadaan tidak terbagi", "Provider terdaftar di dua module terpisah. Daftarkan sekali, ekspor, impor."],
        ["Dependensi melingkar antar service", "Dua class saling membutuhkan. Pecah tanggung jawabnya; forwardRef hanya jalan terakhir."],
      ],
      catatan: [
        "Bergantunglah pada interface/token untuk hal yang akan diganti, class konkret untuk sisanya.",
        "Singleton berarti jangan menyimpan keadaan per-request di field service.",
        "Scope request ada, tetapi mahal; hampir semua provider cukup singleton.",
      ],
      refs: [
        ["Dokumentasi NestJS, Providers", "https://docs.nestjs.com/providers"],
        ["Dokumentasi NestJS, Custom providers", "https://docs.nestjs.com/fundamentals/custom-providers"],
      ],
    },
    {
      definisi:
        "DTO (Data Transfer Object) adalah class yang menyatakan bentuk data masuk, dihias dekorator validasi dari class-validator. ValidationPipe global memeriksa setiap body terhadap DTO-nya dan menolak yang tidak sah dengan 400 sebelum mencapai controller. DTO juga pagar: field di luar DTO tidak diteruskan ke service.",
      sintaks: {
        lang: "typescript",
        code: `import { IsInt, IsString, Min, MinLength } from "class-validator";

export class BuatProdukDto {
  @IsString()
  @MinLength(3)
  nama: string;

  @IsInt()
  @Min(1)
  harga: number;

  @IsInt()
  @Min(0)
  stok: number;
}

// main.ts
app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

@Post()
buat(@Body() dto: BuatProdukDto) {
  return this.produkService.buat(dto);
}`,
      },
      tabel: {
        judul: "Dekorator validasi dan opsi pipe",
        kolom: ["Dekorator / opsi", "Arti", "Catatan"],
        baris: [
          ["@IsString / @IsInt / @IsBoolean", "Tipe harus persis", "JSON \"85000\" string ditolak untuk @IsInt."],
          ["@MinLength(n) / @MaxLength(n)", "Panjang string", ""],
          ["@Min(n) / @Max(n)", "Rentang angka", "Harga minimal 1, stok minimal 0."],
          ["@IsEmail / @IsUrl / @IsUUID", "Format khusus", "Bentuk, bukan keberadaan."],
          ["@IsOptional()", "Field boleh tidak ada", "Bila ada, aturan lain tetap berlaku."],
          ["@IsEnum(Status)", "Nilai harus anggota enum/daftar", "Untuk status dan peran."],
          ["whitelist: true", "Buang field di luar DTO", "Mencegah client menyelundupkan field internal."],
          ["forbidNonWhitelisted: true", "Tolak request berfield asing", "Lebih ketat daripada membuang diam-diam."],
          ["transform: true", "Ubah payload menjadi instance DTO dan tipe primitif", "Query string angka menjadi number."],
        ],
      },
      hasil:
        "Body tidak sah berhenti di pipe dengan daftar pesan per field. Controller hanya menerima data yang bentuknya sudah terjamin.",
      contoh: {
        lang: "bash",
        code: `curl -X POST http://localhost:3000/produk \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Te","harga":-5,"stok":3}'`,
        output: `{"statusCode":400,"message":["nama must be longer than or equal to 3 characters","harga must not be less than 1"],"error":"Bad Request"}`,
      },
      error: [
        ["Validasi tidak jalan, data buruk lolos", "ValidationPipe belum dipasang global atau di route, atau DTO ditulis interface bukan class."],
        ["Semua field ditolak tidak dikenal", "whitelist aktif tetapi DTO tidak punya dekorator di field-nya; field tanpa dekorator dianggap asing."],
        ["Angka dari query selalu string", "Aktifkan transform: true dan @Type(() => Number) pada field DTO query."],
      ],
      catatan: [
        "DTO masuk dan DTO keluar dipisah: response tidak membocorkan field internal seperti password hash.",
        "Pesan validasi bisa disesuaikan per dekorator agar ramah Bahasa Indonesia.",
        "Validasi bentuk di DTO, aturan bisnis (email belum terdaftar) di service.",
      ],
      refs: [
        ["Dokumentasi NestJS, Validation", "https://docs.nestjs.com/techniques/validation"],
        ["Dokumentasi NestJS, Pipes", "https://docs.nestjs.com/pipes"],
      ],
    },
    {
      definisi:
        "Pipe mengubah atau memeriksa nilai sebelum masuk handler: ParseIntPipe mengubah param string menjadi number dan menolak yang bukan angka, ValidationPipe memeriksa DTO. Pipe bisa dipasang per parameter, per route, atau global, dan pipe kustom dibuat dengan mengimplementasikan PipeTransform.",
      sintaks: {
        lang: "typescript",
        code: `@Get(":id")
ambil(@Param("id", ParseIntPipe) id: number) {
  return this.produkService.ambil(id);
}

@Get()
daftar(
  @Query("halaman", new DefaultValuePipe(1), ParseIntPipe) halaman: number,
) {
  return this.produkService.daftar(halaman);
}`,
      },
      tabel: {
        judul: "Pipe bawaan NestJS",
        kolom: ["Pipe", "Mengubah / memeriksa", "Gagal menjadi"],
        baris: [
          ["ParseIntPipe", "String menjadi integer", "400 bila bukan angka bulat."],
          ["ParseFloatPipe", "String menjadi desimal", "400"],
          ["ParseBoolPipe", "\"true\"/\"false\" menjadi boolean", "400 untuk nilai lain."],
          ["ParseUUIDPipe", "Memastikan format UUID", "400"],
          ["ParseEnumPipe(Status)", "Memastikan anggota enum", "400"],
          ["DefaultValuePipe(nilai)", "Nilai bawaan bila parameter tidak ada", "Dirangkai sebelum pipe berikutnya."],
          ["ValidationPipe", "Memeriksa DTO class-validator", "400 dengan daftar pesan."],
          ["ParseArrayPipe", "Memisah daftar dari string", "?id=1,2,3 menjadi array."],
        ],
      },
      hasil:
        "Handler menerima nilai bertipe benar atau request berhenti dengan 400 yang jelas. Konversi manual dan pemeriksaan berulang hilang dari controller.",
      contoh: {
        lang: "bash",
        code: `curl http://localhost:3000/produk/abc
curl http://localhost:3000/produk/42`,
        output: `{"statusCode":400,"message":"Validation failed (numeric string is expected)","error":"Bad Request"}
{"id":42,"nama":"Kopi Arabika","harga":85000}`,
      },
      error: [
        ["id tetap string di service", "ParseIntPipe belum dipasang; anotasi number saja tidak mengubah runtime."],
        ["DefaultValuePipe tidak berpengaruh", "Urutan pipe salah: DefaultValuePipe harus sebelum ParseIntPipe."],
        ["Pipe kustom melempar error 500", "Lempar BadRequestException dari pipe agar menjadi 400."],
      ],
      catatan: [
        "Pipe berjalan setelah guard dan interceptor masuk, sebelum handler.",
        "Pipe kustom cocok untuk mengubah format khusus, misalnya memangkas dan menormalkan kata kunci pencarian.",
        "Jangan menaruh logika bisnis di pipe; tugasnya transformasi dan validasi masukan.",
      ],
      refs: [
        ["Dokumentasi NestJS, Pipes", "https://docs.nestjs.com/pipes"],
      ],
    },
    {
      definisi:
        "Guard memutuskan request boleh lewat atau tidak, sebelum pipe dan handler berjalan. Ia membaca metadata route dan konteks request, misalnya memeriksa token login atau peran pengguna. Mengembalikan false menghasilkan 403; melempar UnauthorizedException menghasilkan 401.",
      sintaks: {
        lang: "typescript",
        code: `@Injectable()
export class WajibLoginGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const token = req.headers.authorization;
    if (!token) throw new UnauthorizedException("token wajib ada");
    req.pengguna = { id: 7, peran: "admin" };
    return true;
  }
}

@UseGuards(WajibLoginGuard)
@Get("profil")
profil(@Req() req) {
  return req.pengguna;
}`,
      },
      tabel: {
        judul: "Guard dan konteks eksekusi",
        kolom: ["Elemen", "Arti", "Catatan"],
        baris: [
          ["implements CanActivate", "Kontrak guard: method canActivate", "Boleh async mengembalikan Promise<boolean>."],
          ["ExecutionContext", "Akses request, handler, dan class tujuan", "switchToHttp().getRequest() untuk HTTP."],
          ["return true / false", "Lewat / ditolak 403", "Untuk 401 lempar UnauthorizedException."],
          ["@UseGuards(Guard)", "Pasang di method atau controller", "Guard global lewat app.useGlobalGuards atau APP_GUARD."],
          ["Reflector + @SetMetadata", "Baca penanda route, misalnya @Peran('admin')", "Pola guard peran yang baku."],
          ["req.pengguna = ...", "Titip identitas hasil verifikasi", "Dibaca handler dan decorator kustom."],
        ],
      },
      hasil:
        "Request tanpa hak berhenti sebelum menyentuh logika bisnis. Handler hanya melayani request yang sudah lolos pemeriksaan.",
      contoh: {
        lang: "bash",
        code: `curl -i http://localhost:3000/profil
curl -H "Authorization: Bearer token" http://localhost:3000/profil`,
        output: `HTTP/1.1 401 Unauthorized
{"statusCode":401,"message":"token wajib ada","error":"Unauthorized"}

{"id":7,"peran":"admin"}`,
      },
      error: [
        ["Guard tidak pernah jalan", "Lupa @UseGuards, atau guard global didaftarkan setelah route. Periksa pemasangannya."],
        ["401 dan 403 tertukar", "Belum login itu 401 (lempar UnauthorizedException), peran kurang itu 403 (return false)."],
        ["Guard membaca body yang belum ter-parse", "Guard berjalan sebelum pipe; body mentah ada, DTO tervalidasi belum. Keputusan guard jangan bergantung DTO."],
      ],
      catatan: [
        "Urutan Nest: middleware, guard, interceptor, pipe, handler, lalu interceptor keluar dan filter error.",
        "Guard autentikasi dan guard peran dipisah agar route publik cukup tanpa keduanya.",
        "Decorator @Pengguna() kustom mengambil req.pengguna dengan rapi di handler.",
      ],
      refs: [
        ["Dokumentasi NestJS, Guards", "https://docs.nestjs.com/guards"],
      ],
    },
    {
      definisi:
        "Exception filter menangkap exception yang dilempar handler dan membentuk response error. Nest menyediakan HttpException dan turunannya (NotFoundException, BadRequestException, dan kawan-kawan) dengan format bawaan. Filter kustom menyeragamkan bentuk error seluruh API, termasuk error tak terduga menjadi 500 yang aman.",
      sintaks: {
        lang: "typescript",
        code: `// Di service/handler:
throw new NotFoundException("Produk tidak ditemukan");

// Filter global:
@Catch()
export class SemuaErrorFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse();
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : HttpStatus.INTERNAL_SERVER_ERROR;
    const pesan =
      status === 500
        ? "Terjadi kesalahan, coba lagi"
        : (exception as HttpException).message;
    res.status(status).json({
      error: { code: status, message: pesan },
    });
  }
}`,
      },
      tabel: {
        judul: "Exception bawaan dan filternya",
        kolom: ["Exception / elemen", "Status", "Kapan dilempar"],
        baris: [
          ["BadRequestException", "400", "Input tidak valid di luar DTO."],
          ["UnauthorizedException", "401", "Belum login atau token tidak valid."],
          ["ForbiddenException", "403", "Login sah, izin kurang."],
          ["NotFoundException", "404", "Resource tidak ada."],
          ["ConflictException", "409", "Bentrok unik atau keadaan."],
          ["UnprocessableEntityException", "422", "Validasi bisnis gagal."],
          ["@Catch(HttpException)", "Filter khusus HttpException", "Bentuk error seragam untuk error yang dikenal."],
          ["@Catch() tanpa argumen", "Filter semua exception", "Jaring terakhir; 500 dicatat lengkap di log."],
        ],
      },
      hasil:
        "Semua kegagalan keluar dalam satu bentuk JSON berkode jujur. Handler cukup melempar exception yang tepat, tidak menyusun response error sendiri-sendiri.",
      contoh: {
        lang: "bash",
        code: `curl -i http://localhost:3000/produk/9999`,
        output: `HTTP/1.1 404 Not Found
Content-Type: application/json; charset=utf-8

{"error":{"code":404,"message":"Produk tidak ditemukan"}}`,
      },
      error: [
        ["Error 500 membocorkan stack trace", "Filter mengembalikan exception.message mentah untuk semua. Samarkan 500, catat detail di log."],
        ["Filter tidak menangkap apa-apa", "Belum didaftarkan: app.useGlobalFilters atau provider APP_FILTER."],
        ["Menangkap error lalu melempar lagi tanpa bentuk", "Tentukan pemetaan error domain ke HttpException di satu tempat."],
      ],
      catatan: [
        "Lempar exception domain dari service, petakan ke HTTP di filter atau controller agar service bebas HTTP.",
        "Sertakan request id dan timestamp di body error untuk penelusuran.",
        "Filter khusus per jenis exception lebih mudah dirawat daripada satu filter raksasa bercabang banyak.",
      ],
      refs: [
        ["Dokumentasi NestJS, Exception filters", "https://docs.nestjs.com/exception-filters"],
      ],
    },
    {
      definisi:
        "ConfigModule memuat environment variable dari berkas .env dan lingkungan proses, lalu ConfigService menyediakannya lewat dependency injection. Konfigurasi bisa divalidasi saat startup sehingga aplikasi gagal cepat bila variabel wajib hilang, bukan runtuh di request pertama.",
      sintaks: {
        lang: "typescript",
        code: `@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
    }),
  ],
})
export class AppModule {}

@Injectable()
export class ProdukService {
  constructor(private readonly config: ConfigService) {}

  alamatDatabase(): string {
    return this.config.getOrThrow<string>("DATABASE_URL");
  }
}`,
      },
      tabel: {
        judul: "ConfigModule dan ConfigService",
        kolom: ["Elemen", "Arti", "Catatan"],
        baris: [
          ["ConfigModule.forRoot()", "Muat .env dan daftarkan ConfigService", "isGlobal: true agar tidak perlu impor di tiap module."],
          ["envFilePath", "Lokasi berkas .env", "Bisa array untuk beberapa berkas per lingkungan."],
          ["config.get(\"NAMA\")", "Baca nilai, undefined bila tidak ada", "Selalu string kecuali load kustom mengubahnya."],
          ["config.getOrThrow(\"NAMA\")", "Baca atau lempar error", "Untuk variabel wajib seperti DATABASE_URL."],
          ["load: [konfigurasi]", "Factory konfigurasi berstruktur", "Kelompokkan database, jwt, dan sebagainya."],
          ["validationSchema / validate", "Validasi seluruh konfigurasi saat startup", "Joi atau class-validator; gagal cepat."],
        ],
      },
      hasil:
        "Konfigurasi terbaca dari satu pintu yang bisa diuji dan diganti di test, bukan process.env berserakan di seluruh kode.",
      contoh: {
        lang: "bash",
        code: `cat .env
npm run start:dev`,
        output: `PORT=3000
DATABASE_URL=postgres://localhost:5432/toko
[Nest] LOG [NestApplication] Nest application successfully started`,
      },
      error: [
        ["ConfigService tidak bisa disuntikkan", "ConfigModule belum diimpor di module ini dan tidak global. Tambahkan isGlobal atau impor modulnya."],
        ["Nilai .env tidak terbaca", "Berkas .env tidak di folder kerja proses, atau nama variabel beda ejaan."],
        ["Port terbaca string, listen berperilaku aneh", "Konversi Number(config.get(\"PORT\")) dan validasi."],
      ],
      catatan: [
        ".env masuk .gitignore, .env.example di-commit tanpa rahasia.",
        "Di produksi variabel datang dari platform, berkas .env sering tidak ada dan itu wajar.",
        "Kelompokkan konfigurasi per area dengan registerAs agar tipenya jelas.",
      ],
      refs: [
        ["Dokumentasi NestJS, Configuration", "https://docs.nestjs.com/techniques/configuration"],
      ],
    },
    {
      definisi:
        "CRUD lengkap di memori merangkai seluruh NestJS dasar: module produk, controller dengan route CRUD, service penyimpan array, DTO tervalidasi, ParseIntPipe, guard, dan exception filter. Kontrak HTTP-nya final; mengganti array dengan Prisma dan PostgreSQL nanti tidak mengubah controller.",
      sintaks: {
        lang: "typescript",
        code: `@Controller("produk")
export class ProdukController {
  constructor(private readonly svc: ProdukService) {}

  @Post()
  buat(@Body() dto: BuatProdukDto) {
    return this.svc.buat(dto);
  }

  @Get()
  daftar() {
    return this.svc.daftar();
  }

  @Get(":id")
  ambil(@Param("id", ParseIntPipe) id: number) {
    return this.svc.ambil(id);
  }

  @Patch(":id")
  ubah(@Param("id", ParseIntPipe) id: number, @Body() dto: UbahProdukDto) {
    return this.svc.ubah(id, dto);
  }

  @Delete(":id")
  @HttpCode(204)
  hapus(@Param("id", ParseIntPipe) id: number) {
    this.svc.hapus(id);
  }
}`,
      },
      tabel: {
        judul: "Endpoint CRUD NestJS",
        kolom: ["Endpoint", "Sukses", "Gagal"],
        baris: [
          ["POST /produk", "201 + produk baru", "400 DTO tidak valid"],
          ["GET /produk", "200 + array", ""],
          ["GET /produk/:id", "200 + produk", "400 id bukan angka, 404 tidak ada"],
          ["PATCH /produk/:id", "200 + produk setelah diubah", "400 DTO, 404 tidak ada"],
          ["DELETE /produk/:id", "204 tanpa body", "404 tidak ada"],
        ],
      },
      hasil:
        "API produk utuh dengan validasi dan error seragam. Service melempar NotFoundException, filter membentuk response-nya.",
      contoh: {
        lang: "bash",
        code: `curl -X POST http://localhost:3000/produk \\
  -H "Content-Type: application/json" \\
  -d '{"nama":"Kopi Arabika","harga":85000,"stok":12}'
curl http://localhost:3000/produk/1
curl -X DELETE -i http://localhost:3000/produk/1`,
        output: `{"id":1,"nama":"Kopi Arabika","harga":85000,"stok":12}
{"id":1,"nama":"Kopi Arabika","harga":85000,"stok":12}
HTTP/1.1 204 No Content`,
      },
      error: [
        ["DELETE membalas 200 dengan body", "Tambahkan @HttpCode(204) dan jangan mengembalikan nilai."],
        ["ID mengulang setelah hapus", "ID dari panjang array. Pakai penghitung yang hanya naik."],
        ["Mengubah object hasil daftar mengubah simpanan", "Service mengembalikan referensi internal. Kembalikan salinan."],
      ],
      catatan: [
        "DTO ubah adalah PartialType(BuatProdukDto) dari @nestjs/mapped-types, semua field opsional.",
        "Struktur module-controller-service-DTO ini persis yang dipertahankan saat database masuk.",
        "Tulis test e2e supertest untuk kontrak CRUD sebelum mengganti penyimpanan.",
      ],
      refs: [
        ["Dokumentasi NestJS, Controllers", "https://docs.nestjs.com/controllers"],
        ["Dokumentasi NestJS, Validation", "https://docs.nestjs.com/techniques/validation"],
      ],
    },
  ],
}
