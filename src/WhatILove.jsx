import { useMemo, useState } from "react";
import PetalReveal from "./PetalReveal";
import "./WhatILove.css";

export default function WhatILove({ onNext }) {
  // Replace these with your real lines
  const items = useMemo(
    () => [
      "The way you make me feel calm.",
      "How you love with your whole heart.",
      "Your laugh. It fixes my mood instantly.",
      "How you try, even when it’s hard.",
      "Your softness, but also your strength.",
      "The way you listen and actually care.",
      "How you make distance feel smaller.",
      "Your kindness",
      "The way you believe in me.",
      "How you make love feel safe.",
      "Your mind. The way you think.",
      "You. Just you.",
      "Your sense of Humour",
      "That amazing smile",
      "Your hypnotic eyes, I can not get enough",
      "How smart you are",
      "You're just so beautiful",
      "Your soft skin",
      "Your lips",
    ],
    []
  );


  return (
    <div className="lovePage">
      <div className="loveHeader">
        <h1>What I love about you 🌸</h1>
        <p>
        Tap the glowing petals ✨ — each tap reveals something I love about you.
        </p>

      </div>

     <PetalReveal
        messages={items}
        onDone={() => {
            // optional: enable Continue only after all revealed
            // you can leave this empty if you want Continue always available
        }}
        />

      <div className="loveFooter">
        <button className="primaryBtn" onClick={onNext}>
          Continue →
        </button>
      </div>
    </div>
  );
}
