# Gesture Engine

Folder ini menyiapkan kontrol gesture kamera berbasis MediaPipe Gesture Recognizer. Versi terbaru tidak lagi memakai swipe. Kontrol dibuat dari bentuk tangan statis agar lebih mudah digunakan saat mode AR.

Alur kontrol:

```text
Camera stream
→ MediaPipe Gesture Recognizer
→ Gesture action mapper
→ React state parameter
→ Visualisasi Babylon.js diperbarui
```

Mapping kontrol AR:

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

Catatan: panel AR masih menyediakan tombol uji agar mapping gesture bisa dicoba tanpa kamera. Gesture kamera membutuhkan HTTPS atau localhost karena browser membatasi akses kamera.
