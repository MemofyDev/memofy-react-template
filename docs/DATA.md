# Data

Bentuk entity ada di `src/domain/*.ts` (sumber kebenaran; jangan disalin ke sini).

## Kunci penyimpanan

`localStorage`: `cms.articles`, `cms.categories`, `cms.media`, `cms.members`, `cms.tasks`, `cms.taskViews`, `cms.settings`, `cms.pages`, `cms.tags`, `cms.comments`, `cms.subscribers`, `cms.campaigns`.
`sessionStorage`: `cms.user`.

Data contoh (`infrastructure/seed.ts`) dipakai selama kunci belum ada. Hapus kunci untuk mengulang dari awal.

Belum ada versi skema atau migrasi: mengubah bentuk entity bisa membuat data lama tidak cocok.

## Menyambung ke API

1. Tulis adapter di `infrastructure/` yang memenuhi port (`findAll`, `save`, `delete`, ...).
2. Ganti perakitannya di `composition.ts`. Layer lain tidak berubah.
3. Ulangi validasi, keunikan, dan otorisasi di server; pemeriksaan di browser bisa dilewati.
