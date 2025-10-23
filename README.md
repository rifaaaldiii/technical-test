# Dashboard Manajemen Produk

Dashboard manajemen produk berbasis Next.js, React, TypeScript, dan Ant Design. Tampilan profesional, mendukung mode gelap/terang, real-time data, dan desain responsif.

## Fitur

- UI modern & minimalis
- Mode gelap/terang
- Desain responsif
- CRUD produk
- Pencarian real-time
- Paginasi data
- Autentikasi (Firebase, Google OAuth)
- Optimistic UI updates
- TypeScript

## Persyaratan

- Node.js >= 18
- npm >= 8
- Git

## Instalasi

```bash
git clone <url-repository>
cd technical-test-fe
npm install
```

Buat file `.env.local` di root, isi dengan konfigurasi Firebase dan API:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FIREBASE_APP_ID=...
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
EXTERNAL_API_BASE_URL=...
```

## Menjalankan

```bash
npm run dev       # Development
npm run build     # Build production
npm start         # Run production
```

Script lain: `npm run lint`, `npm run type-check`, `npm run analyze`

## Struktur

```
technical-test-fe/
├── app/
├── components/
├── lib/
├── public/
├── .env.local
└── ...
```

## Desain

- Primary: `#3b82f6`
- Success: `#10b981`
- Warning: `#f59e0b`
- Error: `#ef4444`
- Font: Inter (Google Fonts)

## Konfigurasi

- Isi konfigurasi Firebase & API di `.env.local`
- Setup Firebase Auth (Google provider) melalui Firebase Console

## Penggunaan

- Registrasi & login (email/password atau Google)
- Kelola produk: lihat, cari, tambah, edit, hapus
- Mode terang/gelap (toggle di header)

## Troubleshooting

- Port 3000 digunakan: `npx kill-port 3000`
- Error autentikasi: cek `.env.local` & Firebase Console
- Masalah API: cek `EXTERNAL_API_BASE_URL` dan API eksternal
- Error build: `rm -rf .next node_modules package-lock.json && npm install`

Terima kasih.# technical-test
