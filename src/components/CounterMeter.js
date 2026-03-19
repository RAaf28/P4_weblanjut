import React from "react";
import { useCounter } from "../context/HitungContext";

const CounterMeter = () => {
  const { count, target, progress } = useCounter();

  return (
    <section className="box">
      <h2>Nilai Saat Ini: {count}</h2>
      <p>Target: {target}</p>
      <p>Progress: {progress.toFixed(0)}%</p>
      <div className="progress">
        <span style={{ width: `${progress}%` }} />
      </div>
    </section>
  );
};

export default CounterMeter;
