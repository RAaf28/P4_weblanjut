import React from "react";
import { useCounter } from "../context/HitungContext";

const QuickStats = () => {
  const { statistics } = useCounter();

  const statItems = [
    { label: "Moves", value: statistics.moves },
    { label: "Max", value: statistics.max },
    { label: "Min", value: statistics.min },
    { label: "Avg", value: statistics.average }
  ];

  return (
    <section className="stats-grid">
      {statItems.map((item) => (
        <article key={item.label} className="stat-card">
          <p className="label">{item.label}</p>
          <p className="value">{item.value}</p>
        </article>
      ))}
    </section>
  );
};

export default QuickStats;
