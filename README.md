🎮 MLBB Poster Generator

Aplikasi web untuk membuat poster statistik akun Mobile Legends: Bang Bang (MLBB) secara otomatis berdasarkan User ID dan Zone ID pemain.

Project ini dibangun menggunakan Next.js dan React dengan tampilan dark purple yang modern, serta mendukung download poster dalam format PNG.

✨ Features

- 🔍 Account Lookup — Mengambil informasi akun MLBB menggunakan User ID dan Zone ID.
- 👤 Player Profile — Menampilkan nickname, avatar, level, region, dan signature.
- 🏆 Rank Information — Menampilkan rank saat ini dan rank tertinggi.
- 📊 Battle Statistics — Menampilkan total match, win rate, MVP, dan KDA.
- ⚔️ Favorite Heroes — Menampilkan hero favorit beserta statistik pertandingan.
- 🎨 Skin Collection — Menampilkan koleksi skin berdasarkan rarity.
- 🖼️ PNG Export — Mengunduh hasil poster dalam format PNG berkualitas tinggi.
- 🎵 Background Music — Mendukung musik latar dengan tombol kontrol.
- 📱 Responsive Layout — Tampilan poster menyesuaikan ukuran layar perangkat.
- ⚡ API Caching — Menggunakan cache sederhana untuk mengurangi request berulang.
- 🌐 Image Proxy — Mengambil gambar melalui API proxy untuk membantu mengatasi masalah CORS.

🛠️ Tech Stack

Technology| Description
Next.js 14| React Framework
React 18| UI Library
JavaScript| Main Programming Language
CSS| Styling
html-to-image| Export poster ke PNG
Node.js| Runtime Environment
Vercel| Deployment Platform

📂 Project Structure

mlbb-poster/
├── app/
│   ├── api/
│   │   ├── img/
│   │   │   └── route.js
│   │   └── poster/
│   │       └── route.js
│   ├── globals.css
│   ├── layout.jsx
│   └── page.jsx
│
├── components/
│   └── Poster.jsx
│
├── public/
│
├── .env.example
├── .gitignore
├── package.json
└── README.md

⚙️ Installation

Pastikan Node.js sudah terpasang.

Clone repository:

git clone https://github.com/USERNAME/REPOSITORY.git

Masuk ke folder project:

cd mlbb-poster

Install dependencies:

npm install

Jalankan development server:

npm run dev

Buka aplikasi melalui:

http://localhost:3000

🔑 API Configuration

Project ini membutuhkan API eksternal untuk mengambil data akun MLBB.

Buat file ".env.local" di direktori utama project.

MLBB_API_URL=https://endpoint-api-kamu.com/xxx

Sesuaikan URL dengan endpoint API yang digunakan.

API Request

Endpoint internal:

GET /api/poster?id=USER_ID&zone=ZONE_ID

Parameter:

Parameter| Description
id| User ID pemain
zone| Zone ID pemain

API eksternal pada source awal menerima parameter:

?id=USER_ID&zone=ZONE_ID

Expected API Response

Source membutuhkan respons JSON dengan struktur dasar berikut:

{
  "status": true,
  "result": {
    "profile": {},
    "stats": {},
    "skins": {
      "list": []
    }
  }
}

Objek "profile", "stats", dan "skins" harus menyediakan field yang digunakan oleh komponen "Poster.jsx".

🖼️ Image Proxy

Project menyediakan endpoint:

GET /api/img?url=IMAGE_URL

Fungsinya untuk mengambil gambar dari host yang sudah diizinkan agar proses export poster tidak mudah terkena masalah CORS.

Host yang diizinkan:

- mlbbdex.com
- akmweb.youngjoygame.com
- akmpicture.youngjoygame.com
- raw.githubusercontent.com
- static.wikia.nocookie.net

Hanya URL HTTPS dari hostname tersebut yang diterima.

🎨 Customization

Kamu dapat melakukan modifikasi pada beberapa bagian:

File| Function
"app/page.jsx"| Halaman utama dan proses pencarian akun
"app/globals.css"| Desain dan styling aplikasi
"app/layout.jsx"| Metadata dan layout utama
"app/api/poster/route.js"| API lookup dan caching
"app/api/img/route.js"| Proxy gambar
"components/Poster.jsx"| Template dan informasi poster

🎵 Background Music

Untuk mengaktifkan musik latar, letakkan file audio dengan nama:

public/music.mp3

Aplikasi akan memutarnya melalui kontrol musik yang tersedia di halaman utama.

File musik tidak disertakan dalam source code.

🚀 Deployment

Project dapat di-deploy menggunakan Vercel.

1. Push source code ke GitHub.
2. Buka https://vercel.com
3. Import repository GitHub.
4. Tambahkan environment variable "MLBB_API_URL".
5. Jalankan deployment.

Setelah deployment selesai, aplikasi dapat diakses melalui domain Vercel.

⚠️ Notes

- Project membutuhkan API eksternal yang kompatibel.
- Ketersediaan dan kelengkapan data bergantung pada API yang digunakan.
- API key atau credential rahasia tidak boleh dimasukkan ke repository publik.
- Cache menggunakan penyimpanan sederhana di memori server dan dapat ter-reset ketika server dimulai ulang.
- Musik latar harus ditambahkan secara manual.
- Beberapa gambar mungkin tidak tersedia jika sumber gambar mengalami perubahan atau tidak dapat diakses.

📜 Disclaimer

This project is an independent community project and is not affiliated with, endorsed by, or associated with Moonton or Mobile Legends: Bang Bang.

All game-related names, images, characters, and trademarks belong to their respective owners.

This project is intended for educational and personal use.

---

Developed with ❤️ using Next.js & React.
