# Arsitektur

SPA React + TypeScript (Vite), UI Astryx, tanpa backend. Data demo disimpan di Web Storage.

## Layer

```
presentation ──> application ──> domain <── infrastructure
                      composition.ts merakit semuanya
```

| Folder | Isi |
| --- | --- |
| `src/domain` | entity, validasi, port repository. TS murni |
| `src/application` | use case (`*Service.ts`), menerima port lewat parameter |
| `src/infrastructure` | adapter port: `storageCollection`, `demoAuthGateway`, `userSession`, `demoAnalytics`, `seed`, `http/` (klien dan contoh adapter REST) |
| `src/presentation` | halaman, komponen, hook, layout |
| `src/composition.ts` | `createServices(storage, session)` |
| `src/main.tsx` | entry aplikasi |

## Alur

1. `main.tsx` memanggil `createServices` lalu merender `App`.
2. `App` memegang sesi dan mode warna; `AppProviders` menyediakan services, sesi, i18n, theme, dan link; `AppRoutes` memetakan route.
3. Halaman mengambil service lewat `useServices()`, memuat data dengan `useAsync`.
4. Form memakai `useEntityForm`: domain melempar `ValidationError`, hook menampilkannya per field.

## Komponen bersama

`Page`, `ErrorBoundary`, `AsyncStatus`, `FormDialog`, `ArticleStatusLabel`, `RouterLink`; hook `useAsync`, `useEntityForm`, `useConfirmDelete`.

## Penanganan error

- Gagal memuat data: `useAsync` menampilkannya lewat `AsyncStatus`/`Banner`.
- Error saat render: `ErrorBoundary` per halaman (di `DashboardLayout`) dan satu di akar (`App`).

## Keputusan

- Filter dan paginasi dikerjakan di memori; pindahkan ke server saat data besar.
- Menu CRUD sederhana digerakkan data (`domain/resources.ts`), bukan satu modul per menu.
- Dasbor dimuat dengan `lazy` supaya `recharts` tidak masuk bundle awal.
