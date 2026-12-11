# Panduan Rigging Oyen di Rive (`.riv`)

Aplikasi **Oyen CPNS** sudah terpasang `@rive-app/react-canvas` dan otomatis mendeteksi file `public/mascot/oyen.riv`. Begitu kamu mengekspor `oyen.riv` dari [rive.app](https://rive.app) dan menaruhnya di `public/mascot/oyen.riv`, seluruh aplikasi langsung memakai animasi Rive 60fps tanpa perlu ubah kode apa pun!

## 1. Aset Bagian Terpisah (Modular Parts)
Gunakan sheet bagian tubuh Oyen di `public/mascot/oyen-rive-parts.png` (sudah dibuat khusus tanpa pupil & dengan tangan/ekor/aksesori terpisah), lalu potong/trace menjadi layer berikut di Rive Editor:
- `head` (kepala + ikat kepala "LOLOS!")
- `pupil_l`, `pupil_r` (pupil mata, di-clip di dalam rongga mata putih)
- `arm_wave` (tangan kanan melambai, poros/origin di bahu)
- `arm_left` (tangan kiri)
- `torso` (kemeja putih + dasi hitam + lanyard)
- `tail` (ekor belang, poros di pangkal)
- `acc_peci`, `acc_pencil` (aksesori opsional per mood)

## 2. Kontrak State Machine (Wajib Sama Persis)
Buat 1 State Machine bernama:
- **State Machine Name**: `OyenController`

Tambahkan 5 input berikut di panel Inputs:
| Nama Input | Tipe | Nilai & Fungsi |
| --- | --- | --- |
| `lookX` | Number (`0..100`, default `50`) | Menggerakkan `pupil_l`, `pupil_r`, dan sedikit miring kepala ke kiri (`0`) / kanan (`100`) mengikuti pointer atau tombol yang di-tap di HP. |
| `lookY` | Number (`0..100`, default `50`) | Menggerakkan pandangan ke atas (`0`) / bawah (`100`). |
| `mood` | Number (`0..4`, default `0`) | `0` = Hero/Normal, `1` = Mode Barbar, `2` = Kena Soal TIU (pusing), `3` = Begadang, `4` = Lolos ASN. |
| `wave` | Trigger | Memicu animasi tangan kanan melambai "Hii!" saat user baru membuka beranda. |
| `tap` | Trigger | Memicu animasi melompat / senang saat user menyentuh Oyen atau menjawab soal. |

## 3. Export & Pasang
1. Di Rive Editor: **Export → For newest runtime (`.riv`)**.
2. Simpan file sebagai:
   `public/mascot/oyen.riv`
3. Refresh browser — `OyenAvatar` akan otomatis beralih dari PNG fallback ke Rive Canvas!
