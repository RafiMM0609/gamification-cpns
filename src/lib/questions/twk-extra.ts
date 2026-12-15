import { TWK_EXPANSION } from "./twk-expansion";
import type { Question } from "./types";

export const TWK_EXTRA: Question[] = [
  {
    id: "twk-16",
    category: "TWK",
    subtopic: "Empat Konsensus Kebangsaan",
    sourceTag: "UUD 1945 Ps. 24A",
    prompt:
      "Berdasarkan Pasal 24A ayat (1) UUD NRI Tahun 1945, kewenangan menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang dimiliki oleh...",
    options: [
      { id: "a", text: "Mahkamah Konstitusi (MK)", correct: false },
      { id: "b", text: "Mahkamah Agung (MA)", correct: true },
      { id: "c", text: "Komisi Yudisial (KY)", correct: false },
      { id: "d", text: "Dewan Perwakilan Rakyat (DPR)", correct: false },
      { id: "e", text: "Presiden selaku kepala pemerintahan", correct: false },
    ],
    explanation:
      "Pasal 24A ayat (1) UUD 1945 menegaskan MA berwenang mengadili pada tingkat kasasi dan menguji peraturan perundang-undangan di bawah UU terhadap UU.",
  },
  {
    id: "twk-17",
    category: "TWK",
    subtopic: "Empat Konsensus Kebangsaan",
    sourceTag: "UUD 1945 Ps. 7",
    prompt:
      "Sesuai Pasal 7 UUD NRI Tahun 1945 hasil amandemen, Presiden dan Wakil Presiden memegang jabatan selama lima tahun dan sesudahnya dapat dipilih kembali dalam jabatan yang sama hanya untuk...",
    options: [
      { id: "a", text: "Satu kali masa jabatan", correct: true },
      { id: "b", text: "Dua kali masa jabatan", correct: false },
      { id: "c", text: "Tiga kali masa jabatan", correct: false },
      { id: "d", text: "Tanpa batas selama dipilih rakyat", correct: false },
      { id: "e", text: "Satu kali masa jabatan dengan persetujuan MPR", correct: false },
    ],
    explanation:
      "Pasal 7 UUD 1945 (Amandemen I) membatasi masa jabatan Presiden dan Wakil Presiden maksimal dua periode (5 tahun + dapat dipilih kembali hanya untuk 1 kali masa jabatan).",
  },
  {
    id: "twk-18",
    category: "TWK",
    subtopic: "Empat Konsensus Kebangsaan",
    sourceTag: "UUD 1945 Ps. 22D",
    prompt:
      "Dewan Perwakilan Daerah (DPD) menurut Pasal 22D ayat (1) UUD 1945 dapat mengajukan rancangan undang-undang kepada DPR yang berkaitan dengan...",
    options: [
      { id: "a", text: "Pertahanan dan keamanan nasional", correct: false },
      { id: "b", text: "Kebijakan moneter dan fiskal nasional", correct: false },
      { id: "c", text: "Otonomi daerah, hubungan pusat dan daerah, serta perimbangan keuangan pusat dan daerah", correct: true },
      { id: "d", text: "Pengangkatan duta besar dan konsul", correct: false },
      { id: "e", text: "Pembubaran partai politik", correct: false },
    ],
    explanation:
      "Pasal 22D ayat (1) membatasi kewenangan pengajuan RUU oleh DPD pada isu kedaerahan: otonomi daerah, hubungan pusat-daerah, pemekaran/penggabungan daerah, pengelolaan SDA, dan perimbangan keuangan pusat-daerah.",
  },
  {
    id: "twk-19",
    category: "TWK",
    subtopic: "Empat Konsensus Kebangsaan",
    sourceTag: "UUD 1945 Ps. 31",
    prompt:
      "Pasal 31 ayat (4) UUD NRI Tahun 1945 mengamanatkan negara memprioritaskan anggaran pendidikan dalam APBN dan APBD sekurang-kurangnya sebesar...",
    options: [
      { id: "a", text: "10%", correct: false },
      { id: "b", text: "15%", correct: false },
      { id: "c", text: "20%", correct: true },
      { id: "d", text: "25%", correct: false },
      { id: "e", text: "30%", correct: false },
    ],
    explanation:
      "Pasal 31 ayat (4) UUD 1945 menetapkan mandatory spending pendidikan minimal 20% dari APBN dan APBD untuk memenuhi kebutuhan penyelenggaraan pendidikan nasional.",
  },
  {
    id: "twk-20",
    category: "TWK",
    subtopic: "Empat Konsensus Kebangsaan",
    sourceTag: "UUD 1945 Ps. 33",
    prompt:
      "Cabang-cabang produksi yang penting bagi negara dan yang menguasai hajat hidup orang banyak dikuasai oleh negara. Ketentuan tersebut tercantum dalam UUD 1945 Pasal...",
    options: [
      { id: "a", text: "Pasal 28H ayat (1)", correct: false },
      { id: "b", text: "Pasal 32 ayat (1)", correct: false },
      { id: "c", text: "Pasal 33 ayat (2)", correct: true },
      { id: "d", text: "Pasal 34 ayat (1)", correct: false },
      { id: "e", text: "Pasal 35", correct: false },
    ],
    explanation:
      "Pasal 33 ayat (2) UUD 1945 mengatur penguasaan negara atas cabang produksi penting yang menguasai hajat hidup orang banyak, sedangkan ayat (3) mengenai bumi, air, dan kekayaan alam.",
  },
  {
    id: "twk-21",
    category: "TWK",
    subtopic: "Empat Konsensus Kebangsaan",
    sourceTag: "UUD 1945 Ps. 2",
    prompt:
      "Setelah Amandemen ke-4 UUD 1945, keanggotaan Majelis Permusyawaratan Rakyat (MPR) terdiri atas...",
    options: [
      { id: "a", text: "Anggota DPR, utusan daerah, dan utusan golongan", correct: false },
      { id: "b", text: "Anggota DPR dan anggota DPD yang dipilih melalui pemilihan umum", correct: true },
      { id: "c", text: "Anggota DPR, DPD, dan perwakilan TNI/Polri", correct: false },
      { id: "d", text: "Anggota DPR dan para gubernur seluruh provinsi", correct: false },
      { id: "e", text: "Anggota DPD dan perwakilan partai politik pemenang pemilu", correct: false },
    ],
    explanation:
      "Pasal 2 ayat (1) UUD 1945 hasil amandemen menegaskan MPR terdiri atas anggota DPR dan anggota DPD yang seluruhnya dipilih melalui pemilihan umum.",
  },
  {
    id: "twk-22",
    category: "TWK",
    subtopic: "Empat Konsensus Kebangsaan",
    sourceTag: "Sejarah Pancasila",
    prompt:
      "Tanggal 1 Juni diperingati sebagai Hari Lahir Pancasila karena pada tanggal tersebut tahun 1945...",
    options: [
      { id: "a", text: "PPKI mengesahkan UUD 1945 secara resmi", correct: false },
      { id: "b", text: "Piagam Jakarta ditandatangani oleh Panitia Sembilan", correct: false },
      { id: "c", text: "Ir. Soekarno menyampaikan pidato gagasan dasar negara 'Pancasila' dalam sidang BPUPKI", correct: true },
      { id: "d", text: "Proklamasi Kemerdekaan Indonesia dibacakan di Jakarta", correct: false },
      { id: "e", text: "Dekrit Presiden untuk kembali ke UUD 1945 dikeluarkan", correct: false },
    ],
    explanation:
      "Pada sidang BPUPKI I tanggal 1 Juni 1945, Ir. Soekarno untuk pertama kalinya mengemukakan istilah 'Pancasila' sebagai nama lima dasar negara Indonesia merdeka.",
  },
  {
    id: "twk-23",
    category: "TWK",
    subtopic: "Empat Konsensus Kebangsaan",
    sourceTag: "Nilai Pancasila",
    prompt:
      "Mengembangkan sikap saling mencintai sesama manusia, tidak semena-mena terhadap orang lain, dan menjunjung tinggi nilai kemanusiaan merupakan pengamalan Pancasila sila ke-...",
    options: [
      { id: "a", text: "Pertama", correct: false },
      { id: "b", text: "Kedua", correct: true },
      { id: "c", text: "Ketiga", correct: false },
      { id: "d", text: "Keempat", correct: false },
      { id: "e", text: "Kelima", correct: false },
    ],
    explanation:
      "Menghormati martabat manusia, bertenggang rasa, dan tidak semena-mena terhadap sesama merupakan butir utama Sila ke-2: Kemanusiaan yang Adil dan Beradab.",
  },
  {
    id: "twk-24",
    category: "TWK",
    subtopic: "Empat Konsensus Kebangsaan",
    sourceTag: "Ideologi Terbuka",
    prompt:
      "Pancasila disebut sebagai ideologi terbuka karena nilai-nilai dasarnya bersifat tetap, sedangkan penjabarannya dalam nilai instrumental dan praksis dapat...",
    options: [
      { id: "a", text: "Mengubah sila-sila Pancasila sesuai tren politik global", correct: false },
      { id: "b", text: "Menyesuaikan diri dengan perkembangan zaman", correct: true },
      { id: "c", text: "Diganti sepenuhnya oleh undang-undang baru setiap lima tahun", correct: false },
      { id: "d", text: "Menerima seluruh ideologi asing tanpa penyaringan", correct: false },
      { id: "e", text: "Diterapkan hanya pada sektor pemerintahan pusat", correct: false },
    ],
    explanation:
      "Ciri ideologi terbuka adalah nilai dasarnya tetap (tidak berubah), sementara nilai instrumental (kebijakan/UU) dan praksis (pelaksanaan sehari-hari) berkembang dinamis mengikuti zaman.",
  },
  {
    id: "twk-25",
    category: "TWK",
    subtopic: "Nasionalisme",
    sourceTag: "Sejarah Nasional",
    prompt:
      "Tujuan utama golongan pemuda membawa Ir. Soekarno dan Drs. Moh. Hatta ke Rengasdengklok pada 16 Agustus 1945 adalah...",
    options: [
      { id: "a", text: "Menghindari serangan pasukan Sekutu yang sudah mendarat di Jakarta", correct: false },
      { id: "b", text: "Menjauhkan keduanya dari pengaruh Jepang agar segera memproklamasikan kemerdekaan", correct: true },
      { id: "c", text: "Menyusun kabinet pemerintahan pertama di luar ibu kota", correct: false },
      { id: "d", text: "Menunggu pengesahan kemerdekaan dari PPKI di Rengasdengklok", correct: false },
      { id: "e", text: "Membentuk Tentara Keamanan Rakyat secara rahasia", correct: false },
    ],
    explanation:
      "Peristiwa Rengasdengklok bertujuan mengamankan Soekarno-Hatta dari tekanan Jepang agar proklamasi kemerdekaan dilaksanakan atas kekuatan bangsa Indonesia sendiri, bukan hadiah Jepang.",
  },
  {
    id: "twk-26",
    category: "TWK",
    subtopic: "Nasionalisme",
    sourceTag: "Bhinneka Tunggal Ika",
    prompt:
      "Semboyan 'Bhinneka Tunggal Ika' pada lambang negara Garuda Pancasila berasal dari kitab Sutasoma karangan...",
    options: [
      { id: "a", text: "Mpu Prapanca", correct: false },
      { id: "b", text: "Mpu Tantular", correct: true },
      { id: "c", text: "Mpu Gandring", correct: false },
      { id: "d", text: "Mpu Sedah", correct: false },
      { id: "e", text: "Mpu Panuluh", correct: false },
    ],
    explanation:
      "Frasa 'Bhinneka Tunggal Ika Tan Hana Dharma Mangrwa' ditulis oleh Mpu Tantular dalam Kakawin Sutasoma pada masa Kerajaan Majapahit.",
  },
  {
    id: "twk-27",
    category: "TWK",
    subtopic: "Nasionalisme",
    sourceTag: "Wawasan Nusantara",
    prompt:
      "Deklarasi Djuanda tanggal 13 Desember 1957 memiliki arti sangat penting bagi keutuhan NKRI karena...",
    options: [
      { id: "a", text: "Menetapkan bentuk negara serikat menjadi negara kesatuan", correct: false },
      { id: "b", text: "Menegaskan laut antarpulau sebagai penghubung wilayah NKRI", correct: true },
      { id: "c", text: "Menghapus utang luar negeri pasca Konferensi Meja Bundar", correct: false },
      { id: "d", text: "Memindahkan ibu kota sementara ke Yogyakarta", correct: false },
      { id: "e", text: "Mengesahkan batas darat Indonesia dengan Malaysia", correct: false },
    ],
    explanation:
      "Deklarasi Djuanda melahirkan konsep negara kepulauan (archipelagic state) yang kemudian diakui dunia dalam UNCLOS 1982: laut penghubung antar-pulau adalah wilayah kedaulatan utuh NKRI.",
  },
  {
    id: "twk-28",
    category: "TWK",
    subtopic: "Nasionalisme",
    sourceTag: "Nasionalisme vs Chauvinisme",
    prompt:
      "Sikap mencintai tanah air secara berlebihan hingga merendahkan dan memandang rendah bangsa lain disebut...",
    options: [
      { id: "a", text: "Patriotisme", correct: false },
      { id: "b", text: "Chauvinisme", correct: true },
      { id: "c", text: "Primordialisme", correct: false },
      { id: "d", text: "Etnosentrisme", correct: false },
      { id: "e", text: "Pluralisme", correct: false },
    ],
    explanation:
      "Nasionalisme Indonesia berlandaskan Pancasila menghormati bangsa lain. Cinta tanah air yang sempit dan merendahkan bangsa lain disebut chauvinisme.",
  },
  {
    id: "twk-29",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Anti-Korupsi",
    prompt:
      "Seorang pejabat pengadaan barang dengan sengaja memenangkan perusahaan milik adik kandungnya meskipun penawaran harganya jauh lebih mahal dari peserta lain yang memenuhi syarat. Perbuatan tersebut merupakan bentuk...",
    options: [
      { id: "a", text: "Diskresi administratif yang sah", correct: false },
      { id: "b", text: "Nepotisme dan benturan kepentingan", correct: true },
      { id: "c", text: "Efisiensi anggaran berbasis kepercayaan", correct: false },
      { id: "d", text: "Pelanggaran disiplin ringan tanpa unsur korupsi", correct: false },
      { id: "e", text: "Kewenangan penuh pejabat pembuat komitmen", correct: false },
    ],
    explanation:
      "Menguntungkan keluarga sendiri dalam pengadaan barang/jasa dengan menyalahgunakan wewenang merupakan benturan kepentingan dan nepotisme yang dapat merugikan keuangan negara.",
  },
  {
    id: "twk-30",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Core Values BerAKHLAK",
    prompt:
      "Core Values ASN 'BerAKHLAK' yang dicanangkan pemerintah terdiri atas tujuh nilai dasar. Huruf 'A' pertama pada akronim BerAKHLAK berarti...",
    options: [
      { id: "a", text: "Adaptif", correct: false },
      { id: "b", text: "Akuntabel", correct: true },
      { id: "c", text: "Amanah", correct: false },
      { id: "d", text: "Aspiratif", correct: false },
      { id: "e", text: "Aktif", correct: false },
    ],
    explanation:
      "BerAKHLAK adalah singkatan dari: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif.",
  },
  {
    id: "twk-31",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "UU No. 20/2023 ASN",
    prompt:
      "Berdasarkan UU No. 20 Tahun 2023 tentang ASN, pegawai ASN terdiri atas dua jenis, yaitu...",
    options: [
      { id: "a", text: "PNS dan Tenaga Honorer", correct: false },
      { id: "b", text: "PNS dan PPPK", correct: true },
      { id: "c", text: "PNS dan Pejabat Negara", correct: false },
      { id: "d", text: "PPPK dan Pegawai BUMN", correct: false },
      { id: "e", text: "Pegawai Tetap dan Pegawai Kontrak Harian", correct: false },
    ],
    explanation:
      "Pasal 5 UU No. 20 Tahun 2023 tentang ASN menegaskan bahwa Pegawai ASN terdiri atas Pegawai Negeri Sipil (PNS) dan Pegawai Pemerintah dengan Perjanjian Kerja (PPPK).",
  },
  {
    id: "twk-32",
    category: "TWK",
    subtopic: "Bela Negara",
    sourceTag: "Ancaman Nonmiliter",
    prompt:
      "Penyebaran disinformasi terstruktur di media sosial yang bertujuan memecah belah persatuan bangsa dan menurunkan kepercayaan publik terhadap negara termasuk bentuk ancaman...",
    options: [
      { id: "a", text: "Ancaman militer konvensional", correct: false },
      { id: "b", text: "Ancaman nonmiliter di bidang ideologi dan sosial budaya", correct: true },
      { id: "c", text: "Agresi bersenjata lintas batas", correct: false },
      { id: "d", text: "Pelanggaran wilayah udara nasional", correct: false },
      { id: "e", text: "Sabotase infrastruktur fisik semata", correct: false },
    ],
    explanation:
      "Disinformasi/hoaks yang memecah belah bangsa merupakan ancaman nonmiliter (hibrida/siber) yang menyasar ideologi, politik, dan kohesi sosial masyarakat.",
  },
  {
    id: "twk-33",
    category: "TWK",
    subtopic: "Bela Negara",
    sourceTag: "Nilai Dasar Bela Negara",
    prompt:
      "Membeli dan bangga menggunakan produk UMKM dalam negeri daripada produk impor ilegal merupakan perwujudan nilai dasar bela negara, yaitu...",
    options: [
      { id: "a", text: "Kemampuan awal bela negara secara fisik", correct: false },
      { id: "b", text: "Cinta tanah air", correct: true },
      { id: "c", text: "Kewajiban mengikuti wajib militer", correct: false },
      { id: "d", text: "Sikap menutup diri dari perdagangan internasional", correct: false },
      { id: "e", text: "Netralitas politik pegawai negeri", correct: false },
    ],
    explanation:
      "Salah satu indikator nilai Cinta Tanah Air dalam bela negara adalah mencintai, menggunakan, dan mendukung produk dalam negeri untuk memperkuat ketahanan ekonomi nasional.",
  },
  {
    id: "twk-34",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "EYD Edisi V",
    prompt:
      "Penulisan kata depan 'di' dan awalan 'di-' yang seluruhnya tepat sesuai EYD Edisi V adalah...",
    options: [
      { id: "a", text: "di kantor, di simpan, di atas", correct: false },
      { id: "b", text: "dikantor, disimpan, diatas", correct: false },
      { id: "c", text: "di kantor, disimpan, di atas", correct: true },
      { id: "d", text: "di kantor, disimpan, diatas", correct: false },
      { id: "e", text: "dikantor, di simpan, di atas", correct: false },
    ],
    explanation:
      "Kata depan 'di' penunjuk tempat/arah ditulis terpisah ('di kantor', 'di atas'), sedangkan awalan 'di-' pembentuk kata kerja pasif ditulis serangkai ('disimpan').",
  },
  {
    id: "twk-35",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Kalimat Efektif",
    prompt:
      "Manakah kalimat di bawah ini yang merupakan kalimat efektif?",
    options: [
      { id: "a", text: "Bagi para seluruh peserta ujian dimohon agar segera masuk ke dalam ruangan.", correct: false },
      { id: "b", text: "Seluruh peserta ujian dimohon segera memasuki ruangan.", correct: true },
      { id: "c", text: "Demi untuk meningkatkan kualitas layanan, kantor buka lebih awal.", correct: false },
      { id: "d", text: "Para bapak-bapak dan ibu-ibu sekalian dipersilakan duduk kembali.", correct: false },
      { id: "e", text: "Waktu dan tempat kami persilakan kepada kepala dinas.", correct: false },
    ],
    explanation:
      "Kalimat efektif menghindari pleonasme/pemborosan kata ('para seluruh', 'demi untuk', 'para bapak-bapak') dan kesalahan logika ('waktu dan tempat dipersilakan').",
  },
  {
    id: "twk-36",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "EYD Edisi V",
    prompt:
      "Manakah pasangan kata baku yang keduanya benar menurut KBBI?",
    options: [
      { id: "a", text: "apotik dan praktek", correct: false },
      { id: "b", text: "apotek dan praktik", correct: true },
      { id: "c", text: "resiko dan kwitansi", correct: false },
      { id: "d", text: "nasehat dan ijin", correct: false },
      { id: "e", text: "sekedar dan jadwal", correct: false },
    ],
    explanation:
      "Bentuk baku KBBI: apotek, praktik, risiko, kuitansi, nasihat, izin, sekadar, dan jadwal.",
  },
  {
    id: "twk-37",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Pemahaman Bacaan",
    prompt:
      "Bacalah paragraf berikut: 'Transformasi digital di instansi pemerintah mempercepat pengurusan dokumen kependudukan. Warga kini tidak perlu mengantre berjam-jam di kantor dinas karena sebagian besar berkas dapat diajukan lewat ponsel. Namun, pendampingan bagi warga lanjut usia tetap wajib disediakan di loket fisik.' Gagasan utama paragraf tersebut adalah...",
    options: [
      { id: "a", text: "Warga lanjut usia tidak boleh menggunakan layanan daring.", correct: false },
      { id: "b", text: "Loket fisik di kantor dinas sebaiknya segera ditutup total.", correct: false },
      { id: "c", text: "Layanan digital mempercepat pengurusan dokumen, tetapi lansia tetap memerlukan pendampingan di loket.", correct: true },
      { id: "d", text: "Semua warga Indonesia sudah mahir menggunakan ponsel pintar.", correct: false },
      { id: "e", text: "Pengurusan dokumen kependudukan dulunya tidak memerlukan antrean.", correct: false },
    ],
    explanation:
      "Gagasan utama merangkum keseluruhan isi paragraf secara utuh: manfaat percepatan digitalisasi sekaligus pentingnya pendampingan loket fisik bagi lansia.",
  },
  {
    id: "twk-38",
    category: "TWK",
    subtopic: "Empat Konsensus Kebangsaan",
    sourceTag: "UUD 1945 Ps. 1",
    prompt:
      "Pasal 1 ayat (3) UUD NRI Tahun 1945 secara tegas menyatakan bahwa Negara Indonesia adalah...",
    options: [
      { id: "a", text: "Negara kekuasaan", correct: false },
      { id: "b", text: "Negara hukum", correct: true },
      { id: "c", text: "Negara federasi", correct: false },
      { id: "d", text: "Negara parlementer", correct: false },
      { id: "e", text: "Negara kesejahteraan", correct: false },
    ],
    explanation:
      "Pasal 1 UUD 1945: ayat (1) Negara kesatuan berbentuk Republik, ayat (2) Kedaulatan di tangan rakyat menurut UUD, ayat (3) Negara Indonesia adalah negara hukum.",
  },
  {
    id: "twk-39",
    category: "TWK",
    subtopic: "Empat Konsensus Kebangsaan",
    sourceTag: "UUD 1945 Ps. 28I",
    prompt:
      "Menurut Pasal 28I ayat (1) UUD NRI Tahun 1945, hak asasi manusia yang tidak dapat dikurangi dalam keadaan apa pun (non-derogable rights) meliputi hal berikut, KECUALI...",
    options: [
      { id: "a", text: "Hak untuk hidup", correct: false },
      { id: "b", text: "Hak untuk tidak disiksa", correct: false },
      { id: "c", text: "Hak beragama", correct: false },
      { id: "d", text: "Hak untuk tidak diperbudak", correct: false },
      { id: "e", text: "Hak untuk berserikat dan berkumpul", correct: true },
    ],
    explanation:
      "Pasal 28I ayat (1) mencantumkan 7 hak non-derogable: hak hidup, tidak disiksa, kemerdekaan pikiran & hati nurani, beragama, tidak diperbudak, diakui sebagai pribadi di hadapan hukum, dan tidak dituntut atas dasar hukum berlaku surut.",
  },
  {
    id: "twk-40",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Anti-Korupsi",
    prompt:
      "Nilai-nilai dasar antikorupsi yang dirumuskan KPK terdiri atas 9 nilai (Jujur, Peduli, Mandiri, Disiplin, Tanggung Jawab, Kerja Keras, Sederhana, Berani, Adil). Menolak gaya hidup pamer kekayaan (flexing) bagi ASN paling erat kaitannya dengan nilai...",
    options: [
      { id: "a", text: "Sederhana", correct: true },
      { id: "b", text: "Mandiri", correct: false },
      { id: "c", text: "Kerja keras", correct: false },
      { id: "d", text: "Disiplin", correct: false },
      { id: "e", text: "Peduli", correct: false },
    ],
    explanation:
      "Nilai 'Sederhana' mendorong gaya hidup bersahaja dan sesuai kemampuan wajar, sehingga menekan dorongan melakukan korupsi untuk membiayai gaya hidup konsumtif.",
  },
  {
    id: "twk-41",
    category: "TWK",
    subtopic: "Bela Negara",
    sourceTag: "UU No. 23/2019 PSDN",
    prompt:
      "Menurut UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, salah satu nilai dasar Bela Negara yang diwujudkan melalui pemahaman sejarah perjuangan bangsa dan menjaga kedaulatan wilayah adalah...",
    options: [
      { id: "a", text: "Cinta Tanah Air", correct: true },
      { id: "b", text: "Individualisme kompetitif", correct: false },
      { id: "c", text: "Netralitas pasif", correct: false },
      { id: "d", text: "Eksklusivitas kedaerahan", correct: false },
      { id: "e", text: "Kemandirian finansial semata", correct: false },
    ],
    explanation:
      "Pasal 7 ayat (3) UU No. 23 Tahun 2019 merumuskan 5 nilai dasar Bela Negara: Cinta Tanah Air, Sadar Berbangsa dan Bernegara, Setia pada Pancasila sebagai Ideologi Negara, Rela Berkorban untuk Bangsa dan Negara, serta Kemampuan Awal Bela Negara.",
  },
  {
    id: "twk-42",
    category: "TWK",
    subtopic: "Bela Negara",
    sourceTag: "Nilai Bela Negara",
    prompt:
      "Seorang ASN bersedia ditempatkan di wilayah perbatasan 3T untuk memastikan masyarakat setempat memperoleh layanan pendidikan dan kesehatan yang setara. Sikap tersebut paling nyata mencerminkan nilai dasar Bela Negara, yaitu...",
    options: [
      { id: "a", text: "Rela berkorban untuk bangsa dan negara", correct: true },
      { id: "b", text: "Menghindari persaingan karier di pusat kota", correct: false },
      { id: "c", text: "Mengutamakan kepentingan pribadi di atas tugas", correct: false },
      { id: "d", text: "Menolak kerja sama lintas kementerian", correct: false },
      { id: "e", text: "Memisahkan diri dari kehidupan masyarakat lokal", correct: false },
    ],
    explanation:
      "Kesediaan mengabdi di wilayah 3T demi pemerataan layanan bagi sesama warga negara adalah wujud nyata nilai 'Rela Berkorban untuk Bangsa dan Negara'.",
  },
  {
    id: "twk-43",
    category: "TWK",
    subtopic: "Bela Negara",
    sourceTag: "UU No. 23/2019 PSDN",
    prompt:
      "Dalam pengelolaan pertahanan negara menurut UU No. 23 Tahun 2019, warga negara yang setelah lulus pelatihan dasar kemiliteran diangkat dan ditetapkan untuk memperkuat komponen utama saat mobilisasi disebut...",
    options: [
      { id: "a", text: "Komponen Cadangan (Komcad)", correct: true },
      { id: "b", text: "Komponen Utama Tetap", correct: false },
      { id: "c", text: "Satuan Pengamanan Swakarsa", correct: false },
      { id: "d", text: "Relawan Non-Pemerintah", correct: false },
      { id: "e", text: "Aparat Penegak Hukum", correct: false },
    ],
    explanation:
      "UU No. 23 Tahun 2019 membagi pertahanan negara menjadi Komponen Utama (TNI), Komponen Cadangan (Komcad — bersifat sukarela untuk memperbesar/memperkuat kekuatan Komponen Utama), dan Komponen Pendukung.",
  },
  {
    id: "twk-44",
    category: "TWK",
    subtopic: "Bela Negara",
    sourceTag: "Ancaman Nonmiliter",
    prompt:
      "Serangan siber terhadap pusat data nasional dan pencurian data kependudukan merupakan contoh ancaman terhadap kedaulatan negara yang tergolong...",
    options: [
      { id: "a", text: "Ancaman nonmiliter berdimensi teknologi dan informasi", correct: true },
      { id: "b", text: "Agresi militer konvensional lintas darat", correct: false },
      { id: "c", text: "Pelanggaran wilayah udara oleh pesawat tempur", correct: false },
      { id: "d", text: "Gangguan cuaca ekstrem musiman", correct: false },
      { id: "e", text: "Persaingan dagang tradisional antar pasar daerah", correct: false },
    ],
    explanation:
      "Ancaman nonmiliter tidak menggunakan kekuatan bersenjata tetapi membahayakan kedaulatan, keselamatan, dan integritas negara—termasuk serangan siber pada infrastruktur data strategis.",
  },
  {
    id: "twk-45",
    category: "TWK",
    subtopic: "Nasionalisme",
    sourceTag: "Latihan penerapan",
    prompt: "Dua kabupaten berbagi sumber air. Saat kemarau, keduanya ingin mendahulukan wilayah sendiri. Kebijakan mana yang paling mencerminkan persatuan sekaligus melindungi kebutuhan dasar warga?",
    options: [
      { id: "a", text: "Membagi air sama banyak tanpa memperhitungkan jumlah penduduk.", correct: false },
      { id: "b", text: "Menyerahkan pengaturan pasokan kepada kabupaten di hulu.", correct: false },
      { id: "c", text: "Menyepakati alokasi bersama berdasarkan kebutuhan dasar kedua wilayah.", correct: true },
      { id: "d", text: "Membagi pasokan sesuai besarnya kontribusi anggaran daerah.", correct: false },
      { id: "e", text: "Mengutamakan wilayah yang mengajukan permintaan lebih awal.", correct: false },
    ],
    explanation: "Persatuan tampak ketika kedua daerah memperlakukan kebutuhan warga sebagai kepentingan bersama. Pembagian sama rata dapat menghasilkan akses per orang yang timpang.",
  },
  {
    id: "twk-46",
    category: "TWK",
    subtopic: "Integritas",
    sourceTag: "Latihan penerapan",
    prompt: "Ketua tim meminta agar keluhan yang belum selesai dikeluarkan dari laporan bulanan supaya capaian terlihat baik. Pedoman mewajibkan seluruh keluhan tercatat. Tindakan mana yang menunjukkan integritas?",
    options: [
      { id: "a", text: "Mencatat seluruh keluhan beserta status dan rencana tindak lanjut.", correct: true },
      { id: "b", text: "Menggeser tanggal keluhan terbuka ke awal bulan berikutnya.", correct: false },
      { id: "c", text: "Memasukkan hanya keluhan yang sudah memperoleh jawaban akhir.", correct: false },
      { id: "d", text: "Menyimpan keluhan terbuka di catatan pribadi sampai selesai.", correct: false },
      { id: "e", text: "Mengganti jumlah keluhan dengan jumlah petugas yang menanganinya.", correct: false },
    ],
    explanation: "Integritas menuntut kesesuaian antara data dan laporan. Menjelaskan status penanganan memberi konteks tanpa menyembunyikan keluhan.",
  },
  {
    id: "twk-47",
    category: "TWK",
    subtopic: "Bela Negara",
    sourceTag: "Latihan penerapan",
    prompt: "Sebuah pesan berantai mengatasnamakan pemerintah daerah dan menyebut jembatan antardesa ditutup. Belum ada konfirmasi. Apa bentuk bela negara yang paling tepat untuk menjaga ketertiban informasi?",
    options: [
      { id: "a", text: "Meneruskan pesan disertai catatan bahwa isinya belum pasti.", correct: false },
      { id: "b", text: "Menyatakan jembatan tetap buka berdasarkan pengalaman kemarin.", correct: false },
      { id: "c", text: "Menganggap pesan benar karena banyak warga telah membagikannya.", correct: false },
      { id: "d", text: "Memeriksa pengumuman instansi terkait sebelum berbagi informasi.", correct: true },
      { id: "e", text: "Menyimpulkan kebenaran pesan melalui jajak pendapat warga.", correct: false },
    ],
    explanation: "Verifikasi langsung pada sumber yang berwenang membantu mencegah kepanikan. Banyaknya penerusan dan kondisi hari sebelumnya tidak membuktikan keadaan saat ini.",
  },
  {
    id: "twk-48",
    category: "TWK",
    subtopic: "Empat Konsensus Kebangsaan",
    sourceTag: "Latihan penerapan",
    prompt: "Panitia festival ingin menampilkan identitas nasional sekaligus menerapkan Bhinneka Tunggal Ika. Rancangan mana yang paling sesuai?",
    options: [
      { id: "a", text: "Mewajibkan seluruh kelompok menampilkan satu tarian daerah yang sama.", correct: false },
      { id: "b", text: "Memadukan pertunjukan berbagai daerah dalam satu tema persatuan.", correct: true },
      { id: "c", text: "Membatasi peserta pada kelompok dengan jumlah anggota terbesar.", correct: false },
      { id: "d", text: "Menghapus seluruh unsur daerah supaya acara terlihat seragam.", correct: false },
      { id: "e", text: "Memisahkan acara menurut asal peserta tanpa kegiatan bersama.", correct: false },
    ],
    explanation: "Tema bersama mengikat peserta sambil tetap memberi ruang bagi identitas budaya mereka. Keseragaman justru menghilangkan unsur keberagaman.",
  },
  {
    id: "twk-49",
    category: "TWK",
    subtopic: "Bahasa Indonesia",
    sourceTag: "Latihan penerapan",
    prompt: "Pengumuman menyebutkan bahwa mulai Senin loket buka satu jam lebih awal, sedangkan jam tutup tetap. Pendaftaran daring tetap tersedia sepanjang hari. Simpulan mana yang sesuai dengan seluruh informasi?",
    options: [
      { id: "a", text: "Jam tutup loket ikut maju satu jam mulai Senin.", correct: false },
      { id: "b", text: "Pendaftaran daring hanya tersedia sebelum loket buka.", correct: false },
      { id: "c", text: "Jam pelayanan loket berkurang satu jam setiap hari.", correct: false },
      { id: "d", text: "Loket dan pendaftaran daring sama-sama buka sepanjang hari.", correct: false },
      { id: "e", text: "Durasi pelayanan loket bertambah satu jam mulai Senin.", correct: true },
    ],
    explanation: "Waktu buka maju satu jam dan waktu tutup tetap sehingga durasi bertambah satu jam. Keterangan sepanjang hari hanya berlaku bagi pendaftaran daring.",
  },
  ...TWK_EXPANSION,
];
