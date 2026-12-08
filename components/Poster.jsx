const px = (u) => (u ? `/api/img?url=${encodeURIComponent(u)}` : null);
const ORDER = ["supreme", "legend", "grand", "exquisite", "deluxe", "exceptional", "common", "painted"];
const rank = (k) => {
  const v = `${k.rarity || ""} ${k.label || ""}`.toLowerCase();
  const i = ORDER.findIndex((o) => v.includes(o));
  return i < 0 ? 50 : i; // rarity kosong di tengah, bukan paling akhir
};
const nf = (n) => Number(n).toLocaleString("id-ID");

export default function Poster({ data, posterRef, limit = 60 }) {
  const { profile: p, stats: s, skins } = data;
  const list = [...skins.list]
    .filter((x) => !x.trial && x.rarity !== "Painted")
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, limit);

  return (
    <div ref={posterRef} className="poster">
      <header className="p-head">
        {p.avatar && <img src={px(p.avatar)} alt="" className="avatar" crossOrigin="anonymous" />}
        <div>
          <h1>{p.nickname}</h1>
          <p>{p.userID} ({p.serverID}) &nbsp;Lv.{p.level} &nbsp;{p.region}</p>
          {p.signature && <p className="sig">{p.signature}</p>}
        </div>
        <div className="rank">
          <span>Rank</span>
          <b>{p.rank}</b>
          <small>Tertinggi: {p.highestRank}</small>
        </div>
      </header>

      <section className="p-grid">
        <div className="box"><span>Match</span><b>{nf(s.totalMatches)}</b></div>
        <div className="box"><span>Win rate</span><b>{s.winRate}%</b></div>
        <div className="box"><span>Hero</span><b>{p.heroCount}</b></div>
        <div className="box"><span>Skin</span><b>{p.skinCount}</b></div>
        <div className="box"><span>MVP</span><b>{s.mvp}</b></div>
        <div className="box"><span>KDA</span><b>{s.average.kda}</b></div>
        <div className="box"><span>{p.collector.tier}</span><b>{nf(p.collector.points)}</b></div>
        <div className="box"><span>{p.laneMastery.title}</span><b>{p.laneMastery.lane}</b></div>
      </section>

      <h2>Hero favorit</h2>
      <section className="heroes">
        {s.topHeroes.map((h) => (
          <div key={h.heroId} className="hero">
            <img src={px(h.icon)} alt={h.name} crossOrigin="anonymous" />
            <b>{h.name}</b>
            <small>{h.matches} match</small>
            <small className="wr">{h.winRate}%</small>
          </div>
        ))}
      </section>

      <h2>Koleksi skin ({skins.permanent} permanen)</h2>
      <section className="skins">
        {list.map((k) => (
          <div key={k.skinId} className={`skin r-${k.rarity || "none"}`}>
            {k.image ? (
              <img src={px(k.image)} alt={k.name || k.hero} crossOrigin="anonymous" />
            ) : (
              <div className="noimg">{k.hero}</div>
            )}
            <div className="cap">
              <small>{k.hero}</small>
              <b>{k.name || "Skin"}</b>
            </div>
          </div>
        ))}
      </section>

      <footer>
        Terdaftar {p.registeredAt} &nbsp;•&nbsp; Estimasi {nf(skins.estimatedDiamonds)} diamond
      </footer>
    </div>
  );
}

