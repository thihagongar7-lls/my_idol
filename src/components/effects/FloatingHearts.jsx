import { useEffect, useState } from "react";

export default function FloatingHearts() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts(prev => [
        ...prev,
        { id: Date.now(), left: Math.random() * 100 }
      ]);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none">
      {hearts.map(h => (
        <span
          key={h.id}
          className="absolute text-pink-400 animate-bounce"
          style={{ left: `${h.left}%`, bottom: 0 }}
        >
          💖
        </span>
      ))}
    </div>
  );
}