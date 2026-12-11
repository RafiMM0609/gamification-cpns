import type { Question } from "./types";

export const TKP_EXTRA: Question[] = [
  {
    id: "tkp-11",
    category: "TKP",
    subtopic: "Pelayanan Publik",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Seorang teman dekat SMA datang ke loket pelayanan Anda dan berbisik meminta berkasnya didahulukan agar tidak perlu mengantre panjang seperti warga lain. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Menolak dengan ramah dan menjelaskan bahwa seluruh pemohon harus mengikuti nomor antrean secara adil, lalu menyapanya hangat setelah gilirannya tiba.", score: 5 },
      { id: "b", text: "Memintanya tetap mengambil nomor antrean seperti warga lain tanpa perlu memberi penjelasan panjang.", score: 4 },
      { id: "c", text: "Memintanya menunggu di ruang tunggu sampai antrean sedikit lengang baru dibantu prosesnya.", score: 3 },
      { id: "d", text: "Meminta rekan loket sebelah memproses berkasnya agar tidak terlihat Anda yang mendahulukan.", score: 2 },
      { id: "e", text: "Langsung memproses berkasnya lebih dulu demi menjaga hubungan baik pertemanan.", score: 1 },
    ],
    explanation:
      "Pelayanan publik wajib menjunjung keadilan dan non-diskriminasi tanpa memandang kedekatan pribadi, disampaikan dengan ramah dan profesional (skor 5).",
  },
  {
    id: "tkp-12",
    category: "TKP",
    subtopic: "Pelayanan Publik",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Di ruang tunggu pelayanan yang penuh, datang seorang ibu hamil besar yang terlihat kelelahan berdiri karena seluruh kursi sudah terisi. Tindakan Anda sebagai petugas adalah...",
    options: [
      { id: "a", text: "Segera menghampiri dengan ramah, mencarikan kursi prioritas (atau mempersilakan duduk di kursi petugas), dan mengarahkannya ke jalur antrean prioritas.", score: 5 },
      { id: "b", text: "Mengumumkan lewat pengeras suara agar pengunjung lain bersedia memberikan kursinya kepada ibu hamil tersebut.", score: 4 },
      { id: "c", text: "Meminta petugas keamanan membantu mencarikan tempat duduk yang kosong untuk ibu tersebut.", score: 3 },
      { id: "d", text: "Berharap ada pengunjung yang peka memberikan kursinya tanpa perlu Anda turun tangan.", score: 2 },
      { id: "e", text: "Tetap fokus memanggil nomor antrean sesuai urutan karena semua warga punya hak sama.", score: 1 },
    ],
    explanation:
      "Kelompok rentan (ibu hamil, lansia, disabilitas) berhak atas layanan prioritas. Inisiatif proaktif petugas langsung memfasilitasi kursi & jalur prioritas bernilai 5.",
  },
  {
    id: "tkp-13",
    category: "TKP",
    subtopic: "Pelayanan Publik",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Warga yang baru selesai dilayani memberikan masukan bahwa papan petunjuk alur loket di kantor Anda membingungkan bagi pemohon baru. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Berterima kasih atas masukannya, mencatat poin yang membingungkan, dan mengusulkan perbaikan desain papan alur yang lebih jelas kepada pimpinan.", score: 5 },
      { id: "b", text: "Berterima kasih lalu mencatat masukannya di buku kotak saran agar dibahas saat evaluasi bulanan.", score: 4 },
      { id: "c", text: "Menjelaskan kembali alur yang benar kepada warga tersebut agar lain kali tidak bingung.", score: 3 },
      { id: "d", text: "Mendengarkan saja karena urusan papan petunjuk adalah tugas bagian umum, bukan loket.", score: 2 },
      { id: "e", text: "Membantah bahwa papan tersebut sudah sesuai standar dan warga lain tidak pernah mengeluh.", score: 1 },
    ],
    explanation:
      "Pelayanan publik yang baik terbuka terhadap kritik masyarakat dan menjadikannya bahan perbaikan berkelanjutan (skor 5).",
  },
  {
    id: "tkp-14",
    category: "TKP",
    subtopic: "Pelayanan Publik",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Seorang pemohon datang membawa pertanyaan mengenai layanan yang ternyata berada di bawah kewenangan instansi dinas lain di gedung sebelah. Tindakan terbaik Anda adalah...",
    options: [
      { id: "a", text: "Menjelaskan dengan ramah bahwa layanan tersebut ditangani dinas sebelah, lalu memberikan informasi lokasi loket, jam layanan, dan syarat umum yang Anda ketahui agar ia tidak bolak-balik.", score: 5 },
      { id: "b", text: "Mengarahkannya dengan sopan ke gedung dinas sebelah yang berwenang menangani permohonannya.", score: 4 },
      { id: "c", text: "Memintanya bertanya ke satpam di depan gerbang untuk lokasi dinas yang tepat.", score: 3 },
      { id: "d", text: "Menyatakan bahwa ia salah tempat dan memintanya mencari informasi lewat internet.", score: 2 },
      { id: "e", text: "Memintanya segera keluar dari antrean agar tidak memperlambat pemohon lain.", score: 1 },
    ],
    explanation:
      "Sikap membantu secara tuntas (memberi arah + informasi relevan) mencerminkan orientasi pelayanan publik prima (skor 5).",
  },
  {
    id: "tkp-15",
    category: "TKP",
    subtopic: "Jejaring Kerja",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Anda baru saja dipindahkan ke unit kerja baru dan belum mengenal siapa pun di tim tersebut. Langkah pertama yang paling tepat Anda lakukan adalah...",
    options: [
      { id: "a", text: "Memperkenalkan diri dengan ramah, aktif mempelajari alur kerja tim, dan menawarkan bantuan pada tugas yang sedang dikerjakan bersama.", score: 5 },
      { id: "b", text: "Memperkenalkan diri saat rapat pagi lalu mulai mengerjakan tugas pribadi yang diberikan atasan.", score: 4 },
      { id: "c", text: "Menunggu rekan kerja baru menyapa lebih dulu agar tidak terkesan terlalu agresif.", score: 3 },
      { id: "d", text: "Hanya berkomunikasi dengan atasan langsung sampai benar-benar memahami budaya unit baru.", score: 2 },
      { id: "e", text: "Tetap sering berkumpul dengan rekan dari unit lama saat jam kerja karena sudah merasa nyaman.", score: 1 },
    ],
    explanation:
      "Jejaring Kerja menghargai inisiatif membangun relasi positif dan kolaborasi sejak hari pertama di lingkungan baru (skor 5).",
  },
  {
    id: "tkp-16",
    category: "TKP",
    subtopic: "Jejaring Kerja",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Seorang rekan satu tim baru saja terkena musibah keluarga sehingga tidak bisa masuk kantor selama tiga hari padahal ada tenggat laporan bersama. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Mengucapkan belasungkawa, berkoordinasi dengan tim untuk membagi porsi tugasnya sementara agar target tetap tercapai tanpa membebaninya.", score: 5 },
      { id: "b", text: "Melapor kepada atasan agar tugas rekan tersebut dialihkan kepada pegawai lain yang sedang luang.", score: 4 },
      { id: "c", text: "Mengerjakan bagian Anda sendiri tepat waktu lalu menunggu ia kembali untuk menyelesaikan bagiannya.", score: 3 },
      { id: "d", text: "Menghubunginya lewat pesan singkat untuk memastikan ia tetap mengerjakan tugas dari rumah.", score: 2 },
      { id: "e", text: "Mengeluh kepada rekan lain karena ketidakhadirannya menambah beban kerja tim.", score: 1 },
    ],
    explanation:
      "Solidaritas, empati, dan koordinasi pembagian tugas demi target bersama merupakan nilai inti Jejaring Kerja (skor 5).",
  },
  {
    id: "tkp-17",
    category: "TKP",
    subtopic: "Jejaring Kerja",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Instansi Anda berkolaborasi dengan komunitas lokal untuk menyelenggarakan kampanye kebersihan lingkungan. Namun, komunikasi sempat tersendat karena perbedaan gaya kerja. Anda akan...",
    options: [
      { id: "a", text: "Mengadakan pertemuan singkat yang santai untuk menyamakan ekspektasi, menyepakati kanal komunikasi utama, dan membagi peran secara jelas.", score: 5 },
      { id: "b", text: "Mengirimkan dokumen pembagian tugas tertulis agar kedua pihak mengikuti aturan resmi instansi.", score: 4 },
      { id: "c", text: "Meminta ketua panitia saja yang berkomunikasi dengan komunitas agar tidak membingungkan.", score: 3 },
      { id: "d", text: "Menjalankan bagian instansi sendiri dan membiarkan komunitas mengatur kegiatannya sendiri.", score: 2 },
      { id: "e", text: "Mengusulkan pembatalan kerja sama karena merasa cara kerja komunitas kurang rapi.", score: 1 },
    ],
    explanation:
      "Kolaborasi lintas pihak membutuhkan komunikasi terbuka dan penyelarasan ekspektasi yang saling menghargai (skor 5).",
  },
  {
    id: "tkp-18",
    category: "TKP",
    subtopic: "Jejaring Kerja",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Ide yang Anda sampaikan dalam rapat tim justru dikritik cukup tajam oleh rekan kerja yang lebih senior. Reaksi Anda adalah...",
    options: [
      { id: "a", text: "Mendengarkan kritiknya dengan tenang, berterima kasih atas sudut pandangnya, lalu berdiskusi objektif untuk menyempurnakan ide bersama.", score: 5 },
      { id: "b", text: "Mencatat seluruh masukannya dan menyetujui perbaikan jika mayoritas tim sependapat.", score: 4 },
      { id: "c", text: "Diam saja dan menyerahkan sepenuhnya kepada atasan untuk memilih ide terbaik.", score: 3 },
      { id: "d", text: "Mempertahankan ide Anda mati-matian karena merasa sudah mengerjakannya dengan susah payah.", score: 2 },
      { id: "e", text: "Merasa tersinggung dan enggan lagi menyampaikan usulan di rapat berikutnya.", score: 1 },
    ],
    explanation:
      "Kematangan emosi dan keterbukaan terhadap masukan membangun kualitas kerja tim (skor 5).",
  },
  {
    id: "tkp-19",
    category: "TKP",
    subtopic: "Sosial Budaya",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Menjelang hari raya keagamaan rekan kerja yang berbeda keyakinan dengan Anda, jadwal piket layanan libur bersama sedang disusun. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Secara sukarela menawarkan diri mengisi jadwal piket di hari raya tersebut agar rekan yang merayakan dapat beribadah dan berkumpul bersama keluarganya dengan tenang.", score: 5 },
      { id: "b", text: "Bersedia menggantikan piketnya jika ia mengajukan permintaan tukar jadwal secara resmi.", score: 4 },
      { id: "c", text: "Mengikuti jadwal undian yang ditetapkan atasan tanpa mengajukan usulan apa pun.", score: 3 },
      { id: "d", text: "Meminta tetap libur juga karena hari tersebut merupakan tanggal merah nasional.", score: 2 },
      { id: "e", text: "Keberatan jika harus menggantikan piket rekan yang berbeda keyakinan.", score: 1 },
    ],
    explanation:
      "Toleransi aktif dan empati antarumat beragama di tempat kerja merupakan wujud nyata aspek Sosial Budaya (skor 5).",
  },
  {
    id: "tkp-20",
    category: "TKP",
    subtopic: "Sosial Budaya",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Di ruang istirahat kantor, beberapa rekan menertawakan logat bicara daerah seorang pegawai baru hingga pegawai tersebut tampak tidak nyaman. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Menegur dengan santun dan cair agar tidak menjadikan logat daerah sebagai bahan candaan, lalu mengajak pegawai baru tersebut mengobrol hangat agar merasa diterima.", score: 5 },
      { id: "b", text: "Mengalihkan topik pembicaraan ke hal lain agar candaan tersebut segera berhenti.", score: 4 },
      { id: "c", text: "Menghampiri pegawai baru tersebut nanti setelah suasana sepi untuk menghiburnya.", score: 3 },
      { id: "d", text: "Diam saja karena menganggap itu hanya candaan akrab antarpegawai.", score: 2 },
      { id: "e", text: "Ikut tertawa agar tidak dianggap kaku oleh rekan-rekan yang lain.", score: 1 },
    ],
    explanation:
      "Aspek Sosial Budaya menilai kepekaan menjaga lingkungan kerja inklusif dan bebas perundungan berbasis suku/daerah (skor 5).",
  },
  {
    id: "tkp-21",
    category: "TKP",
    subtopic: "Sosial Budaya",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Saat Anda bertugas menyosialisasikan program pemerintah di sebuah desa adat, tokoh masyarakat menyampaikan kekhawatiran bahwa program tersebut berpotensi mengganggu tradisi lokal. Tindakan Anda adalah...",
    options: [
      { id: "a", text: "Mendengarkan dengan penuh hormat, berdialog mencari titik temu agar pelaksanaan program tetap selaras dengan kearifan lokal, dan melaporkan masukannya ke pimpinan.", score: 5 },
      { id: "b", text: "Menjelaskan manfaat program secara rinci sambil meyakinkan bahwa tradisi mereka tidak akan terganggu.", score: 4 },
      { id: "c", text: "Mencatat keberatan tokoh adat lalu menunda sosialisasi sampai ada arahan baru dari kantor pusat.", score: 3 },
      { id: "d", text: "Tetap menjalankan sosialisasi sesuai modul karena program tersebut sudah menjadi kebijakan nasional.", score: 2 },
      { id: "e", text: "Menganggap tradisi lokal menghambat kemajuan desa dan meminta warga berubah.", score: 1 },
    ],
    explanation:
      "Pendekatan dialogis yang menghormati kearifan lokal sekaligus menjaga tujuan program adalah kunci skor 5 di Sosial Budaya.",
  },
  {
    id: "tkp-22",
    category: "TKP",
    subtopic: "Sosial Budaya",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Kantor Anda mengadakan acara makan bersama, dan Anda ditunjuk sebagai panitia konsumsi untuk peserta yang berasal dari beragam latar belakang agama dan kebiasaan makan. Anda akan...",
    options: [
      { id: "a", text: "Memastikan seluruh menu terjamin halal, menyediakan opsi ramah vegetarian/alergi, dan memberi label bahan yang jelas pada setiap hidangan.", score: 5 },
      { id: "b", text: "Memilih menu Nusantara umum yang halal agar bisa dimakan oleh mayoritas peserta.", score: 4 },
      { id: "c", text: "Memesan paket katering langganan kantor seperti acara-acara sebelumnya.", score: 3 },
      { id: "d", text: "Memilih menu favorit Anda pribadi yang sedang populer di kota tersebut.", score: 2 },
      { id: "e", text: "Meminta peserta yang memiliki pantangan makan membawa bekal sendiri dari rumah.", score: 1 },
    ],
    explanation:
      "Memperhatikan kebutuhan beragam peserta secara inklusif (halal, opsi khusus, label jelas) menunjukkan sensitivitas sosial budaya tinggi (skor 5).",
  },
  {
    id: "tkp-23",
    category: "TKP",
    subtopic: "TIK & Inovasi",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Anda melihat proses rekap data absensi kegiatan di unit Anda masih diketik manual satu per satu sehingga sering salah hitung dan memakan waktu berjam-jam. Tindakan Anda adalah...",
    options: [
      { id: "a", text: "Merancang template spreadsheet/formulir digital otomatis, mengujinya lebih dulu, lalu mengusulkannya kepada atasan dan tim agar pekerjaan lebih cepat dan akurat.", score: 5 },
      { id: "b", text: "Menggunakan rumus otomatis untuk pekerjaan Anda sendiri agar selesai lebih cepat.", score: 4 },
      { id: "c", text: "Mengusulkan kepada atasan agar kantor membeli perangkat lunak absensi baru yang mahal.", score: 3 },
      { id: "d", text: "Tetap mengerjakan secara manual seperti biasa agar tidak melangkahi kebiasaan lama.", score: 2 },
      { id: "e", text: "Mengeluh bahwa cara kerja unit terlalu kuno tanpa menawarkan alternatif solusi.", score: 1 },
    ],
    explanation:
      "Aspek TIK & Inovasi sangat menghargai inisiatif solusi digital sederhana yang berdampak nyata bagi efisiensi tim (skor 5).",
  },
  {
    id: "tkp-24",
    category: "TKP",
    subtopic: "TIK & Inovasi",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Saat rapat daring penting bersama pimpinan pusat, koneksi internet kantor mendadak terputus tepat saat giliran Anda mempresentasikan laporan. Langkah cepat Anda adalah...",
    options: [
      { id: "a", text: "Segera beralih ke tethering paket data ponsel, mengabari moderator lewat chat, dan melanjutkan presentasi dengan tenang menggunakan materi cadangan.", score: 5 },
      { id: "b", text: "Menghubungi tim IT kantor untuk memperbaiki Wi-Fi sambil meminta moderator menunda giliran Anda sebentar.", score: 4 },
      { id: "c", text: "Mengirimkan file presentasi ke grup rapat dan meminta rekan di ruangan lain yang membacakannya.", score: 3 },
      { id: "d", text: "Menunggu koneksi Wi-Fi kantor pulih sendiri meski rapat menjadi tertunda lama.", score: 2 },
      { id: "e", text: "Keluar dari rapat daring dan baru melapor keesokan harinya bahwa internet kantor mati.", score: 1 },
    ],
    explanation:
      "Kesiapan cadangan teknis dan respons cepat di situasi darurat digital mencerminkan penguasaan TIK dan profesionalisme (skor 5).",
  },
  {
    id: "tkp-25",
    category: "TKP",
    subtopic: "TIK & Inovasi",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Instansi Anda membuka pelatihan daring gratis tentang pemanfaatan AI dan analisis data untuk efisiensi pelayanan publik di luar jam kerja. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Mendaftar dan mengikuti pelatihan dengan antusias, lalu membagikan ringkasan praktik terbaiknya agar bisa diterapkan di unit kerja.", score: 5 },
      { id: "b", text: "Mengikuti pelatihan tersebut untuk meningkatkan kompetensi pribadi.", score: 4 },
      { id: "c", text: "Mendaftar dulu dan hanya menonton rekamannya jika sedang ada waktu senggang.", score: 3 },
      { id: "d", text: "Tidak ikut karena merasa keterampilan komputer yang dimiliki saat ini sudah cukup.", score: 2 },
      { id: "e", text: "Menolak ikut karena pelatihan diadakan di luar jam kerja dan tidak ada uang saku.", score: 1 },
    ],
    explanation:
      "Semangat belajar teknologi baru (continuous learning) dan berbagi manfaat ke tim mendapatkan skor tertinggi 5.",
  },
  {
    id: "tkp-26",
    category: "TKP",
    subtopic: "TIK & Inovasi",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Anda menemukan celah bug pada portal layanan publik kantor yang membuat data nomor telepon pemohon bisa terlihat oleh pengguna lain. Tindakan pertama Anda adalah...",
    options: [
      { id: "a", text: "Segera mendokumentasikan temuan secara tertutup dan melaporkannya langsung ke tim IT/keamanan siber serta pimpinan agar cepat ditambal.", score: 5 },
      { id: "b", text: "Memberitahu atasan langsung secara lisan agar diteruskan ke bagian IT.", score: 4 },
      { id: "c", text: "Mengirim email laporan ke bagian IT dan menunggu tindak lanjut mereka.", score: 3 },
      { id: "d", text: "Membagikan tangkapan layar bug tersebut di grup WhatsApp besar kantor agar semua tahu.", score: 2 },
      { id: "e", text: "Mengabaikannya karena perbaikan aplikasi bukan tanggung jawab jabatan Anda.", score: 1 },
    ],
    explanation:
      "Pelaporan tertutup dan cepat kepada pihak berwenang (responsible disclosure) melindungi privasi data warga secara maksimal (skor 5).",
  },
  {
    id: "tkp-27",
    category: "TKP",
    subtopic: "Profesionalisme",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Anda diberikan dua tugas mendesak dengan tenggat waktu hampir bersamaan: satu dari atasan langsung dan satu lagi permintaan bantuan mendadak dari rekan lintas bagian. Langkah Anda adalah...",
    options: [
      { id: "a", text: "Menyusun skala prioritas berdasarkan urgensi dan dampak, mengomunikasikan estimasi waktu secara transparan kepada kedua pihak, lalu menuntaskan tugas prioritas lebih dulu.", score: 5 },
      { id: "b", text: "Menyelesaikan tugas dari atasan langsung terlebih dahulu, baru membantu rekan jika masih ada sisa waktu.", score: 4 },
      { id: "c", text: "Mengerjakan keduanya secara bersamaan meski berisiko ada detail yang kurang teliti.", score: 3 },
      { id: "d", text: "Membantu rekan lebih dulu karena tugasnya lebih cepat selesai, lalu menunda tugas atasan.", score: 2 },
      { id: "e", text: "Menolak tugas tambahan secara kasar karena jadwal Anda sudah penuh.", score: 1 },
    ],
    explanation:
      "Manajemen prioritas disertai komunikasi jelas dan akuntabel kepada para pemangku kepentingan adalah ciri profesionalisme tertinggi (skor 5).",
  },
  {
    id: "tkp-28",
    category: "TKP",
    subtopic: "Profesionalisme",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Atasan meminta Anda memproses berkas pengajuan yang secara jelas belum memenuhi persyaratan hukum yang berlaku, dengan alasan pemohon adalah kenalan penting. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Menolak secara sopan dan tegas dengan menunjukkan dasar aturan yang berlaku, lalu menjelaskan persyaratan yang harus dilengkapi pemohon agar bisa diproses secara sah.", score: 5 },
      { id: "b", text: "Menyampaikan dengan hati-hati bahwa berkas belum lengkap dan menyarankan agar pemohon melengkapinya terlebih dahulu.", score: 4 },
      { id: "c", text: "Meminta atasan menandatangani surat perintah tertulis agar tanggung jawab hukum tidak berada di tangan Anda.", score: 3 },
      { id: "d", text: "Menunda-nunda pemrosesan berkas tersebut tanpa memberi kepastian kepada atasan.", score: 2 },
      { id: "e", text: "Langsung meloloskan berkas tersebut demi menjaga hubungan baik dengan atasan.", score: 1 },
    ],
    explanation:
      "ASN profesional wajib patuh pada peraturan perundang-undangan dan berani menolak perintah yang melanggar aturan secara santun namun tegas (skor 5).",
  },
  {
    id: "tkp-29",
    category: "TKP",
    subtopic: "Profesionalisme",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Pada pukul 15.45 (15 menit sebelum jam pulang), seluruh tugas harian Anda sudah selesai tuntas. Hal paling produktif yang Anda lakukan adalah...",
    options: [
      { id: "a", text: "Memeriksa kembali kelengkapan arsip hari ini, menyusun daftar prioritas untuk besok pagi, dan menanyakan apakah ada rekan yang butuh bantuan singkat.", score: 5 },
      { id: "b", text: "Merapikan meja kerja dan membaca peraturan terbaru terkait bidang tugas Anda sampai jam pulang.", score: 4 },
      { id: "c", text: "Duduk santai di meja sambil menunggu waktu presensi pulang tiba.", score: 3 },
      { id: "d", text: "Mengobrol santai di lorong kantor bersama rekan lain hingga jam pulang.", score: 2 },
      { id: "e", text: "Pulang lebih awal 15 menit karena seluruh pekerjaan hari itu sudah beres.", score: 1 },
    ],
    explanation:
      "Disiplin jam kerja dan inisiatif memanfaatkan waktu sisa untuk persiapan kerja esok hari/membantu tim menunjukkan etos kerja tinggi (skor 5).",
  },
  {
    id: "tkp-30",
    category: "TKP",
    subtopic: "Profesionalisme",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Hasil evaluasi kinerja triwulan menunjukkan bahwa kecepatan penyelesaian berkas Anda sedikit menurun dibanding target. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Menerima hasil evaluasi secara objektif, menganalisis hambatan kerja yang terjadi, dan menyusun rencana perbaikan terukur untuk triwulan berikutnya.", score: 5 },
      { id: "b", text: "Berjanji kepada atasan akan bekerja lembur lebih sering agar target triwulan depan tercapai.", score: 4 },
      { id: "c", text: "Meminta masukan rekan kerja tentang cara mereka mempercepat penyelesaian berkas.", score: 3 },
      { id: "d", text: "Menjelaskan bahwa penurunan terjadi karena beban kerja bulan ini memang sedang sangat padat.", score: 2 },
      { id: "e", text: "Merasa sistem penilaian kurang adil dan tetap bekerja dengan pola yang sama.", score: 1 },
    ],
    explanation:
      "Profesionalisme tercermin dari sikap reflektif, objektif, dan berorientasi pada perbaikan sistematis (skor 5).",
  },
  {
    id: "tkp-31",
    category: "TKP",
    subtopic: "Anti-Radikalisme",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Seorang rekan kerja baru secara terang-terangan menolak mengikuti upacara bendera Hari Kemerdekaan dengan alasan ideologi tertentu yang bertentangan dengan Pancasila. Tindakan Anda adalah...",
    options: [
      { id: "a", text: "Mengajaknya berdialog secara persuasif dan santun mengenai komitmen kebangsaan ASN, serta melaporkan secara berjenjang kepada atasan/pembina kepegawaian jika sikapnya berlanjut.", score: 5 },
      { id: "b", text: "Langsung melaporkan perilaku tersebut kepada atasan agar segera diberikan pembinaan resmi.", score: 4 },
      { id: "c", text: "Mengingatkannya secara singkat bahwa upacara bendera adalah kewajiban disiplin pegawai.", score: 3 },
      { id: "d", text: "Menjauhinya dan meminta rekan lain tidak perlu mengajaknya bicara lagi.", score: 2 },
      { id: "e", text: "Membiarkannya karena menganggap itu adalah urusan keyakinan pribadi masing-masing.", score: 1 },
    ],
    explanation:
      "Anti-Radikalisme menuntut sikap tegas namun edukatif/persuasif + pelaporan berjenjang demi menjaga kesetiaan ASN pada Pancasila dan NKRI (skor 5).",
  },
  {
    id: "tkp-32",
    category: "TKP",
    subtopic: "Anti-Radikalisme",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Anda melihat seorang tetangga yang aktif menyebarkan selebaran berisi ajakan intoleransi dan kebencian terhadap warga pendatang di lingkungan RT Anda. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Tetap tenang, berkoordinasi dengan pengurus RT/RW dan tokoh masyarakat untuk meredam provokasi secara persuasif, serta melapor ke aparat berwenang bila mengarah pada ancaman keamanan.", score: 5 },
      { id: "b", text: "Mengingatkan tetangga tersebut secara pribadi dengan baik-baik agar tidak menyebarkan kebencian.", score: 4 },
      { id: "c", text: "Mengimbau keluarga sendiri agar tidak terpengaruh isi selebaran tersebut.", score: 3 },
      { id: "d", text: "Membiarkan saja selama keluarga Anda tidak menjadi sasaran selebaran itu.", score: 2 },
      { id: "e", text: "Memarahinya di depan umum dan merobek selebaran tersebut hingga memicu keributan.", score: 1 },
    ],
    explanation:
      "Menangkal intoleransi dengan melibatkan struktur masyarakat (RT/RW, tokoh) dan aparat secara tenang mencegah eskalasi konflik (skor 5).",
  },
  {
    id: "tkp-33",
    category: "TKP",
    subtopic: "Anti-Radikalisme",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Di media sosial, beredar video potongan ceramah yang sudah diedit untuk memicu kemarahan antarumat beragama dan mulai banyak dibagikan ulang. Tindakan bijak Anda adalah...",
    options: [
      { id: "a", text: "Tidak ikut menyebarkan, memeriksa kebenarannya lewat kanal cek fakta resmi, melaporkan konten ke platform/Komdigi, dan mengedukasi lingkaran terdekat agar tidak terprovokasi.", score: 5 },
      { id: "b", text: "Melaporkan unggahan video tersebut melalui fitur report platform media sosial.", score: 4 },
      { id: "c", text: "Melewati saja unggahan tersebut tanpa menyukai atau membagikan ulang.", score: 3 },
      { id: "d", text: "Membagikannya ke grup keluarga sambil bertanya apakah video tersebut benar atau hoaks.", score: 2 },
      { id: "e", text: "Menulis komentar penuh amarah untuk membalas pihak yang disudutkan dalam video.", score: 1 },
    ],
    explanation:
      "Literasi digital anti-radikalisme: saring sebelum sharing, verifikasi fakta, laporkan konten berbahaya, dan tenangkan lingkungan sekitar (skor 5).",
  },
  {
    id: "tkp-34",
    category: "TKP",
    subtopic: "Anti-Radikalisme",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Sebuah kelompok kajian tertutup di luar kantor mengajak Anda bergabung, namun dalam pertemuan pertamanya mereka mulai menjelek-jelekkan pemerintah dan menyarankan mengganti dasar negara. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Menolak tegas gagasan tersebut, segera mengundurkan diri dari kelompok itu, dan mengingatkan rekan lain agar waspada terhadap indikasi paparan paham radikal.", score: 5 },
      { id: "b", text: "Segera meninggalkan kelompok tersebut dan memutus seluruh komunikasi dengan pengurusnya.", score: 4 },
      { id: "c", text: "Tidak datang lagi pada pertemuan berikutnya tanpa memberi tahu siapa pun.", score: 3 },
      { id: "d", text: "Tetap mengikuti beberapa pertemuan lagi sekadar untuk tahu arah pembahasannya.", score: 2 },
      { id: "e", text: "Menyetujui sebagian pendapat mereka karena merasa ada kritik yang masuk akal.", score: 1 },
    ],
    explanation:
      "Ketegasan menolak ideologi anti-Pancasila sejak dini sekaligus melindungi lingkungan sekitar dari paparan radikalisme bernilai 5.",
  },
  {
    id: "tkp-35",
    category: "TKP",
    subtopic: "Anti-Radikalisme",
    sourceTag: "Rubrik TKP 1–5",
    prompt:
      "Sebagai panitia orientasi pegawai baru, Anda diminta merancang sesi singkat untuk memperkuat wawasan kebangsaan dan mencegah paham intoleransi di lingkungan kantor. Konsep terbaik yang Anda usulkan adalah...",
    options: [
      { id: "a", text: "Mengadakan diskusi interaktif berbasis studi kasus nyata pelayanan publik, kolaborasi lintas latar belakang, dan komitmen bersama pada nilai Pancasila serta BerAKHLAK.", score: 5 },
      { id: "b", text: "Mengundang narasumber kompeten untuk memberikan ceramah mengenai bahaya radikalisme.", score: 4 },
      { id: "c", text: "Membagikan buku saku digital tentang Pancasila dan kode etik ASN untuk dibaca mandiri.", score: 3 },
      { id: "d", text: "Meminta pegawai baru menandatangani pakta integritas tertulis saja agar lebih praktis.", score: 2 },
      { id: "e", text: "Menghapus sesi tersebut karena dianggap pegawai baru sudah lolos tes TWK CPNS.", score: 1 },
    ],
    explanation:
      "Pembinaan kebangsaan paling efektif melalui pendekatan partisipatif, kontekstual, dan membumi dalam praktik kolaborasi sehari-hari (skor 5).",
  },
];
