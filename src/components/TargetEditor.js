import React from "react";
import { useCounter } from "../context/HitungContext";

const TargetEditor = () => {
  const { target, changeTarget } = useCounter();

  const handleTarget = (event) => {
    changeTarget(event.target.value);
  };

  return (
    <section className="box">
      <h3>Atur Target</h3>
      <input
        type="number"
        min="1"
        value={target}
        onChange={handleTarget}
      />
      <p>Target sekarang: {target}</p>
    </section>
  );
};

export default TargetEditor;
