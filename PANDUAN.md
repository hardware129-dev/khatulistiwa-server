# Panduan server Khatulistiwa City

Kerjakan di laptop atau komputer supaya gampang. Waktunya cukup sekali di awal. Setelah itu, update game cukup mengganti satu berkas.

## Isi folder ini

- `server.js`: servernya. Jangan diubah.
- `package.json`: keterangan untuk Render. Jangan diubah.
- `isi.json`: seluruh isi game terbaru. Berkas ini yang diganti setiap ada update.
- `info.json`: tulisan kabar di menu utama. Boleh kamu ubah sendiri.
- `PANDUAN.md`: panduan ini.

## Bagian A: simpan berkas di GitHub

1. Ekstrak `Server-Khatulistiwa-City.zip` di laptop.
2. Buka https://github.com/signup dan buat akun. Kalau sudah punya, langsung masuk.
3. Buka https://github.com/new
4. Repository name: `khatulistiwa-server`. Pilih Private. Centang Add a README file. Tekan Create repository.
5. Tekan Add file, lalu Upload files.
6. Buka folder hasil ekstrak, pilih SEMUA berkas di dalamnya, seret ke halaman GitHub. Yang diseret berkasnya, bukan foldernya.
7. Tunggu semua nama berkas muncul, lalu tekan Commit changes.

Benar kalau: di halaman repository langsung terlihat `server.js`, `package.json`, `info.json`, dan `isi.json`.

## Bagian B: nyalakan server di Render

1. Buka https://dashboard.render.com/register dan daftar pakai akun GitHub.
2. Tekan New, lalu Web Service.
3. Sambungkan GitHub kalau diminta, izinkan repository `khatulistiwa-server`, lalu pilih repository itu.
4. Isi formulirnya:
   - Name: `khatulistiwa-city` (kalau sudah dipakai orang, tambah angka)
   - Language: Node
   - Branch: main
   - Root Directory: kosongkan
   - Build Command: `npm install`
   - Start Command: `node server.js`
   - Instance Type: Free
5. Tekan Deploy Web Service. Tunggu sampai statusnya Live.
6. Salin alamat di bagian atas, bentuknya `https://khatulistiwa-city.onrender.com`.

Benar kalau: alamat itu dibuka di browser dan tertulis "Server menyala" dan "Isi game: versi 10".

## Bagian C: sambungkan ke game

1. Buka game, tekan Main bareng.
2. Isi "Alamat server sendiri" dengan alamat tadi, lalu tekan Simpan server.
3. Tunggu tulisan "Server tersambung". Kalau server sedang tertidur, bisa sampai satu menit.

Supaya pemain lain tidak perlu mengisi, minta alamatnya ditanam ke APK sebelum APK dibagikan.

## Bagian D: setiap ada update game

1. Dapatkan `isi.json` yang baru.
2. Buka repository `khatulistiwa-server` di GitHub, tekan Add file, lalu Upload files.
3. Seret `isi.json` yang baru, lalu Commit changes. Berkas lama otomatis tertimpa.
4. Tunggu beberapa menit sampai Render selesai memasang ulang.

Pemain cukup membuka game. Game mengunduh sendiri, lalu muncul tombol Mulai ulang. Uang dan misi tetap ada.

APK baru hanya perlu kalau ada fitur yang menyentuh sistem HP. Kalau itu terjadi, isi `unduh` di `info.json` dengan link APK baru, dan pemain akan melihat tombol Unduh APK.

## Mengubah kabar di menu

Buka `info.json` di GitHub, tekan ikon pensil, ubah tulisan setelah `"kabar":`, lalu Commit changes. Jangan hapus tanda kutip dan komanya.

## Kalau ada masalah

- "Cannot find module server.js": berkas terunggah di dalam folder. Pindahkan ke halaman utama repository.
- Halaman lama terbuka: paket gratis tertidur setelah 15 menit sepi. Tunggu sekitar satu menit.
- "Isi game: belum ada": `isi.json` belum terunggah.
- "Update gagal diunduh": `isi.json` berubah atau rusak. Unggah ulang berkas aslinya, jangan dibuka dan disimpan lewat editor.

## Yang perlu diketahui

- Server meneruskan posisi, pesan, dan gerak antar pemain. Uang dan misi tersimpan di HP masing-masing. Belum ada akun atau pencegah curang.
- Batas: 16 pemain per ruangan, 200 pemain total.
- Game hanya menerima `isi.json` yang ditandatangani kunci pembuatnya. Jangan pernah mengunggah berkas kunci ke GitHub.
