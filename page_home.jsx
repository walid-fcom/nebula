// Landing page — Hero + featured freelancers + stats + testimonials + categories

const Stat = ({ value, label }) => (
  <div className="text-center">
    <div className="stat__value">{value}</div>
    <div className="stat__label">{label}</div>
  </div>
);

const HomePage = ({ onNav, onOpenFreelancer, onSignIn, setSearchQuery, setSearchCat }) => {
  const [query, setQuery] = React.useState("");
  const [activeCat, setActiveCat] = React.useState(null);

  const handleSearch = () => {
    setSearchQuery(query);
    setSearchCat(activeCat);
    onNav("search");
  };

  const featured = FREELANCERS.slice(0, 4);

  return (
    <div className="page-fade">
      {/* HERO */}
      <section className="section" style={{ paddingTop: 80, paddingBottom: 80 }}>
        <div className="container container--narrow text-center">
          <div className="eyebrow" style={{ marginBottom: 28, justifyContent: "center", display: "inline-flex" }}>
            La nouvelle constellation du freelance
          </div>
          <h1 className="display" style={{ marginBottom: 20 }}>
            Élevez votre vision.<br />
            Connectez-vous aux <em>meilleurs freelances</em> du monde.
          </h1>
          <p style={{ fontSize: 17, color: "var(--ink-dim)", maxWidth: 640, margin: "0 auto 48px" }}>
            Nébula réunit les 3% d'indépendants les plus qualifiés en Europe. Design, ingénierie, IA, stratégie — l'expertise qu'il vous faut, en 48 heures.
          </p>
          <div style={{ maxWidth: 820, margin: "0 auto" }}>
            <SearchBar query={query} setQuery={setQuery} activeCat={activeCat} setActiveCat={setActiveCat} onSearch={handleSearch} />
          </div>
        </div>
      </section>

      {/* FEATURED CARDS */}
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container container--narrow">
          <div className="cards-2" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
            {featured.map(f => (
              <FreelancerCard key={f.id} f={f} onClick={() => onOpenFreelancer(f.id)} />
            ))}
          </div>
          <div className="text-center" style={{ marginTop: 32 }}>
            <button className="btn btn--ghost" onClick={() => onNav("search")}>
              Explorer tous les talents  →
            </button>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section section--sm">
        <div className="container">
          <div className="cols-4" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 48, maxWidth: 980, margin: "0 auto" }}>
            <Stat value="50 000+" label="Expert·e·s vérifié·e·s" />
            <Stat value="420 M€" label="Missions facturées" />
            <Stat value="98%" label="Satisfaction client" />
            <Stat value="42" label="Pays desservis" />
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section">
        <div className="container container--narrow">
          <div className="text-center" style={{ marginBottom: 64 }}>
            <div className="eyebrow" style={{ marginBottom: 20, justifyContent: "center", display: "inline-flex" }}>Comment ça marche</div>
            <h2 style={{ fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 300, lineHeight: 1.1 }}>
              Trois étapes pour <em style={{ color: "var(--gold)", fontStyle: "italic" }}>lancer votre mission</em>
            </h2>
          </div>
          <div className="cols-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
            {[
              { n: "01", t: "Décrivez votre besoin", d: "Un brief clair ou une conversation avec un·e de nos matchmakers. Nous comprenons vite." },
              { n: "02", t: "Recevez 3 profils triés", d: "En 48h, nous vous proposons les profils les mieux alignés. Pas 50, pas 20 — trois." },
              { n: "03", t: "Commencez la mission", d: "Contrat, escrow, suivi. Vous n'avez qu'à collaborer. Nous gérons le reste." },
            ].map(s => (
              <div key={s.n} className="card">
                <div style={{ fontFamily: "var(--ff-display)", fontSize: 44, color: "var(--gold)", fontWeight: 300, lineHeight: 1 }}>{s.n}</div>
                <h3 style={{ fontSize: 22, marginTop: 16, marginBottom: 10 }}>{s.t}</h3>
                <p style={{ fontSize: 14 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <div className="eyebrow" style={{ marginBottom: 20, justifyContent: "center", display: "inline-flex" }}>Ils nous font confiance</div>
            <h2 style={{ fontSize: "clamp(30px, 3.6vw, 44px)", fontWeight: 300, lineHeight: 1.1 }}>
              Les équipes qui <em style={{ color: "var(--gold)", fontStyle: "italic" }}>avancent vite</em> travaillent avec nous.
            </h2>
          </div>
          <div className="cols-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="card" style={{ padding: 32 }}>
                <div style={{ fontFamily: "var(--ff-display)", fontSize: 48, color: "var(--gold)", lineHeight: 0.3, opacity: 0.5 }}>"</div>
                <p style={{ fontSize: 15, color: "var(--ink)", lineHeight: 1.6, marginTop: 16, fontStyle: "italic" }}>
                  {t.quote}
                </p>
                <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 24, paddingTop: 20, borderTop: "1px solid var(--stroke)" }}>
                  <Avatar name={t.author} size={40} variant={t.avatar} />
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{t.author}</div>
                    <div style={{ fontSize: 12, color: "var(--ink-muted)" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container container--narrow">
          <div style={{
            background: "linear-gradient(135deg, rgba(240, 197, 116, 0.12), rgba(180, 158, 214, 0.08))",
            border: "1px solid var(--stroke-strong)",
            borderRadius: "var(--r-xl)",
            padding: "72px 48px",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}>
            <h2 style={{ fontSize: "clamp(34px, 4vw, 52px)", fontWeight: 300, lineHeight: 1.1, marginBottom: 20 }}>
              Prêt·e à <em style={{ color: "var(--gold)", fontStyle: "italic" }}>composer votre équipe</em> ?
            </h2>
            <p style={{ fontSize: 17, color: "var(--ink-dim)", maxWidth: 520, margin: "0 auto 36px" }}>
              Rejoignez les 8 000 entreprises qui recrutent mieux grâce à Nébula.
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button className="btn btn--primary btn--lg" onClick={() => onSignIn("join")}>
                Recruter un·e freelance
              </button>
              <button className="btn btn--ghost btn--lg" onClick={() => onNav("work")}>
                Je suis freelance
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

Object.assign(window, { HomePage });
