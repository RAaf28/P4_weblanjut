import React from "react";
import { useCounter } from "../context/HitungContext";

const SimpleNote = () => {
  const { count, target } = useCounter();

  return (
    <section className="box">
      <h3>Catatan</h3>
      <p>
        {count >= target
          ? "Kamu sudah melewati target."
          : "Terus klik tombol tambah sampai target tercapai."}
      </p>
    </section>
  );
};

export default SimpleNote;