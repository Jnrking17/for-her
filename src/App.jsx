import { useState } from "react";
import Background from "./Background";
import LoveLetter from "./LoveLetter";
import WhatILove from "./WhatILove";
import Quiz from "./Quiz";
import FloatingPetals from "./FloatingPetals";
import "./petals.css";
import Reflection from "./Reflection";
import TogetherMode from "./TogetherMode";

function App() {
  const [step, setStep] = useState(1);
  const [pulseKey, setPulseKey] = useState(0);


  return (

    <div style={styles.container}>
      <FloatingPetals />
      <div style={{ position: "relative", zIndex: 1 }}>
        {step === 1 && <LoveLetter onNext={() => setStep(2)} />}
        {step === 2 && <WhatILove onNext={() => setStep(3)} />}
        {step === 3 && <Quiz onNext={() => setStep(4)}  />}
        {step === 4 && <Reflection onNext={() => setStep(5)}  />}
        {step === 5 && <TogetherMode onRestart={() => setStep(1)} />}

      </div>
    </div>

    
  );

  
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#0f0f14",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    fontFamily: "sans-serif"
  }
};

export default App;
