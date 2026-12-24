# Data

Bentuk entity ada di `src/domain/*.ts` (sumber kebenaran; jangan disalin ke sini).

## Kunci penyimpanan

`localStorage`: `cms.articles`, `cms.categories`, `cms.media`, `cms.members`, `cms.tasks`, `cms.taskViews`, `cms.settings`, `cms.pages`, `cms.tags`, `cms.comments`, `cms.subscribers`, `cms.campaigns`.
`sessionStorage`: `cms.user`.

Data contoh (`infrastructure/seed.ts`) dipakai selama kunci belum ada. Hapus kunci untuk mengulang dari awal.

Belum ada versi skema atau migrasi: mengubah bentuk entity bisa membuat data lama tidak cocok.

## Menyambung ke API

Isi `VITE_API_URL` (lihat `.env.example`) dan modul Artikel langsung memakai REST:

| Permintaan | Respons |
| --- | --- |
| `GET /articles` | `Article[]` (tanpa pembungkus `data`) |
| `GET /articles/:id` | `Article`, atau 404 |
| `PUT /articles/:id` | 2xx berisi JSON, atau 204. Membuat atau mengganti; id dibuat klien |
| `DELETE /articles/:id` | 204 |

- Token dibaca dari `sessionStorage['cms.token']` dan dikirim sebagai `Bearer`. Login bawaan masih tiruan dan **tidak** mengisi token itu.
- 401 mengakhiri sesi dan membuka halaman masuk.
- 422 `{errors: {field: [pesan]}}` (format Laravel) tampil per field. Nama field harus sama dengan entity.
- API beda domain harus mengizinkan CORS.

Modul lain masih di `localStorage`. Untuk memindahkannya:


1. Tulis adapter di `infrastructure/` yang memenuhi port (`findAll`, `save`, `delete`, ...).
2. Ganti perakitannya di `composition.ts`. Layer lain tidak berubah.
3. Ulangi validasi, keunikan, dan otorisasi di server; pemeriksaan di browser bisa dilewati.
