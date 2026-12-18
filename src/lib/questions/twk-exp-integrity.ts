import type { Question } from "./types";

export const TWK_EXP_INTEGRITY: Question[] = [
  {
    id: "twk-103",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Seorang petugas melaporkan dalam sistem bahwa kegiatan sosialisasi sudah terlaksana, padahal kegiatan tersebut baru dijadwalkan untuk pekan depan. Prinsip integritas apa yang paling langsung dilanggar?",
    options: [
      { id: "a", text: "Ketepatan waktu penyusunan jadwal kegiatan", correct: false },
      { id: "b", text: "Kejujuran dalam menyampaikan realisasi laporan", correct: true },
      { id: "c", text: "Efisiensi pemanfaatan anggaran operasional tim", correct: false },
      { id: "d", text: "Kerahasiaan dokumen perencanaan internal unit", correct: false },
      { id: "e", text: "Keterbukaan koordinasi dengan peserta kegiatan", correct: false },
    ],
    explanation:
      "Melaporkan rencana yang belum berlangsung sebagai realisasi melanggar prinsip kejujuran pelaporan karena isi laporan tidak sesuai dengan fakta lapangan.",
  },
  {
    id: "twk-104",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Seorang penilai mengubah rekomendasi profesionalnya menjadi lebih longgar semata-mata karena pihak sponsor mengancam akan menarik dukungan dana. Prinsip integritas apa yang paling langsung dilanggar?",
    options: [
      { id: "a", text: "Ketelitian dalam memeriksa kelengkapan berkas", correct: false },
      { id: "b", text: "Kepatuhan terhadap tenggat waktu penilaian", correct: false },
      { id: "c", text: "Keramahan dalam menjaga hubungan kemitraan", correct: false },
      { id: "d", text: "Kerahasiaan hasil evaluasi dari pihak eksternal", correct: false },
      { id: "e", text: "Kemandirian penilaian dari tekanan pihak luar", correct: true },
    ],
    explanation:
      "Mengubah hasil penilaian akibat ancaman sponsor menggantikan pertimbangan berbasis bukti dengan tekanan eksternal, sehingga melanggar kemandirian penilaian.",
  },
  {
    id: "twk-105",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Seorang editor menyadari bahwa ia tidak sengaja menghapus bagian penting naskah publikasi. Ia mengakui kesalahannya, tetapi menolak membantu memulihkan bagian tersebut meskipun mampu. Prinsip integritas apa yang paling langsung dilanggar?",
    options: [
      { id: "a", text: "Kejujuran dalam mengakui kekeliruan teknis", correct: false },
      { id: "b", text: "Kerahasiaan isi naskah sebelum diterbitkan", correct: false },
      { id: "c", text: "Ketelitian dalam menerapkan kaidah bahasa", correct: false },
      { id: "d", text: "Tanggung jawab untuk memperbaiki kesalahan", correct: true },
      { id: "e", text: "Kemandirian dalam menentukan struktur tulisan", correct: false },
    ],
    explanation:
      "Integritas tidak berhenti pada pengakuan kesalahan, melainkan menuntut tanggung jawab nyata untuk ikut memulihkan dampak yang ditimbulkan.",
  },
  {
    id: "twk-106",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Seorang petugas pelayanan membicarakan rincian penghasilan pemohon bantuan yang bersifat terbatas secara lantang di ruang tunggu umum. Prinsip integritas apa yang paling langsung dilanggar?",
    options: [
      { id: "a", text: "Kerahasiaan informasi pribadi pemohon layanan", correct: true },
      { id: "b", text: "Kejujuran dalam mencatat data ekonomi warga", correct: false },
      { id: "c", text: "Ketepatan dalam menghitung besaran bantuan", correct: false },
      { id: "d", text: "Kecepatan dalam memproses antrean pelayanan", correct: false },
      { id: "e", text: "Kemandirian dalam menentukan penerima bantuan", correct: false },
    ],
    explanation:
      "Menyebutkan data penghasilan yang bersifat terbatas di ruang terbuka membuat informasi tersebut diketahui pihak yang tidak berwenang, melanggar prinsip kerahasiaan informasi.",
  },
  {
    id: "twk-107",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Dua permohonan izin dengan kelengkapan dan kondisi yang identik diperlakukan berbeda oleh petugas yang sama tanpa alasan objektif yang dapat dijelaskan. Prinsip integritas apa yang paling langsung dilanggar?",
    options: [
      { id: "a", text: "Kerahasiaan dokumen pendaftaran pemohon", correct: false },
      { id: "b", text: "Kejujuran dalam menyusun berita acara izin", correct: false },
      { id: "c", text: "Konsistensi penerapan aturan secara setara", correct: true },
      { id: "d", text: "Tanggung jawab atas keterlambatan layanan", correct: false },
      { id: "e", text: "Kecermatan dalam mengarsipkan berkas fisik", correct: false },
    ],
    explanation:
      "Kasus yang memiliki kondisi setara wajib dinilai dengan standar yang sama; perlakuan berbeda tanpa dasar objektif melanggar konsistensi penerapan aturan.",
  },
  {
    id: "twk-108",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Jumlah persediaan barang di aplikasi inventaris tidak dapat dipercaya karena isi gudang tidak pernah diperiksa secara langsung. Pengendalian mana yang paling tepat untuk menutup kelemahan tersebut?",
    options: [
      { id: "a", text: "Membatasi jumlah petugas yang boleh masuk gudang", correct: false },
      { id: "b", text: "Menghapus daftar barang lama dari layar aplikasi", correct: false },
      { id: "c", text: "Mengganti tampilan formulir input stok bulanan", correct: false },
      { id: "d", text: "Mencocokkan catatan stok dengan barang fisik", correct: true },
      { id: "e", text: "Meminta pemasok mengirim ulang salinan faktur", correct: false },
    ],
    explanation:
      "Pemeriksaan fisik berkala (stok opname) dan pencocokan dengan catatan sistem adalah pengendalian langsung untuk memastikan keberadaan dan keakuratan persediaan.",
  },
  {
    id: "twk-109",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Setiap pegawai pada satu instansi dapat membuka dokumen evaluasi kesehatan rekan kerjanya, padahal hanya petugas medis tertentu yang membutuhkannya. Pengendalian mana yang paling tepat untuk menutup kelemahan tersebut?",
    options: [
      { id: "a", text: "Mewajibkan pegawai mengunduh salinan berkas", correct: false },
      { id: "b", text: "Mengelompokkan dokumen berdasarkan abjad nama", correct: false },
      { id: "c", text: "Menambahkan ringkasan medis di halaman depan", correct: false },
      { id: "d", text: "Memindahkan arsip ke folder bersama per divisi", correct: false },
      { id: "e", text: "Membatasi hak akses sesuai kewenangan tugas", correct: true },
    ],
    explanation:
      "Pembatasan akses berbasis peran (need-to-know) memastikan hanya petugas berwenang yang dapat membaca data kesehatan yang bersifat sensitif.",
  },
  {
    id: "twk-110",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Angka pada laporan keuangan bulanan kerap direvisi tanpa keterangan siapa yang menggantinya, kapan perubahan dibuat, dan apa alasannya. Pengendalian mana yang paling tepat untuk menutup kelemahan tersebut?",
    options: [
      { id: "a", text: "Menyederhanakan jumlah pos pada tabel laporan", correct: false },
      { id: "b", text: "Menerapkan pencatatan riwayat setiap perubahan", correct: true },
      { id: "c", text: "Mempercepat jadwal pengiriman laporan ke atasan", correct: false },
      { id: "d", text: "Membagikan salinan laporan ke seluruh unit kerja", correct: false },
      { id: "e", text: "Menghapus angka bulan lalu setelah revisi selesai", correct: false },
    ],
    explanation:
      "Jejak audit (audit trail) yang mencatat pelaku, waktu, dan isi revisi menutup celah manipulasi karena setiap perubahan angka dapat ditelusuri kembali.",
  },
  {
    id: "twk-111",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Satu petugas yang sama memiliki wewenang untuk membuat permintaan pembayaran sekaligus mengesahkan pencairan dananya sendiri. Pengendalian mana yang paling tepat untuk menutup kelemahan tersebut?",
    options: [
      { id: "a", text: "Memisahkan fungsi pengajuan dan persetujuan", correct: true },
      { id: "b", text: "Menambah batas nominal transaksi per pengajuan", correct: false },
      { id: "c", text: "Mengubah format formulir permintaan pembayaran", correct: false },
      { id: "d", text: "Meminta petugas melaporkan saldo kas tiap bulan", correct: false },
      { id: "e", text: "Menyimpan bukti transfer dalam map terpisah", correct: false },
    ],
    explanation:
      "Pemisahan tugas (segregation of duties) memastikan ada pihak independen yang memverifikasi keabsahan permintaan sebelum dana dicairkan.",
  },
  {
    id: "twk-112",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Panitia seleksi baru mengetahui adanya hubungan bisnis antara seorang juri dan peserta setelah pemenang diumumkan secara resmi. Pengendalian mana yang paling tepat untuk menutup kelemahan tersebut?",
    options: [
      { id: "a", text: "Memperpanjang masa sanggah setelah pengumuman", correct: false },
      { id: "b", text: "Menambah jumlah peserta pada tahap seleksi akhir", correct: false },
      { id: "c", text: "Mewajibkan deklarasi kepentingan sebelum menilai", correct: true },
      { id: "d", text: "Mengumumkan daftar pemenang secara tertutup", correct: false },
      { id: "e", text: "Mengurangi bobot nilai wawancara dalam seleksi", correct: false },
    ],
    explanation:
      "Deklarasi potensi benturan kepentingan sebelum penilaian dimulai memungkinkan panitia mengganti juri lebih awal sebelum keputusan ditetapkan.",
  },
  {
    id: "twk-113",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Setelah izin usaha selesai diterbitkan, pemohon menawarkan voucher belanja kepada petugas loket sebagai tanda terima kasih atas pelayanan cepat. Tindakan pertama mana yang paling sesuai?",
    options: [
      { id: "a", text: "Menerima voucher lalu membaginya ke rekan kerja", correct: false },
      { id: "b", text: "Menitipkan voucher tersebut kepada pimpinan unit", correct: false },
      { id: "c", text: "Mengambil voucher asalkan izin sudah terbit resmi", correct: false },
      { id: "d", text: "Menolak pemberian sambil menjelaskan kewajiban dinas", correct: true },
      { id: "e", text: "Meminta pemohon menukarnya dengan barang kantor", correct: false },
    ],
    explanation:
      "Pemberian yang berkaitan dengan layanan jabatan tergolong gratifikasi yang harus ditolak sejak awal sambil menjelaskan bahwa pelayanan memang kewajiban petugas.",
  },
  {
    id: "twk-114",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Seorang pemeriksa tender mengenali perusahaan milik pasangannya masuk dalam daftar peserta yang harus ia nilai pada tahap evaluasi teknis. Tindakan pertama mana yang paling sesuai?",
    options: [
      { id: "a", text: "Mengungkapkan hubungan dan meminta pengalihan tugas", correct: true },
      { id: "b", text: "Tetap menilai sambil berusaha bersikap paling ketat", correct: false },
      { id: "c", text: "Memberi nilai rata-rata agar tidak memicu kecurigaan", correct: false },
      { id: "d", text: "Melanjutkan penilaian tanpa memberi tahu ketua tim", correct: false },
      { id: "e", text: "Meminta pasangannya menarik berkas secara diam-diam", correct: false },
    ],
    explanation:
      "Hubungan keluarga dengan peserta menciptakan benturan kepentingan nyata; pemeriksa wajib melaporkannya dan meminta pengalihan penilaian agar objektivitas terjaga.",
  },
  {
    id: "twk-115",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Tim verifikasi keuangan menerima usulan pencairan dana yang lengkap secara administratif, kecuali berita acara penerimaan barang yang diwajibkan aturan. Tindakan pertama mana yang paling sesuai?",
    options: [
      { id: "a", text: "Menyetujui pencairan dengan janji berkas menyusul", correct: false },
      { id: "b", text: "Mencairkan separuh dana sambil menunggu konfirmasi", correct: false },
      { id: "c", text: "Membuatkan berita acara berdasarkan perkiraan tim", correct: false },
      { id: "d", text: "Meneruskan berkas ke bendahara agar segera dibayar", correct: false },
      { id: "e", text: "Meminta bukti penerimaan barang sebelum menyetujui", correct: true },
    ],
    explanation:
      "Verifikasi pencairan tidak boleh dilakukan tanpa bukti serah terima barang karena bukti itulah dasar memastikan prestasi pekerjaan benar-benar telah dipenuhi.",
  },
  {
    id: "twk-116",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Seorang pegawai menerima dua kali transfer penggantian biaya untuk satu perjalanan dinas yang sama, dan bagian keuangan mengonfirmasi terjadinya transfer ganda. Tindakan pertama mana yang paling sesuai?",
    options: [
      { id: "a", text: "Menyimpan dana lebih untuk perjalanan dinas berikutnya", correct: false },
      { id: "b", text: "Mengembalikan kelebihan dana melalui prosedur resmi", correct: true },
      { id: "c", text: "Menyerahkan uang tunai langsung kepada staf keuangan", correct: false },
      { id: "d", text: "Menunggu surat teguran tertulis sebelum mengembalikan", correct: false },
      { id: "e", text: "Mengalihkan dana lebih itu ke kas kegiatan bidang", correct: false },
    ],
    explanation:
      "Kelebihan pembayaran bukan hak penerima; pengembalian melalui mekanisme resmi memastikan transaksi tercatat dan dapat diaudit secara akuntabel.",
  },
  {
    id: "twk-117",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Setelah laporan capaian publik diterbitkan di situs resmi, pengolah data menemukan bahwa data satu kecamatan terhitung dua kali sehingga totalnya terlalu tinggi. Tindakan pertama mana yang paling sesuai?",
    options: [
      { id: "a", text: "Membiarkan angka itu lalu menyesuaikannya tahun depan", correct: false },
      { id: "b", text: "Menghapus file laporan tanpa memberi pemberitahuan", correct: false },
      { id: "c", text: "Mengoreksi publikasi beserta penjelasan perubahannya", correct: true },
      { id: "d", text: "Mengubah angka secara diam-diam tanpa catatan revisi", correct: false },
      { id: "e", text: "Menunggu adanya keluhan publik sebelum melakukan ralat", correct: false },
    ],
    explanation:
      "Keterbukaan dan integritas data menuntut koreksi segera atas publikasi yang keliru disertai penjelasan transparan agar pembaca memahami dasar perubahan angka.",
  },
  {
    id: "twk-118",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Ketua tim seleksi menyatakan bahwa setiap pendaftar telah dinilai secara adil berdasarkan kriteria yang sama. Bukti mana yang paling relevan untuk menguji pernyataan tersebut?",
    options: [
      { id: "a", text: "Daftar nama pendaftar yang dinyatakan lulus seleksi", correct: false },
      { id: "b", text: "Foto dokumentasi rapat pleno penetapan hasil akhir", correct: false },
      { id: "c", text: "Surat keputusan pengangkatan anggota panitia seleksi", correct: false },
      { id: "d", text: "Rekap jumlah pendaftar yang mengirim berkas lengkap", correct: false },
      { id: "e", text: "Rubrik penilaian beserta lembar skor tiap pendaftar", correct: true },
    ],
    explanation:
      "Rubrik dan lembar penilaian individual memungkinkan pemeriksa membandingkan secara objektif apakah standar yang sama benar-benar diterapkan kepada semua pendaftar.",
  },
  {
    id: "twk-119",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Bendahara menyatakan bahwa seluruh dana pengembalian sisa kegiatan telah masuk ke rekening resmi lembaga. Bukti mana yang paling relevan untuk menguji pernyataan tersebut?",
    options: [
      { id: "a", text: "Rencana anggaran biaya sebelum kegiatan berlangsung", correct: false },
      { id: "b", text: "Daftar tanda tangan peserta penerima konsumsi rapat", correct: false },
      { id: "c", text: "Mutasi transaksi masuk pada rekening resmi lembaga", correct: true },
      { id: "d", text: "Memo internal yang memerintahkan pengembalian dana", correct: false },
      { id: "e", text: "Catatan perkiraan sisa dana di buku harian bendahara", correct: false },
    ],
    explanation:
      "Rekap atau mutasi transaksi masuk pada rekening resmi menjadi bukti langsung yang mengonfirmasi apakah dana pengembalian benar-benar telah diterima lembaga.",
  },
  {
    id: "twk-120",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Panitia menyatakan bahwa jumlah peserta yang mengikuti pelatihan sesuai dengan angka yang tercantum dalam laporan pertanggungjawaban. Bukti mana yang paling relevan untuk menguji pernyataan tersebut?",
    options: [
      { id: "a", text: "Surat undangan yang dikirim ke berbagai unit kerja", correct: false },
      { id: "b", text: "Jumlah formulir pendaftaran daring yang masuk awal", correct: false },
      { id: "c", text: "Nota pemesanan ruang dan perlengkapan seminar kit", correct: false },
      { id: "d", text: "Daftar kehadiran peserta yang telah terverifikasi", correct: true },
      { id: "e", text: "Jadwal susunan acara yang dibagikan kepada pemateri", correct: false },
    ],
    explanation:
      "Daftar hadir terverifikasi mengukur jumlah peserta yang benar-benar hadir mengikuti pelatihan, berbeda dari sekadar jumlah undangan atau pendaftar awal.",
  },
  {
    id: "twk-121",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Pejabat penerima hasil pekerjaan menyatakan bahwa spesifikasi perangkat komputer yang diserahkan pemasok telah sesuai pesanan. Bukti mana yang paling relevan untuk menguji pernyataan tersebut?",
    options: [
      { id: "a", text: "Katalog promosi produk dari situs resmi pemasok", correct: false },
      { id: "b", text: "Berita acara pemeriksaan spesifikasi saat serah terima", correct: true },
      { id: "c", text: "Bukti pelunasan pembayaran melalui transfer bank", correct: false },
      { id: "d", text: "Surat penawaran harga awal dari beberapa penyedia", correct: false },
      { id: "e", text: "Jadwal rencana pengiriman barang dari gudang pemasok", correct: false },
    ],
    explanation:
      "Berita acara pemeriksaan barang mencatat hasil pengecekan fisik dan spesifikasi teknis aktual saat serah terima sehingga dapat menguji kesesuaian dengan kontrak.",
  },
  {
    id: "twk-122",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Pengelola program beasiswa menyatakan bahwa tidak ada satu pun dokumen pelamar yang diterima melewati batas waktu pengajuan. Bukti mana yang paling relevan untuk menguji pernyataan tersebut?",
    options: [
      { id: "a", text: "Catatan waktu penerimaan resmi setiap berkas pelamar", correct: true },
      { id: "b", text: "Pengumuman jadwal pendaftaran di papan informasi", correct: false },
      { id: "c", text: "Daftar pelamar yang lolos tahap wawancara akhir", correct: false },
      { id: "d", text: "Surat pernyataan panitia mengenai ketertiban seleksi", correct: false },
      { id: "e", text: "Jumlah total berkas yang tersimpan di lemari arsip", correct: false },
    ],
    explanation:
      "Log atau catatan waktu penerimaan setiap berkas memungkinkan perbandingan langsung antara waktu masuk dokumen dan tenggat pengajuan yang ditetapkan.",
  },
  {
    id: "twk-123",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Hasil survei kepuasan yang diklaim mewakili seluruh penduduk desa ternyata hanya menjangkau warga pengguna internet. Bagaimana sebaiknya informasi tersebut disajikan agar jujur?",
    options: [
      { id: "a", text: "Membulatkan persentase hasil agar tampak lebih rapi", correct: false },
      { id: "b", text: "Mencantumkan keterbatasan cakupan sampel responden", correct: true },
      { id: "c", text: "Menghapus keterangan metode pengumpulan data survei", correct: false },
      { id: "d", text: "Mengganti judul survei menjadi aspirasi warga maju", correct: false },
      { id: "e", text: "Menampilkan kutipan positif dari responden terpilih", correct: false },
    ],
    explanation:
      "Responden daring tidak otomatis mewakili warga tanpa akses internet; mencantumkan batas cakupan sampel mencegah klaim generalisasi yang menyesatkan.",
  },
  {
    id: "twk-124",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Jumlah keluhan warga naik dua kali lipat pada saat volume transaksi layanan meningkat sepuluh kali lipat. Tim ingin menyajikan besarnya keluhan secara jujur. Cara mana yang paling tepat?",
    options: [
      { id: "a", text: "Hanya menampilkan persentase penurunan rasio keluhan", correct: false },
      { id: "b", text: "Hanya menampilkan jumlah absolut keluhan tanpa konteks", correct: false },
      { id: "c", text: "Menghilangkan data periode sebelumnya agar lebih ringkas", correct: false },
      { id: "d", text: "Menggabungkan keluhan warga dengan saran perbaikan", correct: false },
      { id: "e", text: "Menyandingkan jumlah total keluhan dengan proporsinya", correct: true },
    ],
    explanation:
      "Menyajikan angka absolut sekaligus rasio keluhan per transaksi memberi gambaran utuh bahwa volume keluhan bertambah, namun tingkat keluhan relatif justru menurun.",
  },
  {
    id: "twk-125",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Grafik penerima manfaat tahun ini memakai satuan rumah tangga, sedangkan grafik tahun lalu memakai satuan individu. Bagaimana sebaiknya informasi tersebut disajikan agar jujur?",
    options: [
      { id: "a", text: "Menggabungkan kedua grafik dalam satu batang warna", correct: false },
      { id: "b", text: "Menghapus label satuan agar pembaca fokus pada tren", correct: false },
      { id: "c", text: "Menjelaskan perubahan dasar satuan penghitungannya", correct: true },
      { id: "d", text: "Mengalikan angka tahun ini dengan perkiraan rata-rata", correct: false },
      { id: "e", text: "Hanya menampilkan grafik tahun ini tanpa pembanding", correct: false },
    ],
    explanation:
      "Perbandingan langsung dua periode dengan satuan berbeda dapat menyesatkan; perubahan dasar penghitungan harus dijelaskan secara eksplisit atau diseragamkan.",
  },
  {
    id: "twk-126",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Sebanyak dua ratus peserta telah selesai dilatih tahun ini, sementara tiga ratus peserta lainnya baru direncanakan untuk tahun depan. Bagaimana sebaiknya informasi tersebut disajikan agar jujur?",
    options: [
      { id: "a", text: "Memisahkan secara jelas antara hasil aktual dan target", correct: true },
      { id: "b", text: "Menjumlahkan keduanya sebagai capaian program jangka panjang", correct: false },
      { id: "c", text: "Menyebut lima ratus peserta dalam judul utama laporan", correct: false },
      { id: "d", text: "Menghapus angka rencana agar laporan tidak terkesan kecil", correct: false },
      { id: "e", text: "Mencatat seluruhnya sebagai peserta terdaftar aktif", correct: false },
    ],
    explanation:
      "Kegiatan yang belum terlaksana tidak boleh digabungkan dengan capaian nyata; pemisahan hasil aktual dan target menjaga kejujuran informasi publik.",
  },
  {
    id: "twk-127",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Rekap sementara telah menghimpun laporan dari semua kecamatan, tetapi data dua kecamatan masih diperiksa ulang karena terdapat selisih sumber. Bagaimana sebaiknya informasi tersebut disajikan agar jujur?",
    options: [
      { id: "a", text: "Mengeluarkan dua kecamatan tersebut tanpa keterangan", correct: false },
      { id: "b", text: "Menggunakan angka terbesar agar terlihat lebih optimal", correct: false },
      { id: "c", text: "Menyajikan rekap sebagai data final agar cepat dipakai", correct: false },
      { id: "d", text: "Menyatakan bagian data yang masih menunggu verifikasi", correct: true },
      { id: "e", text: "Mengisi angka rata-rata sementara tanpa catatan kaki", correct: false },
    ],
    explanation:
      "Menandai data yang masih dalam proses verifikasi memberi tahu pembaca bahwa angka tersebut bersifat sementara dan masih mungkin berubah.",
  },
  {
    id: "twk-128",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Seorang pemeriksa memberi dua nilai berbeda pada berkas peserta karena salah satu peserta tidak menyertakan contoh kasus yang dipersyaratkan rubrik. Kesimpulan mana yang paling didukung oleh fakta?",
    options: [
      { id: "a", text: "Pemeriksa bersikap tidak konsisten dalam memberi skor", correct: false },
      { id: "b", text: "Rubrik penilaian terbukti merugikan sebagian peserta", correct: false },
      { id: "c", text: "Peserta yang nilainya rendah mengalami perlakuan bias", correct: false },
      { id: "d", text: "Perbedaan nilai dapat dijelaskan oleh kriteria penilaian", correct: true },
      { id: "e", text: "Seluruh berkas peserta harus dinilai ulang oleh tim lain", correct: false },
    ],
    explanation:
      "Perbedaan skor yang bersumber dari ketiadaan komponen wajib sesuai rubrik menunjukkan penerapan kriteria secara objektif, bukan ketidakadilan.",
  },
  {
    id: "twk-129",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Sebuah pesan anonim menuduh seorang petugas meminta uang pelicin tanpa menyertakan waktu, tempat, atau keterangan pendukung, dan pemeriksaan belum dilakukan. Kesimpulan mana yang paling didukung oleh fakta?",
    options: [
      { id: "a", text: "Petugas tersebut terbukti melakukan pungutan liar", correct: false },
      { id: "b", text: "Pesan anonim pasti dibuat untuk menjatuhkan petugas", correct: false },
      { id: "c", text: "Laporan harus langsung diabaikan karena tanpa nama", correct: false },
      { id: "d", text: "Petugas wajib segera dijatuhi sanksi pemberhentian", correct: false },
      { id: "e", text: "Bukti belum cukup untuk menyimpulkan pelanggaran", correct: true },
    ],
    explanation:
      "Informasi anonim layak dijadikan bahan penelusuran awal, tetapi tanpa verifikasi dan bukti pendukung belum cukup untuk menyimpulkan adanya pelanggaran.",
  },
  {
    id: "twk-130",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Seorang pemegang saham di salah satu perusahaan calon mitra baru saja ditunjuk menjadi anggota tim penilai, namun ia belum mengambil keputusan apa pun. Kesimpulan mana yang paling didukung oleh fakta?",
    options: [
      { id: "a", text: "Terdapat potensi benturan kepentingan yang perlu dikelola", correct: true },
      { id: "b", text: "Penilai tersebut telah terbukti memihak calon mitranya", correct: false },
      { id: "c", text: "Tidak ada masalah selama ia belum menandatangani nilai", correct: false },
      { id: "d", text: "Perusahaan calon mitra otomatis gugur dari proses tender", correct: false },
      { id: "e", text: "Keputusan tim penilai sebelumnya menjadi tidak sah", correct: false },
    ],
    explanation:
      "Kepemilikan saham pada calon mitra menciptakan risiko objektif terhadap kemandirian penilaian sehingga harus segera dikelola meski keputusan belum diambil.",
  },
  {
    id: "twk-131",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Seorang penyusun laporan evaluasi mengaku sengaja menghapus data capaian yang buruk agar tim pemeriksa eksternal tidak mengetahuinya. Kesimpulan mana yang paling didukung oleh fakta?",
    options: [
      { id: "a", text: "Terjadi kekeliruan teknis saat menyalin tabel laporan", correct: false },
      { id: "b", text: "Data capaian buruk tersebut memang tidak relevan dilaporkan", correct: false },
      { id: "c", text: "Ada upaya sengaja menyembunyikan informasi penting", correct: true },
      { id: "d", text: "Pemeriksa eksternal lalai dalam meminta data mentah", correct: false },
      { id: "e", text: "Laporan masih akurat selama ringkasan utamanya benar", correct: false },
    ],
    explanation:
      "Pengakuan penyusun mengenai maksud penghapusan data menunjukkan adanya unsur kesengajaan untuk menutupi informasi dari pemeriksa.",
  },
  {
    id: "twk-132",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Seorang petugas salah mengetik tanggal pada surat edaran, segera melaporkannya sendiri, lalu mengirim versi perbaikan beserta catatan perubahan ke semua penerima. Kesimpulan mana yang paling didukung oleh fakta?",
    options: [
      { id: "a", text: "Petugas berupaya menutupi kelalaiannya dari pimpinan", correct: false },
      { id: "b", text: "Kesalahan telah dikoreksi secara terbuka dan akuntabel", correct: true },
      { id: "c", text: "Surat edaran tersebut tidak perlu lagi dibagikan ulang", correct: false },
      { id: "d", text: "Terjadi pelanggaran berat terhadap prosedur administrasi", correct: false },
      { id: "e", text: "Penerima surat bertanggung jawab memperbaiki tanggalnya", correct: false },
    ],
    explanation:
      "Mengakui kekeliruan secara proaktif dan mendistribusikan koreksi disertai catatan perubahan menunjukkan penanganan kesalahan yang jujur dan dapat ditelusuri.",
  },
  {
    id: "twk-133",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Rencana perbaikan layanan telah disetujui dalam rapat pimpinan, tetapi dokumennya tidak mencantumkan siapa pelaksananya dan kapan target penyelesaiannya. Apa yang harus disertakan agar keputusan ini dapat dipertanggungjawabkan?",
    options: [
      { id: "a", text: "Daftar seluruh peserta yang hadir dalam rapat pimpinan", correct: false },
      { id: "b", text: "Ringkasan capaian unit kerja selama tiga tahun terakhir", correct: false },
      { id: "c", text: "Lampiran foto suasana diskusi penyusunan rencana kerja", correct: false },
      { id: "d", text: "Kutipan peraturan umum mengenai kualitas pelayanan", correct: false },
      { id: "e", text: "Penanggung jawab pelaksanaan dan batas waktu selesai", correct: true },
    ],
    explanation:
      "Akuntabilitas tindak lanjut menuntut kejelasan pihak yang bertanggung jawab dan tenggat waktu agar kemajuan pelaksanaan dapat dipantau dan dievaluasi.",
  },
  {
    id: "twk-134",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Seorang petugas menggunakan jalur percepatan khusus yang memang diperbolehkan saat keadaan darurat. Pemeriksa ingin mengetahui mengapa prosedur normal tidak dipakai. Apa yang harus disertakan agar keputusan ini dapat dipertanggungjawabkan?",
    options: [
      { id: "a", text: "Alasan pengecualian beserta dasar kewenangannya", correct: true },
      { id: "b", text: "Daftar nama pemohon yang dilayani pada hari biasa", correct: false },
      { id: "c", text: "Perkiraan lama antrean layanan pada pekan sebelumnya", correct: false },
      { id: "d", text: "Surat ucapan terima kasih dari pihak yang terbantu", correct: false },
      { id: "e", text: "Salinan jadwal piket seluruh petugas loket layanan", correct: false },
    ],
    explanation:
      "Dokumentasi alasan kondisi darurat dan dasar aturan kewenangan membedakan pengecualian prosedur yang sah dari perlakuan istimewa yang sewenang-wenang.",
  },
  {
    id: "twk-135",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Sebuah laporan kinerja menyebut tingkat kepuasan warga mencapai 92 persen tanpa menjelaskan dari mana angka itu berasal dan kapan data dikumpulkan. Apa yang harus disertakan agar laporan ini dapat dipertanggungjawabkan?",
    options: [
      { id: "a", text: "Grafik berwarna untuk menonjolkan angka kepuasan", correct: false },
      { id: "b", text: "Keterangan sumber data dan tanggal pengambilannya", correct: true },
      { id: "c", text: "Perbandingan singkat dengan target kinerja tahun depan", correct: false },
      { id: "d", text: "Daftar penghargaan pelayanan yang pernah diraih unit", correct: false },
      { id: "e", text: "Kata pengantar pimpinan yang menegaskan hasil survei", correct: false },
    ],
    explanation:
      "Mencantumkan sumber dan waktu pengambilan data memungkinkan pembaca menilai validitas, keterbaruan, serta keandalan angka kepuasan yang dilaporkan.",
  },
  {
    id: "twk-136",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Notula rapat mencatat keputusan mayoritas dengan tepat, tetapi mengabaikan keberatan dua anggota yang secara resmi meminta pendapatnya dicatat. Apa yang harus disertakan agar dokumen rapat ini dapat dipertanggungjawabkan?",
    options: [
      { id: "a", text: "Pengulangan pemungutan suara hingga tercapai mufakat", correct: false },
      { id: "b", text: "Alasan pribadi mengapa dua anggota tersebut menolak", correct: false },
      { id: "c", text: "Catatan resmi mengenai perbedaan pendapat dalam rapat", correct: true },
      { id: "d", text: "Penghapusan nama dua anggota dari daftar hadir rapat", correct: false },
      { id: "e", text: "Pernyataan bahwa seluruh peserta menyetujui keputusan", correct: false },
    ],
    explanation:
      "Mencatat perbedaan pendapat (dissenting opinion) menjaga keutuhan dan kejujuran rekam jejak pembahasan tanpa mengubah keabsahan keputusan mayoritas.",
  },
  {
    id: "twk-137",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Laporan perjalanan dinas seorang pegawai hanya mencantumkan jumlah total uang yang dibelanjakan tanpa keterangan penggunaannya. Apa yang harus disertakan agar laporan ini dapat dipertanggungjawabkan?",
    options: [
      { id: "a", text: "Ringkasan jadwal penerbangan dari maskapai terkait", correct: false },
      { id: "b", text: "Perkiraan biaya perjalanan di kota tujuan serupa", correct: false },
      { id: "c", text: "Pernyataan lisan pegawai bahwa seluruh biaya wajar", correct: false },
      { id: "d", text: "Rincian pengeluaran disertai bukti transaksi sah", correct: true },
      { id: "e", text: "Salinan surat tugas tanpa lampiran kuitansi belanja", correct: false },
    ],
    explanation:
      "Rincian komponen biaya dan bukti transaksi sah memungkinkan pemeriksa menguji kewajaran serta keterkaitan setiap pengeluaran dengan tujuan dinas.",
  },
  {
    id: "twk-138",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Seorang koordinator rutin menegur bawahannya soal disiplin waktu, tetapi ia sendiri hampir selalu datang terlambat ke rapat tanpa alasan jelas. Sikap apa yang paling langsung memperbaiki ketidaksesuaian tersebut?",
    options: [
      { id: "a", text: "Menyerahkan tugas pengawasan disiplin kepada staf lain", correct: false },
      { id: "b", text: "Melonggarkan aturan jam hadir bagi seluruh anggota tim", correct: false },
      { id: "c", text: "Mengurangi frekuensi rapat pagi agar jarang terlambat", correct: false },
      { id: "d", text: "Menerapkan standar kedisiplinan yang sama pada dirinya", correct: true },
      { id: "e", text: "Meminta bawahan memahami kesibukan seorang pimpinan", correct: false },
    ],
    explanation:
      "Keteladanan merupakan inti integritas kepemimpinan; pemimpin wajib tunduk pada standar disiplin yang sama dengan yang ia tuntut dari bawahannya.",
  },
  {
    id: "twk-139",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Pada biodata narasumber seminar, seorang pegawai tertulis memiliki sertifikat ahli pengadaan, padahal ia baru mengikuti kelas persiapan ujian. Sikap apa yang paling langsung memperbaiki ketidaksesuaian tersebut?",
    options: [
      { id: "a", text: "Membiarkan biodata itu karena ujian segera diikuti", correct: false },
      { id: "b", text: "Menambahkan catatan bahwa ia berpengalaman di lapangan", correct: false },
      { id: "c", text: "Menghapus seluruh riwayat pelatihan dari profil narasumber", correct: false },
      { id: "d", text: "Meminta panitia tidak membacakan bagian sertifikasi", correct: false },
      { id: "e", text: "Meluruskan klaim kompetensi sesuai status sebenarnya", correct: true },
    ],
    explanation:
      "Kejujuran profesional menuntut pemisahan tegas antara status peserta pelatihan dan kepemilikan sertifikasi resmi agar audiens tidak menerima informasi keliru.",
  },
  {
    id: "twk-140",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Sebuah tim menjanjikan pengiriman hasil pekerjaan besok pagi, padahal hari ini mereka sudah mengetahui bahan utamanya baru tersedia pekan depan. Sikap apa yang paling langsung memperbaiki ketidaksesuaian tersebut?",
    options: [
      { id: "a", text: "Menunggu hingga besok pagi baru memberi kabar penundaan", correct: false },
      { id: "b", text: "Mengirim hasil seadanya tanpa memakai bahan utama", correct: false },
      { id: "c", text: "Menyampaikan hambatan dan jadwal baru sebelum tenggat", correct: true },
      { id: "d", text: "Menyalahkan pemasok bahan setelah pihak penerima bertanya", correct: false },
      { id: "e", text: "Menonaktifkan komunikasi sementara sampai bahan datang", correct: false },
    ],
    explanation:
      "Menyampaikan kendala secara dini memungkinkan pihak terkait menyesuaikan rencana dan mencegah ketergantungan pada janji yang tidak realistis.",
  },
  {
    id: "twk-141",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Seorang pemimpin proyek mencantumkan namanya sendiri sebagai satu-satunya penyusun metode kerja yang sebenarnya dirancang oleh dua anggota timnya. Sikap apa yang paling langsung memperbaiki ketidaksesuaian tersebut?",
    options: [
      { id: "a", text: "Mengakui kontribusi kedua rekan secara proporsional", correct: true },
      { id: "b", text: "Memberikan pujian lisan saat rapat internal berakhir", correct: false },
      { id: "c", text: "Menghapus nama penyusun agar menjadi milik instansi", correct: false },
      { id: "d", text: "Menjanjikan peran lebih besar pada proyek berikutnya", correct: false },
      { id: "e", text: "Mencantumkan nama anggota hanya di daftar lampiran", correct: false },
    ],
    explanation:
      "Integritas intelektual dan kepemimpinan menuntut pengakuan yang jujur dan proporsional terhadap kontribusi nyata para perancang metode tersebut.",
  },
  {
    id: "twk-142",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Proyektor inventaris kantor yang diperuntukkan khusus bagi kegiatan penyuluhan warga justru dipinjam dan dipakai untuk acara usaha keluarga petugas inventaris. Sikap apa yang paling langsung memperbaiki ketidaksesuaian tersebut?",
    options: [
      { id: "a", text: "Mencatat peminjaman pribadi itu di buku agenda kantor", correct: false },
      { id: "b", text: "Mengembalikan alat dan memakainya sesuai peruntukan", correct: true },
      { id: "c", text: "Membayar uang sewa sukarela kepada bendahara kantor", correct: false },
      { id: "d", text: "Memastikan alat tidak rusak selama dipakai usaha keluarga", correct: false },
      { id: "e", text: "Meminjamnya hanya pada akhir pekan di luar jam kerja", correct: false },
    ],
    explanation:
      "Fasilitas dinas dibiayai untuk kepentingan pelayanan publik; menghentikan pemakaian pribadi dan mengembalikannya sesuai peruntukan memulihkan integritas pengelolaan aset.",
  },
  {
    id: "twk-143",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Calon peserta seleksi tidak mengetahui aspek apa saja yang dinilai sampai hasil akhir diumumkan, padahal informasi itu dibutuhkan sebelum mendaftar. Perbaikan prosedur mana yang paling tepat?",
    options: [
      { id: "a", text: "Mengirimkan rincian skor hanya kepada peserta yang lulus", correct: false },
      { id: "b", text: "Memperbanyak jumlah penguji pada tahap seleksi akhir", correct: false },
      { id: "c", text: "Menyediakan sesi tanya jawab setelah pengumuman hasil", correct: false },
      { id: "d", text: "Mengumumkan kriteria penilaian sebelum pendaftaran dibuka", correct: true },
      { id: "e", text: "Menyederhanakan formulir pendaftaran agar lebih singkat", correct: false },
    ],
    explanation:
      "Pengumuman kriteria penilaian sejak awal sebelum pendaftaran menjamin transparansi dan memberi kesempatan persiapan yang setara bagi semua calon peserta.",
  },
  {
    id: "twk-144",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Pemohon layanan kerap kesulitan membuktikan bahwa berkas permohonannya sudah diserahkan ketika petugas loket berganti jadwal jaga. Perbaikan prosedur mana yang paling tepat?",
    options: [
      { id: "a", text: "Meminta pemohon mengingat nama petugas penerima berkas", correct: false },
      { id: "b", text: "Mewajibkan pemohon menyerahkan dua rangkap dokumen", correct: false },
      { id: "c", text: "Menetapkan satu petugas tetap tanpa pergantian jadwal", correct: false },
      { id: "d", text: "Menyimpan berkas masuk dalam satu kotak khusus per hari", correct: false },
      { id: "e", text: "Menerbitkan tanda bukti penerimaan bagi setiap pemohon", correct: true },
    ],
    explanation:
      "Tanda terima resmi memberikan bukti objektif penyerahan dokumen sehingga kepastian layanan tidak bergantung pada ingatan petugas yang sedang bertugas.",
  },
  {
    id: "twk-145",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Sejumlah pegawai enggan melaporkan dugaan penyimpangan anggaran karena sebelumnya nama pelapor pernah dibocorkan kepada pihak terlapor. Perbaikan prosedur mana yang paling tepat?",
    options: [
      { id: "a", text: "Mewajibkan pelapor hadir langsung bersama pihak terlapor", correct: false },
      { id: "b", text: "Menyediakan kanal pengaduan yang melindungi identitas", correct: true },
      { id: "c", text: "Mengharuskan laporan disetujui atasan langsung terlebih dulu", correct: false },
      { id: "d", text: "Membatasi pengaduan hanya pada kasus bernilai sangat besar", correct: false },
      { id: "e", text: "Mengumumkan setiap laporan masuk di papan pengumuman", correct: false },
    ],
    explanation:
      "Mekanisme whistleblowing yang menjamin kerahasiaan identitas pelapor mengurangi risiko tekanan atau pembalasan sehingga mendorong keberanian melapor.",
  },
  {
    id: "twk-146",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Keputusan tim penilai disengketakan peserta, namun selama ini surat keberatan selalu diperiksa kembali oleh orang yang sama yang membuat keputusan awal. Perbaikan prosedur mana yang paling tepat?",
    options: [
      { id: "a", text: "Mempersingkat batas waktu pengajuan surat keberatan", correct: false },
      { id: "b", text: "Meminta penilai awal menulis penjelasan yang lebih panjang", correct: false },
      { id: "c", text: "Menugaskan peninjauan ulang kepada pihak di luar tim awal", correct: true },
      { id: "d", text: "Menetapkan bahwa keputusan awal bersifat final tanpa banding", correct: false },
      { id: "e", text: "Menyampaikan hasil sanggahan secara lisan tanpa berita acara", correct: false },
    ],
    explanation:
      "Peninjauan banding oleh pihak independen di luar tim pembuat keputusan awal mencegah pengulangan bias dan meningkatkan kepercayaan terhadap keadilan proses.",
  },
  {
    id: "twk-147",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Dalam seleksi karya tulis inovasi, juri kerap terpengaruh oleh reputasi dan jabatan penulis sebelum benar-benar membaca isi gagasannya. Perbaikan prosedur mana yang paling tepat?",
    options: [
      { id: "a", text: "Menilai naskah memakai kode peserta tanpa nama penulis", correct: true },
      { id: "b", text: "Meminta penulis melampirkan daftar prestasi lengkapnya", correct: false },
      { id: "c", text: "Mengelompokkan peserta berdasarkan tingkat jabatannya", correct: false },
      { id: "d", text: "Menambah sesi presentasi tatap muka sebelum membaca karya", correct: false },
      { id: "e", text: "Mengurangi jumlah halaman maksimal pada setiap naskah", correct: false },
    ],
    explanation:
      "Penilaian anonim (blind review) dengan kode peserta memusatkan perhatian juri pada mutu gagasan sehingga mengurangi bias reputasi atau jabatan.",
  },
  {
    id: "twk-148",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Seorang analis kebijakan secara terbuka menyatakan belum dapat memperkirakan dampak program baru karena data pembanding belum tersedia. Nilai integritas mana yang paling menonjol dalam keputusan itu?",
    options: [
      { id: "a", text: "Keberanian menolak tugas tambahan dari pimpinan", correct: false },
      { id: "b", text: "Kejujuran mengakui keterbatasan data dan analisis", correct: true },
      { id: "c", text: "Kecepatan menyelesaikan laporan sebelum tenggat", correct: false },
      { id: "d", text: "Ketegasan menjaga kerahasiaan data internal unit", correct: false },
      { id: "e", text: "Kesediaan memulihkan kesalahan perhitungan tim", correct: false },
    ],
    explanation:
      "Membatasi kesimpulan sesuai ketersediaan bukti dan tidak memaksakan perkiraan spekulatif mencerminkan kejujuran intelektual dalam mengakui keterbatasan.",
  },
  {
    id: "twk-149",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Seorang petugas audit menolak mengubah hasil pemeriksaan lapangan meskipun ketua tim mengancam akan menghapus namanya dari daftar penugasan berikutnya. Nilai integritas mana yang paling menonjol dalam keputusan itu?",
    options: [
      { id: "a", text: "Keberanian moral mempertahankan kebenaran di bawah tekanan", correct: true },
      { id: "b", text: "Keterbukaan menerima masukan dari pimpinan tim", correct: false },
      { id: "c", text: "Kejujuran mengakui kekurangan metode pemeriksaan", correct: false },
      { id: "d", text: "Tanggung jawab mengganti kerugian akibat kelalaian", correct: false },
      { id: "e", text: "Efisiensi dalam menyusun jadwal pemeriksaan ulang", correct: false },
    ],
    explanation:
      "Tetap berpegang pada temuan objektif meski menghadapi ancaman pribadi mencerminkan keberanian moral sebagai pilar penting integritas.",
  },
  {
    id: "twk-150",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Panitia membatalkan rencana pembelian dekorasi ruang rapat internal agar anggaran yang dapat dialihkan digunakan untuk memperbaiki akses layanan warga difabel. Nilai integritas mana yang paling menonjol dalam keputusan itu?",
    options: [
      { id: "a", text: "Kejujuran dalam menyusun spesifikasi barang belanja", correct: false },
      { id: "b", text: "Keberanian menghadapi tekanan pihak penyedia jasa", correct: false },
      { id: "c", text: "Konsistensi menjaga keseragaman tata ruang kantor", correct: false },
      { id: "d", text: "Tanggung jawab memperbaiki kesalahan administrasi", correct: false },
      { id: "e", text: "Mengutamakan kepentingan umum di atas kenyamanan internal", correct: true },
    ],
    explanation:
      "Mengalihkan anggaran dari kenyamanan ruang internal ke perbaikan akses publik menunjukkan keberpihakan nyata pada kepentingan masyarakat luas.",
  },
  {
    id: "twk-151",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Setelah keliru mengirim dokumen kependudukan ke alamat lain, petugas segera mengurus pengiriman pengganti dan memastikan pemohon tidak menanggung biaya tambahan. Nilai integritas mana yang paling menonjol dalam keputusan itu?",
    options: [
      { id: "a", text: "Keberanian menolak permintaan di luar ketentuan", correct: false },
      { id: "b", text: "Kerahasiaan dalam menyimpan data alamat warga", correct: false },
      { id: "c", text: "Kemandirian dalam menentukan jasa ekspedisi surat", correct: false },
      { id: "d", text: "Tanggung jawab memulihkan dampak kesalahan kerja", correct: true },
      { id: "e", text: "Keterbukaan memublikasikan data pengiriman berkas", correct: false },
    ],
    explanation:
      "Mengambil langkah korektif dan memastikan warga tidak dirugikan akibat kekeliruan petugas merupakan wujud tanggung jawab memulihkan dampak kesalahan.",
  },
  {
    id: "twk-152",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Seorang penilai menerapkan persyaratan bukti yang sama ketat bagi usulan pertama hingga usulan terakhir, termasuk ketika waktu rapat hampir habis. Nilai integritas mana yang paling menonjol dalam keputusan itu?",
    options: [
      { id: "a", text: "Kejujuran mengakui keterbatasan waktu rapat tim", correct: false },
      { id: "b", text: "Keberanian membatalkan usulan yang terlambat masuk", correct: false },
      { id: "c", text: "Konsistensi menerapkan standar meski terdesak waktu", correct: true },
      { id: "d", text: "Tanggung jawab memulihkan usulan yang belum lengkap", correct: false },
      { id: "e", text: "Kesediaan mendahulukan kenyamanan peserta rapat", correct: false },
    ],
    explanation:
      "Menjaga patokan penilaian tetap seragam dari awal sampai akhir tanpa kompromi akibat tekanan waktu mencerminkan konsistensi dalam menerapkan standar.",
  },
  {
    id: "twk-153",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Seorang pemimpin rapat menjelaskan secara terbuka bahwa ia belum memahami aspek teknis sistem jaringan sehingga meminta paparan tenaga ahli sebelum memberi keputusan. Nilai integritas mana yang paling menonjol dalam keputusan itu?",
    options: [
      { id: "a", text: "Keberanian mempertahankan pendapat pribadi di forum", correct: false },
      { id: "b", text: "Kejujuran mengakui batas kompetensi diri sendiri", correct: true },
      { id: "c", text: "Konsistensi menjalankan jadwal rapat tanpa perubahan", correct: false },
      { id: "d", text: "Tanggung jawab mengganti kerugian proyek teknis", correct: false },
      { id: "e", text: "Kerahasiaan menjaga rincian rancangan sistem kantor", correct: false },
    ],
    explanation:
      "Mengakui keterbatasan pemahaman teknis dan melibatkan ahli mencegah pengambilan keputusan berbasis asumsi, mencerminkan kejujuran atas batas kompetensi.",
  },
  {
    id: "twk-154",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Seorang reporter pengawasan internal tetap mempertahankan laporan temuan yang sudah teruji bukti meskipun diminta mencabutnya dengan ancaman mutasi jabatan. Nilai integritas mana yang paling menonjol dalam keputusan itu?",
    options: [
      { id: "a", text: "Keberanian moral berpegang pada bukti meski berisiko", correct: true },
      { id: "b", text: "Kejujuran mengakui kelemahan data lapangan temuan", correct: false },
      { id: "c", text: "Keterbukaan menerima koreksi prosedural dari atasan", correct: false },
      { id: "d", text: "Tanggung jawab memulihkan citra unit yang diperiksa", correct: false },
      { id: "e", text: "Kepedulian menjaga keharmonisan hubungan antardivisi", correct: false },
    ],
    explanation:
      "Mempertahankan temuan yang terverifikasi di tengah ancaman mutasi menunjukkan keberanian moral untuk mendahulukan kebenaran di atas kenyamanan pribadi.",
  },
  {
    id: "twk-155",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan kontekstual",
    prompt:
      "Pengelola fasilitas publik memilih membuka aula untuk kelas literasi warga alih-alih acara rekreasi staf pada jadwal yang sama sesuai mandat pelayanan instansi. Nilai integritas mana yang paling menonjol dalam keputusan itu?",
    options: [
      { id: "a", text: "Kejujuran melaporkan biaya pemeliharaan gedung aula", correct: false },
      { id: "b", text: "Keberanian menolak seluruh kegiatan staf di kantor", correct: false },
      { id: "c", text: "Mengutamakan kepentingan umum sesuai mandat layanan", correct: true },
      { id: "d", text: "Tanggung jawab memperbaiki jadwal yang bertabrakan", correct: false },
      { id: "e", text: "Kemandirian dalam menetapkan tarif sewa ruang rapat", correct: false },
    ],
    explanation:
      "Ketika kepentingan masyarakat dan kepentingan internal bersaing pada jadwal yang sama, mendahulukan kelas literasi warga mencerminkan pengutamaan kepentingan umum.",
  },
];
