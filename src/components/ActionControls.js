import React from "react";
import { useCounter } from "../context/HitungContext";

const ActionControls = () => {
  const { increment, decrement, reset, step } = useCounter();

  return (
    <section className="box">
      <h3>Tombol Aksi</h3>
      <div className="button-row">
        <button onClick={increment}>Tambah {step}</button>
        <button onClick={decrement}>Kurang {step}</button>
        <button onClick={reset}>Reset</button>
      </div>
    </section>
  );
};

export default ActionControls;
