# Cek Dulu

Aplikasi web responsif berbahasa Indonesia untuk membantu masyarakat memeriksa pesan, screenshot, atau tautan yang mencurigakan sebelum mengklik, membalas, atau mentransfer uang.

## Fitur Utama

- **Input Screenshot & Teks/Link**: Mendukung drag-and-drop, pemilihan berkas (PNG/JPG/WebP, maks. 5 MB), serta tempel langsung (`Ctrl+V` / `Cmd+V`).
- **Hasil Terstruktur & Tenang**: Empat tingkat penilaian (*Bahaya Tinggi*, *Perlu Hati-Hati*, *Belum Ditemukan Tanda Bahaya*, dan *Tidak bisa dinilai*) tanpa klaim "100% aman" dan tanpa warna hijau "aman".
- **Penjelasan Berbasis Kutipan**: Menyoroti hingga 3 tanda bahaya beserta kutipan langsung dari pesan; daftar boleh kosong untuk risiko rendah agar tidak mengada-ada.
- **Pembacaan Suara ("Dengarkan")**: Menggunakan Gemini TTS di server untuk membacakan ringkasan hasil pendek dalam Bahasa Indonesia yang natural.
- **Salin Peringatan**: Membuat ringkasan peringatan yang aman dibagikan ke keluarga/grup WA tanpa tautan aktif berbahaya.
- **Panduan Darurat**: Panel geser berisi langkah pemulihan (instal `.apk`, klik link/isi data, transfer/OTP) dan kontak resmi Indonesia (OJK/IASC `iasc.ojk.go.id` / `157` / WA `081 157 157 157`, CekRekening `cekrekening.id`, dan Aduan Nomor `aduannomor.id`).
- **Coba Contoh Otomatis**: Tiga contoh kasus nyata (*Kurir paket .apk*, *Link bank palsu*, dan *Undian berhadiah*) yang langsung menjalankan pemeriksaan saat diklik.

## Privasi & Keamanan

- **Tidak menyimpan pesan**: Pesan diproses oleh Google Gemini untuk diperiksa dan tidak disimpan oleh Cek Dulu. Tidak ada akun, database, atau riwayat pesan di `localStorage`.
- **Tanpa pencatatan isi pesan**: Server tidak pernah mencatat (*log*) teks, tautan, gambar, maupun ringkasan suara pengguna.
- **Kunci API khusus di server**: Seluruh panggilan ke Google Gemini dijalankan melalui route server (`/api/analyze` dan `/api/speak`).
- **Tahan *prompt injection***: Seluruh isi pesan dan tulisan dalam gambar diperlakukan strictly sebagai data tidak tepercaya; tautan tidak pernah dibuka atau diakses server.
- **Rate limiting per-IP**: Express dikonfigurasi dengan `app.set('trust proxy', 1)` dan membatasi `/api/analyze` maupun `/api/speak` maksimal **20 permintaan per menit per IP**.

## Struktur Utama

- `server.ts` — Server Express untuk API `/api/analyze` (`gemini-4-hydrogen`, `ThinkingLevel.LOW`), `/api/speak` (`gemini-3.8-flash-lite-tts` via `v1beta`), rate limiting, dan penyajian Vite/aset produksi.
- `src/App.tsx` — Orkestrasi state, tempel gambar global `Ctrl+V`, permintaan API, dan kontrol audio.
- `src/components/` — Komponen antarmuka modular (`Header`, `InputPanel`, `ResultPanel`, `SampleCards`, `EmergencyModal`).
- `src/data/content.ts` — Data contoh pesan, visual risiko netral, langkah darurat, dan kontak resmi Indonesia.
- `src/types.ts` — Tipe TypeScript bersama antara frontend dan server.

## Menjalankan Secara Lokal

### Prasyarat

- Node.js **22+**
- Kunci API Google Gemini (`GEMINI_API_KEY`)

### Langkah Setup

```bash
npm install
cp .env.example .env
# Isi GEMINI_API_KEY pada file .env
npm run dev
```

Aplikasi berjalan di `http://localhost:3000`.

### Perintah Pemeriksaan

```bash
npm run lint    # TypeScript type-check (tsc --noEmit)
npm run build   # Build produksi Vite ke dist/
node --check server.ts
```

## Endpoint API

| Method | Path | Deskripsi | Batas |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/analyze` | Analisis multimodal teks (`mode: "text"`) atau gambar (`mode: "image"`) menjadi JSON terstruktur. | 20 req / menit / IP · teks maks. 8.000 karakter · gambar maks. 5 MB |
| `POST` | `/api/speak` | Menghasilkan audio WAV (`24kHz mono`) khusus dari ringkasan hasil pendek terstruktur. | 20 req / menit / IP · naskah disusun di server maks. 500 karakter |

## Variabel Lingkungan

Lihat `.env.example`:

- `GEMINI_API_KEY` *(wajib)* — Kunci API Google Gemini (hanya dibaca di server).
- `APP_URL` *(opsional)* — URL publik aplikasi.
- `PORT` *(opsional, default `3000`)* — Port server HTTP.

## Deployment ke Google Cloud Run

Rekomendasi konfigurasi deployment (termasuk batas *max instances* `2` agar pembatasan laju memori tetap efektif):

```bash
gcloud run deploy cek-dulu \
  --source . \
  --project gdp-event-wmh6g6 \
  --region asia-northeast1 \
  --max-instances 2 \
  --set-env-vars NODE_ENV=production \
  --set-secrets GEMINI_API_KEY=GEMINI_API_KEY:latest \
  --allow-unauthenticated
```

*(Pastikan secret `GEMINI_API_KEY` sudah tersedia di Secret Manager pada proyek Cloud Run Anda.)*

## Lisensi

[MIT](LICENSE)
