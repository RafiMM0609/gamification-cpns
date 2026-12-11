import type { Question } from "./types";

export const TKP_BANK: Question[] = [
  {
    id: "tkp-01",
    category: "TKP",
    subtopic: "Pelayanan Publik",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Sepuluh menit sebelum loket pelayanan tutup dan antrean sudah kosong, datang seorang warga lansia dari desa jauh yang berkasnya kurang satu lembar fotokopi KTP. Sikap terbaik Anda sebagai petugas adalah...",
    options: [
      { id: "a", text: "Menjelaskan kekurangan berkas dengan ramah, lalu membantu memfasilitasi fotokopi (atau mengarahkan ke mesin terdekat) agar layanan tetap tuntas hari ini.", score: 5 },
      { id: "b", text: "Menerima berkas yang sudah ada dan memberi tanda terima agar warga cukup menyusulkan fotokopi KTP besok pagi tanpa antre ulang.", score: 4 },
      { id: "c", text: "Menjelaskan dengan sopan bahwa berkas belum lengkap dan memintanya kembali besok pagi saat jam layanan dibuka.", score: 3 },
      { id: "d", text: "Meminta warga mencari fotokopi di luar dan kembali sebelum loket tutup 10 menit lagi; jika terlambat baru diproses besok.", score: 2 },
      { id: "e", text: "Langsung menolak berkas karena jam operasional hampir habis dan syarat administrasi tidak terpenuhi.", score: 1 },
    ],
    explanation:
      "Pada aspek Pelayanan Publik, skor 5 diberikan untuk sikap solutif, proaktif, ramah, dan responsif terhadap kelompok rentan (lansia) selama tetap sesuai prosedur.",
  },
  {
    id: "tkp-02",
    category: "TKP",
    subtopic: "Jejaring Kerja",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Anda ditugaskan memimpin proyek lintas bidang, namun salah satu anggota dari bidang lain sering terlambat mengirimkan data sehingga menghambat jadwal tim. Langkah paling tepat yang Anda lakukan adalah...",
    options: [
      { id: "a", text: "Mengajak berdiskusi secara pribadi untuk mencari akar kendalanya, lalu menyepakati jadwal kirim dan pembagian bantuan teknis bersama.", score: 5 },
      { id: "b", text: "Mengingatkannya secara sopan di grup tim dan membuat pengingat tenggat waktu otomatis untuk seluruh anggota.", score: 4 },
      { id: "c", text: "Mengerjakan sebagian datanya sendiri agar jadwal proyek tidak mundur sambil tetap menunggunya mengirim sisanya.", score: 3 },
      { id: "d", text: "Langsung melaporkan keterlambatannya kepada kepala bidangnya agar ia segera mendapat teguran.", score: 2 },
      { id: "e", text: "Membiarkan saja karena itu tanggung jawab bidangnya, lalu menjelaskan pada rapat akhir bahwa keterlambatan bukan salah Anda.", score: 1 },
    ],
    explanation:
      "Jejaring Kerja menilai kemampuan kolaborasi dan komunikasi konstruktif. Mengajak diskusi empatik untuk memecahkan hambatan bersama (skor 5) lebih efektif daripada langsung menghukum atau pasif.",
  },
  {
    id: "tkp-03",
    category: "TKP",
    subtopic: "TIK & Inovasi",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Instansi Anda baru saja meluncurkan aplikasi persuratan digital untuk menggantikan arsip kertas, namun beberapa pegawai senior mengeluh kesulitan menggunakannya. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Mempelajari aplikasi dengan cepat, membuat panduan ringkas bergambar, dan menawarkan pendampingan singkat bagi rekan senior yang membutuhkan.", score: 5 },
      { id: "b", text: "Menguasai aplikasi tersebut lebih dulu lalu membantu rekan senior setiap kali mereka bertanya.", score: 4 },
      { id: "c", text: "Mengusulkan kepada atasan agar instansi mengadakan pelatihan resmi penggunaan aplikasi bagi pegawai senior.", score: 3 },
      { id: "d", text: "Fokus menggunakan aplikasi untuk pekerjaan sendiri agar target pribadi tidak terganggu.", score: 2 },
      { id: "e", text: "Tetap memakai sistem kertas dulu sampai seluruh pegawai senior merasa siap beralih.", score: 1 },
    ],
    explanation:
      "Aspek TIK menghargai adaptasi cepat sekaligus inisiatif membantu transformasi digital di lingkungan kerja (skor 5).",
  },
  {
    id: "tkp-04",
    category: "TKP",
    subtopic: "Sosial Budaya",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Anda baru dimutasi ke kantor cabang di daerah dengan adat dan bahasa lokal yang berbeda dari daerah asal Anda. Beberapa warga tampak canggung saat berkomunikasi dengan Anda. Tindakan Anda adalah...",
    options: [
      { id: "a", text: "Aktif mempelajari sapaan dasar dan tata krama setempat serta menyapa warga dengan ramah agar terbangun kedekatan dan saling menghargai.", score: 5 },
      { id: "b", text: "Meminta rekan kerja asli daerah tersebut mendampingi saat pelayanan sambil perlahan mengenal kebiasaan setempat.", score: 4 },
      { id: "c", text: "Tetap menggunakan bahasa Indonesia formal yang sopan agar tidak salah ucap dalam bahasa daerah.", score: 3 },
      { id: "d", text: "Menunggu warga menyesuaikan diri karena pelayanan instansi pemerintah menggunakan bahasa nasional.", score: 2 },
      { id: "e", text: "Meminta penugasan di bagian administrasi belakang agar tidak perlu banyak berinteraksi langsung dengan warga.", score: 1 },
    ],
    explanation:
      "Aspek Sosial Budaya mengutamakan keterbukaan, penghormatan terhadap kearifan lokal, dan inisiatif beradaptasi agar pelayanan publik tetap inklusif.",
  },
  {
    id: "tkp-05",
    category: "TKP",
    subtopic: "Profesionalisme",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Saat sedang cuti tahunan bersama keluarga, atasan menelepon karena ada dokumen laporan darurat yang hanya Anda yang tahu lokasi file mentahnya. Reaksi Anda adalah...",
    options: [
      { id: "a", text: "Segera mengirimkan tautan file dan petunjuk singkat dari ponsel agar pekerjaan tim tetap jalan, lalu kembali menikmati waktu bersama keluarga.", score: 5 },
      { id: "b", text: "Menjelaskan lokasi file di komputer kantor kepada rekan kerja lewat telepon agar mereka bisa mengambilnya sendiri.", score: 4 },
      { id: "c", text: "Membalas pesan atasan nanti sore setelah acara keluarga selesai agar tidak mengganggu momen cuti.", score: 3 },
      { id: "d", text: "Meminta maaf dan menyarankan laporan ditunda sampai Anda masuk kantor minggu depan.", score: 2 },
      { id: "e", text: "Tidak mengangkat telepon karena sedang berada dalam masa cuti resmi.", score: 1 },
    ],
    explanation:
      "Profesionalisme tercermin dari tanggung jawab dan solusi cepat tanpa mengorbankan hak cuti secara berlebihan (kirim file/tautan singkat dari ponsel = skor 5).",
  },
  {
    id: "tkp-06",
    category: "TKP",
    subtopic: "Anti-Radikalisme",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Di grup obrolan alumni yang juga diikuti beberapa rekan kantor, seseorang membagikan artikel provokatif yang menyudutkan kelompok agama tertentu dan mengajak menolak Pancasila. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Meluruskan secara santun dan objektif dengan fakta serta nilai persatuan, mengingatkan etika bermedia sosial, dan melaporkan konten jika melanggar hukum.", score: 5 },
      { id: "b", text: "Mengingatkan admin grup secara pribadi agar menghapus unggahan provokatif tersebut demi menjaga kerukunan.", score: 4 },
      { id: "c", text: "Tidak ikut menyebarkan artikel tersebut dan mengalihkan pembicaraan grup ke topik positif lain.", score: 3 },
      { id: "d", text: "Langsung keluar dari grup tanpa berkomentar apa pun agar tidak terlibat masalah.", score: 2 },
      { id: "e", text: "Membalas dengan kata-kata kasar agar pengirim merasa malu di depan anggota grup lain.", score: 1 },
    ],
    explanation:
      "Aspek Anti-Radikalisme menilai keberanian bersikap tegas namun santun dan konstruktif dalam menjaga ideologi Pancasila serta menangkal provokasi SARA.",
  },
  {
    id: "tkp-07",
    category: "TKP",
    subtopic: "Pelayanan Publik",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Seorang warga memarahi Anda di depan loket dengan suara keras karena antrean layanan daring sedang mengalami gangguan server pusat. Respons terbaik Anda adalah...",
    options: [
      { id: "a", text: "Tetap tenang, mendengarkan keluhannya dengan empati, memohon maaf atas ketidaknyamanan, lalu menjelaskan estimasi pemulihan serta menawarkan pencatatan antrean prioritas.", score: 5 },
      { id: "b", text: "Meminta maaf dengan sopan dan mempersilakannya menunggu di ruang tunggu ber-AC hingga sistem kembali normal.", score: 4 },
      { id: "c", text: "Menjelaskan bahwa gangguan berasal dari server pusat sehingga di luar kendali petugas loket.", score: 3 },
      { id: "d", text: "Meminta petugas keamanan menenangkan warga tersebut agar tidak mengganggu pemohon lain.", score: 2 },
      { id: "e", text: "Menegurnya dengan nada tegas agar tidak menyalahkan petugas loket atas gangguan sistem.", score: 1 },
    ],
    explanation:
      "Dalam Pelayanan Publik, mengendalikan emosi, berempati, dan menawarkan solusi konkret (antrean prioritas/informasi jelas) memperoleh skor tertinggi (5).",
  },
  {
    id: "tkp-08",
    category: "TKP",
    subtopic: "Profesionalisme",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Anda menyadari ada kekeliruan angka pada laporan bulanan yang sudah telanjur dikirim ke atasan satu jam lalu, namun atasan belum membacanya. Tindakan Anda adalah...",
    options: [
      { id: "a", text: "Segera memperbaiki data secara menyeluruh, mengirimkan versi revisi yang jelas, dan melapor jujur kepada atasan mengenai bagian yang diperbaiki.", score: 5 },
      { id: "b", text: "Mengirimkan file revisi terbaru tanpa menjelaskan detail kesalahannya agar tidak memperpanjang masalah.", score: 4 },
      { id: "c", text: "Menunggu atasan membaca terlebih dahulu, lalu segera memperbaiki jika beliau menanyakan angka tersebut.", score: 3 },
      { id: "d", text: "Meminta rekan kerja yang ikut menyusun laporan untuk menyampaikan ralat kepada atasan.", score: 2 },
      { id: "e", text: "Membiarkan saja karena selisih angkanya kecil dan kemungkinan tidak diperhatikan.", score: 1 },
    ],
    explanation:
      "Profesionalisme dan integritas menuntut akuntabilitas proaktif: mengakui kekeliruan secara jujur sekaligus langsung menyodorkan perbaikan tuntas (skor 5).",
  },
  {
    id: "tkp-09",
    category: "TKP",
    subtopic: "TIK & Inovasi",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Anda menerima email yang mengaku dari tim IT instansi meminta Anda memasukkan kata sandi akun kepegawaian melalui tautan asing untuk 'pembaruan darurat'. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Tidak mengeklik tautan tersebut, memverifikasi langsung ke tim IT resmi, dan mengingatkan rekan kerja agar waspada terhadap upaya phishing.", score: 5 },
      { id: "b", text: "Menghapus email tersebut dan melaporkannya sebagai spam tanpa mengeklik tautan apa pun.", score: 4 },
      { id: "c", text: "Mengabaikan email tersebut karena merasa akun kepegawaian Anda masih bisa diakses normal.", score: 3 },
      { id: "d", text: "Membuka tautannya sebentar untuk melihat tampilannya asli atau palsu, lalu menutupnya kembali.", score: 2 },
      { id: "e", text: "Segera mengisi kata sandi agar akun kepegawaian tidak terblokir.", score: 1 },
    ],
    explanation:
      "Literasi keamanan digital (cyber hygiene) di aspek TIK menghargai tindakan preventif + verifikasi resmi + edukasi ke rekan kerja (skor 5).",
  },
  {
    id: "tkp-10",
    category: "TKP",
    subtopic: "Jejaring Kerja",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Dalam rapat persiapan acara instansi, terjadi perdebatan panas antara dua rekan Anda yang sama-sama mempertahankan konsepnya. Sebagai anggota tim, Anda akan...",
    options: [
      { id: "a", text: "Menengahi dengan tenang, merangkum keunggulan masing-masing ide, lalu mengusulkan sintesis terbaik yang paling sesuai dengan tujuan dan anggaran acara.", score: 5 },
      { id: "b", text: "Mengusulkan pemungutan suara secara terbuka agar keputusan cepat diambil tanpa berlarut-larut.", score: 4 },
      { id: "c", text: "Menyerahkan keputusan sepenuhnya kepada ketua panitia agar rapat segera selesai.", score: 3 },
      { id: "d", text: "Mendukung ide rekan yang paling dekat dengan Anda agar ia tidak tersinggung.", score: 2 },
      { id: "e", text: "Diam saja sambil bermain ponsel sampai perdebatan mereka mereda sendiri.", score: 1 },
    ],
    explanation:
      "Jejaring Kerja mengutamakan kemampuan mediasi dan kolaborasi win-win yang berorientasi pada tujuan bersama (skor 5).",
  },
];
