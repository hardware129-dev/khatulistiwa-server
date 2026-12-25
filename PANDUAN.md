# Panduan pusat update Khatulistiwa City

Folder ini dipasang di GitHub Pages. Game mengambil update dari sini. Main bareng memakai server umum.

## Isi folder

- `index.html`: halaman untuk memeriksa apakah semuanya jalan.
- `isi.json` dan `versi.json`: isi game terbaru. Selalu unggah keduanya bersamaan, jangan diubah.
- `event.json`: event khusus buatanmu. Boleh diubah.
- `info.json`: kabar di menu utama. Boleh diubah.

## Memasang pertama kali

1. Buka https://github.com/hardware129-dev/khatulistiwa-server/upload/main lalu seret semua berkas ini. Tunggu semua muncul, tekan Commit changes.
2. Buka Settings, gulir ke Danger Zone, tekan Change visibility, pilih Public.
3. Di Settings, buka Pages. Source: Deploy from a branch. Branch: main, folder / (root). Tekan Save.
4. Tunggu beberapa menit, buka https://hardware129-dev.github.io/khatulistiwa-server/

Benar kalau tertulis "Pusat update menyala".

## Setiap ada update

1. Unggah `isi.json` dan `versi.json` yang baru, lalu Commit changes.
2. Tunggu beberapa menit, buka halaman di atas dan cek nomor versinya.

Pemain cukup membuka game, lalu menekan Mulai ulang.

## Menambah event sendiri

Setiap minggu game sudah menyusun tiga event baru sendiri. Untuk event khusus, buka `event.json` di GitHub, tekan ikon pensil, ubah, lalu Commit changes. Pemain mendapatkannya saat membuka game, tanpa update dan tanpa instal ulang.

- `nama`: paling panjang 34 huruf.
- `tempat`: pilih satu: tugu, alun, jami, keraton, mujahidin, megamal, digulis, untan, radakng, warkop, flamboyan, kantor, bandara, rsud, damkar, kodam, taman, sekolah, balai, puskes, katedral, vihara, pancing, gym, pelabuhan.
- `dari` dan `sampai`: tanggal, contoh `"2027-01-04"`. Paling lama 62 hari.
- `jam`: jam buka dan tutup di dalam game, contoh `[9, 17]`.
- `kegiatan`: `kumpul` (cari kupon), `lari` (lomba titik), `kuis`, atau `tonton`.
- `hadiah`: uang di dalam game, paling besar 200000.
- `kalimat`: ucapan warga di acara itu.
- `soal`: khusus kuis. `benar` dihitung dari 0, jadi pilihan pertama adalah 0.

Paling banyak 8 event. Setelah menyimpan, buka halaman pemeriksa. Kalau ada yang salah tulis, halaman itu memberi tahu.

## Jangan dilakukan

- Jangan mengganti nama akun atau nama repository. Alamatnya sudah tertanam di APK.
- Jangan mengunggah berkas cadangan rahasia atau berkas `.pem`.
- Jangan membuat repository Private lagi. Update akan berhenti.
