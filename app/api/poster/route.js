
export const maxDuration = 60;

const cache = new Map();
const TTL = 10 * 60 * 1000;

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);

    const id = searchParams.get("id");
    const zone = searchParams.get("zone");

    // Validasi ID dan Zone
    if (
      !/^\d{5,12}$/.test(id || "") ||
      !/^\d{3,6}$/.test(zone || "")
    ) {
      return Response.json(
        { error: "ID atau Zone tidak valid" },
        { status: 400 }
      );
    }

    // Periksa environment variable
    const API_URL = process.env.MLBB_API_URL;
    const API_KEY = process.env.MLBB_API_KEY;

    if (!API_URL || !API_KEY) {
      return Response.json(
        { error: "Konfigurasi API belum lengkap" },
        { status: 500 }
      );
    }

    // Cache
    const key = `${id}:${zone}`;
    const hit = cache.get(key);

    if (hit && Date.now() - hit.t < TTL) {
      return Response.json(hit.data);
    }

    // Request API MLBB
    const url = new URL(API_URL);

    url.searchParams.set("userId", id);
    url.searchParams.set("serverId", zone);

    const r = await fetch(url.toString(), {
      method: "GET",
      cache: "no-store",
      headers: {
        "x-apikey": API_KEY,
      },
    });

    // Periksa response API
    if (!r.ok) {
      return Response.json(
        { error: `API gagal merespons (${r.status})` },
        { status: 502 }
      );
    }

    const json = await r.json();

    // Validasi hasil
    if (!json.status || !json.result) {
      return Response.json(
        { error: json.message || "Akun tidak ditemukan" },
        { status: 404 }
      );
    }

    // Simpan cache
    cache.set(key, {
      t: Date.now(),
      data: json.result,
    });

    return Response.json(json.result);

  } catch (error) {
    console.error("MLBB API Error:", error);

    return Response.json(
      { error: "Terjadi kesalahan saat mengambil data MLBB" },
      { status: 500 }
    );
  }
}
