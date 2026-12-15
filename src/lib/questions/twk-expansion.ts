import type { Question } from "./types";

type Case = [context: string, answer: number, reason: string];
type Choices = [string, string, string, string, string];

// Within each exercise, all five choices represent alternatives for the same
// decision. Cases refer to the original zero-based choice before display shuffle.
export const TWK_EXPANSION: Question[] = [];

function exercise(
  first: number,
  subtopic: string,
  task: string,
  choices: Choices,
  cases: Case[],
) {
  cases.forEach(([context, answer, reason], i) => {
    const number = first + i;
    const options = choices.map((text, index) => ({
      id: "abcde"[index],
      text,
      correct: index === answer,
    }));
    TWK_EXPANSION.push({
      id: `twk-${number}`,
      category: "TWK",
      subtopic,
      sourceTag: "Latihan kontekstual",
      prompt: `${context} ${task}`,
      options,
      explanation: reason,
    });
  });
}

const national = "Nasionalisme";
exercise(50, national, "Program mana yang paling langsung mengatasi hambatan persatuan tersebut?", [
  "Pertukaran pelajar antardaerah",
  "Pendampingan bahasa Indonesia bagi peserta",
  "Forum mediasi bersama perwakilan kelompok",
  "Pemerataan akses transportasi antarpulau",
  "Produksi bersama materi sejarah lokal",
], [
  ["Siswa di dua provinsi hanya mengenal satu sama lain melalui stereotip. Sekolah ingin mereka mengalami langsung kehidupan keluarga sebaya.", 0, "Tinggal dan belajar bersama memberi pengalaman untuk menguji stereotip melalui interaksi nyata."],
  ["Berbagai komunitas siap menghadiri pertemuan nasional. Beberapa utusan memahami isu tetapi kesulitan menyampaikan pendapat dalam bahasa pengantar nasional.", 1, "Pendampingan mengurangi kendala komunikasi tanpa mensyaratkan hilangnya bahasa ibu."],
  ["Dua perkumpulan perantau berselisih tentang penggunaan balai bersama. Keduanya menginginkan kesepakatan yang dapat diterima kedua pihak.", 2, "Mediasi mempertemukan pihak berselisih untuk merundingkan aturan pemakaian bersama."],
  ["Delegasi pulau kecil selalu absen dari festival provinsi karena ongkos kapal melampaui seluruh biaya kegiatan mereka.", 3, "Biaya perjalanan menghambat partisipasi meskipun undangan sudah terbuka. Perbaikan akses kapal menyasar penyebabnya."],
  ["Buku pengayaan hanya memuat kontribusi satu kota bagi kemerdekaan. Sekolah lain memiliki arsip perjuangan yang belum terwakili.", 4, "Mengolah arsip dari berbagai daerah bersama memperlihatkan kontribusi mereka terhadap perjuangan nasional."],
]);

exercise(55, national, "Kekeliruan cara berpikir mana yang paling menonjol?", [
  "Menilai seluruh kelompok dari perilaku satu orang",
  "Menganggap budaya sendiri sebagai ukuran tunggal",
  "Mendahulukan daerah asal dalam pembagian sumber daya",
  "Menyamakan persatuan dengan keseragaman",
  "Menganggap cinta bangsa menuntut permusuhan terhadap bangsa lain",
], [
  ["Panitia menghapus semua ragam busana daerah dari pawai karena mengira warga hanya dapat bersatu jika berpakaian identik.", 3, "Persatuan berakar pada tujuan dan ikatan bersama. Perbedaan busana dapat tetap terlihat."],
  ["Setelah satu peserta melanggar tata tertib, panitia menyebut semua peserta dari pulau yang sama tidak disiplin.", 0, "Pelanggaran adalah tindakan individu. Asal pulau tidak cukup untuk menyimpulkan watak kelompok."],
  ["Penilai lomba menyatakan semua bentuk kesopanan harus dinilai menurut tata sapaan di kampungnya.", 1, "Penilai menjadikan aturan satu budaya sebagai patokan universal untuk budaya lain."],
  ["Seorang pemuda menolak persahabatan internasional karena menurutnya patriot sejati harus membenci semua bangsa asing.", 4, "Kebanggaan nasional dapat berjalan bersama penghargaan dan kerja sama antarbangsa."],
  ["Pembina beasiswa mengutamakan kecamatan tempat ia lahir meski daerah lain jauh lebih kekurangan guru.", 2, "Ikatan asal menggantikan kebutuhan pendidikan sebagai dasar alokasi."],
]);

exercise(60, national, "Indikator mana yang paling kuat untuk menilai keberhasilan tujuan itu?", [
  "Proporsi tim yang beranggotakan peserta dari beberapa daerah",
  "Selisih waktu tempuh ke layanan antara pusat dan wilayah terpencil",
  "Jumlah karya yang tetap menggunakan bahasa daerah",
  "Persentase peserta yang memahami informasi dalam bahasa Indonesia",
  "Jumlah kemitraan lintas wilayah yang berjalan setelah acara selesai",
], [
  ["Kongres pemuda ingin jejaring kerja sama terus hidup setahun setelah para peserta pulang.", 4, "Kemitraan lanjutan mengukur keberlanjutan yang tidak terlihat dari komposisi peserta saat acara."],
  ["Penyelenggara lomba ingin mencegah peserta membentuk kelompok yang seluruh anggotanya berasal dari daerah yang sama.", 0, "Komposisi tim langsung menunjukkan apakah peserta bekerja melintasi batas daerah."],
  ["Program penerbitan nasional ingin memperluas ruang ekspresi bahasa ibu dalam sastra.", 2, "Kehadiran bahasa daerah dalam karya adalah bukti langsung adanya ruang ekspresi tersebut."],
  ["Kementerian ingin mengurangi ketimpangan geografis dalam menjangkau fasilitas publik.", 1, "Perbandingan lama perjalanan menangkap kesenjangan akses fisik, yang bisa tersembunyi dalam rata-rata nasional."],
  ["Pengelola siaran nasional ingin menguji apakah pesan berbahasa Indonesia dapat dipahami pendengar dengan bahasa ibu berbeda.", 3, "Pemahaman isi merupakan hasil komunikasi yang dicari. Asal peserta saja belum menunjukkan hasil itu."],
]);

exercise(65, national, "Pendekatan kebahasaan mana yang paling sesuai dengan kebutuhan itu?", [
  "Narasi utama dalam bahasa Indonesia disertai padanan lokal",
  "Dokumentasi lisan dalam bahasa asli disertai transkripsi",
  "Kelas percakapan bahasa Indonesia untuk peserta baru",
  "Penerjemahan karya Indonesia ke beberapa bahasa asing",
  "Penyuntingan istilah teknis menjadi bahasa Indonesia sederhana",
], [
  ["Museum ingin warga dari seluruh Indonesia memahami pameran sekaligus mengenal nama lokal tiap benda.", 0, "Bahasa Indonesia menjembatani pengunjung, sedangkan padanan lokal mempertahankan identitas benda."],
  ["Cerita rakyat masih diingat beberapa penutur senior. Tim ingin melestarikan pengucapan beserta teksnya.", 1, "Rekaman menyimpan bunyi khas dan transkripsi membantu pembacaan ulang."],
  ["Pembaca lancar berbahasa Indonesia tetapi bingung oleh singkatan birokrasi dalam petunjuk layanan nasional.", 4, "Hambatannya adalah kerumitan istilah sehingga penyederhanaan bahasa lebih tepat daripada kursus percakapan."],
  ["Panitia ingin memperkenalkan sastra Nusantara kepada pembaca mancanegara yang tidak memahami bahasa Indonesia.", 3, "Terjemahan membuka akses pembaca lintas negara tanpa meminta pengarang meninggalkan bahasa asalnya."],
  ["Pemuda lintas pulau akan tinggal bersama selama setahun. Peserta baru ingin mampu berdiskusi sehari-hari dalam bahasa persatuan secara mandiri.", 2, "Latihan percakapan membangun kemandirian berkomunikasi untuk jangka panjang."],
]);

exercise(70, national, "Kebijakan mana yang paling tepat untuk memperkuat keterikatan wilayah dalam kasus ini?", [
  "Pengakuan bersama dokumen layanan antardaerah",
  "Jadwal kapal penghubung yang teratur",
  "Pembagian biaya fasilitas yang dipakai lintas batas",
  "Pertukaran informasi stok dan kebutuhan antardaerah",
  "Penyelarasan kalender kegiatan budaya",
], [
  ["Warga perbatasan kabupaten harus mengulang verifikasi berkas yang sama karena hasil pemeriksaan daerah tetangga tidak diakui.", 0, "Pengakuan hasil verifikasi yang setara menghilangkan hambatan administratif lintas wilayah."],
  ["Dua provinsi masing-masing mengadakan pekan budaya pada tanggal sama sehingga rombongan dari keduanya tidak bisa saling berkunjung.", 4, "Penyelarasan jadwal memungkinkan pertukaran budaya tanpa menghapus acara khas setiap provinsi."],
  ["Pusat pengolahan sampah satu kota juga menerima kiriman daerah lain. Pemerintah kota keberatan menanggung seluruh biaya operasional.", 2, "Pemanfaatan lintas batas perlu diikuti kesepakatan pembiayaan agar tanggung jawab tidak tertumpu pada satu kota."],
  ["Hasil panen menumpuk di satu pulau sementara pulau tetangga kekurangan. Angkutan tersedia tetapi pemasok tidak tahu lokasi permintaan.", 3, "Informasi persediaan dan kebutuhan mempertemukan wilayah surplus dengan wilayah yang kekurangan."],
  ["Pedagang telah menyepakati harga dan jumlah barang, tetapi pengiriman antarpulau sering batal karena keberangkatan kapal tidak pasti.", 1, "Kepastian angkutan merupakan mata rantai yang hilang setelah kebutuhan dan harga disepakati."],
]);

exercise(75, national, "Langkah mana yang paling tepat untuk mencapai tujuan kebangsaan tersebut?", [
  "Kurasi bersama sumber dari berbagai komunitas",
  "Perawatan benda asli di bawah pengawasan ahli",
  "Penyediaan salinan digital yang dapat diakses lintas wilayah",
  "Pelibatan generasi muda sebagai penerus keterampilan",
  "Penandaan yang membedakan fakta dan penafsiran",
], [
  ["Sebuah kerajinan tradisional terancam hilang karena hanya dua perajin yang masih menguasai teknik pembuatannya.", 3, "Keberlanjutan keterampilan bergantung pada penerus yang mampu mempraktikkannya."],
  ["Koleksi foto perjuangan lengkap dan terawat, tetapi peminat di luar pulau tidak dapat melihatnya tanpa bepergian.", 2, "Salinan digital memperluas jangkauan koleksi tanpa memindahkan benda asli."],
  ["Pameran menampilkan dugaan tentang motif seorang tokoh seolah-olah itu kutipan dari catatan hariannya. Pengunjung membutuhkan kejelasan bukti.", 4, "Pemisahan penafsiran dan bukti menjaga ketelitian dalam memahami sejarah bangsa."],
  ["Bendera bersejarah mulai rapuh meski fotonya sudah disimpan. Museum ingin mempertahankan bahan asli untuk generasi mendatang.", 1, "Perawatan fisik oleh ahli menjaga benda asli. Dokumentasi hanya mempertahankan informasinya."],
  ["Pameran kota pelabuhan disusun hanya dari catatan pedagang besar. Tim ingin memasukkan pengalaman nelayan dan buruh angkut.", 0, "Kurasi lintas komunitas memberi tempat pada pelaku sejarah yang sebelumnya diabaikan."],
]);

exercise(80, national, "Nilai kebangsaan mana yang paling langsung tampak?", [
  "Solidaritas antardaerah",
  "Kemandirian produksi nasional",
  "Penghargaan atas keragaman budaya",
  "Keterbukaan dalam pergaulan internasional",
  "Kesetaraan partisipasi warga",
], [
  ["Dua kabupaten mengirim sukarelawan ke provinsi lain yang terkena bencana meski tidak memiliki ikatan kekerabatan di sana.", 0, "Kesediaan membantu melampaui ikatan daerah dan keluarga menandakan solidaritas sebagai sesama warga bangsa."],
  ["Pabrik dalam negeri mengembangkan kemampuan membuat suku cadang sendiri agar tidak sepenuhnya bergantung pada impor.", 1, "Penguasaan proses produksi memperkuat kemampuan memenuhi kebutuhan dari dalam negeri."],
  ["Forum pembangunan membuka akses bicara bagi warga pendatang dan warga lama dengan waktu dan hak usul yang sama.", 4, "Kesamaan kesempatan menyampaikan usul menunjukkan hak partisipasi tidak ditentukan lamanya bermukim."],
  ["Musisi daerah memberi ruang bagi teknik musik tradisi lain untuk dimainkan sesuai pakem komunitas asalnya.", 2, "Menjaga ciri khas masing-masing tradisi ketika tampil bersama menunjukkan penghormatan atas keragaman."],
  ["Peneliti Indonesia bertukar hasil penelitian terbuka dengan universitas luar negeri sambil menjaga atribusi kepada tim nasional.", 3, "Pertukaran setara lintas negara menunjukkan keterbukaan sekaligus pengakuan terhadap karya bangsa sendiri."],
]);

exercise(85, national, "Tindakan mana yang paling tepat untuk memulihkan kepercayaan antarkelompok?", [
  "Menampilkan rincian kriteria dan hasil alokasi",
  "Memastikan hak jawab bagi pihak yang tidak pernah didengar",
  "Menerbitkan pembetulan berdasarkan rekaman lengkap",
  "Menyediakan penerjemah dalam musyawarah bersama",
  "Menyepakati giliran penggunaan fasilitas",
], [
  ["Potongan pidato viral membuat dua kelompok saling menuduh. Rekaman utuh menunjukkan bahwa pembicara justru menolak penghinaan itu.", 2, "Masalah bersumber dari hilangnya konteks. Rekaman utuh memungkinkan koreksi yang dapat diperiksa."],
  ["Kelompok seni bergantian datang ke gedung yang sama tetapi sering bertabrakan karena belum ada jadwal yang diakui bersama.", 4, "Aturan bergiliran mengubah perebutan akses menjadi kesepakatan penggunaan."],
  ["Penerima hibah dituding hanya berasal dari satu suku. Panitia memiliki data penilaian terbuka yang belum dipublikasikan.", 0, "Kriteria dan hasil yang bisa diperiksa membantu warga menilai apakah alokasi mengikuti syarat yang sama."],
  ["Dua komunitas memiliki kesempatan bicara yang sama tetapi tidak saling memahami bahasa yang digunakan dalam perundingan.", 3, "Bantuan penerjemah mengatasi kendala pemahaman yang tetap ada meski waktu bicara setara."],
  ["Berita perselisihan hanya mengutip satu organisasi. Pihak lain memiliki bukti berbeda dan ingin menjelaskan versinya.", 1, "Hak jawab memperbaiki ketimpangan sumber sehingga pembaca dapat menilai kedua keterangan."],
]);

exercise(90, national, "Prioritas mana yang paling tepat untuk menerjemahkan rasa cinta tanah air ke dalam tindakan?", [
  "Memperbaiki mutu produk dalam negeri",
  "Menjaga kelestarian lingkungan setempat",
  "Memperluas literasi sejarah nasional",
  "Menguatkan akses pasar produsen lokal",
  "Membangun kemampuan riset dalam negeri",
], [
  ["Produk koperasi sudah lolos uji mutu tetapi belum dikenal pembeli di luar kecamatan karena tak ada saluran penjualan.", 3, "Masalahnya terletak pada jangkauan penjualan. Menghubungkan produsen dengan pasar baru mendukung ekonomi lokal."],
  ["Kawasan wisata kebanggaan warga mengalami penumpukan sampah dan penurunan kualitas air akibat kunjungan besar.", 1, "Merawat daya dukung kawasan mempertahankan kekayaan alam sebagai bagian dari tanah air."],
  ["Pabrik memiliki banyak pesanan tetapi pembeli berulang kali mengembalikan barang karena ukuran tidak konsisten.", 0, "Perbaikan proses dan standar hasil produksi menjawab masalah mutu yang merusak kepercayaan pembeli."],
  ["Sekolah menemukan siswa mengenal nama jalan tetapi tidak memahami peran tokoh di balik nama tersebut dalam perjuangan Indonesia.", 2, "Kajian riwayat tokoh menghubungkan lingkungan sehari-hari dengan pengalaman sejarah bangsa."],
  ["Perguruan tinggi selalu membeli hasil kajian luar negeri karena belum mampu melakukan pengujian sendiri. Targetnya menghasilkan pengetahuan secara mandiri.", 4, "Peningkatan kapasitas peneliti dan fasilitas kajian memungkinkan lahirnya temuan dari dalam negeri."],
]);

exercise(95, national, "Tujuan nasional dalam Pembukaan UUD 1945 mana yang paling langsung ditunjang?", [
  "Mencerdaskan kehidupan bangsa",
  "Memajukan kesejahteraan umum",
  "Melindungi segenap bangsa Indonesia",
  "Ikut melaksanakan ketertiban dunia",
  "Melindungi seluruh tumpah darah Indonesia dalam arti keutuhan wilayah",
], [
  ["Kelas keliling disiapkan khusus untuk meningkatkan kemampuan membaca anak di daerah terpencil.", 0, "Hasil yang dituju adalah kecakapan membaca, salah satu fondasi pendidikan bangsa."],
  ["Diplomat Indonesia membantu perundingan damai antara dua negara yang sedang berkonflik.", 3, "Perundingan damai berorientasi pada perdamaian dalam pergaulan antarnegara."],
  ["Perwakilan Indonesia mendampingi warga negara yang terdampar di luar negeri agar dapat kembali dengan selamat.", 2, "Sasaran langsungnya adalah keselamatan warga negara, termasuk yang sedang berada di luar negeri."],
  ["Koperasi lintas desa membentuk jaringan distribusi agar kebutuhan pokok lebih terjangkau bagi keluarga berpendapatan rendah.", 1, "Keterjangkauan barang pokok memperbaiki taraf hidup masyarakat."],
  ["Tim perunding membahas penegasan batas wilayah nasional dengan negara tetangga memakai dokumen yang disepakati bersama.", 4, "Objek utama perundingan ialah kepastian cakupan wilayah Indonesia."],
  ["Pemerintah mengadakan pelatihan pendidik untuk memperbaiki mutu pembelajaran sains di sekolah.", 0, "Pengembangan kompetensi pendidik ditujukan langsung pada kualitas pendidikan."],
  ["Program lintas provinsi menekan biaya pemasaran panen agar pendapatan bersih petani meningkat.", 1, "Peningkatan pendapatan bersih menyasar kesejahteraan ekonomi keluarga petani."],
  ["Indonesia ikut merumuskan kesepakatan internasional untuk menyelesaikan sengketa antarnegara secara damai.", 3, "Kesepakatan damai antarnegara adalah sarana menjaga ketertiban dunia."],
]);

const integrity = "Integritas";
exercise(103, integrity, "Prinsip integritas apa yang paling langsung dilanggar?", [
  "Kerahasiaan informasi", "Kejujuran pelaporan", "Konsistensi penerapan aturan", "Tanggung jawab atas kesalahan", "Kemandirian penilaian",
], [
  ["Petugas menulis bahwa kegiatan sudah terlaksana padahal baru dijadwalkan.", 1, "Rencana dilaporkan sebagai realisasi sehingga laporan tidak sesuai kenyataan."],
  ["Penilai mengubah pendapat profesionalnya semata-mata karena sponsor mengancam menarik dukungan.", 4, "Tekanan sponsor menggantikan pertimbangan berdasarkan bukti."],
  ["Seorang editor tahu ia menghapus bagian penting naskah. Ia mengakui perbuatannya tetapi menolak ikut memulihkan bagian itu meski mampu.", 3, "Mengakui telah menghapus naskah perlu diikuti upaya membantu memulihkannya."],
  ["Petugas membicarakan rincian penghasilan pemohon yang bersifat terbatas di ruang tunggu umum.", 0, "Informasi terbatas disampaikan kepada orang yang tidak berwenang."],
  ["Dua permohonan dalam kondisi identik diperlakukan berbeda oleh petugas yang sama tanpa alasan yang dapat dijelaskan.", 2, "Kasus setara semestinya dinilai dengan standar yang sama."],
]);

exercise(108, integrity, "Pengendalian mana yang paling tepat untuk menutup kelemahan tersebut?", [
  "Pemisahan fungsi pengajuan dan persetujuan", "Pencatatan riwayat perubahan", "Deklarasi kepentingan sebelum menilai", "Pencocokan catatan dengan kondisi fisik", "Pembatasan akses sesuai tugas",
], [
  ["Jumlah persediaan di aplikasi tidak dapat dipercaya karena isi gudang tidak pernah diperiksa.", 3, "Menghitung barang dan membandingkannya dengan buku stok menguji keberadaan barang."],
  ["Setiap pegawai dapat membaca dokumen evaluasi kesehatan meskipun hanya petugas tertentu yang membutuhkannya.", 4, "Hak baca perlu mengikuti kebutuhan pekerjaan agar data tidak tersebar."],
  ["Angka laporan kerap direvisi tanpa keterangan siapa yang menggantinya atau kapan perubahan dibuat.", 1, "Jejak perubahan memungkinkan penelusuran pelaku, waktu, dan isi koreksi."],
  ["Satu petugas dapat membuat permintaan pembayaran dan mengesahkannya sendiri.", 0, "Pihak berbeda perlu menguji permintaan sebelum dana dikeluarkan."],
  ["Panitia baru mengetahui hubungan bisnis seorang juri dengan peserta setelah pemenang diumumkan.", 2, "Pengungkapan sejak awal memungkinkan penggantian penilai sebelum keputusan."],
]);

exercise(113, integrity, "Tindakan pertama mana yang paling sesuai dengan masalah utama dalam situasi ini?", [
  "Mengungkapkan hubungan dan meminta pengalihan penilaian",
  "Mengembalikan kelebihan melalui prosedur resmi",
  "Mengoreksi publikasi dan menjelaskan perubahan",
  "Menolak pemberian sambil menjelaskan kewajiban layanan",
  "Meminta bukti pendukung sebelum memberikan persetujuan",
], [
  ["Setelah izin terbit, pemohon menawarkan voucher belanja kepada petugas sebagai tanda terima kasih.", 3, "Pemberian berkaitan dengan layanan jabatan. Penolakan menjaga layanan tetap bebas imbalan pribadi."],
  ["Pemeriksa mengenali perusahaan milik pasangannya dalam daftar peserta yang harus ia nilai.", 0, "Kepentingan keluarga dapat memengaruhi atau menimbulkan keraguan atas objektivitasnya."],
  ["Tim menerima usulan pencairan lengkap secara administratif kecuali bukti penerimaan barang yang diwajibkan.", 4, "Pemeriksaan penerimaan barang bergantung pada bukti yang belum tersedia."],
  ["Pegawai menerima dua kali pembayaran untuk perjalanan dinas yang sama. Bagian keuangan mengonfirmasi transfer ganda.", 1, "Dana lebih bukan hak penerima. Pengembalian resmi memungkinkan pencatatan yang bisa diperiksa."],
  ["Sesudah laporan publik terbit, pengolah data memastikan satu kecamatan terhitung dua kali.", 2, "Pembaca perlu angka yang benar dan penjelasan mengapa angka terdahulu berubah."],
]);

exercise(118, integrity, "Bukti mana yang paling relevan untuk menguji pernyataan itu?", [
  "Catatan waktu penerimaan berkas", "Berita acara pemeriksaan barang", "Rekap transaksi pada rekening resmi", "Daftar kehadiran terverifikasi", "Rubrik dan lembar penilaian tiap peserta",
], [
  ["Ketua tim menyatakan setiap pendaftar dinilai berdasarkan kriteria yang sama.", 4, "Kriteria dan catatan skor per orang memungkinkan perbandingan penerapan standar."],
  ["Bendahara menyatakan seluruh dana pengembalian telah masuk ke rekening lembaga.", 2, "Transaksi masuk menguji apakah pengembalian benar-benar diterima."],
  ["Panitia menyatakan jumlah orang yang mengikuti pelatihan sesuai jumlah yang tercantum dalam laporan.", 3, "Data kehadiran mengukur peserta yang hadir, berbeda dari sekadar jumlah pendaftar."],
  ["Pejabat penerima menyatakan spesifikasi perangkat yang diserahkan sesuai pesanan.", 1, "Hasil pemeriksaan mencatat kondisi dan spesifikasi saat serah terima."],
  ["Pengelola beasiswa menyebut tidak ada dokumen yang diterima melewati batas pengajuan.", 0, "Waktu masuk setiap berkas dapat dibandingkan dengan tenggat yang sama."],
]);

exercise(123, integrity, "Bagaimana sebaiknya informasi tersebut disajikan agar jujur?", [
  "Pisahkan hasil aktual dan target", "Cantumkan keterbatasan cakupan sampel", "Jelaskan perubahan dasar penghitungan",
  "Nyatakan data yang masih menunggu verifikasi", "Sandingkan jumlah total dengan proporsinya",
], [
  ["Survei yang diklaim mewakili seluruh desa hanya menjangkau warga pengguna internet.", 1, "Responden daring mungkin berbeda dari warga tanpa akses. Klaim atas semua warga belum didukung."],
  ["Jumlah keluhan naik dua kali lipat ketika transaksi naik sepuluh kali lipat. Tim ingin menunjukkan besarnya keluhan relatif terhadap layanan.", 4, "Angka absolut naik, tetapi keluhan per transaksi turun. Menyajikan keduanya mencegah kesan yang menyesatkan."],
  ["Grafik tahun ini memakai satuan rumah tangga, sedangkan grafik tahun lalu memakai satuan orang.", 2, "Perbedaan satuan membuat perbandingan langsung menyesatkan tanpa penyesuaian atau keterangan."],
  ["Dua ratus peserta telah dilatih dan tiga ratus lainnya baru direncanakan untuk tahun depan.", 0, "Kegiatan yang belum berlangsung tidak boleh digabung ke jumlah capaian."],
  ["Rekap sementara telah menerima semua angka kecamatan, tetapi dua laporan masih diperiksa karena selisih sumber.", 3, "Angka yang diterima belum tentu final. Catatan status menunjukkan bagian yang masih mungkin berubah."],
]);

exercise(128, integrity, "Kesimpulan mana yang paling didukung oleh fakta?", [
  "Ada potensi benturan kepentingan yang perlu dikelola",
  "Ada kesalahan yang telah dikoreksi secara terbuka",
  "Ada upaya sengaja menyembunyikan informasi",
  "Ada perbedaan hasil yang dapat dijelaskan oleh kriteria",
  "Bukti belum cukup untuk menyimpulkan adanya pelanggaran",
], [
  ["Pemeriksa mencatat dua nilai berbeda. Salah satunya kehilangan poin karena tidak menyertakan contoh yang dipersyaratkan rubrik.", 3, "Perbedaan kelengkapan yang relevan dapat menghasilkan nilai berbeda meski penilaiannya adil."],
  ["Sebuah pesan anonim menuduh petugas meminta uang tanpa menyertakan waktu, tempat, atau keterangan lain. Belum ada pemeriksaan.", 4, "Tuduhan layak ditindaklanjuti tetapi belum membuktikan peristiwa."],
  ["Pemilik saham di salah satu calon mitra baru saja ditunjuk sebagai penilai. Ia belum mengambil keputusan.", 0, "Kepentingan finansial menimbulkan risiko terhadap objektivitas meskipun keberpihakan belum terbukti."],
  ["Penyusun laporan mengaku sengaja menghapus hasil buruk agar pemeriksa tidak mengetahuinya.", 2, "Pengakuan tentang tujuan penghapusan menunjukkan kesengajaan."],
  ["Petugas salah mengetik tanggal, melaporkannya sendiri, lalu mengirim perbaikan beserta catatan perubahan kepada semua penerima.", 1, "Kesalahan awal ditangani dengan pemberitahuan dan koreksi yang dapat ditelusuri."],
]);

exercise(133, integrity, "Apa yang harus disertakan agar keputusan ini dapat dipertanggungjawabkan?", [
  "Alasan pengecualian dan dasar kewenangannya", "Keterangan sumber dan tanggal pengambilan data",
  "Catatan perbedaan pendapat dalam rapat", "Rincian biaya beserta bukti transaksi", "Penanggung jawab dan batas waktu tindak lanjut",
], [
  ["Rencana perbaikan disetujui tetapi tidak ada kejelasan siapa yang menjalankan dan kapan harus selesai.", 4, "Tugas perlu dikaitkan dengan pelaksana dan tenggat agar kemajuannya bisa dinilai."],
  ["Petugas menggunakan jalur khusus yang diperbolehkan saat keadaan darurat. Pemeriksa ingin mengetahui mengapa prosedur normal tidak dipakai.", 0, "Catatan kondisi dan kewenangan membedakan pengecualian yang sah dari perlakuan istimewa."],
  ["Laporan menyebut tingkat kepuasan warga tanpa menjelaskan dari mana angka itu berasal dan seberapa mutakhir hasilnya.", 1, "Rujukan sumber dan waktu memungkinkan pembaca menguji asal serta relevansi angka."],
  ["Notula mencatat keputusan mayoritas dengan benar tetapi mengabaikan keberatan dua anggota yang meminta pendapatnya dicatat.", 2, "Merekam keberatan menjaga keutuhan riwayat perundingan tanpa mengubah keputusan."],
  ["Laporan perjalanan hanya menyebut jumlah uang yang dibelanjakan tanpa penjelasan penggunaannya.", 3, "Rincian dan bukti memungkinkan pemeriksaan hubungan pengeluaran dengan tujuan perjalanan."],
]);

exercise(138, integrity, "Sikap apa yang paling langsung memperbaiki ketidaksesuaian tersebut?", [
  "Mengakui kontribusi rekan secara proporsional", "Menggunakan fasilitas dinas sesuai peruntukan",
  "Menyampaikan hambatan sebelum tenggat", "Menerapkan standar yang sama pada diri sendiri", "Meluruskan klaim tentang kompetensi pribadi",
], [
  ["Koordinator mengingatkan ketepatan waktu kepada bawahannya tetapi selalu datang terlambat tanpa alasan.", 3, "Keteladanan menuntut perilaku pemimpin selaras dengan tuntutan kepada anggota."],
  ["Pada profil narasumber, seseorang ditulis memiliki sertifikat ahli padahal ia baru mengikuti kelas persiapan.", 4, "Status pelatihan harus dibedakan dari sertifikasi yang belum diperoleh."],
  ["Tim menjanjikan pengiriman besok. Mereka sudah tahu hari ini bahwa bahan utama baru akan tersedia pekan depan.", 2, "Pemberitahuan dini memungkinkan penyesuaian rencana dan mencegah pihak lain bergantung pada janji yang tidak realistis."],
  ["Pemimpin proyek mencantumkan namanya saja sebagai penyusun metode yang sebenarnya dirancang dua anggota tim.", 0, "Pengakuan karya perlu mengikuti kontribusi nyata para perancang."],
  ["Proyektor yang dicatat khusus untuk penyuluhan warga justru dipakai untuk usaha keluarga petugas inventaris.", 1, "Menghentikan penggunaan bagi usaha keluarga mengembalikan alat kepada tujuan dinasnya."],
]);

exercise(143, integrity, "Perbaikan prosedur mana yang paling tepat?", [
  "Seleksi awal memakai kode peserta tanpa nama", "Penyediaan kanal pengaduan yang menjaga identitas pelapor",
  "Peninjauan ulang oleh pihak di luar tim semula", "Pengumuman kriteria sebelum pendaftaran", "Penerbitan bukti penerimaan bagi setiap pengaju",
], [
  ["Calon peserta tidak tahu aspek yang dinilai sampai hasil diumumkan. Informasi itu dibutuhkan sebelum mereka memutuskan mendaftar.", 3, "Kriteria yang tersedia sejak awal memberi kesempatan persiapan yang setara."],
  ["Pengaju sering kesulitan membuktikan bahwa dokumen sudah diserahkan saat petugas berganti.", 4, "Bukti penerimaan membuat pengaju tidak bergantung pada ingatan satu petugas."],
  ["Pelapor takut menyampaikan penyimpangan karena namanya pernah diumumkan kepada pihak yang dilaporkan.", 1, "Perlindungan identitas mengurangi risiko tekanan terhadap pelapor."],
  ["Keputusan penilai disengketakan. Selama ini keberatan hanya diperiksa oleh orang yang membuat keputusan itu sendiri.", 2, "Pemeriksa independen mengurangi risiko mengulang keberpihakan dalam keputusan awal."],
  ["Dalam lomba esai, juri kerap terpengaruh reputasi penulis sebelum membaca gagasannya.", 0, "Penyamaran identitas memusatkan penilaian pada mutu karya."],
]);

exercise(148, integrity, "Nilai mana yang paling menonjol dalam keputusan itu?", [
  "Keberanian moral menghadapi tekanan", "Kejujuran mengakui keterbatasan", "Konsistensi dalam menerapkan standar", "Tanggung jawab memulihkan kerugian", "Mengutamakan kepentingan umum",
], [
  ["Analis menyatakan ia belum dapat memperkirakan dampak program karena data pembanding belum tersedia.", 1, "Ia membatasi pernyataannya sesuai bukti yang dimiliki."],
  ["Petugas menolak mengubah hasil pemeriksaan meskipun ketua mengancam menghapus namanya dari tim.", 0, "Ancaman pribadi membuat keteguhan mempertahankan kebenaran menjadi inti situasi."],
  ["Panitia membatalkan rencana membeli dekorasi ruang internal agar anggaran yang dapat dialihkan dipakai memperbaiki akses layanan warga.", 4, "Kebutuhan warga didahulukan dari kenyamanan internal."],
  ["Setelah salah mengirim berkas, petugas mengurus pengiriman pengganti dan memastikan pemohon tidak menanggung biaya tambahan.", 3, "Tindakan itu memulihkan dampak kesalahan terhadap pemohon."],
  ["Penilai memakai persyaratan bukti yang sama untuk usulan pertama hingga terakhir, termasuk saat waktu rapat hampir habis.", 2, "Tekanan waktu tidak mengubah patokan keputusan."],
  ["Pemimpin rapat menjelaskan bahwa ia belum memahami persoalan teknis dan meminta penjelasan ahli sebelum memberi pendapat.", 1, "Ia terbuka tentang batas kompetensinya agar keputusan tidak bertumpu pada dugaan."],
  ["Reporter internal mempertahankan temuan yang sudah teruji meski diminta mencabutnya dengan ancaman mutasi.", 0, "Keberanian moral terlihat saat ia bertahan pada bukti di tengah risiko pribadi."],
  ["Pengelola fasilitas memilih membuka aula untuk kelas warga alih-alih acara rekreasi staf pada jadwal yang sama sesuai mandat pelayanan.", 4, "Mandat pelayanan masyarakat menjadi prioritas ketika dua kepentingan bersaing."],
]);

const civic = "Bela Negara";
exercise(156, civic, "Nilai dasar bela negara apa yang paling menonjol?", [
  "Cinta tanah air", "Kesadaran berbangsa dan bernegara", "Kesetiaan kepada Pancasila sebagai ideologi negara", "Rela berkorban bagi bangsa dan negara", "Kemampuan awal bela negara",
], [
  ["Kelompok nelayan merawat pesisir karena memandang kelestarian tanah kelahirannya sebagai warisan bangsa.", 0, "Kepedulian terhadap wilayah dan alam Indonesia menjadi wujud rasa memiliki tanah air."],
  ["Pelajar melatih kebugaran dan ketahanan mental agar siap menjalankan tanggung jawab saat diperlukan.", 4, "Kesiapan jasmani dan mental merupakan bekal kemampuan awal."],
  ["Warga rela melepas waktu liburnya untuk membantu pemulihan sekolah di pulau lain tanpa menuntut imbalan.", 3, "Pengorbanan waktu dan kenyamanan pribadi menjadi ciri utama tindakan tersebut."],
  ["Anggota forum menolak usulan mengganti Pancasila dengan pandangan eksklusif kelompoknya sendiri.", 2, "Penolakan tersebut mempertahankan kedudukan Pancasila sebagai dasar kehidupan bersama."],
  ["Seorang pengusaha memenuhi kewajiban publiknya karena memahami hubungan antara hak warga dan pembiayaan negara.", 1, "Pemahaman mengenai hak dan kewajiban sebagai warga menunjukkan kesadaran bernegara."],
]);

exercise(161, civic, "Siapa yang paling sesuai menjalankan tugas itu dalam batas profesinya?", [
  "Penerjemah bahasa isyarat", "Pengelola arsip", "Penyiar radio komunitas", "Tenaga pendidik", "Pengelola logistik",
], [
  ["Kegiatan belajar anak terdampak bencana terhenti. Dibutuhkan rancangan pembelajaran sementara yang sesuai usia.", 3, "Perancangan kegiatan belajar merupakan peran profesional pendidik."],
  ["Rekap bantuan tidak mencatat jumlah barang yang masuk dan keluar sehingga beberapa lokasi menerima kiriman ganda.", 4, "Pencatatan arus barang dan distribusi merupakan bagian pengelolaan logistik."],
  ["Dokumen sejarah sebuah wilayah tercecer. Pemerintah memerlukan penataan berdasarkan asal dan riwayat dokumen.", 1, "Pengelola arsip memiliki peran menjaga konteks dan keterlacakan dokumen."],
  ["Pengumuman resmi telah tersedia dalam bentuk tertulis. Panitia ingin menjangkau pendengar setempat melalui siaran suara terjadwal.", 2, "Penyiar dapat meneruskan pesan terverifikasi melalui media suara lokal."],
  ["Dalam dialog publik, peserta Tuli meminta agar penjelasan lisan dialihkan langsung ke bahasa isyarat.", 0, "Penerjemahan bahasa isyarat menyediakan akses komunikasi sesuai permintaan peserta."],
]);

exercise(166, civic, "Apa tindakan yang paling tepat untuk menjaga ketahanan informasi masyarakat?", [
  "Membandingkan tanggal dan lokasi dengan pengumuman terbaru",
  "Meminta persetujuan sebelum menerbitkan identitas",
  "Memeriksa konteks pada rekaman utuh",
  "Menyampaikan koreksi pada kanal penyebaran semula",
  "Menerjemahkan pemberitahuan resmi ke bahasa yang dipahami warga",
], [
  ["Siaran terbaru sudah benar, tetapi sebagian masyarakat tidak memahami bahasa pengantarnya.", 4, "Pesan yang benar tetap tidak bermanfaat bila penerima tidak memahami isinya."],
  ["Seorang relawan baru menyadari telah meneruskan angka kebutuhan bantuan yang keliru ke tiga grup. Angka benar sudah dipastikan.", 3, "Koreksi perlu menjangkau penerima informasi keliru agar mereka dapat memperbarui tindakannya."],
  ["Penggalangan dukungan ingin menampilkan foto dan nama keluarga penerima yang belum dimintai izin.", 1, "Kemanfaatan kampanye tidak menghapus kebutuhan menghormati kendali keluarga atas identitas mereka."],
  ["Kutipan rapat berdurasi pendek terdengar bertentangan dengan kesimpulan rapat. Rekaman asli tersedia.", 2, "Kalimat sebelum dan sesudah kutipan membantu menguji apakah maknanya berubah saat dipotong."],
  ["Tangkapan layar pengumuman libur sekolah tanpa keterangan tahun kembali beredar di kota lain.", 0, "Dokumen asli bisa menyesatkan bila dipakai pada waktu atau wilayah berbeda."],
]);

exercise(171, civic, "Indikator hasil apa yang paling sesuai untuk menilai program tersebut?", [
  "Persentase warga yang mampu membedakan kabar terverifikasi dan rumor",
  "Lama terhentinya pelayanan dasar",
  "Proporsi kebutuhan daerah yang dapat dipenuhi pemasok setempat",
  "Persentase peserta yang mampu memperagakan keterampilan sesuai panduan",
  "Jumlah keluarga yang memperoleh informasi dalam bahasa pilihan mereka",
], [
  ["Program cadangan layanan administrasi bertujuan memperpendek waktu warga tidak dapat memperoleh dokumen penting.", 1, "Durasi gangguan langsung menunjukkan seberapa cepat layanan dapat tersedia kembali."],
  ["Daerah ingin mengurangi ketergantungan pada pasokan pangan dari luar melalui dukungan bagi petani sekitar.", 2, "Porsi pasokan setempat mengukur kontribusi petani terhadap kebutuhan wilayah."],
  ["Pelatihan kecakapan praktis menargetkan penguasaan tindakan oleh peserta, bukan sekadar kehadiran.", 3, "Peragaan mengukur kemampuan menerapkan pengetahuan."],
  ["Kampanye literasi digital bertujuan mengurangi kebiasaan memercayai informasi tanpa bukti.", 0, "Kemampuan membedakan mutu informasi lebih relevan daripada banyaknya peserta kampanye."],
  ["Program penerjemahan ingin memastikan masyarakat multibahasa terjangkau pengumuman dalam bahasa yang mereka pilih.", 4, "Cakupan penerima menurut pilihan bahasa menguji tujuan akses bahasa secara langsung."],
]);

exercise(176, civic, "Dimensi ketahanan nasional mana yang paling langsung perlu diperkuat?", [
  "Pangan", "Energi", "Sosial budaya", "Pendidikan", "Ekonomi rumah tangga",
], [
  ["Desa memiliki bahan makanan memadai tetapi pembangkit setempat sering terhenti karena pasokan bahan bakar tidak teratur.", 1, "Bagian yang terganggu adalah kesinambungan penyediaan tenaga listrik."],
  ["Gagal panen mengurangi ketersediaan bahan makanan pokok meski daya beli penduduk stabil.", 0, "Ketersediaan bahan makanan adalah dimensi pangan yang menjadi masalah utama."],
  ["Perselisihan antarkomunitas membuat tradisi saling membantu saat kerja bakti mulai hilang.", 2, "Melemahnya hubungan antarkomunitas mengganggu ikatan sosial dan tradisi gotong royong."],
  ["Anak usia sekolah kehilangan akses belajar karena tidak ada pengganti guru yang pindah.", 3, "Kekosongan pendidik memengaruhi kelangsungan proses belajar."],
  ["Barang kebutuhan tersedia tetapi banyak keluarga tidak mampu membelinya setelah kehilangan sumber pendapatan.", 4, "Kendala utama ialah daya beli keluarga meskipun persediaan mencukupi."],
]);

exercise(181, civic, "Apa langkah paling relevan agar pengabdian warga efektif dan bertanggung jawab?", [
  "Memadankan kompetensi relawan dengan tugas",
  "Menyatukan pendataan penerima bantuan",
  "Menetapkan giliran dengan waktu istirahat",
  "Membuka pencatatan sumbangan untuk diperiksa",
  "Menyepakati tujuan kerja dengan masyarakat penerima",
], [
  ["Ada banyak sukarelawan, tetapi pekerjaan penerjemahan diberikan kepada orang yang tidak menguasai bahasa tujuan.", 0, "Kesesuaian keterampilan mencegah kesalahan dan memanfaatkan tenaga secara tepat."],
  ["Relawan terus bertugas tanpa jeda sehingga mulai sering melakukan kekeliruan akibat kelelahan.", 2, "Pergiliran yang wajar menjaga kesiapan dan keberlanjutan pengabdian."],
  ["Donatur meminta kejelasan penggunaan dana. Rincian transaksi sudah ada tetapi hanya diketahui ketua.", 3, "Pemeriksaan catatan dana mendukung kepercayaan melalui pertanggungjawaban."],
  ["Dua organisasi memiliki daftar keluarga terpisah sehingga ada keluarga yang terlewat dan ada yang berulang kali dilayani.", 1, "Pemadanan daftar memperlihatkan tumpang tindih dan celah cakupan bantuan."],
  ["Sukarelawan ingin membangun taman, sedangkan warga meminta ruang baca. Anggaran hanya cukup untuk satu proyek.", 4, "Pengabdian perlu berangkat dari kebutuhan yang disepakati bersama penerima."],
]);

exercise(186, civic, "Perbaikan apa yang paling tepat agar solidaritas warga tetap sejalan dengan kepentingan bangsa?", [
  "Menjamin keikutsertaan secara sukarela", "Menyesuaikan tugas dengan kewenangan",
  "Membagi layanan berdasarkan kebutuhan", "Menghindari pelabelan terhadap kelompok asal",
  "Mengutamakan kelangsungan layanan pokok",
], [
  ["Panitia mengancam tidak memberikan surat pengantar bagi warga yang menolak sumbangan yang diumumkan sebagai sukarela.", 0, "Tekanan melalui layanan administrasi menghilangkan kebebasan untuk menyumbang."],
  ["Semua petugas loket diminta mengikuti kegiatan peringatan hingga warga yang membutuhkan layanan mendesak tidak terlayani.", 4, "Makna pengabdian menuntut agar fungsi utama pelayanan tetap berjalan selama acara."],
  ["Relawan yang ditugasi mendata justru ingin mengambil alih keputusan resmi penerbitan dokumen.", 1, "Kesediaan membantu tidak otomatis memberikan kewenangan pejabat penerbit."],
  ["Pengurus membatasi bantuan bagi warga yang memiliki hubungan keluarga dengannya, padahal kebutuhan telah dipetakan.", 2, "Pemetaan kebutuhan memberi dasar pembagian yang lebih adil daripada hubungan keluarga."],
  ["Setelah terjadi perselisihan antara dua orang, warga menuduh seluruh pendatang dari suatu pulau sebagai sumber masalah.", 3, "Menilai tindakan masing-masing orang mencegah prasangka kolektif yang merusak persatuan."],
]);

exercise(191, civic, "Program mana yang paling langsung membangun kemampuan yang masih kurang?", [
  "Pelatihan pemeriksaan sumber berita", "Pembiasaan kebugaran jasmani",
  "Latihan kerja sama lintas profesi", "Pembelajaran hak dan kewajiban warga",
  "Pelatihan komunikasi publik yang mudah dipahami",
], [
  ["Peserta menguasai materi tetapi pendengar gagal memahami penjelasan karena sarat istilah teknis.", 4, "Kemampuan menerjemahkan istilah teknis ke bahasa umum menjawab kebutuhan pendengar."],
  ["Kelompok pengabdian memiliki ahli dari berbagai bidang tetapi sering berebut tugas dan tidak saling memberi informasi.", 2, "Kerja sama lintas bidang memerlukan latihan pembagian peran dan komunikasi."],
  ["Peserta mengira setiap hak yang dinikmati berdiri sendiri tanpa tanggung jawab terhadap warga lain.", 3, "Pendidikan kewarganegaraan mengaitkan hak dengan kewajiban dan kepentingan bersama."],
  ["Kelompok pemuda sulit membedakan pernyataan lembaga dengan komentar anonim yang mengatasnamakan lembaga tersebut.", 0, "Pemeriksaan sumber mengajarkan cara menelusuri asal dan kewenangan pemberi keterangan."],
  ["Kegiatan lapangan ringan sering terhenti karena daya tahan fisik peserta kurang. Program ditujukan untuk meningkatkan kesiapan tubuh.", 1, "Pembiasaan aktivitas fisik yang sesuai kemampuan menunjang daya tahan."],
]);

exercise(196, civic, "Bentuk sumbangan apa yang paling sesuai dengan kebutuhan masyarakat itu?", [
  "Penyediaan waktu pendampingan", "Peminjaman sarana milik warga berdasarkan kesepakatan",
  "Alih keterampilan kepada warga lokal", "Penyampaian data kebutuhan yang akurat", "Pendanaan bersama untuk kebutuhan yang disepakati",
], [
  ["Desa memiliki tutor dan buku tetapi memerlukan ruang sementara selama perpustakaan diperbaiki. Balai milik koperasi sedang kosong.", 1, "Pemakaian ruang yang tersedia dapat menjembatani kekurangan fasilitas sementara."],
  ["Kelompok usaha ingin mampu merawat perangkatnya sendiri setelah tenaga ahli meninggalkan desa.", 2, "Pelatihan langsung menghasilkan kemandirian setelah pendamping pergi."],
  ["Program air bersih memiliki rancangan, lokasi, dan tenaga kerja. Masih ada kekurangan anggaran untuk membeli bahan.", 4, "Masalah yang tersisa ialah pembiayaan sehingga dukungan dana yang tercatat paling relevan."],
  ["Penyumbang menyediakan seluruh barang yang diperlukan tetapi belum tahu berapa keluarga yang membutuhkan setiap jenis barang.", 3, "Informasi jumlah dan jenis kebutuhan memandu penyesuaian kiriman."],
  ["Beberapa lansia sudah memiliki dokumen dan biaya transportasi tetapi memerlukan teman selama mengurus layanan.", 0, "Kesediaan mendampingi secara langsung memenuhi kebutuhan bantuan personal."],
]);

exercise(201, civic, "Dasar pertimbangan mana yang paling tepat untuk mengevaluasi usulan itu?", [
  "Dampak terhadap keselamatan warga", "Kesesuaian dengan kewenangan hukum", "Keberlanjutan setelah bantuan berakhir",
  "Kesetaraan layanan antarwilayah", "Kebenaran sumber informasi",
], [
  ["Lokasi kegiatan memiliki banyak ruang tetapi panitia menerima laporan bahwa bangunan berpotensi runtuh.", 0, "Risiko terhadap peserta harus ditimbang sebelum manfaat kapasitas ruang."],
  ["Relawan mengusulkan menerbitkan surat resmi atas nama instansi tanpa pernah memperoleh mandat.", 1, "Kewenangan menerbitkan dokumen bergantung pada mandat yang sah."],
  ["Usulan penghentian program hanya berlandaskan pesan anonim yang belum dikonfirmasi.", 4, "Keputusan memerlukan landasan informasi yang dapat diperiksa."],
  ["Dua wilayah dengan kebutuhan setara akan menerima layanan berbeda hanya karena satu lokasi lebih dekat dengan pusat pemerintahan.", 3, "Keadilan jangkauan perlu dinilai agar jarak tidak meminggirkan warga."],
  ["Semua biaya rutin sebuah proyek dibayar donor selama satu bulan. Belum ada rencana untuk bulan berikutnya.", 2, "Biaya pemeliharaan yang belum ditanggung mengancam kesinambungan manfaat."],
  ["Sekolah menerima alat yang hanya bisa dirawat teknisi dari luar daerah. Sponsor hanya menanggung kunjungan teknisi sampai akhir tahun.", 2, "Kemampuan pemeliharaan jangka panjang menentukan apakah alat tetap bisa dimanfaatkan."],
]);

const consensus = "Empat Konsensus Kebangsaan";
exercise(207, consensus, "Sila Pancasila mana yang secara paling khusus tercermin?", [
  "Ketuhanan Yang Maha Esa", "Kemanusiaan yang adil dan beradab", "Persatuan Indonesia",
  "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan",
  "Keadilan sosial bagi seluruh rakyat Indonesia",
], [
  ["Pimpinan menjamin setiap pegawai dapat beribadah sesuai agamanya tanpa paksaan mengikuti ibadah pihak lain.", 0, "Kebebasan beribadah dan penghormatan terhadap keyakinan merupakan penekanan sila pertama."],
  ["Perwakilan warga menimbang keberatan tiap kelompok sebelum menyepakati rancangan bersama melalui musyawarah.", 3, "Cara mengambil keputusan dengan menimbang pandangan melalui wakil warga merupakan inti sila keempat."],
  ["Alokasi anggaran diperbaiki agar warga berpendapatan rendah juga memperoleh manfaat pembangunan secara merata.", 4, "Pemerataan hasil pembangunan bagi seluruh lapisan masyarakat menjadi penekanan sila kelima."],
  ["Dua organisasi yang lama bersaing sepakat mendahulukan keutuhan bangsa di atas kepentingan organisasi.", 2, "Pilihan mempertahankan ikatan nasional menonjolkan sila ketiga."],
  ["Petugas menolak mempermalukan seseorang di muka umum karena setiap manusia memiliki martabat yang harus dihormati.", 1, "Penghormatan atas martabat manusia adalah inti sila kedua."],
]);

exercise(212, consensus, "Lembaga mana yang berwenang menurut UUD NRI Tahun 1945?", [
  "Mahkamah Agung", "Mahkamah Konstitusi", "Komisi Yudisial", "Badan Pemeriksa Keuangan", "Majelis Permusyawaratan Rakyat",
], [
  ["Sebuah organisasi mengajukan pengujian undang-undang karena menilai norma di dalamnya bertentangan dengan UUD.", 1, "Pasal 24C ayat (1) menempatkan pengujian undang-undang terhadap UUD pada Mahkamah Konstitusi."],
  ["Negara memerlukan pemeriksaan yang bebas dan mandiri atas pengelolaan dan tanggung jawab keuangan negara.", 3, "Pasal 23E ayat (1) memberikan tugas pemeriksaan tersebut kepada BPK."],
  ["Dalam proses pengisian jabatan hakim agung, dibutuhkan lembaga yang mengusulkan calon kepada DPR.", 2, "Pasal 24A ayat (3) mengatur usulan oleh Komisi Yudisial sebelum persetujuan DPR."],
  ["Warga mempersoalkan peraturan di bawah undang-undang yang dianggap bertentangan dengan undang-undang. Mereka menempuh pengujian yudisial.", 0, "Menurut Pasal 24A ayat (1), tingkat peraturan yang diuji menentukan kewenangan Mahkamah Agung."],
  ["Usul perubahan pasal UUD telah memenuhi syarat. Agenda berikutnya adalah mengambil keputusan untuk mengubah pasal tersebut.", 4, "Pasal 3 ayat (1) menetapkan kewenangan perubahan dan penetapan UUD pada MPR."],
]);

exercise(217, consensus, "Prinsip ketatanegaraan apa yang paling langsung ditunjukkan?", [
  "Negara hukum", "Kedaulatan rakyat", "Bentuk negara kesatuan",
  "Otonomi daerah", "Penghormatan terhadap kekhususan daerah",
], [
  ["Peraturan daerah dibuat untuk mengurus urusan yang diserahkan kepada pemerintah kabupaten dalam kerangka undang-undang.", 3, "Pasal 18 mengakui kewenangan daerah mengatur urusan dalam ruang otonominya."],
  ["Penguasa tidak boleh mengesampingkan ketentuan yang berlaku hanya karena memiliki kedudukan tinggi.", 0, "Menurut Pasal 1 ayat (3), kekuasaan dijalankan dalam batas hukum."],
  ["Kewenangan pemerintahan tersebar di provinsi dan kabupaten, tetapi tidak ada negara berdaulat tersendiri di setiap provinsi.", 2, "Pasal 1 ayat (1) menetapkan bentuk kesatuan. Pembagian urusan tidak membagi kedaulatan negara."],
  ["Warga memilih wakilnya agar penyelenggaraan kekuasaan mendapat mandat dari rakyat sesuai konstitusi.", 1, "Pasal 1 ayat (2) menempatkan kedaulatan di tangan rakyat dan pelaksanaannya menurut UUD."],
  ["Suatu daerah memiliki susunan pemerintahan yang diatur secara istimewa oleh undang-undang sesuai karakter sejarahnya.", 4, "Pasal 18B ayat (1) memungkinkan pengakuan satuan daerah yang bersifat khusus atau istimewa."],
]);

exercise(222, consensus, "Landasan konstitusional mana yang paling spesifik untuk kasus ini?", [
  "Pasal 27 ayat (1)", "Pasal 28F", "Pasal 29 ayat (2)", "Pasal 31 ayat (1)", "Pasal 32 ayat (2)",
], [
  ["Peneliti menelaah pengakuan konstitusi terhadap bahasa daerah sebagai kekayaan budaya nasional yang harus dipelihara negara.", 4, "Pasal 32 ayat (2) secara khusus membahas penghormatan dan pemeliharaan bahasa daerah."],
  ["Seorang warga mempertanyakan kesempatan memperoleh pendidikan sebagai hak setiap warga negara.", 3, "Jaminan hak pendidikan bagi warga negara termuat di awal Pasal 31."],
  ["Pengelola pusat informasi menelaah hak setiap orang untuk berkomunikasi serta mencari dan memperoleh informasi.", 1, "Pasal 28F berkaitan langsung dengan komunikasi dan informasi."],
  ["Penduduk meminta jaminan negara untuk memeluk agama dan beribadah menurut agama dan kepercayaannya.", 2, "Pasal 29 ayat (2) merumuskan jaminan negara bagi penduduk dalam menjalankan agama dan ibadah."],
  ["Diskusi membahas persamaan kedudukan seluruh warga negara sekaligus dalam hukum dan pemerintahan serta kewajiban menjunjung keduanya.", 0, "Persamaan kedudukan warga dan kewajiban menjunjung hukum serta pemerintahan dirangkaikan dalam Pasal 27 ayat (1)."],
]);

exercise(227, consensus, "Konsep mana yang paling tepat dikaitkan dengan uraian tersebut?", [
  "Pancasila", "UUD NRI Tahun 1945", "NKRI", "Bhinneka Tunggal Ika", "Bahasa Indonesia",
], [
  ["Sebuah sekolah mencari semboyan negara yang merangkum kesatuan masyarakat meski asal budaya dan bahasa ibunya berbeda.", 3, "Bhinneka Tunggal Ika menyatakan persatuan dalam keberagaman dan melekat pada lambang negara."],
  ["Peserta orientasi diminta mengenali landasan ideologis negara yang kelima silanya menjadi rujukan nilai kehidupan bersama.", 0, "Pancasila berkedudukan sebagai dasar dan ideologi negara."],
  ["Tim hukum memerlukan hukum dasar tertulis yang mengatur hubungan lembaga negara serta jaminan hak konstitusional.", 1, "UUD memuat kerangka kewenangan lembaga dan jaminan hak dalam bentuk ketentuan konstitusional."],
  ["Peserta dari berbagai pulau mencari sarana komunikasi bersama yang ditetapkan sebagai bahasa negara dalam Pasal 36.", 4, "Bahasa Indonesia berfungsi sebagai bahasa negara sekaligus jembatan komunikasi antardaerah."],
  ["Seorang peserta diminta menyebut istilah yang merangkum bentuk kesatuan Indonesia dengan susunan republik.", 2, "NKRI merupakan singkatan Negara Kesatuan Republik Indonesia."],
]);

exercise(232, consensus, "Perbaikan mana yang paling sesuai dengan semangat Bhinneka Tunggal Ika dalam situasi ini?", [
  "Menyiapkan ruang tampil bagi tradisi yang beragam dalam satu acara",
  "Memberi bahan pembelajaran pembanding dari beberapa budaya",
  "Menyediakan waktu ibadah yang menghormati perbedaan",
  "Menetapkan kesempatan keanggotaan tanpa syarat asal suku",
  "Membentuk kelompok kerja campuran dengan tujuan bersama",
], [
  ["Sebuah klub pengabdian sudah mengadakan kegiatan lintas budaya tetapi persyaratan masuknya membatasi pelamar pada satu suku.", 3, "Membuka keanggotaan mengatasi penghalang yang muncul sejak tahap pendaftaran."],
  ["Buku pelajaran menggambarkan satu tradisi pernikahan seolah-olah berlaku untuk seluruh keluarga Indonesia.", 1, "Contoh pembanding mencegah satu tradisi diperlakukan sebagai gambaran semua budaya."],
  ["Peserta kemah berasal dari banyak daerah, tetapi sepanjang kegiatan mereka hanya mengerjakan proyek terpisah menurut daerah asal.", 4, "Kerja lintas kelompok memungkinkan peserta mengalami persatuan dalam kegiatan nyata."],
  ["Festival mengundang semua komunitas tetapi hanya memberi kesempatan pentas kepada komunitas terbesar.", 0, "Keragaman baru tercermin dalam panggung bersama ketika ada kesempatan tampil bagi beragam tradisi."],
  ["Jadwal kegiatan bersama mengakomodasi ibadah satu kelompok saja sehingga kelompok lain harus melewatkan sesi penting.", 2, "Penyesuaian jadwal memungkinkan warga beribadah sekaligus mengikuti kegiatan bersama."],
]);

exercise(237, consensus, "Kewenangan atau fungsi DPR mana yang paling relevan?", [
  "Fungsi legislasi", "Fungsi anggaran", "Fungsi pengawasan", "Pemberian pertimbangan untuk amnesti dan abolisi", "Persetujuan calon hakim agung",
], [
  ["Pemerintah menyampaikan rancangan APBN. DPR menelaah besarnya alokasi untuk tiap kebutuhan negara.", 1, "Penilaian rencana penerimaan dan belanja merupakan pekerjaan substantif fungsi anggaran."],
  ["Setelah suatu program berjalan, komisi meminta penjelasan menteri tentang ketidaksesuaian pelaksanaan dengan sasaran kebijakan.", 2, "Permintaan penjelasan menyangkut pemeriksaan pelaksanaan kebijakan, inti fungsi pengawasan."],
  ["Presiden akan memberikan abolisi dan membutuhkan masukan konstitusional lembaga perwakilan.", 3, "Pasal 14 ayat (2) mensyaratkan perhatian pada pertimbangan DPR dalam amnesti dan abolisi."],
  ["DPR membahas rumusan pasal rancangan undang-undang pendidikan bersama Presiden untuk memperoleh persetujuan bersama.", 0, "Pembentukan norma undang-undang adalah pelaksanaan fungsi legislasi."],
  ["Komisi Yudisial sudah mengajukan nama untuk mengisi jabatan hakim agung. Tahap di DPR dilakukan sebelum penetapan oleh Presiden.", 4, "Pasal 24A ayat (3) membedakan pengusulan oleh KY, persetujuan DPR, dan penetapan oleh Presiden."],
]);

exercise(242, consensus, "Asas mana yang paling langsung dijaga dalam pelaksanaan pemilu itu?", [
  "Langsung", "Umum", "Bebas", "Rahasia", "Adil",
], [
  ["Pemilih menentukan sendiri pilihannya tanpa perantara yang menggantikan kehendaknya.", 0, "Asas langsung menyangkut pemberian suara oleh pemilih sendiri."],
  ["Penataan bilik menjamin orang lain tidak mengetahui pilihan yang dibuat pemilih.", 3, "Kerahasiaan melindungi isi pilihan dari pengetahuan pihak lain."],
  ["Pengawas menolak tekanan pihak yang memaksa warga memilih calon tertentu.", 2, "Kebebasan berkaitan dengan kehendak pemilih tanpa paksaan."],
  ["Semua warga yang memenuhi syarat dapat ikut memilih tanpa pengecualian berdasarkan suku atau profesi.", 1, "Asas umum menekankan luasnya kesempatan bagi warga yang memenuhi syarat."],
  ["Penyelenggara menyediakan kesempatan yang setara bagi setiap peserta untuk menggunakan fasilitas kampanye bersama.", 4, "Kesetaraan perlakuan antarpeserta merupakan unsur keadilan."],
  ["Pemberi kerja dilarang mengancam pengurangan jam kerja agar pegawai mendukung pilihannya.", 2, "Ancaman ekonomi membatasi kebebasan membentuk pilihan."],
]);

const language = "Bahasa Indonesia";
exercise(248, language, "Kata penghubung mana yang paling tepat untuk mengisi rumpang?", [
  "sehingga", "meskipun", "karena", "agar", "sebelum",
], [
  ["Kantor menyediakan panduan audio ... pemohon dapat memahami petunjuk tanpa membaca. Hubungan yang ingin ditonjolkan ialah tujuan.", 3, "Kata agar menandai hasil yang diharapkan dari penyediaan panduan."],
  ["Pelayanan tetap berlangsung ... hujan deras menghambat perjalanan petugas. Kalimat menekankan keadaan yang tidak menghalangi hasil.", 1, "Meskipun memperkenalkan hambatan yang ternyata tidak menghentikan pelayanan."],
  ["Mesin pencetak rusak ... lima kartu gagal dicetak. Penulis hendak menunjukkan akibat.", 0, "Kegagalan mencetak adalah akibat kerusakan mesin sehingga penghubung hasil diperlukan."],
  ["Petugas wajib mencocokkan nama ... menyerahkan kartu. Pemeriksaan harus terjadi lebih dahulu.", 4, "Sebelum menempatkan pencocokan nama lebih awal daripada penyerahan kartu."],
  ["Rapat dipindahkan ... aula lama sedang direnovasi. Bagian kedua menjelaskan alasan perpindahan.", 2, "Karena memperkenalkan penyebab rapat berpindah."],
]);

exercise(253, language, "Hubungan makna apa yang paling menonjol antara kedua kalimat tersebut?", [
  "Pertentangan", "Perincian", "Akibat", "Urutan waktu", "Pemberian contoh",
], [
  ["Pendaftaran bisa ditempuh dengan berbagai cara. Misalnya, warga dapat mengirim formulir melalui pos.", 4, "Pengiriman melalui pos adalah satu contoh dari beberapa cara yang mungkin."],
  ["Jadwal telah diumumkan sebulan lalu. Namun, banyak peserta belum mengetahuinya.", 0, "Kata namun menandai kenyataan yang berlawanan dengan harapan setelah pengumuman."],
  ["Panitia menerima tiga jenis berkas. Ketiganya ialah surat tugas, daftar hadir, dan laporan kegiatan.", 1, "Kalimat kedua menyebut seluruh anggota kelompok yang diperkenalkan dalam kalimat pertama."],
  ["Saluran air di depan kantor tersumbat. Akibatnya, halaman tergenang saat hujan.", 2, "Genangan dipaparkan sebagai dampak saluran yang tersumbat."],
  ["Tim menyelesaikan kunjungan lapangan pada pagi hari. Sesudah itu, mereka menyusun laporan di kantor.", 3, "Sesudah itu mengurutkan dua kegiatan berdasarkan waktu pelaksanaan."],
]);

exercise(258, language, "Perbaikan mana yang tepat untuk bagian yang bermasalah?", [
  "Menghapus kata para", "Mengganti di tulis dengan ditulis", "Mengganti dikantor dengan di kantor",
  "Menghapus kata agar", "Mengganti merubah dengan mengubah",
], [
  ["Kalimat draf berbunyi ‘Semua berkas diperiksa dikantor pusat.’", 2, "Kata di menunjukkan tempat sehingga ditulis terpisah dari kantor."],
  ["Kalimat draf berbunyi ‘Para peserta-peserta telah duduk dengan tertib.’", 0, "Kata ulang sudah menandai jamak sehingga penanda jamak lain tidak diperlukan."],
  ["Kalimat draf berbunyi ‘Nama lengkap harus di tulis dengan huruf kapital.’", 1, "Bentuk pasif ditulis menggunakan awalan di- yang melekat pada kata kerja."],
  ["Kalimat draf berbunyi ‘Tim merubah jadwal setelah menerima masukan.’", 4, "Kata dasarnya ubah sehingga bentuk berawalan meng- ialah mengubah."],
  ["Kalimat draf berbunyi ‘Kami menambah loket agar supaya antrean berkurang.’", 3, "Agar dan supaya sama-sama menandai tujuan. Cukup gunakan salah satunya."],
]);

exercise(263, language, "Apa tujuan utama penulis?", [
  "Menyampaikan perubahan kebijakan", "Mengajak pembaca berpartisipasi",
  "Menjelaskan langkah kerja", "Menilai hasil kegiatan", "Meminta penjelasan",
], [
  ["‘Bagaimana status usulan yang kami kirim bulan lalu? Mohon informasi mengenai tahap pemeriksaannya.’", 4, "Penulis meminta keterangan tentang perkembangan usulan."],
  ["‘Mulai awal tahun, masa peminjaman buku menjadi dua minggu. Sebelumnya setiap anggota mendapat waktu satu minggu.’", 0, "Perbandingan ketentuan lama dan baru menginformasikan perubahan aturan."],
  ["‘Pilih layanan yang dibutuhkan, isi data pemohon, lalu simpan tanda terima yang muncul.’", 2, "Rangkaian kata kerja perintah disusun sebagai petunjuk melakukan proses."],
  ["‘Mari ikut membersihkan taman kota pada Minggu pagi. Ajak pula keluarga dan sahabat Anda.’", 1, "Kata mari dan ajak menunjukkan tujuan mendorong keterlibatan pembaca."],
  ["‘Kelas sore berhasil menambah jumlah pengunjung. Sayangnya, kehadiran peserta belum konsisten sehingga metode pendampingan perlu ditinjau.’", 3, "Penulis menimbang keberhasilan sekaligus kekurangan program."],
]);

exercise(268, language, "Bagian mana yang dirujuk oleh ungkapan ‘hal itu’?", [
  "Perpanjangan jam layanan", "Penambahan petugas", "Penghapusan biaya",
  "Perpindahan lokasi", "Pemberlakuan pendaftaran daring",
], [
  ["‘Warga tidak lagi membayar untuk memperoleh kartu anggota. Hal itu meringankan beban keluarga yang mendaftar bersama.’", 2, "Hal yang meringankan beban adalah hilangnya kewajiban membayar."],
  ["‘Loket kini tetap buka sampai malam. Hal itu memudahkan warga yang bekerja pada siang hari.’", 0, "Ungkapan tersebut mengacu pada bertambahnya waktu operasional loket."],
  ["‘Sejak Senin, reservasi wajib dilakukan melalui situs lembaga. Hal itu mengurangi kebutuhan formulir kertas.’", 4, "Penggunaan situs untuk reservasi merupakan peristiwa yang dirujuk."],
  ["‘Unit perizinan kini menempati gedung di dekat terminal. Hal itu memperpendek perjalanan warga dari stasiun bus.’", 3, "Perubahan tempat kantor menjelaskan mengapa jarak perjalanan berkurang."],
  ["‘Dua pegawai baru mulai bertugas mendampingi tiga pegawai lama. Hal itu memungkinkan dua loket beroperasi bersamaan.’", 1, "Bertambahnya jumlah petugas memungkinkan pembagian kerja ke dua loket."],
]);

exercise(273, language, "Bagaimana status informasi pada kalimat kedua terhadap kalimat pertama?", [
  "Contoh konkret", "Saran perbaikan", "Sebab yang dinyatakan secara eksplisit",
  "Perbandingan dengan keadaan sebelumnya", "Perkiraan masa mendatang",
], [
  ["‘Tahun ini desa memiliki delapan ruang belajar. Tahun lalu jumlahnya hanya lima.’", 3, "Data tahun lalu menjadi pembanding bagi keadaan sekarang."],
  ["‘Jumlah pendaftar meningkat sejak Januari. Jika tren berlanjut, ruang tunggu diperkirakan penuh pada Juli.’", 4, "Kata jika dan diperkirakan menunjukkan prediksi bersyarat."],
  ["‘Waktu tunggu masih terlalu panjang. Sebaiknya pengelola membuka loket tambahan pada jam sibuk.’", 1, "Kata sebaiknya memperkenalkan rekomendasi untuk memperbaiki keadaan."],
  ["‘Beberapa fasilitas dapat digunakan tanpa biaya. Salah satunya ialah ruang baca anak.’", 0, "Ruang baca adalah contoh khusus dari fasilitas gratis."],
  ["‘Kegiatan ditunda satu hari. Penyebabnya adalah keterlambatan pengiriman bahan.’", 2, "Kalimat kedua menyatakan alasan penundaan secara langsung."],
]);

exercise(278, language, "Apa makna bagian yang diapit tanda petik dalam konteks tersebut?", [
  "Sumber pengetahuan yang sangat kaya", "Orang yang menjadi andalan", "Pokok persoalan",
  "Perubahan arah yang penting", "Jalan keluar sementara",
], [
  ['Koleksi langka perpustakaan itu merupakan “tambang ilmu” bagi peneliti sejarah.', 0, "Ungkapan tambang ilmu mengibaratkan koleksi sebagai sumber pengetahuan yang dapat terus digali."],
  ['Penyediaan tenda menjadi “jembatan sementara” sampai gedung baru dapat digunakan.', 4, "Batas waktu sampai gedung tersedia menandakan tindakan sementara."],
  ['Penggunaan sistem terpadu menjadi “titik balik” setelah bertahun-tahun layanan terus memburuk.', 3, "Titik balik menandai perubahan arah perkembangan layanan."],
  ['Pimpinan meminta tim menemukan “akar masalah” sebelum membeli peralatan baru.', 2, "Akar masalah berarti persoalan mendasar yang perlu ditemukan sebelum memilih solusi."],
  ['Dalam penyelesaian sengketa itu, juru bahasa menjadi “tumpuan” tim perunding.', 1, "Tumpuan digunakan secara kiasan untuk pihak yang diandalkan."],
]);

exercise(283, language, "Data tambahan mana yang paling dibutuhkan untuk menguji klaim itu?", [
  "Jumlah seluruh pemohon yang menjadi dasar persentase",
  "Catatan waktu masuk dan selesai setiap permohonan",
  "Biaya operasional sebelum dan sesudah perubahan",
  "Persebaran responden menurut wilayah",
  "Jumlah berkas yang harus diperbaiki pada kedua periode",
], [
  ["‘Layanan baru mempercepat penyelesaian setiap permohonan.’ Laporan baru mencantumkan jam buka loket pada dua periode.", 1, "Kecepatan penyelesaian diukur melalui selang waktu per permohonan, yang berbeda dari jam buka."],
  ["‘Aplikasi mengurangi pengeluaran kantor.’ Penulis hanya menyebut berkurangnya penggunaan kertas.", 2, "Penghematan kertas belum tentu menurunkan total biaya jika ada beban operasional baru."],
  ["‘Survei ini menjangkau seluruh kecamatan.’ Laporan hanya menyebut jumlah responden secara keseluruhan.", 3, "Total responden belum mengungkap apakah semua kecamatan terwakili."],
  ["‘Sebanyak 80% pemohon sudah dilayani.’ Laporan hanya mencatat bahwa 160 pemohon selesai dilayani.", 0, "Untuk memeriksa persentase, jumlah yang selesai harus dibandingkan dengan jumlah seluruh pemohon."],
  ["‘Setelah panduan diperbarui, jumlah berkas yang dikembalikan untuk revisi menurun.’ Belum ada angka pembanding.", 4, "Perubahan jumlah revisi perlu diperiksa dengan data revisi lama dan baru."],
]);

exercise(288, language, "Simpulan mana yang pasti sesuai dengan informasi tersebut?", [
  "Sebagian layanan tetap tersedia secara daring",
  "Jadwal layanan hari Sabtu belum diputuskan",
  "Pendaftaran dan pengambilan dokumen berlangsung di tempat berbeda",
  "Pemohon lama tidak perlu mendaftar ulang",
  "Pemeriksaan dokumen dilakukan setelah pendaftaran ditutup",
], [
  ["‘Warga mendaftarkan diri di balai desa. Surat yang telah selesai harus diambil di kantor kecamatan.’", 2, "Balai desa dan kantor kecamatan disebut sebagai dua lokasi untuk dua tahap layanan."],
  ["‘Panitia baru menentukan jam layanan Senin hingga Jumat. Usulan pembukaan loket pada Sabtu masih dibahas.’", 1, "Status usulan masih dalam pembahasan sehingga belum ada keputusan untuk Sabtu."],
  ["‘Loket tatap muka ditutup selama renovasi. Permintaan salinan dokumen masih bisa dikirim melalui aplikasi.’", 0, "Permintaan salinan adalah satu layanan yang tetap bisa diakses secara daring."],
  ["‘Masa pendaftaran berakhir pada Kamis. Pemeriksaan berkas baru dimulai Jumat pagi.’", 4, "Jumat terjadi setelah penutupan pada Kamis sehingga pemeriksaan merupakan tahap berikutnya."],
  ["‘Data peserta tahun lalu otomatis berlaku untuk tahun ini. Formulir hanya perlu diisi oleh peserta baru.’", 3, "Keberlakuan otomatis data lama dan pembatasan pengisian formulir meniadakan kebutuhan mendaftar ulang."],
]);

exercise(293, language, "Apa kelemahan utama penalaran dalam simpulan penulis?", [
  "Menggeneralisasi dari sampel terbatas",
  "Menganggap urutan waktu sebagai bukti sebab akibat",
  "Menyamakan rencana dengan hasil",
  "Mengabaikan perubahan jumlah pembanding",
  "Menganggap ketiadaan laporan sebagai bukti ketiadaan masalah",
], [
  ["‘Tiga pengunjung pertama menyukai ruang baru. Berarti seluruh warga kota puas dengan rancangan itu.’", 0, "Pendapat tiga pengunjung belum mewakili seluruh penduduk kota."],
  ["‘Setelah warna dinding diubah, jumlah peminjam bertambah. Jadi, perubahan warna pasti penyebab kenaikan tersebut.’", 1, "Peristiwa yang mendahului kenaikan belum tentu menjadi penyebabnya. Faktor lain belum diuji."],
  ["‘Tidak ada keluhan resmi yang masuk. Ini membuktikan tidak pernah ada kendala layanan.’", 4, "Kendala mungkin terjadi tanpa dilaporkan sehingga arsip keluhan tidak cukup sebagai bukti mutlak."],
  ["‘Tahun depan lembaga menargetkan seribu penerima. Dengan demikian, lembaga telah membantu seribu orang.’", 2, "Target masa depan belum menunjukkan jumlah penerima aktual."],
  ["‘Pelamar yang lolos naik dari 20 menjadi 30. Persentase kelulusan tentu meningkat meski jumlah pelamar naik dari 100 menjadi 300.’", 3, "Proporsi justru berubah dari 20% menjadi 10% karena jumlah pelamar bertambah lebih cepat."],
  ["‘Satu kelas di kota itu berhasil menjalankan kelas daring. Artinya, semua sekolah di provinsi tersebut sudah siap.’", 0, "Satu kelas tidak menggambarkan keragaman sarana dan kesiapan seluruh sekolah."],
  ["‘Sejak spanduk baru dipasang, kunjungan perpustakaan turun. Pasti spanduk itulah penyebabnya.’", 1, "Kebersamaan waktu belum menyingkirkan penjelasan lain atas penurunan kunjungan."],
  ["‘Lima pusat pelatihan tercantum dalam usulan pembangunan. Karena itu, lima pusat tersebut sudah beroperasi.’", 2, "Usulan tidak membuktikan pembangunan sudah selesai atau layanan sudah dibuka."],
]);
