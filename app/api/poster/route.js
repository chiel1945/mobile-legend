export const maxDuration = 60;

const cache = new Map();
const TTL = 10 * 60 * 1000;

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const zone = searchParams.get("zone");
  if (!/^\d{5,12}$/.test(id || "") || !/^\d{3,6}$/.test(zone || "")) {
    return Response.json({ error: "ID atau Zone tidak valid" }, { status: 400 });
  }
  if (!process.env.MLBB_API_URL || !process.env.MLBB_API_KEY) {
    return Response.json({ error: "MLBB_API_URL / MLBB_API_KEY belum diisi" }, { status: 500 });
  }

  const key = `${id}:${zone}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.t < TTL) return Response.json(hit.data);

  const url = `${process.env.MLBB_API_URL}?userId=${id}&serverId=${zone}`;
  try {
    const r = await fetch(url, {
      cache: "no-store",
      headers: { "x-apikey": process.env.MLBB_API_KEY },
    });
    const text = await r.text();
    let json;
    try { json = JSON.parse(text); }
    catch { return Response.json({ error: `API balas bukan JSON (HTTP ${r.status})` }, { status: 502 }); }

    if (!json.status) {
      return Response.json({ error: json.message || json.error || `API error (HTTP ${r.status})` }, { status: 404 });
    }
    cache.set(key, { t: Date.now(), data: json.result });
    return Response.json(json.result);
  } catch (e) {
    return Response.json({ error: `Gagal konek ke API: ${e.message}` }, { status: 502 });
  }
}
