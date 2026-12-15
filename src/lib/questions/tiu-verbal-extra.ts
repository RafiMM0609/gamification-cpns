import type { Question } from "./types";
import { TIU_VERBAL_EXPANSION } from "./tiu-verbal-expansion";

export const TIU_VERBAL_EXTRA: Question[] = [
  {
    id: "tiu-verb-09",
    category: "TIU",
    subtopic: "Silogisme",
    sourceTag: "Logika Deduktif",
    prompt:
      "Semua ASN wajib menjaga rahasia jabatan. Sebagian penghuni kompleks Melati adalah ASN. Kesimpulan yang paling tepat adalah...",
    options: [
      { id: "a", text: "Semua penghuni kompleks Melati wajib menjaga rahasia jabatan.", correct: false },
      { id: "b", text: "Ada warga kompleks Melati yang wajib menjaga rahasia jabatan.", correct: true },
      { id: "c", text: "Semua yang menjaga rahasia jabatan tinggal di kompleks Melati.", correct: false },
      { id: "d", text: "Tidak ada penghuni kompleks Melati yang menjadi ASN.", correct: false },
      { id: "e", text: "Sebagian ASN tidak wajib menjaga rahasia jabatan.", correct: false },
    ],
    explanation:
      "Dari premis 'Semua A adalah B' dan 'Sebagian C adalah A', kesimpulan deduktif yang sah adalah 'Sebagian C adalah B'.",
  },
  {
    id: "tiu-verb-10",
    category: "TIU",
    subtopic: "Silogisme",
    sourceTag: "Logika Deduktif",
    prompt:
      "Jika sistem server stabil, maka verifikasi berkas selesai hari ini. Jika verifikasi berkas selesai hari ini, maka pengumuman terbit besok pagi. Kesimpulan yang sah adalah...",
    options: [
      { id: "a", text: "Jika pengumuman terbit besok pagi, maka sistem server pasti stabil.", correct: false },
      { id: "b", text: "Jika sistem server stabil, maka pengumuman terbit besok pagi.", correct: true },
      { id: "c", text: "Jika sistem server tidak stabil, pengumuman tetap terbit besok pagi.", correct: false },
      { id: "d", text: "Verifikasi berkas pasti selesai hari ini.", correct: false },
      { id: "e", text: "Pengumuman tidak mungkin terbit besok pagi.", correct: false },
    ],
    explanation:
      "Kaidah Silogisme Hipotetis: (P → Q) dan (Q → R), maka kesimpulan sah adalah (P → R).",
  },
  {
    id: "tiu-verb-11",
    category: "TIU",
    subtopic: "Silogisme",
    sourceTag: "Logika Deduktif",
    prompt:
      "Peserta dapat mengikuti ujian SKB hanya jika ia lolos ambang batas SKD. Nando mengikuti ujian SKB. Kesimpulannya adalah...",
    options: [
      { id: "a", text: "Nando lolos ambang batas SKD.", correct: true },
      { id: "b", text: "Nando meraih nilai SKD tertinggi.", correct: false },
      { id: "c", text: "Nando pasti diterima menjadi PNS.", correct: false },
      { id: "d", text: "Nando tidak perlu mengikuti tes wawancara.", correct: false },
      { id: "e", text: "Tidak dapat disimpulkan apakah Nando lolos SKD.", correct: false },
    ],
    explanation:
      "'P hanya jika Q' berarti P → Q. Karena Nando mengikuti SKB (P benar), maka Nando pasti lolos ambang batas SKD (Q benar).",
  },
  {
    id: "tiu-verb-12",
    category: "TIU",
    subtopic: "Silogisme",
    sourceTag: "Logika Deduktif",
    prompt:
      "Setiap ruang yang dilengkapi pendingin udara memiliki panel kendali. Sebagian ruang ujian tidak memiliki panel kendali. Kesimpulan yang pasti benar adalah...",
    options: [
      { id: "a", text: "Tidak ada ruang ujian yang dilengkapi pendingin udara.", correct: false },
      { id: "b", text: "Ada ruang ujian yang tidak dilengkapi pendingin udara.", correct: true },
      { id: "c", text: "Semua ruang ujian dilengkapi kipas angin.", correct: false },
      { id: "d", text: "Sebagian ruang ujian dilengkapi pendingin udara.", correct: false },
      { id: "e", text: "Tidak semua pendingin udara berada di ruang ujian.", correct: false },
    ],
    explanation:
      "Ruang tanpa panel tidak mungkin dilengkapi pendingin udara. Setidaknya satu ruang ujian tidak memiliki panel, jadi ada ruang ujian tanpa pendingin udara.",
  },
  {
    id: "tiu-verb-13",
    category: "TIU",
    subtopic: "Analogi",
    sourceTag: "Padanan Hubungan",
    prompt: "PENULIS : NASKAH = ARSITEK : ...",
    options: [
      { id: "a", text: "SEMEN", correct: false },
      { id: "b", text: "BATU BATA", correct: false },
      { id: "c", text: "DENAH", correct: true },
      { id: "d", text: "PENGGARIS", correct: false },
      { id: "e", text: "TUKANG", correct: false },
    ],
    explanation:
      "Hubungan profesi dan karya rancangan langsungnya: penulis menghasilkan naskah, arsitek menghasilkan rancangan/denah bangunan.",
  },
  {
    id: "tiu-verb-14",
    category: "TIU",
    subtopic: "Analogi",
    sourceTag: "Padanan Hubungan",
    prompt: "BENIH : POHON = ULAT : ...",
    options: [
      { id: "a", text: "DAUN", correct: false },
      { id: "b", text: "KUPU-KUPU", correct: true },
      { id: "c", text: "SARANG", correct: false },
      { id: "d", text: "BUNGA", correct: false },
      { id: "e", text: "CABANG", correct: false },
    ],
    explanation:
      "Hubungan fase awal pertumbuhan menjadi bentuk dewasa: benih tumbuh menjadi pohon, ulat bermetamorfosis menjadi kupu-kupu.",
  },
  {
    id: "tiu-verb-15",
    category: "TIU",
    subtopic: "Analogi",
    sourceTag: "Padanan Hubungan",
    prompt: "HUJAN : BANJIR = GEMPA : ...",
    options: [
      { id: "a", text: "GUNUNG", correct: false },
      { id: "b", text: "RERUNTUHAN", correct: true },
      { id: "c", text: "SEISMOGRAF", correct: false },
      { id: "d", text: "TEKTONIK", correct: false },
      { id: "e", text: "PAYUNG", correct: false },
    ],
    explanation:
      "Hubungan sebab → dampak langsung: hujan deras dapat menyebabkan banjir, gempa kuat dapat menyebabkan reruntuhan.",
  },
  {
    id: "tiu-verb-16",
    category: "TIU",
    subtopic: "Analogi",
    sourceTag: "Padanan Hubungan",
    prompt: "KATA : KALIMAT = BATA : ...",
    options: [
      { id: "a", text: "PASIR", correct: false },
      { id: "b", text: "DINDING", correct: true },
      { id: "c", text: "MERAH", correct: false },
      { id: "d", text: "TANAH LIAT", correct: false },
      { id: "e", text: "CAT", correct: false },
    ],
    explanation:
      "Hubungan unit penyusun menjadi struktur utuh: kumpulan kata membentuk kalimat, kumpulan bata membentuk dinding.",
  },
  {
    id: "tiu-verb-17",
    category: "TIU",
    subtopic: "Analogi",
    sourceTag: "Padanan Hubungan",
    prompt: "KAPAL : DERMAGA = PESAWAT : ...",
    options: [
      { id: "a", text: "PILOT", correct: false },
      { id: "b", text: "AWAN", correct: false },
      { id: "c", text: "BALING-BALING", correct: false },
      { id: "d", text: "BANDARA", correct: true },
      { id: "e", text: "SAYAP", correct: false },
    ],
    explanation:
      "Hubungan moda transportasi dan tempat bersandar/naik-turun penumpang: kapal di dermaga, pesawat di bandara.",
  },
  {
    id: "tiu-verb-18",
    category: "TIU",
    subtopic: "Logika Analitis",
    sourceTag: "Urutan Duduk",
    prompt:
      "Lima peserta (P, Q, R, S, T) duduk berderet di satu baris kursi nomor 1 sampai 5 dari kiri ke kanan. P duduk di kursi nomor 1. R duduk tepat di antara Q dan S. T duduk di paling kanan. Jika Q berada tepat di sebelah kanan P, siapakah yang duduk di kursi nomor 3?",
    options: [
      { id: "a", text: "P", correct: false },
      { id: "b", text: "Q", correct: false },
      { id: "c", text: "R", correct: true },
      { id: "d", text: "S", correct: false },
      { id: "e", text: "T", correct: false },
    ],
    explanation:
      "Kursi 1 = P, Kursi 5 = T. Q tepat di sebelah kanan P berarti Kursi 2 = Q. R tepat di antara Q dan S → Kursi 3 = R, Kursi 4 = S.",
  },
  {
    id: "tiu-verb-19",
    category: "TIU",
    subtopic: "Logika Analitis",
    sourceTag: "Perbandingan Usia",
    prompt:
      "Usia Maya lebih tua daripada Nisa, tetapi lebih muda daripada Oki. Usia Putra lebih muda daripada Nisa, sedangkan usia Rani lebih tua daripada Oki. Siapakah yang paling muda?",
    options: [
      { id: "a", text: "Maya", correct: false },
      { id: "b", text: "Nisa", correct: false },
      { id: "c", text: "Oki", correct: false },
      { id: "d", text: "Putra", correct: true },
      { id: "e", text: "Rani", correct: false },
    ],
    explanation:
      "Urutan dari tertua ke termuda: Rani > Oki > Maya > Nisa > Putra. Jadi yang paling muda adalah Putra.",
  },
  {
    id: "tiu-verb-20",
    category: "TIU",
    subtopic: "Logika Analitis",
    sourceTag: "Meja Bundar",
    prompt:
      "Empat pegawai (A, B, C, D) duduk mengelilingi meja bundar. A duduk berhadapan dengan C. B duduk di sebelah kanan A. Di manakah posisi D terhadap A?",
    options: [
      { id: "a", text: "Di sebelah kanan A", correct: false },
      { id: "b", text: "Di sebelah kiri A", correct: true },
      { id: "c", text: "Berhadapan langsung dengan A", correct: false },
      { id: "d", text: "Di sebelah kanan B", correct: false },
      { id: "e", text: "Tidak dapat ditentukan", correct: false },
    ],
    explanation:
      "Pada meja bundar berempat: jika C di depan A dan B di kanan A, maka satu-satunya kursi tersisa untuk D adalah tepat di sebelah kiri A (berhadapan dengan B).",
  },
  {
    id: "tiu-verb-21",
    category: "TIU",
    subtopic: "Silogisme",
    sourceTag: "Logika Deduktif",
    prompt:
      "Setiap Senin semua pegawai instansi X memakai seragam khaki. Budi, pegawai instansi X, hari ini memakai batik dan tidak memakai seragam khaki. Kesimpulan yang paling tepat adalah...",
    options: [
      { id: "a", text: "Hari ini adalah hari Jumat.", correct: false },
      { id: "b", text: "Hari ini bukan hari Senin.", correct: true },
      { id: "c", text: "Budi lupa jadwal seragam kantor.", correct: false },
      { id: "d", text: "Hari ini adalah hari libur nasional.", correct: false },
      { id: "e", text: "Budi bukan pegawai instansi tersebut.", correct: false },
    ],
    explanation:
      "Modus Tollens: Senin → khaki. Karena hari ini tidak memakai khaki (memakai batik), kesimpulan pasti yang sah hanyalah 'Hari ini bukan hari Senin'.",
  },
  {
    id: "tiu-verb-22",
    category: "TIU",
    subtopic: "Logika Analitis",
    sourceTag: "Rute Perjalanan",
    prompt:
      "Kota X terletak di sebelah utara Kota Y. Kota Z terletak di sebelah timur Kota Y. Jika seseorang berjalan lurus dari Kota X menuju Kota Z, ke arah manakah ia bergerak?",
    options: [
      { id: "a", text: "Barat Laut", correct: false },
      { id: "b", text: "Timur Laut", correct: false },
      { id: "c", text: "Tenggara", correct: true },
      { id: "d", text: "Barat Daya", correct: false },
      { id: "e", text: "Selatan", correct: false },
    ],
    explanation:
      "Dari X (utara) turun ke selatan menuju level Y, sekaligus bergeser ke timur menuju Z → gabungan selatan + timur adalah Tenggara.",
  },
  {
    id: "tiu-verb-23",
    category: "TIU",
    subtopic: "Analogi",
    sourceTag: "Padanan Hubungan",
    prompt: "LAPAR : MAKAN = HAUS : ...",
    options: [
      { id: "a", text: "GELAS", correct: false },
      { id: "b", text: "AIR", correct: false },
      { id: "c", text: "MINUM", correct: true },
      { id: "d", text: "TENGGOROKAN", correct: false },
      { id: "e", text: "KENYANG", correct: false },
    ],
    explanation:
      "Perhatikan kelas kata! 'Makan' adalah kata kerja (tindakan mengatasi lapar), maka padanannya untuk 'haus' adalah kata kerja 'minum' (bukan benda 'air').",
  },
  {
    id: "tiu-verb-24",
    category: "TIU",
    subtopic: "Silogisme",
    sourceTag: "Logika Deduktif",
    prompt:
      "Dalam simulasi ini, peserta hanya boleh masuk ruang CAT jika membawa kartu ujian dan KTP asli. Sinta membawa kartu ujian, tetapi KTP aslinya tertinggal di rumah. Kesimpulan yang sah adalah...",
    options: [
      { id: "a", text: "Sinta tetap diperbolehkan masuk ruang CAT.", correct: false },
      { id: "b", text: "Sinta tidak memenuhi syarat untuk masuk ruang CAT.", correct: true },
      { id: "c", text: "Sinta boleh masuk jika membawa fotokopi kartu keluarga.", correct: false },
      { id: "d", text: "Kartu ujian Sinta tidak berlaku.", correct: false },
      { id: "e", text: "Semua peserta tidak membawa KTP asli.", correct: false },
    ],
    explanation:
      "Syarat berbentuk konjungsi (DAN): kedua syarat wajib terpenuhi. Karena salah satu tidak terpenuhi, Sinta tidak memenuhi syarat masuk ruang CAT.",
  },
  {
    id: "tiu-verb-25",
    category: "TIU",
    subtopic: "Logika Analitis",
    sourceTag: "Seleksi Tim",
    prompt:
      "Dari 4 kandidat (F, G, H, I) akan dipilih 2 orang untuk dinas luar. Jika F dipilih, maka G tidak boleh dipilih. H dan I harus dipilih berdua atau tidak dipilih sama sekali. Jika F terpilih, siapa pasangan dinas luarnya?",
    options: [
      { id: "a", text: "G", correct: false },
      { id: "b", text: "H", correct: false },
      { id: "c", text: "I", correct: false },
      { id: "d", text: "H dan I bersama-sama", correct: false },
      { id: "e", text: "Tidak mungkin memilih tepat 2 orang jika F terpilih", correct: true },
    ],
    explanation:
      "Jika F terpilih, tersisa 1 slot. G dilarang bersama F, sedangkan H & I harus sepaket (butuh 2 slot). Maka tidak mungkin membentuk tim tepat 2 orang jika F terpilih!",
  },
  {
    id: "tiu-verb-26",
    category: "TIU",
    subtopic: "Penalaran Induktif",
    sourceTag: "Kisi-kisi TIU Baru",
    prompt:
      "Dalam tiga bulan terakhir, setiap kali kantor pelayanan membuka loket daring pada akhir pekan, jumlah antrean fisik pada hari Senin turun rata-rata 40%. Kesimpulan induktif yang paling mungkin tepat adalah...",
    options: [
      { id: "a", text: "Loket daring akhir pekan berkaitan dengan antrean Senin yang lebih pendek.", correct: true },
      { id: "b", text: "Permintaan layanan pada hari Selasa meningkat karena pemohon menghindari Senin.", correct: false },
      { id: "c", text: "Antrean hari Senin pasti akan menjadi nol jika loket daring dibuka tiap hari.", correct: false },
      { id: "d", text: "Pegawai loket fisik tidak perlu bekerja pada hari Senin.", correct: false },
      { id: "e", text: "Jumlah total pemohon layanan menurun drastis selama tiga bulan terakhir.", correct: false },
    ],
    explanation:
      "Penalaran induktif menarik generalisasi yang paling didukung pola data tanpa melebih-lebihkan (tidak pakai kata ekstrem 'pasti nol' atau 'tidak lagi membutuhkan').",
  },
  {
    id: "tiu-verb-27",
    category: "TIU",
    subtopic: "Penalaran Induktif",
    sourceTag: "Kisi-kisi TIU Baru",
    prompt:
      "Data evaluasi pelatihan menunjukkan: 85% peserta yang rutin mengerjakan simulasi CAT minimal 15 menit per hari berhasil melampaui ambang batas SKD, sementara hanya 30% peserta yang belajar mendadak seminggu sebelum ujian yang lolos. Pola yang paling tepat disimpulkan adalah...",
    options: [
      { id: "a", text: "Kelompok latihan rutin lebih sering melampaui ambang batas.", correct: true },
      { id: "b", text: "Durasi belajar lebih menentukan daripada seberapa rutin peserta berlatih.", correct: false },
      { id: "c", text: "Semua peserta yang berlatih 15 menit per hari pasti diterima menjadi PNS.", correct: false },
      { id: "d", text: "Simulasi CAT hanya berguna bagi peserta yang sudah pintar sejak awal.", correct: false },
      { id: "e", text: "Waktu belajar tidak berpengaruh terhadap hasil ujian SKD.", correct: false },
    ],
    explanation:
      "85% vs 30% menunjukkan korelasi kuat (bukan kepastian mutlak 100% atau mustahil 0%).",
  },
  {
    id: "tiu-verb-28",
    category: "TIU",
    subtopic: "Penalaran Induktif",
    sourceTag: "Kisi-kisi TIU Baru",
    prompt:
      "Di sebuah kecamatan, lima desa yang telah memasang sistem peringatan dini banjir berhasil mengevakuasi seluruh warga tanpa korban jiwa saat curah hujan ekstrem bulan lalu. Pernyataan yang paling tepat sebagai generalisasi induktif adalah...",
    options: [
      { id: "a", text: "Peringatan dini mungkin membantu evakuasi yang aman.", correct: true },
      { id: "b", text: "Sistem peringatan dini mencegah terjadinya hujan ekstrem di kecamatan tersebut.", correct: false },
      { id: "c", text: "Desa yang memiliki sistem peringatan dini tidak akan pernah mengalami banjir lagi.", correct: false },
      { id: "d", text: "Seluruh desa di Indonesia sudah memiliki sistem peringatan dini banjir.", correct: false },
      { id: "e", text: "Evakuasi warga hanya dapat dilakukan jika ada alat elektronik.", correct: false },
    ],
    explanation:
      "Sistem peringatan dini tidak menghentikan hujan atau banjir, melainkan mendukung kecepatan & keselamatan evakuasi.",
  },
  {
    id: "tiu-verb-29",
    category: "TIU",
    subtopic: "Penalaran Induktif",
    sourceTag: "Kisi-kisi TIU Baru",
    prompt:
      "Hasil survei kepuasan warga pada 4 puskesmas menunjukkan skor kepuasan tertinggi selalu diraih puskesmas yang menampilkan estimasi waktu tunggu secara transparan di layar ruang tunggu. Kesimpulan induktif yang paling wajar adalah...",
    options: [
      { id: "a", text: "Keterbukaan waktu tunggu berkaitan dengan kepuasan pasien.", correct: true },
      { id: "b", text: "Kualitas dokter tidak memengaruhi kepuasan pasien di puskesmas.", correct: false },
      { id: "c", text: "Layar ruang tunggu adalah satu-satunya faktor penentu kepuasan masyarakat.", correct: false },
      { id: "d", text: "Puskesmas tanpa layar informasi pasti selalu mendapat keluhan warga.", correct: false },
      { id: "e", text: "Warga tidak peduli berapa lama mereka menunggu asalkan ada televisi.", correct: false },
    ],
    explanation:
      "Pada empat puskesmas itu, keterbukaan waktu tunggu muncul bersama kepuasan lebih tinggi. Faktor lain seperti kualitas layanan belum dikendalikan.",
  },
  {
    id: "tiu-verb-30",
    category: "TIU",
    subtopic: "Penalaran Induktif",
    sourceTag: "Kisi-kisi TIU Baru",
    prompt:
      "Selama empat tahun berturut-turut, anggaran pemeliharaan jalan yang dialokasikan sebelum musim hujan selalu menekan biaya perbaikan darurat hingga separuhnya dibanding tahun ketika pemeliharaan dilakukan setelah jalan rusak berat. Simpulan yang paling tepat adalah...",
    options: [
      { id: "a", text: "Biaya perbaikan darurat cenderung turun setelah pemeliharaan dini.", correct: true },
      { id: "b", text: "Jalan yang dipelihara sebelum musim hujan tidak akan pernah rusak selamanya.", correct: false },
      { id: "c", text: "Biaya perbaikan darurat tidak lagi diperlukan dalam APBD daerah.", correct: false },
      { id: "d", text: "Musim hujan adalah satu-satunya penyebab kerusakan jalan di seluruh daerah.", correct: false },
      { id: "e", text: "Perbaikan jalan setelah rusak berat selalu lebih murah dalam jangka panjang.", correct: false },
    ],
    explanation:
      "Tren 4 tahun berturut-turut menunjukkan pola konsisten bahwa perawatan preventif sebelum musim hujan menekan biaya darurat secara signifikan.",
  },
  {
    id: "tiu-verb-31",
    category: "TIU",
    subtopic: "Penalaran Induktif",
    sourceTag: "Kisi-kisi 2026",
    prompt:
      "Selama enam bulan pengamatan di tiga unit layanan, setiap minggu saat loket mengaktifkan sistem nomor antrean berbasis pesan singkat, tingkat keluhan warga soal antrean turun di atas 50%. Generalisasi induktif yang paling tepat adalah...",
    options: [
      { id: "a", text: "Antrean lewat pesan singkat berkaitan dengan turunnya keluhan.", correct: true },
      { id: "b", text: "Semua warga tidak akan pernah mengeluh lagi jika semua layanan memakai pesan singkat.", correct: false },
      { id: "c", text: "Petugas loket tidak lagi perlu ramah kepada warga karena antrean sudah digital.", correct: false },
      { id: "d", text: "Unit layanan lain yang tidak memakai pesan singkat pasti memiliki kinerja buruk.", correct: false },
      { id: "e", text: "Jumlah pemohon layanan di tiga unit tersebut berkurang separuhnya.", correct: false },
    ],
    explanation:
      "Generalisasi induktif yang sah menggunakan pernyataan proporsional ('cenderung efektif') sesuai bukti 6 bulan di 3 unit tanpa klaim mutlak ('tidak akan pernah', 'pasti').",
  },
  {
    id: "tiu-verb-32",
    category: "TIU",
    subtopic: "Penalaran Induktif",
    sourceTag: "Kisi-kisi 2026",
    prompt:
      "Dari sepuluh pemerintah daerah yang diamati, empat dari lima yang rutin memublikasikan realisasi anggaran meraih opini Wajar Tanpa Pengecualian (WTP). Di kelompok yang tidak rutin, hanya dua dari lima yang meraihnya. Simpulan induktif yang paling wajar adalah...",
    options: [
      { id: "a", text: "Pada sampel ini, kelompok yang rutin memublikasikan anggaran lebih sering meraih WTP.", correct: true },
      { id: "b", text: "Publikasi di situs resmi adalah satu-satunya syarat untuk meraih opini WTP dari BPK.", correct: false },
      { id: "c", text: "Pemerintah daerah yang belum memiliki situs resmi dipastikan melakukan korupsi anggaran.", correct: false },
      { id: "d", text: "BPK tidak lagi perlu melakukan audit lapangan jika laporan sudah diunggah di situs.", correct: false },
      { id: "e", text: "Seluruh pemerintah daerah di Indonesia sudah meraih opini WTP dari BPK.", correct: false },
    ],
    explanation:
      "Proporsi penerima WTP adalah 80% dan 40%. Selisih ini menunjukkan hubungan dalam sampel. Data belum menjelaskan sebabnya.",
  },
  {
    id: "tiu-verb-33",
    category: "TIU",
    subtopic: "Penalaran Induktif",
    sourceTag: "Kisi-kisi 2026",
    prompt:
      "Setiap kali sekolah di Kabupaten X mengadakan kelas literasi digital bagi orang tua sebelum tahun ajaran baru, laporan kasus penipuan daring yang menyasar wali murid pada semester berjalan berkurang drastis. Pola yang paling tepat disimpulkan adalah...",
    options: [
      { id: "a", text: "Laporan penipuan cenderung turun usai kelas literasi.", correct: true },
      { id: "b", text: "Penipuan daring hanya pernah terjadi pada awal tahun ajaran baru.", correct: false },
      { id: "c", text: "Pelaku penipuan daring berhenti beroperasi di seluruh wilayah Kabupaten X.", correct: false },
      { id: "d", text: "Orang tua yang tidak mengikuti kelas literasi pasti menjadi korban penipuan.", correct: false },
      { id: "e", text: "Sekolah tidak perlu lagi mengajarkan pelajaran lain selain literasi digital.", correct: false },
    ],
    explanation:
      "Yang diukur adalah jumlah laporan. Data ini belum memastikan jumlah kejadian atau tingkat kewaspadaan orang tua.",
  },
  {
    id: "tiu-verb-34",
    category: "TIU",
    subtopic: "Penalaran Induktif",
    sourceTag: "Kisi-kisi 2026",
    prompt:
      "Catatan bengkel dinas menunjukkan bahwa kendaraan operasional yang diservis berkala setiap 5.000 km rata-rata dapat beroperasi 40% lebih lama tanpa mogok mendadak dibanding kendaraan yang baru diperbaiki saat rusak. Kesimpulan yang paling didukung data tersebut adalah...",
    options: [
      { id: "a", text: "Kendaraan yang rutin diservis cenderung lebih lama bebas mogok.", correct: true },
      { id: "b", text: "Kendaraan yang diservis tiap 5.000 km tidak mungkin mengalami kerusakan komponen.", correct: false },
      { id: "c", text: "Usia pakai seluruh kendaraan operasional selalu sama persis.", correct: false },
      { id: "d", text: "Bengkel dinas tidak perlu lagi menyediakan suku cadang darurat.", correct: false },
      { id: "e", text: "Kendaraan yang baru diperbaiki saat rusak tidak boleh digunakan untuk dinas luar.", correct: false },
    ],
    explanation:
      "Data rata-rata 40% lebih lama tanpa mogok mendukung kesimpulan induktif mengenai potensi peningkatan keandalan lewat perawatan berkala.",
  },
  {
    id: "tiu-verb-35",
    category: "TIU",
    subtopic: "Penalaran Induktif",
    sourceTag: "Kisi-kisi 2026",
    prompt:
      "Pada empat rapat koordinasi lintas instansi terakhir, rapat yang membagikan ringkasan agenda dan bahan diskusi 24 jam sebelumnya selalu selesai tepat waktu dengan keputusan tertulis, sedangkan rapat tanpa bahan awal sering molor. Simpulan induktif yang paling tepat adalah...",
    options: [
      { id: "a", text: "Rapat dengan bahan yang dibagikan lebih awal cenderung tepat waktu.", correct: true },
      { id: "b", text: "Rapat tanpa bahan awal tidak pernah menghasilkan keputusan apa pun.", correct: false },
      { id: "c", text: "Semua rapat yang membagikan bahan 24 jam sebelumnya pasti selesai dalam 15 menit.", correct: false },
      { id: "d", text: "Peserta rapat tidak perlu hadir langsung jika bahan diskusi sudah dibagikan.", correct: false },
      { id: "e", text: "Rapat koordinasi lintas instansi hanya boleh diadakan empat kali setahun.", correct: false },
    ],
    explanation:
      "Berdasarkan pola empat rapat terakhir, persiapan bahan lebih awal cenderung meningkatkan efektivitas dan ketepatan waktu rapat.",
  },
  verbal(36, "Silogisme",
    "Setiap dokumen rahasia disimpan di ruang khusus. Tidak satu pun berkas di ruang khusus boleh dipinjam. Sebagian laporan audit merupakan dokumen rahasia. Apa yang pasti benar?",
    ["Semua laporan audit boleh dipinjam.", "Semua berkas di ruang khusus adalah laporan audit.", "Sebagian laporan audit tidak boleh dipinjam.", "Semua laporan audit bersifat rahasia.", "Semua berkas yang tidak boleh dipinjam bersifat rahasia."], 2,
    "Laporan audit yang rahasia masuk ruang khusus. Larangan meminjam berlaku untuk seluruh isi ruang itu, termasuk laporan tersebut."),
  verbal(37, "Silogisme",
    "Jika jaringan putus, aplikasi beralih ke mode lokal. Jika mode lokal aktif, sinkronisasi tertunda. Saat ini sinkronisasi tidak tertunda. Apa yang pasti benar?",
    ["Jaringan putus.", "Mode lokal aktif.", "Sinkronisasi selalu lancar.", "Jaringan tidak putus.", "Aplikasi sedang diperbarui."], 3,
    "Telusuri implikasi dari belakang. Sinkronisasi tidak tertunda berarti mode lokal tidak aktif. Maka jaringan tidak putus."),
  verbal(38, "Silogisme",
    "Semua editor pernah mengikuti pelatihan bahasa. Sebagian peserta pelatihan bahasa adalah penerjemah. Apa yang dapat dipastikan tentang hubungan editor dan penerjemah?",
    ["Semua editor adalah penerjemah.", "Irisan kedua profesi itu belum diketahui.", "Sebagian editor pasti penerjemah.", "Tidak ada editor yang menjadi penerjemah.", "Semua penerjemah adalah editor."], 1,
    "Kedua kelompok bisa beririsan atau terpisah di antara peserta pelatihan. Premis tidak menetapkan anggota yang sama."),
  verbal(39, "Logika Analitis",
    "Empat sesi K, L, M, N berlangsung sekali masing-masing, satu per jam. K sebelum M, L tepat setelah K, dan N bukan sesi pertama. Urutan mana yang mungkin?",
    ["K–M–L–N", "N–K–L–M", "M–K–L–N", "L–K–N–M", "K–L–N–M"], 4,
    "K dan L harus berurutan. N tidak boleh pertama dan M harus setelah K. Hanya K–L–N–M memenuhi ketiga syarat di antara pilihan."),
  verbal(40, "Logika Analitis",
    "Pilih tiga dari A, B, C, D, E. A dan B tidak boleh bersama. C hanya boleh dipilih bersama D. Tepat satu dari D dan E harus dipilih. Tim mana yang sah?",
    ["A, C, D", "A, B, E", "B, C, E", "A, D, E", "C, D, E"], 0,
    "A, C, D memenuhi seluruh syarat. A dan B bentrok, C memerlukan D, sedangkan D dan E tidak boleh dipilih bersamaan."),
  verbal(41, "Logika Analitis",
    "Tiga petugas R, S, T masing-masing menangani satu loket berbeda bernomor 1, 2, 3. R tidak di loket 1. Nomor loket S lebih kecil daripada T. Jika T tidak di loket 3, siapa di loket 2?",
    ["R", "S", "T", "R atau S, belum pasti", "R atau T, belum pasti"], 2,
    "S harus mendahului T sehingga T tidak bisa di loket 1. Karena loket 3 juga dilarang, T di loket 2."),
  verbal(42, "Penalaran Induktif",
    "Jumlah kunjungan perpustakaan pada empat Senin berturut-turut adalah 98, 102, 101, 99. Pada empat Sabtu di minggu yang sama jumlahnya 159, 162, 158, 161. Jika kondisi serupa, perkiraan mana yang paling didukung?",
    ["Senin berikutnya sekitar 160.", "Sabtu berikutnya tepat 162.", "Setiap hari ada sekitar 130 kunjungan.", "Sabtu berikutnya sekitar 160.", "Selisih kedua hari selalu 60."], 3,
    "Nilai Sabtu mengelompok di sekitar 160. Estimasi ini mengikuti pola hari yang sama tanpa memaksakan satu angka pasti."),
  verbal(43, "Penalaran Induktif",
    "Dalam tiga uji pengiriman, berkas kecil selalu terkirim lancar lewat jaringan P dan Q. Berkas besar gagal lewat P tetapi berhasil lewat Q pada setiap uji. Dugaan awal mana yang paling layak diuji?",
    ["Semua berkas besar rusak.", "Jaringan P terkendala pada berkas besar.", "Jaringan Q selalu lebih cepat.", "P tidak dapat mengirim berkas apa pun.", "Berkas kecil membutuhkan waktu lebih lama."], 1,
    "Kegagalan hanya terjadi pada kombinasi P dan berkas besar. Kecepatan transfer tidak dicatat dan penyebab teknis masih perlu diuji."),
  verbal(44, "Penalaran Induktif",
    "Dari 100 permohonan daring, 12 perlu revisi. Dari 50 permohonan langsung, 10 perlu revisi. Sampel diambil acak pada bulan yang sama. Pola mana yang paling didukung?",
    ["Proporsi revisi daring lebih rendah.", "Proporsi revisi langsung lebih rendah.", "Kedua proporsi sama.", "Pemohon daring lebih teliti karena sistemnya.", "Jumlah revisi daring lebih sedikit."], 0,
    "Bandingkan proporsi dengan penyebut masing-masing. Daring 12%, langsung 20%. Jumlah absolut revisi daring justru lebih banyak. Penyebabnya belum diketahui."),
  ...TIU_VERBAL_EXPANSION,
];

function verbal(id: number, subtopic: string, prompt: string, options: string[], answer: number, explanation: string): Question {
  return {
    id: `tiu-verb-${id}`, category: "TIU", subtopic, sourceTag: "Latihan verbal",
    prompt, explanation,
    options: options.map((text, i) => ({id: "abcde"[i], text, correct: i === answer})),
  };
}
