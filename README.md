# Poster MLBB (Next.js)

1. `npm install`
2. Taruh lagu di `public/music.mp3`
3. Salin `.env.example` jadi `.env.local`, isi `MLBB_API_URL`
   (sesuaikan nama parameter query di `app/api/poster/route.js`)
4. `npm run dev`  -> buka http://localhost:3000

Deploy: push ke GitHub, import repo di vercel.com, isi env `MLBB_API_URL`.
