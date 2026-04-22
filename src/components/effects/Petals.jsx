import { useEffect, useState } from "react";

export default function Petals() {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPetals(prev => [
        ...prev,
        { id: Date.now(), left: Math.random() * 100 }
      ]);
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none">
      {petals.map(p => (
        <span
          key={p.id}
          className="absolute text-pink-300 animate-bounce"
          style={{ left: `${p.left}%`, top: 0 }}
        >
          🌸
        </span>
      ))}
    </div>
  );
}