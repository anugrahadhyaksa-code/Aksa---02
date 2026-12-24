# Desainer Grafis

Skill Claude yang membuat poster, feed, story, banner, flyer, dan desain kaos dari satu brief. Setiap desain keluar sebagai SVG dan PSD berlapis, PNG, dan JPG. Untuk percetakan, desain juga bisa dijadikan PDF siap cetak. Teks di PSD disimpan sebagai layer teks.

## Yang bisa diminta

- **Tiga konsep dari satu brief:** masing-masing dengan ide, gambar, dan huruf sendiri, lalu satu direkomendasikan. Semua 29 gaya dibuat kalau diminta.
- **Gaya tertentu:** "Batik dan Pop Art saja".
- **Desain kaos:** "bikin 4 desain kaos hitam". Hasilnya PNG tembus pandang, SVG, PSD, dan foto kaosnya.
- **Jumlah tertentu:** "3 poster saja".
- **File siap cetak:** "siapkan untuk percetakan ukuran A4". Hasilnya PDF CMYK dengan bleed 3 mm, garis potong, dan teks vektor.
- **Gambar yang lebih kaya:** lukisan, render 3D, atau foto suasana, kalau Claude punya alat gambar AI atau foto stok.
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
| `bahan/` | Foto kaos polos untuk pratinjau (buatan AI) |
| `contoh/` | Contoh hasil |

## Contoh

### Patokan mutu
![Tiga poster dengan patokan mutu baru](contoh/patokan-mutu.jpg)

![Empat poster: wajah sobek, arsip kolase, isi bentuk, zine maskot](contoh/selera-pinterest.jpg)

### Desain kaos
![Empat desain kaos](contoh/kaos.jpg)

### Tipografi
![Empat poster: huruf dibentuk, serif majalah, gotik, surat kaleng](contoh/tipografi.jpg)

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

### Lukisan, render 3D, dan foto dari AI
![Tiga poster dengan gambar AI](contoh/gambar-ai.jpg)

### PDF siap cetak
![Warna layar dibandingkan dengan PDF siap cetak](contoh/siap-cetak.jpg)

Merek, acara, alamat, dan harga di contoh adalah karangan. Foto kopi: Rachel Michetti, CC0, dari scikit-image.

## Batasan

- Skill tidak membawa alat gambar AI atau foto stok sendiri. Tanpa alat itu, gambar dibuat dari bentuk SVG.
- PDF siap cetak disusun mengikuti PDF/X-1a, tetapi belum diperiksa dengan Acrobat Preflight atau dicetak sungguhan. Selain teks, isinya gambar 300 dpi, bukan vektor.
- SVG, PSD, PNG, dan JPG tetap memakai warna RGB.
- PSD sudah diperiksa dengan membacanya kembali lewat kode, tetapi belum diuji di Photoshop.
- Di PSD, bentuk menjadi piksel. Versi vektornya ada di SVG.
