import type { Question } from "./types";

export const TWK_BANK: Question[] = [
  {
    id: "twk-01",
    category: "TWK",
    subtopic: "Pilar Negara",
    sourceTag: "UUD 1945 Ps. 24C",
    prompt:
      "Berdasarkan Pasal 24C ayat (1) UUD NRI Tahun 1945, kewenangan Mahkamah Konstitusi pada tingkat pertama dan terakhir yang putusannya bersifat final adalah...",
    options: [
      { id: "a", text: "Menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang", correct: false },
      { id: "b", text: "Menguji undang-undang terhadap Undang-Undang Dasar serta memutus sengketa kewenangan lembaga negara", correct: true },
      { id: "c", text: "Mengusulkan pengangkatan hakim agung serta menjaga keluhuran martabat hakim", correct: false },
      { id: "d", text: "Memberikan pertimbangan kepada Presiden dalam hal pemberian grasi dan rehabilitasi", correct: false },
      { id: "e", text: "Melantik Presiden dan/atau Wakil Presiden berdasarkan hasil pemilihan umum", correct: false },
    ],
    explanation:
      "Pasal 24C ayat (1) UUD 1945 menetapkan MK berwenang menguji UU terhadap UUD, memutus sengketa kewenangan lembaga negara, pembubaran parpol, dan perselisihan hasil pemilu. Pengujian peraturan di bawah UU adalah wewenang MA (Ps. 24A), sedangkan usul hakim agung wewenang KY (Ps. 24B).",
  },
  {
    id: "twk-02",
    category: "TWK",
    subtopic: "Nasionalisme",
    sourceTag: "Sejarah Nasional",
    prompt:
      "Kongres Pemuda II tanggal 28 Oktober 1928 melahirkan ikrar Sumpah Pemuda. Salah satu makna strategis terpenting dari pengakuan bahasa Indonesia sebagai bahasa persatuan adalah...",
    options: [
      { id: "a", text: "Menghapus seluruh bahasa daerah agar komunikasi menjadi seragam di Nusantara", correct: false },
      { id: "b", text: "Menjadikan bahasa Melayu sebagai alat perjuangan politik tanpa menghormati keragaman suku", correct: false },
      { id: "c", text: "Menyatukan berbagai suku dan daerah yang beragam tanpa menghilangkan identitas bahasa daerah masing-masing", correct: true },
      { id: "d", text: "Menggantikan bahasa Belanda secara paksa di seluruh sekolah kolonial pada tahun 1928", correct: false },
      { id: "e", text: "Menetapkan bahasa Jawa sebagai dasar utama tata bahasa nasional", correct: false },
    ],
    explanation:
      "Ikrar Sumpah Pemuda menjunjung bahasa persatuan, bahasa Indonesia, sebagai jembatan komunikasi lintas suku tanpa menghapus bahasa daerah yang tetap dilindungi (Pasal 32 ayat 2 UUD 1945).",
  },
  {
    id: "twk-03",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "UU No. 20/2023 ASN",
    prompt:
      "Seorang ASN di dinas perizinan ditawari parsel mewah oleh pemohon izin usaha sebagai ucapan terima kasih setelah izinnya terbit tepat waktu. Tindakan yang paling mencerminkan nilai integritas ASN adalah...",
    options: [
      { id: "a", text: "Menerima parsel tersebut karena izin sudah terbit sesuai prosedur dan tidak ada janji sebelumnya", correct: false },
      { id: "b", text: "Menolak secara halus dan menjelaskan bahwa pelayanan tepat waktu adalah kewajiban ASN tanpa imbalan", correct: true },
      { id: "c", text: "Menerima parsel lalu membagikannya kepada seluruh rekan satu ruangan agar adil", correct: false },
      { id: "d", text: "Menyuruh pemohon menitipkan parsel di rumah pribadi agar tidak terlihat di kantor", correct: false },
      { id: "e", text: "Menerima terlebih dahulu lalu menyumbangkannya ke panti asuhan tanpa melapor", correct: false },
    ],
    explanation:
      "Berdasarkan Pasal 12B UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001 (UU Tipikor), pemberian terkait jabatan dan pelayanan publik termasuk gratifikasi yang dilarang. Sikap berintegritas adalah menolak sejak awal secara sopan, atau melaporkannya kepada KPK/UPG paling lambat 30 hari kerja jika tidak dapat ditolak.",
  },
  {
    id: "twk-04",
    category: "TWK",
    subtopic: "Bela Negara",
    sourceTag: "UUD 1945 Ps. 27",
    prompt:
      "Pasal 27 ayat (3) UUD NRI Tahun 1945 menyatakan bahwa setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara. Wujud bela negara yang paling relevan bagi ASN di era digital adalah...",
    options: [
      { id: "a", text: "Wajib mengikuti pelatihan militer bersenjata setiap akhir pekan", correct: false },
      { id: "b", text: "Menjaga kerahasiaan data negara, melawan hoaks, dan melayani masyarakat secara profesional", correct: true },
      { id: "c", text: "Menghindari penggunaan seluruh teknologi informasi buatan luar negeri", correct: false },
      { id: "d", text: "Membatasi akses masyarakat terhadap informasi publik agar situasi selalu kondusif", correct: false },
      { id: "e", text: "Menyerahkan seluruh urusan pertahanan non-militer hanya kepada TNI dan Polri", correct: false },
    ],
    explanation:
      "Bela negara bersifat fisik dan non-fisik. Bagi ASN, wujud nyata bela negara adalah pengabdian sesuai profesi: menjaga keamanan data/informasi, menangkal disinformasi, dan menjalankan pelayanan publik berintegritas.",
  },
  {
    id: "twk-05",
    category: "TWK",
    subtopic: "Pilar Negara",
    sourceTag: "UUD 1945 Ps. 11",
    prompt:
      "Dalam sistem ketatanegaraan Indonesia setelah amandemen UUD 1945, Presiden dalam menyatakan perang, membuat perdamaian, dan perjanjian dengan negara lain harus mendapat persetujuan dari...",
    options: [
      { id: "a", text: "Majelis Permusyawaratan Rakyat (MPR)", correct: false },
      { id: "b", text: "Dewan Perwakilan Rakyat (DPR)", correct: true },
      { id: "c", text: "Dewan Perwakilan Daerah (DPD)", correct: false },
      { id: "d", text: "Mahkamah Agung (MA)", correct: false },
      { id: "e", text: "Badan Pemeriksa Keuangan (BPK)", correct: false },
    ],
    explanation:
      "Berdasarkan Pasal 11 ayat (1) UUD NRI Tahun 1945, Presiden dengan persetujuan DPR menyatakan perang, membuat perdamaian, dan perjanjian dengan negara lain sebagai wujud checks and balances.",
  },
  {
    id: "twk-06",
    category: "TWK",
    subtopic: "Pancasila",
    sourceTag: "Nilai Pancasila",
    prompt:
      "Pembangunan fasilitas ramah disabilitas di kantor pelayanan publik serta pemerataan akses kesehatan di wilayah 3T merupakan pengamalan utama Pancasila, khususnya sila...",
    options: [
      { id: "a", text: "Ketuhanan Yang Maha Esa", correct: false },
      { id: "b", text: "Persatuan Indonesia", correct: false },
      { id: "c", text: "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan", correct: false },
      { id: "d", text: "Keadilan Sosial bagi Seluruh Rakyat Indonesia", correct: true },
      { id: "e", text: "Kemanusiaan yang Adil dan Beradab", correct: false },
    ],
    explanation:
      "Pemerataan akses layanan dasar dan keadilan distributif agar setiap warga memperoleh kesempatan setara merupakan inti dari Sila ke-5: Keadilan Sosial bagi Seluruh Rakyat Indonesia.",
  },
  {
    id: "twk-07",
    category: "TWK",
    subtopic: "Bahasa Negara",
    sourceTag: "EYD Edisi V",
    prompt:
      "Manakah kalimat berikut yang seluruh ejaan dan penulisannya baku sesuai EYD Edisi V?",
    options: [
      { id: "a", text: "Para peserta ujian CPNS di harapkan hadir 60 menit sebelum jadwal dimulai.", correct: false },
      { id: "b", text: "Kualitas sistim pelayanan publik harus terus ditingkatkan di era digital.", correct: false },
      { id: "c", text: "Panitia menganalisis hasil evaluasi kinerja secara objektif dan transparan.", correct: true },
      { id: "d", text: "Aktifitas pendaftaran daring berjalan lancar tanpa kendala tehnis.", correct: false },
      { id: "e", text: "Dokumen persyaratan wajib di unggah sebelum batas waktu yang ditentukan.", correct: false },
    ],
    explanation:
      "Kata baku yang tepat adalah 'menganalisis' dan 'objektif' (opsi C). Kesalahan lain: 'di harapkan' (diharapkan), 'sistim' (sistem), 'aktifitas/tehnis' (aktivitas/teknis), 'di unggah' (diunggah).",
  },
  {
    id: "twk-08",
    category: "TWK",
    subtopic: "Pilar Negara",
    sourceTag: "UUD 1945 Ps. 23E",
    prompt:
      "Menurut Pasal 23E ayat (1) UUD NRI Tahun 1945, lembaga negara yang bebas dan mandiri untuk memeriksa pengelolaan dan tanggung jawab tentang keuangan negara adalah...",
    options: [
      { id: "a", text: "Kementerian Keuangan", correct: false },
      { id: "b", text: "Komisi Pemberantasan Korupsi (KPK)", correct: false },
      { id: "c", text: "Badan Pemeriksa Keuangan (BPK)", correct: true },
      { id: "d", text: "Otoritas Jasa Keuangan (OJK)", correct: false },
      { id: "e", text: "Bank Indonesia (BI)", correct: false },
    ],
    explanation:
      "Pasal 23E ayat (1) UUD 1945 menegaskan bahwa pemeriksaan pengelolaan dan tanggung jawab keuangan negara dilakukan oleh satu Badan Pemeriksa Keuangan (BPK) yang bebas dan mandiri.",
  },
  {
    id: "twk-09",
    category: "TWK",
    subtopic: "Pilar Negara",
    sourceTag: "UUD 1945 Ps. 14",
    prompt:
      "Dalam memberikan amnesti dan abolisi, Presiden menurut Pasal 14 ayat (2) UUD NRI Tahun 1945 wajib memperhatikan pertimbangan dari...",
    options: [
      { id: "a", text: "Mahkamah Agung (MA)", correct: false },
      { id: "b", text: "Mahkamah Konstitusi (MK)", correct: false },
      { id: "c", text: "Dewan Perwakilan Rakyat (DPR)", correct: true },
      { id: "d", text: "Majelis Permusyawaratan Rakyat (MPR)", correct: false },
      { id: "e", text: "Komisi Yudisial (KY)", correct: false },
    ],
    explanation:
      "Hafalan wajib TWK Pasal 14: Grasi & Rehabilitasi memperhatikan pertimbangan MA (ayat 1), sedangkan Amnesti & Abolisi memperhatikan pertimbangan DPR (ayat 2).",
  },
  {
    id: "twk-10",
    category: "TWK",
    subtopic: "Nasionalisme",
    sourceTag: "Sejarah Nasional",
    prompt:
      "Organisasi pergerakan nasional modern pertama di Indonesia yang berdiri pada 20 Mei 1908 dan diperingati sebagai Hari Kebangkitan Nasional adalah...",
    options: [
      { id: "a", text: "Sarekat Islam", correct: false },
      { id: "b", text: "Indische Partij", correct: false },
      { id: "c", text: "Budi Utomo", correct: true },
      { id: "d", text: "Perhimpunan Indonesia", correct: false },
      { id: "e", text: "Partai Nasional Indonesia", correct: false },
    ],
    explanation:
      "Budi Utomo didirikan oleh dr. Sutomo dan para mahasiswa STOVIA pada 20 Mei 1908 atas gagasan dr. Wahidin Sudirohusodo, menandai dimulainya era perjuangan modern melalui organisasi.",
  },
  {
    id: "twk-11",
    category: "TWK",
    subtopic: "Pilar Negara",
    sourceTag: "UUD 1945 Ps. 37",
    prompt:
      "Sesuai Pasal 37 ayat (5) UUD NRI Tahun 1945, ketentuan yang secara tegas tidak dapat dilakukan perubahan (amandemen) adalah mengenai...",
    options: [
      { id: "a", text: "Masa jabatan Presiden dan Wakil Presiden", correct: false },
      { id: "b", text: "Bentuk Negara Kesatuan Republik Indonesia", correct: true },
      { id: "c", text: "Susunan keanggotaan MPR dan DPD", correct: false },
      { id: "d", text: "Tata cara pemilihan kepala daerah", correct: false },
      { id: "e", text: "Sistem anggaran pendapatan dan belanja negara", correct: false },
    ],
    explanation:
      "Pasal 37 ayat (5) UUD 1945 secara eksplisit menyatakan: 'Khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan.'",
  },
  {
    id: "twk-12",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "UU No. 20/2023 ASN",
    prompt:
      "Salah satu asas penyelenggaraan kebijakan dan manajemen ASN dalam UU No. 20 Tahun 2023 adalah netralitas. Bentuk pelanggaran netralitas ASN menjelang pemilu yang paling jelas adalah...",
    options: [
      { id: "a", text: "Menggunakan hak pilihnya secara rahasia di bilik suara pada hari pemungutan suara", correct: false },
      { id: "b", text: "Menghadiri sosialisasi tata cara pencoblosan yang diselenggarakan KPU", correct: false },
      { id: "c", text: "Membuat unggahan dukungan terbuka kepada salah satu pasangan calon di media sosial pribadi", correct: true },
      { id: "d", text: "Membaca visi dan misi seluruh pasangan calon sebagai bahan pertimbangan pribadi", correct: false },
      { id: "e", text: "Membantu pengamanan distribusi logistik pemilu atas penugasan resmi instansi", correct: false },
    ],
    explanation:
      "Berdasarkan Pasal 2 huruf f dan Pasal 9 ayat (2) UU No. 20 Tahun 2023 tentang ASN, pegawai ASN wajib bebas dari pengaruh dan intervensi semua golongan serta partai politik. Memberi dukungan terbuka di media sosial melanggar asas netralitas ASN.",
  },
  {
    id: "twk-13",
    category: "TWK",
    subtopic: "Bahasa Negara",
    sourceTag: "EYD Edisi V",
    prompt:
      "Penggunaan tanda koma (,) yang paling tepat sesuai kaidah EYD Edisi V terdapat pada kalimat...",
    options: [
      { id: "a", text: "Ia ingin membeli buku, pensil, dan penghapus di toko alat tulis.", correct: true },
      { id: "b", text: "Karena hujan deras sehingga rapat ditunda, sampai besok pagi.", correct: false },
      { id: "c", text: "Peserta ujian yang terlambat, tidak diperkenankan masuk ruangan.", correct: false },
      { id: "d", text: "Meskipun lelah tetapi, ia tetap menyelesaikan laporan tepat waktu.", correct: false },
      { id: "e", text: "Kepala dinas mengatakan, bahwa layanan digital akan diperluas.", correct: false },
    ],
    explanation:
      "Tanda koma wajib dipakai di antara unsur-unsur dalam perincian lebih dari dua unsur termasuk sebelum 'dan' (opsi A). Subjek tidak dipisah koma dari predikat (C), dan kata 'bahwa' tidak didahului koma (E).",
  },
  {
    id: "twk-14",
    category: "TWK",
    subtopic: "Bela Negara",
    sourceTag: "UUD 1945 Ps. 30",
    prompt:
      "Dalam sistem pertahanan dan keamanan rakyat semesta (Sishankamrata) menurut Pasal 30 ayat (2) UUD 1945, posisi rakyat adalah sebagai...",
    options: [
      { id: "a", text: "Kekuatan utama bersama TNI dan Polri", correct: false },
      { id: "b", text: "Kekuatan pendukung", correct: true },
      { id: "c", text: "Komponen inti pertahanan negara", correct: false },
      { id: "d", text: "Cadangan wajib militer permanen", correct: false },
      { id: "e", text: "Pengendali utama operasi keamanan", correct: false },
    ],
    explanation:
      "Pasal 30 ayat (2) UUD 1945 menyatakan usaha pertahanan dan keamanan negara dilaksanakan melalui Sishankamrata oleh TNI dan Polri sebagai kekuatan utama, dan rakyat sebagai kekuatan pendukung.",
  },
  {
    id: "twk-15",
    category: "TWK",
    subtopic: "Pancasila",
    sourceTag: "Nilai Pancasila",
    prompt:
      "Dalam rapat musyawarah desa, usulan Anda tidak terpilih karena mayoritas warga menyetujui opsi lain yang dinilai lebih mendesak. Sikap yang mencerminkan pengamalan Sila ke-4 Pancasila adalah...",
    options: [
      { id: "a", text: "Meninggalkan ruang rapat agar tidak perlu terlibat dalam pelaksanaan keputusan", correct: false },
      { id: "b", text: "Menerima keputusan musyawarah dengan lapang dada dan ikut melaksanakannya secara bertanggung jawab", correct: true },
      { id: "c", text: "Mengajak kelompok pendukung Anda untuk menolak hasil rapat di luar forum", correct: false },
      { id: "d", text: "Meminta pemungutan suara diulang terus sampai usulan Anda menang", correct: false },
      { id: "e", text: "Menyetujui di dalam rapat namun tidak membantu saat pelaksanaan di lapangan", correct: false },
    ],
    explanation:
      "Inti Sila ke-4 Pancasila mencakup menghormati dan menjunjung tinggi setiap keputusan yang dicapai sebagai hasil musyawarah serta melaksanakannya dengan itikad baik dan rasa tanggung jawab.",
  },
];
