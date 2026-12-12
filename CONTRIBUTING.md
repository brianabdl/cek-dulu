# Panduan Kontribusi

Terima kasih sudah ingin membantu mengembangkan **Cek Dulu**.

## Alur Kerja

1. Buat branch baru dari `main` dengan nama yang jelas (contoh: `feat/tambah-contoh-lowongan` atau `fix/fokus-modal`).
2. Gunakan pesan commit bergaya *Conventional Commits* (`feat:`, `fix:`, `docs:`, `chore:`).
3. Pastikan seluruh perubahan menjaga prinsip produk:
   - Bahasa Indonesia sederhana, tenang, dan mudah dipahami.
   - Tidak ada warna hijau "aman" atau klaim "100% aman".
   - Aksesibilitas terjaga (keyboard, `focus-visible`, kontras WCAG AA, tinggi tombol minimal `48px`).
   - Tidak pernah menyimpan atau mencatat (*log*) isi pesan/gambar pengguna.

## Pemeriksaan Sebelum Pull Request

```bash
npm run lint
npm run build
node --check server.ts
```

Pastikan tidak ada rahasia, berkas `.env`, atau data pengguna nyata yang ikut di-commit.
