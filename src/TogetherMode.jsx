import { useState } from "react";

export default function TogetherMode({ onRestart }) {
  const [stage, setStage] = useState(1);

  const finalLetter = `
My Dearest Bhele,

Sometimes words aren’t enough to explain how much you mean to me, but I need you to know this: You make me want to be better.

I yearn, not just to be the best I can be, but to be the best for you. You inspire a version of myself that I didn't know existed until I met you. I can't wait to walk through life by your side, through every joy and every storm. I know life won't always be easy, but I know that as long as I have you, it will always be beautiful.

My heart longs not only for your presence but for a forever with you. A forever built on love, loyalty, and the quiet beauty of just being together. That is my only wish for this Valentine's Day and every one that follows. I don’t just want a moment; I yearn for a lifetime.

I love you sthandwa sami, more than any words can express, this is just how I can express it best, always
From me to you forever ❤️
  `.trim();

  return (
    <div style={{ maxWidth: 760, width: "100%", textAlign: "center" }}>
      {stage === 1 && (
        <Card>
          <h2 style={{ marginTop: 0 }}>One final thing…</h2>
          <p style={{ fontSize: 18, lineHeight: 1.7, opacity: 0.95 }}>
            Before we end this little journey, I want you to read something from me.
          </p>

          <button style={styles.button} onClick={() => setStage(2)}>
            Show me →
          </button>
        </Card>
      )}

      {stage === 2 && (
        <Card>
          <h2 style={{ marginTop: 0 }}>For you my love❤️</h2>

          <div style={styles.letterBox}>
            <p style={{ margin: 0, whiteSpace: "pre-wrap", lineHeight: 1.75 }}>
              {finalLetter}
            </p>
          </div>

          <button style={styles.button} onClick={() => setStage(3)}>
            Next →
          </button>

          <button style={styles.softButton} onClick={() => setStage(1)}>
            Back
          </button>
        </Card>
      )}

      {stage === 3 && (
        <Card>
          <h2 style={{ marginTop: 0 }}>I love you Bhele ❤️</h2>

          <div style={styles.photoWrap}>
            <img
              src="/her.jpg"
              alt="Her"
              style={styles.photo}
              onError={(e) => {
                // if image path is wrong, show a helpful fallback
                e.currentTarget.style.display = "none";
              }}
            />
          </div>

          <p style={{fontSize: 20,
            fontWeight: 600,
            lineHeight: 1.8,
            marginTop: 16 }}>
            No matter the distance… it’s still you.
          </p>

          <button
            style={styles.button}
            onClick={() => {
              if (onRestart) onRestart();
              else window.location.reload();
            }}
          >
            Restart from the beginning ↺
          </button>

          <button style={styles.softButton} onClick={() => setStage(2)}>
            Back
          </button>

         
        </Card>
      )}
    </div>
  );
}

function Card({ children }) {
  return (
    <div style={styles.card}>
      {children}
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
  letterBox: {
    marginTop: 12,
    textAlign: "left",
    background: "rgba(0,0,0,0.22)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 14,
    padding: 16,
    maxHeight: "42vh",
    overflowY: "auto"
  },
  photoWrap: {
    margin: "14px auto 10px",
    width: 220,
    height: 220,
    borderRadius: 24,
    overflow: "hidden",
    border: "1px solid rgba(255,255,255,0.10)",
    background: "rgba(0,0,0,0.25)",
    boxShadow: "0 14px 40px rgba(0,0,0,0.35)"
  },
  photo: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block"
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
  },
  softButton: {
    marginTop: 10,
    padding: "10px 18px",
    background: "rgba(255,77,109,0.15)",
    border: "1px solid rgba(255,255,255,0.10)",
    borderRadius: 10,
    cursor: "pointer",
    color: "white",
    fontWeight: 650
  }
};
