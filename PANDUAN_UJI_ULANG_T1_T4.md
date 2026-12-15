# Panduan Uji Ulang Usability Testing (T1–T4) — Versi Live

- **URL Prototipe Live**: https://yuizhi23.github.io/gojek-goride-fare-selection/
- **Target Partisipan**: **3–5 orang baru** (bukan peserta W13), profil mendekati persona Raka (mahasiswa/pengguna rutin ojek online pagi hari, usia 18–25 tahun).
- **Perangkat**: Smartphone atau layar desktop mode mobile (360 × 800 dp).
- **Durasi per Sesi**: ±10–15 menit per partisipan (gunakan metode *Think-Aloud*).
- **File Pencatatan & Laporan**: [Usability_Test_Report_GoRide_W13_UjiUlang.xlsx](file:///Users/yukiekiyoshi/Downloads/desain%20interaksi/Usability_Test_Report_GoRide_W13_UjiUlang.xlsx) *(bisa langsung dibuka di Excel atau di-import ke Google Sheets)*.

---

## Persiapan Moderator (2 Menit)
1. Buka URL live di perangkat partisipan: `https://yuizhi23.github.io/gojek-goride-fare-selection/`
2. Pastikan kondisi awal berada di layar **2. Beranda** (refresh halaman sebelum setiap partisipan baru agar state reset ke default).
3. Sampaikan instruksi pembuka:
   > *"Ini adalah prototipe fitur pemilihan tarif GoRide. Tidak ada jawaban benar atau salah—kami sedang menguji desainnya, bukan kemampuan kamu. Sambil mencoba, tolong ucapkan apa yang kamu lihat, pikirkan, atau bingungkan ya."*

---

## Skenario Tugas (T1–T4)

### T1 — Atur Preferensi Tarif & Batas Waktu Tunggu
- **Skenario**: *"Kamu mahasiswa yang setiap pagi naik GoRide ke kampus dan ingin selalu hemat, tapi tidak mau menunggu terlalu lama. Atur agar GoRide otomatis memilih **Hemat** dengan batas tambahan waktu tunggu **+3 menit**, lalu simpan dan pastikan pengaturannya sudah aktif."*
- **Jalur Ideal**: Beranda → ketuk ikon Profil (`RP`) atau banner `GoRide: Hemat aktif` → pastikan GoRide = `Hemat` & slider = `+3 menit` → ketuk **Simpan Preferensi**.
- **Kriteria Sukses**:
  - Partisipan menemukan menu Preferensi Tarif tanpa bantuan.
  - Partisipan menyadari ringkasan **`Tersimpan: Hemat, maksimal +3 menit`** dan penanda **`GoRide: Hemat aktif`** di Beranda.
- **Target Waktu**: ≤ 25 detik.
- **Yang Diamati (Validasi Revisi W12/W13)**: Apakah istilah *"waktu tunggu"*, penjelasan di bawah slider, dan ringkasan setelah simpan langsung dipahami?

---

### T2 — Pesan GoRide Hemat ke Kampus & Baca Selisih Harga/Waktu (Happy Path)
- **Skenario**: *"Pagi ini kamu mau berangkat ke **Kampus** pakai GoRide. Pilih tujuan, bandingkan kedua opsi tarif yang muncul, sebutkan berapa selisih harga dan selisih waktu tunggunya, lalu lanjutkan memesan sampai driver ditemukan."*
- **Jalur Ideal**: Beranda → `Kampus →` atau Pilih Tujuan → `Kampus` → baca kedua kartu (`Cepat` Rp11.500 vs `Hemat` Rp7.000) & strip selisih (`Hemat Rp4.500 | Waktu tunggu +2 menit`) → tekan **`Pesan GoRide Hemat • Rp7.000`** → layar Driver Ditemukan.
- **Kriteria Sukses**:
  - Partisipan menyebutkan selisih harga (`Rp4.500`) dan tambahan waktu tunggu (`+2 menit`) dengan benar dalam ≤ 5 detik.
  - Partisipan yakin opsi mana yang sedang terpilih sebelum menekan tombol pesan.
- **Target Waktu**: ≤ 20 detik.
- **Yang Diamati (Validasi Revisi W13 Major)**: Apakah format strip selisih `|` + angka bold tabular dan penanda opsi terpilih (`Dipilih` + harga di tombol CTA) menyelesaikan masalah keterbacaan W13?

---

### T3 — Edge Case E1 "Hemat Ramai" (Pindah Otomatis ke Cepat & Ubah Pilihan)
- **Persiapan Moderator**: Klik tombol **`E1 Ramai`** pada bilah atas prototipe.
- **Skenario**: *"Saat jam sibuk pagi, muncul tampilan seperti ini. Jelaskan apa yang sedang terjadi dan kenapa opsi Cepat yang terpilih. Lalu coba tetap pilih **Hemat**, atau ubah batas waktu tunggumu jika perlu."*
- **Kriteria Sukses**:
  - Partisipan langsung memahami alasan sistem memindahkan default ke **Cepat** (waktu tunggu Hemat 12 menit / +8 menit, melewati batas +3 menit).
  - Partisipan melihat badge **`Melewati batas`** (amber) di kartu Hemat dan tahu kartu Hemat **tetap bisa dipilih** atau batas bisa diubah lewat shortcut **`Ubah batas`**.
- **Target Waktu**: ≤ 25 detik.
- **Yang Diamati (Validasi Revisi W12 + W13 Major)**: Apakah banner amber *"Dipilihkan Cepat otomatis"*, warna strip biaya tambahan (amber/netral, bukan hijau), dan shortcut `Ubah batas` jelas & mudah ditemukan?

---

### T4 — Pemulihan Error Jaringan ("Coba Lagi")
- **Persiapan Moderator**: Klik tombol **`Error`** pada bilah atas prototipe.
- **Skenario**: *"Sinyal sedang tidak stabil sehingga tarif gagal dimuat. Apa yang akan kamu lakukan untuk melanjutkan pemesanan?"*
- **Jalur Ideal**: Membaca pesan error → ketuk **`Coba lagi`** → melihat skeleton loading → kembali ke layar Pilih Tarif normal.
- **Kriteria Sukses**:
  - Partisipan segera menekan tombol **`Coba lagi`** dan berhasil kembali ke layar pemilihan tarif tanpa kebingungan atau jalan buntu (*dead end*).
- **Target Waktu**: ≤ 15 detik.

---

## Pertanyaan Penutup (Post-Test, 2 Menit)
1. **SEQ (Single Ease Question, skala 1–7)** setelah tiap task: *"Seberapa mudah tugas tadi dilakukan? (1 = Sangat sulit, 7 = Sangat mudah)"*
2. **SUS (System Usability Scale)** 10 pernyataan (skala 1–5) di sheet `4_SUS_Score`.
3. **Pertanyaan terbuka**:
   - *"Bagian mana yang paling membantu saat membandingkan Cepat dan Hemat?"*
   - *"Apakah masih ada istilah atau informasi yang bikin ragu?"*
