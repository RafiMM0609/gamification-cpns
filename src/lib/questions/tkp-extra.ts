import { TKP_CIVIC } from "./tkp-civic";
import { TKP_EXPANSION } from "./tkp-expansion";
import type { Question } from "./types";

export const TKP_EXTRA: Question[] = [
  {
    id: "tkp-11",
    category: "TKP",
    subtopic: "Pelayanan Publik",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Seorang teman dekat SMA datang ke loket pelayanan Anda dan berbisik meminta berkasnya didahulukan agar tidak perlu mengantre panjang seperti warga lain. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Menolak dengan ramah dan menjelaskan aturan antrean yang berlaku bagi semua pemohon.", score: 5 },
      { id: "b", text: "Memintanya tetap mengambil nomor antrean seperti warga lain tanpa perlu memberi penjelasan panjang.", score: 4 },
      { id: "c", text: "Memintanya menunggu di ruang tunggu sampai antrean sedikit lengang baru dibantu prosesnya.", score: 3 },
      { id: "d", text: "Meminta teman memeriksa kemungkinan bantuan di loket lain meskipun antreannya sama.", score: 2 },
      { id: "e", text: "Menyisipkan pemeriksaan berkasnya di sela panggilan nomor antrean dengan alasan hanya sebentar.", score: 1 },
    ],
    explanation:
      "Pelayanan publik wajib menjunjung keadilan dan non-diskriminasi tanpa memandang kedekatan pribadi, disampaikan dengan ramah dan profesional (skor 5).",
  },
  {
    id: "tkp-12",
    category: "TKP",
    subtopic: "Pelayanan Publik",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Di ruang tunggu pelayanan yang penuh, datang seorang ibu hamil besar yang terlihat kelelahan berdiri karena seluruh kursi sudah terisi. Tindakan Anda sebagai petugas adalah...",
    options: [
      { id: "a", text: "Menawarkan tempat duduk dan membantu ibu itu mengakses layanan prioritas sesuai prosedur.", score: 5 },
      { id: "b", text: "Meminta rekan di meja informasi membantu mencarikan tempat duduk sembari saya menyelesaikan pelayanan di loket.", score: 4 },
      { id: "c", text: "Meminta petugas keamanan membantu mencarikan tempat duduk yang kosong untuk ibu tersebut.", score: 3 },
      { id: "d", text: "Meminta pengantar mencari tempat duduk di ruangan lain sementara saya meneruskan panggilan antrean.", score: 2 },
      { id: "e", text: "Menyarankan ibu itu kembali saat ruang tunggu lebih sepi agar ia mendapat tempat duduk.", score: 1 },
    ],
    explanation:
      "Kelompok rentan (ibu hamil, lansia, disabilitas) berhak atas layanan prioritas. Inisiatif proaktif petugas langsung memfasilitasi kursi & jalur prioritas bernilai 5.",
  },
  {
    id: "tkp-13",
    category: "TKP",
    subtopic: "Pelayanan Publik",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Warga yang baru selesai dilayani memberikan masukan bahwa papan petunjuk alur loket di kantor Anda membingungkan bagi pemohon baru. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Menggali bagian yang membingungkan, mencatatnya, lalu mengusulkan perbaikan papan alur.", score: 5 },
      { id: "b", text: "Berterima kasih lalu mencatat masukannya di buku kotak saran agar dibahas saat evaluasi bulanan.", score: 4 },
      { id: "c", text: "Menjelaskan kembali alur yang benar kepada warga tersebut agar lain kali tidak bingung.", score: 3 },
      { id: "d", text: "Meminta warga menyampaikan ulang sarannya kepada bagian umum karena mereka mengelola papan petunjuk.", score: 2 },
      { id: "e", text: "Menunggu sampai ada keluhan serupa dari pemohon lain sebelum mempertimbangkan perubahan.", score: 1 },
    ],
    explanation:
      "Pelayanan publik yang baik terbuka terhadap kritik masyarakat dan menjadikannya bahan perbaikan berkelanjutan (skor 5).",
  },
  {
    id: "tkp-14",
    category: "TKP",
    subtopic: "Pelayanan Publik",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Seorang pemohon datang membawa pertanyaan mengenai layanan yang ternyata berada di bawah kewenangan instansi dinas lain di gedung sebelah. Tindakan terbaik Anda adalah...",
    options: [
      { id: "a", text: "Memeriksa panduan resmi lalu menunjukkan loket tujuan, jam buka, dan syarat yang relevan.", score: 5 },
      { id: "b", text: "Mengarahkannya dengan sopan ke gedung dinas sebelah yang berwenang menangani permohonannya.", score: 4 },
      { id: "c", text: "Memintanya bertanya ke satpam di depan gerbang untuk lokasi dinas yang tepat.", score: 3 },
      { id: "d", text: "Memintanya mencari alamat instansi tujuan melalui mesin pencari sambil menunggu antrean selesai.", score: 2 },
      { id: "e", text: "Mempersilakannya mengulang antrean di meja informasi untuk memastikan nama dinas yang tepat.", score: 1 },
    ],
    explanation:
      "Sikap membantu secara tuntas (memberi arah + informasi relevan) mencerminkan orientasi pelayanan publik prima (skor 5).",
  },
  {
    id: "tkp-15",
    category: "TKP",
    subtopic: "Jejaring Kerja",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Anda baru saja dipindahkan ke unit kerja baru dan belum mengenal siapa pun di tim tersebut. Langkah pertama yang paling tepat Anda lakukan adalah...",
    options: [
      { id: "a", text: "Berkenalan, mempelajari alur kerja, dan menawarkan bantuan sesuai peran saya.", score: 5 },
      { id: "b", text: "Memperkenalkan diri saat rapat pagi lalu mulai mengerjakan tugas pribadi yang diberikan atasan.", score: 4 },
      { id: "c", text: "Menunggu rekan kerja baru menyapa lebih dulu agar tidak terkesan terlalu agresif.", score: 3 },
      { id: "d", text: "Hanya berkomunikasi dengan atasan langsung sampai benar-benar memahami budaya unit baru.", score: 2 },
      { id: "e", text: "Menghubungi tim lama setiap kali memerlukan arahan karena prosedurnya sudah saya kenal.", score: 1 },
    ],
    explanation:
      "Jejaring Kerja menghargai inisiatif membangun relasi positif dan kolaborasi sejak hari pertama di lingkungan baru (skor 5).",
  },
  {
    id: "tkp-16",
    category: "TKP",
    subtopic: "Jejaring Kerja",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Seorang rekan satu tim baru saja terkena musibah keluarga sehingga tidak bisa masuk kantor selama tiga hari padahal ada tenggat laporan bersama. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Menyampaikan simpati dan menyepakati pembagian tugas sementara dengan tim agar tenggat terjaga.", score: 5 },
      { id: "b", text: "Menyampaikan simpati lalu meminta atasan menunjuk pengganti sementara berdasarkan beban kerja masing-masing anggota tim.", score: 4 },
      { id: "c", text: "Mengerjakan bagian Anda sendiri tepat waktu lalu menunggu ia kembali untuk menyelesaikan bagiannya.", score: 3 },
      { id: "d", text: "Menghubunginya lewat pesan singkat untuk memastikan ia tetap mengerjakan tugas dari rumah.", score: 2 },
      { id: "e", text: "Mengusulkan agar seluruh tim menunda penyusunan laporan sampai rekan itu kembali tanpa mengecek batas pengiriman.", score: 1 },
    ],
    explanation:
      "Solidaritas, empati, dan koordinasi pembagian tugas demi target bersama merupakan nilai inti Jejaring Kerja (skor 5).",
  },
  {
    id: "tkp-17",
    category: "TKP",
    subtopic: "Jejaring Kerja",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Instansi Anda berkolaborasi dengan komunitas lokal untuk menyelenggarakan kampanye kebersihan lingkungan. Namun, komunikasi sempat tersendat karena perbedaan gaya kerja. Anda akan...",
    options: [
      { id: "a", text: "Menyepakati target, peran, dan cara berkomunikasi bersama perwakilan komunitas.", score: 5 },
      { id: "b", text: "Mengirimkan dokumen pembagian tugas tertulis agar kedua pihak mengikuti aturan resmi instansi.", score: 4 },
      { id: "c", text: "Meminta ketua panitia saja yang berkomunikasi dengan komunitas agar tidak membingungkan.", score: 3 },
      { id: "d", text: "Menjalankan bagian instansi sendiri dan membiarkan komunitas mengatur kegiatannya sendiri.", score: 2 },
      { id: "e", text: "Mengusulkan kedua pihak menyelenggarakan kampanye terpisah demi mempertahankan kebiasaan kerja masing-masing.", score: 1 },
    ],
    explanation:
      "Kolaborasi lintas pihak membutuhkan komunikasi terbuka dan penyelarasan ekspektasi yang saling menghargai (skor 5).",
  },
  {
    id: "tkp-18",
    category: "TKP",
    subtopic: "Jejaring Kerja",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Ide yang Anda sampaikan dalam rapat tim justru dikritik cukup tajam oleh rekan kerja yang lebih senior. Reaksi Anda adalah...",
    options: [
      { id: "a", text: "Meminta contoh konkret, lalu menilai dan memperbaiki ide bersama rekan itu.", score: 5 },
      { id: "b", text: "Mencatat seluruh masukannya dan menyetujui perbaikan jika mayoritas tim sependapat.", score: 4 },
      { id: "c", text: "Diam saja dan menyerahkan sepenuhnya kepada atasan untuk memilih ide terbaik.", score: 3 },
      { id: "d", text: "Meminta rapat memakai rancangan semula agar waktu penyusunan yang sudah dikeluarkan tidak terbuang.", score: 2 },
      { id: "e", text: "Menarik usulan dari pembahasan agar tim dapat segera beralih ke rancangan lain.", score: 1 },
    ],
    explanation:
      "Kematangan emosi dan keterbukaan terhadap masukan membangun kualitas kerja tim (skor 5).",
  },
  {
    id: "tkp-19",
    category: "TKP",
    subtopic: "Sosial Budaya",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Menjelang hari raya keagamaan rekan kerja yang berbeda keyakinan dengan Anda, jadwal piket layanan libur bersama sedang disusun. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Menawarkan pertukaran piket yang adil lewat koordinator agar rekan dapat beribadah.", score: 5 },
      { id: "b", text: "Menyampaikan kesediaan membantu kepada koordinator jika ada rekan yang mengajukan pertukaran jadwal.", score: 4 },
      { id: "c", text: "Mengikuti jadwal undian yang ditetapkan atasan tanpa mengajukan usulan apa pun.", score: 3 },
      { id: "d", text: "Meminta jadwal lama tetap berlaku sampai setiap orang mendapatkan giliran sesuai urutan tahun lalu.", score: 2 },
      { id: "e", text: "Mengusulkan semua permintaan tukar jadwal ditolak agar penyusunan daftar lebih sederhana.", score: 1 },
    ],
    explanation:
      "Toleransi aktif dan empati antarumat beragama di tempat kerja merupakan wujud nyata aspek Sosial Budaya (skor 5).",
  },
  {
    id: "tkp-20",
    category: "TKP",
    subtopic: "Sosial Budaya",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Di ruang istirahat kantor, beberapa rekan menertawakan logat bicara daerah seorang pegawai baru hingga pegawai tersebut tampak tidak nyaman. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Menghentikan candaan dengan santun, lalu memastikan rekan baru mendapat dukungan.", score: 5 },
      { id: "b", text: "Mengalihkan pembicaraan dan mengingatkan para pelontar candaan secara pribadi setelah jam istirahat.", score: 4 },
      { id: "c", text: "Menghampiri pegawai baru tersebut nanti setelah suasana sepi untuk menghiburnya.", score: 3 },
      { id: "d", text: "Menunggu rekan baru mengajukan keberatan secara resmi sebelum membicarakan kejadian itu.", score: 2 },
      { id: "e", text: "Menyarankan rekan baru menyesuaikan logat saat di kantor agar kejadian itu tidak berulang.", score: 1 },
    ],
    explanation:
      "Aspek Sosial Budaya menilai kepekaan menjaga lingkungan kerja inklusif dan bebas perundungan berbasis suku/daerah (skor 5).",
  },
  {
    id: "tkp-21",
    category: "TKP",
    subtopic: "Sosial Budaya",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Saat Anda bertugas menyosialisasikan program pemerintah di sebuah desa adat, tokoh masyarakat menyampaikan kekhawatiran bahwa program tersebut berpotensi mengganggu tradisi lokal. Tindakan Anda adalah...",
    options: [
      { id: "a", text: "Menggali keberatan, membahas penyesuaian bersama tokoh adat, dan meneruskannya ke pimpinan.", score: 5 },
      { id: "b", text: "Mencatat keberatan secara rinci dan meminta arahan pimpinan sebelum menjadwalkan pertemuan lanjutan bersama warga.", score: 4 },
      { id: "c", text: "Mencatat keberatan tokoh adat lalu menunda sosialisasi sampai ada arahan baru dari kantor pusat.", score: 3 },
      { id: "d", text: "Tetap menjalankan sosialisasi sesuai modul karena program tersebut sudah menjadi kebijakan nasional.", score: 2 },
      { id: "e", text: "Meminta tokoh masyarakat mengajak warga mengikuti seluruh ketentuan sebelum membuka tanya jawab.", score: 1 },
    ],
    explanation:
      "Pendekatan dialogis yang menghormati kearifan lokal sekaligus menjaga tujuan program adalah kunci skor 5 di Sosial Budaya.",
  },
  {
    id: "tkp-22",
    category: "TKP",
    subtopic: "Sosial Budaya",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Kantor Anda mengadakan acara makan bersama, dan Anda ditunjuk sebagai panitia konsumsi untuk peserta yang berasal dari beragam latar belakang agama dan kebiasaan makan. Anda akan...",
    options: [
      { id: "a", text: "Menanyakan kebutuhan peserta, menyediakan pilihan yang sesuai, dan memberi label bahan.", score: 5 },
      { id: "b", text: "Meminta katering menyediakan beberapa menu dengan label bahan berdasarkan kebutuhan yang pernah dicatat panitia tahun lalu.", score: 4 },
      { id: "c", text: "Memesan paket katering langganan kantor seperti acara-acara sebelumnya.", score: 3 },
      { id: "d", text: "Memilih satu menu berdasarkan hasil pemungutan suara terbanyak tanpa mendata pantangan individual.", score: 2 },
      { id: "e", text: "Menawarkan penggantian biaya belanja sendiri bagi peserta yang tidak dapat menyantap paket standar.", score: 1 },
    ],
    explanation:
      "Menanyakan kebutuhan peserta saat ini mengurangi risiko salah asumsi. Label bahan dan pilihan menu membantu peserta memilih sesuai keyakinan dan kebutuhan masing-masing.",
  },
  {
    id: "tkp-23",
    category: "TKP",
    subtopic: "Adaptasi TIK",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Anda melihat proses rekap data absensi kegiatan di unit Anda masih diketik manual satu per satu sehingga sering salah hitung dan memakan waktu berjam-jam. Tindakan Anda adalah...",
    options: [
      { id: "a", text: "Menguji rumus otomatis dengan data contoh dan mengusulkan hasilnya kepada tim.", score: 5 },
      { id: "b", text: "Menggunakan rumus otomatis untuk pekerjaan Anda sendiri agar selesai lebih cepat.", score: 4 },
      { id: "c", text: "Mengusulkan kepada atasan agar kantor membeli perangkat lunak absensi baru yang mahal.", score: 3 },
      { id: "d", text: "Menambah satu petugas untuk mengulangi seluruh penghitungan manual pada akhir setiap kegiatan.", score: 2 },
      { id: "e", text: "Menyalin rekap lama dan mengubah baris yang tampak berbeda agar waktu pemasukan data lebih singkat.", score: 1 },
    ],
    explanation:
      "Aspek Adaptasi TIK sangat menghargai inisiatif solusi digital sederhana yang berdampak nyata bagi efisiensi tim (skor 5).",
  },
  {
    id: "tkp-24",
    category: "TKP",
    subtopic: "Adaptasi TIK",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Saat rapat daring penting bersama pimpinan pusat, koneksi internet kantor mendadak terputus tepat saat giliran Anda mempresentasikan laporan. Langkah cepat Anda adalah...",
    options: [
      { id: "a", text: "Mengabari moderator dan memakai koneksi cadangan yang diizinkan instansi.", score: 5 },
      { id: "b", text: "Menghubungi tim IT kantor untuk memperbaiki Wi-Fi sambil meminta moderator menunda giliran Anda sebentar.", score: 4 },
      { id: "c", text: "Mengirimkan file presentasi ke grup rapat dan meminta rekan di ruangan lain yang membacakannya.", score: 3 },
      { id: "d", text: "Mengirim pesan kepada rekan untuk menunggu koneksi pulih sebelum meneruskan agenda.", score: 2 },
      { id: "e", text: "Menunggu rapat selesai untuk mengirim bahan paparan tanpa memberi kabar kepada moderator.", score: 1 },
    ],
    explanation:
      "Kesiapan cadangan teknis dan respons cepat di situasi darurat digital mencerminkan penguasaan TIK dan profesionalisme (skor 5).",
  },
  {
    id: "tkp-25",
    category: "TKP",
    subtopic: "Adaptasi TIK",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Instansi Anda membuka pelatihan daring gratis tentang pemanfaatan AI dan analisis data untuk efisiensi pelayanan publik di luar jam kerja. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Mengikuti pelatihan dan berbagi hasil uji dengan tim memakai data simulasi.", score: 5 },
      { id: "b", text: "Mengikuti pelatihan lalu mencoba materi pada data contoh untuk menilai manfaatnya bagi pekerjaan saya sendiri.", score: 4 },
      { id: "c", text: "Mendaftar dulu dan hanya menonton rekamannya jika sedang ada waktu senggang.", score: 3 },
      { id: "d", text: "Meminta rekan yang ikut mengirimkan catatan singkat sebagai pengganti semua sesi praktik.", score: 2 },
      { id: "e", text: "Melewatkan kesempatan karena berniat mempelajari alat itu saat sudah diwajibkan kantor.", score: 1 },
    ],
    explanation:
      "Semangat belajar teknologi baru (continuous learning) dan berbagi manfaat ke tim mendapatkan skor tertinggi 5.",
  },
  {
    id: "tkp-26",
    category: "TKP",
    subtopic: "Adaptasi TIK",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Anda menemukan celah bug pada portal layanan publik kantor yang membuat data nomor telepon pemohon bisa terlihat oleh pengguna lain. Tindakan pertama Anda adalah...",
    options: [
      { id: "a", text: "Segera melapor lewat kanal insiden resmi tanpa menyalin data pribadi pemohon.", score: 5 },
      { id: "b", text: "Segera memberi tahu atasan melalui saluran internal dan meminta konfirmasi bahwa laporan sudah diteruskan ke tim TI.", score: 4 },
      { id: "c", text: "Mengirim catatan umum tentang gangguan portal ke meja bantuan tanpa menjelaskan dampak pada privasi.", score: 3 },
      { id: "d", text: "Meminta beberapa pengguna lain mencoba membuka halaman itu untuk memastikan luas masalahnya.", score: 2 },
      { id: "e", text: "Menunda laporan hingga rapat evaluasi aplikasi bulanan agar dapat dibahas bersama pengelola.", score: 1 },
    ],
    explanation:
      "Kanal insiden mempercepat penanganan dan membatasi paparan data. Laporan yang hanya menyebut gangguan umum menyulitkan penentuan prioritas.",
  },
  {
    id: "tkp-27",
    category: "TKP",
    subtopic: "Profesionalisme",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Anda diberikan dua tugas mendesak dengan tenggat waktu hampir bersamaan: satu dari atasan langsung dan satu lagi permintaan bantuan mendadak dari rekan lintas bagian. Langkah Anda adalah...",
    options: [
      { id: "a", text: "Menimbang urgensi dan dampak, menyepakati tenggat dengan kedua pihak, lalu bekerja sesuai prioritas.", score: 5 },
      { id: "b", text: "Menyelesaikan tugas dari atasan langsung terlebih dahulu, baru membantu rekan jika masih ada sisa waktu.", score: 4 },
      { id: "c", text: "Mengerjakan keduanya secara bersamaan meski berisiko ada detail yang kurang teliti.", score: 3 },
      { id: "d", text: "Membantu rekan lebih dulu karena tugasnya lebih cepat selesai, lalu menunda tugas atasan.", score: 2 },
      { id: "e", text: "Mengembalikan permintaan rekan tanpa menjelaskan kapan saya dapat membantu atau siapa pengganti yang tersedia.", score: 1 },
    ],
    explanation:
      "Manajemen prioritas disertai komunikasi jelas dan akuntabel kepada para pemangku kepentingan adalah ciri profesionalisme tertinggi (skor 5).",
  },
  {
    id: "tkp-28",
    category: "TKP",
    subtopic: "Profesionalisme",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Atasan meminta Anda memproses berkas pengajuan yang secara jelas belum memenuhi persyaratan hukum yang berlaku, dengan alasan pemohon adalah kenalan penting. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Menolak dengan sopan, menunjukkan dasar aturan, dan menjelaskan cara melengkapi syarat.", score: 5 },
      { id: "b", text: "Menjelaskan kekurangan dokumen kepada atasan dan meminta penundaan sampai pemohon melengkapi semua persyaratan.", score: 4 },
      { id: "c", text: "Meminta penelaahan tertulis dari unit hukum dan menunda keputusan tanpa menjelaskan kekurangannya kepada pemohon.", score: 3 },
      { id: "d", text: "Menahan berkas di meja sampai atasan menanyakan kembali statusnya.", score: 2 },
      { id: "e", text: "Meneruskan berkas sebagai berkas lengkap dengan catatan bahwa persyaratan akan disusulkan.", score: 1 },
    ],
    explanation:
      "ASN profesional wajib patuh pada peraturan perundang-undangan dan berani menolak perintah yang melanggar aturan secara santun namun tegas (skor 5).",
  },
  {
    id: "tkp-29",
    category: "TKP",
    subtopic: "Profesionalisme",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Pada pukul 15.45 (15 menit sebelum jam pulang), seluruh tugas harian Anda sudah selesai tuntas. Hal paling produktif yang Anda lakukan adalah...",
    options: [
      { id: "a", text: "Memeriksa arsip, menyiapkan prioritas besok, lalu menawarkan bantuan singkat kepada tim.", score: 5 },
      { id: "b", text: "Merapikan meja kerja dan membaca peraturan terbaru terkait bidang tugas Anda sampai jam pulang.", score: 4 },
      { id: "c", text: "Duduk santai di meja sambil menunggu waktu presensi pulang tiba.", score: 3 },
      { id: "d", text: "Menunggu instruksi baru di ruang istirahat sambil memantau pesan dari tim.", score: 2 },
      { id: "e", text: "Mengakhiri jam pelayanan lebih awal agar dapat memulai perjalanan dinas esok pagi lebih cepat.", score: 1 },
    ],
    explanation:
      "Disiplin jam kerja dan inisiatif memanfaatkan waktu sisa untuk persiapan kerja esok hari/membantu tim menunjukkan etos kerja tinggi (skor 5).",
  },
  {
    id: "tkp-30",
    category: "TKP",
    subtopic: "Profesionalisme",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Hasil evaluasi kinerja triwulan menunjukkan bahwa kecepatan penyelesaian berkas Anda sedikit menurun dibanding target. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Menelusuri sumber keterlambatan dan menetapkan target perbaikan yang dapat diukur.", score: 5 },
      { id: "b", text: "Membandingkan alur kerja dengan rekan yang konsisten mencapai target dan mencoba saran yang paling relevan.", score: 4 },
      { id: "c", text: "Menambah jam kerja untuk mengejar jumlah berkas bulan depan tanpa meninjau alur pemrosesan.", score: 3 },
      { id: "d", text: "Menjelaskan bahwa penurunan terjadi karena beban kerja bulan ini memang sedang sangat padat.", score: 2 },
      { id: "e", text: "Mempertahankan cara kerja semula dan mengusulkan penurunan target sebelum memeriksa data keterlambatan.", score: 1 },
    ],
    explanation:
      "Profesionalisme tercermin dari sikap reflektif, objektif, dan berorientasi pada perbaikan sistematis (skor 5).",
  },
  {
    id: "tkp-31",
    category: "TKP",
    subtopic: "Anti-Radikalisme",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Seorang koordinator mengancam akan mengeluarkan anggota tim yang tidak mendukung pilihan politiknya. Seorang rekan mengaku tertekan. Sebagai anggota tim, apa yang Anda lakukan?",
    options: [
      { id: "a", text: "Menolak tekanan, mendampingi rekan yang terdampak, dan melapor melalui kanal internal.", score: 5 },
      { id: "b", text: "Menyampaikan kejadian kepada koordinator unit agar segera ditangani dan meminta agar identitas pelapor dijaga.", score: 4 },
      { id: "c", text: "Mengingatkan seluruh tim tentang kebebasan memilih tanpa menindaklanjuti tekanan yang dialami rekan.", score: 3 },
      { id: "d", text: "Menyarankan rekan yang ditekan menghindari semua diskusi tim untuk sementara.", score: 2 },
      { id: "e", text: "Menyarankan rekan itu mengikuti permintaan secara simbolis agar tetap mendapat tempat di tim.", score: 1 },
    ],
    explanation:
      "Ancaman untuk memaksakan pilihan politik perlu dihentikan. Dampingi rekan dan gunakan saluran yang dapat menangani tekanan dari koordinator secara aman.",
  },
  {
    id: "tkp-32",
    category: "TKP",
    subtopic: "Anti-Radikalisme",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Anda melihat seorang tetangga yang aktif menyebarkan selebaran berisi ajakan intoleransi dan kebencian terhadap warga pendatang di lingkungan RT Anda. Sikap Anda adalah...",
    options: [
      { id: "a", text: "Berkoordinasi dengan pengurus lingkungan untuk meredakan provokasi dan melaporkan ancaman jika muncul.", score: 5 },
      { id: "b", text: "Mengingatkan tetangga tersebut secara pribadi dengan baik-baik agar tidak menyebarkan kebencian.", score: 4 },
      { id: "c", text: "Mengimbau keluarga sendiri agar tidak terpengaruh isi selebaran tersebut.", score: 3 },
      { id: "d", text: "Menunda tanggapan sampai ada warga yang secara langsung mengadukan dampak selebaran.", score: 2 },
      { id: "e", text: "Menyebarluaskan foto selebaran beserta nama terduga penyebarnya agar warga melakukan penilaian sendiri.", score: 1 },
    ],
    explanation:
      "Menangkal intoleransi dengan melibatkan struktur masyarakat (RT/RW, tokoh) dan aparat secara tenang mencegah eskalasi konflik (skor 5).",
  },
  {
    id: "tkp-33",
    category: "TKP",
    subtopic: "Anti-Radikalisme",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Di media sosial, beredar video potongan ceramah yang sudah diedit untuk memicu kemarahan antarumat beragama dan mulai banyak dibagikan ulang. Tindakan bijak Anda adalah...",
    options: [
      { id: "a", text: "Menahan sebaran, memeriksa konteks, melaporkan manipulasi dan membagikan klarifikasi tepercaya.", score: 5 },
      { id: "b", text: "Melaporkan video yang telah dimanipulasi ke moderator platform dan meminta admin grup menghentikan penyebarannya.", score: 4 },
      { id: "c", text: "Melewati saja unggahan tersebut tanpa menyukai atau membagikan ulang.", score: 3 },
      { id: "d", text: "Membagikannya ke grup keluarga sambil bertanya apakah video tersebut benar atau hoaks.", score: 2 },
      { id: "e", text: "Membagikan potongan video beserta peringatan bahwa isinya meragukan ke forum yang lebih luas.", score: 1 },
    ],
    explanation:
      "Literasi digital anti-radikalisme: saring sebelum sharing, verifikasi fakta, laporkan konten berbahaya, dan tenangkan lingkungan sekitar (skor 5).",
  },
  {
    id: "tkp-34",
    category: "TKP",
    subtopic: "Anti-Radikalisme",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Dalam forum warga, beberapa peserta mengkritik kebijakan pemerintah. Seorang pengurus kemudian memaksa semua peserta menandatangani pernyataan dukungan atas kritik itu. Bagaimana Anda bersikap?",
    options: [
      { id: "a", text: "Menolak pemaksaan dan meminta moderator melindungi hak peserta untuk berbeda pendapat.", score: 5 },
      { id: "b", text: "Menolak tuntutan itu dan menyampaikan keberatan kepada panitia secara pribadi setelah forum selesai.", score: 4 },
      { id: "c", text: "Menyatakan tidak ikut mendukung dan meninggalkan forum tanpa membahas tekanan terhadap peserta lain.", score: 3 },
      { id: "d", text: "Menyarankan peserta yang keberatan untuk diam demi menjaga kelancaran acara.", score: 2 },
      { id: "e", text: "Mengusulkan penandatanganan bersama sebagai formalitas agar peserta bisa segera beralih ke agenda berikutnya.", score: 1 },
    ],
    explanation:
      "Kritik damai merupakan bagian dari diskusi. Yang perlu dihentikan adalah pemaksaan tanda tangan. Meminta moderator bertindak juga melindungi peserta lain.",
  },
  {
    id: "tkp-35",
    category: "TKP",
    subtopic: "Anti-Radikalisme",
    sourceTag: "Simulasi TKP 1–5",
    prompt:
      "Sebagai panitia orientasi pegawai baru, Anda diminta merancang sesi singkat untuk memperkuat wawasan kebangsaan dan mencegah paham intoleransi di lingkungan kantor. Konsep terbaik yang Anda usulkan adalah...",
    options: [
      { id: "a", text: "Mengajak peserta berlatih merespons pemaksaan keyakinan lewat studi kasus lintas kelompok.", score: 5 },
      { id: "b", text: "Mengundang fasilitator untuk memaparkan contoh intoleransi di tempat kerja dan membuka sesi tanya jawab.", score: 4 },
      { id: "c", text: "Membagikan buku saku digital tentang Pancasila dan kode etik ASN untuk dibaca mandiri.", score: 3 },
      { id: "d", text: "Meminta pegawai baru menandatangani pakta integritas tertulis saja agar lebih praktis.", score: 2 },
      { id: "e", text: "Mengganti sesi dengan tes hafalan istilah yang sudah dipelajari saat persiapan seleksi.", score: 1 },
    ],
    explanation:
      "Latihan kasus memberi peserta kesempatan mempraktikkan cara menolak tekanan sambil menghargai perbedaan. Ceramah saja lebih terbatas untuk melatih respons.",
  },
  {
    id: "tkp-36",
    category: "TKP",
    subtopic: "Pelayanan Publik",
    sourceTag: "Simulasi TKP 1–5",
    prompt: "Warga sulit mendengar panggilan nomor antrean. Layar antrean sedang rusak. Sebagai petugas, apa respons Anda?",
    options: [
      { id: "a", text: "Memintanya duduk dekat pengeras suara sampai layar kembali berfungsi.", score: 2 },
      { id: "b", text: "Menyepakati isyarat visual dengannya dan memastikan petugas memanggil sesuai nomor.", score: 5 },
      { id: "c", text: "Meminta warga lain di dekatnya memberi tahu ketika nomornya dipanggil.", score: 3 },
      { id: "d", text: "Menawarkan pemberitahuan tertulis saat gilirannya dan mencatat kebutuhan itu di meja layanan.", score: 4 },
      { id: "e", text: "Menyarankan datang kembali ketika layar sudah berfungsi.", score: 1 },
    ],
    explanation: "Menyepakati cara komunikasi dengan pemohon memastikan cara itu sesuai kebutuhannya. Pemberitahuan tertulis juga membantu, tetapi perlu dipastikan dapat digunakan olehnya.",
  },
  {
    id: "tkp-37",
    category: "TKP",
    subtopic: "Jejaring Kerja",
    sourceTag: "Simulasi TKP 1–5",
    prompt: "Dua unit memakai definisi berbeda untuk jumlah permohonan selesai. Besok laporan gabungan harus dikirim. Anda koordinatornya. Apa langkah Anda?",
    options: [
      { id: "a", text: "Meminta kedua unit menerangkan definisi masing-masing pada lampiran laporan terpisah.", score: 3 },
      { id: "b", text: "Memilih definisi yang paling sering digunakan unit sendiri.", score: 2 },
      { id: "c", text: "Merata-ratakan dua angka agar laporan dapat dikirim tepat waktu.", score: 1 },
      { id: "d", text: "Menyepakati definisi dengan kedua unit lalu mencocokkan ulang data bersama.", score: 5 },
      { id: "e", text: "Meminta penanggung jawab data menetapkan definisi dan menyampaikan hasilnya kepada kedua unit.", score: 4 },
    ],
    explanation: "Kesepakatan definisi dan pemeriksaan ulang mengatasi perbedaan cara hitung. Menetapkan definisi saja belum memastikan angka lama sudah dihitung ulang.",
  },
  {
    id: "tkp-38",
    category: "TKP",
    subtopic: "Sosial Budaya",
    sourceTag: "Simulasi TKP 1–5",
    prompt: "Dalam rapat desa, peserta yang kurang fasih berbahasa Indonesia belum menyampaikan pendapat. Beberapa peserta menawarkan bantuan. Apa yang Anda lakukan?",
    options: [
      { id: "a", text: "Menanyakan cara yang nyaman bagi peserta dan menyediakan bantuan bahasa atas persetujuannya.", score: 5 },
      { id: "b", text: "Membagikan ringkasan tertulis berbahasa Indonesia sebelum rapat berakhir.", score: 3 },
      { id: "c", text: "Meminta tokoh setempat menyampaikan pendapat mewakili peserta tersebut.", score: 2 },
      { id: "d", text: "Melewati gilirannya karena waktu rapat hampir selesai.", score: 1 },
      { id: "e", text: "Menawarkan sesi tambahan dengan pendamping bahasa setelah rapat sebelum keputusan dibuat.", score: 4 },
    ],
    explanation: "Memberi pilihan menjaga kendali peserta atas pendapatnya dan membuka kesempatan berpartisipasi langsung. Sesi terpisah masih berguna bila itu yang dipilih peserta.",
  },
  {
    id: "tkp-39",
    category: "TKP",
    subtopic: "Adaptasi TIK",
    sourceTag: "Simulasi TKP 1–5",
    prompt: "Tim ingin memakai alat AI untuk merangkum pengaduan berisi data pribadi. Hanya alat internal yang diizinkan. Apa langkah terbaik?",
    options: [
      { id: "a", text: "Menggunakan alat internal dengan seluruh data asli agar tidak kehilangan rincian.", score: 2 },
      { id: "b", text: "Meminta tim TI mendemonstrasikan alat resmi dengan data contoh sebelum tim memakainya.", score: 4 },
      { id: "c", text: "Menguji alat internal dengan data tersamarkan dan memeriksa ringkasan terhadap sumber.", score: 5 },
      { id: "d", text: "Memasukkan pengaduan asli ke layanan publik yang lebih cepat.", score: 1 },
      { id: "e", text: "Menunda pembahasan alat baru dan mempertahankan proses manual sampai evaluasi berikutnya.", score: 3 },
    ],
    explanation: "Uji terbatas dengan data tersamarkan melindungi privasi. Pemeriksaan terhadap sumber mendeteksi ringkasan keliru yang bisa terlewat jika hanya melihat demonstrasi.",
  },
  {
    id: "tkp-40",
    category: "TKP",
    subtopic: "Profesionalisme",
    sourceTag: "Simulasi TKP 1–5",
    prompt: "Anda diminta menandatangani hasil pemeriksaan hari ini. Satu angka penting belum didukung dokumen. Apa tindakan Anda?",
    options: [
      { id: "a", text: "Menandatangani sekarang dan meminta bukti disusulkan sesudahnya.", score: 1 },
      { id: "b", text: "Menahan persetujuan dan mengirim permintaan bukti tertulis kepada penyusun.", score: 4 },
      { id: "c", text: "Menyerahkan keputusan kepada rekan tanpa memberi tahu bagian yang belum diperiksa.", score: 2 },
      { id: "d", text: "Menunda tanda tangan sampai dokumen datang tanpa mengabari tim.", score: 3 },
      { id: "e", text: "Meminta bukti, memberi tahu dampak pada tenggat, dan memverifikasi sebelum menyetujui.", score: 5 },
    ],
    explanation: "Verifikasi menjaga akuntabilitas. Mengomunikasikan risiko tenggat juga memberi tim kesempatan mengatur tindak lanjut.",
  },
  {
    id: "tkp-41",
    category: "TKP",
    subtopic: "Anti-Radikalisme",
    sourceTag: "Simulasi TKP 1–5",
    prompt: "Dalam diskusi warga, seorang peserta mengusulkan agar layanan lingkungan hanya diberikan kepada warga yang mengikuti keyakinan kelompoknya. Anda memimpin diskusi. Apa respons Anda?",
    options: [
      { id: "a", text: "Menunda keputusan dan meminta pengurus meninjau ketentuan layanan terlebih dahulu.", score: 3 },
      { id: "b", text: "Menolak syarat itu, menegaskan akses setara, lalu mengarahkan diskusi ke kebutuhan warga.", score: 5 },
      { id: "c", text: "Menyerahkan usulan pembatasan layanan kepada suara mayoritas yang hadir.", score: 2 },
      { id: "d", text: "Menolak pembatasan dan meminta pengurus mengingatkan peserta mengenai aturan layanan setelah rapat.", score: 4 },
      { id: "e", text: "Menerapkan usulan sementara untuk menghindari perdebatan lebih lanjut.", score: 1 },
    ],
    explanation: "Menolak pemaksaan secara langsung menjaga akses warga dan memberi arah konstruktif bagi forum. Hak memperoleh layanan tidak seharusnya bergantung pada pilihan keyakinan.",
  },
  ...TKP_EXPANSION,
  ...TKP_CIVIC,
];
