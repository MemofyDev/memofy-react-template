# Template CMS Dashboard

React + TypeScript + Vite + [Astryx](https://github.com/meta/astryx), Clean Architecture.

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
