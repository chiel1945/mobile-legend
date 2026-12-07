// Proxy gambar supaya export PNG tidak kena CORS
const ALLOWED = [
  "mlbbdex.com",
  "akmweb.youngjoygame.com",
  "akmpicture.youngjoygame.com",
  "raw.githubusercontent.com",
  "static.wikia.nocookie.net",
];

export async function GET(req) {
  const u = new URL(req.url).searchParams.get("url");
  let target;
  try { target = new URL(u); } catch { return new Response("bad url", { status: 400 }); }
  if (target.protocol !== "https:" || !ALLOWED.includes(target.hostname))
    return new Response("host not allowed", { status: 403 });

  const r = await fetch(target);
  if (!r.ok) return new Response("upstream error", { status: 502 });
  return new Response(await r.arrayBuffer(), {
    headers: {
      "Content-Type": r.headers.get("content-type") || "image/png",
      "Cache-Control": "public, max-age=604800, immutable",
    },
  });
}
