import type { Question } from "./types";

export const TKP_BANK: Question[] = [
  {
    id: "tkp-01",
    category: "TKP",
    subtopic: "Pelayanan Publik",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Sepuluh menit sebelum loket pelayanan tutup dan antrean sudah kosong, datang seorang warga lansia dari desa jauh yang berkasnya kurang satu lembar fotokopi KTP. Sikap terbaik Anda sebagai petugas adalah...",
    options: [
      { id: "a", text: "Menjelaskan syaratnya dan membantu warga mengakses mesin fotokopi agar berkas lengkap sebelum tutup.", score: 5 },
      { id: "b", text: "Menjelaskan syaratnya dan menunjukkan tempat fotokopi terdekat sambil mengingatkan warga tentang waktu tutup loket.", score: 4 },
      { id: "c", text: "Menjelaskan dengan sopan bahwa berkas belum lengkap dan memintanya kembali besok pagi saat jam layanan dibuka.", score: 3 },
      { id: "d", text: "Meminta warga mencari fotokopi di luar dan kembali sebelum loket tutup 10 menit lagi; jika terlambat baru diproses besok.", score: 2 },
      { id: "e", text: "Menawarkan jadwal esok pagi sebelum memeriksa apakah fotokopi masih bisa dibuat hari ini.", score: 1 },
    ],
    explanation:
      "Pada aspek Pelayanan Publik, skor 5 diberikan untuk sikap solutif, proaktif, ramah, dan responsif terhadap kelompok rentan (lansia) selama tetap sesuai prosedur.",
  },
  {
    id: "tkp-02",
    category: "TKP",
    subtopic: "Jejaring Kerja",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Anda ditugaskan memimpin proyek lintas bidang, namun salah satu anggota dari bidang lain sering terlambat mengirimkan data sehingga menghambat jadwal tim. Langkah paling tepat yang Anda lakukan adalah...",
    options: [
      { id: "a", text: "Membahas kendala dengannya secara pribadi, lalu menyepakati bantuan dan tenggat baru.", score: 5 },
      { id: "b", text: "Mengingatkannya secara sopan di grup tim dan membuat pengingat tenggat waktu otomatis untuk seluruh anggota.", score: 4 },
      { id: "c", text: "Mengerjakan sebagian datanya sendiri agar jadwal proyek tidak mundur sambil tetap menunggunya mengirim sisanya.", score: 3 },
      { id: "d", text: "Meminta kepala bidangnya mengambil alih koordinasi sebelum membahas penyebab keterlambatan.", score: 2 },
      { id: "e", text: "Mencatat keterlambatan untuk evaluasi akhir tanpa mengubah rencana pengiriman saat ini.", score: 1 },
    ],
    explanation:
      "Jejaring Kerja menilai kemampuan kolaborasi dan komunikasi konstruktif. Mengajak diskusi empatik untuk memecahkan hambatan bersama (skor 5) lebih efektif daripada langsung menghukum atau pasif.",
  },
  {
    id: "tkp-03",
    category: "TKP",
    subtopic: "Adaptasi TIK",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Instansi Anda baru saja meluncurkan aplikasi persuratan digital untuk menggantikan arsip kertas, namun beberapa pegawai senior mengeluh kesulitan menggunakannya. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Menguji aplikasi, menyusun panduan singkat, lalu mendampingi rekan berlatih.", score: 5 },
      { id: "b", text: "Menguasai aplikasi tersebut lebih dulu lalu membantu rekan senior setiap kali mereka bertanya.", score: 4 },
      { id: "c", text: "Mengusulkan kepada atasan agar instansi mengadakan pelatihan resmi penggunaan aplikasi bagi pegawai senior.", score: 3 },
      { id: "d", text: "Fokus menggunakan aplikasi untuk pekerjaan sendiri agar target pribadi tidak terganggu.", score: 2 },
      { id: "e", text: "Mengusulkan transisi kembali ke kertas untuk semua tim sampai pelatihan berikutnya.", score: 1 },
    ],
    explanation:
      "Aspek TIK menghargai adaptasi cepat sekaligus inisiatif membantu transformasi digital di lingkungan kerja (skor 5).",
  },
  {
    id: "tkp-04",
    category: "TKP",
    subtopic: "Sosial Budaya",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Anda baru dimutasi ke kantor cabang di daerah dengan adat dan bahasa lokal yang berbeda dari daerah asal Anda. Beberapa warga tampak canggung saat berkomunikasi dengan Anda. Tindakan Anda adalah...",
    options: [
      { id: "a", text: "Mempelajari sapaan dan tata krama setempat sambil menanyakan bahasa yang nyaman bagi warga.", score: 5 },
      { id: "b", text: "Meminta rekan kerja asli daerah tersebut mendampingi saat pelayanan sambil perlahan mengenal kebiasaan setempat.", score: 4 },
      { id: "c", text: "Tetap menggunakan bahasa Indonesia formal yang sopan agar tidak salah ucap dalam bahasa daerah.", score: 3 },
      { id: "d", text: "Meminta rekan setempat mengambil alih seluruh percakapan dengan warga yang kurang nyaman.", score: 2 },
      { id: "e", text: "Mengusulkan pengalihan tugas ke bagian administrasi agar komunikasi ditangani petugas lokal.", score: 1 },
    ],
    explanation:
      "Aspek Sosial Budaya mengutamakan keterbukaan, penghormatan terhadap kearifan lokal, dan inisiatif beradaptasi agar pelayanan publik tetap inklusif.",
  },
  {
    id: "tkp-05",
    category: "TKP",
    subtopic: "Profesionalisme",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Saat sedang cuti tahunan bersama keluarga, atasan menelepon karena ada dokumen laporan darurat yang hanya Anda yang tahu lokasi file mentahnya. Reaksi Anda adalah...",
    options: [
      { id: "a", text: "Memberi tahu atasan lokasi berkas di penyimpanan resmi lewat kanal dinas dan memastikan ia bisa membukanya.", score: 5 },
      { id: "b", text: "Memberi petunjuk letak folder kepada atasan lewat kanal dinas dan memintanya menghubungi petugas arsip jika masih kesulitan.", score: 4 },
      { id: "c", text: "Membalas pesan atasan nanti sore setelah acara keluarga selesai agar tidak mengganggu momen cuti.", score: 3 },
      { id: "d", text: "Meminta maaf dan menyarankan laporan ditunda sampai Anda masuk kantor minggu depan.", score: 2 },
      { id: "e", text: "Menyarankan tim menunggu saya kembali agar tidak terjadi kesalahan penggunaan versi laporan.", score: 1 },
    ],
    explanation:
      "Petunjuk lokasi melalui kanal dinas membantu atasan yang berwenang tanpa memperluas akses. Konfirmasi memastikan kendala selesai tanpa harus mengambil alih pekerjaan saat cuti.",
  },
  {
    id: "tkp-06",
    category: "TKP",
    subtopic: "Anti-Radikalisme",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Di grup obrolan alumni yang juga diikuti beberapa rekan kantor, seseorang membagikan artikel provokatif yang menyudutkan kelompok agama tertentu dan mengajak menolak Pancasila. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Menanggapi dengan fakta secara santun, meminta moderasi, dan melaporkan ajakan kebencian melalui kanal terkait.", score: 5 },
      { id: "b", text: "Mengingatkan admin grup secara pribadi agar menghapus unggahan provokatif tersebut demi menjaga kerukunan.", score: 4 },
      { id: "c", text: "Tidak ikut menyebarkan artikel tersebut dan mengalihkan pembicaraan grup ke topik positif lain.", score: 3 },
      { id: "d", text: "Langsung keluar dari grup tanpa berkomentar apa pun agar tidak terlibat masalah.", score: 2 },
      { id: "e", text: "Meneruskan artikel beserta bantahan ke grup lain agar lebih banyak orang memberi penilaian.", score: 1 },
    ],
    explanation:
      "Aspek Anti-Radikalisme menilai keberanian bersikap tegas namun santun dan konstruktif dalam menjaga ideologi Pancasila serta menangkal provokasi SARA.",
  },
  {
    id: "tkp-07",
    category: "TKP",
    subtopic: "Pelayanan Publik",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Seorang warga memarahi Anda di depan loket dengan suara keras karena antrean layanan daring sedang mengalami gangguan server pusat. Respons terbaik Anda adalah...",
    options: [
      { id: "a", text: "Mendengarkan, meminta maaf, lalu memberi kabar terverifikasi dan menjaga urutan antreannya.", score: 5 },
      { id: "b", text: "Meminta maaf, memastikan nomor antreannya tetap berlaku, dan mengarahkan warga ke ruang tunggu hingga sistem pulih.", score: 4 },
      { id: "c", text: "Menjelaskan bahwa gangguan berasal dari server pusat sehingga di luar kendali petugas loket.", score: 3 },
      { id: "d", text: "Meminta petugas keamanan menenangkan warga tersebut agar tidak mengganggu pemohon lain.", score: 2 },
      { id: "e", text: "Mengarahkan warga langsung ke pusat pengaduan tanpa lebih dulu menindaklanjuti nomor antreannya.", score: 1 },
    ],
    explanation:
      "Keluhan perlu didengar dan ditanggapi dengan informasi yang sudah pasti. Menjaga nomor antrean melindungi hak pemohon lain. Menawarkan tempat menunggu saja belum menjawab kebutuhan informasi.",
  },
  {
    id: "tkp-08",
    category: "TKP",
    subtopic: "Profesionalisme",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Anda menyadari ada kekeliruan angka pada laporan bulanan yang sudah telanjur dikirim ke atasan satu jam lalu, namun atasan belum membacanya. Tindakan Anda adalah...",
    options: [
      { id: "a", text: "Memeriksa angka, segera mengirim revisi bertanda, dan menjelaskan koreksinya kepada atasan.", score: 5 },
      { id: "b", text: "Mengirimkan file revisi terbaru tanpa menjelaskan detail kesalahannya agar tidak memperpanjang masalah.", score: 4 },
      { id: "c", text: "Menunggu atasan membaca terlebih dahulu, lalu segera memperbaiki jika beliau menanyakan angka tersebut.", score: 3 },
      { id: "d", text: "Meminta rekan kerja yang ikut menyusun laporan untuk menyampaikan ralat kepada atasan.", score: 2 },
      { id: "e", text: "Memperbarui salinan arsip sendiri dan menunggu jadwal pelaporan bulan berikutnya untuk menyampaikan koreksi.", score: 1 },
    ],
    explanation:
      "Profesionalisme dan integritas menuntut akuntabilitas proaktif: mengakui kekeliruan secara jujur sekaligus langsung menyodorkan perbaikan tuntas (skor 5).",
  },
  {
    id: "tkp-09",
    category: "TKP",
    subtopic: "Adaptasi TIK",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Anda menerima email yang mengaku dari tim IT instansi meminta Anda memasukkan kata sandi akun kepegawaian melalui tautan asing untuk 'pembaruan darurat'. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Tidak membuka tautan, melapor ke TI resmi, dan mengingatkan tim tanpa meneruskan tautan.", score: 5 },
      { id: "b", text: "Menandai surel sebagai phishing lewat fasilitas resmi dan menunggu arahan petugas tanpa membuka tautannya.", score: 4 },
      { id: "c", text: "Mengabaikan email tersebut karena merasa akun kepegawaian Anda masih bisa diakses normal.", score: 3 },
      { id: "d", text: "Membalas alamat pengirim untuk meminta bukti bahwa permintaan itu memang berasal dari kantor.", score: 2 },
      { id: "e", text: "Meneruskan pesan dan tautannya ke grup umum agar rekan dapat membandingkan dengan surel mereka.", score: 1 },
    ],
    explanation:
      "Literasi keamanan digital (cyber hygiene) di aspek TIK menghargai tindakan preventif + verifikasi resmi + edukasi ke rekan kerja (skor 5).",
  },
  {
    id: "tkp-10",
    category: "TKP",
    subtopic: "Jejaring Kerja",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Dalam rapat persiapan acara instansi, terjadi perdebatan panas antara dua rekan Anda yang sama-sama mempertahankan konsepnya. Sebagai anggota tim, Anda akan...",
    options: [
      { id: "a", text: "Mengajak keduanya menilai usulan bersama berdasarkan tujuan dan anggaran acara.", score: 5 },
      { id: "b", text: "Mengusulkan pemungutan suara secara terbuka agar keputusan cepat diambil tanpa berlarut-larut.", score: 4 },
      { id: "c", text: "Menyerahkan keputusan sepenuhnya kepada ketua panitia agar rapat segera selesai.", score: 3 },
      { id: "d", text: "Mendukung konsep yang paling cepat dilaksanakan agar pembahasan anggaran dapat dimulai.", score: 2 },
      { id: "e", text: "Mengusulkan kedua konsep dijalankan sendiri-sendiri tanpa mengecek kecukupan anggaran bersama.", score: 1 },
    ],
    explanation:
      "Jejaring Kerja mengutamakan kemampuan mediasi dan kolaborasi win-win yang berorientasi pada tujuan bersama (skor 5).",
  },
];
