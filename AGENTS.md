# Data soal Oyen CPNS

Acuan materi pada [KepmenPANRB 674/2026, Lampiran I bagian F](https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf#page=15) dan ambang batas pada Lampiran II. Kasus, bobot individual TKP, pembagian tema, dan target Mini Tryout merupakan rancangan latihan Oyen.

## Bank latihan

| Materi | Jumlah aktif | Sumber dan pembagian |
| --- | ---: | --- |
| TWK | 300 | [Dasar](src/lib/questions/twk.ts), [tambahan](src/lib/questions/twk-extra.ts), [perluasan](src/lib/questions/twk-expansion.ts). Masing-masing 60 soal Nasionalisme, Integritas, Bela Negara, Empat Konsensus Kebangsaan, dan Bahasa Indonesia. ID baru `twk-50` sampai `twk-300`. |
| TIU verbal | 200 | [Dasar](src/lib/questions/tiu.ts), [tambahan](src/lib/questions/tiu-verbal-extra.ts), [perluasan](src/lib/questions/tiu-verbal-expansion.ts). Silogisme 67, Logika Analitis 67 dan Penalaran Induktif 66. ID baru `tiu-verb-45` sampai `tiu-verb-209`. |
| TKP | 300 | [Dasar](src/lib/questions/tkp.ts), [tambahan](src/lib/questions/tkp-extra.ts), [perluasan](src/lib/questions/tkp-expansion.ts), [Anti-Radikalisme](src/lib/questions/tkp-civic.ts). Masing-masing 50 soal Pelayanan Publik, Jejaring Kerja, Sosial Budaya, Adaptasi TIK, Profesionalisme, dan Anti-Radikalisme. ID baru `tkp-42` sampai `tkp-300`. |

Perubahan sebelumnya menggabungkan Pilar Negara dan Pancasila menjadi Empat Konsensus Kebangsaan, mengganti Bahasa Negara dengan Bahasa Indonesia, serta TIK & Inovasi dengan Adaptasi TIK. Sembilan analogi kata lama tetap dapat dicari berdasarkan ID melalui Vault. Statistik latihan dan pemilih soal mengecualikannya, sehingga 809 baris seed menghasilkan 800 soal latihan statis pada basis data baru.

- TWK dan TIU memiliki lima pilihan dengan satu kunci bernilai 5. Jawaban salah dan kosong bernilai 0. TKP memberi masing-masing satu pilihan dengan nilai 1–5 dan kosong bernilai 0. Skor 4 juga melanjutkan kombo.
- [Generator TIU](src/lib/questions/tiu.ts) menggunakan [pola numerik](src/lib/questions/numeric-patterns.ts), [pola berhitung evaluasi 5 opsi 2026](src/lib/questions/numeric-2026.ts), dan [pola figural](src/lib/questions/figural-patterns.ts). Terdapat 8 deret, 10 berhitung (7 model evaluasi 5 opsi SKD 2026 + 3 hitung langsung), 7 perbandingan kuantitatif, 8 soal cerita serta 10 serial, 10 analogi, 10 matriks. Setiap sesi mengacak pola tanpa pengulangan dalam satu set dan mengutamakan cakupan tiap kelompok. Hasil generator hanya dibuat saat latihan. Gambar dengan `mask` memakai sembilan bit menurut posisi pada kisi, lalu digambar sebagai kisi, lingkaran titik, atau roda dengan [FiguralSVG](src/components/FiguralSVG.tsx).
- [Server](src/lib/server/questions.ts) dan [bank lokal](src/lib/questions/index.ts) mengambil satu soal per tema sebelum mengulang tema. Dalam tiap tema, soal yang belum dilihat didahulukan, kemudian soal yang paling lama dilihat. Mini Tryout memakai 6 TWK, 7 TIU, dan 9 TKP.

## Penyimpanan dan migrasi

- [db.ts](src/lib/server/db.ts) membaca `TURSO_DATABASE_URL` dan `TURSO_AUTH_TOKEN` dari environment server atau `.env.local` yang diabaikan Git. Alternatifnya `DATABASE_URL` dan `DATABASE_AUTH_TOKEN`. Tanpa URL digunakan `file:./data/cpns.db`. Jangan simpan nilai rahasia ke Git.
- Tidak ada perubahan skema. Saat hash isi seed berubah, inisialisasi melakukan upsert berdasarkan ID ke `questions` dengan maksimal 100 baris per pernyataan SQL, lalu menyimpan penanda `schema_seed_v1_<hash>` pada `migrations` dalam satu batch transaksi. Kegagalan membatalkan seluruh batch. Revisi isi mengganti teks, opsi dan pembahasan tanpa mengubah status aktif, verifikasi atau tanggal pembuatan lama. Progres dan laporan dipertahankan. Skor historis tidak dihitung ulang. Vault menampilkan versi terbaru dari ID lama.
- [Riwayat](src/lib/questions/history.ts) tetap berupa array string `seenIds` dalam progres lokal dan `users.progress_json`. Kapasitas naik dari 250 ID di perangkat dan 300 di server menjadi 800 ID unik, masing-masing maksimal 100 karakter. Urutan dari terlama ke terbaru. ID prosedural dikecualikan. Riwayat pendek lama tetap valid. Untuk GET soal dan tryout, parameter `seen` menyingkat prefiks menjadi w, p, v untuk TWK, TKP, TIU verbal dan memisahkan ID dengan titik. Parameter lama `excludeIds` tetap diterima jika `seen` kosong.

## Pemeriksaan

Jalankan `npm run test:questions` menggunakan Node 24. Tes memakai basis data lokal sementara untuk memeriksa seed, pemilihan soal dan riwayat, rollback, skor, 50 Mini Tryout, serta 1.000 ulangan masing-masing pola generator. Jalankan pula `npm run typecheck` dan `npm run build`. Tes struktur dan perhitungan tidak menggantikan penilaian editorial terhadap kasus.
