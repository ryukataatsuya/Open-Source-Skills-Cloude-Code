# Security Policy

## Ruang lingkup

Dokumen ini berlaku untuk skill dan template dalam project Open-Skill-Cloude-code.

## Praktik yang diwajibkan

- Jangan menyimpan secret, token, password, atau private key di source atau aset.
- Jangan memuat dependency atau skrip dari source yang tidak dapat diverifikasi.
- Jangan mengirim data pengguna ke service pihak ketiga tanpa persetujuan.
- Gunakan HTTPS untuk aset dan endpoint eksternal.
- Hindari `innerHTML` pada konten yang berasal dari pengguna.
- Validasi seluruh parameter URL yang digunakan untuk konfigurasi.
- Pastikan fitur WebGL atau Canvas memberikan fallback yang aman.
- Lepaskan resource browser yang sudah tidak digunakan.

## Template

Template bawaan tidak melakukan network request, menyimpan data, atau menyisipkan credential.

## Pelaporan kerentanan

Laporkan kerentanan privat kepada maintainer project melalui kanal privat yang disediakan. Jangan mempublikasikan detail kerentanan atau contoh eksploitasi sebelum perbaikan tersedia.

Cantumkan:

- Versi atau commit yang terdampak.
- Langkah reproduksi.
- Dampak yang diperkirakan.
- Konfigurasi browser atau device yang relevan.

## Respons

Target umum untuk laporan yang valid:

- Konfirmasi awal dalam 3 hari kerja.
- Penilaian dampak dan rencana perbaikan sesegera mungkin.
- Pengungkapan koordinasi setelah patch tersedia.
