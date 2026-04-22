import { useEffect, useState } from "react";

export default function Typewriter() {
  const text = "You are the reason I smile every day 💖";
  const [display, setDisplay] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplay(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  return <p className="text-lg text-pink-500 mt-4">{display}</p>;
}