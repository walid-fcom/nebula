// Cosmic paper-cutout visuals — dense AURORA-style corner waves + animated celestial field

// ============================================
// Corner wave — 13 layered paper-cut ribbons
// ============================================
const CornerWave = ({ variant = "tl" }) => {
  const makeRibbon = (rX, rY, waveAmp, wavePhase, freq = 3) => {
    const pts = [];
    const steps = 22;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const angle = t * Math.PI / 2;
      const baseX = rX * Math.cos(angle);
      const baseY = rY * Math.sin(angle);
      const nx = -Math.cos(angle);
      const ny = -Math.sin(angle);
      const w = Math.sin(t * Math.PI * freq + wavePhase) * waveAmp;
      pts.push([baseX + nx * w, baseY + ny * w]);
    }
    let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) d += ` L ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)}`;
    d += ` L 0 0 Z`;
    return d;
  };

  const ribbons = [
    { fill: "#4a3470", rX: 760, rY: 740, amp: 26, phase: 0.3, freq: 2.6 },
    { fill: "#b49ed6", rX: 690, rY: 670, amp: 24, phase: 1.2, freq: 3.0 },
    { fill: "#d98aa8", rX: 625, rY: 615, amp: 22, phase: 0.7, freq: 2.8 },
    { fill: "#8ec4b4", rX: 565, rY: 555, amp: 20, phase: 2.1, freq: 3.2 },
    { fill: "#e89a7c", rX: 505, rY: 495, amp: 18, phase: 0.9, freq: 2.7 },
    { fill: "#7a5c96", rX: 450, rY: 440, amp: 17, phase: 1.8, freq: 3.1 },
    { fill: "#f0c574", rX: 395, rY: 385, amp: 15, phase: 0.4, freq: 2.9 },
    { fill: "#c87a98", rX: 340, rY: 335, amp: 13, phase: 2.3, freq: 3.0 },
    { fill: "#8ec4b4", rX: 290, rY: 285, amp: 12, phase: 1.1, freq: 2.8 },
    { fill: "#e89a7c", rX: 240, rY: 235, amp: 10, phase: 0.6, freq: 3.2 },
    { fill: "#d9a870", rX: 190, rY: 185, amp: 9,  phase: 2.0, freq: 2.7 },
    { fill: "#b49ed6", rX: 145, rY: 142, amp: 7,  phase: 1.5, freq: 3.0 },
    { fill: "#3d2a5c", rX: 100, rY: 98,  amp: 5,  phase: 0.2, freq: 2.5 },
  ];

  return (
    <svg viewBox="0 0 740 740" className={`cosmos__wave cosmos__wave--${variant}`} aria-hidden preserveAspectRatio="xMidYMid slice">
      {ribbons.map((r, i) => (
        <path key={i} d={makeRibbon(r.rX, r.rY, r.amp, r.phase, r.freq)} fill={r.fill}
          style={{ filter: `drop-shadow(0 5px 8px rgba(0,0,0,${0.4 - i * 0.022}))` }} />
      ))}
    </svg>
  );
};

// ============================================
// Planets — with optional orbit animation
// ============================================
const PlanetRinged = ({ style, size = 180, scheme = "purple", winkable = false, spin = false }) => {
  const id = `pr-${scheme}-${size}${winkable ? "-w" : ""}`;
  const schemes = {
    purple: { a: "#b49ed6", b: "#7a5c96", c: "#2d1d48", ring1: "#8ec4b4", ring2: "#f0c574" },
    mint:   { a: "#a8d4c4", b: "#4a8878", c: "#1a3830", ring1: "#e89a7c", ring2: "#f0c574" },
  };
  const s = schemes[scheme];
  const planetSvg = (
    <svg viewBox="0 0 200 200" width={size} height={size} className="cosmos__planet" style={winkable ? { pointerEvents: "auto" } : undefined} aria-hidden>
      <defs>
        <radialGradient id={`${id}-body`} cx="0.35" cy="0.3">
          <stop offset="0%" stopColor={s.a} />
          <stop offset="55%" stopColor={s.b} />
          <stop offset="100%" stopColor={s.c} />
        </radialGradient>
        <clipPath id={`${id}-clip`}><circle cx="100" cy="100" r="50" /></clipPath>
      </defs>
      <g className={spin ? "cosmos__ring-spin" : ""} style={{ transformOrigin: "100px 100px" }}>
        <ellipse cx="100" cy="100" rx="92" ry="22" fill="none" stroke={s.ring1} strokeWidth="7" opacity="0.9" transform="rotate(-18 100 100)" />
        <ellipse cx="100" cy="100" rx="88" ry="20" fill="none" stroke={s.ring2} strokeWidth="4" opacity="0.85" transform="rotate(-18 100 100)" />
      </g>
      <circle cx="100" cy="100" r="50" fill={`url(#${id}-body)`} />
      <g clipPath={`url(#${id}-clip)`} opacity="0.55">
        <ellipse cx="100" cy="88" rx="54" ry="4" fill="#e89a7c" />
        <ellipse cx="100" cy="105" rx="54" ry="6" fill="#f0c574" />
        <ellipse cx="100" cy="118" rx="54" ry="4" fill="#8ec4b4" />
      </g>
      <path d="M 15 118 A 92 22 -18 0 0 185 83" fill="none" stroke={s.ring2} strokeWidth="6" opacity="0.95" transform="rotate(-18 100 100)" />
      <ellipse cx="82" cy="82" rx="14" ry="10" fill="rgba(255,255,255,0.25)" />
      {winkable && (
        <g>
          <ellipse cx="88" cy="96" rx="4.2" ry="5.6" fill="#1a1028" />
          <circle cx="89.3" cy="94" r="1.5" fill="#f5ecd8" />
          <g className="cosmos__wink-eye--right">
            <ellipse cx="112" cy="96" rx="4.2" ry="5.6" fill="#1a1028" />
            <circle cx="113.3" cy="94" r="1.5" fill="#f5ecd8" />
          </g>
        </g>
      )}
    </svg>
  );
  if (winkable) {
    return (
      <div className="cosmos__wink-wrap cosmos__drift" style={{ position: "absolute", width: size, height: size, pointerEvents: "auto", filter: "drop-shadow(0 12px 24px rgba(0, 0, 0, 0.45))", ...style }} role="img" aria-label="Planet">
        {planetSvg}
      </div>
    );
  }
  return React.cloneElement(planetSvg, { style: { ...style } });
};

const PlanetStriped = ({ style, size = 120, scheme = "jupiter", driftClass = "cosmos__drift" }) => {
  const id = `ps-${scheme}-${size}`;
  const schemes = {
    jupiter: { a: "#f0c574", b: "#d97c5c", c: "#3a1d14" },
    mars:    { a: "#e89a7c", b: "#b8593c", c: "#3a1408" },
  };
  const s = schemes[scheme];
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} style={style} className={`cosmos__planet ${driftClass}`} aria-hidden>
      <defs>
        <radialGradient id={`${id}-body`} cx="0.32" cy="0.3">
          <stop offset="0%" stopColor={s.a} />
          <stop offset="60%" stopColor={s.b} />
          <stop offset="100%" stopColor={s.c} />
        </radialGradient>
        <clipPath id={`${id}-clip`}><circle cx="60" cy="60" r="44" /></clipPath>
      </defs>
      <circle cx="60" cy="60" r="44" fill={`url(#${id}-body)`} />
      <g clipPath={`url(#${id}-clip)`} opacity="0.5">
        <path d="M 16 50 Q 60 42 104 52" fill="none" stroke="#2a1a08" strokeWidth="3" />
        <path d="M 16 62 Q 60 56 104 66" fill="none" stroke="#2a1a08" strokeWidth="4" />
        <path d="M 16 78 Q 60 74 104 82" fill="none" stroke="#2a1a08" strokeWidth="3" />
        <path d="M 16 90 Q 60 88 104 94" fill="none" stroke="#2a1a08" strokeWidth="2" />
      </g>
      <ellipse cx="48" cy="48" rx="10" ry="7" fill="rgba(255,255,255,0.3)" />
    </svg>
  );
};

const PlanetSmall = ({ style, size = 60, colorA = "#b49ed6", colorB = "#5a4080", driftClass = "cosmos__drift" }) => {
  const id = `psm-${colorA.slice(1)}${colorB.slice(1)}-${size}`;
  return (
    <svg viewBox="0 0 60 60" width={size} height={size} style={style} className={`cosmos__planet ${driftClass}`} aria-hidden>
      <defs>
        <radialGradient id={id} cx="0.32" cy="0.3">
          <stop offset="0%" stopColor={colorA} />
          <stop offset="100%" stopColor={colorB} />
        </radialGradient>
      </defs>
      <circle cx="30" cy="30" r="24" fill={`url(#${id})`} />
      <ellipse cx="23" cy="23" rx="5" ry="3.5" fill="rgba(255,255,255,0.25)" />
    </svg>
  );
};

// 4-point gold star
const Sparkle = ({ style, size = 14, opacity = 0.9, twinkle = true }) => (
  <svg viewBox="0 0 20 20" width={size} height={size}
    style={{ position: "absolute", ...style }}
    className={`cosmos__sparkle ${twinkle ? "cosmos__sparkle--tw" : ""}`}
    aria-hidden>
    <path d="M10 0 L11.5 8.5 L20 10 L11.5 11.5 L10 20 L8.5 11.5 L0 10 L8.5 8.5 Z" fill="#f0c574" opacity={opacity} />
  </svg>
);

// Tiny round star — populates the field
const Dot = ({ style, size = 2, color = "#f5ecd8", twinkle = true, delay = 0 }) => (
  <span className={`cosmos__dot ${twinkle ? "cosmos__dot--tw" : ""}`}
    style={{ width: size, height: size, background: color, color, animationDelay: `${delay}s`, ...style }} aria-hidden />
);

const Constellation = ({ style, variant = "a", scale = 1 }) => {
  const sets = {
    a: { points: [[5,25],[25,10],[45,22],[65,8],[85,18]], lines: [[0,1],[1,2],[2,3],[3,4]] },
    b: { points: [[10,15],[30,35],[50,20],[70,40],[88,28]], lines: [[0,1],[1,2],[2,3],[3,4]] },
    c: { points: [[15,35],[35,10],[55,25],[78,40]], lines: [[0,1],[1,2],[2,3]] },
    d: { points: [[8,8],[28,20],[50,10],[70,28],[60,45]], lines: [[0,1],[1,2],[2,3],[2,4]] },
    e: { points: [[12,30],[32,8],[48,28],[68,14],[82,32]], lines: [[0,1],[1,2],[2,3],[3,4]] },
  };
  const { points, lines } = sets[variant] || sets.a;
  return (
    <svg viewBox="0 0 100 50" width={130 * scale} height={70 * scale} style={{ position: "absolute", ...style }} className="cosmos__constellation" aria-hidden>
      {lines.map(([a, b], i) => (
        <line key={i} x1={points[a][0]} y1={points[a][1]} x2={points[b][0]} y2={points[b][1]} stroke="#f0c574" strokeWidth="0.5" opacity="0.55" />
      ))}
      {points.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 0 ? 1.5 : 1.1} fill="#f5ecd8" opacity="0.9" />
      ))}
    </svg>
  );
};

const SecretConstellation = ({ style, scale = 1.2 }) => {
  const points = [[10,40],[28,25],[48,32],[66,20],[84,35]];
  const lines = [[0,1],[1,2],[2,3],[3,4]];
  return (
    <svg viewBox="0 0 100 50" width={130 * scale} height={70 * scale}
      style={{ position: "absolute", pointerEvents: "auto", cursor: "crosshair", ...style }}
      className="cosmos__constellation cosmos__constellation--secret"
      aria-hidden>
      <rect x="0" y="0" width="100" height="50" fill="transparent" />
      {lines.map(([a, b], i) => (
        <line key={`l-${i}`} x1={points[a][0]} y1={points[a][1]} x2={points[b][0]} y2={points[b][1]} stroke="#f0c574" strokeWidth="0.6" />
      ))}
      {points.map(([x, y], i) => (
        <circle key={`p-${i}`} cx={x} cy={y} r={i === 0 ? 1.8 : 1.4} fill="#f5ecd8" />
      ))}
    </svg>
  );
};

// ============================================
// Rocket — crosses the viewport diagonally with flame trail
// ============================================
const Rocket = () => (
  <div className="cosmos__rocket" aria-hidden>
    <svg viewBox="0 0 80 40" width="72" height="36">
      <defs>
        <linearGradient id="rkt-body" x1="0" x2="1">
          <stop offset="0%" stopColor="#f5ecd8" />
          <stop offset="100%" stopColor="#c8b08a" />
        </linearGradient>
        <linearGradient id="rkt-flame" x1="1" x2="0">
          <stop offset="0%" stopColor="#f0c574" stopOpacity="0" />
          <stop offset="30%" stopColor="#f0c574" />
          <stop offset="70%" stopColor="#e89a7c" />
          <stop offset="100%" stopColor="#d98aa8" />
        </linearGradient>
      </defs>
      {/* Flame trail */}
      <path d="M 0 20 Q 18 16 28 20 Q 18 24 0 20 Z" fill="url(#rkt-flame)" opacity="0.9">
        <animate attributeName="d" dur="0.12s" repeatCount="indefinite"
          values="M 0 20 Q 18 16 28 20 Q 18 24 0 20 Z;
                  M 2 20 Q 20 15 28 20 Q 20 25 2 20 Z;
                  M 0 20 Q 18 16 28 20 Q 18 24 0 20 Z" />
      </path>
      {/* Body */}
      <path d="M 28 14 L 56 14 L 70 20 L 56 26 L 28 26 Q 22 20 28 14 Z" fill="url(#rkt-body)" />
      {/* Fin top */}
      <path d="M 36 14 L 42 6 L 48 14 Z" fill="#d98aa8" />
      {/* Fin bottom */}
      <path d="M 36 26 L 42 34 L 48 26 Z" fill="#d98aa8" />
      {/* Window */}
      <circle cx="52" cy="20" r="3.5" fill="#1a1430" />
      <circle cx="52" cy="20" r="2.2" fill="#8ec4b4" />
      <circle cx="51" cy="19" r="0.8" fill="#f5ecd8" />
      {/* Nose highlight */}
      <path d="M 64 18 L 68 20 L 64 22" stroke="#f0c574" strokeWidth="0.8" fill="none" opacity="0.7" />
    </svg>
  </div>
);

// ============================================
// Star field — 3 parallax layers, many stars, twinkling
// ============================================
// Seeded pseudo-random so positions are stable across renders
const seededRand = (seed) => {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
};

const StarField = () => {
  const { layers } = React.useMemo(() => {
    const rand = seededRand(42);
    const mkLayer = (count, sizeMin, sizeMax, colors, opacityMin, opacityMax) => (
      Array.from({ length: count }, (_, i) => ({
        top: `${(rand() * 100).toFixed(2)}%`,
        left: `${(rand() * 100).toFixed(2)}%`,
        size: sizeMin + rand() * (sizeMax - sizeMin),
        color: colors[Math.floor(rand() * colors.length)],
        opacity: opacityMin + rand() * (opacityMax - opacityMin),
        delay: rand() * 4,
      }))
    );
    return {
      layers: {
        far:    mkLayer(150, 1.5, 2.4, ["#f5ecd8", "#b49ed6", "#c6b8d9", "#d4c4e8"], 0.55, 0.85),
        mid:    mkLayer(100, 2.2, 3.2, ["#f5ecd8", "#f0c574", "#8ec4b4", "#e89a7c"], 0.7, 1.0),
        near:   mkLayer(50,  3,   4.5, ["#f0c574", "#f5ecd8", "#e89a7c", "#d98aa8"], 0.85, 1.0),
      },
    };
  }, []);

  return (
    <>
      <div className="cosmos__layer cosmos__layer--far">
        {layers.far.map((s, i) => (
          <Dot key={`f${i}`} style={{ top: s.top, left: s.left, opacity: s.opacity }} size={s.size} color={s.color} delay={s.delay} />
        ))}
      </div>
      <div className="cosmos__layer cosmos__layer--mid">
        {layers.mid.map((s, i) => (
          <Dot key={`m${i}`} style={{ top: s.top, left: s.left, opacity: s.opacity }} size={s.size} color={s.color} delay={s.delay} />
        ))}
      </div>
      <div className="cosmos__layer cosmos__layer--near">
        {layers.near.map((s, i) => (
          <Dot key={`n${i}`} style={{ top: s.top, left: s.left, opacity: s.opacity }} size={s.size} color={s.color} delay={s.delay} />
        ))}
      </div>
    </>
  );
};

// ============================================
// SIGNATURE ICONIC ELEMENTS — big, colorful, always visible
// Inspired by the paper-cut cosmic illustration
// ============================================

// Giant golden Saturne with bold rings (left anchor of the composition)
const SignatureSaturn = ({ style }) => (
  <svg className="cosmos__sig cosmos__sig--saturn" width="240" height="200" viewBox="0 0 240 200" style={style} aria-hidden>
    <defs>
      <radialGradient id="sig-sat-body" cx="0.35" cy="0.35">
        <stop offset="0%" stopColor="#ffd97a" />
        <stop offset="50%" stopColor="#f0b040" />
        <stop offset="100%" stopColor="#a87020" />
      </radialGradient>
      <linearGradient id="sig-sat-ring" x1="0" y1="0.5" x2="1" y2="0.5">
        <stop offset="0%" stopColor="#a87020" />
        <stop offset="50%" stopColor="#ffd97a" />
        <stop offset="100%" stopColor="#a87020" />
      </linearGradient>
      <linearGradient id="sig-sat-band" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#d89030" />
        <stop offset="100%" stopColor="#ffe08a" />
      </linearGradient>
    </defs>
    {/* Back half of ring */}
    <ellipse cx="120" cy="100" rx="115" ry="22" fill="none" stroke="url(#sig-sat-ring)" strokeWidth="10" opacity="0.95" />
    <ellipse cx="120" cy="100" rx="102" ry="18" fill="none" stroke="#c88020" strokeWidth="3" opacity="0.6" />
    {/* Mask ring behind planet */}
    <circle cx="120" cy="98" r="60" fill="url(#sig-sat-body)" />
    {/* Bands */}
    <path d="M65,85 Q120,95 175,85" stroke="#c88020" strokeWidth="3" fill="none" opacity="0.55" />
    <path d="M68,110 Q120,122 172,110" stroke="#c88020" strokeWidth="3" fill="none" opacity="0.6" />
    <ellipse cx="102" cy="82" rx="14" ry="6" fill="#ffe08a" opacity="0.45" />
    {/* Front half of ring */}
    <path d="M 5,100 Q 120,135 235,100" fill="none" stroke="url(#sig-sat-ring)" strokeWidth="10" opacity="0.95" />
    <path d="M 18,100 Q 120,128 222,100" fill="none" stroke="#ffe08a" strokeWidth="3" opacity="0.7" />
  </svg>
);

// Crescent moon
const SignatureMoon = ({ style, size = 80 }) => (
  <svg className="cosmos__sig cosmos__sig--moon" width={size} height={size} viewBox="0 0 80 80" style={style} aria-hidden>
    <defs>
      <radialGradient id="sig-moon" cx="0.35" cy="0.35">
        <stop offset="0%" stopColor="#fff4a8" />
        <stop offset="100%" stopColor="#f0b040" />
      </radialGradient>
    </defs>
    <path d="M 55,10 A 32,32 0 1 0 55,70 A 22,32 0 1 1 55,10 Z" fill="url(#sig-moon)" />
  </svg>
);

// Colorful Earth-like planet (blue + green continents)
const SignatureEarth = ({ style, size = 90 }) => (
  <svg className="cosmos__sig cosmos__sig--earth" width={size} height={size} viewBox="0 0 90 90" style={style} aria-hidden>
    <defs>
      <radialGradient id="sig-earth-ocean" cx="0.35" cy="0.3">
        <stop offset="0%" stopColor="#6bb8e8" />
        <stop offset="60%" stopColor="#2a6a98" />
        <stop offset="100%" stopColor="#0a2848" />
      </radialGradient>
      <radialGradient id="sig-earth-highlight" cx="0.3" cy="0.25">
        <stop offset="0%" stopColor="rgba(255,255,255,0.5)" />
        <stop offset="60%" stopColor="rgba(255,255,255,0)" />
      </radialGradient>
    </defs>
    <circle cx="45" cy="45" r="40" fill="url(#sig-earth-ocean)" />
    {/* Continents */}
    <path d="M 18,38 Q 28,28 38,34 Q 42,42 34,48 Q 22,50 18,38 Z" fill="#4a9a4a" />
    <path d="M 48,22 Q 58,20 62,30 Q 60,38 52,36 Q 48,30 48,22 Z" fill="#5aa85a" />
    <path d="M 50,52 Q 62,50 68,58 Q 70,68 62,72 Q 52,70 50,52 Z" fill="#4a9a4a" />
    <path d="M 22,58 Q 32,56 36,62 Q 34,68 26,66 Q 20,64 22,58 Z" fill="#5aa85a" />
    <circle cx="45" cy="45" r="40" fill="url(#sig-earth-highlight)" />
    <circle cx="45" cy="45" r="40" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
  </svg>
);

// Cratered orange moon
const SignatureCrateredPlanet = ({ style, size = 100 }) => (
  <svg className="cosmos__sig cosmos__sig--cratered" width={size} height={size} viewBox="0 0 100 100" style={style} aria-hidden>
    <defs>
      <radialGradient id="sig-crater-body" cx="0.35" cy="0.3">
        <stop offset="0%" stopColor="#ff9848" />
        <stop offset="70%" stopColor="#d86818" />
        <stop offset="100%" stopColor="#7a2808" />
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="45" fill="url(#sig-crater-body)" />
    <circle cx="30" cy="38" r="7" fill="#8a3810" opacity="0.7" />
    <circle cx="62" cy="28" r="5" fill="#8a3810" opacity="0.6" />
    <circle cx="70" cy="60" r="9" fill="#8a3810" opacity="0.7" />
    <circle cx="42" cy="62" r="6" fill="#8a3810" opacity="0.65" />
    <circle cx="58" cy="72" r="4" fill="#8a3810" opacity="0.55" />
    <circle cx="26" cy="58" r="5" fill="#8a3810" opacity="0.6" />
    <circle cx="80" cy="42" r="3" fill="#8a3810" opacity="0.5" />
  </svg>
);

// Spiral shell planet (bottom-left)
const SignatureSpiralPlanet = ({ style, size = 70 }) => (
  <svg className="cosmos__sig cosmos__sig--spiral" width={size} height={size} viewBox="0 0 70 70" style={style} aria-hidden>
    <defs>
      <radialGradient id="sig-spiral" cx="0.35" cy="0.35">
        <stop offset="0%" stopColor="#ffd97a" />
        <stop offset="100%" stopColor="#c88020" />
      </radialGradient>
    </defs>
    <circle cx="35" cy="35" r="32" fill="url(#sig-spiral)" />
    <path d="M 35,35 m -24,0 a 24,24 0 1,1 48,0 a 16,16 0 1,1 -32,0 a 10,10 0 1,1 20,0 a 5,5 0 1,1 -10,0" fill="none" stroke="#8a5020" strokeWidth="2.5" opacity="0.85" />
  </svg>
);

// Big 5-point gold star (the sprinkled ones in the illustration)
const SignatureStar = ({ style, size = 28, delay = 0 }) => (
  <svg className="cosmos__sig-star" width={size} height={size} viewBox="0 0 28 28" style={{ ...style, animationDelay: `${delay}s` }} aria-hidden>
    <defs>
      <linearGradient id={`sig-star-${size}-${delay}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffe08a" />
        <stop offset="100%" stopColor="#f0a030" />
      </linearGradient>
    </defs>
    <path d="M 14,1 L 17,10 L 27,10 L 19,16 L 22,26 L 14,20 L 6,26 L 9,16 L 1,10 L 11,10 Z"
          fill={`url(#sig-star-${size}-${delay})`} stroke="#c87820" strokeWidth="0.8" strokeLinejoin="round" />
  </svg>
);

// BIG rocket with paper-cut flame trail — the hero of the composition
const SignatureRocket = ({ style }) => (
  <div className="cosmos__big-rocket" style={style} aria-hidden>
    <svg width="140" height="260" viewBox="0 0 140 260">
      <defs>
        <linearGradient id="big-flame" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#fff4a8" />
          <stop offset="40%" stopColor="#ffb040" />
          <stop offset="100%" stopColor="#e04818" />
        </linearGradient>
        <linearGradient id="big-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff4e8" />
          <stop offset="50%" stopColor="#f8e0c0" />
          <stop offset="100%" stopColor="#d8a070" />
        </linearGradient>
        <linearGradient id="big-fin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ff8830" />
          <stop offset="100%" stopColor="#c84818" />
        </linearGradient>
      </defs>
      {/* Flame — 3 layered tongues */}
      <path className="cosmos__big-rocket-flame cosmos__big-rocket-flame--1"
            d="M 52,170 Q 58,195 54,225 Q 65,215 70,245 Q 76,215 85,225 Q 82,195 88,170 Z" fill="url(#big-flame)" />
      <path className="cosmos__big-rocket-flame cosmos__big-rocket-flame--2"
            d="M 58,172 Q 62,195 60,220 Q 68,210 70,238 Q 72,210 80,220 Q 78,195 82,172 Z" fill="#ffd97a" opacity="0.9" />
      <path className="cosmos__big-rocket-flame cosmos__big-rocket-flame--3"
            d="M 64,175 Q 68,195 67,215 Q 70,208 70,228 Q 70,208 73,215 Q 72,195 76,175 Z" fill="#fff4a8" opacity="0.95" />
      {/* Fins */}
      <path d="M 48,145 L 38,178 L 55,175 Z" fill="url(#big-fin)" stroke="#8a3010" strokeWidth="1.5" />
      <path d="M 92,145 L 102,178 L 85,175 Z" fill="url(#big-fin)" stroke="#8a3010" strokeWidth="1.5" />
      {/* Body */}
      <path d="M 50,60 Q 50,100 52,170 L 88,170 Q 90,100 90,60 Q 90,30 70,10 Q 50,30 50,60 Z" fill="url(#big-body)" stroke="#a86840" strokeWidth="1.5" />
      {/* Nose tip */}
      <path d="M 60,40 Q 70,18 80,40 L 80,60 L 60,60 Z" fill="#e04818" stroke="#8a3010" strokeWidth="1.5" />
      {/* Porthole */}
      <circle cx="70" cy="90" r="14" fill="#6bb8e8" stroke="#a86840" strokeWidth="2.5" />
      <circle cx="65" cy="85" r="5" fill="rgba(255,255,255,0.6)" />
      {/* Body band */}
      <rect x="50" y="140" width="40" height="6" fill="#d8a070" />
      <rect x="50" y="118" width="40" height="3" fill="#c88048" opacity="0.7" />
    </svg>
  </div>
);

// Composite signature — always rendered, regardless of density
// Positioned in the MARGINS only — never over hero text or cards
const CosmicSignature = () => (
  <div className="cosmos cosmos--signature" aria-hidden>
    {/* Left anchor — big Saturne, sits off-screen enough not to crowd */}
    <SignatureSaturn style={{ top: "4%", left: "-4%" }} />
    {/* Right anchor — Earth in top-right */}
    <SignatureEarth style={{ top: "8%", right: "3%" }} size={78} />
    {/* Crescent moon — top margin, between hero text and nav */}
    <SignatureMoon style={{ top: "12%", left: "64%" }} size={52} />
    {/* Cratered planet — far right mid */}
    <SignatureCrateredPlanet style={{ top: "38%", right: "1%" }} size={82} />
    {/* Spiral — bottom-left deep */}
    <SignatureSpiralPlanet style={{ top: "62%", left: "-1%" }} size={62} />
    {/* Gold stars — only in side margins, avoid hero text band (x:18-82%, y:22-52%) */}
    <SignatureStar style={{ top: "6%",  left: "16%" }} size={18} delay={0} />
    <SignatureStar style={{ top: "4%", left: "44%" }} size={22} delay={0.4} />
    <SignatureStar style={{ top: "26%", left: "5%" }} size={20} delay={0.8} />
    <SignatureStar style={{ top: "44%", left: "8%" }} size={24} delay={0.2} />
    <SignatureStar style={{ top: "54%", left: "3%" }} size={18} delay={1.2} />
    <SignatureStar style={{ top: "22%", right: "14%" }} size={22} delay={0.6} />
    <SignatureStar style={{ top: "52%", right: "4%" }} size={20} delay={1.0} />
    <SignatureStar style={{ top: "78%", right: "8%" }} size={18} delay={1.4} />
    <SignatureStar style={{ top: "82%", left: "12%" }} size={22} delay={0.3} />
    {/* Rocket — travels through top margin area, small enough not to dominate */}
    <SignatureRocket style={{ top: "-34%", right: "12%" }} />
  </div>
);

// ============================================
// Cosmic background — everything composed
// ============================================
const CosmicBackground = ({ density = 1 }) => {
  // Big sparkles positioned deterministically
  const sparkles = [
    { top: "8%",  left: "28%", size: 12, op: 0.7, delay: 0.2 },
    { top: "12%", left: "58%", size: 16, op: 0.95, delay: 1.1 },
    { top: "18%", left: "76%", size: 10, op: 0.6, delay: 0.6 },
    { top: "24%", left: "38%", size: 14, op: 0.85, delay: 2.3 },
    { top: "30%", left: "86%", size: 12, op: 0.7, delay: 0.4 },
    { top: "34%", left: "14%", size: 18, op: 0.9, delay: 1.7 },
    { top: "42%", left: "50%", size: 10, op: 0.5, delay: 2.9 },
    { top: "46%", left: "72%", size: 14, op: 0.8, delay: 0.8 },
    { top: "52%", left: "26%", size: 12, op: 0.7, delay: 1.4 },
    { top: "58%", left: "88%", size: 11, op: 0.6, delay: 2.1 },
    { top: "64%", left: "44%", size: 16, op: 0.9, delay: 0.3 },
    { top: "68%", left: "18%", size: 10, op: 0.55, delay: 1.9 },
    { top: "74%", left: "64%", size: 14, op: 0.85, delay: 2.5 },
    { top: "80%", left: "32%", size: 11, op: 0.6, delay: 0.9 },
    { top: "84%", left: "80%", size: 13, op: 0.75, delay: 1.3 },
    { top: "22%", left: "6%",  size: 9,  op: 0.5, delay: 2.7 },
    { top: "88%", left: "52%", size: 10, op: 0.55, delay: 0.5 },
    { top: "40%", left: "62%", size: 14, op: 0.85, delay: 1.6 },
    { top: "16%", left: "48%", size: 12, op: 0.8, delay: 0.7 },
    { top: "76%", left: "56%", size: 14, op: 0.9, delay: 2.4 },
  ];

  const showExtras = density >= 0.5;
  const extraDense = density >= 1.5;

  return (
    <>
      <div className="cosmos" aria-hidden>
        <StarField />
        <CornerWave variant="tl" />
        <CornerWave variant="tr" />
        <CornerWave variant="bl" />
        <CornerWave variant="br" />

        {/* Multiple shooting stars — 5 on staggered timers, different paths */}
        <div className="cosmos__shooting-star cosmos__shooting-star--a" />
        <div className="cosmos__shooting-star cosmos__shooting-star--b" />
        <div className="cosmos__shooting-star cosmos__shooting-star--c" />
        <div className="cosmos__shooting-star cosmos__shooting-star--d" />
        <div className="cosmos__shooting-star cosmos__shooting-star--e" />

        {/* Rocket — independent traversal */}
        <Rocket />

        {showExtras && (
          <>
            <Constellation style={{ top: "7%", left: "52%" }} variant="a" />
            <Constellation style={{ top: "74%", left: "44%" }} variant="b" />
            <Constellation style={{ top: "48%", right: "28%" }} variant="c" scale={0.9} />
            <Constellation style={{ top: "22%", right: "38%" }} variant="e" scale={0.85} />
            <Constellation style={{ top: "86%", right: "12%" }} variant="d" scale={0.8} />
            {sparkles.map((s, i) => (
              <Sparkle key={i} style={{ top: s.top, left: s.left, animationDelay: `${s.delay}s` }} size={s.size} opacity={s.op} />
            ))}
            {extraDense && (
              <>
                <Sparkle style={{ top: "28%", left: "32%" }} size={10} opacity={0.6} />
                <Sparkle style={{ top: "60%", left: "42%" }} size={12} opacity={0.7} />
                <Sparkle style={{ top: "48%", left: "78%" }} size={11} opacity={0.7} />
                <Sparkle style={{ top: "38%", left: "58%" }} size={10} opacity={0.6} />
              </>
            )}
          </>
        )}
      </div>

      {showExtras && (
        <div className="cosmos cosmos--interactive" aria-hidden style={{ pointerEvents: "none" }}>
          <PlanetRinged size={170} style={{ top: "14%", right: "5%" }} scheme="purple" winkable spin />
          {/* All planets + constellations moved here so they escape the .cosmos stacking context */}
          <PlanetStriped size={110} style={{ top: "44%", left: "6%" }} scheme="jupiter" />
          <PlanetStriped size={80} style={{ top: "28%", right: "10%" }} scheme="mars" driftClass="cosmos__drift cosmos__drift--alt" />
          <PlanetSmall size={68} style={{ top: "20%", left: "22%" }} colorA="#e89a7c" colorB="#6a2a18" />
          <PlanetSmall size={50} style={{ top: "72%", left: "20%" }} colorA="#8ec4b4" colorB="#2a4a42" driftClass="cosmos__drift cosmos__drift--alt" />
          <PlanetSmall size={44} style={{ top: "58%", left: "28%" }} colorA="#b49ed6" colorB="#4a3070" />
          <PlanetSmall size={42} style={{ top: "66%", right: "22%" }} colorA="#f0c574" colorB="#6a4820" driftClass="cosmos__drift cosmos__drift--alt" />
          <PlanetSmall size={38} style={{ top: "14%", left: "40%" }} colorA="#d98aa8" colorB="#6a2a48" />
          <PlanetSmall size={34} style={{ top: "82%", right: "38%" }} colorA="#a8d4c4" colorB="#4a7a6e" driftClass="cosmos__drift cosmos__drift--alt" />
          {extraDense && (
            <>
              <PlanetSmall size={32} style={{ top: "36%", right: "42%" }} colorA="#d98aa8" colorB="#6a2a48" />
              <PlanetSmall size={28} style={{ top: "62%", left: "54%" }} colorA="#f0c574" colorB="#8a5820" driftClass="cosmos__drift cosmos__drift--alt" />
              <PlanetSmall size={24} style={{ top: "28%", left: "62%" }} colorA="#8ec4b4" colorB="#2a4a42" />
            </>
          )}
          <SecretConstellation style={{ top: "56%", left: "6%" }} />
        </div>
      )}

      {/* Always-visible signature layer — rendered LAST so it wins at same z-index */}
      <CosmicSignature />
    </>
  );
};

const NebulaMark = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden>
    <defs>
      <radialGradient id="nmk" cx="0.3" cy="0.3">
        <stop offset="0%" stopColor="#f7d99a" />
        <stop offset="100%" stopColor="#d9a94a" />
      </radialGradient>
    </defs>
    <circle cx="16" cy="16" r="7" fill="url(#nmk)" />
    <ellipse cx="16" cy="16" rx="14" ry="4" fill="none" stroke="#f0c574" strokeWidth="1.5" opacity="0.85" transform="rotate(-20 16 16)" />
    <circle cx="26" cy="8" r="1.5" fill="#f5ecd8" />
    <circle cx="6" cy="24" r="1" fill="#f5ecd8" opacity="0.8" />
  </svg>
);

const Avatar = ({ name, size = 56, variant = 1 }) => {
  const initials = name ? name.split(" ").map(n => n[0]).slice(0,2).join("") : "?";
  return (
    <div className={`avatar avatar--${variant}`} style={{ width: size, height: size, fontSize: size * 0.38 }}>
      {initials}
    </div>
  );
};

Object.assign(window, { CornerWave, PlanetRinged, PlanetStriped, PlanetSmall, Sparkle, Dot, Constellation, SecretConstellation, Rocket, StarField, CosmicBackground, CosmicSignature, SignatureSaturn, SignatureEarth, SignatureMoon, SignatureCrateredPlanet, SignatureSpiralPlanet, SignatureStar, SignatureRocket, NebulaMark, Avatar });
