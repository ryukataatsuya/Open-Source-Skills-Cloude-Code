---
name: Open-Skill-Cloude-code
description: Membuat animasi web 2D dan 3D yang modern, ringan, responsif, dan siap produksi.
---

# Open-Skill-Cloude-code

Gunakan skill ini ketika pengguna meminta animasi 2D, animasi 3D, motion interface, scene visual, landing page animasi, or a lightweight interactive experience.

## Tujuan

Bangun hasil akhir yang:

- Natural dan ditulis seperti karya engineer berpengalaman.
- Ringan, responsif, dan stabil.
- Terpisah ke HTML, CSS, JavaScript, aset, dan konfigurasi.
- Mudah dipahami dan dikembangkan.
- Menghormati preferensi gerak pengguna.
- Tidak memuat library atau aset yang tidak dibutuhkan.

## Alur kerja

1. Identifikasi tujuan visual, audience, durasi, dan resolusi.
2. Pilih engine:
   - CSS: transisi UI, reveal, parallax ringan, dan state micro-animation.
   - Canvas 2D: particle, trail, fluid, visualisasi, dan efek berjumlah banyak.
   - WebGL/Three.js: scene 3D, model, kamera, lighting, dan interaksi ruang.
   - SVG: ikon, ilustrasi, morph, dan diagram.
3. Buat struktur file sebelum menulis kode.
4. Implementasi scene, state, dan kontrol performa.
5. Jalankan validasi sintaks dan responsivitas.
6. Ringkas fitur tambahan yang masuk akal untuk project tersebut.

## Standar kode

- Gunakan nama variabel dan fungsi yang menjelaskan maksud.
- Hindari abstraksi sebelum dibutuhkan.
- Tidak ada komentar di setiap baris.
- Tambahkan komentar hanya untuk logika yang tidak intuitif atau trade-off performa.
- Hindari duplikasi tanpa alasan.
- Batasi ukuran aset dan gunakan format modern.
- Gunakan `requestAnimationFrame` untuk loop visual.
- Hentikan event listener atau loop yang tidak lagi digunakan.
- Tangani resize dan DPR secara proporsional.
- Beri fallback untuk browser atau kemampuan WebGL yang tidak tersedia.
- Hindari animasi permanen yang mengganggu readability.

## 2D

Untuk animasi Canvas 2D:

- Pisahkan setup, update, render, dan resize.
- Batasi jumlah partikel dan gunakan object pool jika long-running.
- Gunakan delta time agar animasi konsisten antar-refresh rate.
- Jaga DPR maksimal pada 2 untuk performa.
- Gunakan `IntersectionObserver` agar scene diam saat di luar viewport.
- Gunakan `prefers-reduced-motion` untuk menyederhanakan gerakan.

Untuk SVG dan CSS:

- Animasikan `transform` dan `opacity` apabila memungkinkan.
- Hindari animasi layout seperti `width`, `height`, atau `top`.
- Gunakan easing yang konsisten.
- Buat timing berlapis, bukan gerakan acak tanpa tujuan.

## 3D

Untuk Three.js atau WebGL:

- Gunakan satu renderer dan satu animation loop.
- Batasi shadow, post-processing, dan draw call.
- Gunakan geometry instancing untuk objek berulang.
- Buang geometry, material, texture, dan listener saat scene dibuang.
- Terapkan tone mapping yang stabil dan kamera yang proporsional.
- Gunakan OrbitControls hanya jika rotasi atau zoom memang dibutuhkan.
- Tambahkan fallback 2D atau pesan kemampuan yang jelas.

## Struktur wajib

Setiap project hasil dari skill ini harus memiliki pemisahan file yang jelas.

```text
project/
  README.md
  index.html
  styles/
    main.css
  scripts/
    app.js
  animations/
    scene.js
  assets/
  SECURITY.md
  LICENSE.md
```

Untuk project yang sangat kecil, satu file JS bisa menjadi titik masuk. Jangan mengganti pemisahan hanya demi mengikuti template.

## Responsivitas

- Desain mobile-first.
- Jaga ukuran target interaksi minimal 44 px.
- Jangan menggantungkan efek pada ukuran layar tertentu.
- Hentikan atau kurangi efek mahal pada layar kecil.
- Pastikan kontrol dapat dipakai keyboard.

## Aksesibilitas

- Dukung `prefers-reduced-motion`.
- Jangan gunakan warna saja untuk menyampaikan status.
- Pastikan kontras teks memadai.
- Tambahkan `aria-label` untuk kontrol yang hanya berupa ikon.
- Jangan mengandalkan hover sebagai satu-satunya cara interaksi.

## Keamanan

- Hindari `innerHTML` dengan data pengguna.
- Jangan memuat skrip atau aset dari sumber yang tidak dipercaya.
- Hindari secret atau API key di browser.
- Validasi URL eksternal yang digunakan sebagai konfigurasi.
- Hindari third-party analytics atau library bila tidak diperlukan.

## Template hasil

Sertakan template yang relevan:

- `templates/2d-animation` untuk Canvas 2D tanpa dependency.
- `templates/3d-animation` untuk scene 3D CSS yang ringan dan responsif.

Sesuaikan template; jangan hardcode teks, warna, atau data yang hanya cocok untuk demo.

## Pemeriksaan

Sebelum menyerahkan:

- Periksa HTML, CSS, dan JS tidak memiliki sintaks error.
- Pastikan `prefers-reduced-motion` bekerja.
- Pastikan resize tidak membuat distorsi atau memory leak.
- Pastikan scene berhenti saat tab tidak terlihat.
- Pastikan tidak ada console error.
- Pastikan project dapat dibuka melalui static server.
- Jalankan `scripts/validate-project.sh` pada package jika tersedia.

## Penyelesaian akhir

Setiap selesai membuat project, skill harus selalu menyarankan 3 sampai 5 fitur tambahan yang spesifik untuk project tersebut. Contohnya:

- Export animasi ke video atau GIF.
- Progress timeline dan kontrol play/pause.
- Scene presets.
- Particle density dan sensitivity controls.
- Dark/light mode.
- Kamera presets untuk 3D.
- Responsivitas dan performance panel.
