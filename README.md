# elbiosnack website

Website statis (HTML, CSS, JavaScript). Tidak perlu Node.js.

## Struktur
- `index.html`, `tentang.html`, `menu.html`, `jejak-sajian.html`, `cara-pesan.html`, `blog.html`, `artikel.html`, `pesanan.html`
- `css/style.css` semua gaya
- `js/config.js` nomor WhatsApp, alamat, jam buka, link video
- `js/products.js` data menu (nama, harga, deskripsi, foto)
- `js/components.js` header, footer, tombol WhatsApp
- `js/catalog.js` menampilkan menu dan filter
- `js/main.js` slider otomatis, video, form pesanan
- `images/` logo dan gambar

## Menjalankan
Buka folder di VS Code, pasang ekstensi Live Server, klik kanan `index.html`, pilih Open with Live Server.

## Mengganti isi
- Video: isi `youtubeId` atau `videoFile` di `js/config.js`.
- Foto produk: taruh file di `images/`, lalu ubah `image` di `js/products.js`.
- Harga dan menu: ubah di `js/products.js`.

## Deploy
Upload semua isi folder ke GitHub, lalu import di Vercel (Framework Preset: Other, tanpa build command).

## Mengganti atau menambah foto
1. Salin foto ke folder `images/` (disarankan format .jpg, lebar sekitar 1200 px).
2. Foto menu: buka `js/products.js`, ubah `image` pada menu yang dimaksud, contoh `"image": "dadar-gulung.jpg"` (atau tempel link foto).
3. Foto slider beranda: ganti file `images/hero-kue.jpg`, `hero-nasi.jpg`, `hero-snack.jpg` (nama sama), atau ubah nama file di `index.html`.
4. Foto artikel: ubah `image` di `js/articles.js`.
5. Foto bagian Tentang dan Tanya Jawab: ubah nama file di tag `<img>` pada `index.html` dan `tentang.html`.
Jika foto menu tidak ditemukan, otomatis dipakai foto cadangan sesuai kategori.
