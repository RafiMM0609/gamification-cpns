import type { Question } from "./types";

export const TWK_EXP_LANGUAGE: Question[] = [
  {
    id: "twk-248",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Kantor menyediakan panduan audio ... pemohon dapat memahami petunjuk tanpa membaca. Hubungan yang ingin ditonjolkan ialah tujuan. Kata penghubung mana yang paling tepat untuk mengisi rumpang?",
    options: [
      { id: "a", text: "sehingga", correct: false },
      { id: "b", text: "karena", correct: false },
      { id: "c", text: "agar", correct: true },
      { id: "d", text: "meskipun", correct: false },
      { id: "e", text: "ketika", correct: false },
    ],
    explanation:
      "Kata agar menandai hubungan tujuan atau hasil yang diharapkan dari penyediaan panduan audio.",
  },
  {
    id: "twk-249",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Pelayanan tetap berlangsung ... hujan deras menghambat perjalanan petugas. Kalimat menekankan keadaan yang tidak menghalangi hasil. Kata penghubung mana yang paling tepat untuk mengisi rumpang?",
    options: [
      { id: "a", text: "meskipun", correct: true },
      { id: "b", text: "sebab", correct: false },
      { id: "c", text: "supaya", correct: false },
      { id: "d", text: "hingga", correct: false },
      { id: "e", text: "apabila", correct: false },
    ],
    explanation:
      "Kata meskipun menyatakan hubungan konsesif, yaitu hambatan hujan deras yang tidak menghentikan pelayanan.",
  },
  {
    id: "twk-250",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Mesin pencetak rusak ... lima kartu gagal dicetak. Penulis hendak menunjukkan akibat. Kata penghubung mana yang paling tepat untuk mengisi rumpang?",
    options: [
      { id: "a", text: "padahal", correct: false },
      { id: "b", text: "sebelum", correct: false },
      { id: "c", text: "supaya", correct: false },
      { id: "d", text: "sehingga", correct: true },
      { id: "e", text: "asalkan", correct: false },
    ],
    explanation:
      "Kegagalan mencetak lima kartu adalah akibat kerusakan mesin, sehingga kata penghubung akibat sehingga paling tepat.",
  },
  {
    id: "twk-251",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Petugas wajib mencocokkan nama ... menyerahkan kartu. Pemeriksaan harus terjadi lebih dahulu. Kata penghubung mana yang paling tepat untuk mengisi rumpang?",
    options: [
      { id: "a", text: "sesudah", correct: false },
      { id: "b", text: "sebelum", correct: true },
      { id: "c", text: "ketika", correct: false },
      { id: "d", text: "karena", correct: false },
      { id: "e", text: "sambil", correct: false },
    ],
    explanation:
      "Kata sebelum menempatkan tindakan mencocokkan nama lebih awal daripada penyerahan kartu.",
  },
  {
    id: "twk-252",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Rapat dipindahkan ... aula lama sedang direnovasi. Bagian kedua menjelaskan alasan perpindahan. Kata penghubung mana yang paling tepat untuk mengisi rumpang?",
    options: [
      { id: "a", text: "namun", correct: false },
      { id: "b", text: "hingga", correct: false },
      { id: "c", text: "walaupun", correct: false },
      { id: "d", text: "agar", correct: false },
      { id: "e", text: "karena", correct: true },
    ],
    explanation:
      "Kata karena memperkenalkan hubungan sebab untuk menjelaskan alasan rapat dipindahkan.",
  },
  {
    id: "twk-253",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Pendaftaran bisa ditempuh dengan berbagai cara. Misalnya, warga dapat mengirim formulir melalui pos. Hubungan makna apa yang paling menonjol antara kedua kalimat tersebut?",
    options: [
      {
        id: "a",
        text: "Pemberian contoh dari beragam cara pendaftaran yang tersedia",
        correct: true,
      },
      {
        id: "b",
        text: "Pertentangan antara pendaftaran langsung dan pengiriman pos",
        correct: false,
      },
      {
        id: "c",
        text: "Akibat dari keterbatasan akses warga terhadap formulir daring",
        correct: false,
      },
      {
        id: "d",
        text: "Urutan tahap pendaftaran dari pengisian hingga pengiriman pos",
        correct: false,
      },
      {
        id: "e",
        text: "Perincian seluruh syarat dokumen yang wajib dikirim via pos",
        correct: false,
      },
    ],
    explanation:
      "Kata misalnya menandai bahwa pengiriman formulir melalui pos merupakan satu contoh dari berbagai cara pendaftaran.",
  },
  {
    id: "twk-254",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Jadwal telah diumumkan sebulan lalu. Namun, banyak peserta belum mengetahuinya. Hubungan makna apa yang paling menonjol antara kedua kalimat tersebut?",
    options: [
      {
        id: "a",
        text: "Akibat langsung dari perubahan jadwal yang mendadak",
        correct: false,
      },
      {
        id: "b",
        text: "Urutan waktu antara pengumuman dan pelaksanaan acara",
        correct: false,
      },
      {
        id: "c",
        text: "Pertentangan antara pengumuman lama dan ketidaktahuan",
        correct: true,
      },
      {
        id: "d",
        text: "Pemberian contoh peserta yang melewatkan pengumuman resmi",
        correct: false,
      },
      {
        id: "e",
        text: "Perincian saluran komunikasi yang dipakai panitia pelaksana",
        correct: false,
      },
    ],
    explanation:
      "Konjungsi antarkalimat namun menandai pertentangan antara jadwal yang sudah lama diumumkan dan fakta peserta belum mengetahuinya.",
  },
  {
    id: "twk-255",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Panitia menerima tiga jenis berkas. Ketiganya ialah surat tugas, daftar hadir, dan laporan kegiatan. Hubungan makna apa yang paling menonjol antara kedua kalimat tersebut?",
    options: [
      {
        id: "a",
        text: "Perbandingan tingkat kepentingan ketiga jenis berkas panitia",
        correct: false,
      },
      {
        id: "b",
        text: "Pemberian sebagian contoh berkas yang boleh diserahkan peserta",
        correct: false,
      },
      {
        id: "c",
        text: "Urutan penyerahan berkas dari surat tugas sampai laporan akhir",
        correct: false,
      },
      {
        id: "d",
        text: "Pertentangan antara berkas administratif dan laporan kegiatan",
        correct: false,
      },
      {
        id: "e",
        text: "Perincian seluruh anggota dari tiga jenis berkas yang diterima",
        correct: true,
      },
    ],
    explanation:
      "Kalimat kedua merinci ketiga anggota kelompok berkas yang sebelumnya diperkenalkan pada kalimat pertama.",
  },
  {
    id: "twk-256",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Saluran air di depan kantor tersumbat. Akibatnya, halaman tergenang saat hujan. Hubungan makna apa yang paling menonjol antara kedua kalimat tersebut?",
    options: [
      {
        id: "a",
        text: "Pertentangan antara kondisi saluran air dan curah hujan",
        correct: false,
      },
      {
        id: "b",
        text: "Akibat berupa genangan halaman dari saluran tersumbat",
        correct: true,
      },
      {
        id: "c",
        text: "Perincian titik genangan air di sekitar bangunan kantor",
        correct: false,
      },
      {
        id: "d",
        text: "Pemberian contoh kerusakan fasilitas akibat musim penghujan",
        correct: false,
      },
      {
        id: "e",
        text: "Syarat pembersihan saluran agar halaman kantor tetap kering",
        correct: false,
      },
    ],
    explanation:
      "Penanda akibatnya menunjukkan bahwa genangan di halaman merupakan dampak langsung dari saluran air yang tersumbat.",
  },
  {
    id: "twk-257",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Tim menyelesaikan kunjungan lapangan pada pagi hari. Sesudah itu, mereka menyusun laporan di kantor. Hubungan makna apa yang paling menonjol antara kedua kalimat tersebut?",
    options: [
      {
        id: "a",
        text: "Pertentangan antara kegiatan lapangan dan pekerjaan di kantor",
        correct: false,
      },
      {
        id: "b",
        text: "Pemberian contoh tugas tim setelah melakukan kunjungan pagi",
        correct: false,
      },
      {
        id: "c",
        text: "Perincian isi laporan yang ditulis tim selama di kantor",
        correct: false,
      },
      {
        id: "d",
        text: "Urutan waktu antara selesainya kunjungan dan penyusunan laporan",
        correct: true,
      },
      {
        id: "e",
        text: "Sebab mengapa kunjungan lapangan harus dilakukan pada pagi hari",
        correct: false,
      },
    ],
    explanation:
      "Ungkapan sesudah itu mengurutkan dua peristiwa secara kronologis dari kunjungan lapangan ke penyusunan laporan.",
  },
  {
    id: "twk-258",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Kalimat draf berbunyi ‘Semua berkas diperiksa dikantor pusat.’ Perbaikan mana yang tepat untuk bagian yang bermasalah?",
    options: [
      { id: "a", text: "Mengganti diperiksa dengan di periksa", correct: false },
      { id: "b", text: "Mengganti dikantor dengan di kantor", correct: true },
      { id: "c", text: "Menghapus kata Semua di awal kalimat", correct: false },
      { id: "d", text: "Mengubah pusat menjadi huruf kapital Pusat", correct: false },
      { id: "e", text: "Menambahkan tanda koma setelah kata berkas", correct: false },
    ],
    explanation:
      "Menurut EYD V, kata depan di yang menunjukkan tempat ditulis terpisah dari kata yang mengikutinya, sehingga baku ditulis di kantor.",
  },
  {
    id: "twk-259",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Kalimat draf berbunyi ‘Para peserta-peserta telah duduk dengan tertib.’ Perbaikan mana yang tepat untuk bagian yang bermasalah?",
    options: [
      { id: "a", text: "Menghapus kata telah sebelum kata duduk", correct: false },
      { id: "b", text: "Mengganti kata dengan menjadi secara tertib", correct: false },
      { id: "c", text: "Menambahkan tanda koma setelah peserta-peserta", correct: false },
      { id: "d", text: "Menghapus kata Para agar tidak bermakna ganda", correct: true },
      { id: "e", text: "Mengubah kata duduk menjadi menduduki kursi", correct: false },
    ],
    explanation:
      "Kata ulang peserta-peserta sudah bermakna jamak sehingga penanda jamak para bersifat mubazir dan cukup dihapus.",
  },
  {
    id: "twk-260",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Kalimat draf berbunyi ‘Nama lengkap harus di tulis dengan huruf kapital.’ Perbaikan mana yang tepat untuk bagian yang bermasalah?",
    options: [
      { id: "a", text: "Mengganti di tulis dengan ditulis", correct: true },
      { id: "b", text: "Menghapus kata dengan sebelum huruf", correct: false },
      { id: "c", text: "Mengubah kata harus menjadi wajib diisi", correct: false },
      { id: "d", text: "Mengganti huruf kapital dengan huruf besar", correct: false },
      { id: "e", text: "Menambahkan tanda koma setelah kata lengkap", correct: false },
    ],
    explanation:
      "Sesuai EYD V, imbuhan pasif di- ditulis serangkai dengan kata kerja dasarnya sehingga bentuk bakunya adalah ditulis.",
  },
  {
    id: "twk-261",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Kalimat draf berbunyi ‘Tim merubah jadwal setelah menerima masukan.’ Perbaikan mana yang tepat untuk bagian yang bermasalah?",
    options: [
      { id: "a", text: "Mengganti kata setelah menjadi sesudah", correct: false },
      { id: "b", text: "Mengubah kata masukan menjadi masukkan", correct: false },
      { id: "c", text: "Menambahkan tanda koma sebelum setelah", correct: false },
      { id: "d", text: "Menghapus kata menerima sebelum masukan", correct: false },
      { id: "e", text: "Mengganti kata merubah menjadi mengubah", correct: true },
    ],
    explanation:
      "Menurut KBBI, kata dasar yang tepat ialah ubah sehingga bentuk berawalan meng- yang baku adalah mengubah, bukan merubah.",
  },
  {
    id: "twk-262",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Kalimat draf berbunyi ‘Kami menambah loket agar supaya antrean berkurang.’ Perbaikan mana yang tepat untuk bagian yang bermasalah?",
    options: [
      { id: "a", text: "Mengubah kata antrean menjadi antrian", correct: false },
      { id: "b", text: "Menambahkan tanda koma setelah kata loket", correct: false },
      { id: "c", text: "Menghapus kata agar sebelum supaya", correct: true },
      { id: "d", text: "Mengganti kata menambah menjadi menambahkan", correct: false },
      { id: "e", text: "Mengubah kata berkurang menjadi dikurangi", correct: false },
    ],
    explanation:
      "Kata agar dan supaya sama-sama menandai tujuan sehingga pemakaian keduanya bersamaan mubazir dan cukup gunakan salah satunya.",
  },
  {
    id: "twk-263",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Bagaimana status usulan yang kami kirim bulan lalu? Mohon informasi mengenai tahap pemeriksaannya.’ Apa tujuan utama penulis?",
    options: [
      {
        id: "a",
        text: "Menolak hasil pemeriksaan atas usulan bulan lalu",
        correct: false,
      },
      {
        id: "b",
        text: "Meminta keterangan perkembangan usulan bulan lalu",
        correct: true,
      },
      {
        id: "c",
        text: "Menjelaskan prosedur pengajuan usulan kepada pihak penerima",
        correct: false,
      },
      {
        id: "d",
        text: "Mengajak penerima ikut menyusun usulan kegiatan baru",
        correct: false,
      },
      {
        id: "e",
        text: "Melaporkan perubahan jadwal pemeriksaan berkas usulan",
        correct: false,
      },
    ],
    explanation:
      "Kalimat tanya dan permohonan informasi tersebut menunjukkan tujuan penulis untuk meminta penjelasan mengenai perkembangan usulan.",
  },
  {
    id: "twk-264",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Mulai awal tahun, masa peminjaman buku menjadi dua minggu. Sebelumnya setiap anggota mendapat waktu satu minggu.’ Apa tujuan utama penulis?",
    options: [
      {
        id: "a",
        text: "Meminta penjelasan mengapa batas pinjam hanya satu minggu",
        correct: false,
      },
      {
        id: "b",
        text: "Mengajak anggota mengembalikan buku sebelum batas waktu",
        correct: false,
      },
      {
        id: "c",
        text: "Menilai tingkat kedisiplinan anggota dalam meminjam buku",
        correct: false,
      },
      {
        id: "d",
        text: "Menyampaikan perubahan ketentuan masa peminjaman buku",
        correct: true,
      },
      {
        id: "e",
        text: "Menjelaskan langkah pendaftaran anggota perpustakaan baru",
        correct: false,
      },
    ],
    explanation:
      "Perbandingan aturan lama satu minggu dengan aturan baru dua minggu bertujuan menginformasikan perubahan kebijakan peminjaman.",
  },
  {
    id: "twk-265",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Pilih layanan yang dibutuhkan, isi data pemohon, lalu simpan tanda terima yang muncul.’ Apa tujuan utama penulis?",
    options: [
      {
        id: "a",
        text: "Menjelaskan urutan langkah untuk menggunakan layanan",
        correct: true,
      },
      {
        id: "b",
        text: "Menyampaikan perubahan syarat dokumen bagi pemohon baru",
        correct: false,
      },
      {
        id: "c",
        text: "Menilai kemudahan tampilan tanda terima pada sistem",
        correct: false,
      },
      {
        id: "d",
        text: "Meminta pemohon menjelaskan kendala pengisian data",
        correct: false,
      },
      {
        id: "e",
        text: "Mengajak warga membandingkan beberapa jenis layanan",
        correct: false,
      },
    ],
    explanation:
      "Rangkaian kata kerja imperatif pilih, isi, lalu simpan disusun sebagai petunjuk langkah kerja bagi pengguna layanan.",
  },
  {
    id: "twk-266",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Mari ikut membersihkan taman kota pada Minggu pagi. Ajak pula keluarga dan sahabat Anda.’ Apa tujuan utama penulis?",
    options: [
      {
        id: "a",
        text: "Menjelaskan tahapan kerja bakti di area taman kota",
        correct: false,
      },
      {
        id: "b",
        text: "Menyampaikan perubahan jadwal kunjungan taman pada Minggu",
        correct: false,
      },
      {
        id: "c",
        text: "Mengajak pembaca ikut membersihkan taman kota",
        correct: true,
      },
      {
        id: "d",
        text: "Menilai kebersihan taman kota setelah dikunjungi warga",
        correct: false,
      },
      {
        id: "e",
        text: "Meminta laporan jumlah peserta yang hadir pada Minggu pagi",
        correct: false,
      },
    ],
    explanation:
      "Pemakaian kata mari dan ajak merupakan ciri teks persuasif yang bertujuan mendorong partisipasi pembaca.",
  },
  {
    id: "twk-267",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Kelas sore berhasil menambah jumlah pengunjung. Sayangnya, kehadiran peserta belum konsisten sehingga metode pendampingan perlu ditinjau.’ Apa tujuan utama penulis?",
    options: [
      {
        id: "a",
        text: "Mengajak warga mendaftar pada jadwal kelas sore terbaru",
        correct: false,
      },
      {
        id: "b",
        text: "Menjelaskan tata cara pelaksanaan metode pendampingan",
        correct: false,
      },
      {
        id: "c",
        text: "Meminta data kehadiran pengunjung di luar jam kelas sore",
        correct: false,
      },
      {
        id: "d",
        text: "Mengumumkan penutupan kelas sore karena peserta tidak rutin",
        correct: false,
      },
      {
        id: "e",
        text: "Menilai capaian dan kekurangan pelaksanaan kelas sore",
        correct: true,
      },
    ],
    explanation:
      "Penulis menimbang keberhasilan penambahan pengunjung sekaligus kelemahan konsistensi peserta sebagai evaluasi hasil kegiatan.",
  },
  {
    id: "twk-268",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Warga tidak lagi membayar untuk memperoleh kartu anggota. Hal itu meringankan beban keluarga yang mendaftar bersama.’ Bagian mana yang dirujuk oleh ungkapan ‘hal itu’?",
    options: [
      {
        id: "a",
        text: "Penghapusan biaya pembuatan kartu anggota",
        correct: true,
      },
      {
        id: "b",
        text: "Pendaftaran seluruh keluarga secara bersamaan",
        correct: false,
      },
      {
        id: "c",
        text: "Kewajiban warga memiliki kartu anggota resmi",
        correct: false,
      },
      {
        id: "d",
        text: "Pengurangan syarat dokumen bagi keluarga besar",
        correct: false,
      },
      {
        id: "e",
        text: "Pembatasan jumlah kartu anggota tiap keluarga",
        correct: false,
      },
    ],
    explanation:
      "Ungkapan hal itu merujuk pada klausa sebelumnya, yakni warga tidak lagi membayar biaya untuk memperoleh kartu anggota.",
  },
  {
    id: "twk-269",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Loket kini tetap buka sampai malam. Hal itu memudahkan warga yang bekerja pada siang hari.’ Bagian mana yang dirujuk oleh ungkapan ‘hal itu’?",
    options: [
      {
        id: "a",
        text: "Kepadatan jadwal kerja warga pada siang hari",
        correct: false,
      },
      {
        id: "b",
        text: "Penutupan sementara loket layanan di pagi hari",
        correct: false,
      },
      {
        id: "c",
        text: "Perpanjangan jam buka loket hingga malam hari",
        correct: true,
      },
      {
        id: "d",
        text: "Kemudahan syarat antrean bagi pekerja kantoran",
        correct: false,
      },
      {
        id: "e",
        text: "Pembagian waktu kunjungan warga berdasarkan profesi",
        correct: false,
      },
    ],
    explanation:
      "Rujukan hal itu mengacu langsung pada pernyataan bahwa loket kini tetap buka sampai malam.",
  },
  {
    id: "twk-270",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Sejak Senin, reservasi wajib dilakukan melalui situs lembaga. Hal itu mengurangi kebutuhan formulir kertas.’ Bagian mana yang dirujuk oleh ungkapan ‘hal itu’?",
    options: [
      {
        id: "a",
        text: "Pemilihan hari Senin sebagai awal pekan layanan",
        correct: false,
      },
      {
        id: "b",
        text: "Pengurangan stok formulir cetak di ruang tunggu",
        correct: false,
      },
      {
        id: "c",
        text: "Pembaruan tampilan beranda situs resmi lembaga",
        correct: false,
      },
      {
        id: "d",
        text: "Kewajiban reservasi melalui situs lembaga",
        correct: true,
      },
      {
        id: "e",
        text: "Larangan membawa dokumen kertas saat berkunjung",
        correct: false,
      },
    ],
    explanation:
      "Peristiwa yang mengurangi pemakaian formulir kertas adalah kewajiban melakukan reservasi daring melalui situs lembaga.",
  },
  {
    id: "twk-271",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Unit perizinan kini menempati gedung di dekat terminal. Hal itu memperpendek perjalanan warga dari stasiun bus.’ Bagian mana yang dirujuk oleh ungkapan ‘hal itu’?",
    options: [
      {
        id: "a",
        text: "Pembangunan stasiun bus baru di sekitar terminal",
        correct: false,
      },
      {
        id: "b",
        text: "Perpindahan unit perizinan ke gedung dekat terminal",
        correct: true,
      },
      {
        id: "c",
        text: "Penambahan rute angkutan umum menuju kantor lama",
        correct: false,
      },
      {
        id: "d",
        text: "Pemendekan waktu tunggu pengurusan izin di loket",
        correct: false,
      },
      {
        id: "e",
        text: "Peningkatan jumlah warga yang naik transportasi bus",
        correct: false,
      },
    ],
    explanation:
      "Ungkapan hal itu merujuk pada kepindahan unit perizinan ke gedung dekat terminal yang memperdekat jarak dari stasiun bus.",
  },
  {
    id: "twk-272",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Dua pegawai baru mulai bertugas mendampingi tiga pegawai lama. Hal itu memungkinkan dua loket beroperasi bersamaan.’ Bagian mana yang dirujuk oleh ungkapan ‘hal itu’?",
    options: [
      {
        id: "a",
        text: "Pembukaan dua loket layanan pada jam yang sama",
        correct: false,
      },
      {
        id: "b",
        text: "Pemindahan tiga pegawai lama ke unit pelayanan lain",
        correct: false,
      },
      {
        id: "c",
        text: "Pelatihan khusus bagi pegawai lama sebelum bertugas",
        correct: false,
      },
      {
        id: "d",
        text: "Pembagian jadwal bergilir antara dua kelompok pegawai",
        correct: false,
      },
      {
        id: "e",
        text: "Bertugasnya dua pegawai baru mendampingi pegawai lama",
        correct: true,
      },
    ],
    explanation:
      "Hal itu mengacu pada bertambahnya petugas melalui dua pegawai baru yang mendampingi tiga pegawai lama sehingga dua loket bisa dibuka bersama.",
  },
  {
    id: "twk-273",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Tahun ini desa memiliki delapan ruang belajar. Tahun lalu jumlahnya hanya lima.’ Bagaimana status informasi pada kalimat kedua terhadap kalimat pertama?",
    options: [
      {
        id: "a",
        text: "Contoh konkret penggunaan ruang belajar di desa",
        correct: false,
      },
      {
        id: "b",
        text: "Perbandingan dengan jumlah ruang tahun lalu",
        correct: true,
      },
      {
        id: "c",
        text: "Penyebab langsung bertambahnya tiga ruang belajar",
        correct: false,
      },
      {
        id: "d",
        text: "Perkiraan jumlah ruang belajar pada tahun depan",
        correct: false,
      },
      {
        id: "e",
        text: "Saran pengelolaan delapan ruang belajar milik desa",
        correct: false,
      },
    ],
    explanation:
      "Data lima ruang belajar pada tahun lalu berfungsi sebagai pembanding terhadap keadaan delapan ruang belajar tahun ini.",
  },
  {
    id: "twk-274",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Jumlah pendaftar meningkat sejak Januari. Jika tren berlanjut, ruang tunggu diperkirakan penuh pada Juli.’ Bagaimana status informasi pada kalimat kedua terhadap kalimat pertama?",
    options: [
      {
        id: "a",
        text: "Perbandingan kapasitas ruang tunggu sejak Januari",
        correct: false,
      },
      {
        id: "b",
        text: "Penyebab eksplisit meningkatnya jumlah pendaftar",
        correct: false,
      },
      {
        id: "c",
        text: "Saran perluasan ruang tunggu sebelum bulan Juli",
        correct: false,
      },
      {
        id: "d",
        text: "Perkiraan kondisi ruang tunggu pada Juli",
        correct: true,
      },
      {
        id: "e",
        text: "Contoh konkret kepadatan pendaftar di awal tahun",
        correct: false,
      },
    ],
    explanation:
      "Kata jika dan diperkirakan menandai bahwa kalimat kedua berisi prediksi bersyarat untuk waktu mendatang.",
  },
  {
    id: "twk-275",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Waktu tunggu masih terlalu panjang. Sebaiknya pengelola membuka loket tambahan pada jam sibuk.’ Bagaimana status informasi pada kalimat kedua terhadap kalimat pertama?",
    options: [
      {
        id: "a",
        text: "Saran perbaikan untuk mengurangi lamanya waktu tunggu",
        correct: true,
      },
      {
        id: "b",
        text: "Penyebab langsung mengapa waktu tunggu terasa panjang",
        correct: false,
      },
      {
        id: "c",
        text: "Perbandingan jumlah loket saat sepi dan jam sibuk",
        correct: false,
      },
      {
        id: "d",
        text: "Perkiraan waktu tunggu setelah loket tambahan dibuka",
        correct: false,
      },
      {
        id: "e",
        text: "Contoh konkret keluhan pemohon pada jam pelayanan",
        correct: false,
      },
    ],
    explanation:
      "Kata sebaiknya menunjukkan bahwa kalimat kedua menyampaikan rekomendasi untuk memperbaiki masalah waktu tunggu.",
  },
  {
    id: "twk-276",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Beberapa fasilitas dapat digunakan tanpa biaya. Salah satunya ialah ruang baca anak.’ Bagaimana status informasi pada kalimat kedua terhadap kalimat pertama?",
    options: [
      {
        id: "a",
        text: "Perbandingan tarif ruang baca anak dengan ruang lain",
        correct: false,
      },
      {
        id: "b",
        text: "Saran agar ruang baca anak dibuka tanpa biaya",
        correct: false,
      },
      {
        id: "c",
        text: "Contoh konkret fasilitas yang dipakai gratis",
        correct: true,
      },
      {
        id: "d",
        text: "Penyebab mengapa beberapa fasilitas digratiskan",
        correct: false,
      },
      {
        id: "e",
        text: "Perkiraan bertambahnya fasilitas gratis bagi anak",
        correct: false,
      },
    ],
    explanation:
      "Ungkapan salah satunya menandai bahwa ruang baca anak merupakan contoh khusus dari fasilitas tanpa biaya.",
  },
  {
    id: "twk-277",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Kegiatan ditunda satu hari. Penyebabnya adalah keterlambatan pengiriman bahan.’ Bagaimana status informasi pada kalimat kedua terhadap kalimat pertama?",
    options: [
      {
        id: "a",
        text: "Perkiraan dampak penundaan kegiatan selama satu hari",
        correct: false,
      },
      {
        id: "b",
        text: "Saran percepatan pengiriman bahan sebelum kegiatan",
        correct: false,
      },
      {
        id: "c",
        text: "Perbandingan jadwal pengiriman bahan lama dan baru",
        correct: false,
      },
      {
        id: "d",
        text: "Contoh konkret kendala teknis selama pelaksanaan acara",
        correct: false,
      },
      {
        id: "e",
        text: "Sebab penundaan yang dinyatakan secara langsung",
        correct: true,
      },
    ],
    explanation:
      "Kata penyebabnya menyatakan secara langsung alasan terjadinya penundaan kegiatan pada kalimat pertama.",
  },
  {
    id: "twk-278",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Koleksi langka perpustakaan itu merupakan “tambang ilmu” bagi peneliti sejarah. Apa makna bagian yang diapit tanda petik dalam konteks tersebut?",
    options: [
      {
        id: "a",
        text: "Lokasi penyimpanan benda bersejarah bawah tanah",
        correct: false,
      },
      {
        id: "b",
        text: "Sumber pengetahuan yang sangat kaya untuk digali",
        correct: true,
      },
      {
        id: "c",
        text: "Usaha pencarian dana untuk merawat koleksi langka",
        correct: false,
      },
      {
        id: "d",
        text: "Aturan ketat peminjaman buku bagi peneliti sejarah",
        correct: false,
      },
      {
        id: "e",
        text: "Daftar panjang judul arsip yang belum dikatalogkan",
        correct: false,
      },
    ],
    explanation:
      "Ungkapan kiasan tambang ilmu mengibaratkan koleksi langka tersebut sebagai sumber pengetahuan yang sangat kaya bagi peneliti.",
  },
  {
    id: "twk-279",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Penyediaan tenda menjadi “jembatan sementara” sampai gedung baru dapat digunakan. Apa makna bagian yang diapit tanda petik dalam konteks tersebut?",
    options: [
      {
        id: "a",
        text: "Jalan penghubung fisik antara tenda dan gedung baru",
        correct: false,
      },
      {
        id: "b",
        text: "Bangunan utama yang menggantikan fungsi gedung lama",
        correct: false,
      },
      {
        id: "c",
        text: "Anggaran darurat untuk mempercepat pembangunan gedung",
        correct: false,
      },
      {
        id: "d",
        text: "Solusi peralihan sementara sebelum gedung siap dipakai",
        correct: true,
      },
      {
        id: "e",
        text: "Kesepakatan kerja sama antara pengelola dan kontraktor",
        correct: false,
      },
    ],
    explanation:
      "Keterangan batas waktu sampai gedung baru digunakan menunjukkan bahwa tenda berperan sebagai jalan keluar sementara.",
  },
  {
    id: "twk-280",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Penggunaan sistem terpadu menjadi “titik balik” setelah bertahun-tahun layanan terus memburuk. Apa makna bagian yang diapit tanda petik dalam konteks tersebut?",
    options: [
      {
        id: "a",
        text: "Perubahan arah penting menuju perbaikan",
        correct: true,
      },
      {
        id: "b",
        text: "Pengembalian cara kerja layanan ke prosedur lama",
        correct: false,
      },
      {
        id: "c",
        text: "Batas akhir pemakaian sistem sebelum diganti lagi",
        correct: false,
      },
      {
        id: "d",
        text: "Lokasi pusat kendali seluruh data layanan terpadu",
        correct: false,
      },
      {
        id: "e",
        text: "Hambatan utama yang menghentikan peningkatan mutu",
        correct: false,
      },
    ],
    explanation:
      "Ungkapan titik balik bermakna kiasan sebagai saat penting terjadinya perubahan arah dari kondisi memburuk menuju perbaikan.",
  },
  {
    id: "twk-281",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Pimpinan meminta tim menemukan “akar masalah” sebelum membeli peralatan baru. Apa makna bagian yang diapit tanda petik dalam konteks tersebut?",
    options: [
      {
        id: "a",
        text: "Daftar kerusakan ringan pada peralatan kantor lama",
        correct: false,
      },
      {
        id: "b",
        text: "Rincian biaya pembelian perangkat yang paling mahal",
        correct: false,
      },
      {
        id: "c",
        text: "Penyebab mendasar yang menjadi pokok persoalan",
        correct: true,
      },
      {
        id: "d",
        text: "Pihak yang paling bertanggung jawab atas keluhan tim",
        correct: false,
      },
      {
        id: "e",
        text: "Dampak lanjutan jika pembelian alat baru tertunda",
        correct: false,
      },
    ],
    explanation:
      "Akar masalah berarti pokok persoalan atau sumber penyebab mendasar yang perlu dikenali sebelum menentukan solusi.",
  },
  {
    id: "twk-282",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Dalam penyelesaian sengketa itu, juru bahasa menjadi “tumpuan” tim perunding. Apa makna bagian yang diapit tanda petik dalam konteks tersebut?",
    options: [
      {
        id: "a",
        text: "Pihak penengah yang menentukan putusan akhir sengketa",
        correct: false,
      },
      {
        id: "b",
        text: "Sasaran kritik utama ketika perundingan mengalami buntu",
        correct: false,
      },
      {
        id: "c",
        text: "Pencatat resmi seluruh dokumen kesepakatan perunding",
        correct: false,
      },
      {
        id: "d",
        text: "Wakil dari salah satu pihak yang bersengketa di forum",
        correct: false,
      },
      {
        id: "e",
        text: "Orang yang menjadi andalan utama bagi tim perunding",
        correct: true,
      },
    ],
    explanation:
      "Kata tumpuan digunakan secara kiasan untuk menyatakan pihak yang sangat diandalkan oleh tim perunding.",
  },
  {
    id: "twk-283",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Layanan baru mempercepat penyelesaian setiap permohonan.’ Laporan baru mencantumkan jam buka loket pada dua periode. Data tambahan mana yang paling dibutuhkan untuk menguji klaim itu?",
    options: [
      {
        id: "a",
        text: "Jumlah petugas yang berjaga pada jam buka loket",
        correct: false,
      },
      {
        id: "b",
        text: "Catatan waktu masuk dan selesai tiap permohonan",
        correct: true,
      },
      {
        id: "c",
        text: "Daftar jenis layanan yang tersedia pada loket baru",
        correct: false,
      },
      {
        id: "d",
        text: "Luas ruang tunggu pemohon pada kedua periode itu",
        correct: false,
      },
      {
        id: "e",
        text: "Biaya pemeliharaan loket selama jam operasional",
        correct: false,
      },
    ],
    explanation:
      "Kecepatan penyelesaian diukur dari selang waktu masuk hingga selesai per permohonan, bukan sekadar dari jam buka loket.",
  },
  {
    id: "twk-284",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Aplikasi mengurangi pengeluaran kantor.’ Penulis hanya menyebut berkurangnya penggunaan kertas. Data tambahan mana yang paling dibutuhkan untuk menguji klaim itu?",
    options: [
      {
        id: "a",
        text: "Jumlah halaman kertas yang dicetak tiap pegawai",
        correct: false,
      },
      {
        id: "b",
        text: "Daftar fitur aplikasi yang paling sering digunakan",
        correct: false,
      },
      {
        id: "c",
        text: "Lama waktu pelatihan pegawai untuk memakai aplikasi",
        correct: false,
      },
      {
        id: "d",
        text: "Total biaya operasional sebelum dan sesudah aplikasi",
        correct: true,
      },
      {
        id: "e",
        text: "Jumlah pemasok alat tulis yang bekerja sama dengan kantor",
        correct: false,
      },
    ],
    explanation:
      "Berkurangnya kertas belum tentu menurunkan pengeluaran total jika biaya operasional aplikasi justru lebih besar, sehingga data biaya sebelum dan sesudah diperlukan.",
  },
  {
    id: "twk-285",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Survei ini menjangkau seluruh kecamatan.’ Laporan hanya menyebut jumlah responden secara keseluruhan. Data tambahan mana yang paling dibutuhkan untuk menguji klaim itu?",
    options: [
      {
        id: "a",
        text: "Persebaran jumlah responden berdasarkan tiap kecamatan",
        correct: true,
      },
      {
        id: "b",
        text: "Rata-rata usia responden yang mengisi formulir survei",
        correct: false,
      },
      {
        id: "c",
        text: "Jumlah pertanyaan yang dijawab lengkap oleh responden",
        correct: false,
      },
      {
        id: "d",
        text: "Durasi pengumpulan data survei dari awal hingga akhir",
        correct: false,
      },
      {
        id: "e",
        text: "Persentase responden yang mengisi survei secara daring",
        correct: false,
      },
    ],
    explanation:
      "Jumlah total responden tidak membuktikan seluruh kecamatan terwakili; dibutuhkan rincian persebaran responden di tiap kecamatan.",
  },
  {
    id: "twk-286",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Sebanyak 80% pemohon sudah dilayani.’ Laporan hanya mencatat bahwa 160 pemohon selesai dilayani. Data tambahan mana yang paling dibutuhkan untuk menguji klaim itu?",
    options: [
      {
        id: "a",
        text: "Rata-rata waktu tunggu dari 160 pemohon tersebut",
        correct: false,
      },
      {
        id: "b",
        text: "Rincian jenis layanan yang diminta oleh 160 pemohon",
        correct: false,
      },
      {
        id: "c",
        text: "Jumlah seluruh pemohon yang menjadi dasar persentase",
        correct: true,
      },
      {
        id: "d",
        text: "Jumlah loket yang dibuka selama pelayanan berlangsung",
        correct: false,
      },
      {
        id: "e",
        text: "Tingkat kepuasan pemohon setelah selesai dilayani",
        correct: false,
      },
    ],
    explanation:
      "Untuk memastikan apakah 160 pemohon setara dengan 80%, angka tersebut harus dibandingkan dengan jumlah keseluruhan pemohon.",
  },
  {
    id: "twk-287",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Setelah panduan diperbarui, jumlah berkas yang dikembalikan untuk revisi menurun.’ Belum ada angka pembanding. Data tambahan mana yang paling dibutuhkan untuk menguji klaim itu?",
    options: [
      {
        id: "a",
        text: "Jumlah halaman yang ditambahkan pada panduan baru",
        correct: false,
      },
      {
        id: "b",
        text: "Daftar petugas yang ikut menyusun pembaruan panduan",
        correct: false,
      },
      {
        id: "c",
        text: "Jumlah pemohon yang mengunduh panduan versi terbaru",
        correct: false,
      },
      {
        id: "d",
        text: "Rata-rata lama waktu pemohon memperbaiki satu berkas",
        correct: false,
      },
      {
        id: "e",
        text: "Jumlah berkas revisi sebelum dan sesudah",
        correct: true,
      },
    ],
    explanation:
      "Klaim penurunan revisi hanya dapat diuji dengan membandingkan jumlah berkas yang dikembalikan pada periode sebelum dan sesudah panduan diperbarui.",
  },
  {
    id: "twk-288",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Warga mendaftarkan diri di balai desa. Surat yang telah selesai harus diambil di kantor kecamatan.’ Simpulan mana yang pasti sesuai dengan informasi tersebut?",
    options: [
      {
        id: "a",
        text: "Pendaftaran dan pengambilan surat berlangsung di lokasi berbeda",
        correct: true,
      },
      {
        id: "b",
        text: "Surat yang didaftarkan warga selalu selesai pada hari yang sama",
        correct: false,
      },
      {
        id: "c",
        text: "Warga dapat mengambil surat melalui perwakilan di balai desa",
        correct: false,
      },
      {
        id: "d",
        text: "Kantor kecamatan hanya melayani warga dari satu balai desa",
        correct: false,
      },
      {
        id: "e",
        text: "Petugas balai desa mengantarkan surat selesai ke rumah warga",
        correct: false,
      },
    ],
    explanation:
      "Teks menyebut secara eksplisit dua tempat berbeda untuk dua tahap layanan, yaitu balai desa dan kantor kecamatan.",
  },
  {
    id: "twk-289",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Panitia baru menentukan jam layanan Senin hingga Jumat. Usulan pembukaan loket pada Sabtu masih dibahas.’ Simpulan mana yang pasti sesuai dengan informasi tersebut?",
    options: [
      {
        id: "a",
        text: "Loket layanan dipastikan tutup permanen pada setiap hari Sabtu",
        correct: false,
      },
      {
        id: "b",
        text: "Usulan pembukaan loket hari Sabtu telah disetujui sebagian panitia",
        correct: false,
      },
      {
        id: "c",
        text: "Keputusan mengenai jadwal layanan hari Sabtu belum ditetapkan",
        correct: true,
      },
      {
        id: "d",
        text: "Jam layanan Senin hingga Jumat akan dikurangi jika Sabtu dibuka",
        correct: false,
      },
      {
        id: "e",
        text: "Jumlah pengunjung hari Sabtu diperkirakan lebih sedikit dari Jumat",
        correct: false,
      },
    ],
    explanation:
      "Karena usulan pembukaan loket pada Sabtu masih dibahas, maka belum ada keputusan final mengenai jadwal hari Sabtu.",
  },
  {
    id: "twk-290",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Loket tatap muka ditutup selama renovasi. Permintaan salinan dokumen masih bisa dikirim melalui aplikasi.’ Simpulan mana yang pasti sesuai dengan informasi tersebut?",
    options: [
      {
        id: "a",
        text: "Seluruh layanan instansi berhenti total sampai renovasi selesai",
        correct: false,
      },
      {
        id: "b",
        text: "Pemohon tetap dapat mengajukan sebagian layanan secara daring",
        correct: true,
      },
      {
        id: "c",
        text: "Salinan dokumen yang diminta lewat aplikasi selesai dalam sehari",
        correct: false,
      },
      {
        id: "d",
        text: "Renovasi loket dilakukan untuk mengganti seluruh layanan tatap muka",
        correct: false,
      },
      {
        id: "e",
        text: "Pemohon wajib datang ke kantor untuk mengaktifkan akun aplikasi",
        correct: false,
      },
    ],
    explanation:
      "Masih dibukanya permintaan salinan dokumen lewat aplikasi memastikan sebagian layanan tetap tersedia secara daring selama renovasi.",
  },
  {
    id: "twk-291",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Masa pendaftaran berakhir pada Kamis. Pemeriksaan berkas baru dimulai Jumat pagi.’ Simpulan mana yang pasti sesuai dengan informasi tersebut?",
    options: [
      {
        id: "a",
        text: "Pemeriksaan berkas selesai dilakukan seluruhnya pada Jumat siang",
        correct: false,
      },
      {
        id: "b",
        text: "Pendaftar masih boleh melengkapi berkas setelah Jumat pagi",
        correct: false,
      },
      {
        id: "c",
        text: "Panitia sudah memeriksa sebagian berkas sebelum hari Kamis",
        correct: false,
      },
      {
        id: "d",
        text: "Pemeriksaan berkas dilakukan setelah masa pendaftaran ditutup",
        correct: true,
      },
      {
        id: "e",
        text: "Semua berkas yang masuk hingga Kamis pasti lolos pemeriksaan",
        correct: false,
      },
    ],
    explanation:
      "Jumat pagi datang sesudah Kamis, sehingga pemeriksaan berkas berlangsung setelah masa pendaftaran berakhir.",
  },
  {
    id: "twk-292",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Data peserta tahun lalu otomatis berlaku untuk tahun ini. Formulir hanya perlu diisi oleh peserta baru.’ Simpulan mana yang pasti sesuai dengan informasi tersebut?",
    options: [
      {
        id: "a",
        text: "Peserta baru dapat memakai data milik peserta tahun sebelumnya",
        correct: false,
      },
      {
        id: "b",
        text: "Jumlah peserta tahun ini dibatasi sesuai kuota tahun lalu",
        correct: false,
      },
      {
        id: "c",
        text: "Peserta tahun lalu wajib memperbarui formulir jika berganti alamat",
        correct: false,
      },
      {
        id: "d",
        text: "Formulir pendaftaran tahun ini memiliki format berbeda dari lalu",
        correct: false,
      },
      {
        id: "e",
        text: "Peserta tahun lalu tidak perlu mengisi formulir pendaftaran lagi",
        correct: true,
      },
    ],
    explanation:
      "Berlakunya data tahun lalu secara otomatis serta pembatasan pengisian formulir untuk peserta baru meniadakan kewajiban daftar ulang bagi peserta lama.",
  },
  {
    id: "twk-293",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Tiga pengunjung pertama menyukai ruang baru. Berarti seluruh warga kota puas dengan rancangan itu.’ Apa kelemahan utama penalaran dalam simpulan penulis?",
    options: [
      {
        id: "a",
        text: "Menyamakan kepuasan warga dengan besarnya biaya rancangan ruang",
        correct: false,
      },
      {
        id: "b",
        text: "Menggeneralisasi seluruh warga dari tiga pengunjung",
        correct: true,
      },
      {
        id: "c",
        text: "Menganggap urutan kunjungan sebagai bukti kualitas rancangan ruang",
        correct: false,
      },
      {
        id: "d",
        text: "Mengabaikan kemungkinan ketiga pengunjung itu salah melihat ruang",
        correct: false,
      },
      {
        id: "e",
        text: "Menyamakan rencana pembangunan ruang baru dengan hasil akhirnya",
        correct: false,
      },
    ],
    explanation:
      "Tanggapan tiga pengunjung pertama merupakan sampel sangat terbatas yang tidak dapat digeneralisasi mewakili seluruh warga kota.",
  },
  {
    id: "twk-294",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Setelah warna dinding diubah, jumlah peminjam bertambah. Jadi, perubahan warna pasti penyebab kenaikan tersebut.’ Apa kelemahan utama penalaran dalam simpulan penulis?",
    options: [
      {
        id: "a",
        text: "Menarik simpulan umum dari sedikit peminjam yang datang",
        correct: false,
      },
      {
        id: "b",
        text: "Menyamakan rencana pengecatan dinding dengan jumlah peminjam",
        correct: false,
      },
      {
        id: "c",
        text: "Menganggap ketiadaan keluhan peminjam sebagai bukti kepuasan",
        correct: false,
      },
      {
        id: "d",
        text: "Menganggap urutan waktu pasti menjadi sebab hasil",
        correct: true,
      },
      {
        id: "e",
        text: "Mengabaikan perbandingan antara warna dinding lama dan baru",
        correct: false,
      },
    ],
    explanation:
      "Peristiwa yang terjadi lebih dahulu belum tentu menjadi penyebab peristiwa berikutnya tanpa menguji faktor lain yang mungkin berperan.",
  },
  {
    id: "twk-295",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Tidak ada keluhan resmi yang masuk. Ini membuktikan tidak pernah ada kendala layanan.’ Apa kelemahan utama penalaran dalam simpulan penulis?",
    options: [
      {
        id: "a",
        text: "Menganggap tiada laporan berarti tiada kendala",
        correct: true,
      },
      {
        id: "b",
        text: "Menggeneralisasi mutu layanan dari satu jenis keluhan resmi saja",
        correct: false,
      },
      {
        id: "c",
        text: "Menganggap urutan waktu keluhan sebagai penyebab utama kendala",
        correct: false,
      },
      {
        id: "d",
        text: "Menyamakan target perbaikan layanan dengan kondisi sebenarnya",
        correct: false,
      },
      {
        id: "e",
        text: "Mengabaikan kenaikan jumlah pemohon dibanding periode sebelumnya",
        correct: false,
      },
    ],
    explanation:
      "Kendala layanan tetap bisa terjadi meski pengguna tidak mengajukan keluhan resmi, sehingga tidak adanya laporan bukan bukti mutlak bebas kendala.",
  },
  {
    id: "twk-296",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Tahun depan lembaga menargetkan seribu penerima. Dengan demikian, lembaga telah membantu seribu orang.’ Apa kelemahan utama penalaran dalam simpulan penulis?",
    options: [
      {
        id: "a",
        text: "Menggeneralisasi capaian lembaga dari sebagian kecil penerima",
        correct: false,
      },
      {
        id: "b",
        text: "Menganggap urutan tahun sebagai bukti keberhasilan program",
        correct: false,
      },
      {
        id: "c",
        text: "Menyamakan target tahun depan dengan hasil yang sudah tercapai",
        correct: true,
      },
      {
        id: "d",
        text: "Menganggap tidak adanya laporan penerima sebagai tanda kegagalan",
        correct: false,
      },
      {
        id: "e",
        text: "Mengabaikan perbandingan jumlah penerima di tiap wilayah layanan",
        correct: false,
      },
    ],
    explanation:
      "Target untuk tahun depan masih berupa rencana dan belum dapat disimpulkan sebagai capaian aktual yang telah membantu seribu orang.",
  },
  {
    id: "twk-297",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Pelamar yang lolos naik dari 20 menjadi 30. Persentase kelulusan tentu meningkat meski jumlah pelamar naik dari 100 menjadi 300.’ Apa kelemahan utama penalaran dalam simpulan penulis?",
    options: [
      {
        id: "a",
        text: "Menganggap kenaikan pelamar disebabkan oleh jumlah yang lolos",
        correct: false,
      },
      {
        id: "b",
        text: "Menggeneralisasi peluang lolos dari satu gelombang seleksi saja",
        correct: false,
      },
      {
        id: "c",
        text: "Menyamakan target kuota pelamar dengan jumlah peserta yang lolos",
        correct: false,
      },
      {
        id: "d",
        text: "Menganggap ketiadaan data gagal sebagai bukti naiknya kelulusan",
        correct: false,
      },
      {
        id: "e",
        text: "Mengabaikan perubahan jumlah pembanding pelamar",
        correct: true,
      },
    ],
    explanation:
      "Persentase kelulusan justru turun dari 20% (20/100) menjadi 10% (30/300) karena pertambahan total pelamar sebagai pembanding jauh lebih besar.",
  },
  {
    id: "twk-298",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Satu kelas di kota itu berhasil menjalankan kelas daring. Artinya, semua sekolah di provinsi tersebut sudah siap.’ Apa kelemahan utama penalaran dalam simpulan penulis?",
    options: [
      {
        id: "a",
        text: "Menganggap keberhasilan kelas daring disebabkan lokasi di kota",
        correct: false,
      },
      {
        id: "b",
        text: "Menggeneralisasi kesiapan seluruh provinsi dari satu kelas saja",
        correct: true,
      },
      {
        id: "c",
        text: "Menyamakan rencana pembelajaran daring dengan hasil ujian siswa",
        correct: false,
      },
      {
        id: "d",
        text: "Menganggap tidak adanya keluhan guru sebagai bukti kesiapan",
        correct: false,
      },
      {
        id: "e",
        text: "Mengabaikan perubahan jumlah siswa dalam kelas daring tersebut",
        correct: false,
      },
    ],
    explanation:
      "Keberhasilan satu kelas di kota tidak dapat dijadikan dasar untuk menyimpulkan kesiapan sarana seluruh sekolah di satu provinsi.",
  },
  {
    id: "twk-299",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Sejak spanduk baru dipasang, kunjungan perpustakaan turun. Pasti spanduk itulah penyebabnya.’ Apa kelemahan utama penalaran dalam simpulan penulis?",
    options: [
      {
        id: "a",
        text: "Menggeneralisasi minat baca warga dari satu perpustakaan saja",
        correct: false,
      },
      {
        id: "b",
        text: "Menyamakan rencana pemasangan spanduk dengan jumlah pengunjung",
        correct: false,
      },
      {
        id: "c",
        text: "Menganggap tidak adanya keluhan pengunjung sebagai tanda masalah",
        correct: false,
      },
      {
        id: "d",
        text: "Menganggap urutan waktu pemasangan spanduk pasti sebab penurunan",
        correct: true,
      },
      {
        id: "e",
        text: "Mengabaikan ukuran spanduk baru dibanding spanduk sebelumnya",
        correct: false,
      },
    ],
    explanation:
      "Kedekatan waktu antara pemasangan spanduk dan turunnya kunjungan belum menyingkirkan faktor lain sebagai penyebab penurunan tersebut.",
  },
  {
    id: "twk-300",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan kontekstual",
    prompt:
      "‘Lima pusat pelatihan tercantum dalam usulan pembangunan. Karena itu, lima pusat tersebut sudah beroperasi.’ Apa kelemahan utama penalaran dalam simpulan penulis?",
    options: [
      {
        id: "a",
        text: "Menyamakan usulan pembangunan dengan fasilitas aktif",
        correct: true,
      },
      {
        id: "b",
        text: "Menggeneralisasi mutu pelatihan dari lima pusat yang diusulkan saja",
        correct: false,
      },
      {
        id: "c",
        text: "Menganggap urutan pengusulan sebagai penyebab beroperasinya pusat",
        correct: false,
      },
      {
        id: "d",
        text: "Menganggap ketiadaan laporan proyek sebagai bukti sudah selesai",
        correct: false,
      },
      {
        id: "e",
        text: "Mengabaikan perubahan jumlah peserta pada kelima pusat pelatihan",
        correct: false,
      },
    ],
    explanation:
      "Tercantumnya lima pusat pelatihan dalam dokumen usulan tidak membuktikan bahwa pembangunannya telah selesai ataupun sudah beroperasi.",
  },
];
