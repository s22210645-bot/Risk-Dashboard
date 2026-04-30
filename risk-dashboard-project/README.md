# Risk Management Dashboard
**PT Top Mandiri Perkasa · Top Swalayan Kolaka**

Final Project Mata Kuliah Risk Management.

---

## 🚀 Cara Menjalankan dengan Live Server (VS Code)

### Langkah-langkah:

1. **Extract** file zip ini ke folder mana saja (contoh: `Documents/risk-dashboard-project/`).

2. **Buka folder** di VS Code:
   - `File → Open Folder...` → pilih folder hasil extract.

3. **Install extension Live Server** (jika belum):
   - Buka tab Extensions (`Ctrl+Shift+X`).
   - Cari **"Live Server"** by Ritwick Dey.
   - Klik **Install**.

4. **Jalankan Live Server**:
   - Klik kanan file `index.html` di Explorer.
   - Pilih **"Open with Live Server"**.
   - Atau klik tombol **"Go Live"** di status bar bawah VS Code.

5. Browser akan otomatis terbuka di `http://127.0.0.1:5500/index.html`.

6. **Login dengan kredensial demo:**
   - Admin: `admin` / `admin123` (full akses CRUD)
   - User: `user` / `user123` (read-only + export)

---

## ⚠️ PENTING: Butuh Koneksi Internet

Project ini menggunakan **CDN** (Content Delivery Network) untuk:
- React 18
- Tailwind CSS
- Lucide Icons
- Babel (untuk transpile JSX di browser)
- Google Fonts (Fraunces)

Pastikan komputer terhubung ke internet saat pertama kali membuka. Setelah loading awal selesai, dashboard akan berjalan normal.

---

## 📂 Struktur File

```
risk-dashboard-project/
├── index.html      ← Entry point (buka file ini dengan Live Server)
├── app.jsx         ← React component utama (semua logika ada di sini)
└── README.md       ← Dokumentasi ini
```

---

## ✅ Fitur Lengkap (Sesuai Checklist)

| # | Fitur | Lokasi di Dashboard |
|---|---|---|
| 1 | Asset bisa diinput & dilihat | Tab **Aset** |
| 2 | Vulnerability bisa diinput & dilihat | Tab **Kerentanan** |
| 3 | Threat bisa diinput & dilihat | Tab **Ancaman** |
| 4 | Relasi Asset → Vuln → Threat berfungsi | Drill-down di Risk Register |
| 5 | Risk Score = Likelihood × Impact | Otomatis di tab Ancaman |
| 6 | Risk level (Rendah/Sedang/Tinggi) | Otomatis kategorisasi |
| 7 | Risk Matrix 3×3 berwarna | Tab **Risk Matrix** |
| 8 | Drill-down detail risiko | Tab **Risk Register** (klik baris) |
| 9 | Filter by kategori | Setiap section |
| 10 | Control bisa diinput & terhubung | Tab **Kontrol** |
| 11 | Export PDF/Excel | Tombol di tab Risk Register |
| 12 | Login & role (Admin/User) | Login screen |
| 13 | README dokumentasi | Tab **Dokumentasi** |

---

## 🎯 Studi Kasus

**PT Top Mandiri Perkasa** adalah perusahaan supermarket yang berdiri sejak **2006** di Kolaka, dengan brand **Top Swalayan Kolaka**.

Data risiko dalam dashboard didasarkan pada wawancara langsung dengan manajemen perusahaan, mencakup:
- Sistem POS outsource (migrasi dari server lokal)
- Insiden mati lampu, server down, sinkronisasi stok
- Kontrol existing: genset, antivirus, backup harian, login 3-tier, SOP gangguan
- Profil ancaman eksternal & human error

---

## 🛠️ Troubleshooting

**Tampilan kosong / blank putih?**
- Pastikan terhubung ke internet (CDN harus bisa diakses).
- Buka Developer Tools (F12) → tab Console → lihat error message.
- Refresh dengan `Ctrl+Shift+R` (hard reload).

**Tidak bisa Live Server?**
- Pastikan extension Live Server sudah terpasang dan ENABLED.
- Coba buka file `index.html` langsung di browser via `file://` (sebagian fitur mungkin terbatas, lebih baik pakai Live Server).

**Data hilang setelah refresh?**
- Ini normal — data disimpan di state React (in-memory), bukan database. Refresh akan reset ke data awal dari wawancara.

---

## 👥 Tim Pengembang

Dibuat untuk Final Project mata kuliah **Risk Management**.

Sumber data: Wawancara dengan **Arnold Repasy** (interviewer) dan pihak manajemen PT Top Mandiri Perkasa.
