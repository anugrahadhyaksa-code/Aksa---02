# Desainer Grafis

Skill Claude yang membuat poster, feed, story, banner, dan flyer dari satu brief. Setiap desain keluar sebagai SVG dan PSD berlapis, PNG, dan JPG. Teks di PSD disimpan sebagai layer teks.

## Yang bisa diminta

- **Semua gaya sekaligus:** kalau tidak menyebut gaya, skill membuat 29 gaya dari satu brief.
- **Gaya tertentu:** "Batik dan Pop Art saja".
- **Jumlah tertentu:** "3 poster saja".
- **Bahan sendiri:** lampirkan foto, logo, warna merek, atau font TTF.

Contoh permintaan:

> Buatkan poster untuk warung kopi saya. Kopi susu Rp18.000, buka 08.00 sampai 22.00, Jalan Contoh No. 12. Fotonya saya lampirkan.

## Memasang

Untuk Claude Code, salin repo ini ke folder skill:

```bash
git clone https://github.com/anugrahadhyaksa-code/Aksa---02.git ~/.claude/skills/desainer-grafis
```

Skill membutuhkan Node.js dan akses ke npm untuk memasang pustaka dan font.

## Isi

| File | Fungsi |
|---|---|
| `SKILL.md` | Skill lengkap: alur kerja, 29 gaya, copywriting, merek, foto, ukuran, dan pemeriksaan |
| `studio.mjs` | Salinan kode ekspor yang juga tertulis di dalam `SKILL.md` |
| `contoh/` | Contoh hasil |

## Contoh

### Modern dan fungsional
![Lima gaya modern](contoh/kelompok-1.jpg)

### Ekspresif dan eksperimental
![Lima gaya ekspresif](contoh/kelompok-2.jpg)

### Historis dan pop culture
![Tujuh gaya historis](contoh/kelompok-3.jpg)

### Digital, futuristik, dan subkultur internet
![Enam gaya digital](contoh/kelompok-4.jpg)

### Teknik cetak dan ilustrasi tematik
![Enam gaya cetak](contoh/kelompok-5.jpg)

### Foto, warna merek, dan banyak ukuran
![Contoh dengan foto](contoh/foto-dan-ukuran.jpg)

Merek, acara, alamat, dan harga di contoh adalah karangan. Foto kopi: Rachel Michetti, CC0, dari scikit-image.

## Batasan

- File memakai warna RGB, belum CMYK siap cetak.
- PSD sudah diperiksa dengan membacanya kembali lewat kode, tetapi belum diuji di Photoshop.
- Di PSD, bentuk menjadi piksel. Versi vektornya ada di SVG.
