# Virtual Lab AR Gejala Gelombang Cahaya

Website interaktif virtual lab berbasis **Vite, React, TypeScript, Babylon.js, WebXR, MediaPipe Gesture Recognizer, dan KaTeX**.

## Fitur utama

- 5 simulasi virtual lab berbasis cahaya laser:
  - Pemantulan cahaya laser
  - Pembiasan cahaya laser
  - Interferensi cahaya laser dua celah
  - Difraksi cahaya laser satu celah
  - Polarisasi cahaya laser
- Tiap lab memiliki:
  - Panduan praktikum
  - Landasan teori dengan persamaan LaTeX
  - Simulasi Babylon.js
  - Panel hasil teori otomatis
- Materi teori sudah memuat konsep ringkas dari sumber kredibel seperti OpenStax University Physics Volume 3, Encyclopaedia Britannica, dan Physics LibreTexts.
- Warna laser dihitung dari panjang gelombang cahaya tampak 380 sampai 750 nm.
- Parameter ukuran dibuat lebih realistis:
  - Panjang gelombang: nm
  - Lebar celah: µm
  - Jarak dua celah: mm
  - Pergeseran slit dan layar: cm
  - Jarak layar: m
  - Indeks bias medium
  - Panjang bidang cermin dan ketebalan medium: cm
  - Sudut sumbu filter polarisasi dan sudut analisator: derajat
  - Intensitas sumber cahaya: persen
- Panel **Hasil teori** menampilkan hasil hitung otomatis:
  - Hukum pemantulan: theta datang = theta pantul
  - Hukum Snellius: sudut bias atau pemantulan internal total
  - Interferensi dua celah: jarak terang berurutan
  - Difraksi satu celah: posisi minimum pertama
  - Polarisasi: intensitas setelah filter pertama dan analisator berdasarkan Hukum Malus
- Interferensi memakai laser, dua celah, dan layar dengan pola terang-gelap berdasarkan persamaan optika.
- Difraksi memakai laser, satu celah, dan layar dengan pola terang pusat berdasarkan fungsi sinc kuadrat.
- Polarisasi memakai sumber cahaya, filter polarisasi, analisator, amplitudo gelombang, layar keluaran, dan indikator intensitas.
- Tombol mode AR WebXR tersedia jika perangkat dan browser mendukung.
- Gesture kamera memakai MediaPipe dan tidak memakai swipe.

## Mapping gesture kamera terbaru

| Gesture tangan | Aksi |
|---|---|
| Telapak terbuka / Open Palm | Tampilkan atau sembunyikan panel variabel AR |
| Jari telunjuk ke atas / Pointing Up | Pilih variabel berikutnya |
| Dua jari / Victory | Pilih variabel sebelumnya |
| Jempol atas / Thumb Up | Tambah nilai variabel aktif |
| Jempol bawah / Thumb Down | Kurangi nilai variabel aktif |
| Pinch ibu jari dan telunjuk | Tampilkan panel dan kunci fokus kontrol |
| Kepalan tangan / Fist | Tampilkan panel kontrol |
| Dua tangan menjauh | Zoom in visualisasi AR |
| Dua tangan mendekat | Zoom out visualisasi AR |

Gesture membutuhkan izin kamera dan harus dijalankan melalui HTTPS atau `localhost`.

## Cara menjalankan

```bash
npm install
npm run dev
```

Buka:

```text
http://localhost:5173
```

## Cara build produksi

```bash
npm run build
npm run preview
```

## Catatan skala visual

Ukuran fisik celah optik sangat kecil. Karena itu, celah divisualkan lebih besar agar terlihat di layar. Namun, perhitungan pola interferensi dan difraksi tetap memakai ukuran nyata dalam nm, µm, mm, cm, dan meter.

Pada modul polarisasi, amplitudo keluaran divisualkan dari intensitas relatif menurut Hukum Malus. Perhitungan memakai persamaan:

```text
I1 = 1/2 I_awal
I2 = I1 cos² θ
```

## Catatan jika simulasi atau gesture belum berjalan

1. Jalankan aplikasi melalui `npm run dev`, bukan langsung membuka file HTML.
2. Gunakan Chrome atau Edge terbaru.
3. Izinkan akses kamera saat mengaktifkan gesture.
4. Untuk mode AR, gunakan perangkat dan browser yang mendukung WebXR.
5. Jika kamera gesture tidak aktif, coba jalankan di `localhost` atau HTTPS.
6. Gunakan tombol uji pada panel gesture untuk mencoba mapping tanpa kamera.

## Mode tema

Aplikasi mendukung mode gelap dan mode terang. Pilihan tema disimpan di `localStorage` dengan key `wave-ar-virtual-lab-theme`.

## Pembaruan V5

- Menu **Landasan Teori** kini menampilkan blok **Konsep 2D Interaktif** di bagian paling atas.
- Setiap materi memiliki simulasi 2D berbasis slider: pemantulan, pembiasan, interferensi, difraksi, dan polarisasi.
- Simulasi 2D pada menu materi dapat digeser dan diubah-ubah tanpa masuk ke mode AR.
- Menu simulasi 3D/AR dan gesture tangan tetap dipertahankan.

