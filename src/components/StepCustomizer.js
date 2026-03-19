import React from "react";
import { useCounter } from "../context/HitungContext";

const StepCustomizer = () => {
  const { step, changeStep } = useCounter();

  const handleStep = (event) => {
    changeStep(event.target.value);
  };

  return (
    <section className="box">
      <h3>Atur Step</h3>
      <input
        type="number"
        min="1"
        value={step}
        onChange={handleStep}
      />
      <p>Step aktif: {step}</p>
    </section>
  );
};

export default StepCustomizer;
