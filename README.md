# Template CMS Dashboard

React + TypeScript + Vite + [Astryx](https://github.com/meta/astryx), Clean Architecture.

## Memakai template

Klik **Use this template** di GitHub, atau:

```sh
gh repo create nama-proyek --template MemofyDev/memofy-react-template --private --clone
```

Lalu sesuaikan:

1. `name` di `package.json` dan judul di `index.html`.
2. Nama situs bawaan di `src/domain/settings.ts`.
3. Data contoh di `src/infrastructure/seed.ts`.
4. Adapter tiruan di `src/infrastructure/` (lihat `docs/DATA.md`).

## Menjalankan

```sh
nvm use          # Node 24
npm install
npm run dev
```

Masuk (mode demo): email apa pun, kata sandi minimal 8 karakter.

Trafik di dasbor adalah simulasi (`infrastructure/demoAnalytics.ts`); ganti dengan adapter analitik.

Data tersimpan di `localStorage` dan login bersifat tiruan. Sebelum produksi, ganti `infrastructure/demoAuthGateway.ts` dan `storageCollection.ts` dengan adapter ke API, dan tegakkan otorisasi di server.

Modul: Dasbor, Artikel, Halaman, Kategori, Tag, Media, Tugas editorial, Komentar, Pelanggan, Kampanye, Pengguna, Pengaturan. Peran pengguna baru berupa data; belum membatasi akses, dan daftar pengguna tidak terhubung ke login demo.

Katalog komponen: `npm run storybook`.

Dokumentasi teknis: `docs/`. Aturan kontribusi: `AGENTS.md`, `DESIGN.md`.
