# BlueTube

Template website katalog dan pemutar video statis dengan tampilan bergaya YouTube dan tema biru gelap.

## Isi project
- `index.html` — halaman beranda, pencarian, dan kategori.
- `watch.html` — halaman pemutar video.
- `data/videos.json` — daftar video.
- `data/categories.json` — daftar kategori.
- `assets/logo.svg` — logo BlueTube.

## Menjalankan di komputer
Cara termudah: buka folder ini di VS Code, lalu jalankan `index.html` menggunakan ekstensi Live Server. Jangan hanya membuka file langsung jika browser memblokir pembacaan JSON.

## Menambahkan video
Buka `data/videos.json`, lalu tambahkan objek baru mengikuti contoh yang sudah ada:

```json
{
  "id": "video-baru",
  "title": "Judul video",
  "channel": "Nama channel",
  "category": "Edukasi",
  "duration": "08:25",
  "views": "1.2 rb tayangan",
  "date": "21 Des 2026",
  "thumbnail": "https://alamat-gambar-thumbnail.jpg",
  "videoUrl": "https://alamat-video.mp4",
  "embedUrl": "",
  "description": "Deskripsi video."
}
```

Gunakan salah satu:
- `videoUrl`: URL langsung ke file video MP4 yang dapat diakses publik.
- `embedUrl`: URL embed resmi dari layanan video yang mengizinkan penyematan.

Jangan isi keduanya sekaligus. URL harus dapat diakses oleh pengunjung. Simpan thumbnail kecil di folder `assets/` atau gunakan URL gambar publik.

## Deploy ke GitHub + Vercel
1. Buat repository GitHub baru, misalnya `bluetube`.
2. Upload seluruh isi folder project ini ke repository (file `index.html` harus berada di root).
3. Masuk ke Vercel dan pilih **Add New → Project**.
4. Import repository `bluetube`.
5. Untuk project ini tidak perlu Build Command dan tidak perlu Output Directory khusus. Deploy sebagai static site.
6. Setiap perubahan yang di-push ke branch utama GitHub akan memicu deploy ulang Vercel.

## Catatan penting
- Website ini statis: pengunjung bisa menonton tanpa login.
- Tidak ada dashboard admin, login admin, upload video dari halaman web, database, atau backend. Untuk menambah/mengubah video, edit `data/videos.json` lalu push ke GitHub.
- Jangan menyimpan file video besar di repository GitHub. Gunakan penyimpanan video/CDN atau layanan hosting video yang sesuai dan gunakan URL publiknya.
- Publikasikan hanya video yang kamu miliki atau yang kamu punya izin untuk dibagikan.
