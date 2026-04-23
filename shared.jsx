// Nav component — shared across all views
const Nav = ({ current, onNav, onSignIn }) => {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [burstKey, setBurstKey] = React.useState(0);
  const [bursting, setBursting] = React.useState(false);
  const handleLogo = () => {
    setBurstKey(k => k + 1);
    setBursting(true);
    setTimeout(() => setBursting(false), 800);
    onNav("home");
  };
  // Deterministic spark angles — 12 evenly spread with slight jitter seeded from burstKey
  const sparks = React.useMemo(() => Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2;
    const dist = 36 + ((i * 7) % 4) * 8;
    return { dx: Math.cos(angle) * dist, dy: Math.sin(angle) * dist, delay: i * 14 };
  }), []);

  return (
  <header className="nav">
    <div className="container nav__inner">
      <div className={`logo ${bursting ? "logo--burst" : ""}`} onClick={handleLogo}>
        <NebulaMark size={28} />
        <span className="logo__word">NÉBULA</span>
        {/* Burst container — re-keyed each click so the spark animations restart */}
        <div key={burstKey} className="logo__burst" aria-hidden>
          {bursting && sparks.map((s, i) => (
            <span key={i} style={{ "--dx": `${s.dx}px`, "--dy": `${s.dy}px`, animationDelay: `${s.delay}ms` }} />
          ))}
        </div>
      </div>
      <nav className="nav__links">
        <a className={`nav__link ${current === "search" ? "nav__link--active" : ""}`} onClick={() => onNav("search")}>Trouver un talent</a>
        <a className={`nav__link ${current === "work" ? "nav__link--active" : ""}`} onClick={() => onNav("work")}>Trouver une mission</a>
        <a className={`nav__link ${current === "enterprise" ? "nav__link--active" : ""}`} onClick={() => onNav("enterprise")}>Entreprise</a>
        <a className={`nav__link ${current === "pricing" ? "nav__link--active" : ""}`} onClick={() => onNav("pricing")}>Tarifs</a>
      </nav>
      <div className="nav__actions">
        <button className="btn btn--ghost btn--sm nav__desk" onClick={() => onSignIn("signin")}>Connexion</button>
        <button className="btn btn--primary btn--sm" onClick={() => onSignIn("join")}>Rejoindre</button>
        <button className="nav__burger" onClick={() => setMobileOpen(v => !v)} aria-label="Menu">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={mobileOpen ? "M6 6l12 12M18 6L6 18" : "M3 7h18M3 12h18M3 17h18"} strokeLinecap="round" /></svg>
        </button>
      </div>
    </div>
    {mobileOpen && (
      <div className="nav__mobile">
        <div className="container" style={{ display: "flex", flexDirection: "column", gap: 6, padding: "18px 20px" }}>
          {[["search","Trouver un talent"],["work","Trouver une mission"],["enterprise","Entreprise"],["pricing","Tarifs"]].map(([k,l]) => (
            <a key={k} className={`nav__link ${current === k ? "nav__link--active" : ""}`} style={{ padding: "12px 0", fontSize: 15 }} onClick={() => { setMobileOpen(false); onNav(k); }}>{l}</a>
          ))}
          <button className="btn btn--ghost btn--sm" style={{ marginTop: 8 }} onClick={() => { setMobileOpen(false); onSignIn("signin"); }}>Connexion</button>
        </div>
      </div>
    )}
  </header>
  );
};

// Footer — shared
const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer__grid">
        <div className="footer__col">
          <div className="logo" style={{ marginBottom: 16 }}>
            <NebulaMark size={26} />
            <span className="logo__word">NÉBULA</span>
          </div>
          <p style={{ maxWidth: 320, fontSize: 14, color: "var(--ink-dim)" }}>
            La plateforme freelance pour les équipes qui visent les étoiles. Basée à Paris, constellée partout.
          </p>
        </div>
        <div className="footer__col">
          <h4>Talents</h4>
          <ul>
            <li>Rechercher un talent</li>
            <li>Catégories</li>
            <li>Top expertises</li>
            <li>Certifications</li>
          </ul>
        </div>
        <div className="footer__col">
          <h4>Freelances</h4>
          <ul>
            <li>Trouver une mission</li>
            <li>Créer mon profil</li>
            <li>Tarifs & commission</li>
            <li>Ressources</li>
          </ul>
        </div>
        <div className="footer__col">
          <h4>Nébula</h4>
          <ul>
            <li>À propos</li>
            <li>Blog</li>
            <li>Carrières</li>
            <li>Contact</li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        <span>© 2026 Nébula — Tous droits réservés.</span>
        <span>Paris · Londres · Montréal</span>
      </div>
    </div>
  </footer>
);

// Search bar — reusable
const SearchBar = ({ query, setQuery, activeCat, setActiveCat, onSearch, autofocus = false }) => {
  const inputRef = React.useRef();
  React.useEffect(() => { if (autofocus && inputRef.current) inputRef.current.focus(); }, [autofocus]);
  return (
    <div style={{ width: "100%" }}>
      <form className="search-bar" onSubmit={(e) => { e.preventDefault(); onSearch && onSearch(); }}>
        <div style={{ position: "relative" }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ position: "absolute", left: 20, top: "50%", transform: "translateY(-50%)", color: "var(--ink-muted)", pointerEvents: "none" }}>
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
            <path d="m21 21-4.3-4.3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            className="input"
            style={{ paddingLeft: 52, padding: "18px 20px 18px 52px", fontSize: 15, borderRadius: 999, background: "rgba(26, 20, 48, 0.75)", border: "1px solid var(--stroke)" }}
            placeholder="Rechercher une compétence, un service, un·e expert·e…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </form>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 18, justifyContent: "center" }}>
        {CATEGORIES.map(c => (
          <button
            key={c.id}
            type="button"
            className={`chip ${activeCat === c.id ? "chip--active" : ""}`}
            onClick={() => setActiveCat(activeCat === c.id ? null : c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>
    </div>
  );
};

// Freelancer card
const FreelancerCard = ({ f, onClick }) => (
  <div className="card" style={{ cursor: "pointer" }} onClick={onClick}>
    <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
      <Avatar name={f.name} size={56} variant={f.avatar} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <h3 style={{ fontSize: 17, fontFamily: "var(--ff-body)", fontWeight: 600, color: "var(--ink)" }}>{f.name}</h3>
          {f.verified && (
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-label="Vérifié">
              <path d="M8 0l2 2h2.8v2.8L14.8 7 13 9.2V12h-2.8L8 14l-2.2-2H3V9.2L1.2 7 3 4.8V2h2.8L8 0z" fill="#f0c574" />
              <path d="m5 7.5 2 2 4-4" stroke="#2a1a08" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
        <p style={{ fontSize: 13, color: "var(--gold)", marginTop: 2 }}>{f.title}</p>
        <p style={{ fontSize: 13, color: "var(--ink-dim)", marginTop: 10, lineHeight: 1.5 }}>{f.tagline}</p>
        <div style={{ display: "flex", gap: 6, marginTop: 12, flexWrap: "wrap" }}>
          {f.skills.slice(0, 3).map(s => <span key={s} className="tag">{s}</span>)}
        </div>
      </div>
    </div>
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 18, paddingTop: 18, borderTop: "1px solid var(--stroke)" }}>
      <div>
        <div style={{ fontFamily: "var(--ff-display)", fontSize: 20, color: "var(--gold)", fontWeight: 400 }}>
          {f.unit === "projet" ? `${(f.rate / 1000).toFixed(0)}k€` : `${f.rate}€`}
        </div>
        <div style={{ fontSize: 11, color: "var(--ink-muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}>/ {f.unit}</div>
      </div>
      <button className="btn btn--ghost btn--sm" onClick={(e) => { e.stopPropagation(); onClick(); }}>
        Voir le profil →
      </button>
    </div>
  </div>
);

// Small rating stars
const Stars = ({ value, size = 14 }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 2 }}>
    {[1,2,3,4,5].map(i => (
      <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={i <= Math.round(value) ? "#f0c574" : "rgba(240,197,116,0.2)"}>
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ))}
    <span style={{ fontSize: 13, color: "var(--ink)", marginLeft: 6, fontWeight: 500 }}>{value.toFixed(1)}</span>
  </div>
);

Object.assign(window, { Nav, Footer, SearchBar, FreelancerCard, Stars });
