// Enterprise + Pricing pages

const EnterprisePage = ({ onNav, onSignIn }) => (
  <div className="page-fade">
    <section className="section" style={{ paddingTop: 60 }}>
      <div className="container container--narrow">
        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 64, alignItems: "center" }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: 24 }}>Nébula Entreprise</div>
            <h1 style={{ fontSize: "clamp(40px, 5vw, 64px)", fontWeight: 300, lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: 24 }}>
              Une constellation de talents <em style={{ color: "var(--gold)", fontStyle: "italic" }}>pour votre organisation</em>.
            </h1>
            <p style={{ fontSize: 17, color: "var(--ink-dim)", marginBottom: 32 }}>
              Contrats-cadre, conformité RGPD, facturation unique et account manager dédié. Nébula s'intègre à vos process achats et RH pour faire venir les bons profils, vite.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button className="btn btn--primary btn--lg" onClick={() => onSignIn("demo")}>Demander une démo</button>
              <button className="btn btn--ghost btn--lg">Voir la brochure</button>
            </div>
          </div>
          <div>
            <div className="card" style={{ padding: 32 }}>
              <div className="label">Logos clients</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16, marginTop: 16 }}>
                {["Caelis", "Lunaria", "Horizon", "Atelier S.", "Stellaris", "Maison K."].map(c => (
                  <div key={c} style={{ padding: "18px 12px", border: "1px solid var(--stroke)", borderRadius: "var(--r-md)", textAlign: "center", fontFamily: "var(--ff-display)", fontSize: 17, color: "var(--ink-dim)", fontStyle: "italic" }}>
                    {c}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container container--narrow">
        <h2 style={{ fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 300, textAlign: "center", marginBottom: 56 }}>
          Tout ce qu'il faut <em style={{ color: "var(--gold)", fontStyle: "italic" }}>pour scaler</em>
        </h2>
        <div className="cols-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {[
            { t: "Matching augmenté", d: "Notre équipe + IA sélectionne 3 profils en 48h pour chaque brief. Taux d'acceptation : 87%." },
            { t: "Conformité & RGPD", d: "DPA, ISO 27001, hébergement UE. Vos données restent en Europe." },
            { t: "Facturation unique", d: "Un seul bon de commande, un seul fournisseur, plusieurs freelances. Vos achats respirent." },
            { t: "Account manager", d: "Un·e interlocuteur·ice dédié·e qui connaît vos équipes, vos projets, vos contraintes." },
            { t: "Intégrations SIRH", d: "Workday, Teamtailor, Lucca — on s'intègre à votre stack RH et finance sans friction." },
            { t: "SLA garantis", d: "Remplacement sous 72h, audits qualité trimestriels, reporting mensuel sur vos missions." },
          ].map(b => (
            <div key={b.t} className="card" style={{ padding: 28 }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(240, 197, 116, 0.15)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--gold)", fontFamily: "var(--ff-display)", marginBottom: 16 }}>✦</div>
              <h3 style={{ fontSize: 19, marginBottom: 10 }}>{b.t}</h3>
              <p style={{ fontSize: 14 }}>{b.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container container--narrow">
        <div style={{ padding: "56px 40px", background: "linear-gradient(135deg, rgba(240, 197, 116, 0.12), rgba(122, 92, 150, 0.1))", border: "1px solid var(--stroke-strong)", borderRadius: "var(--r-xl)", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(28px, 3.4vw, 42px)", fontWeight: 300, marginBottom: 16 }}>
            Parlons de votre <em style={{ color: "var(--gold)", fontStyle: "italic" }}>feuille de route</em>.
          </h2>
          <p style={{ fontSize: 16, marginBottom: 28, maxWidth: 520, margin: "0 auto 28px" }}>30 minutes avec un·e de nos responsables entreprise pour voir si Nébula colle à vos enjeux.</p>
          <button className="btn btn--primary btn--lg" onClick={() => onSignIn("demo")}>Réserver un créneau</button>
        </div>
      </div>
    </section>
  </div>
);

const PricingPage = ({ onSignIn }) => {
  const [mode, setMode] = React.useState("client"); // client | freelance

  const clientTiers = [
    { name: "Starter", price: "Gratuit", sub: "Pour essayer Nébula", cta: "Commencer", featured: false, features: ["Jusqu'à 2 missions / an", "Matching standard", "Commission 15%", "Support email"] },
    { name: "Pro", price: "490€", priceSub: "/ mois", sub: "Pour recruter régulièrement", cta: "Choisir Pro", featured: true, features: ["Missions illimitées", "Matching prioritaire (48h)", "Commission 10%", "Account manager", "Facturation unique", "DPA & SLA"] },
    { name: "Enterprise", price: "Sur mesure", sub: "Pour les équipes > 200p.", cta: "Nous contacter", featured: false, features: ["Tout Pro, plus :", "Intégrations SIRH", "Commission négociée", "Audit trimestriel", "SSO / SAML", "Priorité support 24/7"] },
  ];

  const freelanceTiers = [
    { name: "Découverte", price: "0€", sub: "Pour construire votre profil", cta: "Créer mon profil", featured: false, features: ["Profil public", "Candidatures illimitées", "Commission 12%", "Paiement sous 14j"] },
    { name: "Certifié·e", price: "19€", priceSub: "/ mois", sub: "Pour les freelances établis", cta: "Passer certifié·e", featured: true, features: ["Badge Nébula vérifié", "Visibilité doublée", "Commission 8%", "Paiement sous 5j", "Matching proactif", "Masterclass mensuelles"] },
    { name: "Collectif", price: "Sur mesure", sub: "Pour les studios & collectifs", cta: "Nous parler", featured: false, features: ["Profil collectif", "Facturation groupée", "Commission dégressive", "Account manager"] },
  ];

  const tiers = mode === "client" ? clientTiers : freelanceTiers;

  return (
    <div className="page-fade">
      <section className="section" style={{ paddingTop: 60 }}>
        <div className="container container--narrow text-center">
          <div className="eyebrow" style={{ marginBottom: 24, justifyContent: "center", display: "inline-flex" }}>Tarifs transparents</div>
          <h1 style={{ fontSize: "clamp(40px, 5vw, 64px)", fontWeight: 300, lineHeight: 1.1, marginBottom: 20, letterSpacing: "-0.02em" }}>
            Pas de frais cachés.<br />
            Pas de <em style={{ color: "var(--gold)", fontStyle: "italic" }}>surprise</em>.
          </h1>
          <p style={{ fontSize: 17, color: "var(--ink-dim)", maxWidth: 520, margin: "0 auto 40px" }}>Choisissez un plan adapté à votre usage. Sans engagement, résiliation à tout moment.</p>

          <div style={{ display: "inline-flex", padding: 4, background: "rgba(26, 20, 48, 0.6)", border: "1px solid var(--stroke)", borderRadius: 999 }}>
            {[["client", "Clients"], ["freelance", "Freelances"]].map(([v, l]) => (
              <button key={v} onClick={() => setMode(v)} style={{
                padding: "10px 24px", borderRadius: 999, fontSize: 14, fontWeight: 500,
                background: mode === v ? "linear-gradient(180deg, var(--gold-soft), var(--gold))" : "transparent",
                color: mode === v ? "#2a1a08" : "var(--ink-dim)",
                transition: "all 0.2s",
              }}>{l}</button>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "40px 0 80px", position: "relative", zIndex: 1 }}>
        <div className="container">
          <div className="cols-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, maxWidth: 1040, margin: "0 auto" }}>
            {tiers.map(t => (
              <div key={t.name} className="card" style={{
                padding: 32,
                ...(t.featured ? {
                  border: "1px solid var(--gold)",
                  background: "linear-gradient(180deg, rgba(240, 197, 116, 0.12), rgba(46, 35, 86, 0.55))",
                  boxShadow: "var(--sh-glow)",
                  position: "relative",
                } : {}),
              }}>
                {t.featured && (
                  <div style={{ position: "absolute", top: -12, left: 24, padding: "4px 12px", background: "var(--gold)", color: "#2a1a08", fontSize: 11, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", borderRadius: 999 }}>
                    Populaire
                  </div>
                )}
                <div style={{ fontSize: 14, color: "var(--ink-muted)", textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: 10 }}>{t.name}</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 6 }}>
                  <span style={{ fontFamily: "var(--ff-display)", fontSize: 44, color: "var(--gold)", fontWeight: 300, lineHeight: 1 }}>{t.price}</span>
                  {t.priceSub && <span style={{ fontSize: 14, color: "var(--ink-muted)" }}>{t.priceSub}</span>}
                </div>
                <div style={{ fontSize: 14, color: "var(--ink-dim)", marginBottom: 24, minHeight: 22 }}>{t.sub}</div>
                <button className={t.featured ? "btn btn--primary" : "btn btn--ghost"} style={{ width: "100%", marginBottom: 24 }} onClick={() => onSignIn("join")}>{t.cta}</button>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
                  {t.features.map(f => (
                    <li key={f} style={{ fontSize: 14, display: "flex", gap: 10, alignItems: "flex-start" }}>
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ marginTop: 4, flexShrink: 0 }}>
                        <path d="m3 8 3.5 3.5L13 5" stroke="#f0c574" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span style={{ color: "var(--ink-dim)" }}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 64, fontSize: 14, color: "var(--ink-muted)" }}>
            Questions sur les tarifs ? <a style={{ color: "var(--gold)", cursor: "pointer" }}>Consultez la FAQ →</a>
          </div>
        </div>
      </section>
    </div>
  );
};

Object.assign(window, { EnterprisePage, PricingPage });
