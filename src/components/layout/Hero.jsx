import HeartExplosion from "../effects/HeartExplosion";
import Typewriter from "../interactive/Typewriter";

export default function Hero() {
  return (
    <div
      className="h-screen flex flex-col items-center justify-center text-center 
    bg-gradient-to-br from-pink-200 via-rose-200 to-pink-300"
    >
      <h1 className="text-6xl font-bold text-white">💖 My Idol 💖</h1>

      <Typewriter />
      <HeartExplosion />

      <button className="mt-6 bg-white text-pink-500 px-6 py-3 rounded-full shadow-lg hover:scale-110 transition">
        Enter My Heart 💕
      </button>
    </div>
  );
}
