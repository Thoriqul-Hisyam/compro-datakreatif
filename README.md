This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Setup Google Sheets Lead Capture

Semua tombol WhatsApp (CTWA) di website ini mewajibkan pengunjung mengisi form singkat (Nama, Faskes, No. WhatsApp) sebelum diarahkan ke WhatsApp. Data form tersebut juga dikirim ke Google Sheets lewat sebuah Google Apps Script Web App. Ikuti langkah ini sekali saja untuk menyambungkannya ke [Sheet leads](https://docs.google.com/spreadsheets/d/1NmM2Y7-cuEe_H8KQJzCjntJ947m6tsmND-v96yBxHco/edit):

1. Buka Sheet tersebut → menu **Extensions > Apps Script**.
2. Hapus isi editor, lalu tempel kode ini:

   ```javascript
   function doPost(e) {
     var ss = SpreadsheetApp.getActiveSpreadsheet();
     var sheet = ss.getSheetByName("Leads") || ss.insertSheet("Leads");
     if (sheet.getLastRow() === 0) {
       sheet.appendRow(["Timestamp", "Nama", "Faskes", "WhatsApp", "Email", "Kebutuhan", "Sumber"]);
     }
     var data = JSON.parse(e.postData.contents);
     sheet.appendRow([
       data.timestamp || new Date().toISOString(),
       data.nama || "",
       data.faskes || "",
       data.whatsapp || "",
       data.email || "",
       data.kebutuhan || "",
       data.source || "",
     ]);
     return ContentService.createTextOutput(JSON.stringify({ status: "ok" })).setMimeType(
       ContentService.MimeType.JSON
     );
   }
   ```

3. Klik **Deploy > New deployment**. Pilih tipe **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Klik **Deploy**, izinkan akses yang diminta, lalu copy **Web app URL** yang muncul (formatnya `https://script.google.com/macros/s/XXXXX/exec`).
5. Isi URL tersebut sebagai `SHEETS_WEBHOOK_URL` di file `.env.local` (copy dari `.env.example`), lalu deploy ulang / restart server.

Setiap kali form dikirim (dari modal WhatsApp mana pun, atau Formulir Pengajuan Demo), satu baris baru otomatis masuk ke tab "Leads" pada Sheet tersebut.

## Deploy dengan Docker

Pastikan file `.env` sudah berisi `SHEETS_WEBHOOK_URL` (lihat bagian di atas), lalu:

```bash
docker compose up --build
```

Ini akan build image dari `Dockerfile` dan menjalankan container dengan environment variable dari `.env` (lewat `env_file` di `docker-compose.yml`), lalu app tersedia di [http://localhost:3000](http://localhost:3000).

> **Catatan**: `SHEETS_WEBHOOK_URL` dibaca saat request masuk (runtime), bukan saat `docker build`. Jadi env var-nya harus disuntikkan saat container **dijalankan**, bukan lewat file yang di-copy ke dalam image — makanya `.env*` sengaja tidak ikut ke-copy ke image (lihat `.dockerignore`).

Tanpa docker-compose, cara manualnya:

```bash
docker build -t simrs-id .
docker run --env-file .env -p 3000:3000 simrs-id
```

### Deploy otomatis (GitHub Actions → VPS)

`docker-compose.yml` di atas hanya untuk build/test **lokal**. Deploy produksi lewat `.github/workflows/deploy.yml` bekerja beda: workflow itu build image → push ke Docker Hub → SSH ke VPS → generate `docker-compose.yml` baru **di VPS** lewat heredoc, lalu `docker compose up -d`. `.env` di komputer lokal tidak pernah ikut ter-push ke git (gitignored), jadi env var untuk production harus lewat **GitHub Actions Secret**, bukan file `.env`.

Tambahkan secret ini di repo GitHub → **Settings > Secrets and variables > Actions**:

- `SHEETS_WEBHOOK_URL` — value-nya sama dengan yang ada di `.env` lokal Anda.

Workflow akan otomatis menyuntikkan secret ini sebagai environment variable ke container di VPS setiap kali push ke `main`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
