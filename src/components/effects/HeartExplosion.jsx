import { useState } from "react";

export default function HeartExplosion() {
  const [hearts, setHearts] = useState([]);

  const explode = () => {
    const newHearts = Array.from({ length: 15 }).map((_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 100,
      top: Math.random() * 100
    }));
    setHearts(newHearts);
    setTimeout(() => setHearts([]), 800);
  };

  return (
    <div className="text-center my-10">
      <button onClick={explode} className="text-4xl">
        💖
      </button>

      {hearts.map(h => (
        <span
          key={h.id}
          className="absolute text-pink-400 animate-ping"
          style={{ left: `${h.left}%`, top: `${h.top}%` }}
        >
          💖
        </span>
      ))}
    </div>
  );
}