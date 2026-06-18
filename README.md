# 📊 Dashboard Guru

Dashboard Guru adalah aplikasi web untuk menampilkan senarai 85 orang guru dengan informasi jantina (lelaki/perempuan) dan mata pelajaran yang diajar. Aplikasi ini terintegrasi dengan Supabase sebagai backend database.

## ✨ Fitur

- 📋 Senarai 85 guru dengan data lengkap
- 🔍 Carian guru mengikut nama (real-time)
- 👨👩 Filter mengikut jantina (Lelaki/Perempuan)
- 📚 Filter mengikut mata pelajaran
- 📊 Statistik guru (jumlah, lelaki, perempuan)
- 🎨 UI yang menarik dan responsif
- 📱 Mobile-friendly design
- ⚡ Real-time data dari Supabase
- 🔄 Combined filters (jantina + mata pelajaran + carian)

## 🛠️ Tech Stack

- **Frontend:** React 18
- **Database:** Supabase (PostgreSQL)
- **Styling:** CSS3 (Mobile-responsive)
- **Deployment:** Vercel / GitHub Pages / Any hosting

## 🚀 Quick Start

### 1. Prerequisites

- Node.js (v14 atau lebih tinggi)
- Git
- Supabase Account (sudah ada - URL: https://brclgnfkcmveerkbetey.supabase.co)

### 2. Clone Repository

```bash
git clone https://github.com/sitifaizah606/dashboard-guru.git
cd dashboard-guru
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Setup Environment Variables

Buat file `.env.local` di root project dan tambah:

```env
REACT_APP_SUPABASE_URL=https://brclgnfkcmveerkbetey.supabase.co
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

**Dapatkan Anon Key:**
1. Buka [Supabase Dashboard](https://supabase.com/dashboard)
2. Pilih project: `i-Nilai`
3. Pergi ke **Settings** → **API**
4. Copy **Anon Key** (bukan Secret key)
5. Paste di `.env.local`

### 5. Run Development Server

```bash
npm start
```

Aplikasi akan membuka di `http://localhost:3000`

## 📁 Struktur Project

```
dashboard-guru/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx       # Main dashboard component
│   │   ├── GuruTable.jsx       # Table display component
│   │   └── FilterBar.jsx       # Filter controls component
│   ├── config/
│   │   └── supabase.js         # Supabase client setup
│   ├── services/
│   │   └── guruService.js      # API calls & business logic
│   ├── styles/
│   │   ├── Dashboard.css       # Dashboard styles
│   │   ├── GuruTable.css       # Table styles
│   │   └── FilterBar.css       # Filter styles
│   ├── App.js                  # App component
│   ├── App.css                 # App styles
│   ├── index.js                # React entry point
│   └── index.css               # Global styles
├── .env.local                  # Environment variables (git ignored)
├── .gitignore                  # Git ignore file
├── package.json                # Project dependencies
└── README.md                   # This file
```

## 🎯 Fitur Detail

### Dashboard Layout
- **Header:** Tajuk "Dashboard Guru" dengan jumlah total guru
- **Statistics Cards:** 3 card menunjukkan:
  - Total guru
  - Jumlah guru lelaki
  - Jumlah guru perempuan
- **Filter Bar:** 3 input untuk filter
- **Results Info:** Menunjukkan jumlah hasil yang ditampilkan
- **Guru Table:** Jadual dengan 85 data guru

### Filter & Carian
- **Carian Nama:** Real-time search (case-insensitive)
- **Filter Jantina:** Pilih Lelaki atau Perempuan
- **Filter Mata Pelajaran:** Pilih dari dropdown dengan semua subjek
- **Reset Filter:** Button untuk clear semua filter
- **Combined Filters:** Boleh combine multiple filters sekaligus

### Data Columns
- **No.:** Nomor urut (1-85)
- **Nama Guru:** Nama dengan avatar (huruf pertama nama)
- **Jantina:** Lelaki/Perempuan dengan badge warna + emoji
- **Mata Pelajaran:** Subject dengan badge styling

### Mata Pelajaran
1. Matematik (15 guru)
2. Bahasa Inggeris (15 guru)
3. Bahasa Melayu (15 guru)
4. Sains (15 guru)
5. Sejarah (15 guru)
6. Seni dan Rekabentuk (10 guru)

## 📋 Database Schema

### Table: `guru`

```sql
CREATE TABLE guru (
  id BIGSERIAL PRIMARY KEY,
  nama VARCHAR(255) NOT NULL,
  jantina VARCHAR(20) NOT NULL CHECK (jantina IN ('Lelaki', 'Perempuan')),
  mata_pelajaran VARCHAR(100) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_guru_jantina ON guru(jantina);
CREATE INDEX idx_guru_mata_pelajaran ON guru(mata_pelajaran);
CREATE INDEX idx_guru_nama ON guru(nama);
```

## 🔧 API Service Methods

Semua methods di `src/services/guruService.js`:

```javascript
// Ambil semua guru
await guruService.getAllGuru();

// Filter by jantina
await guruService.getGuruByJantina('Lelaki');

// Filter by mata pelajaran
await guruService.getGuruByMataPelajaran('Matematik');

// Cari guru
await guruService.searchGuru('Ahmad');

// Tambah guru baru
await guruService.addGuru({ nama, jantina, mata_pelajaran });

// Update guru
await guruService.updateGuru(id, { nama, jantina, mata_pelajaran });

// Delete guru
await guruService.deleteGuru(id);

// Dapatkan senarai mata pelajaran
await guruService.getMataPelajaranList();
```

## 🚀 Deployment

### Deploy ke Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Login ke Vercel
vercel login

# Deploy
vercel
```

Seterusnya ikuti prompt dan set environment variables di Vercel dashboard.

### Deploy ke GitHub Pages

```bash
npm run build
npm install --save-dev gh-pages
```

Tambah di `package.json`:
```json
"homepage": "https://sitifaizah606.github.io/dashboard-guru",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

```bash
npm run deploy
```

## 🔐 Security Notes

- **JANGAN** commit `.env.local` ke repository
- `.env.local` sudah ada di `.gitignore`
- Pastikan **Anon Key** aman dan jangan share publicly
- Untuk production, setup **RLS (Row Level Security)** di Supabase

## 🐛 Troubleshooting

### Data tidak muncul
- ✓ Periksa Anon Key di `.env.local` betul
- ✓ Pastikan `.env.local` disimpan di root project
- ✓ Restart server: `npm start`
- ✓ Check Supabase dashboard - pastikan table `guru` ada data

### Error "Supabase URL dan Anon Key tidak didapati"
- ✓ Semak `.env.local` file ada
- ✓ Semak format variable name: `REACT_APP_SUPABASE_URL` dan `REACT_APP_SUPABASE_ANON_KEY`
- ✓ Restart development server

### Filter tidak bekerja
- ✓ Clear browser cache (Ctrl+Shift+Delete)
- ✓ Check console untuk error messages (F12)
- ✓ Pastikan data di Supabase loadable

### Mobile view tidak responsive
- ✓ Browser dev tools: Press F12 → Toggle device toolbar (Ctrl+Shift+M)
- ✓ Test di different screen sizes

## 📝 License

MIT License - Bebas digunakan untuk tujuan pendidikan

## 👨‍💻 Author

**Siti Faizah** - [GitHub](https://github.com/sitifaizah606)

## 📧 Support

Jika ada issue atau pertanyaan, sila buka **GitHub Issue** di repository ini.

---

**Dibuat dengan ❤️ untuk pendidikan Malaysia**

🎓 Happy Learning! 🎓