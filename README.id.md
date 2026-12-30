# Takarir

[English](README.md)

Pemutar video untuk film MP4 di komputer dengan file subtitle SRT terpisah. Takarir hanya berupa satu file HTML yang dibuka di browser, tanpa perlu dipasang.

![Tampilan bahasa Indonesia dengan pengaturan gaya subtitle](screenshots/style-indonesia.png)

## Mulai memakai

1. Unduh `takarir.html` dari [rilis terbaru](../../releases/latest).
2. Buka di Chrome atau Edge di komputer.
3. Taruh film dan subtitle-nya, atau satu folder sekaligus.

## Fitur

- **Sync sekali klik.** Klik dialog yang sedang terdengar, lalu delay diatur otomatis.
- **Koreksi subtitle yang makin meleset.** Pakai dua titik atau pilihan frame rate.
- **Dipasangkan otomatis.** Subtitle dicocokkan dengan film dari namanya, dan bahasanya dikenali dari nama seperti `Movie.id.srt` atau `3_Indonesian.srt`.
- **Lanjut dari posisi terakhir.** Posisi, subtitle, dan delay diingat untuk setiap film.
- **Subtitle di bar hitam.** Teks tidak menutupi gambar. Font, ukuran, warna, dan posisinya bisa diatur.
- **Alat bantu dialog.** Ulang dialog terakhir, cari dialog, atau perjelas suara percakapan.
- **Subtitle lebih bersih.** Deskripsi suara dan iklan bisa disembunyikan.
- **Tampilan bahasa Indonesia dan Inggris.**

## Privasi

File tetap di komputermu. Takarir tidak punya server, akun, atau pelacak, dan bisa dipakai tanpa internet. Aturan keamanan di halamannya memblokir permintaan ke jaringan.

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

- Sudah diuji di Chrome di macOS. Browser dan sistem lain belum diuji.
- Paling cocok untuk video H.264 dengan audio AAC. Format lain seperti HEVC tergantung browser dan komputer. MKV tidak didukung.
- Chrome bisa meminta izin akses folder lagi setelah halaman ditutup.
- Posisi film dan pengaturan disimpan di browser. Menghapus data situs di browser juga menghapusnya.

## Lisensi

[MIT](LICENSE)
