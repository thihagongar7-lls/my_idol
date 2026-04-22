import { useState } from "react";

export default function FlipCard() {
  const [flip, setFlip] = useState(false);

  return (
    <div className="flex justify-center my-10">
      <div 
        onClick={() => setFlip(!flip)}
        className="w-64 h-40 cursor-pointer perspective"
      >
        <div className={`relative w-full h-full transition-transform duration-500 ${flip ? "rotate-y-180" : ""}`}>
          
          <div className="absolute w-full h-full bg-pink-200 rounded-2xl flex items-center justify-center">
            Click Me 💖
          </div>

          <div className="absolute w-full h-full bg-pink-400 text-white rounded-2xl flex items-center justify-center rotate-y-180">
            I like you 😳
          </div>

        </div>
      </div>
    </div>
  );
}