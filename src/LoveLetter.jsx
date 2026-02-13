import { useMemo, useState } from "react";
import "./LoveLetter.css";

const hiddenMessages = {
  smile: "Your smile is literally my favourite thing in the world when you close your eyes and your cheeks perk up, I can't help but melt.",
  home: "Ngifisa ukufeza leligama lami elithi Khayelihle ngawe. you feel like home, even when you're 1400 kilometres away",
  forever: "I don't want temporary. I want forever with you."
};

export default function LoveLetter({ onNext }) {
  const [popup, setPopup] = useState(null);
  const [pulse, setPulse] = useState(false);

  const letter = useMemo(
    () => `
Even from a distance, you still feel like home.
Every time you smile, my whole world shifts.
I don't just love you for now — I love you forever.
`,
    []
  );

  const words = letter.trim().split(/\s+/);

  return (
    <div className="loveWrap">
      {/* Flower background */}
      <div className="bloom" aria-hidden="true">
        <div className={`flower ${pulse ? "pulse" : ""}`}>
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className="petal"
              style={{ ["--r"]: `${i * 36}deg` }}
            />
          ))}
          <div className="centerDot" />
        </div>
      </div>

      {/* Letter card */}
      <div className="letterCard">
        <h1 style={{ margin: "0 0 10px" }}>For Bhel'elihle ❤️</h1>

        <div className="letterScroll">
          <p style={{ lineHeight: 1.8, margin: 0 }}>
            {words.map((word, index) => {
              const cleanWord = word.replace(/[^\w'-]/g, "").toLowerCase();

              if (hiddenMessages[cleanWord]) {
                return (
                  <span
                    key={index}
                    className="easterWord"
                    onClick={() => {
                        setPopup(hiddenMessages[cleanWord]);
                        setPulse(true);

                        setTimeout(() => {
                            setPulse(false);
                        }, 800);
                        }}

                    title="tap me"
                  >
                    {word}{" "}
                  </span>
                );
              }
              return <span key={index}>{word} </span>;
            })}
          </p>
        </div>

        <button className="primaryBtn" onClick={onNext}>
          Continue →
        </button>
      </div>

      {/* Popup */}
      {popup && (
        <div className="popupOverlay" onClick={() => setPopup(null)}>
          <div className="popupBox" onClick={(e) => e.stopPropagation()}>
            <div style={{ fontSize: 16 }}>{popup}</div>
            <div style={{ marginTop: 10, fontSize: 12, opacity: 0.8 }}>
              (tap outside to close)
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
