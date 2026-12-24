# Modul

| Route | Modul | Service | Aturan penting |
| --- | --- | --- | --- |
| `/login` | Masuk | `auth` | tiruan: email valid, kata sandi >= 8 |
| `/` | Dasbor | `dashboard` | trafik simulasi; dibandingkan dengan periode sebelumnya |
| `/articles` | Artikel | `articles` | slug unik; kategori harus terdaftar; terbit wajib berisi |
| `/categories` | Kategori | `categories` | nama/slug unik; yang dipakai tak bisa dihapus; ganti nama memperbarui artikel |
| `/media` | Media | `media` | PNG/JPEG/WebP/GIF, maks. 500 KB |
| `/tasks` | Tugas editorial | `tasks` | "terlambat" diturunkan dari tenggat; aksi massal hanya pada baris yang tampil |
| `/users` | Pengguna | `members` | email unik; minimal satu admin aktif; peran belum membatasi akses |
| `/settings` | Pengaturan | `settings` | baru nama situs yang berpengaruh |
| `/pages` `/tags` `/comments` `/subscribers` `/campaigns` | Resource generik | `resources[id]` | field wajib/unik/pilihan dari `domain/resources.ts` |
