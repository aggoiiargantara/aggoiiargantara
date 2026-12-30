# AGGOII ARGANTARA — Digital Services

Starter website untuk brand Aggoii Argantara. Desain responsif Dark Premium + Clean White.

## Isi paket
- `index.html` — homepage, katalog kategori, FAQ, formulir login/daftar.
- `assets/css/style.css` — desain responsif.
- `assets/js/firebase-config.js` — tempat konfigurasi Firebase.
- `assets/js/app.js` — autentikasi Firebase.
- `firestore.rules` dan `storage.rules` — aturan keamanan awal.

## Penting sebelum online
1. Buat project di Firebase Console.
2. Aktifkan Authentication > Email/Password.
3. Buat database Cloud Firestore.
4. Buat Storage jika akan menerima bukti pembayaran.
5. Salin konfigurasi Web App Firebase ke `assets/js/firebase-config.js`.
6. Publikasikan `firestore.rules` dan `storage.rules` melalui Firebase Console.
7. Jangan pernah menaruh service account private key di frontend atau GitHub.

## Aktifkan GitHub Pages
1. Upload seluruh isi folder proyek ke repository GitHub.
2. Pastikan `index.html` berada di root repository.
3. Buka Settings > Pages.
4. Pada Build and deployment, pilih Deploy from a branch.
5. Pilih branch `main` dan folder `/ (root)`, lalu Save.
6. Tunggu proses selesai. URL website akan tampil di bagian Pages.

## Catatan keamanan admin
Aturan database memakai Firebase custom claim `admin == true`. Jangan membuat admin hanya dengan mengubah field `role` dari browser. Custom claim harus diberikan melalui Firebase Admin SDK di lingkungan server tepercaya (misalnya Cloud Functions atau skrip admin lokal yang aman). Jangan memasukkan service-account JSON ke repository.

## Status paket
Ini adalah fondasi tampilan dan autentikasi awal, bukan sistem transaksi produksi. Katalog dinamis, dashboard, upload bukti pembayaran, verifikasi admin, notifikasi, dan backend admin perlu dibangun serta diuji pada tahap lanjutan. Jangan menerima pembayaran sungguhan sebelum alur dan aturan keamanan diuji.
