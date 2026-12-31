<p align="center"><a href="https://thaariqnst.github.io/takarir/"><img src="screenshots/header.png" alt="Takarir" width="100%"></a></p>

[English](README.md)

Pemutar video untuk film MP4 dan MKV di komputer dengan file subtitle SRT terpisah atau subtitle di dalam file MKV. Takarir berjalan di browser, tanpa perlu dipasang.

**[Buka Takarir](https://thaariqnst.github.io/takarir/)**

![Tampilan bahasa Indonesia dengan pengaturan gaya subtitle](screenshots/style-indonesia.png)

## Mulai memakai

1. Buka [thaariqnst.github.io/takarir](https://thaariqnst.github.io/takarir/) di Chrome di komputer.
2. Taruh film dan subtitle-nya, atau satu folder sekaligus.

### Install sebagai aplikasi

Buka [halaman install](https://thaariqnst.github.io/takarir/install.html) di Chrome, lalu pilih **Install**. Takarir punya jendela dan ikon sendiri, bisa dipakai tanpa internet, dan diperbarui otomatis saat online.

### Pakai filenya saja

1. Unduh **Source code (zip)** dari [rilis terbaru](../../releases/latest), lalu ekstrak.
2. Buka `takarir.html`. Seluruh pemutarnya ada di satu file itu.

Situs web dan file unduhan menyimpan posisi film dan pengaturan secara terpisah.

## Fitur

- **Sync sekali klik.** Klik dialog yang sedang terdengar, lalu delay diatur otomatis.
- **Koreksi subtitle yang makin meleset.** Pakai dua titik atau pilihan frame rate.
- **Dipasangkan otomatis.** Subtitle dicocokkan dengan film dari namanya, dan bahasanya dikenali dari nama seperti `Movie.id.srt` atau `3_Indonesian.srt`.
- **Subtitle di dalam MKV.** Pilih semua bahasa yang ada di dalam filenya, cocok untuk anime. Judul dan tulisan tetap di posisinya di gambar.
- **Lanjut dari posisi terakhir.** Posisi, subtitle, dan delay diingat untuk setiap film.
- **Subtitle di bar hitam.** Teks tidak menutupi gambar. Font, ukuran, warna, dan posisinya bisa diatur.
- **Alat bantu dialog.** Ulang dialog terakhir, cari dialog, atau perjelas suara percakapan.
- **Subtitle lebih bersih.** Deskripsi suara dan iklan bisa disembunyikan.
- **Tampilan bahasa Indonesia dan Inggris.**

## Privasi

Film dan subtitle tetap di komputermu dan tidak pernah diunggah, termasuk saat memakai situs web. Takarir tidak punya akun atau pelacak, dan aturan keamanan di pemutarnya memblokir permintaan ke jaringan. Situsnya di-hosting di GitHub Pages, jadi GitHub mungkin mencatat kunjungan ke sana.

## Shortcut keyboard

| Tombol | Fungsi |
|---|---|
| Spasi | Putar atau jeda |
| ← / → | Mundur atau maju 5 detik |
| ↑ / ↓ | Volume |
| R | Ulang dialog terakhir |
| G / H | Subtitle 50 ms lebih cepat atau lambat |
| C | Subtitle nyala atau mati |
| / | Cari dialog |
| B | Penguat dialog |
| F | Layar penuh |
| M | Bisukan |
| S | Pengaturan |
| ? | Daftar shortcut |

## Yang perlu diketahui

- Disarankan memakai Chrome. Takarir sudah diuji di Chrome di macOS. Edge seharusnya juga bisa, tetapi belum diuji, begitu pula browser dan sistem lain.
- Paling cocok untuk video H.264 dengan audio AAC. Format lain seperti HEVC tergantung browser dan komputer.
- File MKV dengan audio Dolby Digital (AC-3, E-AC-3), TrueHD, atau DTS diputar tanpa suara di Chrome. Takarir memberi tahu kalau ini terjadi.
- Subtitle di dalam MKV didukung untuk format ASS, SSA, SRT, dan WebVTT. Animasi dan font bawaan file tidak dipakai. Subtitle berupa gambar (PGS, VobSub) tidak didukung.
- Setelah halaman ditutup, Chrome meminta izin akses folder lagi. Di situs dan aplikasi yang di-install, pilih **Izinkan pada setiap kunjungan** (Allow on every visit) saat Chrome menawarkannya. File unduhan tidak bisa menyimpan izin itu, karena Chrome hanya mengingatnya untuk situs web.
- Posisi film dan pengaturan disimpan di browser. Menghapus data situs di browser juga menghapusnya.

## Menambah bahasa

Semua teks antarmuka ada di objek `LOCALES` di dalam `takarir.html`. Salin blok `en`, ganti kode bahasa dan `languageName`, lalu terjemahkan sisanya. Bahasa baru otomatis muncul di pilihan bahasa, dan teks yang belum diterjemahkan tampil dalam bahasa Inggris.

Halaman install punya teksnya sendiri, di objek `TEXTS` di dalam `install.html`. Tambahkan blok dengan kode bahasa yang sama di sana, lalu terjemahkan semuanya, karena teks yang kurang di halaman itu tidak diganti dengan bahasa Inggris.

## Lisensi

[MIT](LICENSE)
