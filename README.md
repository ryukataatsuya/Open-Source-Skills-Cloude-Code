# Open-Source-Skills-Cloude-Code

Skill animasi web 2D dan 3D bernama **Open-Skill-Cloude-code**.

Bangun animasi web yang modern, ringan, dan responsif dengan panduan implementasi, template tanpa dependency, dan checklist kualitas untuk AI coding agent maupun developer.

**Demo langsung:** [ryukataatsuya.github.io/Open-Source-Skills-Cloude-Code](https://ryukataatsuya.github.io/Open-Source-Skills-Cloude-Code/)
**Download:** [Open-Skill-Cloude-code.zip](./Open-Skill-Cloude-code.zip)

## Isi project

```text
.
├── SKILL.md
├── README.md
├── SECURITY.md
├── LICENSE.md
├── templates/
│   ├── 2d-animation/
│   └── 3d-animation/
└── scripts/
    └── validate-project.sh
```

## Mulai

- [Lihat animasi 2D](./templates/2d-animation/)
- [Lihat animasi 3D](./templates/3d-animation/)
- [Baca panduan skill](./SKILL.md)

## Template 2D

Template Canvas 2D menyertakan:

- Particle orbit yang adaptif.
- Pointer interaction.
- DPR dan viewport resize yang aman.
- Reduced-motion mode.
- Pause saat tab tidak terlihat.
- Struktur HTML, CSS, dan JS terpisah.

Jalankan melalui static server:

```bash
cd templates/2d-animation
python3 -m http.server 4173
```

Buka `http://localhost:4173`.

## Template 3D

Template 3D menggunakan CSS 3D tanpa library eksternal. Scene memiliki rotasi pointer, kontrol keyboard, tombol reset, dan reduced-motion mode.

Jalankan melalui static server:

```bash
cd templates/3d-animation
python3 -m http.server 4174
```

Buka `http://localhost:4174`.

## Instalasi skill

Salin folder ini ke direktori skill yang digunakan agent Anda, atau ekstrak ZIP lalu pilih folder `Open-Skill-Cloude-code`.

## Validasi

Script berikut memeriksa file wajib dan sintaks JavaScript dasar:

```bash
./scripts/validate-project.sh
```

Gunakan Node.js untuk validasi JavaScript. Script akan melewatkan pemeriksaan Node jika Node tidak tersedia.

## Standar desain

- Ringan dan tanpa dependency saat memungkinkan.
- Pemisahan file yang jelas.
- Mobile-first dan keyboard accessible.
- Animasi menghormati reduced-motion.
- Tidak ada asset eksternal pada template bawaan.

## Kontribusi Claude

Repository dapat memanggil Claude Code melalui komentar issue, pull request, atau review dengan menulis `@claude` diikuti permintaan kontribusi.

Tambahkan secret GitHub bernama `ANTHROPIC_API_KEY` pada **Settings → Secrets and variables → Actions** sebelum workflow digunakan.

## Fitur tambahan yang disarankan

Setelah membuat project animasi, pertimbangkan:

- Timeline dengan play, pause, dan seek.
- Preset scene.
- Export frame atau video.
- Kontrol particle, lighting, atau kamera.
- Panel performance dan quality selector.
