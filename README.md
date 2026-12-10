# DAMSSTORE (backend + frontend)

## 1. Instalasi
Butuh Node.js 18 atau lebih baru.

```bash
npm install
cp .env.example .env   # lalu isi nilainya
npm start
```

Buka http://localhost:3000

Data lama (`data/db.json` dari versi sebelumnya) otomatis dimigrasi saat server dijalankan. Link lama masuk ke daftar link, dan kategori dikumpulkan dari produk yang sudah ada.

## 2. Banner
Simpan foto banner (ukuran disarankan 1600x500, JPG/PNG) dengan nama `banner.jpg` di folder `public/`.
Jika file tidak ada, banner otomatis tampil sebagai gradasi biru.

## 3. Meldapay
- Isi `MELDAPAY_API_KEY` dan `MELDAPAY_WEBHOOK_SECRET` di `.env`.
- Daftarkan URL webhook di dashboard Meldapay: `PUBLIC_URL/api/webhook/meldapay`.
- Server memverifikasi tanda tangan HMAC-SHA256 dari body mentah. Nama header diatur lewat `MELDAPAY_SIGNATURE_HEADER`.
- Endpoint pembuatan pembayaran diatur lewat `MELDAPAY_BASE_URL` dan `MELDAPAY_CREATE_PATH`.
- Nama field request/response (`external_id`, `payment_url`, `status`, dan lainnya) harus disesuaikan dengan dokumentasi Meldapay yang berlaku.

## 4. Telegram
1. Buat bot lewat @BotFather, lalu isi `TELEGRAM_BOT_TOKEN`.
2. Owner: kirim pesan ke bot, lalu buka `https://api.telegram.org/bot<TOKEN>/getUpdates` untuk melihat `chat.id`. Isi di `TELEGRAM_OWNER_ID`.
3. Channel: tambahkan bot sebagai admin channel, lalu isi ID channel (diawali `-100`) di `TELEGRAM_CHANNEL_ID`.

## 5. Alur transaksi
- User top up saldo lewat Meldapay. Saldo bertambah setelah webhook sukses (nominal diambil dari database, bukan dari body webhook).
- User membeli produk memakai saldo.
- Produk **file/aplikasi**: admin mengisi daftar link di menu Kelola. Setiap pembelian mengambil satu link dari daftar, jadi pembeli berikutnya mendapat link yang berbeda. Link yang sudah terkirim otomatis dihapus dari daftar, dan tidak bisa masuk lagi lewat form admin. Link muncul di Riwayat masing-masing pembeli. Jika daftar link habis, pesanan masuk ke Dashboard > Pesanan Menunggu Pengiriman dan owner mendapat notifikasi.
- Produk **akun premium**: owner mendapat notifikasi di Telegram. Admin mengisi detail akun di menu Dashboard > Pesanan Menunggu Pengiriman, lalu user melihatnya di Riwayat.

## 6. Kategori
Admin membuka menu Kelola, lalu bagian **Kategori** di paling atas untuk menambah kategori baru. Kategori juga bisa dipilih di setiap produk lewat dropdown. Kategori yang masih dipakai produk tidak bisa dihapus, jadi pindahkan produknya dulu.

## 7. Foto profil
User dan admin bisa mengganti foto profil dari menu Profil (tombol "Ganti foto") atau lewat avatar di pojok kanan atas. Foto otomatis diperkecil sebelum disimpan. Tombol "Hapus foto" mengembalikan tampilan inisial.

## 7b. Edit profil
User dan admin membuka Profil, lalu **Edit Profil** untuk mengubah nama, username, email, password, dan foto profil. Ganti password butuh password saat ini (akun Google yang belum punya password boleh langsung membuat password baru). Email akun Google tidak bisa diubah karena terhubung ke akun Google-nya. Riwayat transaksi dan top up ikut pindah ke username baru.

## 7c. Produk populer
Di menu Kelola, tekan tombol **☆ Populer** pada produk (atau pilih "Produk populer" saat menambah produk). Produk yang ditandai tampil di slider "Produk Populer" yang bergerak pelan dari kanan ke kiri, di atas katalog. Slider berhenti saat disentuh atau di-hover, dan disembunyikan jika belum ada produk populer.

## 8. Cek di HP
Ada tiga cara. Cara 1 paling cepat untuk tes, cara 2 dibutuhkan untuk Google Login dan webhook Meldapay.

**Cara 1: HP dan komputer di Wi-Fi yang sama**
1. Jalankan `npm start` di komputer.
2. Di terminal akan muncul baris `Buka dari HP (Wi-Fi yang sama): http://192.168.x.x:3000`. Salin alamat itu.
3. Buka alamat tersebut di browser HP (Chrome atau Safari).
4. Jika tidak bisa dibuka, izinkan Node.js di firewall. Windows biasanya menampilkan permintaan izin saat pertama kali server jalan. Port 3000 juga bisa diizinkan lewat Windows Defender Firewall.

**Cara 2: dari mana saja lewat tunnel HTTPS**
1. Pasang `cloudflared` (atau `ngrok`), lalu jalankan:
   `cloudflared tunnel --url http://localhost:3000`
   atau `ngrok http 3000`
2. Akan muncul alamat HTTPS publik (misalnya `https://xxxx.trycloudflare.com`). Buka alamat itu di HP.
3. Isi `PUBLIC_URL` di `.env` dengan alamat tersebut, lalu restart server, supaya return URL dan webhook Meldapay benar.
4. Untuk Google Sign-In, tambahkan alamat tersebut sebagai origin di Google Cloud Console.
Catatan: alamat `trycloudflare.com` gratis berubah setiap kali tunnel dijalankan ulang.

**Cara 3: simulasi di komputer**
Di Chrome, tekan F12, lalu Ctrl+Shift+M (Cmd+Shift+M di Mac) untuk mode tampilan HP.

**Tes beli tanpa bayar sungguhan**
Topup membutuhkan Meldapay. Untuk tes cepat, matikan server, buka `data/db.json`, lalu tambahkan saldo ke field `balance` user yang ingin dites. Jalankan ulang server.

## 9. Catatan keamanan
- Jangan commit file `.env`. Ganti `ADMIN_PASSWORD` sebelum dipakai. Password admin di `.env` otomatis disinkronkan ke database setiap server dijalankan, kecuali admin sudah mengganti password lewat Edit Profil (setelah itu password dari Edit Profil yang dipakai).
- Data disimpan di `data/db.json`. Untuk trafik besar, pindahkan ke database (misalnya PostgreSQL atau SQLite).
- Untuk Google Sign-In, buat OAuth Client ID (tipe Web) dan tambahkan origin domain kamu di Google Cloud Console.
- Link produk hanya menerima alamat `http://` atau `https://`.

## 10. Pembayaran otomatis (top up)
Ada dua jalur. Keduanya memakai nominal transfer yang sudah pasti dari server, jadi saldo hanya dikreditkan untuk pembayaran yang benar-benar cocok.

**A. Gateway Meldapay (QRIS dinamis, paling andal)**
- Isi `MELDAPAY_API_KEY` dan `MELDAPAY_WEBHOOK_SECRET`, lalu daftarkan `PUBLIC_URL/api/webhook/meldapay` di dashboard Meldapay.
- Saat user memilih QRIS, server membuat tagihan dan menampilkan tombol "Bayar sekarang". Webhook yang menentukan saldo masuk.
- Nama field request dan response (`external_id`, `payment_url`, `status`) harus dicocokkan dengan dokumentasi Meldapay yang berlaku.

**B. Notifikasi uang masuk ke DANA / m-banking / QRIS statis**
Sistem tidak bisa membaca rekening atau DANA secara langsung. Yang dipakai adalah notifikasi yang muncul di HP owner saat uang masuk.
1. Isi `NOTIF_SECRET` di `.env` dengan string acak yang panjang.
2. Di HP owner, pasang aplikasi otomatisasi (misalnya MacroDroid). Buat aturan: **saat notifikasi masuk dari aplikasi DANA / m-banking**, kirim HTTP POST ke `PUBLIC_URL/api/webhook/notif` dengan header `x-notif-secret: <NOTIF_SECRET>` dan body JSON `{"text": "[isi notifikasi]"}`.
3. Setiap top up manual mendapat nominal transfer unik (nominal + Rp1–Rp999). Pembeli wajib transfer persis sebesar itu.
4. Server hanya mengkreditkan jika ada notifikasi "masuk / diterima" dengan nominal yang sama dengan top up pending dalam 60 menit terakhir. Notifikasi transfer keluar diabaikan.

Catatan: HP owner harus online, dan `PUBLIC_URL` harus bisa diakses dari internet. Format teks notifikasi tiap aplikasi berbeda, jadi uji dulu dengan transfer kecil. Jika ada yang tidak terdeteksi, admin tetap bisa menyetujui manual lewat Dashboard.

## 11. Panel Pterodactyl (pilih RAM)
- Di menu Kelola, atur **Jenis produk** tiap produk. Pilih **Panel Pterodactyl** untuk produk panel.
- Pembeli memilih kapasitas RAM: 1 GB sampai 10 GB, atau Unlimited.
- Harga diatur admin dengan tiga angka: **harga 1 GB**, **tambahan per GB**, dan **harga Unlimited**.
  Rumus: harga RAM n GB = harga 1 GB + tambahan × (n − 1). Contoh: 1 GB Rp3.000 dan tambahan Rp1.000, maka 4 GB = Rp3.000 + 3 × Rp1.000 = Rp6.000.
- Setelah mengubah angka, tekan **Simpan harga RAM**. Harga dihitung di server, jadi browser tidak bisa mengubahnya.
- Harga yang tampil sebagai "mulai" adalah harga 1 GB.
- Pembelian memakai saldo. Pesanan masuk ke Dashboard > Pesanan Menunggu Pengiriman. Buat servernya di panel Pterodactyl, lalu kirim data login ke pembeli.
- Pembuatan server otomatis lewat API Pterodactyl belum termasuk. Itu membutuhkan URL panel, API key, ID node, dan ID egg.
