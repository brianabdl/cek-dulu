# Kebijakan Keamanan

## Prinsip Keamanan Cek Dulu

- **Kunci API hanya di server**: `GEMINI_API_KEY` tidak pernah dikirim ke browser.
- **Tanpa penyimpanan & tanpa logging konten**: Server tidak menulis unggahan ke disk, tidak menggunakan database, dan tidak mencatat isi pesan, tautan, gambar, maupun teks ringkasan suara ke log.
- **Pertahanan *prompt injection***: Konten pengguna diperlakukan sebagai data tidak tepercaya dan dibungkus dalam instruksi sistem ketat. Tautan yang dikirim tidak pernah dibuka oleh server.
- **Pembatasan endpoint**:
  - `app.set('trust proxy', 1)` aktif untuk membaca IP klien asli di balik reverse proxy.
  - `/api/analyze` dan `/api/speak` dibatasi per-IP (20 permintaan/menit/IP).
  - `/api/speak` hanya menerima ringkasan hasil terstruktur pendek dan menyusun naskah bacaan di server (maks. 500 karakter).

## Melaporkan Kerentanan

Jika Anda menemukan celah keamanan, mohon jangan membukanya di issue publik atau menyertakan data pribadi pengguna. Laporkan secara privat kepada pengelola repositori dengan langkah reproduksi singkat.
