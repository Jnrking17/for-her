import { useState } from "react";

export default function Reflection({ onNext }) {
  const [onCall, setOnCall] = useState(false);

  return (
    <div style={{ maxWidth: 720, textAlign: "center" }}>
      {!onCall ? (
        <div style={styles.card}>
          <h2>Final Question ❤️</h2>
          <p style={{ fontSize: 18, lineHeight: 1.6 }}>
            What’s one moment recently you wished I was there?
          </p>

          <p style={{ marginTop: 10, opacity: 0.85 }}>
            Call me. I want to hear it from you.
          </p>

          <button style={styles.button} onClick={() => setOnCall(true)}>
            We’re on call →
          </button>

          <p style={{ marginTop: 12, fontSize: 12, opacity: 0.7 }}>
            Tip: Put your phone on speaker so you can read while we talk.
          </p>
        </div>
      ) : (
        <div style={styles.card}>
          <h2>Tell me ❤️</h2>
          <p style={{ fontSize: 18, lineHeight: 1.6 }}>
            I’m listening. Take your time.
          </p>

          <button style={styles.button} onClick={onNext}>
            Continue →
          </button>
        </div>
      )}
    </div>
  );
}

const styles = {
  card: {
    background: "rgba(20, 20, 30, 0.60)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 16,
    padding: 20,
    boxShadow: "0 18px 50px rgba(0,0,0,0.3)"
  },
  button: {
    marginTop: 16,
    padding: "10px 18px",
    background: "#ff4d6d",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    color: "white",
    fontWeight: 700
  }
};
