// "Trouver une mission" — freelancer-facing page

const WorkPage = ({ onNav, onSignIn }) => {
  const [search, setSearch] = React.useState("");
  const [cat, setCat] = React.useState(null);
  const [commitment, setCommitment] = React.useState("all");

  const filtered = PROJECTS.filter(p => {
    if (cat && p.category !== cat) return false;
    if (commitment !== "all" && p.commitment !== commitment) return false;
    if (search) {
      const q = search.toLowerCase();
      if (!(`${p.title} ${p.company} ${p.skills.join(" ")}`.toLowerCase().includes(q))) return false;
    }
    return true;
  });

  return (
    <div className="page-fade">
      <section className="section" style={{ paddingTop: 60, paddingBottom: 40 }}>
        <div className="container container--narrow text-center">
          <div className="eyebrow" style={{ marginBottom: 24, justifyContent: "center", display: "inline-flex" }}>Pour les freelances</div>
          <h1 className="display" style={{ fontSize: "clamp(38px, 4.8vw, 64px)", marginBottom: 20 }}>
            Les missions qui <em>méritent votre talent</em>.
          </h1>
          <p style={{ fontSize: 17, color: "var(--ink-dim)", maxWidth: 560, margin: "0 auto 40px" }}>
            Des projets triés, des clients qui paient à l'heure et un matching piloté par notre équipe. Pas d'enchères, pas de brouhaha.
          </p>
          <div style={{ maxWidth: 680, margin: "0 auto" }}>
            <input
              className="input"
              style={{ padding: "18px 24px", fontSize: 15, borderRadius: 999 }}
              placeholder="Rechercher une mission (ex: React, Brand, ML…)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 16, justifyContent: "center" }}>
              {CATEGORIES.slice(0, 6).map(c => (
                <button key={c.id} className={`chip ${cat === c.id ? "chip--active" : ""}`} onClick={() => setCat(cat === c.id ? null : c.id)}>
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: "40px 0 80px", position: "relative", zIndex: 1 }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <div style={{ fontSize: 14, color: "var(--ink-dim)" }}>
              <strong style={{ color: "var(--gold)" }}>{filtered.length}</strong> missions actives
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {[["all","Toutes"],["Temps plein","Temps plein"],["Mi-temps","Mi-temps"]].map(([v, l]) => (
                <button key={v} className={`chip ${commitment === v ? "chip--active" : ""}`} onClick={() => setCommitment(v)}>{l}</button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {filtered.map(p => (
              <div key={p.id} className="card" style={{ padding: 28 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 24 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                      <span className="tag tag--gold">{p.commitment}</span>
                      <span style={{ fontSize: 12, color: "var(--ink-muted)" }}>{p.posted}</span>
                    </div>
                    <h3 style={{ fontSize: 22, marginBottom: 6 }}>{p.title}</h3>
                    <div style={{ fontSize: 14, color: "var(--gold)", marginBottom: 14 }}>{p.company} · {p.city}</div>
                    <p style={{ fontSize: 14, color: "var(--ink-dim)", marginBottom: 16, maxWidth: 720 }}>{p.description}</p>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {p.skills.map(s => <span key={s} className="tag">{s}</span>)}
                    </div>
                  </div>
                  <div style={{ textAlign: "right", minWidth: 180 }}>
                    <div style={{ fontFamily: "var(--ff-display)", fontSize: 20, color: "var(--gold)", fontWeight: 400, marginBottom: 4 }}>{p.rate}</div>
                    <div style={{ fontSize: 12, color: "var(--ink-muted)", marginBottom: 16 }}>{p.duration}</div>
                    <button className="btn btn--primary btn--sm" onClick={() => onSignIn("apply")}>Postuler</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA for freelancers */}
          <div style={{ marginTop: 64, padding: "56px 40px", background: "linear-gradient(135deg, rgba(180, 158, 214, 0.1), rgba(240, 197, 116, 0.08))", border: "1px solid var(--stroke-strong)", borderRadius: "var(--r-xl)", textAlign: "center" }}>
            <h2 style={{ fontSize: "clamp(28px, 3.5vw, 40px)", fontWeight: 300, lineHeight: 1.2, marginBottom: 16 }}>
              Pas encore sur <em style={{ color: "var(--gold)", fontStyle: "italic" }}>Nébula</em> ?
            </h2>
            <p style={{ fontSize: 16, maxWidth: 520, margin: "0 auto 28px" }}>Créez votre profil en 10 minutes. Un·e de nos matchmakers vous contacte sous 48h.</p>
            <button className="btn btn--primary btn--lg" onClick={() => onSignIn("join")}>Créer mon profil freelance</button>
          </div>
        </div>
      </section>
    </div>
  );
};

Object.assign(window, { WorkPage });
