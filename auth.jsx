// Auth modal — sign in / join

const AuthModal = ({ mode, onClose }) => {
  const [tab, setTab] = React.useState(mode === "signin" ? "signin" : "join");
  const [role, setRole] = React.useState("client");
  const [email, setEmail] = React.useState("");
  const [pwd, setPwd] = React.useState("");
  const [name, setName] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const title = tab === "signin" ? "Content·e de vous revoir" :
                mode === "demo" ? "Réserver une démo Nébula" :
                mode === "contact" ? "Contacter ce profil" :
                mode === "apply" ? "Postuler à cette mission" :
                "Rejoignez Nébula";

  if (submitted) {
    return (
      <div className="modal-backdrop" onClick={onClose}>
        <div className="modal" onClick={(e) => e.stopPropagation()} style={{ textAlign: "center" }}>
          <div style={{ fontSize: 48, color: "var(--gold)", fontFamily: "var(--ff-display)", marginBottom: 20 }}>✦</div>
          <h2 style={{ fontSize: 26, fontWeight: 400, marginBottom: 12 }}>À très bientôt.</h2>
          <p style={{ fontSize: 15, marginBottom: 28 }}>On vous envoie un email de confirmation dans les prochaines minutes.</p>
          <button className="btn btn--primary" onClick={onClose} style={{ width: "100%" }}>Fermer</button>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Fermer">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>

        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ display: "inline-flex", marginBottom: 20 }}><NebulaMark size={36} /></div>
          <h2 style={{ fontSize: 26, fontWeight: 400 }}>{title}</h2>
        </div>

        {(mode === "signin" || mode === "join") && (
          <div style={{ display: "flex", gap: 4, padding: 4, background: "rgba(26, 20, 48, 0.6)", borderRadius: 999, marginBottom: 20 }}>
            {[["signin", "Connexion"], ["join", "Inscription"]].map(([v, l]) => (
              <button key={v} onClick={() => setTab(v)} style={{
                flex: 1, padding: "10px", borderRadius: 999, fontSize: 13, fontWeight: 500,
                background: tab === v ? "linear-gradient(180deg, var(--gold-soft), var(--gold))" : "transparent",
                color: tab === v ? "#2a1a08" : "var(--ink-dim)",
              }}>{l}</button>
            ))}
          </div>
        )}

        {tab === "join" && (
          <div style={{ marginBottom: 16 }}>
            <div className="label">Je suis</div>
            <div style={{ display: "flex", gap: 8 }}>
              {[["client", "Client"], ["freelance", "Freelance"]].map(([v, l]) => (
                <button key={v} onClick={() => setRole(v)} style={{
                  flex: 1, padding: "14px", borderRadius: "var(--r-md)", fontSize: 14,
                  border: `1px solid ${role === v ? "var(--gold)" : "var(--stroke)"}`,
                  background: role === v ? "rgba(240, 197, 116, 0.12)" : "transparent",
                  color: role === v ? "var(--gold)" : "var(--ink-dim)",
                  transition: "all 0.2s",
                }}>{l}</button>
              ))}
            </div>
          </div>
        )}

        <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {(tab === "join" || mode === "demo" || mode === "contact" || mode === "apply") && (
            <input className="input" placeholder="Nom complet" value={name} onChange={(e) => setName(e.target.value)} required />
          )}
          <input className="input" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          {(tab === "signin" || tab === "join") && (
            <input className="input" placeholder="Mot de passe" type="password" value={pwd} onChange={(e) => setPwd(e.target.value)} required />
          )}
          {(mode === "contact" || mode === "apply") && (
            <textarea className="input" placeholder={mode === "apply" ? "Parlez-nous de votre expérience…" : "Décrivez votre projet…"} rows="4" style={{ resize: "vertical", fontFamily: "inherit" }} />
          )}
          <button type="submit" className="btn btn--primary btn--lg" style={{ marginTop: 8 }}>
            {tab === "signin" ? "Se connecter" :
             mode === "demo" ? "Réserver" :
             mode === "contact" ? "Envoyer le message" :
             mode === "apply" ? "Envoyer ma candidature" :
             "Créer mon compte"}
          </button>
        </form>

        {tab === "signin" && (
          <div style={{ textAlign: "center", marginTop: 16, fontSize: 13, color: "var(--ink-muted)" }}>
            Pas encore de compte ? <a onClick={() => setTab("join")} style={{ color: "var(--gold)", cursor: "pointer" }}>Créez-en un</a>
          </div>
        )}

        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0 16px" }}>
          <div style={{ flex: 1, height: 1, background: "var(--stroke)" }} />
          <span style={{ fontSize: 11, color: "var(--ink-muted)", textTransform: "uppercase", letterSpacing: "0.15em" }}>ou</span>
          <div style={{ flex: 1, height: 1, background: "var(--stroke)" }} />
        </div>
        <button className="btn btn--ghost" style={{ width: "100%" }}>Continuer avec Google</button>
      </div>
    </div>
  );
};

Object.assign(window, { AuthModal });
