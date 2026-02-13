import { useMemo, useState } from "react";
import "./Quiz.css";

const questions = [
  {
    question: "Who said 'I love you' first?",
    options: ["You", "Me", "We said it at the same time"],
    answer: 1,
    memory: "I remember that moment so clearly. I almost fell of my chair in class. My heart was racing. I responded 'thank you' out of pure shock "
  },
  {
    question: "What’s our favorite time to talk?",
    options: ["Morning", "Late night", "Anytime"],
    answer: 1,
    memory: "Those late-night talks mean everything to me. I wish you could call more often"
  },
  {
    question: "When did we share our first kiss",
    options: ["2021", "2022", "2023"],
    answer: 2,
    memory: "Oh man, I remember it like it was yesterday"
  }
];

export default function Quiz({ onNext }) {

  const [reflection, setReflection] = useState(false);
  const [onCall, setOnCall] = useState(false);
  const [current, setCurrent] = useState(0);
  const [picked, setPicked] = useState(null);     // index chosen
  const [isCorrect, setIsCorrect] = useState(null); // true/false
  const [burstId, setBurstId] = useState(0);
  

  const q = questions[current];
  const progressPct = Math.round(((current) / questions.length) * 100);

  const hearts = useMemo(
    () => Array.from({ length: 7 }).map(() => `${Math.floor(Math.random() * 80) + 10}%`),
    // re-randomize each correct burst
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [burstId]
  );

  function answer(index) {
    if (picked !== null) return; // lock once chosen
    setPicked(index);

    const ok = index === q.answer;
    setIsCorrect(ok);

    if (ok) setBurstId((x) => x + 1);

  }

  return (
    <div className="quizWrap">
      <h2>Little Quiz About Us ❤️</h2>

      <div className="progressRow">
        <div style={{ fontSize: 12, opacity: 0.8 }}>
          {current + 1} / {questions.length}
        </div>

        <div className="progressBar" aria-hidden="true">
          <div className="progressFill" style={{ ["--w"]: `${progressPct}%` }} />
        </div>

        <div style={{ fontSize: 12, opacity: 0.8 }}>
          {progressPct}%
        </div>
      </div>

      <div className="questionCard">
        <div style={{ fontSize: 18, lineHeight: 1.5 }}>{q.question}</div>

        <div className="answers">
          {q.options.map((opt, i) => {
            const showState = picked !== null;
            const classNames = [
              "answerBtn",
              showState && i === q.answer ? "correct" : "",
              showState && picked === i && i !== q.answer ? "wrong" : ""
            ].join(" ");

            return (
              <button
                key={i}
                className={classNames}
                onClick={() => answer(i)}
                disabled={picked !== null}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <div className={`feedback ${isCorrect ? "good" : "bad"}`}>
            <div style={{ fontWeight: 700 }}>
              {isCorrect ? "Correct ❤️" : "You could never be wrong my love"}
            </div>
            <div style={{ marginTop: 6, opacity: 0.95 }}>{q.memory}</div>

            {/* Heart burst only when correct */}
            {isCorrect && (
              <div className="burst" key={burstId}>
                {hearts.map((x, idx) => (
                  <span key={idx} className="heart" style={{ ["--x"]: x }}>
                    ❤️
                  </span>
                ))}
              </div>
            )}

           <button
                className="answerBtn"
                style={{ marginTop: 12 }}
                onClick={() => {
                    if (current + 1 < questions.length) {
                    setCurrent((c) => c + 1);
                    setPicked(null);
                    setIsCorrect(null);
                    } else {
                    onNext();
                    }
                }}
                >
                Continue →
                </button>

          </div>
        )}
      </div>
    </div>
  );
}
