import { useEffect, useMemo, useState } from "react";
import "./background.css";

const THEMES = {
  1: { hue: 345 }, // LoveLetter: rose
  2: { hue: 350 }, // Quiz: pink-rose
  3: { hue: 338 }  // TogetherMode: magenta-rose
};

export default function Background({ page = 1, pulseKey = 0 }) {
  const theme = THEMES[page] ?? THEMES[1];

  // regenerate positions slightly on pulse (feels like a gust)
  const [seed, setSeed] = useState(0);
  useEffect(() => setSeed((s) => s + 1), [pulseKey]);

  const petals = useMemo(() => {
    // deterministic-ish random based on seed
    const rand = mulberry32(1000 + seed);
    return Array.from({ length: 22 }).map((_, i) => {
      const left = rand() * 100;
      const size = 10 + rand() * 10; // 10..20px
      const duration = 10 + rand() * 8; // 10..18s
      const delay = rand() * 8; // 0..8s
      const drift = 40 + rand() * 80; // 40..120px sideways
      const spin = 180 + rand() * 360; // degrees
      const light = 62 + rand() * 18; // L% in HSL, same hue different shade
      const alpha = 0.35 + rand() * 0.35; // 0.35..0.7

      return { i, left, size, duration, delay, drift, spin, light, alpha };
    });
  }, [seed]);

  const glows = useMemo(() => {
    const rand = mulberry32(5000 + seed);
    return Array.from({ length: 14 }).map((_, i) => {
      const left = rand() * 100;
      const top = rand() * 100;
      const size = 22 + rand() * 40; // 22..62px
      const duration = 8 + rand() * 10; // 8..18s
      const delay = rand() * 6;
      const alpha = 0.08 + rand() * 0.12; // subtle
      const light = 70 + rand() * 18;

      return { i, left, top, size, duration, delay, alpha, light };
    });
  }, [seed]);

  return (
    <div
      className={`bg ${pulseKey ? "bgPulse" : ""}`}
      style={{ ["--hue"]: theme.hue }}
      aria-hidden="true"
    >
      {/* Soft glow particles */}
      <div className="glowLayer">
        {glows.map((g) => (
          <div
            key={g.i}
            className="glow"
            style={{
              left: `${g.left}%`,
              top: `${g.top}%`,
              width: `${g.size}px`,
              height: `${g.size}px`,
              animationDuration: `${g.duration}s`,
              animationDelay: `${g.delay}s`,
              opacity: g.alpha,
              background: `radial-gradient(circle at 30% 30%, hsla(var(--hue), 85%, ${g.light}%, 0.9), hsla(var(--hue), 85%, ${g.light}%, 0))`
            }}
          />
        ))}
      </div>

      {/* Wind petals */}
      <div className="petalLayer">
        {petals.map((p) => (
          <div
            key={p.i}
            className="petal"
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size * 1.35}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              ["--drift"]: `${p.drift}px`,
              ["--spin"]: `${p.spin}deg`,
              opacity: p.alpha,
              background: `radial-gradient(circle at 30% 30%, hsla(var(--hue), 90%, ${p.light}%, 0.95), hsla(var(--hue), 90%, ${p.light}%, 0.1))`
            }}
          />
        ))}
      </div>
    </div>
  );
}

// tiny deterministic RNG
function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
