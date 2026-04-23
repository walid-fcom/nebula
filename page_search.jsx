// Search results page — filters + freelancer grid

const SearchPage = ({ onNav, onOpenFreelancer, initialQuery, initialCat }) => {
  const [query, setQuery] = React.useState(initialQuery || "");
  const [activeCat, setActiveCat] = React.useState(initialCat || null);
  const [sortBy, setSortBy] = React.useState("relevance");
  const [rateMax, setRateMax] = React.useState(300);
  const [minRating, setMinRating] = React.useState(0);
  const [remoteOnly, setRemoteOnly] = React.useState(false);

  const filtered = React.useMemo(() => {
    let list = FREELANCERS.filter(f => {
      if (activeCat && !f.categories.includes(activeCat)) return false;
      if (query) {
        const q = query.toLowerCase();
        const hay = `${f.name} ${f.title} ${f.tagline} ${f.skills.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (f.unit === "heure" && f.rate > rateMax) return false;
      if (f.rating < minRating) return false;
      if (remoteOnly && f.city !== "Remote") return false;
      return true;
    });

    if (sortBy === "rate-asc") list = [...list].sort((a,b) => (a.unit==="heure"?a.rate:999) - (b.unit==="heure"?b.rate:999));
    if (sortBy === "rate-desc") list = [...list].sort((a,b) => (b.unit==="heure"?b.rate:0) - (a.unit==="heure"?a.rate:0));
    if (sortBy === "rating") list = [...list].sort((a,b) => b.rating - a.rating);
    return list;
  }, [query, activeCat, sortBy, rateMax, minRating, remoteOnly]);

  return (
    <div className="page-fade">
      <section style={{ padding: "48px 0 24px", position: "relative", zIndex: 1 }}>
        <div className="container container--wide">
          <div className="eyebrow" style={{ marginBottom: 16 }}>Recherche</div>
          <h1 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 300, lineHeight: 1.1, marginBottom: 32 }}>
            <em style={{ color: "var(--gold)", fontStyle: "italic" }}>{filtered.length}</em> expert·e·s correspondent à votre recherche
          </h1>
          <div style={{ maxWidth: 720 }}>
            <SearchBar query={query} setQuery={setQuery} activeCat={activeCat} setActiveCat={setActiveCat} />
          </div>
        </div>
      </section>

      <section style={{ padding: "32px 0 120px", position: "relative", zIndex: 1 }}>
        <div className="container container--wide">
          <div className="search-layout" style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 40, alignItems: "start" }}>
            {/* Filters */}
            <aside className="card" style={{ padding: 24, position: "sticky", top: 100 }}>
              <h3 style={{ fontSize: 14, fontFamily: "var(--ff-body)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.15em", color: "var(--gold)", marginBottom: 20 }}>Filtres</h3>

              <div style={{ marginBottom: 24 }}>
                <label className="label">Tarif horaire max</label>
                <input type="range" min="40" max="300" value={rateMax} onChange={(e) => setRateMax(Number(e.target.value))} style={{ width: "100%", accentColor: "var(--gold)" }} />
                <div style={{ fontSize: 13, color: "var(--gold)", marginTop: 6 }}>{rateMax}€ / heure</div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <label className="label">Note minimale</label>
                <div style={{ display: "flex", gap: 6 }}>
                  {[0, 4, 4.5, 4.8].map(r => (
                    <button key={r} onClick={() => setMinRating(r)} className={`chip ${minRating === r ? "chip--active" : ""}`} style={{ flex: 1, justifyContent: "center" }}>
                      {r === 0 ? "Tous" : `${r}+`}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <label className="label">Disponibilité</label>
                <label style={{ display: "flex", gap: 10, alignItems: "center", cursor: "pointer", fontSize: 14 }}>
                  <input type="checkbox" checked={remoteOnly} onChange={(e) => setRemoteOnly(e.target.checked)} style={{ accentColor: "var(--gold)" }} />
                  Remote uniquement
                </label>
              </div>

              <button className="btn btn--ghost btn--sm" style={{ width: "100%" }} onClick={() => { setRateMax(300); setMinRating(0); setRemoteOnly(false); setActiveCat(null); setQuery(""); }}>
                Réinitialiser
              </button>
            </aside>

            {/* Results */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <div style={{ fontSize: 13, color: "var(--ink-muted)" }}>{filtered.length} résultat{filtered.length !== 1 ? "s" : ""}</div>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontSize: 12, color: "var(--ink-muted)" }}>Trier par</span>
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="input" style={{ padding: "8px 14px", fontSize: 13, width: "auto" }}>
                    <option value="relevance">Pertinence</option>
                    <option value="rating">Note</option>
                    <option value="rate-asc">Tarif croissant</option>
                    <option value="rate-desc">Tarif décroissant</option>
                  </select>
                </div>
              </div>

              {filtered.length === 0 ? (
                <div className="card" style={{ padding: 60, textAlign: "center" }}>
                  <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.4 }}>✦</div>
                  <h3 style={{ fontSize: 20, marginBottom: 8 }}>Aucun profil ne correspond</h3>
                  <p style={{ fontSize: 14 }}>Essayez d'élargir vos critères.</p>
                </div>
              ) : (
                <div className="cards-2" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
                  {filtered.map(f => (
                    <FreelancerCard key={f.id} f={f} onClick={() => onOpenFreelancer(f.id)} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

Object.assign(window, { SearchPage });
