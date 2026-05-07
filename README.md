# ScoreHub

ScoreHub adalah aplikasi live score badminton berbasis web untuk mencatat skor pertandingan, posisi servis, statistik singkat, event log, dan navigasi manajemen pertandingan. Aplikasi ini dibangun dengan TanStack Start, React, Vite, TypeScript, Tailwind CSS, Radix UI, dan komponen UI lokal.

Fokus utama aplikasi saat ini adalah pengalaman live scoring badminton yang cepat dipakai di desktop maupun mobile. Halaman live score menyediakan tombol penambahan poin, undo, pause/play, ganti sisi lapangan, mode tunggal/ganda, indikator server/receiver, tampilan lapangan, statistik, dan pintasan keyboard.

## Features

- Dashboard ringkas untuk akses cepat ke live score, pertandingan, turnamen, riwayat, dan statistik.
- Live score badminton untuk mode tunggal dan ganda.
- Sistem rally point dengan skor kiri dan kanan.
- Penentuan server otomatis berdasarkan pemenang rally.
- Posisi service court otomatis berdasarkan skor genap/ganjil.
- Dukungan posisi pemain ganda dan perpindahan posisi pemain saat pasangan server memenangkan rally.
- Undo untuk mengembalikan state pertandingan sebelumnya.
- Pause/play timer pertandingan.
- Ganti sisi kiri dan kanan.
- Event log untuk mencatat point/fault dan skor saat event terjadi.
- Statistik singkat seperti total point, smash winner, unforced error, net kill, dan rally.
- Tampilan responsive dengan sidebar desktop dan bottom navigation mobile.
- Pintasan keyboard untuk operator skor.
- Error boundary, not found page, dan metadata halaman di root route.
- Konfigurasi build untuk TanStack Start dan Cloudflare Worker melalui Wrangler.

## Tech Stack

- Runtime UI: React 19
- Framework aplikasi: TanStack Start
- Routing: TanStack Router file-based routing
- Data/query provider: TanStack React Query
- Build tool: Vite
- Bahasa: TypeScript
- Styling: Tailwind CSS 4
- UI primitives: Radix UI
- Icons: lucide-react
- Utility CSS: clsx, tailwind-merge, class-variance-authority
- Form/validation dependencies: react-hook-form, zod, @hookform/resolvers
- Deployment target: Cloudflare Workers melalui Wrangler

## Requirements

Pastikan environment memiliki salah satu package manager berikut:

- Node.js versi modern yang kompatibel dengan Vite 7 dan React 19.
- npm, karena repository memiliki `package-lock.json`.
- Bun juga dapat digunakan jika ingin mengikuti `bun.lock`, tetapi instruksi utama di README ini memakai npm.

## Installation

Clone repository:

```bash
git clone git@github.com:dwirx/ScoreHub.git
cd ScoreHub
```

Install dependency:

```bash
npm install
```

Jalankan development server:

```bash
npm run dev
```

Buka aplikasi di URL yang ditampilkan oleh Vite, umumnya:

```text
http://localhost:5173
```

## Available Scripts

```bash
npm run dev
```

Menjalankan development server Vite.

```bash
npm run build
```

Membuat production build.

```bash
npm run build:dev
```

Membuat build dengan mode development.

```bash
npm run preview
```

Menjalankan preview lokal dari hasil build.

```bash
npm run lint
```

Menjalankan ESLint untuk memeriksa kualitas kode.

```bash
npm run format
```

Menjalankan Prettier untuk memformat seluruh project.

## Structures

```mermaid
flowchart TD
  A["ScoreHub App"] --> B["TanStack Start Root"]
  B --> C["Root Route: src/routes/__root.tsx"]
  C --> D["QueryClientProvider"]
  C --> E["SidebarProvider"]
  E --> F["Desktop Sidebar"]
  E --> G["Mobile Bottom Navigation"]
  C --> H["Route Outlet"]

  H --> I["Dashboard: /"]
  H --> J["Live Score: /live-score"]
  H --> K["Pertandingan: /pertandingan"]
  H --> L["Turnamen: /turnamen"]
  H --> M["Pemain / Tim: /pemain"]
  H --> N["Riwayat: /riwayat"]
  H --> O["Statistik: /statistik"]
  H --> P["Pengaturan: /pengaturan"]

  J --> Q["useMatchState"]
  Q --> R["Match State"]
  Q --> S["Service Info"]
  Q --> T["Actions"]

  T --> U["addPoint"]
  T --> V["undo"]
  T --> W["togglePause"]
  T --> X["changeSide"]
  T --> Y["setMode"]
  T --> Z["tick"]

  J --> AA["ScoreDisplay"]
  J --> AB["BadmintonCourt"]
  J --> AC["MatchControls"]
  J --> AD["PlayerPositions"]
  J --> AE["StatsPanel"]
  J --> AF["EventLogPanel"]
  J --> AG["KeyboardShortcuts"]
```

Struktur folder utama:

```text
scorehub/
├── src/
│   ├── components/
│   │   ├── AppSidebar.tsx
│   │   ├── BadmintonCourt.tsx
│   │   ├── EventLogPanel.tsx
│   │   ├── KeyboardShortcuts.tsx
│   │   ├── MatchControls.tsx
│   │   ├── MobileBottomNav.tsx
│   │   ├── PlayerPositions.tsx
│   │   ├── ScoreDisplay.tsx
│   │   ├── StatsPanel.tsx
│   │   └── ui/
│   ├── hooks/
│   │   └── use-mobile.tsx
│   ├── lib/
│   │   ├── error-capture.ts
│   │   ├── error-page.ts
│   │   ├── score-store.ts
│   │   └── utils.ts
│   ├── routes/
│   │   ├── __root.tsx
│   │   ├── index.tsx
│   │   ├── live-score.tsx
│   │   ├── pemain.tsx
│   │   ├── pengaturan.tsx
│   │   ├── pertandingan.tsx
│   │   ├── riwayat.tsx
│   │   ├── statistik.tsx
│   │   └── turnamen.tsx
│   ├── routeTree.gen.ts
│   ├── router.tsx
│   ├── server.ts
│   ├── start.ts
│   └── styles.css
├── components.json
├── eslint.config.js
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── wrangler.jsonc
```

## Application Flow

```mermaid
sequenceDiagram
  participant User as Operator
  participant UI as Live Score UI
  participant Hook as useMatchState
  participant State as MatchState
  participant Components as Display Components

  User->>UI: Klik +1 kiri/kanan atau tekan keyboard
  UI->>Hook: addPoint(team)
  Hook->>State: Simpan snapshot ke history
  Hook->>State: Update skor, server, rally, posisi, stats, events
  Hook->>Components: Kirim state terbaru
  Components->>UI: Render skor, lapangan, statistik, event log

  User->>UI: Klik Undo atau tekan Z
  UI->>Hook: undo()
  Hook->>State: Ambil snapshot terakhir dari history
  Hook->>Components: Render state sebelumnya
```

## Core Domain Logic

Logika pertandingan berada di:

```text
src/lib/score-store.ts
```

File ini mendefinisikan beberapa tipe penting:

- `TeamSide`: sisi tim, yaitu `left` atau `right`.
- `MatchMode`: mode pertandingan, yaitu `singles` atau `doubles`.
- `ServiceCourt`: area servis, yaitu `right` atau `left`.
- `PlayerInfo`: identitas dasar pemain.
- `CourtPlayer`: pemain yang sudah dipetakan ke sisi lapangan dan status server/receiver.
- `ServiceInfo`: informasi servis aktif.
- `EventLog`: data event pertandingan.
- `MatchState`: state lengkap pertandingan.

State utama pertandingan menyimpan:

- Mode pertandingan.
- Nama tim kiri dan kanan.
- Daftar pemain kiri dan kanan.
- Posisi pemain ganda.
- Skor kiri dan kanan.
- Jumlah rally.
- Game aktif.
- Server aktif.
- Status pause.
- Waktu berjalan.
- Daftar event.
- Riwayat game.
- History snapshot untuk undo.
- Statistik tim.

## Scoring Rules

Implementasi scoring saat ini memakai pendekatan rally point:

- Setiap klik `+1 Point Kiri` menambah skor tim kiri.
- Setiap klik `+1 Point Kanan` menambah skor tim kanan.
- Tim yang memenangkan rally menjadi server berikutnya.
- Rally count bertambah setiap ada poin.
- Event baru ditambahkan ke event log.
- Snapshot state sebelumnya disimpan ke `history` agar bisa di-undo.

Untuk service court:

- Skor genap memakai court kanan.
- Skor ganjil memakai court kiri.
- Receiver court mengikuti court server.

Untuk mode ganda:

- Jika pasangan server memenangkan rally, posisi dua pemain di sisi tersebut ditukar.
- Jika penerima memenangkan rally, server berpindah ke sisi penerima.
- Informasi server dan receiver dihitung ulang dari skor, sisi server, dan posisi pemain.

## Keyboard Shortcuts

Halaman live score mendukung pintasan keyboard berikut:

| Tombol | Aksi |
| --- | --- |
| `A` | Tambah 1 poin untuk tim kiri |
| `D` | Tambah 1 poin untuk tim kanan |
| `Z` | Undo poin terakhir |
| `S` | Ganti sisi tim kiri dan kanan |
| `P` | Pause atau play timer |
| `F` | Fullscreen |

Pintasan keyboard diabaikan saat fokus berada di input atau textarea agar tidak mengganggu pengisian form.

## Routes

| Route | File | Fungsi |
| --- | --- | --- |
| `/` | `src/routes/index.tsx` | Dashboard dan akses cepat. |
| `/live-score` | `src/routes/live-score.tsx` | Halaman scoring utama. |
| `/pertandingan` | `src/routes/pertandingan.tsx` | Daftar dan pengelolaan pertandingan. |
| `/turnamen` | `src/routes/turnamen.tsx` | Tampilan turnamen dan bracket. |
| `/pemain` | `src/routes/pemain.tsx` | Daftar pemain dan tim. |
| `/riwayat` | `src/routes/riwayat.tsx` | Riwayat pertandingan. |
| `/statistik` | `src/routes/statistik.tsx` | Statistik pertandingan. |
| `/pengaturan` | `src/routes/pengaturan.tsx` | Preferensi aplikasi. |

## Main Components

### `AppSidebar`

Sidebar desktop yang berisi navigasi utama aplikasi. Komponen ini membaca pathname aktif dari TanStack Router dan memberi style aktif pada menu yang sesuai.

### `MobileBottomNav`

Navigasi bawah untuk tampilan mobile. Komponen ini menjaga akses route utama tetap mudah saat layar kecil.

### `ScoreDisplay`

Komponen display skor tim kiri atau kanan. Komponen ini menampilkan angka skor besar, nama tim, dan indikator server.

### `BadmintonCourt`

Visualisasi lapangan badminton. Komponen ini menerima `serviceInfo` untuk menampilkan posisi server, receiver, dan area servis yang aktif.

### `MatchControls`

Panel kontrol pertandingan. Pada desktop, tombol disusun horizontal. Pada mobile, tombol disusun bertingkat agar tetap nyaman ditekan.

### `PlayerPositions`

Panel posisi pemain. Komponen ini membantu operator melihat siapa yang berada di court kiri/kanan serta siapa server dan receiver.

### `StatsPanel`

Panel statistik pertandingan. Komponen ini membandingkan statistik tim kiri dan kanan dengan angka serta bar visual.

### `EventLogPanel`

Panel riwayat event. Komponen ini menampilkan waktu event, tim terkait, tipe event, dan skor pada saat event dibuat.

### `KeyboardShortcuts`

Daftar pintasan keyboard yang tersedia di halaman live score.

## Styling

Styling global berada di:

```text
src/styles.css
```

Project memakai Tailwind CSS 4 dan token warna CSS variable untuk membangun tampilan yang konsisten. Komponen UI dasar berada di:

```text
src/components/ui/
```

Folder tersebut berisi komponen seperti button, dialog, dropdown, sidebar, tabs, tooltip, table, dan komponen Radix-based lainnya.

Utility class digabungkan melalui:

```text
src/lib/utils.ts
```

Biasanya file ini menyediakan helper seperti `cn()` untuk menggabungkan class Tailwind secara aman.

## Routing

TanStack Router memakai file-based route. Root route berada di:

```text
src/routes/__root.tsx
```

Root route bertanggung jawab untuk:

- Metadata halaman.
- Link stylesheet.
- Shell HTML.
- QueryClientProvider.
- SidebarProvider.
- Layout desktop dan mobile.
- Error component.
- Not found component.

Route tree otomatis dihasilkan di:

```text
src/routeTree.gen.ts
```

File ini umumnya tidak diedit manual karena dihasilkan oleh TanStack Router tooling.

## Build and Deployment

Konfigurasi Vite berada di:

```text
vite.config.ts
```

Project memakai `@lovable.dev/vite-tanstack-config`, yang sudah mengatur plugin penting seperti TanStack Start, React, Tailwind, path alias, Cloudflare build plugin, dan konfigurasi terkait environment.

Konfigurasi Cloudflare Wrangler berada di:

```text
wrangler.jsonc
```

Nilai penting:

- `name`: nama worker/app.
- `compatibility_date`: tanggal kompatibilitas Cloudflare.
- `compatibility_flags`: termasuk `nodejs_compat`.
- `main`: entry server, yaitu `src/server.ts`.

Untuk membuat build production:

```bash
npm run build
```

Untuk preview hasil build:

```bash
npm run preview
```

## Development Notes

- Gunakan `src/lib/score-store.ts` sebagai sumber utama perubahan logic scoring.
- Gunakan komponen di `src/components/` untuk perubahan tampilan live score.
- Gunakan `src/routes/` untuk menambah halaman baru.
- Jangan edit `src/routeTree.gen.ts` secara manual kecuali benar-benar memahami proses generate TanStack Router.
- Pertahankan pemisahan antara domain logic scoring dan komponen visual agar fitur scoring tetap mudah dites dan dikembangkan.
- Untuk route baru, ikuti pola `createFileRoute()` yang sudah dipakai di route lain.
- Untuk style tombol atau varian UI, cek dulu komponen dasar di `src/components/ui/button.tsx`.

## Suggested Next Improvements

- Menambahkan penyimpanan permanen untuk match history.
- Menambahkan form setup pemain sebelum pertandingan dimulai.
- Menambahkan validasi aturan kemenangan 21 poin dan deuce.
- Menambahkan end match flow.
- Menambahkan export hasil pertandingan.
- Menambahkan unit test untuk `getServiceInfo`, `addPoint`, `undo`, dan `changeSide`.
- Menambahkan integrasi backend atau database jika data pertandingan perlu disimpan lintas perangkat.

## License

Belum ada lisensi eksplisit di repository ini. Tambahkan file `LICENSE` jika project akan dipublikasikan untuk penggunaan publik atau kolaborasi terbuka.
