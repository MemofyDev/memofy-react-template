# Modul

| Route | Modul | Service | Aturan penting |
| --- | --- | --- | --- |
| `/login` | Masuk | `auth` | demo: email valid, sandi >= 8; dengan `VITE_API_URL` memakai API |
| `/` | Dasbor | `dashboard` | trafik simulasi; dibandingkan dengan periode sebelumnya |
| `/articles` | Artikel | `articles` | slug unik; kategori harus terdaftar; terbit wajib berisi |
| `/categories` | Kategori | `categories` | nama/slug unik; yang dipakai tak bisa dihapus; ganti nama memperbarui artikel |
| `/media` | Media | `media` | PNG/JPEG/WebP/GIF, maks. 500 KB |
| `/tasks` | Tugas editorial | `tasks` | "terlambat" diturunkan dari tenggat; aksi massal hanya pada baris yang tampil |
| `/users` | Pengguna | `members` | email unik; minimal satu admin aktif; peran pengguna di daftar ini belum tersambung ke login |
| `/settings` | Pengaturan | `settings` | baru nama situs yang berpengaruh |
| `/pages` `/tags` `/comments` `/subscribers` `/campaigns` | Resource generik | `resources[id]` | field wajib/unik/pilihan dari `domain/resources.ts` |

## Hak akses

Diatur di `canAccess` (`src/domain/auth.ts`); menu disembunyikan dan route menampilkan "Tidak punya akses".

| Peran | Boleh membuka |
| --- | --- |
| admin | semua |
| editor | semua kecuali Pengguna dan Pengaturan |
| author | Dasbor, Artikel, Media, Tugas editorial |

Ini hanya pembatasan tampilan. Mode demo: peran diambil dari awalan email (`editor@`, `author@`, selain itu admin).
