"use client";
import { useRef, useState, useEffect } from "react";
import { toPng } from "html-to-image";
import Poster from "../components/Poster";

export default function Home() {
  const [id, setId] = useState("");
  const [zone, setZone] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  const [muted, setMuted] = useState(false);
  const [scale, setScale] = useState(1);
  const posterRef = useRef(null);
  const wrapRef = useRef(null);
  const audioRef = useRef(null);

  // skala poster supaya muat di layar HP
  useEffect(() => {
    if (!wrapRef.current) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(1, e.contentRect.width / 1200)));
    ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, [data]);

  const startAudio = () => {
    const a = audioRef.current;
    if (a && a.paused && !muted) a.play().catch(() => {});
  };

  const generate = async (e) => {
    e.preventDefault();
    startAudio(); // autoplay butuh interaksi user, jadi mulai di klik pertama
    setLoading(true); setErr(""); setData(null);
    try {
      const r = await fetch(`/api/poster?id=${id}&zone=${zone}`);
      const j = await r.json();
      if (!r.ok) throw new Error(j.error);
      setData(j);
    } catch (e2) {
      setErr(e2.message || "Gagal mengambil data");
    } finally {
      setLoading(false);
    }
  };

  const download = async () => {
    const png = await toPng(posterRef.current, { pixelRatio: 2, cacheBust: true });
    const a = document.createElement("a");
    a.href = png;
    a.download = `poster-${data.profile.userID}.png`;
    a.click();
  };

  const toggleMute = () => {
    const a = audioRef.current;
    if (muted) { a.play().catch(() => {}); } else { a.pause(); }
    setMuted(!muted);
  };

  return (
    <main className="page">
      <audio ref={audioRef} src="/music.mp3" loop preload="auto" />
      <button className="mute" onClick={toggleMute} aria-label="Musik">
        {muted ? "Musik mati" : "Musik nyala"}
      </button>

      <h1 className="title">Poster MLBB</h1>
      <form onSubmit={generate} className="form">
        <input value={id} onChange={(e) => setId(e.target.value.trim())} placeholder="ID" inputMode="numeric" required />
        <input value={zone} onChange={(e) => setZone(e.target.value.trim())} placeholder="Zone" inputMode="numeric" required />
        <button disabled={loading}>{loading ? "Memuat… (bisa 20 detik)" : "Buat poster"}</button>
      </form>
      {err && <p className="err">{err}</p>}

      {data && (
        <>
          <button className="dl" onClick={download}>Download PNG</button>
          <div ref={wrapRef} className="wrap" style={{ height: 1000 * scale }}>
            <div style={{ transform: `scale(${scale})`, transformOrigin: "top left", width: 1200 }}>
              <Poster data={data} posterRef={posterRef} />
            </div>
          </div>
        </>
      )}
    </main>
  );
}
