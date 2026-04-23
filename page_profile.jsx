// Freelancer profile page

const ProfilePage = ({ freelancerId, onNav, onSignIn }) => {
  const f = FREELANCERS.find(x => x.id === freelancerId) || FREELANCERS[0];

  return (
    <div className="page-fade">
      <section style={{ padding: "40px 0 0", position: "relative", zIndex: 1 }}>
        <div className="container">
          <button onClick={() => onNav("search")} style={{ color: "var(--ink-muted)", fontSize: 13, marginBottom: 24, display: "inline-flex", alignItems: "center", gap: 6 }}>
            ← Retour à la recherche
          </button>

          <div className="profile-layout" style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 40, alignItems: "start" }}>
            {/* LEFT — main */}
            <div>
              {/* Header */}
              <div className="card" style={{ padding: 36 }}>
                <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
                  <Avatar name={f.name} size={96} variant={f.avatar} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 4 }}>
                      <h1 style={{ fontSize: 32, fontFamily: "var(--ff-display)", fontWeight: 400 }}>{f.name}</h1>
                      {f.verified && (
                        <svg width="22" height="22" viewBox="0 0 16 16" fill="none">
                          <path d="M8 0l2 2h2.8v2.8L14.8 7 13 9.2V12h-2.8L8 14l-2.2-2H3V9.2L1.2 7 3 4.8V2h2.8L8 0z" fill="#f0c574" />
                          <path d="m5 7.5 2 2 4-4" stroke="#2a1a08" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                      {f.badge === "top" && <span className="tag tag--gold">Top 1%</span>}
                    </div>
                    <p style={{ fontSize: 16, color: "var(--gold)", marginBottom: 10 }}>{f.title}</p>
                    <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap", fontSize: 13, color: "var(--ink-dim)" }}>
                      <Stars value={f.rating} />
                      <span>{f.reviews} avis</span>
                      <span>·</span>
                      <span>{f.projects} missions</span>
                      <span>·</span>
                      <span>{f.city}</span>
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: 17, marginTop: 28, lineHeight: 1.7, color: "var(--ink)", fontStyle: "italic", fontFamily: "var(--ff-display)", fontWeight: 300 }}>
                  "{f.tagline}"
                </p>
              </div>

              {/* About */}
              <div className="card" style={{ padding: 36, marginTop: 24 }}>
                <h2 style={{ fontSize: 22, marginBottom: 16 }}>À propos</h2>
                <p style={{ fontSize: 15, lineHeight: 1.7 }}>{f.bio}</p>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, marginTop: 32, paddingTop: 28, borderTop: "1px solid var(--stroke)" }}>
                  <div>
                    <div className="label">Expérience</div>
                    <div style={{ fontFamily: "var(--ff-display)", fontSize: 28, color: "var(--gold)", fontWeight: 300 }}>{f.years} ans</div>
                  </div>
                  <div>
                    <div className="label">Missions livrées</div>
                    <div style={{ fontFamily: "var(--ff-display)", fontSize: 28, color: "var(--gold)", fontWeight: 300 }}>{f.projects}</div>
                  </div>
                  <div>
                    <div className="label">Taux de satisfaction</div>
                    <div style={{ fontFamily: "var(--ff-display)", fontSize: 28, color: "var(--gold)", fontWeight: 300 }}>{Math.round(f.rating / 5 * 100)}%</div>
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="card" style={{ padding: 36, marginTop: 24 }}>
                <h2 style={{ fontSize: 22, marginBottom: 20 }}>Compétences</h2>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {f.skills.map(s => <span key={s} className="chip chip--active" style={{ cursor: "default" }}>{s}</span>)}
                </div>
                <div style={{ marginTop: 28 }}>
                  <div className="label">Langues</div>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 8 }}>
                    {f.languages.map(l => <span key={l} className="tag">{l}</span>)}
                  </div>
                </div>
              </div>

              {/* Portfolio */}
              <div className="card" style={{ padding: 36, marginTop: 24 }}>
                <h2 style={{ fontSize: 22, marginBottom: 20 }}>Portfolio sélectionné</h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
                  {[
                    { title: "Refonte app mobile", client: "Blablacar", color: "linear-gradient(135deg, #d98aa8, #7a5c96)" },
                    { title: "Design System v3", client: "Alan", color: "linear-gradient(135deg, #8ec4b4, #4a7a6e)" },
                    { title: "Landing & marque", client: "Stellaris", color: "linear-gradient(135deg, #e89a7c, #a85c3c)" },
                  ].map((p, i) => (
                    <div key={i} style={{ borderRadius: "var(--r-md)", overflow: "hidden", cursor: "pointer" }}>
                      <div style={{ height: 140, background: p.color, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--ff-display)", fontSize: 40, color: "rgba(255,255,255,0.4)", fontWeight: 300 }}>
                        {p.client[0]}
                      </div>
                      <div style={{ padding: "12px 2px" }}>
                        <div style={{ fontSize: 14, fontWeight: 500 }}>{p.title}</div>
                        <div style={{ fontSize: 12, color: "var(--ink-muted)", marginTop: 2 }}>{p.client}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews */}
              <div className="card" style={{ padding: 36, marginTop: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 24 }}>
                  <h2 style={{ fontSize: 22 }}>Avis clients</h2>
                  <Stars value={f.rating} size={16} />
                </div>
                {[
                  { who: "Clara V.", role: "CPO, Lunaria", quote: "Travailler avec " + f.name.split(" ")[0] + " a été l'une des meilleures décisions de notre année. Rigueur, créativité, livraison à l'heure.", date: "Il y a 2 semaines" },
                  { who: "Antoine R.", role: "Founder, Heliora", quote: "Communication excellente, sens du détail impressionnant. Je recommanderais sans hésiter.", date: "Il y a 1 mois" },
                ].map((r, i) => (
                  <div key={i} style={{ padding: "20px 0", borderTop: i > 0 ? "1px solid var(--stroke)" : "none" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{r.who} <span style={{ color: "var(--ink-muted)", fontWeight: 400 }}>· {r.role}</span></div>
                      <div style={{ fontSize: 12, color: "var(--ink-muted)" }}>{r.date}</div>
                    </div>
                    <p style={{ fontSize: 14 }}>{r.quote}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT — sidebar */}
            <aside style={{ position: "sticky", top: 100 }}>
              <div className="card" style={{ padding: 28 }}>
                <div className="label">Tarif</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 20 }}>
                  <span style={{ fontFamily: "var(--ff-display)", fontSize: 40, color: "var(--gold)", fontWeight: 300 }}>
                    {f.unit === "projet" ? `${(f.rate/1000).toFixed(0)}k€` : `${f.rate}€`}
                  </span>
                  <span style={{ fontSize: 14, color: "var(--ink-muted)" }}>/ {f.unit}</span>
                </div>

                <button className="btn btn--primary" style={{ width: "100%", marginBottom: 10 }} onClick={() => onSignIn("contact")}>
                  Contacter {f.name.split(" ")[0]}
                </button>
                <button className="btn btn--ghost" style={{ width: "100%" }}>
                  Sauvegarder
                </button>

                <div style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid var(--stroke)", display: "flex", flexDirection: "column", gap: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                    <span style={{ color: "var(--ink-muted)" }}>Temps de réponse</span>
                    <span style={{ color: "var(--ink)" }}>{"< 2h"}</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                    <span style={{ color: "var(--ink-muted)" }}>Disponibilité</span>
                    <span style={{ color: "var(--mint)" }}>● Disponible</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                    <span style={{ color: "var(--ink-muted)" }}>Taux de succès</span>
                    <span style={{ color: "var(--ink)" }}>98%</span>
                  </div>
                </div>
              </div>

              <div className="card" style={{ padding: 24, marginTop: 16 }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 12 }}>
                  <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
                    <path d="M8 0l2 2h2.8v2.8L14.8 7 13 9.2V12h-2.8L8 14l-2.2-2H3V9.2L1.2 7 3 4.8V2h2.8L8 0z" fill="#f0c574" />
                  </svg>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>Profil vérifié Nébula</div>
                </div>
                <p style={{ fontSize: 13 }}>Identité, expérience et références validées par notre équipe.</p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};

Object.assign(window, { ProfilePage });
