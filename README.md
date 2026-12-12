<div align="center">

<img src="public/assets/aistudio/cek-dulu-icon_19a238dc.png" alt="Ikon Cek Dulu" width="72" height="72" />

# Cek Dulu

Pemeriksa pesan, screenshot, dan tautan mencurigakan berbahasa Indonesia.

![React](https://img.shields.io/badge/React-19-1D4ED8?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-475467?style=flat-square&logo=vite&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-101828?style=flat-square&logo=express&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-22%2B-475467?style=flat-square&logo=nodedotjs&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-475467?style=flat-square)

</div>

---

Cek Dulu membantu pengguna awam menilai pesan WhatsApp, SMS, email, atau tautan yang diragukan dengan penjelasan sederhana, tanpa akun dan tanpa menyimpan pesan.

## Fitur

- Input melalui screenshot (drag-and-drop, unggah berkas PNG/JPG/WebP maks. 5 MB, atau `Ctrl+V`) dan teks atau tautan.
- Empat status hasil yang jujur: Bahaya Tinggi, Perlu Hati-Hati, Belum Ditemukan Tanda Bahaya, dan Tidak bisa dinilai.
- Kutipan hingga tiga tanda bahaya langsung dari isi pesan, atau daftar kosong untuk risiko rendah agar tidak mengada-ada.
- Pembacaan suara Bahasa Indonesia dari server (`gemini-3.8-flash-lite-tts`), tombol salin peringatan tanpa tautan aktif, dan tiga contoh kasus otomatis.
- Panel Panduan Darurat untuk kasus instal `.apk`, klik tautan, dan transfer/OTP beserta kanal resmi Indonesia: [IASC OJK](https://iasc.ojk.go.id) (157 · WhatsApp `081 157 157 157` · `konsumen@ojk.go.id`), [CekRekening](https://cekrekening.id), dan [Aduan Nomor](https://aduannomor.id).
- Aksesibilitas penuh: navigasi keyboard, cincin fokus jelas, kontras WCAG AA, tinggi tombol minimal 48px, tanpa warna hijau "aman".

## Menjalankan Lokal

Membutuhkan Node.js 22+ dan kunci API Google Gemini.

```bash
npm install
cp .env.example .env   # isi GEMINI_API_KEY
npm run dev            # http://localhost:3000
```

| Perintah | Kegunaan |
| :--- | :--- |
| `npm run lint` | Pemeriksaan tipe TypeScript (`tsc --noEmit`) |
| `npm run build` | Build produksi frontend ke `dist/` |
| `node --check server.ts` | Pemeriksaan sintaks server |
| `npm start` | Menjalankan server produksi (`node server.ts`) |

## Variabel Lingkungan

| Variabel | Wajib | Keterangan |
| :--- | :---: | :--- |
| `GEMINI_API_KEY` | Ya | Kunci API Google Gemini (hanya dibaca di server) |
| `APP_URL` | Tidak | URL publik layanan |
| `PORT` | Tidak | Port HTTP server (default `3000`) |

## API

| Endpoint | Fungsi | Batas |
| :--- | :--- | :--- |
| `POST /api/analyze` | Analisis multimodal teks atau gambar (`gemini-4-hydrogen`, `ThinkingLevel.LOW`) | 20 req/menit/IP · teks 8.000 karakter · gambar 5 MB |
| `POST /api/speak` | Audio WAV 24kHz mono dari ringkasan hasil terstruktur pendek | 20 req/menit/IP · naskah server maks. 500 karakter |

## Privasi & Keamanan

- Pesan diproses oleh Google Gemini untuk diperiksa dan tidak disimpan oleh Cek Dulu.
- Server tidak menulis unggahan ke disk, tidak menggunakan database, dan tidak mencatat isi pesan, gambar, tautan, maupun teks suara ke log.
- Konten pengguna diperlakukan sebagai data tidak tepercaya dengan pertahanan *prompt injection*; tautan tidak pernah dibuka oleh server.
- Express memakai `app.set('trust proxy', 1)` untuk pembatasan laju per-IP yang akurat di balik proxy.

## Deploy ke Cloud Run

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

## Struktur

```text
server.ts          Server Express, rate limiter, integrasi Gemini & TTS
src/App.tsx        Orkestrasi state, paste Ctrl+V, pemutar audio
src/components/    Header, InputPanel, ResultPanel, SampleCards, EmergencyModal
src/data/          Contoh pesan, visual risiko, kontak resmi Indonesia
src/types.ts       Tipe data bersama
```

## Kontribusi & Lisensi

Lihat [CONTRIBUTING.md](CONTRIBUTING.md) untuk panduan kontribusi dan [SECURITY.md](SECURITY.md) untuk kebijakan keamanan. Berlisensi [MIT](LICENSE).
