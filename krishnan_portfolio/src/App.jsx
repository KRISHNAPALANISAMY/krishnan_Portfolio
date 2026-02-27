import { useState, useEffect, useRef, useCallback } from "react";

/* ─── GLOBAL STYLES injected once ─── */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Fira+Code:wght@300;400;500;600;700&family=Syne:wght@400;600;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #06040f;
    --bg2: #0c0818;
    --purple: #a855f7;
    --purple-dim: #7c3aed;
    --purple-glow: rgba(168,85,247,0.15);
    --cyan: #22d3ee;
    --pink: #f472b6;
    --text: #e2d9f3;
    --muted: #6b5f87;
    --border: rgba(168,85,247,0.18);
    --card: rgba(168,85,247,0.04);
  }

  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'Fira Code', monospace;
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--purple-dim); border-radius: 2px; }

  @keyframes float {
    0%,100% { transform: translateY(0px) rotate(0deg); }
    33% { transform: translateY(-18px) rotate(2deg); }
    66% { transform: translateY(-8px) rotate(-1deg); }
  }
  @keyframes pulse-glow {
    0%,100% { box-shadow: 0 0 8px var(--purple), 0 0 20px rgba(168,85,247,0.3); }
    50% { box-shadow: 0 0 20px var(--purple), 0 0 50px rgba(168,85,247,0.6), 0 0 80px rgba(168,85,247,0.2); }
  }
  @keyframes scanline {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(100vh); }
  }
  @keyframes glitch1 {
    0%,100% { clip-path: inset(0 0 100% 0); transform: translate(0); }
    10% { clip-path: inset(10% 0 60% 0); transform: translate(-4px, 2px); }
    20% { clip-path: inset(50% 0 20% 0); transform: translate(4px, -2px); }
    30% { clip-path: inset(80% 0 5% 0); transform: translate(-2px, 1px); }
    40%,100% { clip-path: inset(0 0 100% 0); transform: translate(0); }
  }
  @keyframes glitch2 {
    0%,100% { clip-path: inset(0 0 100% 0); transform: translate(0); }
    10% { clip-path: inset(30% 0 40% 0); transform: translate(4px, -1px); }
    25% { clip-path: inset(60% 0 15% 0); transform: translate(-4px, 2px); }
    35%,100% { clip-path: inset(0 0 100% 0); transform: translate(0); }
  }
  @keyframes borderFlow {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes slideRight {
    from { opacity: 0; transform: translateX(-40px); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes spin-slow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes matrix-fall {
    0% { transform: translateY(-100%); opacity: 1; }
    100% { transform: translateY(100vh); opacity: 0; }
  }
  @keyframes terminal-blink {
    0%,49% { opacity: 1; }
    50%,100% { opacity: 0; }
  }
  @keyframes neon-flicker {
    0%,19%,21%,23%,25%,54%,56%,100% { text-shadow: 0 0 8px var(--purple), 0 0 16px var(--purple), 0 0 32px var(--purple-dim); }
    20%,24%,55% { text-shadow: none; }
  }
  @keyframes orbit {
    from { transform: rotate(0deg) translateX(80px) rotate(0deg); }
    to { transform: rotate(360deg) translateX(80px) rotate(-360deg); }
  }
  @keyframes progress-fill {
    from { width: 0%; }
    to { width: var(--target-width); }
  }
  @keyframes grid-move {
    from { transform: perspective(500px) rotateX(45deg) translateY(0); }
    to { transform: perspective(500px) rotateX(45deg) translateY(60px); }
  }

  .section-enter {
    animation: fadeUp 0.7s ease forwards;
  }
  .slide-enter {
    animation: slideRight 0.6s ease forwards;
  }

  .glitch-text {
    position: relative;
    display: inline-block;
  }
  .glitch-text::before,
  .glitch-text::after {
    content: attr(data-text);
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 100%;
    color: var(--purple);
  }
  .glitch-text::before {
    animation: glitch1 4s infinite;
    color: var(--cyan);
    text-shadow: 2px 0 var(--cyan);
  }
  .glitch-text::after {
    animation: glitch2 4s infinite;
    color: var(--pink);
    text-shadow: -2px 0 var(--pink);
  }

  .neon-btn {
    position: relative;
    padding: 10px 24px;
    background: transparent;
    border: 1px solid var(--purple);
    color: var(--purple);
    font-family: 'Fira Code', monospace;
    font-size: 12px;
    letter-spacing: 2px;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.3s;
    overflow: hidden;
  }
  .neon-btn::before {
    content: '';
    position: absolute;
    top: 0; left: -100%;
    width: 100%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(168,85,247,0.2), transparent);
    transition: left 0.4s;
  }
  .neon-btn:hover::before { left: 100%; }
  .neon-btn:hover {
    color: #fff;
    background: rgba(168,85,247,0.1);
    box-shadow: 0 0 20px rgba(168,85,247,0.4), inset 0 0 20px rgba(168,85,247,0.1);
  }

  .card-hover {
    transition: transform 0.3s, box-shadow 0.3s, border-color 0.3s;
  }
  .card-hover:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(168,85,247,0.2);
    border-color: rgba(168,85,247,0.4) !important;
  }
`;

/* ─── PARTICLE BACKGROUND ─── */
function ParticleField() {
  const canvasRef = useRef(null);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.5 + 0.1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(168,85,247,${p.alpha})`;
        ctx.fill();
      });
      // draw lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(168,85,247,${0.08 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      animRef.current = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0, left: 0,
        width: "100vw", height: "100vh",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

/* ─── SCANLINE OVERLAY ─── */
function Scanline() {
  return (
    <div
      style={{
        position: "fixed",
        top: 0, left: 0,
        width: "100%",
        height: "4px",
        background: "linear-gradient(transparent, rgba(168,85,247,0.08), transparent)",
        animation: "scanline 6s linear infinite",
        pointerEvents: "none",
        zIndex: 9999,
      }}
    />
  );
}

/* ─── MATRIX RAIN small side decoration ─── */
function MatrixColumn({ left, delay }) {
  const chars = "01アイウエオカキクケコサシスセソ{}[];()<>".split("");
  return (
    <div
      style={{
        position: "fixed",
        left,
        top: 0,
        display: "flex",
        flexDirection: "column",
        gap: 4,
        animation: `matrix-fall ${3 + delay}s linear infinite`,
        animationDelay: `${delay}s`,
        pointerEvents: "none",
        zIndex: 0,
        opacity: 0.06,
      }}
    >
      {chars.map((c, i) => (
        <span key={i} style={{ color: "#a855f7", fontSize: 11, fontFamily: "'Fira Code', monospace" }}>
          {c}
        </span>
      ))}
    </div>
  );
}

/* ─── TYPING EFFECT ─── */
function TypeWriter({ lines, typingSpeed = 60 }) {
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (lineIdx >= lines.length) { setDone(true); return; }
    if (charIdx < lines[lineIdx].length) {
      const t = setTimeout(() => setCharIdx((c) => c + 1), typingSpeed);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => { setLineIdx((l) => l + 1); setCharIdx(0); }, 400);
      return () => clearTimeout(t);
    }
  }, [lineIdx, charIdx, lines]);

  return (
    <div>
      {lines.slice(0, lineIdx + 1).map((line, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
          <span style={{ color: "#a855f7" }}>$</span>
          <span style={{ color: "#22d3ee", fontSize: 14 }}>
            {i < lineIdx ? line : line.slice(0, charIdx)}
          </span>
          {i === lineIdx && !done && (
            <span style={{ display: "inline-block", width: 8, height: 16, background: "#a855f7", animation: "terminal-blink 1s infinite" }} />
          )}
        </div>
      ))}
    </div>
  );
}

/* ─── SKILL BAR ─── */
function SkillBar({ name, level, delay }) {
  const [animate, setAnimate] = useState(false);
  const ref = useRef();
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setAnimate(true); }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontSize: 12, color: "#c4b5fd", fontFamily: "'Fira Code', monospace" }}>{name}</span>
        <span style={{ fontSize: 11, color: "#6b5f87" }}>{level}%</span>
      </div>
      <div style={{ height: 4, background: "rgba(168,85,247,0.1)", borderRadius: 2, overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            width: animate ? `${level}%` : "0%",
            background: "linear-gradient(90deg, #7c3aed, #a855f7, #22d3ee)",
            borderRadius: 2,
            transition: `width 1.2s cubic-bezier(0.25,0.46,0.45,0.94) ${delay}ms`,
            boxShadow: "0 0 10px rgba(168,85,247,0.6)",
          }}
        />
      </div>
    </div>
  );
}

/* ─── PROJECT CARD ─── */
function ProjectCard({ project, idx }) {
  const [hovered, setHovered] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const colors = ["#a855f7", "#22d3ee", "#f472b6"];
  const accent = colors[idx % colors.length];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "rgba(168,85,247,0.04)",
        border: `1px solid ${hovered ? accent : "rgba(168,85,247,0.18)"}`,
        borderRadius: 12,
        padding: 28,
        position: "relative",
        overflow: "hidden",
        transition: "all 0.4s cubic-bezier(0.25,0.46,0.45,0.94)",
        transform: hovered ? "translateY(-6px) scale(1.01)" : "translateY(0) scale(1)",
        boxShadow: hovered ? `0 20px 60px rgba(168,85,247,0.2), 0 0 0 1px ${accent}40` : "none",
        cursor: "pointer",
      }}
      onClick={() => setFlipped(!flipped)}
    >
      {/* Animated corner accent */}
      <div
        style={{
          position: "absolute",
          top: 0, right: 0,
          width: 80, height: 80,
          background: `radial-gradient(circle at top right, ${accent}20, transparent 70%)`,
          transition: "opacity 0.3s",
          opacity: hovered ? 1 : 0.5,
        }}
      />

      {/* Number */}
      <div
        style={{
          position: "absolute",
          top: 20, right: 24,
          fontSize: 48,
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          color: `${accent}15`,
          lineHeight: 1,
          userSelect: "none",
        }}
      >
        {String(idx + 1).padStart(2, "0")}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: accent, boxShadow: `0 0 10px ${accent}` }} />
        <span style={{ fontSize: 11, color: accent, letterSpacing: 3, textTransform: "uppercase" }}>
          Project
        </span>
      </div>

      <h3
        style={{
          fontSize: 22,
          fontFamily: "'Syne', sans-serif",
          fontWeight: 700,
          color: "#f0e6ff",
          marginBottom: 8,
          letterSpacing: -0.5,
        }}
      >
        {project.name}
      </h3>
      <p style={{ fontSize: 12, color: "#7c6f98", marginBottom: 16, fontStyle: "italic" }}>
        {project.tag}
      </p>

      {/* Stack pills */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
        {project.stack.map((t) => (
          <span
            key={t}
            style={{
              padding: "3px 10px",
              background: `${accent}15`,
              border: `1px solid ${accent}30`,
              borderRadius: 20,
              fontSize: 10,
              color: accent,
              letterSpacing: 0.5,
              fontFamily: "'Fira Code', monospace",
            }}
          >
            {t}
          </span>
        ))}
      </div>

      {!flipped && (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {project.points.map((pt, i) => (
            <li
              key={i}
              style={{
                fontSize: 12,
                color: "#9d8fc0",
                lineHeight: 1.7,
                paddingLeft: 16,
                position: "relative",
                marginBottom: 4,
              }}
            >
              <span style={{ position: "absolute", left: 0, color: accent, fontSize: 10 }}>▶</span>
              {pt}
            </li>
          ))}
        </ul>
      )}

      {/* Links */}
      <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
        {project.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              padding: "6px 14px",
              border: `1px solid ${accent}40`,
              borderRadius: 6,
              fontSize: 11,
              color: accent,
              textDecoration: "none",
              fontFamily: "'Fira Code', monospace",
              transition: "all 0.2s",
              background: "transparent",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = `${accent}20`;
              e.currentTarget.style.boxShadow = `0 0 12px ${accent}40`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <span>{link.icon}</span>
            {link.label}
          </a>
        ))}
      </div>

      <div style={{ position: "absolute", bottom: 12, right: 16, fontSize: 9, color: "#4a4060", letterSpacing: 2 }}>
        CLICK TO TOGGLE
      </div>
    </div>
  );
}

/* ─── SECTION WRAPPER with IntersectionObserver ─── */
function Section({ id, children, style = {} }) {
  const ref = useRef();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <section
      id={id}
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "all 0.8s cubic-bezier(0.25,0.46,0.45,0.94)",
        ...style,
      }}
    >
      {children}
    </section>
  );
}

/* ─── MAIN PORTFOLIO ─── */
const skillData = [
  { name: "JavaScript / React", level: 90 },
  { name: "Node.js / Express", level: 82 },
  { name: "Python / Django / Flask", level: 78 },
  { name: "MySQL / PostgreSQL", level: 75 },
  { name: "MongoDB / Firebase", level: 72 },
  { name: "C / C++", level: 70 },
  { name: "HTML / CSS / Tailwind", level: 92 },
];

const projects = [
  {
    name: "Librasync",
    tag: "Library Management System",
    stack: ["React", "Firebase", "Tailwind CSS", "QR Code"],
    points: [
      "Seamless book borrowing & returns with real-time sync.",
      "QR Code scanning for automated book verification.",
      "Enhanced workflow efficiency and automation.",
    ],
    links: [
      { label: "GitHub", icon: "⌥", href: "https://github.com/KRISHNAPALANISAMY" },
      { label: "Live Demo", icon: "⟶", href: "https://github.com/KRISHNAPALANISAMY" },
    ],
  },
  {
    name: "ReSellify",
    tag: "Local Pre-owned Marketplace",
    stack: ["Flask", "MySQL", "HTML", "CSS"],
    points: [
      "Local marketplace for buying & selling pre-owned items.",
      "Secure authentication and clean user interface.",
    ],
    links: [
      { label: "GitHub", icon: "⌥", href: "https://github.com/KRISHNAPALANISAMY" },
      { label: "Live Demo", icon: "⟶", href: "https://github.com/KRISHNAPALANISAMY" },
    ],
  },
  {
    name: "Hacknovate'24 Winner",
    tag: "Placement Solution Project",
    stack: ["Hackathon", "Full Stack"],
    points: [
      "1st Prize at Kongu Engineering College Hackathon.",
      "Built innovative placement automation solution.",
    ],
    links: [
      { label: "GitHub", icon: "⌥", href: "https://github.com/KRISHNAPALANISAMY" },
    ],
  },
];

const navItems = ["home", "about", "skills", "projects", "contact"];

export default function Portfolio() {
  const [activeNav, setActiveNav] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Inject CSS
    const style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  useEffect(() => {
    const onMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActiveNav(e.target.id); }),
      { threshold: 0.4 }
    );
    navItems.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh", position: "relative", overflowX: "hidden" }}>
      <ParticleField />
      <Scanline />

      {/* Mouse spotlight */}
      <div
        style={{
          position: "fixed",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(168,85,247,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 1,
          left: mousePos.x - 200,
          top: mousePos.y - 200,
          transition: "left 0.1s, top 0.1s",
        }}
      />

      {/* Matrix columns (decorative) */}
      <MatrixColumn left="92%" delay={0} />
      <MatrixColumn left="95%" delay={1.5} />
      <MatrixColumn left="97%" delay={0.8} />

      {/* ── NAVBAR ── */}
      <nav
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 1000,
          padding: "16px 48px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          background: "rgba(6,4,15,0.85)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(168,85,247,0.12)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 32, height: 32,
              border: "1px solid #a855f7",
              borderRadius: 8,
              display: "flex", alignItems: "center", justifyContent: "center",
              animation: "pulse-glow 3s ease-in-out infinite",
              fontSize: 14,
              color: "#a855f7",
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
            }}
          >
            K
          </div>
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: 16, color: "#f0e6ff", letterSpacing: -0.5 }}>
            Krishnan<span style={{ color: "#a855f7" }}>.</span>
          </span>
        </div>

        <div style={{ display: "flex", gap: 4 }}>
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "6px 14px",
                fontSize: 11,
                letterSpacing: 2,
                textTransform: "uppercase",
                color: activeNav === item ? "#a855f7" : "#5a4e78",
                fontFamily: "'Fira Code', monospace",
                position: "relative",
                transition: "color 0.3s",
              }}
            >
              {activeNav === item && (
                <span
                  style={{
                    position: "absolute",
                    bottom: 0, left: "50%",
                    transform: "translateX(-50%)",
                    width: "80%", height: 1,
                    background: "#a855f7",
                    boxShadow: "0 0 8px #a855f7",
                  }}
                />
              )}
              {item}
            </button>
          ))}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section
        id="home"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          padding: "120px 48px 80px",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Decorative ring */}
        <div
          style={{
            position: "absolute",
            right: "10%",
            top: "50%",
            transform: "translateY(-50%)",
            width: 300,
            height: 300,
            borderRadius: "50%",
            border: "1px solid rgba(168,85,247,0.15)",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 30,
              borderRadius: "50%",
              border: "1px solid rgba(34,211,238,0.1)",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 60,
              borderRadius: "50%",
              border: "1px dashed rgba(168,85,247,0.2)",
              animation: "spin-slow 20s linear infinite",
            }}
          />
          {/* Orbiting dot */}
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: 8, height: 8,
              borderRadius: "50%",
              background: "#a855f7",
              boxShadow: "0 0 16px #a855f7",
              animation: "orbit 6s linear infinite",
              marginLeft: -4, marginTop: -4,
            }}
          />
        </div>

        <div style={{ maxWidth: 680 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 16px",
              border: "1px solid rgba(168,85,247,0.3)",
              borderRadius: 20,
              marginBottom: 28,
              background: "rgba(168,85,247,0.08)",
              animation: "fadeUp 0.6s ease 0.1s both",
            }}
          >
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22d3ee", boxShadow: "0 0 8px #22d3ee", animation: "pulse-glow 2s infinite" }} />
            <span style={{ fontSize: 11, color: "#22d3ee", letterSpacing: 3, textTransform: "uppercase", fontFamily: "'Fira Code', monospace" }}>
              Available for opportunities
            </span>
          </div>

          <h1
            className="glitch-text"
            data-text="Krishnan Palanisamy"
            style={{
              fontSize: "clamp(48px, 7vw, 88px)",
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              color: "#f0e6ff",
              letterSpacing: -2,
              lineHeight: 1,
              marginBottom: 16,
              animation: "fadeUp 0.6s ease 0.2s both",
            }}
          >
            Krishnan Palanisamy
          </h1>

          <div style={{ animation: "fadeUp 0.6s ease 0.3s both" }}>
            <span
              style={{
                fontSize: "clamp(18px, 3vw, 28px)",
                fontFamily: "'Fira Code', monospace",
                color: "#a855f7",
                animation: "neon-flicker 5s infinite 2s",
                letterSpacing: 1,
              }}
            >
              Full Stack Developer
            </span>
          </div>

          <p
            style={{
              marginTop: 20,
              fontSize: 13,
              color: "#6b5f87",
              lineHeight: 2,
              maxWidth: 520,
              fontFamily: "'Fira Code', monospace",
              animation: "fadeUp 0.6s ease 0.4s both",
            }}
          >
            // Passionate about building scalable apps with React, Node.js & beyond. <br />
            // B.E. CSE @ Kongu Engineering College — graduating 2026.
          </p>

          <div style={{ display: "flex", gap: 16, marginTop: 36, flexWrap: "wrap", animation: "fadeUp 0.6s ease 0.5s both" }}>
            <button className="neon-btn" onClick={() => scrollTo("projects")}>
              &gt; View Projects
            </button>
            <a
              href="mailto:krishnanp.22cse@kongu.edu"
              style={{ textDecoration: "none" }}
            >
              <button className="neon-btn" style={{ borderColor: "#22d3ee", color: "#22d3ee" }}>
                &gt; Contact Me
              </button>
            </a>
          </div>

          {/* Social icons */}
          <div style={{ display: "flex", gap: 12, marginTop: 32, animation: "fadeUp 0.6s ease 0.6s both" }}>
            {[
              { label: "GitHub", href: "https://github.com/KRISHNAPALANISAMY", icon: "⌥" },
              { label: "LinkedIn", href: "https://linkedin.com/in/krishnan-palanisamy375444301", icon: "in" },
              { label: "LeetCode", href: "https://leetcode.com/u/KRISHNAN__P/", icon: "{ }" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                title={s.label}
                style={{
                  width: 40, height: 40,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  border: "1px solid rgba(168,85,247,0.25)",
                  borderRadius: 10,
                  fontSize: 13,
                  color: "#7c6f98",
                  textDecoration: "none",
                  transition: "all 0.3s",
                  fontFamily: "'Fira Code', monospace",
                  background: "rgba(168,85,247,0.04)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#a855f7";
                  e.currentTarget.style.borderColor = "#a855f7";
                  e.currentTarget.style.boxShadow = "0 0 16px rgba(168,85,247,0.4)";
                  e.currentTarget.style.background = "rgba(168,85,247,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#7c6f98";
                  e.currentTarget.style.borderColor = "rgba(168,85,247,0.25)";
                  e.currentTarget.style.boxShadow = "none";
                  e.currentTarget.style.background = "rgba(168,85,247,0.04)";
                }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <Section id="about" style={{ padding: "80px 48px", position: "relative", zIndex: 2 }}>
        <SectionTitle num="01" title="About Me" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginTop: 48 }}>
          <div>
            <TypeWriter
              lines={[
                "Krishnan P — Full Stack Dev",
                "location: Erode, Tamil Nadu",
                "college: Kongu Engineering College",
                "year: Final Year (2022-2026)",
                "status: Open to work ✓",
              ]}
            />
            <div style={{ marginTop: 28, fontSize: 12, color: "#6b5f87", lineHeight: 2, fontFamily: "'Fira Code', monospace" }}>
              <span style={{ color: "#a855f7" }}>/* </span>
              Highly motivated Full Stack Developer with expertise in modern web technologies.
              Passionate about building scalable, efficient, and user-friendly applications.
              Winner of Hacknovate'24.
              <span style={{ color: "#a855f7" }}> */</span>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { k: "Email", v: "krishnanp.22cse\n@kongu.edu", icon: "✉" },
              { k: "Phone", v: "7373135375", icon: "📱" },
              { k: "GitHub", v: "KRISHNAPALANISAMY", icon: "⌥", href: "https://github.com/KRISHNAPALANISAMY" },
              { k: "LeetCode", v: "KRISHNAN__P", icon: "{ }", href: "https://leetcode.com/u/KRISHNAN__P/" },
            ].map(({ k, v, icon, href }) => (
              <div
                key={k}
                className="card-hover"
                style={{
                  padding: 20,
                  border: "1px solid rgba(168,85,247,0.15)",
                  borderRadius: 10,
                  background: "rgba(168,85,247,0.04)",
                  cursor: href ? "pointer" : "default",
                }}
                onClick={() => href && window.open(href, "_blank")}
              >
                <div style={{ fontSize: 20, marginBottom: 8 }}>{icon}</div>
                <div style={{ fontSize: 10, color: "#6b5f87", letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>{k}</div>
                <div style={{ fontSize: 11, color: "#c4b5fd", fontFamily: "'Fira Code', monospace", whiteSpace: "pre-wrap" }}>{v}</div>
                {href && <div style={{ fontSize: 10, color: "#a855f7", marginTop: 6 }}>↗ open</div>}
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── SKILLS ── */}
      <Section id="skills" style={{ padding: "80px 48px", position: "relative", zIndex: 2 }}>
        <SectionTitle num="02" title="Skills & Stack" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginTop: 48 }}>
          <div>
            <p style={{ fontSize: 11, color: "#a855f7", letterSpacing: 3, textTransform: "uppercase", marginBottom: 24 }}>
              // Proficiency
            </p>
            {skillData.map((s, i) => (
              <SkillBar key={s.name} name={s.name} level={s.level} delay={i * 100} />
            ))}
          </div>
          <div>
            <p style={{ fontSize: 11, color: "#22d3ee", letterSpacing: 3, textTransform: "uppercase", marginBottom: 24 }}>
              // Tech Stack
            </p>
            {[
              { cat: "Frontend", items: ["React", "HTML5", "CSS3", "Tailwind CSS", "EJS"], color: "#a855f7" },
              { cat: "Backend", items: ["Node.js", "Express.js", "Django", "Flask"], color: "#22d3ee" },
              { cat: "Database", items: ["MySQL", "PostgreSQL", "MongoDB", "Firebase"], color: "#f472b6" },
              { cat: "Languages", items: ["JavaScript", "Python", "C", "C++"], color: "#a855f7" },
            ].map(({ cat, items, color }) => (
              <div key={cat} style={{ marginBottom: 20 }}>
                <p style={{ fontSize: 10, color, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>{cat}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {items.map((item) => (
                    <span
                      key={item}
                      style={{
                        padding: "4px 12px",
                        background: `${color}10`,
                        border: `1px solid ${color}25`,
                        borderRadius: 4,
                        fontSize: 11,
                        color,
                        fontFamily: "'Fira Code', monospace",
                        transition: "all 0.2s",
                        cursor: "default",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = `${color}25`;
                        e.currentTarget.style.boxShadow = `0 0 10px ${color}40`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = `${color}10`;
                        e.currentTarget.style.boxShadow = "none";
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ── PROJECTS ── */}
      <Section id="projects" style={{ padding: "80px 48px", position: "relative", zIndex: 2 }}>
        <SectionTitle num="03" title="Projects" />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20, marginTop: 48 }}>
          {projects.map((p, i) => <ProjectCard key={p.name} project={p} idx={i} />)}
        </div>

        {/* GitHub CTA */}
        <div
          style={{
            marginTop: 48,
            padding: "24px 32px",
            border: "1px dashed rgba(168,85,247,0.25)",
            borderRadius: 12,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "rgba(168,85,247,0.03)",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div>
            <p style={{ fontSize: 13, color: "#f0e6ff", marginBottom: 4 }}>See all my work on GitHub</p>
            <p style={{ fontSize: 11, color: "#6b5f87" }}>github.com/KRISHNAPALANISAMY</p>
          </div>
          <a href="https://github.com/KRISHNAPALANISAMY" target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
            <button className="neon-btn">⌥ View GitHub Profile</button>
          </a>
        </div>
      </Section>

      {/* ── AWARDS ── */}
      <Section id="awards" style={{ padding: "80px 48px", position: "relative", zIndex: 2 }}>
        <SectionTitle num="04" title="Awards" />
        <div
          className="card-hover"
          style={{
            marginTop: 48,
            padding: "40px",
            border: "1px solid rgba(168,85,247,0.25)",
            borderRadius: 16,
            background: "rgba(168,85,247,0.04)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 24,
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Background hex pattern */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse at 80% 50%, rgba(168,85,247,0.08) 0%, transparent 60%)",
              pointerEvents: "none",
            }}
          />

          <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
            <div
              style={{
                width: 64, height: 64,
                borderRadius: 16,
                background: "linear-gradient(135deg, rgba(168,85,247,0.2), rgba(168,85,247,0.05))",
                border: "1px solid rgba(168,85,247,0.3)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 28,
                boxShadow: "0 0 30px rgba(168,85,247,0.2)",
                animation: "pulse-glow 3s infinite",
              }}
            >
              🏆
            </div>
            <div>
              <div style={{ fontSize: 11, color: "#a855f7", letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>
                1st Prize — Hackathon Winner
              </div>
              <h3
                style={{
                  fontSize: 26,
                  fontFamily: "'Syne', sans-serif",
                  fontWeight: 700,
                  color: "#f0e6ff",
                  marginBottom: 4,
                }}
              >
                Hacknovate'24
              </h3>
              <p style={{ fontSize: 12, color: "#7c6f98" }}>
                Kongu Engineering College — Placement Solution Project
              </p>
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="https://kongu.edu" target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
              <button className="neon-btn">🌐 College Site</button>
            </a>
            <a href="https://github.com/KRISHNAPALANISAMY" target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
              <button className="neon-btn" style={{ borderColor: "#22d3ee", color: "#22d3ee" }}>⌥ GitHub</button>
            </a>
            <a href="https://linkedin.com/in/krishnan-palanisamy375444301" target="_blank" rel="noreferrer" style={{ textDecoration: "none" }}>
              <button className="neon-btn" style={{ borderColor: "#f472b6", color: "#f472b6" }}>in LinkedIn</button>
            </a>
          </div>
        </div>
      </Section>

      {/* ── EDUCATION ── */}
      <Section id="edu" style={{ padding: "40px 48px 80px", position: "relative", zIndex: 2 }}>
        <SectionTitle num="05" title="Education" />
        <div style={{ marginTop: 40, borderLeft: "1px solid rgba(168,85,247,0.2)", paddingLeft: 32, display: "flex", flexDirection: "column", gap: 28 }}>
          {[
            { year: "2022 – 2026", deg: "B.E. Computer Science & Engineering", inst: "Kongu Engineering College, Erode", note: "Current" },
            { year: "2021 – 2022", deg: "Higher Secondary (HSC)", inst: "Kongu Kalvi Nilayam, Erode", note: "80.5%" },
            { year: "2019 – 2020", deg: "Secondary Education (SSLC)", inst: "Kongu Kalvi Nilayam, Erode", note: "64.2%" },
          ].map((e, i) => (
            <div key={i} style={{ position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  left: -37,
                  top: 6,
                  width: 10, height: 10,
                  borderRadius: "50%",
                  background: i === 0 ? "#a855f7" : "#3d2a5c",
                  border: `2px solid ${i === 0 ? "#a855f7" : "#3d2a5c"}`,
                  boxShadow: i === 0 ? "0 0 12px #a855f7" : "none",
                }}
              />
              <div style={{ fontSize: 10, color: "#6b5f87", letterSpacing: 2, marginBottom: 4 }}>{e.year}</div>
              <div style={{ fontSize: 15, fontFamily: "'Syne', sans-serif", fontWeight: 600, color: "#f0e6ff", marginBottom: 2 }}>{e.deg}</div>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ fontSize: 12, color: "#7c6f98" }}>{e.inst}</span>
                <span
                  style={{
                    fontSize: 10, padding: "2px 8px",
                    background: i === 0 ? "rgba(168,85,247,0.1)" : "rgba(255,255,255,0.04)",
                    border: `1px solid ${i === 0 ? "rgba(168,85,247,0.3)" : "rgba(255,255,255,0.08)"}`,
                    borderRadius: 4, color: i === 0 ? "#a855f7" : "#5a4e78",
                  }}
                >
                  {e.note}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ── CONTACT ── */}
      <Section id="contact" style={{ padding: "80px 48px 120px", position: "relative", zIndex: 2 }}>
        <SectionTitle num="06" title="Contact" />
        <div style={{ marginTop: 48, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
          <div>
            <p style={{ fontSize: 13, color: "#7c6f98", lineHeight: 2, marginBottom: 32, fontFamily: "'Fira Code', monospace" }}>
              // Open to full-time roles, internships, and interesting collaborations.<br />
              // Let's build something cool together.
            </p>
            <a href="mailto:krishnanp.22cse@kongu.edu" style={{ textDecoration: "none" }}>
              <button className="neon-btn" style={{ fontSize: 13, padding: "12px 28px" }}>
                ✉ Send Email
              </button>
            </a>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { label: "Email", val: "krishnanp.22cse@kongu.edu", href: "mailto:krishnanp.22cse@kongu.edu", color: "#a855f7" },
              { label: "GitHub", val: "github.com/KRISHNAPALANISAMY", href: "https://github.com/KRISHNAPALANISAMY", color: "#22d3ee" },
              { label: "LinkedIn", val: "linkedin.com/in/krishnan-palanisamy...", href: "https://linkedin.com/in/krishnan-palanisamy375444301", color: "#f472b6" },
              { label: "LeetCode", val: "leetcode.com/u/KRISHNAN__P", href: "https://leetcode.com/u/KRISHNAN__P/", color: "#a855f7" },
            ].map(({ label, val, href, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "14px 18px",
                  border: "1px solid rgba(168,85,247,0.12)",
                  borderRadius: 8,
                  textDecoration: "none",
                  background: "rgba(168,85,247,0.03)",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = color;
                  e.currentTarget.style.background = `${color}10`;
                  e.currentTarget.style.transform = "translateX(4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(168,85,247,0.12)";
                  e.currentTarget.style.background = "rgba(168,85,247,0.03)";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                <div>
                  <div style={{ fontSize: 10, color: "#6b5f87", letterSpacing: 2, textTransform: "uppercase", marginBottom: 2 }}>{label}</div>
                  <div style={{ fontSize: 12, color, fontFamily: "'Fira Code', monospace" }}>{val}</div>
                </div>
                <span style={{ color, fontSize: 16 }}>↗</span>
              </a>
            ))}
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid rgba(168,85,247,0.1)",
          padding: "20px 48px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        <span style={{ fontSize: 11, color: "#3d2a5c", fontFamily: "'Fira Code', monospace" }}>
          © 2026 Krishnan P. — Built with React
        </span>
        <span style={{ fontSize: 11, color: "#3d2a5c", fontFamily: "'Fira Code', monospace" }}>
          <span style={{ color: "#a855f7" }}>{"{"}</span> passionate coder <span style={{ color: "#a855f7" }}>{"}"}</span>
        </span>
      </footer>
    </div>
  );
}

/* ─── SECTION TITLE ─── */
function SectionTitle({ num, title }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <span style={{ fontSize: 11, color: "#a855f7", fontFamily: "'Fira Code', monospace" }}>{num}.</span>
      <h2
        style={{
          fontSize: "clamp(26px, 4vw, 42px)",
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          color: "#f0e6ff",
          letterSpacing: -1,
        }}
      >
        {title}
      </h2>
      <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg, rgba(168,85,247,0.4), transparent)", maxWidth: 200 }} />
    </div>
  );
}