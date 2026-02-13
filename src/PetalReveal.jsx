import { useMemo, useState } from "react";
import "./PetalReveal.css";

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

export default function PetalReveal({ messages = [], onDone }) {
  const [remaining, setRemaining] = useState(() => [...messages]);
  const [popup, setPopup] = useState(null);
  const [pickedCount, setPickedCount] = useState(0);

  // Create petals once
  const petals = useMemo(() => {
    const count = 18; // how many petals fall on screen
    return Array.from({ length: count }).map((_, i) => {
      const left = rand(0, 100);
      const size = rand(12, 20);
      const fallDur = rand(10, 18);
      const swayDur = rand(3.5, 6.5);
      const delay = rand(0, 10);
      const drift = rand(12, 55);
      const spin = rand(140, 420);
      const glow = Math.random() < 0.35; // some glowing petals

      return { i, left, size, fallDur, swayDur, delay, drift, spin, glow };
    });
  }, []);

  function pickRandomMessage() {
    if (remaining.length === 0) return null;
    const idx = Math.floor(Math.random() * remaining.length);
    const msg = remaining[idx];
    const next = remaining.filter((_, i) => i !== idx);
    setRemaining(next);
    setPickedCount((c) => c + 1);
    return msg;
  }

  function onPetalClick() {
    const msg = pickRandomMessage();
    if (!msg) {
      setPopup("That’s everything I wanted you to know. ❤️");
      if (onDone) onDone();
      return;
    }
    setPopup(msg);
    if (remaining.length === 1 && onDone) {
      // after this pick, it will be empty
      setTimeout(onDone, 0);
    }
  }

  return (
    <div className="petalRevealWrap" aria-hidden={popup ? "true" : "false"}>
      

      <div className="petalFallLayer" aria-hidden="true">
        {petals.map((p) => (
          <button
            key={p.i}
            className={`miniPetal ${p.glow ? "glow" : ""}`}
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size * 1.55}px`,
              animationDuration: `${p.fallDur}s, ${p.swayDur}s, ${p.fallDur}s`,
              animationDelay: `${p.delay}s, ${p.delay / 2}s, ${p.delay}s`,
              ["--drift"]: `${p.drift}px`,
              ["--spin"]: `${p.spin}deg`
            }}
            onClick={onPetalClick}
            title={p.glow ? "tap me" : "tap"}
          />
        ))}
      </div>

      {popup && (
        <div className="petalPopupOverlay" onClick={() => setPopup(null)}>
            <div className="petalPopupBox" onClick={(e) => e.stopPropagation()}>
            <div className="petalPopupText">{popup}</div>

            <button className="closeBtn" onClick={() => setPopup(null)}>
                Close
            </button>
            </div>
        </div>
        )}

    </div>
  );
}
