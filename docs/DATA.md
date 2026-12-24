# Data

Bentuk entity ada di `src/domain/*.ts` (sumber kebenaran; jangan disalin ke sini).

## Kunci penyimpanan

`localStorage`: `cms.articles`, `cms.categories`, `cms.media`, `cms.members`, `cms.tasks`, `cms.taskViews`, `cms.settings`, `cms.pages`, `cms.tags`, `cms.comments`, `cms.subscribers`, `cms.campaigns`.
`sessionStorage`: `cms.user`, `cms.token` (mode API).

Data contoh (`infrastructure/seed.ts`) dipakai selama kunci belum ada. Hapus kunci untuk mengulang dari awal.

Belum ada versi skema atau migrasi: mengubah bentuk entity bisa membuat data lama tidak cocok.

## Menyambung ke API

Isi `VITE_API_URL` (lihat `.env.example`) dan login dan modul Artikel langsung memakai REST:

| Permintaan | Respons |
| --- | --- |
| `POST /auth/login` `{email, password}` | `{token, user: {name, email, role}}`; `role`: `admin`, `editor`, atau `author`. Gagal: 401 atau 422 |
| `POST /auth/logout` | 204 |
| `GET /articles` | `Article[]` (tanpa pembungkus `data`) |
| `GET /articles/:id` | `Article`, atau 404 |
| `PUT /articles/:id` | 2xx berisi JSON, atau 204. Membuat atau mengganti; id dibuat klien |
| `DELETE /articles/:id` | 204 |

- Token dari login disimpan di `sessionStorage` dan dikirim sebagai `Bearer`. Storage bisa dibaca skrip di halaman; bila API mendukung cookie `HttpOnly`, itu lebih aman.
- Peran dari server hanya mengatur tampilan. Server wajib memeriksa otorisasi setiap permintaan.
- 401 mengakhiri sesi dan membuka halaman masuk.
- 422 `{errors: {field: [pesan]}}` (format Laravel) tampil per field. Nama field harus sama dengan entity.
- API beda domain harus mengizinkan CORS.

Modul lain masih di `localStorage`. Untuk memindahkannya:


1. Tulis adapter di `infrastructure/` yang memenuhi port (`findAll`, `save`, `delete`, ...).
2. Ganti perakitannya di `composition.ts`. Layer lain tidak berubah.
3. Ulangi validasi, keunikan, dan otorisasi di server; pemeriksaan di browser bisa dilewati.
